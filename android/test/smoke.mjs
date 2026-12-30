// Drives the debug app on a connected phone or emulator: node android/test/smoke.mjs
import { execFileSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
const APP = "com.lingobuddies.petitfrancais", OUT = "android/test/out";
const adb = (...a) => execFileSync("adb", a, { maxBuffer: 1e8, timeout: 60000 });
const sh = (...a) => adb("shell", ...a).toString().trim();
const wait = ms => new Promise(r => setTimeout(r, ms));
const until = async (what, f, ms = 60000) => {
  const end = Date.now() + ms;
  let last;
  while (Date.now() < end) { try { last = await f(); if (last) return last; } catch (e) { last = e.message; } await wait(500); }
  throw new Error(`Timed out: ${what} (last: ${last})`);
};
mkdirSync(OUT, { recursive: true });
const shot = n => writeFileSync(`${OUT}/${n}.png`, adb("exec-out", "screencap", "-p"));
const pid = () => { try { return sh("pidof", APP); } catch { return ""; } };
const results = [];
const check = (name, ok, extra = "") => { results.push([name, !!ok, extra]); console.log(`${ok ? "PASS" : "FAIL"} ${name} ${extra}`); };

try {
  adb("logcat", "-c");
  adb("install", "-r", "android/app/build/outputs/apk/debug/app-debug.apk");
  adb("shell", "am", "start", "-W", "-n", `${APP}/.MainActivity`);
  const p = await until("app running", pid);
  adb("forward", "tcp:9333", `localabstract:webview_devtools_remote_${p}`);
  const page = await until("page", async () => (await (await fetch("http://localhost:9333/json")).json()).find(t => t.type === "page"));
  const ws = new WebSocket(`ws://localhost:9333/devtools/page/${page.id}`);
  await new Promise((ok, no) => { ws.onopen = ok; ws.onerror = no; });
  let n = 0; const open = new Map(), errors = [];
  ws.onmessage = m => {
    const d = JSON.parse(m.data);
    if (d.id) { open.get(d.id)?.(d); open.delete(d.id); }
    if (d.method === "Runtime.exceptionThrown") errors.push(d.params.exceptionDetails.exception?.description || d.params.exceptionDetails.text);
  };
  // If the app closes, say so and show its last log lines instead of waiting forever.
  ws.onclose = () => { for (const f of open.values()) f({ gone: true }); open.clear(); };
  const send = (method, params = {}) => new Promise(r => { if (ws.readyState !== 1) return r({ gone: true }); open.set(++n, r); ws.send(JSON.stringify({ id: n, method, params })); });
  const run = async code => {
    const r = await send("Runtime.evaluate", { expression: code, awaitPromise: true, returnByValue: true });
    if (r.gone) throw new Error("the app closed");
    if (r.result?.exceptionDetails) throw new Error(r.result.exceptionDetails.exception?.description);
    return r.result?.result?.value;
  };
  await send("Runtime.enable");

  await until("home screen", () => run(`document.readyState === "complete" && !!document.querySelector(".tile")`));
  check("home screen opens", true, await run("navigator.userAgent.match(/Chrome\\/\\d+/)[0]"));
  check("fonts load from the app", await run(`document.fonts.ready.then(() => document.fonts.check("700 20px Fredoka") && [...document.fonts].some(f => f.family.includes("Fredoka") && f.status === "loaded"))`));
  await wait(1500); shot("1-home");
  const top = +(await run("document.querySelector('header').getBoundingClientRect().top"));
  check("header is inside the page", top >= 0, `top ${top}`);

  // Android 15 and later let apps draw behind the status and navigation bars; ours must stay between them.
  const high = await run("innerHeight * devicePixelRatio"), full = +sh("wm", "size").match(/x(\d+)/)[1];
  check("page stays clear of the phone's bars", high < full - 60, `${Math.round(high)} of ${full}`);

  const played = await run(`new Promise(r => { const a = new Audio("audio/" + clipId("Bonjour") + ".mp3"); a.onended = () => r("ended after " + a.duration.toFixed(1) + "s"); a.onerror = () => r(""); a.play().catch(e => r("")); setTimeout(() => r(""), 15000); })`);
  check("a voice clip plays to the end", played, played);
  check("the app cannot reach the internet", await run(`fetch("https://lingobuddies.vercel.app/").then(r => r.status === 404, () => true)`));

  await run(`localStorage.setItem("pf-stars", '{"bonjour":2}'); location.hash = "#animaux"`);
  await run(`localStorage.setItem("pf-unlock-all", "1"); location.hash = "#bonjour"`);
  await until("lesson", () => run(`!!document.querySelector(".step")`)); await wait(800); shot("2-lesson");
  await run(`[...document.querySelectorAll(".step")].find(b => b.textContent.includes("Story")).click()`);
  await until("story cover", () => run(`!!document.querySelector(".cv-open")`));
  await run(`document.querySelector(".cv-open").click()`);
  await until("story", () => run(`!!document.querySelector(".stage")`)); await wait(1200); shot("3-story");
  adb("shell", "input", "keyevent", "4");
  await until("Back closes the story", () => run(`!document.querySelector(".stage") && location.hash === "#bonjour"`), 10000);
  check("Back closes the story and stays in the lesson", true);

  await run(`setTimeout(() => LingoApp.print(), 0)`);
  const printing = await until("print screen", () => sh("dumpsys", "activity", "activities").match(/ResumedActivity.*printspooler/i), 30000).catch(() => null);
  await wait(3000); shot("4-print"); check("Print opens Android's print screen", printing);
  adb("shell", "input", "keyevent", "4"); await wait(2500);

  await run(`location.hash = ""`); await until("home again", () => run(`!!document.querySelector(".tile")`));
  adb("shell", "input", "keyevent", "4"); await wait(2500);
  check("Back leaves the app from the home screen", !new RegExp(`ResumedActivity.*${APP}`).test(sh("dumpsys", "activity", "activities")));
  check("no script errors", !errors.length, errors.join(" | "));
  ws.close();

  adb("shell", "am", "force-stop", APP); adb("shell", "am", "start", "-W", "-n", `${APP}/.MainActivity`);
  const p2 = await until("app running again", pid);
  adb("forward", "tcp:9333", `localabstract:webview_devtools_remote_${p2}`);
  const page2 = await until("page again", async () => (await (await fetch("http://localhost:9333/json")).json()).find(t => t.type === "page"));
  const ws2 = new WebSocket(`ws://localhost:9333/devtools/page/${page2.id}`);
  await new Promise(ok => { ws2.onopen = ok; });
  const stars = await new Promise(r => { ws2.onmessage = m => r(JSON.parse(m.data).result?.result?.value); ws2.send(JSON.stringify({ id: 1, method: "Runtime.evaluate", params: { expression: `localStorage.getItem("pf-stars")` } })); });
  check("stars are kept after closing the app", stars === '{"bonjour":2}', String(stars)); ws2.close();
  check("no crash", !/FATAL EXCEPTION|Fatal signal/.test(adb("logcat", "-d", "-b", "crash").toString().split("\n").filter(l => l.includes(APP) || l.includes("petitfrancais")).join("\n")));
} catch (e) { check("test run", false, e.message);
  try { console.log(adb("logcat", "-d").toString().split("\n").filter(l => /petitfrancais|chromium|cr_|webview|DEBUG|AndroidRuntime|lowmemory/i.test(l) && !/crashpad: [^-]/.test(l)).slice(-120).join("\n")); } catch {}
  try { shot("failure"); } catch {} }
const bad = results.filter(r => !r[1]);
const line = results.map(([a, ok, x]) => `${ok ? "PASS" : "FAIL"} ${a}${x ? ` (${x})` : ""}`).join("; ").replace(/[\r\n]+/g, " ");
console.log(`::${bad.length ? "error" : "notice"} title=Android ${process.argv[2] || ""}::${line}`);
process.exit(bad.length ? 1 : 0);

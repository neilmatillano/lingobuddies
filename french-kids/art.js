/* Petit Français artwork: the cast (Pierre, Lou, Pierre's family, Madame Chouette) and one drawing for every word.
   Every picture is a small SVG in one sticker style: soft flat colours, a round navy outline, one shine.
   ART.html("🍎") or ART.html("{pierre:wave}") gives the markup; anything without a drawing stays an emoji. */
(function () {
  const INK = "#2b2d4f";
  const SW = 3.2;
  /* ---- tiny drawing helpers: every shape gets the outline unless o is false ---- */
  const st = o => o === false ? ' stroke="none"' : "";
  const C = (x, y, r, f, o) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"${st(o)}/>`;
  const E = (x, y, rx, ry, f, o, rot) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}"${st(o)}${rot ? ` transform="rotate(${rot} ${x} ${y})"` : ""}/>`;
  const R = (x, y, w, h, r, f, o, rot) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"${st(o)}${rot ? ` transform="rotate(${rot} ${x + w / 2} ${y + h / 2})"` : ""}/>`;
  const P = (d, f, o) => `<path d="${d}" fill="${f || "none"}"${st(o)}/>`;
  const L = (d, w, col) => `<path d="${d}" fill="none"${w ? ` stroke-width="${w}"` : ""}${col ? ` stroke="${col}"` : ""}/>`;
  const shine = (x, y, rx, ry, rot) => E(x, y, rx, ry, "#fff", false, rot).replace("/>", ' opacity=".55"/>');
  const svg = (body, vb) => `<svg class="art" viewBox="${vb || "0 0 100 100"}" aria-hidden="true" focusable="false"><g stroke="${INK}" stroke-width="${SW}" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`;
  const G = (body, t) => `<g transform="${t}">${body}</g>`;

  /* ---- faces ---- */
  function eyes(x1, x2, y, mood, col) {
    col = col || INK;
    if (mood === "sleep") return L(`M${x1 - 4} ${y} q4 3 8 0 M${x2 - 4} ${y} q4 3 8 0`, 2.6);
    if (mood === "cheer" || mood === "yum") return L(`M${x1 - 4} ${y + 1} q4 -5 8 0 M${x2 - 4} ${y + 1} q4 -5 8 0`, 2.8);
    if (mood === "tired") return L(`M${x1 - 5} ${y - 1} h9 M${x2 - 4} ${y - 1} h9`, 2.6) + P(`M${x1 - 3.5} ${y} q3 5 6 0z M${x2 - 2.5} ${y} q3 5 6 0z`, col, false) + L(`M${x1 - 3} ${y + 7} q3 2 6 0 M${x2 - 3} ${y + 7} q3 2 6 0`, 1.6, "#9aa0b8");
    if (mood === "sick") return L(`M${x1 - 3} ${y - 3} l5 3 l-5 3 M${x2 + 3} ${y - 3} l-5 3 l5 3`, 2.6);
    if (mood === "surprised" || mood === "scared") return C(x1, y, 5.6, "#fff") + C(x2, y, 5.6, "#fff") + C(x1, y, 2.2, col, false) + C(x2, y, 2.2, col, false) + (mood === "scared" ? L(`M${x1 - 5} ${y - 8} l7 -3 M${x2 - 2} ${y - 11} l7 3`, 2.4) : L(`M${x1 - 4} ${y - 9} q4 -3 8 0 M${x2 - 4} ${y - 9} q4 -3 8 0`, 2.4));
    if (mood === "shy") return E(x1, y + 1, 3, 3.8, col, false) + E(x2, y + 1, 3, 3.8, col, false) + C(x1 - 1, y + 2.6, 1.2, "#fff", false) + C(x2 - 1, y + 2.6, 1.2, "#fff", false);
    const ey = mood === "think" ? y - 1 : y;
    let s = E(x1, ey, 3.4, 4.3, col, false) + E(x2, ey, 3.4, 4.3, col, false) + C(x1 + 1.1, ey - 1.6, 1.3, "#fff", false) + C(x2 + 1.1, ey - 1.6, 1.3, "#fff", false);
    if (mood === "think") s += L(`M${x1 - 4} ${y - 8} l7 -2 M${x2 - 3} ${y - 9} l7 1`, 2.4);
    if (mood === "angry") s += L(`M${x1 - 5} ${y - 9} l9 4 M${x2 - 4} ${y - 5} l9 -4`, 3);
    if (mood === "cold" || mood === "sad") s += L(`M${x1 - 4} ${y - 6} l7 -3 M${x2 - 3} ${y - 9} l7 3`, 2.4);
    return s;
  }
  function mouth(x, y, mood) {
    if (mood === "cheer") return P(`M${x - 6} ${y} q6 9 12 0 z`, "#e8506a") + E(x, y + 4, 3, 1.6, "#ff9fb0", false);
    if (mood === "yum") return L(`M${x - 5} ${y} q5 5 10 0`, 2.6) + P(`M${x + 1} ${y + 2} q3 5 6 0`, "#ff7b93");
    if (mood === "angry") return L(`M${x - 5} ${y + 4} q5 -5 10 0`, 2.8);
    if (mood === "sick") return L(`M${x - 6} ${y + 3} q3 -4 6 -1 q3 3 6 -1`, 2.6);
    if (mood === "tired") return E(x, y + 3, 4, 4.6, "#e8506a") + E(x, y + 5, 2.4, 1.6, "#ff9fb0", false);
    if (mood === "surprised") return E(x, y + 3, 3.2, 4, "#e8506a");
    if (mood === "scared") return P(`M${x - 6} ${y + 5} q0 -5 6 -5 q6 0 6 5 l-3 -1.5 l-3 1.5 l-3 -1.5z`, "#fff");
    if (mood === "shy") return L(`M${x - 3} ${y + 1} q3 2.5 6 0`, 2.4);
    if (mood === "sad") return L(`M${x - 4} ${y + 4} q4 -5 8 0`, 2.6);
    if (mood === "think") return L(`M${x - 3} ${y + 2} q3 -2 6 0`, 2.6);
    if (mood === "cold") return L(`M${x - 5} ${y + 1} l2.5 -2 l2.5 2 l2.5 -2 l2.5 2`, 2.2);
    if (mood === "sleep") return E(x, y + 1, 2, 2.4, "#e8506a", false);
    return L(`M${x - 5} ${y} q2.5 3.5 5 0 q2.5 3.5 5 0`, 2.6);
  }
  const blush = (x1, x2, y, col) => E(x1, y, 4.5, 3, col || "#ff9db5", false).replace("/>", ' opacity=".7"/>') + E(x2, y, 4.5, 3, col || "#ff9db5", false).replace("/>", ' opacity=".7"/>');

  /* ---- arms: pose decides where the paws go ---- */
  function arms(pose, fur, cx, sy) {
    const lx = cx - 16, rx = cx + 16;
    if (pose === "wave") return E(lx, sy + 4, 5, 8, fur, true, 20) + E(rx + 6, sy - 12, 5, 9, fur, true, 30);
    if (pose === "cheer") return E(lx - 6, sy - 10, 5, 9, fur, true, -30) + E(rx + 6, sy - 10, 5, 9, fur, true, 30);
    if (pose === "think") return E(lx, sy + 4, 5, 8, fur, true, 20) + E(cx + 8, sy - 6, 5, 7, fur, true, -40);
    if (pose === "hold") return E(cx - 8, sy + 2, 5, 7, fur, true, -50) + E(cx + 8, sy + 2, 5, 7, fur, true, 50);
    return E(lx, sy + 4, 5, 8, fur, true, 20) + E(rx, sy + 4, 5, 8, fur, true, -20);
  }
  const poseOf = m => ({ wave: "wave", cheer: "cheer", think: "think", hold: "hold" })[m] || "rest";
  const faceOf = m => ({ wave: "happy", hold: "happy" })[m] || m;

  /* ---- rabbits: Pierre and his family share one body, with their own fur and things to wear ---- */
  function rabbit(o) {
    const fur = o.fur || "#fdfbf7", inner = o.inner || "#ffb3c6", m = o.mood || "happy", body = o.body || fur;
    const pose = poseOf(m), face = faceOf(m);
    let s = "";
    /* ears: one flops a little when he's thinking or sleepy */
    const flop = (face === "think" || face === "sleep" || face === "sad" || face === "tired" || face === "sick") ? 32 : 12;
    s += E(39, 21, 8, 19, fur, true, -12) + E(39, 22, 3.8, 13, inner, false, -12);
    s += E(62, 21, 8, 19, fur, true, flop) + E(62, 22, 3.8, 13, inner, false, flop);
    if (o.under) s += o.under;
    /* body, feet, tail */
    s += E(50, 80, 17, 15, body) + (o.stripes || "") + (o.tummy !== false ? E(50, 83, 9, 9, o.tummy || "#fff", false).replace("/>", ' opacity=".8"/>') : "");
    s += E(40, 94, 8, 4.5, fur) + E(60, 94, 8, 4.5, fur);
    if (o.neck) s += o.neck;
    /* head */
    s += E(50, 49, 24, 20.5, fur);
    s += shine(38, 39, 7, 3.5, -25);
    s += eyes(41, 59, 48, face) + blush(34, 66, 56, face === "shy" || face === "angry" ? "#ff5c7c" : face === "sick" ? "#a9d86e" : "");
    s += P("M47 53 q3 -2 6 0 q-3 4 -6 0z", "#ff7b9c", false);
    s += mouth(50, 56.5, face);
    s += L("M33 53 h-9 M33 56 l-8 3 M67 53 h9 M67 56 l8 3", 1.6, "#9aa0b8");
    if (o.prop && pose !== "hold") s += o.prop;
    s += arms(pose, fur, 50, 74);
    if (o.top) s += o.top;
    if (o.top2) s += o.top2;
    if (face === "cold") s += L("M18 44 l-6 -3 M17 52 h-8 M82 44 l6 -3 M83 52 h8", 2.6, "#74c0fc");
    if (face === "sleep") s += zzz(76, 26);
    if (face === "think") s += `<text x="76" y="30" font-family="Fredoka,Baloo 2,sans-serif" font-weight="700" font-size="22" fill="#f59f00" stroke="none">?</text>`;
    return s;
  }
  const zzz = (x, y) => `<text x="${x}" y="${y}" font-family="Fredoka,sans-serif" font-weight="700" font-size="14" fill="#7c8db5" stroke="none">z<tspan dy="-7" font-size="10">z</tspan></text>`;
  const scarf = (col) => P("M30 66 q20 10 40 0 l1 6 q-21 10 -42 0z", col) + P("M56 70 l8 2 l2 14 l-8 -2z", col) + L("M58 78 l6 1.5", 2, "#fff");

  /* Pierre's French things: a blue beret, a striped marinière, a red neckerchief and a baguette under his arm */
  /* a floppy painter's beret, tipped well over to one side, with its little stalk on top */
  const beret = (col, dark) => P("M29 35 q-3 -10 10 -15 q14 -6 30 -1 q13 5 12 12 q-26 9 -52 4z", col) + L("M32 34.5 q24 5 47 -3", 2.4, dark) + E(48, 23, 10, 3, "#fff", false, -10).replace("/>", ' opacity=".3"/>') + P("M47 19.5 q-1 -6 4 -8", "none").replace('fill="none"', 'fill="none" stroke-width="3.6"');
  /* a sailor's marinière: navy stripes across the body, cut to fit the round tummy */
  const mariniere = (cx, cy, rx, ry, col) => [-9, -4.5, 0, 4.5, 9].map(d => { const hw = rx * Math.sqrt(1 - (d / ry) ** 2) - 2.4; return `<path d="M${cx - hw} ${cy + d} H${cx + hw}" stroke="${col}" stroke-width="2.6" stroke-linecap="butt"/>`; }).join("");
  /* a small knotted neckerchief instead of the long scarf */
  const neckerchief = (col) => P("M31 65 q19 9 38 0 l1 5 q-20 9 -40 0z", col) + P("M58 71 l-3 9 l6 -2z M60 71 l6 8 l2 -6z", col) + C(59, 71, 3.4, col);
  const baguette = G(E(0, 0, 5.2, 22, "#e8a84c") + E(-1.6, -4, 1.6, 12, "#fff", false).replace("/>", ' opacity=".35"/>') + L("M-3 -13 l5 -3 M-3 -3 l5 -3 M-3 7 l5 -3", 1.8, "#a8641f"), "translate(27 77) rotate(32)");

  /* the family */
  /* more French things for the rest of the cast */
  const flower = (x, y) => C(x, y, 5, "#ffd43b") + [0, 72, 144, 216, 288].map(a => C(x + 6 * Math.cos(a * Math.PI / 180), y + 6 * Math.sin(a * Math.PI / 180), 3.6, "#fff")).join("") + C(x, y, 3.4, "#ffd43b");
  const tricolourBow = (x, y, s) => P(`M${x} ${y} l${-9 * s} ${-5 * s} v${10 * s}z`, "#2f5bd3") + P(`M${x} ${y} l${9 * s} ${-5 * s} v${10 * s}z`, "#e03131") + C(x, y, 2.8 * s, "#fff");
  const curlyMoustache = col => P("M50 60 q-5 -4 -10 -1 q-4 2 -6 -2 q-1 6 5 6 q6 1 11 -2 q5 3 11 2 q6 0 5 -6 q-2 4 -6 2 q-5 -3 -10 1z", col);
  const croissant = G(E(-8, 2, 5, 4.5, "#f0a94a", true, 35) + E(8, 2, 5, 4.5, "#f0a94a", true, -35) + E(0, -2, 6.5, 6, "#f5b95e") + L("M-3 -6 q3 4 0 8 M3 -6 q-3 4 0 8", 1.6, "#b8732a"), "translate(25 78) rotate(-25) scale(1.35)");
  const lavender = [[-5, 0], [0, -3], [5, 0]].map(([dx, dy]) => L(`M${28 + dx * .4} 96 L${24 + dx} ${66 + dy}`, 2, "#2f9e44") + [0, 4, 8, 12].map(k => E(24 + dx + k * .13, 64 + dy + k, 2.6, 2, "#9775fa", false)).join("")).join("") + R(21, 84, 14, 6, 3, "#fff", true, -12);
  const flag = L("M25 98 V60", 2.6, "#8a5a3b") + R(4, 61, 7, 14, 0, "#2f5bd3") + R(11, 61, 7, 14, 0, "#fff") + R(18, 61, 7, 14, 0, "#e03131") + C(25, 59, 2.2, "#ffd43b");
  const boule = C(25, 84, 8, "#ced4da") + L("M18 81 q7 4 14 0 M18 87 q7 -4 14 0", 1.4, "#868e96") + E(22, 80, 2.6, 1.4, "#fff", false, -30);

  const FAM = {
    pierre: m => rabbit({ mood: m, tummy: false, under: "", stripes: mariniere(50, 80, 17, 15, "#2f4a9e"), neck: neckerchief("#e03131"), top: beret("#2f5bd3", "#1f3f9e"), prop: baguette }),
    /* maman: a chic pink beret with her flower pinned on it, and her pearls */
    maman: m => rabbit({ mood: m, fur: "#f3e7da", body: "#f783ac", tummy: "#ffd8e6",
      top: beret("#f06595", "#c2255c") + flower(70, 25),
      top2: [40, 45, 50, 55, 60].map((x, i) => C(x, 70.5 + (i === 2 ? 1.2 : i % 4 ? .8 : 0), 2.2, "#fff")).join("") }),
    /* papa: a curly moustache, a bleu-blanc-rouge bow tie and a white-striped shirt */
    papa: m => rabbit({ mood: m, fur: "#d8b08a", inner: "#f4b7a6", body: "#4dabf7", tummy: false, stripes: mariniere(50, 80, 17, 15, "#fff"),
      top: curlyMoustache("#6b4226"), top2: tricolourBow(50, 72, 1) }),
    /* frère: the yellow jersey of the Tour de France, his cap and a little French flag */
    frere: m => rabbit({ mood: m, fur: "#eadfd0", body: "#ffd43b", tummy: "#fff3bf", prop: flag,
      top: P("M28 36 q22 -20 44 0 z", "#40c057") + R(48, 32, 32, 6, 3, "#2f9e44", true, 0) + C(50, 24, 3, "#2f9e44") }),
    /* sœur: a bleu-blanc-rouge bow and a croissant */
    soeur: m => rabbit({ mood: m, fur: "#fff4e6", body: "#b197fc", tummy: "#e5dbff", prop: croissant,
      top: tricolourBow(29, 23, 1.1) }),
    /* bébé: a tiny beret */
    bebe: m => G(rabbit({ mood: m === "happy" ? "sleep" : m, fur: "#fffaf0", body: "#99e9f2", tummy: "#e3fafc",
      neck: "", top: beret("#4dabf7", "#1c7ed6") }) + C(50, 62, 4.5, "#ffd43b") + C(50, 62, 2, "#fab005", false), "translate(15 22) scale(.7)"),
    /* mamie: glasses, her shawl and a bunch of Provence lavender */
    mamie: m => rabbit({ mood: m, fur: "#dcdce4", body: "#9775fa", tummy: "#e5dbff", prop: lavender,
      top: C(41, 48, 7, "none") + C(59, 48, 7, "none") + L("M48 48 h4", 2.4),
      neck: P("M30 64 q20 14 40 0 l2 8 q-22 14 -44 0z", "#cc5de8") }),
    /* papi: his old beret, his moustache, a red neckerchief and a pétanque boule */
    papi: m => rabbit({ mood: m, fur: "#cfd1da", body: "#868e96", tummy: "#e9ecef", prop: boule, neck: neckerchief("#e03131"),
      top: P("M31 31 q19 -16 40 -2 q-20 6 -40 2z", "#343a40") + C(51, 18.5, 2.6, "#343a40"),
      top2: P("M39 59 q5 -4 11 0 q6 -4 11 0 q-5 6 -11 2 q-6 4 -11 -2z", "#fff") }),
    lapin: m => rabbit({ mood: m, fur: "#c9a27e", inner: "#f4b7a6", body: "#c9a27e", tummy: "#f1e3d3" })
  };

  /* ---- Lou the black cat: green eyes, yellow collar with a little bell ---- */
  function lou(m) {
    m = m || "happy";
    const fur = "#3b3b52", pose = poseOf(m), face = faceOf(m);
    let s = "";
    s += P("M66 88 q22 4 20 -18 q-1 -10 -8 -8 q5 4 2 14 q-3 9 -15 6z", fur);
    s += E(50, 80, 17, 15, fur) + E(40, 94, 8, 4.5, fur) + E(60, 94, 8, 4.5, fur) + E(50, 84, 8, 8, "#55556e", false);
    s += arms(pose, fur, 50, 74);
    s += P("M29 39 l2 -24 l17 13z", fur) + P("M71 39 l-2 -24 l-17 13z", fur) + P("M33 33 l1 -12 l8 7z", "#ff9db5", false) + P("M67 33 l-1 -12 l-8 7z", "#ff9db5", false);
    s += E(50, 49, 24, 20, fur);
    s += shine(37, 39, 7, 3, -25);
    if (face === "sleep" || face === "cheer" || face === "yum") s += eyes(41, 59, 47, face, "#c3f07a").replace(/stroke="[^"]*"/g, 'stroke="#c3f07a"').replace(/<path /g, '<path stroke="#c3f07a" ');
    else s += E(41, 47, 5.5, 6.5, "#c3f07a", false) + E(59, 47, 5.5, 6.5, "#c3f07a", false) + E(41, 47.5, 2.2, 5, INK, false) + E(59, 47.5, 2.2, 5, INK, false) + C(42.6, 44.6, 1.4, "#fff", false) + C(60.6, 44.6, 1.4, "#fff", false)
      + (face === "think" ? L("M35 37 l8 -1 M55 37 l8 1", 2.4, "#9ea0c8") : "");
    s += blush(33, 67, 56, "#ff8fab");
    s += P("M47 53 q3 -2 6 0 q-3 4 -6 0z", "#ff9db5", false);
    s += mouth(50, 57, face).replace(/<path d/g, `<path stroke="#d9dbf0" d`).replace(/stroke-width="2.6"/g, 'stroke-width="2.4"');
    s += L("M32 52 h-11 M32 56 l-10 3 M68 52 h11 M68 56 l10 3", 1.6, "#d9dbf0");
    s += P("M33 65 q17 9 34 0 l0 5 q-17 9 -34 0z", "#ffd43b") + C(50, 73, 3.8, "#fcc419") + L("M48.5 74 h3", 1.4);
    s += G(beret("#e03131", "#a51d1d"), "translate(14 9) scale(.72)"); /* a little red beret */
    if (face === "sleep") s += zzz(76, 26);
    if (face === "think") s += `<text x="76" y="30" font-family="Fredoka,sans-serif" font-weight="700" font-size="22" fill="#f59f00" stroke="none">?</text>`;
    return s;
  }

  /* ---- Madame Chouette, the owl teacher ---- */
  function chouette(m) {
    m = m || "happy";
    let s = "";
    s += E(50, 60, 30, 34, "#a9744f") + E(50, 68, 19, 22, "#f1d9b5", false);
    s += [62, 70, 78].map(y => L(`M44 ${y} q3 3 6 0 M51 ${y} q3 3 6 0`, 1.8, "#c99b6d")).join("");
    s += P("M28 62 q22 11 44 0 l1 7 q-23 12 -46 0z", "#2f5bd3") + P("M50 71 l-9 15 l10 -3z", "#fff") + P("M50 71 l9 15 l-10 -3z", "#e03131") + C(50, 71, 4.2, "#2f5bd3"); /* a Parisian silk foulard */
    s += E(22, 64, 8, 18, "#8a5a3b", true, 15) + E(78, 64, 8, 18, "#8a5a3b", true, -15);
    s += P("M24 34 l2 -16 l12 10z M76 34 l-2 -16 l-12 10z", "#8a5a3b");
    s += C(38, 44, 11, "#fff") + C(62, 44, 11, "#fff");
    s += m === "sleep" ? L("M33 45 q5 3 10 0 M57 45 q5 3 10 0", 2.6) : C(39, 45, 5, INK, false) + C(61, 45, 5, INK, false) + C(40.5, 43, 1.8, "#fff", false) + C(62.5, 43, 1.8, "#fff", false);
    s += C(38, 44, 13, "none") + C(62, 44, 13, "none") + L("M51 43 q-1 -2 -2 0", 2.4);
    s += P("M46 52 h8 l-4 8z", "#fab005");
    s += E(40, 94, 6, 3.5, "#fab005") + E(60, 94, 6, 3.5, "#fab005");
    s += R(58, 72, 26, 18, 2, "#e03131", true, -8) + L("M71 73 l2 17", 2.4, "#fff");
    s += shine(32, 34, 6, 3, -25);
    return s;
  }

  /* a human-ish child face for body words */
  const kidFace = (extra) => C(50, 52, 30, "#ffd8b1") + P("M22 46 q2 -28 28 -28 q26 0 28 28 q-8 -12 -28 -14 q-20 2 -28 14z", "#7a4b2a") + E(39, 52, 3.4, 4.3, INK, false) + E(61, 52, 3.4, 4.3, INK, false)
    + C(40.2, 50.4, 1.3, "#fff", false) + C(62.2, 50.4, 1.3, "#fff", false) + blush(32, 68, 62) + L("M48 58 q2 3 4 0", 2.2) + L("M42 67 q8 7 16 0", 2.8) + (extra || "");
  const glow = (x, y, r) => C(x, y, r, "#ffe066", false).replace("/>", ' opacity=".55"/>');

  /* ---- objects, food, clothes, weather, school, toys, home, transport ---- */
  const star = (x, y, r, f) => { let d = ""; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .48 : r; d += (i ? "L" : "M") + (x + rr * Math.cos(a)).toFixed(1) + " " + (y + rr * Math.sin(a)).toFixed(1); } return P(d + "z", f || "#ffd43b"); };
  const sun = (x, y, r) => { let rays = ""; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; rays += L(`M${(x + (r + 5) * Math.cos(a)).toFixed(1)} ${(y + (r + 5) * Math.sin(a)).toFixed(1)} L${(x + (r + 13) * Math.cos(a)).toFixed(1)} ${(y + (r + 13) * Math.sin(a)).toFixed(1)}`, 4.5, "#fab005"); } return rays + C(x, y, r, "#ffd43b") + shine(x - r * .4, y - r * .45, r * .3, r * .16, -30); };
  const cloud = (x, y, s, f) => G(P("M14 40 q-12 0 -12 -11 q0 -11 12 -10 q2 -15 18 -14 q12 1 15 12 q12 -3 15 8 q2 15 -12 15z", f || "#fff") + shine(24, 20, 7, 3, -20), `translate(${x} ${y}) scale(${s})`);
  const drop = (x, y, s, f) => G(P("M0 -12 q9 11 9 17 a9 9 0 0 1 -18 0 q0 -6 9 -17z", f || "#4dabf7"), `translate(${x} ${y}) scale(${s})`);
  const carrot = (x, y, s, rot) => G(P("M0 -6 q8 -2 9 4 l-5 30 q-2 4 -4 0 l-5 -30 q0 -5 5 -4z", "#ff922b") + L("M-1 6 l4 0 M0 14 l3 0", 2, "#e8590c") + P("M2 -6 q-6 -10 -10 -8 q6 2 7 8z M3 -6 q2 -12 8 -12 q-3 6 -5 12z", "#51cf66"), `translate(${x} ${y}) scale(${s}) rotate(${rot || 0})`);
  const wheel = (x, y, r) => C(x, y, r, "#495057") + C(x, y, r * .45, "#dee2e6");

  const A = {};
  /* greetings */
  A.sunhi = sun(50, 50, 22) + L("M42 52 q8 8 16 0", 3) + C(42, 45, 2.6, INK, false) + C(58, 45, 2.6, INK, false);
  A.hand = P("M30 58 q-4 -8 2 -11 q5 -2 9 5 l2 3 l-6 -26 q-1 -6 4 -7 q5 -1 6 5 l4 18 l-2 -24 q0 -6 5 -6 q5 0 6 6 l1 23 l3 -20 q1 -6 6 -5 q5 1 4 7 l-3 22 l5 -14 q2 -5 7 -3 q4 2 2 7 l-8 26 q-6 20 -27 18 q-14 -2 -20 -14z", "#ffc89a") + L("M14 30 q-4 8 0 16 M8 24 q-6 14 0 28", 3, "#ffa94d") + L("M86 22 q5 7 3 15", 3, "#ffa94d");
  A.walk = FAM.pierre("happy").replace(/^/, "") ; /* replaced below by a walking-away pose */
  A.question = P("M34 36 q0 -22 18 -22 q18 0 18 18 q0 10 -12 16 q-6 3 -6 10 v6", "none").replace('fill="none"', 'fill="none" stroke-width="13"') + P("M34 36 q0 -22 18 -22 q18 0 18 18 q0 10 -12 16 q-6 3 -6 10 v6", "none").replace('fill="none"', 'fill="none" stroke="#7950f2" stroke-width="7"') + C(52, 84, 7, "#7950f2");
  A.thumb = P("M24 50 h14 v36 h-14z", "#4dabf7") + P("M38 52 l12 -16 q3 -16 10 -14 q7 2 4 16 l-2 8 h18 q7 1 6 8 q4 3 1 8 q3 4 -2 8 q2 6 -6 7 h-26 q-8 0 -15 -4z", "#ffc89a") + L("M70 62 h-10 M72 70 h-10 M70 78 h-8", 2.2);
  A.merci = P("M50 86 q-36 -24 -36 -48 q0 -18 18 -18 q12 0 18 12 q6 -12 18 -12 q18 0 18 18 q0 24 -36 48z", "#ff6b8a") + shine(30, 34, 7, 4, -40) + star(82, 22, 8) + star(18, 82, 6, "#ffe066");
  /* animals */
  const animal = (body) => body;
  A.chien = E(50, 78, 22, 16, "#e0a96d") + C(50, 48, 26, "#f0c38e") + E(25, 46, 9, 18, "#a0663a", true, 20) + E(75, 46, 9, 18, "#a0663a", true, -20) + E(62, 40, 8, 7, "#fff", false).replace("/>", ' opacity=".5"/>') + eyes(41, 59, 46, "happy") + E(50, 58, 10, 7, "#fff1e0", false) + E(50, 54, 5, 3.5, INK, false) + L("M45 61 q5 4 10 0", 2.4) + P("M48 62 q2 7 5 0", "#ff7b93") + blush(33, 67, 58);
  A.chat = P("M28 36 l2 -24 l16 12z M72 36 l-2 -24 l-16 12z", "#ffa94d") + E(50, 78, 21, 15, "#ffa94d") + C(50, 50, 25, "#ffc078") + L("M37 30 l3 6 M50 27 v7 M63 30 l-3 6", 2.4, "#e8590c") + E(41, 48, 3.4, 4.3, INK, false) + E(59, 48, 3.4, 4.3, INK, false) + P("M47 55 q3 -2 6 0 q-3 4 -6 0z", "#ff7b9c", false) + mouth(50, 59, "happy") + L("M32 55 h-12 M68 55 h12 M32 59 l-10 3 M68 59 l10 3", 1.6, "#8a5a3b") + blush(33, 67, 60);
  A.vache = E(50, 80, 22, 14, "#fff") + E(22, 38, 9, 5, "#fff", true, -25) + E(78, 38, 9, 5, "#fff", true, 25) + P("M30 30 q-4 -12 4 -14 M70 30 q4 -12 -4 -14", "#fff3bf") + C(50, 46, 24, "#fff") + P("M28 40 q4 -14 16 -10 q-2 12 -16 10z", INK, false) + E(50, 60, 17, 11, "#ffc9d6") + C(44, 60, 2.6, "#c2255c", false) + C(56, 60, 2.6, "#c2255c", false) + eyes(40, 60, 42, "happy") + E(36, 82, 6, 4, INK, false);
  A.cochon = E(50, 78, 22, 14, "#ffa8c0") + P("M27 30 l4 -14 l10 10z M73 30 l-4 -14 l-10 10z", "#ff8fab") + C(50, 50, 26, "#ffb8cb") + E(50, 58, 11, 8, "#ff8fab") + E(46, 58, 2, 3, "#c2255c", false) + E(54, 58, 2, 3, "#c2255c", false) + eyes(40, 60, 44, "happy") + blush(32, 68, 54, "#ff6b8a") + shine(38, 36, 7, 3, -25);
  A.canard = E(50, 70, 30, 20, "#ffe066") + P("M60 62 q14 -6 18 6 q-10 6 -18 0z", "#fcc419") + C(36, 40, 18, "#ffe066") + P("M16 40 q-10 2 -10 6 q8 4 14 0z", "#ff922b") + eyes(34, 46, 36, "happy").replace(/46/, "45") + E(34, 36, 3.2, 4, INK, false) + blush(30, 46, 46) + shine(40, 60, 9, 4, -15) + L("M30 92 h12 M54 92 h12", 3.5, "#ff922b");
  A.coq = P("M60 74 q30 -8 26 -44 q-6 10 -12 12 q4 -16 -4 -26 q-2 18 -12 24z", "#e03131") + E(46, 72, 22, 18, "#fff3bf") + C(40, 42, 16, "#fff3bf") + P("M30 28 q0 -12 6 -12 q2 -8 8 -4 q6 -4 8 4 q6 2 2 12z", "#e03131") + P("M24 42 l-10 4 l10 4z", "#fab005") + E(28, 54, 4, 6, "#e03131") + E(38, 40, 3, 3.8, INK, false) + C(39, 38.6, 1.2, "#fff", false) + L("M40 88 v8 M52 88 v8", 3.5, "#fab005");
  A.lapin = FAM.lapin("happy");
  A.poisson = P("M70 50 l22 -16 v32z", "#ff922b") + E(46, 50, 30, 21, "#ffa94d") + P("M38 30 q10 -14 22 -4z M40 70 q10 12 20 2z", "#ff922b") + L("M54 36 q8 14 0 28", 2.6, "#e8590c") + C(30, 46, 4.5, "#fff") + C(30, 46, 2.4, INK, false) + L("M20 56 q4 3 8 0", 2.4) + shine(40, 38, 9, 3.5, -10) + C(14, 30, 3, "#a5d8ff") + C(8, 20, 2, "#a5d8ff");
  /* body (kid character) */
  A.tete = glow(50, 50, 46) + kidFace();
  A.epaules = P("M8 96 q2 -30 28 -32 h28 q26 2 28 32z", "#4dabf7") + C(50, 36, 22, "#ffd8b1") + P("M28 32 q2 -22 22 -22 q20 0 22 22 q-8 -10 -22 -10 q-14 0 -22 10z", "#7a4b2a") + C(42, 38, 2.6, INK, false) + C(58, 38, 2.6, INK, false) + L("M44 46 q6 5 12 0", 2.6) + glow(20, 72, 13) + glow(80, 72, 13) + L("M20 52 l0 8 M80 52 l0 8 M14 54 l3 6 M86 54 l-3 6", 3, "#f59f00");
  A.genoux = P("M24 8 h52 l2 34 h-24 l-4 -12 l-4 12 h-24z", "#4dabf7") + R(28, 42, 16, 44, 7, "#ffd8b1") + R(56, 42, 16, 44, 7, "#ffd8b1") + glow(36, 62, 13) + glow(64, 62, 13) + L("M31 62 q5 4 10 0 M59 62 q5 4 10 0", 2.4, "#e8a07a") + P("M22 84 h24 q4 0 4 6 v4 h-30 v-4 q0 -6 2 -6z", "#e03131") + P("M54 84 h24 q2 0 2 6 v4 h-30 v-4 q0 -6 4 -6z", "#e03131");
  A.pieds = P("M20 90 q-6 -24 2 -40 q8 -10 16 2 q6 16 0 38z", "#ffd8b1") + P("M80 90 q6 -24 -2 -40 q-8 -10 -16 2 q-6 16 0 38z", "#ffd8b1") + [22, 28, 34, 39].map((x, i) => C(x - 1, 46 - (i === 0 ? 2 : 0) + i, 3.2 - i * .3, "#ffc19a")).join("") + [78, 72, 66, 61].map((x, i) => C(x + 1, 46 - (i === 0 ? 2 : 0) + i, 3.2 - i * .3, "#ffc19a")).join("");
  A.yeux = E(30, 50, 18, 20, "#fff") + E(70, 50, 18, 20, "#fff") + C(32, 52, 10, "#4dabf7") + C(68, 52, 10, "#4dabf7") + C(32, 52, 5, INK, false) + C(68, 52, 5, INK, false) + C(35, 48, 2.6, "#fff", false) + C(71, 48, 2.6, "#fff", false) + L("M14 24 q16 -10 30 -2 M56 22 q14 -8 30 2", 3.4);
  A.oreilles = P("M38 18 q30 -8 34 22 q2 18 -12 26 q-6 4 -6 14 q-2 18 -18 14 q-10 -2 -8 -12", "#ffd8b1") + L("M44 30 q18 -6 20 14 q0 10 -8 14 q-6 4 -4 10", 3) + glow(52, 52, 38).replace('opacity=".55"', 'opacity=".25"') + L("M80 36 q8 10 0 24 M88 30 q12 16 0 36", 3, "#f59f00");
  A.bouche = P("M10 52 q20 -24 40 -14 q20 -10 40 14 q-20 28 -40 28 q-20 0 -40 -28z", "#f0506e") + P("M14 52 q36 10 72 0", "none") + P("M20 52 q30 8 60 0 q-10 14 -30 14 q-20 0 -30 -14z", "#fff") + shine(36, 42, 8, 3, -10);
  A.nez = kidFace().replace(/<path d="M48 58 q2 3 4 0"[^>]*\/>/, "") + glow(50, 56, 12) + P("M46 46 l-4 12 q4 4 8 2 q4 2 8 -2 l-4 -12", "#ffc19a");
  /* food */
  A.pomme = P("M50 30 q-4 -14 4 -20", "none") + P("M52 22 q12 -12 22 -6 q-8 12 -22 6z", "#51cf66") + P("M50 28 q-14 -8 -26 2 q-14 14 -6 36 q8 22 22 24 q6 0 10 -3 q4 3 10 3 q14 -2 22 -24 q8 -22 -6 -36 q-12 -10 -26 -2z", "#fa5252") + shine(32, 42, 6, 10, 20) + L("M50 28 q-2 -10 2 -16", 3.5);
  A.banane = P("M20 30 q-6 40 28 56 q34 12 48 -14 q-10 8 -26 4 q-26 -8 -34 -48z", "#ffe066") + P("M20 30 q-4 -10 4 -12 q2 6 2 12z", "#8a5a3b") + L("M30 42 q6 28 36 34", 2.4, "#f59f00") + shine(28, 50, 3, 9, -20);
  A.pain = G(P("M4 0 q-2 -10 12 -14 l66 -16 q14 -2 14 8 q0 8 -12 12 l-66 18 q-12 2 -14 -8z", "#e8a35a") + L("M24 -14 l8 6 M42 -19 l8 6 M60 -24 l8 6 M78 -28 l6 4", 3, "#b86b2a") + shine(30, -18, 10, 2.5, -15), "translate(2 66)");
  A.fromage = P("M10 68 l50 -40 l34 20 v32 l-84 8z", "#ffd43b") + P("M10 68 l84 -20 v32 l-84 8z", "#fcc419") + C(36, 74, 5, "#f59f00") + C(64, 66, 6, "#f59f00") + C(80, 74, 3.5, "#f59f00") + C(56, 46, 4, "#f59f00") + C(72, 44, 3, "#f59f00");
  A.lait = P("M32 30 h36 l-4 60 q0 4 -4 4 h-20 q-4 0 -4 -4z", "#fff") + P("M34 44 h32 l-3 46 q0 2 -3 2 h-20 q-3 0 -3 -2z", "#edf2ff", false) + R(30, 22, 40, 10, 4, "#d0ebff") + shine(42, 58, 3, 14, 0) + P("M66 50 q14 -2 12 14 q-2 10 -14 10", "none");
  A.eau = drop(50, 50, 3.6, "#4dabf7") + shine(40, 60, 5, 10, 25) + L("M42 68 q8 6 16 0", 3) + C(43, 56, 2.6, INK, false) + C(57, 56, 2.6, INK, false);
  A.gateau = R(16, 52, 68, 36, 6, "#fcc2d7") + P("M16 62 q8 8 17 0 q8 8 17 0 q9 8 17 0 q8 8 17 0 v-6 q0 -6 -6 -6 h-56 q-6 0 -6 6z", "#fff") + R(10, 86, 80, 8, 4, "#e9ecef") + R(46, 30, 8, 22, 3, "#74c0fc") + P("M50 30 q-8 -8 0 -18 q8 10 0 18z", "#ffa94d") + C(30, 72, 3, "#fa5252", false) + C(50, 76, 3, "#40c057", false) + C(70, 72, 3, "#fab005", false);
  A.glace = P("M30 50 l20 44 l20 -44z", "#e8a35a") + L("M36 56 l22 -2 M40 66 l14 -2 M38 56 l14 28 M62 56 l-14 28", 2, "#b86b2a") + C(50, 40, 18, "#ffc9de") + C(38, 48, 10, "#ffc9de") + C(62, 48, 10, "#ffc9de") + C(50, 20, 6, "#fa5252") + shine(44, 34, 5, 3, -20);
  /* clothes */
  A.tshirt = P("M34 14 q16 12 32 0 l26 14 l-10 22 l-10 -6 v52 h-44 v-52 l-10 6 l-10 -22z", "#ff6b6b") + star(50, 46, 12, "#ffe066") + shine(38, 30, 6, 3, -20);
  A.pantalon = P("M26 10 h48 l6 84 h-22 l-8 -56 l-8 56 h-22z", "#4c6ef5") + L("M26 20 h48", 3) + L("M38 20 v8 M62 20 v8", 2.4, "#bac8ff") + C(50, 15, 2.4, "#ffd43b");
  A.robe = P("M38 10 h24 l2 22 l24 62 h-76 l24 -62z", "#cc5de8") + P("M36 32 h28", "none") + L("M36 34 q14 6 28 0", 3) + [24, 40, 56, 72].map(x => C(x, 82, 3.4, "#fff", false)).join("") + shine(42, 50, 4, 10, 10);
  A.chaussures = P("M8 66 q0 -22 16 -22 q6 0 8 10 q10 4 22 8 q8 4 8 12 v10 h-54z", "#ff6b6b") + R(8, 80, 56, 8, 4, "#fff") + L("M30 56 l8 4 M34 50 l8 4", 2.4, "#fff") + G(P("M8 66 q0 -22 16 -22 q6 0 8 10 q10 4 22 8 q8 4 8 12 v10 h-54z", "#4dabf7") + R(8, 80, 56, 8, 4, "#fff"), "translate(34 -26) scale(.9)");
  A.chaussettes = P("M24 10 h22 v48 q0 8 -6 12 l-14 12 q-8 6 -14 -2 q-4 -8 4 -14 l8 -8z", "#ffd43b") + L("M24 20 h22 M24 30 h22", 4, "#fa5252") + P("M58 10 h22 v48 q0 8 -6 12 l-14 12 q-8 6 -14 -2 q-4 -8 4 -14 l8 -8z", "#69db7c") + L("M58 20 h22 M58 30 h22", 4, "#4c6ef5");
  A.chapeau = E(50, 66, 44, 14, "#ffe066") + P("M24 64 q0 -40 26 -40 q26 0 26 40z", "#ffe066") + P("M25 56 q25 8 50 0 l1 8 q-26 8 -52 0z", "#f06595") + C(72, 52, 7, "#fff") + C(72, 52, 3, "#fab005", false);
  A.manteau = P("M30 12 l20 10 l20 -10 l20 14 l-2 66 h-76 l-2 -66z", "#e8590c") + P("M30 12 l20 22 l20 -22", "#ffe8cc") + L("M50 34 v58", 3) + [46, 60, 74].map(y => C(56, y, 3, "#ffd43b")).join("") + R(26, 60, 12, 10, 3, "#d9480f") + R(62, 60, 12, 10, 3, "#d9480f");
  A.echarpe = P("M20 30 q30 16 60 0 l2 14 q-32 18 -64 0z", "#e03131") + P("M58 44 l-4 46 h18 l2 -48z", "#e03131") + L("M26 36 l4 6 M38 40 l2 6 M50 41 v6 M62 40 l-2 6 M74 36 l-4 6 M56 62 h16 M55 76 h16", 3, "#fff") + L("M56 90 v6 M62 90 v6 M68 90 v6", 2.4);
  /* weather */
  A.beau = sun(50, 50, 24) + C(42, 46, 2.8, INK, false) + C(58, 46, 2.8, INK, false) + L("M42 56 q8 7 16 0", 3);
  A.pleut = cloud(10, 10, 1.25, "#ced4da") + drop(26, 80, .8) + drop(50, 88, .8) + drop(74, 80, .8);
  A.neige = (() => { let s = ""; for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; s += L(`M50 50 L${(50 + 38 * Math.cos(a)).toFixed(1)} ${(50 + 38 * Math.sin(a)).toFixed(1)}`, 6, "#74c0fc"); s += L(`M${(50 + 24 * Math.cos(a)).toFixed(1)} ${(50 + 24 * Math.sin(a)).toFixed(1)} l${(10 * Math.cos(a + .8)).toFixed(1)} ${(10 * Math.sin(a + .8)).toFixed(1)} M${(50 + 24 * Math.cos(a)).toFixed(1)} ${(50 + 24 * Math.sin(a)).toFixed(1)} l${(10 * Math.cos(a - .8)).toFixed(1)} ${(10 * Math.sin(a - .8)).toFixed(1)}`, 4, "#74c0fc"); } return s + C(50, 50, 7, "#d0ebff"); })();
  A.vent = L("M8 34 h50 q14 0 14 -12 q0 -10 -10 -10 q-8 0 -8 8", 6, "#74c0fc") + L("M8 52 h70 q14 0 14 12 q0 10 -10 10 q-8 0 -8 -8", 6, "#a5d8ff") + L("M18 70 h30", 6, "#74c0fc") + P("M74 30 q8 -6 12 2 q-6 6 -12 -2z", "#69db7c");
  A.chaud = sun(50, 50, 24).replace(/#ffd43b/, "#ff922b") + L("M40 44 l6 4 M60 44 l-6 4", 3) + P("M42 56 q8 10 16 0z", "#e8506a") + drop(76, 40, .5, "#74c0fc") + drop(84, 54, .4, "#74c0fc");
  A.froid = C(50, 52, 30, "#a5d8ff") + P("M20 44 q4 -30 30 -30 q26 0 30 30 q-30 -8 -60 0z", "#4c6ef5") + C(50, 12, 7, "#fff") + R(18, 40, 64, 8, 4, "#fff") + eyes(40, 60, 56, "cold") + mouth(50, 68, "cold") + L("M10 50 l-6 -4 M10 60 h-8 M90 50 l6 -4 M90 60 h8", 2.6, "#74c0fc");
  A.nuage = cloud(10, 14, 1.25) + C(40, 54, 2.6, INK, false) + C(60, 54, 2.6, INK, false) + L("M45 62 q5 4 10 0", 2.6) + blush(34, 66, 60);
  A.arc = ["#fa5252", "#ff922b", "#ffd43b", "#51cf66", "#4dabf7", "#845ef7"].map((c, i) => L(`M${10 + i * 5} 80 a${40 - i * 5} ${40 - i * 5} 0 0 1 ${80 - i * 10} 0`, 5.5, c)).join("") + cloud(0, 64, .5) + cloud(64, 64, .5);
  /* school */
  A.crayon = G(R(-8, -36, 16, 56, 2, "#ffd43b") + P("M-8 20 l8 18 l8 -18z", "#ffe8cc") + P("M-3 31 l3 7 l3 -7z", INK, false) + R(-8, -46, 16, 10, 3, "#ff8fab") + R(-8, -38, 16, 4, 0, "#adb5bd") + L("M-3 -32 v50", 2, "#fab005"), "translate(50 52) rotate(35)");
  A.stylo = G(R(-7, -38, 14, 58, 6, "#4c6ef5") + P("M-7 18 q0 8 7 20 q7 -12 7 -20z", "#dee2e6") + L("M0 30 v8", 2) + R(4, -36, 5, 24, 2, "#bac8ff"), "translate(50 50) rotate(35)");
  A.livre = P("M14 22 h62 q8 0 8 8 v58 h-62 q-8 0 -8 -8z", "#e03131") + R(22, 78, 62, 10, 2, "#fff") + R(26, 34, 44, 16, 4, "#ffe066") + star(48, 42, 6, "#fff") + L("M22 22 v58", 2.4, "#c92a2a");
  A.cahier = R(18, 12, 64, 80, 6, "#4dabf7") + R(26, 30, 48, 18, 3, "#fff") + L("M32 38 h36 M32 43 h24", 2, "#adb5bd") + [20, 32, 44, 56, 68, 80].map(y => L(`M14 ${y} h8`, 3, "#868e96")).join("");
  A.ciseaux = G(L("M-20 -16 L-2 0 M-20 16 L-2 0", 5, "#fa5252") +P("M-6 -2 l42 -34 q4 2 2 6 l-38 34z", "#dee2e6") + P("M-6 2 l42 34 q4 -2 2 -6 l-38 -34z", "#ced4da") + C(-20, -16, 11, "#fa5252") + C(-20, -16, 5, "#fff") + C(-20, 16, 11, "#fa5252") + C(-20, 16, 5, "#fff") + C(-2, 0, 3, "#495057"), "translate(46 50)");
  A.regle = G(R(-44, -10, 88, 20, 3, "#ffd43b") + [...Array(9).keys()].map(i => L(`M${-38 + i * 9.5} -10 v${i % 2 ? 6 : 10}`, 2)).join(""), "translate(50 50) rotate(-20)");
  A.sac = R(18, 30, 64, 60, 14, "#fa5252") + P("M34 30 q0 -18 16 -18 q16 0 16 18", "none").replace('fill="none"', 'fill="none" stroke-width="6"') + R(28, 56, 44, 26, 8, "#ff8787") + L("M28 66 h44", 2.4) + C(50, 70, 3, "#ffd43b") + shine(30, 40, 6, 3, -20);
  A.chouette = chouette("happy");
  /* toys */
  A.ballon = C(50, 50, 38, "#fff") + L("M50 36 v-24 M63 45 l22 -7 M58 60 l13 19 M42 60 l-13 19 M37 45 l-22 -7", 3) + P("M50 36 l13 9 l-5 15 h-16 l-5 -15z", INK, false) + P("M41 13 q9 -3 18 0 l-3 6 h-12z", INK, false) + P("M86 41 q3 9 -1 18 l-6 -3 l-1 -11z", INK, false) + P("M14 41 q-3 9 1 18 l6 -3 l1 -11z", INK, false) + P("M30 80 q8 6 16 7 l0 -7 l-10 -6z", INK, false) + P("M70 80 q-8 6 -16 7 l0 -7 l10 -6z", INK, false) + C(50, 50, 38, "none") + shine(34, 28, 8, 4, -35);
  A.nounours = C(26, 26, 12, "#c08457") + C(74, 26, 12, "#c08457") + C(26, 26, 6, "#e8b98a", false) + C(74, 26, 6, "#e8b98a", false) + E(50, 76, 24, 20, "#c08457") + E(50, 80, 12, 11, "#e8b98a", false) + C(50, 44, 26, "#c08457") + E(50, 52, 11, 8, "#e8b98a") + E(50, 49, 4, 3, INK, false) + L("M46 55 q4 3 8 0", 2.4) + C(41, 40, 3, INK, false) + C(59, 40, 3, INK, false) + P("M38 66 l-8 -5 v10z M62 66 l8 -5 v10z", "#e03131").replace("M62", "M50 66 l12 -5 v10z M50").replace("M38 66 l-8 -5 v10z", "M50 66 l-12 -5 v10z");
  A.poupee = E(50, 78, 26, 20, "#e03131") + P("M28 74 q22 -14 44 0", "none") + E(50, 50, 22, 26, "#ff8787") + C(50, 40, 15, "#ffe3c2") + P("M35 36 q2 -14 15 -14 q13 0 15 14 q-15 -4 -30 0z", "#ff8787") + C(44, 40, 2.2, INK, false) + C(56, 40, 2.2, INK, false) + L("M47 46 q3 2 6 0", 2) + blush(40, 60, 44) + P("M36 62 q14 8 28 0 q-4 10 -14 10 q-10 0 -14 -10z", "#ffd43b") + C(50, 66, 4, "#51cf66", false);
  A.robot = L("M50 20 v-10", 3) + C(50, 9, 4, "#fa5252") + R(24, 20, 52, 36, 10, "#a5d8ff") + C(38, 38, 7, "#fff") + C(62, 38, 7, "#fff") + C(38, 38, 3.5, INK, false) + C(62, 38, 3.5, INK, false) + R(40, 47, 20, 4, 2, INK, false) + R(30, 58, 40, 30, 6, "#74c0fc") + R(38, 64, 24, 12, 3, "#fff") + C(44, 70, 2.4, "#fa5252", false) + C(50, 70, 2.4, "#ffd43b", false) + C(56, 70, 2.4, "#51cf66", false) + R(14, 60, 12, 22, 6, "#a5d8ff") + R(74, 60, 12, 22, 6, "#a5d8ff") + R(34, 86, 12, 10, 3, "#495057") + R(54, 86, 12, 10, 3, "#495057");
  A.cerf = G(P("M0 -44 l32 36 l-32 50 l-32 -50z", "#ff6b6b") + P("M0 -44 l32 36 h-32z M0 42 l-32 -50 h32z", "#ffd43b") + L("M0 -44 v86 M-32 -8 h64", 2), "translate(50 46) scale(.8)") + L("M50 80 q-10 8 0 12 q10 4 0 8", 2.4) + P("M44 86 l6 -4 l0 8z M56 94 l-6 -4 l0 8z", "#4dabf7");
  A.cubes = R(10, 56, 36, 36, 4, "#fa5252") + R(54, 56, 36, 36, 4, "#4dabf7") + R(32, 18, 36, 36, 4, "#ffd43b") + `<text x="28" y="84" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="24" fill="#fff" stroke="none">A</text><text x="72" y="84" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="24" fill="#fff" stroke="none">B</text><text x="50" y="46" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="24" fill="#fff" stroke="none">C</text>`;
  A.puzzle = P("M14 14 h30 q-6 -10 6 -10 q12 0 6 10 h30 v30 q10 -6 10 6 q0 12 -10 6 v30 h-30 q6 10 -6 10 q-12 0 -6 -10 h-30 v-30 q-10 6 -10 -6 q0 -12 10 -6z", "#69db7c") + L("M50 14 v72 M14 50 h72", 2.4, "#2f9e44") + shine(28, 26, 6, 3, -20);
  A.manette = P("M22 34 h56 q16 0 18 22 q2 26 -12 26 q-8 0 -14 -12 h-36 q-6 12 -14 12 q-14 0 -12 -26 q2 -22 18 -22z", "#845ef7") + R(24, 46, 6, 18, 2, "#fff", false) + R(18, 52, 18, 6, 2, "#fff", false) + C(68, 48, 4.5, "#ffd43b") + C(78, 56, 4.5, "#51cf66") + C(60, 56, 4.5, "#4dabf7") + C(68, 64, 4.5, "#fa5252") + shine(32, 40, 8, 2.5, -5);
  /* home */
  A.maison = R(18, 46, 64, 46, 3, "#ffe3c2") + P("M8 50 l42 -38 l42 38z", "#e8590c") + R(62, 18, 10, 18, 2, "#adb5bd") + R(42, 64, 16, 28, 3, "#4dabf7") + C(54, 79, 1.8, "#ffd43b", false) + R(24, 56, 14, 14, 2, "#d0ebff") + R(64, 56, 14, 14, 2, "#d0ebff") + L("M31 56 v14 M24 63 h14 M71 56 v14 M64 63 h14", 2) + L("M4 92 h92", 3.5, "#51cf66");
  A.cuisine = E(42, 62, 30, 20, "#495057") + E(42, 58, 24, 14, "#868e96", false) + L("M72 60 l22 -6", 7) + E(36, 58, 10, 8, "#fff") + C(36, 58, 4.5, "#ffd43b") + L("M30 30 q-4 -8 0 -14 M44 28 q-4 -8 0 -14", 2.6, "#adb5bd");
  A.lit = R(8, 60, 84, 16, 4, "#a0663a") + R(8, 34, 10, 58, 3, "#8a5a3b") + R(82, 48, 10, 44, 3, "#8a5a3b") + R(18, 48, 64, 14, 4, "#4dabf7") + E(30, 46, 10, 6, "#fff") + R(40, 44, 42, 8, 4, "#74c0fc") + star(58, 52, 5, "#ffe066");
  A.bain = R(8, 46, 84, 10, 5, "#fff") + P("M12 56 h76 q-2 24 -24 26 h-28 q-22 -2 -24 -26z", "#fff") + L("M28 82 l-4 10 M72 82 l4 10", 4) + L("M84 46 v-26 q0 -8 -8 -8 q-8 0 -8 8", 3.4) + C(34, 40, 7, "#d0ebff") + C(46, 36, 9, "#d0ebff") + C(60, 40, 6, "#d0ebff") + G(E(0, 0, 7, 5, "#ffd43b") + C(5, -6, 4, "#ffd43b") + P("M8 -6 l4 1 l-4 2z", "#ff922b", false), "translate(64 46)");
  A.salon = R(10, 48, 80, 36, 10, "#e64980") + R(18, 30, 64, 30, 10, "#f06595") + R(6, 46, 16, 30, 7, "#e64980") + R(78, 46, 16, 30, 7, "#e64980") + L("M50 34 v22", 2.4, "#c2255c") + R(14, 84, 6, 8, 2, "#8a5a3b") + R(80, 84, 6, 8, 2, "#8a5a3b") + shine(30, 38, 8, 3, 0);
  A.jardin = L("M50 92 v-30", 0) + R(44, 56, 12, 36, 3, "#a0663a") + C(50, 36, 26, "#51cf66") + C(32, 46, 16, "#40c057") + C(68, 46, 16, "#40c057") + C(40, 30, 4, "#fa5252") + C(60, 40, 4, "#fa5252") + C(52, 26, 4, "#fa5252") + L("M4 92 h92", 3.5, "#2f9e44") + shine(40, 22, 8, 3, -20);
  A.porte = R(24, 8, 52, 86, 6, "#e8590c") + R(32, 18, 36, 26, 4, "#ff922b") + R(32, 52, 36, 32, 4, "#ff922b") + C(66, 52, 3.4, "#ffd43b");
  A.fenetre = R(14, 14, 72, 66, 4, "#a5d8ff") + L("M50 14 v66 M14 47 h72", 4) + cloud(22, 22, .38) + P("M8 80 h84 v8 h-84z", "#fff") + P("M14 14 q12 30 0 66 M86 14 q-12 30 0 66", "#ff8787");
  /* transport */
  A.voiture = P("M10 66 q0 -12 10 -14 l12 -16 q4 -6 12 -6 h18 q8 0 12 6 l10 16 q8 2 8 14 v8 h-82z", "#fa5252") + P("M34 38 h14 v14 h-22z M54 38 h10 q4 0 6 4 l6 10 h-22z", "#d0ebff") + wheel(28, 76, 10) + wheel(72, 76, 10) + C(88, 64, 3, "#ffe066");
  A.bus = R(6, 24, 88, 52, 10, "#fcc419") + [12, 32, 52].map(x => R(x, 32, 16, 16, 3, "#d0ebff")).join("") + R(72, 32, 16, 30, 3, "#d0ebff") + L("M6 56 h66", 3) + wheel(26, 78, 10) + wheel(74, 78, 10) + C(90, 66, 3, "#fff");
  A.train = R(14, 20, 72, 58, 14, "#4c6ef5") + R(24, 28, 52, 22, 6, "#d0ebff") + C(32, 64, 5, "#ffe066") + C(68, 64, 5, "#ffe066") + R(40, 60, 20, 8, 3, "#364fc7") + L("M28 78 l-10 14 M72 78 l10 14", 4) + L("M10 92 h80", 4) + shine(30, 24, 8, 2, 0);
  A.velo = C(26, 66, 18, "none").replace('fill="none"', 'fill="none" stroke-width="5"') + C(74, 66, 18, "none").replace('fill="none"', 'fill="none" stroke-width="5"') + L("M26 66 l16 -26 h28 l4 26 M42 40 l14 26 l14 -26 M26 66 h30", 4, "#fa5252") + L("M38 36 h10 M70 40 l-2 -12 h8", 4) + C(56, 66, 4, INK, false);
  A.avion = G(P("M-44 0 q0 -10 14 -10 h56 q18 0 22 10 q-4 10 -22 10 h-56 q-14 0 -14 -10z", "#fff") + P("M-6 -8 l-14 -30 h12 l22 30z M-6 8 l-14 30 h12 l22 -30z", "#4dabf7") + P("M-38 -8 l-8 -18 h8 l12 18z", "#4dabf7") + [-20, -10, 0, 10].map(x => C(x, -2, 3, "#a5d8ff")).join(""), "translate(52 50) rotate(-18)");
  A.bateau = P("M8 66 h84 l-12 20 h-60z", "#e8590c") + L("M50 66 v-56", 4) + P("M50 14 l32 46 h-32z", "#fff") + P("M46 22 l-30 38 h30z", "#4dabf7") + P("M50 10 l14 5 l-14 5z", "#fa5252") + L("M2 92 q8 -6 16 0 q8 6 16 0 q8 -6 16 0 q8 6 16 0 q8 -6 16 0 q8 6 16 0", 3.5, "#4dabf7");
  A.moto = C(22, 70, 16, "none").replace('fill="none"', 'fill="none" stroke-width="7"') + C(78, 70, 16, "none").replace('fill="none"', 'fill="none" stroke-width="7"') + P("M30 56 q4 -16 20 -16 h14 l14 30 h-22 q-4 -14 -26 -14z", "#fa5252") + E(46, 42, 14, 5, INK, false) + L("M64 40 l6 -14 h10", 4) + C(84, 50, 4, "#ffe066") + C(22, 70, 4, INK, false) + C(78, 70, 4, INK, false);
  A.fusee = G(P("M0 -46 q20 18 20 50 v12 h-40 v-12 q0 -32 20 -50z", "#f1f3f5") + P("M-20 4 l-14 22 h14z M20 4 l14 22 h-14z", "#fa5252") + C(0, -10, 9, "#4dabf7") + shine(-3, -13, 3, 2, -30) + P("M-12 16 q12 30 24 0z", "#ff922b") + P("M-6 16 q6 18 12 0z", "#ffd43b", false), "translate(50 50) rotate(30)");
  /* scenery for stories */
  A.lune = P("M62 12 a38 38 0 1 0 26 60 a32 32 0 1 1 -26 -60z", "#ffe066") + C(48, 64, 4, "#fab005", false) + C(36, 42, 3, "#fab005", false);
  A.etoile = star(50, 52, 42) + shine(40, 38, 6, 3, -30);
  A.brille = star(50, 50, 30, "#fff3bf") + star(20, 22, 12, "#ffe066") + star(82, 78, 14, "#ffe066");
  A.carotte = carrot(48, 26, 2, 20);
  A.panier = P("M14 50 h72 l-8 40 h-56z", "#e8a35a") + L("M20 60 h60 M22 70 h56 M24 80 h52 M32 50 l4 40 M50 50 v40 M68 50 l-4 40", 2.2, "#b86b2a") + P("M24 50 q26 -50 52 0", "none").replace('fill="none"', 'fill="none" stroke-width="5"') + carrot(36, 30, .9, -20) + carrot(54, 26, .9, 10) + carrot(66, 32, .9, 30);
  A.tracteur = R(14, 42, 40, 26, 4, "#40c057") + R(30, 22, 26, 26, 3, "#40c057") + R(35, 27, 16, 14, 2, "#d0ebff") + R(54, 50, 30, 18, 4, "#40c057") + R(74, 34, 5, 16, 2, "#495057") + wheel(30, 72, 18) + wheel(74, 78, 11);
  A.palette = P("M50 12 q38 0 38 32 q0 14 -14 14 h-10 q-8 0 -8 8 q0 8 4 12 q4 10 -10 10 q-38 0 -38 -38 q0 -38 38 -38z", "#ffd8a8") + C(30, 40, 6, "#fa5252") + C(46, 28, 6, "#fcc419") + C(64, 30, 6, "#40c057") + C(74, 44, 6, "#4c6ef5") + C(30, 62, 6, "#be4bdb") + C(50, 50, 4, "#fff");
  A.arbre = A.jardin;
  A.pommier = A.jardin.replace(/#fa5252/g, "#e03131");
  A.ecoleB = R(14, 40, 72, 52, 3, "#ffe3c2") + P("M8 44 l42 -26 l42 26z", "#4c6ef5") + R(42, 66, 16, 26, 2, "#e8590c") + R(22, 52, 14, 12, 2, "#d0ebff") + R(64, 52, 14, 12, 2, "#d0ebff") + L("M50 18 v-12", 2.6) + P("M50 6 h14 l-3 4 l3 4 h-14z", "#fa5252") + C(50, 34, 5, "#fff");
  A.reveil = C(50, 54, 32, "#fa5252") + C(50, 54, 25, "#fff") + L("M50 54 v-16 M50 54 l12 6", 3.4) + C(22, 22, 10, "#ffd43b") + C(78, 22, 10, "#ffd43b") + L("M30 84 l-6 10 M70 84 l6 10", 4);
  A.toboggan = L("M20 92 v-62 M36 92 v-62 M20 46 h16 M20 62 h16 M20 78 h16", 4, "#4dabf7") + P("M30 30 h12 q10 0 16 10 l30 46 q4 6 -4 6 h-8 l-30 -44 q-4 -6 -10 -6h-6z", "#fa5252");
  A.parapluie = P("M8 52 q0 -38 42 -38 q42 0 42 38 q-7 -7 -14 0 q-7 -7 -14 0 q-7 -7 -14 0 q-7 -7 -14 0 q-7 -7 -14 0 q-7 -7 -14 0z", "#f06595") + L("M50 14 v-6 M50 52 v34 q0 8 -8 8 q-6 0 -6 -6", 3.6) + P("M36 50 q14 -36 14 -36 q0 0 14 36", "none");
  A.feuille = P("M20 80 q-4 -50 60 -64 q4 56 -60 64z", "#ff922b") + L("M20 80 q22 -26 50 -56", 2.6, "#e8590c");
  A.micro = C(50, 30, 18, "#adb5bd") + L("M38 24 h24 M36 32 h28 M38 40 h24", 2, "#868e96") + P("M40 46 h20 l-4 40 h-12z", "#fa5252") + C(80, 22, 4, "#4dabf7", false) + L("M76 30 q8 -2 10 -10", 2.4, "#4dabf7");
  A.valise = R(14, 34, 72, 54, 8, "#e8590c") + P("M38 34 v-10 q0 -4 4 -4 h16 q4 0 4 4 v10", "none").replace('fill="none"', 'fill="none" stroke-width="5"') + L("M34 34 v54 M66 34 v54", 5, "#a0663a") + C(26, 50, 5, "#ffd43b") + R(54, 66, 22, 12, 3, "#fff", true, -10);
  A.lit_soleil = A.lit;
  A.peinture = R(18, 14, 64, 56, 4, "#fff") + sun(38, 36, 7).replace(/stroke-width="4.5"/g, 'stroke-width="2.4"') + P("M22 66 q14 -20 26 -6 q14 -18 30 6z", "#69db7c") + L("M30 70 l-10 24 M70 70 l10 24 M50 70 v24", 3.4, "#a0663a");
  A.boom = P("M50 8 l8 22 l22 -8 l-10 20 l22 8 l-22 8 l10 20 l-22 -8 l-8 22 l-8 -22 l-22 8 l10 -20 l-22 -8 l22 -8 l-10 -20 l22 8z", "#ffd43b") + P("M50 26 l4 12 l12 -4 l-6 10 l12 6 l-12 4 l6 10 l-12 -4 l-4 12 l-4 -12 l-12 4 l6 -10 l-12 -4 l12 -6 l-6 -10 l12 4z", "#ff922b", false);
  A.cafe = A.cuisine;
  A.zzz = `<text x="20" y="80" font-family="Fredoka,sans-serif" font-weight="700" font-size="44" fill="#7c8db5" stroke="none">Z<tspan dx="-2" dy="-24" font-size="30">z</tspan><tspan dy="-18" font-size="20">z</tspan></text>`;
  A.coeur = A.merci;
  A.ciel = sun(30, 34, 14) + cloud(36, 40, .75) + P("M60 80 q-20 -12 -20 -26 q0 -10 10 -10 q6 0 10 6 q4 -6 10 -6 q10 0 10 10 q0 14 -20 26z", "#4dabf7");
  A.coeurbleu = P("M50 86 q-36 -24 -36 -48 q0 -18 18 -18 q12 0 18 12 q6 -12 18 -12 q18 0 18 18 q0 24 -36 48z", "#4dabf7") + shine(30, 34, 7, 4, -40);
  A.aube = C(50, 74, 26, "#ff922b") + L("M4 74 h92", 4, "#fab005") + P("M4 74 h92 v22 h-92z", "#ffe8cc", false) + L("M50 38 v-10 M24 50 l-7 -7 M76 50 l7 -7", 4, "#ff922b");
  A.miam = C(50, 50, 40, "#ffd43b") + L("M30 40 q6 -6 12 0 M58 40 q6 -6 12 0", 3.6) + P("M28 56 q22 26 44 0z", "#fff") + P("M52 62 q10 20 18 2", "#ff7b93");
  A.dodo = C(50, 54, 36, "#ffd43b") + L("M30 50 q6 5 12 0 M58 50 q6 5 12 0", 3.6) + E(50, 70, 5, 6, "#e8506a") + zzz(70, 26);

  /* stickers: a prize per lesson, drawn bigger and shinier */
  A.st_bonjour = A.arc;
  A.st_nombres = A.fusee;
  A.st_couleurs = E(30, 40, 20, 24, "#f783ac", true, -30) + E(70, 40, 20, 24, "#4dabf7", true, 30) + E(34, 70, 14, 16, "#ffd43b", true, 30) + E(66, 70, 14, 16, "#69db7c", true, -30) + E(50, 54, 6, 30, INK) + L("M48 24 q-6 -12 -14 -14 M52 24 q6 -12 14 -14", 2.6) + C(30, 40, 6, "#fff", false) + C(70, 40, 6, "#fff", false);
  A.st_famille = A.glace;
  A.st_animaux = P("M14 90 v-26 q0 -26 30 -30 l4 -14 q16 -6 30 4 q10 8 6 18 q-6 6 -18 4 l-4 22 q14 0 16 22z", "#69db7c") + [40, 52, 64].map(x => P(`M${x} 32 l4 -10 l4 10z`, "#ffd43b")).join("") + C(70, 24, 3, INK, false) + L("M74 34 q4 2 8 0", 2.2) + E(30, 70, 6, 4, "#40c057", false);
  A.st_fete = P("M14 74 l-4 -46 l22 20 l18 -32 l18 32 l22 -20 l-4 46z", "#ffd43b") + R(12, 74, 76, 14, 4, "#fab005") + C(50, 50, 6, "#e03131") + C(28, 60, 4, "#4dabf7") + C(72, 60, 4, "#4dabf7") + C(10, 28, 4, "#ffd43b") + C(90, 28, 4, "#ffd43b") + C(50, 16, 4, "#ffd43b");
  A.st_corps = FAM.pierre("cheer");
  A.st_miam = P("M50 24 q30 0 30 26 q0 34 -30 44 q-30 -10 -30 -44 q0 -26 30 -26z", "#fa5252") + P("M38 22 q12 -14 24 0 q-12 8 -24 0z", "#51cf66") + [[38, 44], [50, 38], [62, 44], [44, 58], [56, 58], [50, 74]].map(([x, y]) => E(x, y, 1.6, 2.4, "#ffe066", false)).join("") + shine(36, 40, 4, 8, 20);
  A.st_habits = R(8, 38, 38, 26, 13, INK) + R(54, 38, 38, 26, 13, INK) + L("M46 46 q4 -6 8 0 M8 46 l-6 -6 M92 46 l6 -6", 4) + shine(18, 46, 6, 3, -20) + shine(64, 46, 6, 3, -20);
  A.st_meteo = C(50, 70, 24, "#fff") + C(50, 34, 16, "#fff") + C(44, 30, 2.4, INK, false) + C(56, 30, 2.4, INK, false) + P("M50 36 l12 3 l-12 3z", "#ff922b") + R(36, 14, 28, 6, 2, INK) + R(42, 2, 16, 14, 2, INK) + C(50, 62, 2.6, INK, false) + C(50, 74, 2.6, INK, false) + P("M36 48 q14 8 28 0 l2 6 q-16 8 -32 0z", "#fa5252");
  A.st_vingt = P("M30 16 h40 v22 q0 24 -20 26 q-20 -2 -20 -26z", "#ffd43b") + L("M30 22 q-16 0 -14 14 q2 10 14 10 M70 22 q16 0 14 14 q-2 10 -14 10", 4, "#fab005") + R(44, 64, 12, 12, 0, "#fab005") + R(32, 76, 36, 12, 4, "#e8590c") + star(50, 36, 9, "#fff");
  A.st_fete2 = E(48, 66, 26, 20, "#fff") + C(30, 40, 16, "#fff") + P("M30 24 l-6 -22 l12 20z", "#ffd43b") + P("M18 30 q-10 -4 -8 6 q-10 2 -4 10", "none").replace('fill="none"', 'fill="none" stroke="#f783ac" stroke-width="6"') + C(26, 38, 2.6, INK, false) + R(30, 80, 8, 14, 3, "#fff") + R(58, 80, 8, 14, 3, "#fff") + P("M74 60 q20 -4 16 20 q-6 -10 -16 -8z", "#b197fc") + blush(20, 20, 46);
  A.st_ecole = chouette("happy");
  A.st_jouets = C(50, 50, 34, "#e64980") + C(50, 50, 22, "#f783ac", false) + C(50, 50, 6, "#fff") + L("M50 16 v-12", 2.4) + shine(36, 32, 7, 3, -35);
  A.st_maison = R(14, 40, 72, 52, 2, "#adb5bd") + [14, 30, 46, 62, 78].map(x => R(x, 32, 8, 10, 0, "#adb5bd")).join("") + R(40, 64, 20, 28, 10, "#8a5a3b") + R(18, 14, 16, 30, 0, "#ced4da") + R(66, 14, 16, 30, 0, "#ced4da") + P("M26 14 v-10 l10 4 l-10 4", "#fa5252");
  A.st_jours = star(50, 50, 44, "#ffd43b") + C(40, 46, 3, INK, false) + C(60, 46, 3, INK, false) + L("M42 58 q8 7 16 0", 3) + blush(32, 68, 56) + shine(38, 32, 6, 3, -30);
  A.st_transports = E(50, 60, 42, 14, "#adb5bd") + P("M26 54 q4 -30 24 -30 q20 0 24 30z", "#a5d8ff") + [22, 36, 50, 64, 78].map(x => C(x, 62, 3, "#ffd43b")).join("") + C(50, 40, 6, "#69db7c") + C(48, 38, 1.4, INK, false) + C(53, 38, 1.4, INK, false);
  A.st_fete3 = P("M10 60 q10 -40 46 -36 q20 2 30 16 l8 -6 l-2 14 q-6 18 -30 20 h-30 q-14 -2 -22 -8z", "#40c057") + P("M30 30 l4 -14 l8 12 l6 -14 l6 14 l8 -10 l2 12", "#ffd43b") + C(74, 40, 4, "#fff") + C(75, 40, 2, INK, false) + P("M90 52 q8 -2 8 4 q-6 2 -8 -4z", "#ff922b") + E(40, 50, 16, 8, "#8ce99a", false);
  /* lesson icons not covered by a word */
  A.nombres = `<text x="50" y="66" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="46" fill="#fff" stroke="${INK}" stroke-width="3" paint-order="stroke">123</text>`;
  A.vingt = A.nombres.replace(">123<", ">20<").replace('font-size="46"', 'font-size="60"').replace('y="66"', 'y="72"');
  A.note = P("M34 74 v-52 l40 -10 v52", "none").replace('fill="none"', 'fill="none" stroke-width="6"') + E(26, 76, 11, 8, "#be4bdb", true, -20) + E(66, 66, 11, 8, "#be4bdb", true, -20) + P("M34 22 l40 -10 v12 l-40 10z", INK, false);
  A.cartes = R(14, 22, 44, 60, 8, "#4dabf7", true, -12) + R(42, 18, 44, 60, 8, "#fff", true, 10) + G(FAM.pierre("happy"), "translate(44 26) scale(.42)");
  A.fete = P("M18 92 l20 -56 l36 36z", "#ffd43b") + L("M26 72 l18 12 M32 56 l26 18", 4, "#fa5252") + C(70, 22, 4, "#4dabf7", false) + C(82, 42, 4, "#fa5252", false) + C(56, 14, 3, "#69db7c", false) + L("M48 30 q6 -10 0 -18 M66 50 q10 -6 18 0 M84 22 l8 -8", 3, "#be4bdb");
  A.carnaval = P("M10 30 q40 -14 80 0 q2 30 -18 40 q-14 6 -22 -8 q-8 14 -22 8 q-20 -10 -18 -40z", "#be4bdb") + E(32, 42, 9, 6, "#fff") + E(68, 42, 9, 6, "#fff") + C(32, 42, 3.6, INK, false) + C(68, 42, 3.6, INK, false) + P("M90 30 q8 -24 -4 -26 q-2 12 4 26z", "#ffd43b") + C(50, 26, 4, "#ffd43b");
  A.semaine = R(10, 18, 80, 72, 10, "#fff") + R(10, 18, 80, 20, 10, "#fa5252") + R(10, 30, 80, 8, 0, "#fa5252", false) + L("M30 10 v14 M70 10 v14", 4) + [0, 1, 2, 3].map(i => C(26 + i * 16, 54, 4, i === 1 ? "#fa5252" : "#dee2e6", false)).join("") + [0, 1, 2].map(i => C(26 + i * 16, 72, 4, "#dee2e6", false)).join("");
  A.pique = A.panier;

  /* walking away: Pierre from behind with his tail */
  A.walk = E(39, 21, 8, 19, "#fdfbf7", true, -12) + E(62, 21, 8, 19, "#fdfbf7", true, 18) + E(50, 80, 17, 15, "#fdfbf7") + mariniere(50, 80, 17, 15, "#2f4a9e") + C(50, 86, 6, "#fff") + E(40, 94, 8, 4.5, "#fdfbf7") + E(62, 92, 8, 4.5, "#fdfbf7", true, -20) + G(baguette, "translate(100 0) scale(-1 1)") + E(32, 76, 5, 8, "#fdfbf7", true, 30) + E(68, 76, 5, 8, "#fdfbf7", true, -30) + E(50, 49, 24, 20.5, "#fdfbf7") + neckerchief("#e03131") + beret("#2f5bd3", "#1f3f9e") + E(78, 28, 0, 0, "none") + C(80, 30, 9, "#ffe066", false).replace("/>", ' opacity=".7"/>') + `<text x="74" y="36" font-size="16" stroke="none" fill="${INK}" font-family="Fredoka,sans-serif" font-weight="700">♪</text>`;

  /* ==== Unit 4: around town ==== */
  /* little stars and flowers with no outline, which would swallow them at this size */
  const twinkle = (x, y, r, f) => star(x, y, r, f).replace("/>", ' stroke="none"/>');
  const blossom = (x, y, r, f) => [0, 72, 144, 216, 288].map(a => C(x + r * Math.cos(a * Math.PI / 180), y + r * Math.sin(a * Math.PI / 180), r * .75, f, false)).join("") + C(x, y, r * .5, "#ffd43b", false);
  /* a shop front: coloured wall, striped awning, door and window, with its own sign on top */
  const awning = (y, a, b) => [0, 1, 2, 3, 4, 5].map(i => P(`M${11 + i * 13} ${y} h13 v12 q-6.5 8 -13 0z`, i % 2 ? b : a)).join("");
  const shop = (wall, a, b, sign) => R(14, 34, 72, 58, 3, wall) + awning(34, a, b) + R(58, 62, 18, 30, 2, "#a0663a") + C(72, 78, 1.8, "#ffd43b", false) + R(21, 60, 30, 20, 2, "#d0ebff") + sign + L("M4 92 h92", 3.5, "#adb5bd");
  A.boulangerie = shop("#ffe8cc", "#e8590c", "#fff", G(croissant, "translate(20 -72) scale(1.2)")) + G(E(0, 0, 3, 11, "#e8a84c"), "translate(30 71) rotate(20)") + G(E(0, 0, 3, 11, "#e8a84c"), "translate(41 71) rotate(20)");
  A.marche = L("M16 40 v52 M84 40 v52", 4, "#8a5a3b") + P("M20 12 h60 l8 22 h-76z", "#fff") + [0, 2, 4].map(i => P(`M${20 + i * 12} 12 h12 l${-1 + i * .9} 22 h-13z`, "#40c057")).join("") + awning(34, "#40c057", "#fff") + C(26, 60, 6, "#fa5252") + C(37, 60, 6, "#fa5252") + C(31, 53, 6, "#fa5252") + C(50, 60, 6, "#ff922b") + C(61, 60, 6, "#ff922b") + C(55, 53, 6, "#ff922b") + E(74, 58, 8, 7, "#51cf66") + R(12, 65, 76, 14, 3, "#e8a35a") + R(16, 79, 68, 13, 2, "#c98b4a") + L("M38 66 v12 M64 66 v12", 2.4, "#8a5a3b");
  A.parc = P("M2 70 q24 -14 48 -6 q26 -10 48 4 v28 h-96z", "#8ce99a") + R(22, 44, 8, 28, 2, "#a0663a") + C(26, 32, 18, "#51cf66") + shine(20, 24, 5, 3, -30) + C(78, 20, 9, "#ffd43b") + L("M46 66 h42 M46 58 h42", 6, "#e8a35a") + L("M46 66 h42 M46 58 h42", 2) + L("M52 68 v14 M82 68 v14 M52 58 v8 M82 58 v8", 4) + blossom(14, 86, 5, "#ff8fb3") + blossom(38, 88, 5, "#fff");
  A.piscine = R(6, 34, 88, 56, 12, "#e9ecef") + R(13, 41, 74, 42, 8, "#4dabf7") + L("M20 54 q6 -5 12 0 q6 5 12 0 M54 70 q6 -5 12 0 q6 5 12 0 M24 73 q6 -5 12 0", 3, "#d0ebff") + L("M70 58 v-38 q0 -8 7 -8 M84 58 v-38 q0 -8 7 -8 M70 30 h14 M70 43 h14", 3.6) + C(44, 60, 10, "#fa5252") + C(44, 60, 4.5, "#4dabf7") + L("M44 50 v5 M44 65 v5 M34 60 h5 M49 60 h5", 3, "#fff");
  A.biblio = R(10, 10, 80, 82, 4, "#c98b4a") + [16, 43, 69].map(y => R(17, y, 66, 21, 1, "#7a4b2a")).join("")
    + [[20, 19, "#fa5252"], [29, 16, "#4dabf7"], [38, 18, "#ffd43b"], [47, 15, "#51cf66"], [68, 18, "#b197fc"]].map(([x, h, c]) => R(x, 37 - h, 8, h, 1, c)).join("") + R(57, 21, 8, 16, 1, "#ff922b", true, 14)
    + [[22, 17, "#b197fc"], [31, 19, "#ff922b"], [48, 16, "#fa5252"], [57, 19, "#4dabf7"], [66, 15, "#ffd43b"]].map(([x, h, c]) => R(x, 64 - h, 8, h, 1, c)).join("")
    + [[20, 18, "#51cf66"], [36, 15, "#ffd43b"], [45, 18, "#f783ac"], [54, 17, "#4dabf7"], [71, 16, "#fa5252"]].map(([x, h, c]) => R(x, 90 - h, 8, h, 1, c)).join("");
  A.cinema = R(12, 42, 76, 44, 5, "#495057") + G(R(12, 28, 76, 13, 2, "#fff") + [0, 1, 2, 3].map(i => P(`M${16 + i * 19} 28 h9 l-6 13 h-9z`, INK, false)).join(""), "rotate(-9 12 41)") + R(12, 42, 76, 12, 2, "#fff") + [0, 1, 2, 3].map(i => P(`M${18 + i * 19} 42 h9 l6 12 h-9z`, INK, false)).join("") + star(50, 70, 11);
  A.resto = C(50, 52, 27, "#fff") + C(50, 52, 17, "#e7f5ff") + L("M12 22 v16 q0 6 5 6 q5 0 5 -6 v-16 M17 22 v62", 4) + P("M84 20 q-10 10 -8 32 h8z", "#dee2e6") + L("M84 20 v64", 4) + P("M50 62 q-13 -9 -13 -16 q0 -6 6 -6 q5 0 7 5 q2 -5 7 -5 q6 0 6 6 q0 7 -13 16z", "#ff6b8a");
  A.gare = R(8, 40, 84, 50, 3, "#ffd8a8") + P("M4 42 l24 -14 h44 l24 14z", "#4c6ef5") + R(36, 12, 28, 40, 3, "#ffe8cc") + C(50, 30, 10, "#fff") + L("M50 30 v-6 M50 30 l4 3", 2.6) + P("M36 90 v-20 q0 -12 14 -12 q14 0 14 12 v20z", "#495057") + R(40, 66, 20, 18, 5, "#fa5252") + R(43, 69, 14, 7, 2, "#d0ebff") + C(44, 80, 1.8, "#ffe066", false) + C(56, 80, 1.8, "#ffe066", false) + R(15, 54, 13, 16, 2, "#d0ebff") + R(72, 54, 13, 16, 2, "#d0ebff") + L("M4 92 h92", 3.5, "#868e96");
  /* jobs: rabbits of the town, each dressed for work */
  const cap = (col, dark, badge) => P("M30 33 q-4 -16 20 -17 q24 1 20 17 q-20 -7 -40 0z", col) + P("M31 33 q19 -8 38 0 q2 5 -3 6 q-16 -6 -32 0 q-5 -1 -3 -6z", dark) + (badge || "");
  A.boulanger = rabbit({ fur: "#f3e7da", body: "#fff", tummy: "#e9ecef", prop: baguette, neck: neckerchief("#e8590c"), top: P("M34 34 v-11 q-10 -1 -8 -10 q3 -8 12 -5 q4 -7 12 -7 q8 0 12 7 q9 -3 12 5 q2 9 -8 10 v11 q-16 -6 -32 0z", "#fff") + L("M42 28 v-8 M50 27 v-9 M58 28 v-8", 2, "#ced4da") });
  A.medecin = rabbit({ fur: "#dcdce4", body: "#fff", tummy: false, neck: L("M38 67 q0 16 10 16 M62 67 q0 8 -4 10", 3, "#4c6ef5") + C(49, 84, 4, "#ced4da"), prop: R(8, 74, 24, 18, 4, "#fff") + L("M15 74 v-4 h10 v4", 2.8) + L("M20 78 v10 M15 83 h10", 3.6, "#e03131"), top: L("M28 40 q22 -14 44 0", 4, "#adb5bd") + C(50, 32, 6.5, "#e7f5ff") });
  A.pompier = rabbit({ fur: "#d8b08a", inner: "#f4b7a6", body: "#364fc7", tummy: false, neck: L("M36 78 h28 M35 86 h30", 4, "#ffd43b"), prop: L("M8 92 q-4 -14 10 -14 q8 0 8 -8", 5, "#868e96") + drop(26, 58, .45), top: P("M28 37 q0 -23 22 -23 q22 0 22 23z", "#e03131") + P("M22 37 q28 -9 56 0 q-2 6 -8 4 q-20 -6 -40 0 q-6 2 -8 -4z", "#c92a2a") + P("M43 32 v-10 l7 -4 l7 4 v10z", "#ffd43b") });
  A.policiere = rabbit({ fur: "#fff4e6", body: "#4c6ef5", tummy: false, neck: P("M47 68 h6 l2 14 l-5 5 l-5 -5z", "#2b2d6f") + twinkle(59, 79, 7), prop: G(C(0, 0, 9, "#fff") + C(0, 0, 9, "none") + L("M-5 0 h10", 3.4, "#e03131") + L("M0 9 v14", 3.6, "#8a5a3b"), "translate(20 66)"), top: cap("#364fc7", "#1f2a6b", twinkle(50, 25, 8)) });
  A.veto = rabbit({ fur: "#eadfd0", body: "#38d9a9", tummy: false, neck: G(E(0, 2, 5, 4, "#fff", false) + C(-5, -3, 2, "#fff", false) + C(0, -5, 2, "#fff", false) + C(5, -3, 2, "#fff", false), "translate(54 80)"), top: tricolourBow(70, 25, 1) }) + G(A.chien, "translate(0 58) scale(.42)");
  A.facteur = rabbit({ fur: "#cfd1da", body: "#ffd43b", tummy: false, neck: L("M36 68 L62 90", 4, "#1864ab"), prop: R(6, 70, 28, 20, 2, "#fff", true, -8) + L("M8 73 l13 9 l11 -12", 2.6), top: cap("#1c7ed6", "#1864ab", C(50, 25, 3.6, "#ffd43b")) });
  A.chanteuse = rabbit({ mood: "cheer", fur: "#fffaf0", body: "#f06595", tummy: false, neck: twinkle(50, 82, 9), top: blossom(30, 28, 6, "#ffa94d") }) + G(P("M-3 4 h6 l-1.5 20 h-3z", INK) + C(0, 0, 6.5, "#ced4da"), "translate(32 64) rotate(18)") + `<text x="78" y="26" font-size="24" stroke="none" fill="#be4bdb">♪</text><text x="4" y="34" font-size="20" stroke="none" fill="#4c6ef5">♫</text>`;
  A.astronaute = twinkle(10, 16, 8) + twinkle(90, 26, 9) + twinkle(91, 80, 7) + E(50, 80, 27, 18, "#f1f3f5") + rabbit({ body: "#f1f3f5", tummy: false, neck: R(41, 76, 18, 11, 3, "#4dabf7") + C(46, 81, 2, "#fa5252", false) + C(53, 81, 2, "#ffd43b", false) }) + E(50, 37, 33, 36, "#a5d8ff").replace("/>", ' fill-opacity=".28"/>') + L("M28 26 q5 -14 16 -18", 3.4, "#fff") + P("M28 66 q22 10 44 0 l1 6 q-23 10 -46 0z", "#ff922b");
  /* zoo */
  A.lion = [...Array(12).keys()].map(i => C(50 + 29 * Math.cos(i * Math.PI / 6), 48 + 29 * Math.sin(i * Math.PI / 6), 11, "#e8590c")).join("") + C(50, 48, 30, "#e8590c", false) + C(30, 27, 7, "#ffc078") + C(70, 27, 7, "#ffc078") + C(50, 50, 25, "#ffc078") + eyes(41, 59, 46, "happy") + P("M45 53 h10 l-5 6z", INK) + mouth(50, 61, "happy") + blush(33, 67, 57) + shine(40, 33, 6, 3, -20);
  A.elephant = E(22, 44, 19, 24, "#91a7c4") + E(78, 44, 19, 24, "#91a7c4") + E(23, 45, 11, 15, "#ffc9d6", false) + E(77, 45, 11, 15, "#ffc9d6", false) + C(50, 44, 26, "#a9bcd6") + P("M41 54 q-2 26 6 34 q8 6 14 -2 q2 -6 -4 -6 q-4 4 -5 -2 q-1 -10 7 -24z", "#a9bcd6") + L("M44 66 h9 M45 74 h7", 2, "#7089ab") + eyes(38, 62, 42, "happy") + blush(32, 68, 53) + P("M37 60 q-6 8 -1 14 q5 -4 4 -11z M63 60 q6 8 1 14 q-5 -4 -4 -11z", "#fff") + shine(42, 26, 7, 3, -15);
  A.girafe = P("M44 50 h22 l8 48 h-30z", "#ffd43b") + L("M38 20 v-10 M56 20 v-10", 3.6) + C(38, 9, 4, "#a0663a") + C(56, 9, 4, "#a0663a") + E(21, 28, 9, 5, "#ffd43b", true, 20) + E(73, 28, 9, 5, "#ffd43b", true, -20) + E(47, 34, 21, 19, "#ffd43b") + E(47, 49, 17, 11, "#ffe8cc") + eyes(39, 55, 32, "happy") + C(42, 47, 1.8, "#a0663a", false) + C(52, 47, 1.8, "#a0663a", false) + L("M41 53 q6 4 12 0", 2.4) + E(57, 69, 5, 4, "#c77a2b", false) + E(65, 80, 4, 5, "#c77a2b", false) + E(52, 85, 5, 4, "#c77a2b", false) + E(62, 93, 5, 3, "#c77a2b", false);
  A.singe = C(20, 48, 12, "#a0663a") + C(80, 48, 12, "#a0663a") + C(20, 48, 6, "#ffd8b1", false) + C(80, 48, 6, "#ffd8b1", false) + E(50, 84, 19, 13, "#a0663a") + E(50, 87, 10, 9, "#ffd8b1", false) + C(50, 46, 29, "#a0663a") + P("M50 34 q-6 -9 -15 -5 q-10 6 -5 18 q-7 22 20 22 q27 0 20 -22 q5 -12 -5 -18 q-9 -4 -15 5z", "#ffd8b1") + eyes(41, 59, 43, "happy") + C(48, 53, 1.4, INK, false) + C(52, 53, 1.4, INK, false) + P("M40 58 q10 11 20 0z", "#e8506a") + P("M46 18 q2 -8 8 -9 q-3 5 0 9z", "#a0663a") + blush(33, 67, 53);
  A.croco = P("M58 78 q24 4 36 -14 q2 24 -24 28 h-36 q-16 0 -16 -12z", "#51cf66") + P("M40 34 q6 -14 18 -10 q24 2 26 28 q0 24 -26 26 h-46 q-10 -2 -8 -10 l34 -8 l-34 -8 q-2 -10 8 -12z", "#69db7c") + P("M6 60 l32 0 l-32 8z", "#e8506a", false) + P("M9 52 l4 7 l4 -7 l4 7 l4 -7 l4 7 l4 -7", "#fff") + P("M10 69 l4 -6 l4 6 l4 -6 l4 6 l4 -5", "#fff") + C(50, 30, 9, "#fff") + C(48, 30, 4, INK, false) + C(49.5, 28.4, 1.4, "#fff", false) + C(12, 44, 1.8, INK, false) + [[70, 26], [80, 37], [86, 51]].map(([x, y]) => P(`M${x - 5} ${y + 2} l8 -8 l3 11z`, "#2f9e44")).join("") + E(64, 62, 8, 6, "#8ce99a", false) + R(34, 86, 10, 9, 4, "#51cf66") + R(62, 86, 10, 9, 4, "#51cf66");
  A.zebre = P("M44 58 h26 l8 40 h-36z", "#fff") + P("M52 14 q22 2 24 46 l-10 2 q2 -30 -18 -40z", INK) + E(34, 18, 6, 11, "#fff", true, -20) + E(58, 16, 6, 11, "#fff", true, 20) + E(46, 40, 21, 23, "#fff") + P("M46 18 l-5 13 h10z", INK, false) + L("M27 34 l8 3 M26 42 l7 1 M66 34 l-8 3 M66 42 l-7 1 M50 72 l24 -4 M50 82 l26 -4 M50 92 l28 -4", 3.8) + E(44, 60, 17, 12, "#868e96") + C(38, 58, 2, INK, false) + C(50, 58, 2, INK, false) + L("M37 65 q7 5 14 0", 2.4) + eyes(38, 55, 42, "happy");
  A.ours = C(27, 24, 11, "#8a5a3b") + C(73, 24, 11, "#8a5a3b") + C(27, 24, 5, "#c99b6d", false) + C(73, 24, 5, "#c99b6d", false) + E(50, 86, 26, 14, "#8a5a3b") + C(50, 48, 31, "#8a5a3b") + E(50, 58, 15, 12, "#e8c9a0") + E(50, 52, 6, 4.4, INK, false) + L("M50 56 v4 M44 61 q3 4 6 0 q3 4 6 0", 2.4) + eyes(37, 63, 43, "happy") + blush(28, 72, 55) + shine(38, 26, 8, 3.5, -20);
  A.serpent = L("M20 86 h46 q18 0 18 -14 q0 -13 -18 -13 h-22 q-18 0 -18 -13 q0 -14 18 -14 h12", 20) + L("M20 86 h46 q18 0 18 -14 q0 -13 -18 -13 h-22 q-18 0 -18 -13 q0 -14 18 -14 h12", 14, "#51cf66") + L("M34 86 h8 M56 86 h8 M56 59 h-8 M27 50 l1 -8", 13, "#ffd43b") + E(66, 28, 19, 15, "#69db7c") + eyes(61, 74, 25, "happy") + L("M60 34 q7 4 14 0", 2.4) + L("M84 32 h9 l4 -4 M93 32 l4 4", 2.6, "#e03131") + shine(58, 18, 5, 2.5, -20);
  /* at the restaurant */
  A.pizza = P("M12 24 q38 -20 76 0 l-38 70z", "#ffd43b") + P("M10 26 q40 -22 80 0 q4 -8 -3 -12 q-37 -18 -74 0 q-7 4 -3 12z", "#e8a35a") + C(38, 36, 7, "#e03131") + C(62, 38, 7, "#e03131") + C(50, 60, 7, "#e03131") + E(51, 44, 4, 2.4, "#40c057", false, 30) + E(43, 52, 4, 2.4, "#40c057", false, -30) + E(58, 53, 3.6, 2.2, "#40c057", false, 10);
  A.frites = [[26, 22, -8], [36, 12, -4], [46, 18, 2], [55, 10, 3], [64, 18, 8], [31, 30, -10], [68, 28, 12]].map(([x, y, r]) => R(x, y, 9, 46, 1.5, "#ffe066", true, r)).join("") + P("M20 46 q30 14 60 0 l-7 46 h-46z", "#e03131") + P("M50 62 q-11 -7 -11 -13 M50 82 q-12 -8 -12 -14 q0 -5 5 -5 q5 0 7 5 q2 -5 7 -5 q5 0 5 5 q0 6 -12 14z", "#ffd43b").replace("M50 62 q-11 -7 -11 -13 ", "");
  A.pates = P("M18 54 q2 -28 32 -28 q30 0 32 28z", "#ffe066") + L("M26 50 q6 -18 16 -8 q8 10 16 -4 q8 -8 14 12 M34 36 q8 -8 16 2 q8 8 16 -2 M42 52 q6 -10 14 0", 2.6, "#f59f00") + P("M36 32 q14 -14 28 0 q2 8 -6 7 q-8 6 -14 0 q-9 1 -8 -7z", "#e03131") + P("M50 24 q4 -9 12 -7 q-2 8 -12 7z", "#40c057") + P("M10 54 h80 q-2 30 -26 34 h-28 q-24 -4 -26 -34z", "#4dabf7") + shine(28, 66, 4, 8, -20);
  A.soupe = L("M36 32 q-6 -8 0 -14 q6 -6 0 -12 M52 30 q-6 -8 0 -14 q6 -6 0 -12", 3.2, "#adb5bd") + L("M70 48 L92 18", 5) + P("M8 50 h84 q-4 34 -30 38 h-24 q-26 -4 -30 -38z", "#fff") + E(50, 50, 42, 11, "#ff922b") + E(36, 49, 6, 3, "#ffd8a8", false) + E(56, 53, 5, 2.4, "#51cf66", false) + E(66, 47, 5, 2.4, "#ffd8a8", false) + L("M16 66 q34 14 68 0", 3, "#4dabf7");
  A.salade = C(28, 42, 14, "#51cf66") + C(48, 32, 16, "#69db7c") + C(70, 42, 14, "#51cf66") + C(40, 48, 10, "#8ce99a") + C(60, 30, 7, "#fa5252") + C(32, 34, 6, "#fa5252") + E(56, 47, 9, 7, "#fff") + C(56, 47, 3.8, "#ffd43b", false) + P("M8 52 h84 q-4 34 -28 38 h-28 q-24 -4 -28 -38z", "#c98b4a") + L("M16 66 q34 10 68 0", 2.6, "#8a5a3b") + shine(24, 62, 3, 6, -20);
  A.poulet = G(R(-5, 14, 10, 30, 4, "#fff") + C(-5, 45, 6, "#fff") + C(5, 45, 6, "#fff") + R(-3.4, 16, 6.8, 26, 2, "#fff", false), "translate(56 48) rotate(-45)") + P("M68 62 q-26 10 -44 -4 q-18 -18 -6 -36 q16 -18 38 -8 q22 14 12 48z", "#d9782d") + shine(28, 30, 9, 4, -45) + L("M46 24 q8 4 10 12 M30 48 q6 4 12 3", 2.4, "#a8501b");
  A.crepe = E(50, 74, 44, 14, "#fff") + P("M50 22 q34 14 34 48 q-34 12 -68 0 q4 -34 34 -48z", "#f5c57a") + P("M50 22 q14 18 10 52 M50 22 q-10 20 -6 52", "none") + L("M26 60 q8 -8 12 2 q6 8 12 -4 q6 -8 12 4 q6 6 12 -4", 4, "#7a4b2a") + E(66, 32, 9, 8, "#fa5252") + P("M60 25 q6 -6 13 0 q-6 4 -13 0z", "#40c057") + C(64, 34, .9, "#ffe066", false) + C(69, 33, .9, "#ffe066", false);
  A.jus = L("M56 40 l10 -32 h12", 4.4, "#fa5252") + P("M26 26 h44 l-5 64 q0 4 -4 4 h-26 q-4 0 -4 -4z", "#fff") + P("M28 42 h40 l-4 46 q0 3 -3 3 h-26 q-3 0 -3 -3z", "#ffa94d", false) + C(74, 34, 14, "#ff922b") + C(74, 34, 9.5, "#ffd8a8", false) + L("M74 25 v18 M65 34 h18 M68 28 l12 12 M80 28 l-12 12", 1.8, "#ff922b") + shine(36, 60, 3, 12, 0);
  /* where is it? Lou and a box; the arrows point at the side */
  const box = (x, y, s) => G(R(0, 0, 40, 34, 2, "#e8b06a") + R(-3, -4, 46, 11, 2, "#d99a4e") + R(16, 7, 8, 9, 0, "#ffe8cc", false), `translate(${x} ${y}) scale(${s})`);
  const louAt = (x, y, s, m) => G(lou(m), `translate(${x} ${y}) scale(${s})`);
  const floor = L("M4 94 h92", 3.5, "#ced4da");
  const table = P("M10 38 h80 l4 11 h-88z", "#e8b06a") + L("M17 50 v43 M83 50 v43", 6, "#a0663a");
  A.table = floor + table;
  A.sur = floor + box(26, 58, 1.05) + louAt(20, -4, .59, "cheer");
  A.sous = floor + louAt(26, 47, .48, "happy") + P("M10 32 h80 l4 11 h-88z", "#e8b06a") + L("M17 44 v49 M83 44 v49", 6, "#a0663a");
  A.dans = floor + R(22, 48, 56, 14, 2, "#a8702f") + louAt(17, 12, .66, "happy") + P("M22 58 l-12 -10 l-3 8 l14 11z M78 58 l12 -10 l3 8 l-14 11z", "#d99a4e") + R(20, 57, 60, 36, 2, "#e8b06a") + R(44, 57, 12, 12, 0, "#ffe8cc", false);
  A.devant = floor + box(18, 28, 1.6) + louAt(22, 40, .55, "happy");
  A.derriere = floor + louAt(18, 6, .64, "happy") + box(16, 46, 1.38);
  A.cote = floor + box(6, 56, 1.05) + louAt(46, 41, .54, "happy");
  const arrow = P("M8 34 l22 -22 v12 h22 v20 h-22 v12z", "#4dabf7");
  A.gauche = arrow + louAt(2, 46, .5, "happy") + `<text x="77" y="88" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="30" fill="#4dabf7" stroke="none">G</text>`;
  A.droite = G(arrow, "translate(100 0) scale(-1 1)").replace("#4dabf7", "#ff922b") + louAt(48, 46, .5, "happy") + `<text x="23" y="88" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="30" fill="#ff922b" stroke="none">D</text>`;
  A.souris = L("M70 82 q26 4 22 -18", 3.4, "#ff9db5") + E(50, 78, 23, 15, "#ced4da") + C(28, 32, 15, "#ced4da") + C(72, 32, 15, "#ced4da") + C(28, 32, 8, "#ffc9d6", false) + C(72, 32, 8, "#ffc9d6", false) + E(50, 52, 24, 21, "#dee2e6") + eyes(41, 59, 48, "happy") + C(50, 57, 3.4, "#ff7b9c") + L("M45 63 q5 4 10 0", 2.4) + L("M34 57 h-10 M34 61 l-9 3 M66 57 h10 M66 61 l9 3", 1.6, "#868e96") + blush(34, 66, 58);
  /* the mouse story: one picture for each place, so the scene shows what the words say */
  const mouseAt = (x, y, k) => G(A.souris, `translate(${x} ${y}) scale(${k})`);
  A.sourissur = floor + mouseAt(28, 1, .4) + table;
  A.sourissous = floor + mouseAt(30, 56, .4) + G(A.lit, "translate(0 -14)") + L("M13 76 v16 M87 76 v16", 8, "#8a5a3b");
  A.sourisdevant = floor + G(lou("sleep"), "translate(12 -8) scale(.86)") + mouseAt(48, 54, .42);
  A.sourisdans = floor + mouseAt(24, -2, .52) + G(A.sac.replace(/<path d="M34 30[^>]*>/, ""), "translate(0 4)");
  A.sourisder = floor + mouseAt(50, 38, .56) + G(FAM.pierre("think").replace(baguette, ""), "translate(-14 4) scale(.92)");

  /* ==== Unit 5: all year round ==== */
  /* Pierre in action */
  const speed = L("M4 40 h14 M2 54 h12 M6 68 h12", 3.4, "#74c0fc");
  A.cours = speed + E(54, 95, 24, 3, "#ced4da", false) + G(L("M44 84 l-14 6 M58 84 l12 4", 8) + rabbit({ mood: "happy", tummy: false, stripes: mariniere(50, 80, 17, 15, "#2f4a9e"), neck: neckerchief("#e03131"), top: beret("#2f5bd3", "#1f3f9e") }), "translate(12 0) rotate(10 50 60) scale(.92)");
  A.saute = E(50, 94, 18, 3.4, "#adb5bd", false) + L("M34 88 v-8 M50 90 v-7 M66 88 v-8", 3.2, "#74c0fc") + G(FAM.pierre("cheer").replace(baguette, ""), "translate(12 -3) scale(.78)");
  A.danse = G(FAM.pierre("cheer").replace(baguette, ""), "rotate(-9 50 90)") + `<text x="82" y="30" font-size="24" stroke="none" fill="#be4bdb">♪</text><text x="2" y="30" font-size="24" stroke="none" fill="#4c6ef5">♫</text><text x="84" y="88" font-size="20" stroke="none" fill="#e8590c">♫</text>`;
  A.nage = G(FAM.pierre("cheer").replace(baguette, ""), "translate(8 2) scale(.84)") + P("M0 66 q8 -8 16 0 q8 8 17 0 q8 -8 17 0 q8 8 17 0 q8 -8 17 0 q8 8 16 0 v34 h-100z", "#4dabf7") + L("M12 82 q6 -5 12 0 q6 5 12 0 M56 86 q6 -5 12 0 q6 5 12 0", 3, "#d0ebff");
  A.chante = FAM.pierre("cheer").replace(baguette, "") + G(P("M-3 4 h6 l-1.5 22 h-3z", INK) + C(0, 0, 7, "#ced4da"), "translate(32 65) rotate(18)") + `<text x="80" y="30" font-size="24" stroke="none" fill="#be4bdb">♪</text>`;
  A.lis = FAM.pierre("hold") + P("M50 74 q-14 -7 -27 -2 v19 q13 -5 27 2 q14 -7 27 -2 v-19 q-13 -5 -27 2z", "#e03131") + P("M50 73 q-12 -6 -23 -3 v16 q11 -3 23 3 q12 -6 23 -3 v-16 q-11 -3 -23 3z", "#fff") + L("M50 73 v16 M32 75 h11 M32 80 h11 M57 75 h11 M57 80 h11", 2, "#adb5bd");
  A.dessine = G(FAM.pierre("happy").replace(baguette, ""), "translate(-10 0)") + R(56, 56, 38, 34, 2, "#fff", true, 5) + G(sun(0, 0, 5).replace(/stroke-width="4.5"/g, 'stroke-width="2"'), "translate(80 70) scale(.8)") + G(R(-3, -14, 6, 22, 1, "#ffd43b") + P("M-3 8 l3 7 l3 -7z", "#ffe8cc"), "translate(62 72) rotate(30)");
  A.dors = L("M8 40 v52", 6, "#8a5a3b") + G(FAM.pierre("sleep").replace(baguette, ""), "translate(-4 4) scale(.8)") + P("M12 68 q22 -10 44 -2 h32 q6 0 6 6 v14 h-82z", "#4dabf7") + twinkle(36, 78, 7) + twinkle(66, 77, 7) + R(6, 85, 88, 8, 3, "#a0663a");
  /* feelings: Pierre's face, close up */
  const feel = (m, extra) => `<svg x="4" y="0" width="92" height="100" viewBox="19 0 62 67.4">${FAM.pierre(m)}</svg>` + (extra || "");
  A.content = feel("cheer", twinkle(9, 22, 9) + twinkle(92, 40, 7));
  A.triste = feel("sad", drop(33, 84, .55, "#74c0fc"));
  A.fache = feel("angry", L("M8 40 q-6 -8 2 -14 M92 40 q6 -8 -2 -14 M12 24 q-4 -6 2 -10", 3.4, "#fa5252"));
  A.fatigue = feel("tired");
  A.surpris = feel("surprised", L("M7 44 l-5 -5 M6 56 h-5 M93 44 l5 -5 M94 56 h5", 3.4, "#ffa94d"));
  A.malade = feel("sick", G(R(-2.6, -20, 5.2, 24, 2.6, "#fff") + C(0, 6, 4.4, "#e03131") + L("M0 4 v-12", 2, "#e03131"), "translate(64 86) rotate(-62)"));
  A.timide = feel("shy", E(24, 86, 9, 12, "#fdfbf7", true, 35) + E(76, 86, 9, 12, "#fdfbf7", true, -35));
  A.peur = feel("scared", drop(12, 46, .5, "#74c0fc") + drop(89, 52, .5, "#74c0fc"));
  /* clocks: the short hand is red so it is easy to read */
  const clock = (h, m, face) => {
    const hand = (deg, len, w, col) => { const a = (deg - 90) * Math.PI / 180; return L(`M50 50 L${(50 + len * Math.cos(a)).toFixed(1)} ${(50 + len * Math.sin(a)).toFixed(1)}`, w, col); };
    return C(50, 50, 43, "#4dabf7") + C(50, 50, 36, face || "#fff") + [...Array(12).keys()].map(i => { const a = i * Math.PI / 6 - Math.PI / 2; return `<text x="${(50 + 28.5 * Math.cos(a)).toFixed(1)}" y="${(53.6 + 28.5 * Math.sin(a)).toFixed(1)}" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="10.5" fill="${face ? "#fff" : INK}" stroke="none">${i || 12}</text>`; }).join("")
      + hand(m * 6, 24, 4, face ? "#fff" : INK) + hand(h * 30 + m / 2, 15, 6, "#fa5252") + C(50, 50, 4, "#ffd43b");
  };
  A.h1 = clock(1, 0); A.h3 = clock(3, 0); A.h6 = clock(6, 0); A.h8 = clock(8, 0); A.h10 = clock(10, 0); A.h230 = clock(2, 30);
  A.midi = clock(12, 0) + G(sun(0, 0, 11), "translate(90 10) scale(.6)");
  A.minuit = clock(12, 0, "#364fc7") + G(A.lune, "translate(74 -8) scale(.32)") + twinkle(12, 14, 9);
  /* seasons and special days */
  const trunk = P("M44 94 q4 -24 0 -40 h12 q-4 16 0 40z", "#a0663a") + L("M50 60 l-16 -18 M50 60 l16 -20 M50 56 v-26", 5, "#a0663a");
  A.printemps = trunk + C(32, 38, 17, "#b2f2bb") + C(68, 38, 17, "#b2f2bb") + C(50, 26, 20, "#b2f2bb") + C(50, 40, 14, "#b2f2bb", false) + [[30, 36], [44, 22], [60, 24], [70, 40], [50, 40], [38, 48]].map(([x, y]) => blossom(x, y, 4.4, "#ff8fb3")).join("") + L("M4 94 h92", 3.5, "#51cf66") + blossom(16, 84, 5, "#ff8fb3") + blossom(84, 84, 5, "#ffa94d");
  A.ete = trunk + C(32, 40, 17, "#40c057") + C(68, 40, 17, "#40c057") + C(50, 28, 20, "#40c057") + C(50, 42, 14, "#40c057", false) + C(34, 42, 4, "#fa5252") + C(52, 30, 4, "#fa5252") + C(66, 44, 4, "#fa5252") + G(sun(0, 0, 14), "translate(84 16) scale(.8)") + L("M4 94 h92", 3.5, "#2f9e44");
  A.automne = trunk + C(32, 40, 17, "#ff922b") + C(68, 40, 17, "#e8590c") + C(50, 28, 20, "#ffa94d") + C(50, 42, 13, "#ff922b", false) + [[16, 70, 30, "#e8590c"], [80, 72, -30, "#ff922b"], [26, 88, 80, "#ffd43b"], [70, 90, -70, "#fa5252"], [88, 88, 20, "#ffa94d"]].map(([x, y, r, f]) => E(x, y, 6.5, 3.8, f, true, r)).join("") + L("M4 95 h92", 3, "#c98b4a");
  A.hiver = trunk + L("M34 42 l-10 0 M34 42 l0 -12 M66 40 l10 0 M66 40 l0 -12 M50 40 l-7 -10 M50 38 l7 -10", 4, "#a0663a") + L("M22 39 h11 M67 37 h11 M50 27 v2", 4, "#fff") + [[14, 20], [32, 14], [54, 10], [76, 16], [90, 34], [10, 48], [88, 58], [24, 62], [72, 62]].map(([x, y]) => C(x, y, 3.2, "#d0ebff").replace("/>", ' stroke="#74c0fc" stroke-width="1.6"/>')).join("") + P("M2 96 q14 -16 34 -8 q18 -8 32 0 q18 -6 30 8z", "#fff");
  A.noel = R(43, 80, 14, 14, 2, "#a0663a") + P("M50 34 l34 48 h-68z", "#2f9e44") + P("M50 20 l26 38 h-52z", "#40c057") + P("M50 10 l18 26 h-36z", "#51cf66") + star(50, 11, 10) + [[40, 48, "#fa5252"], [58, 52, "#ffd43b"], [32, 72, "#4dabf7"], [50, 70, "#fa5252"], [68, 74, "#f783ac"], [52, 32, "#ffd43b"]].map(([x, y, f]) => C(x, y, 4, f)).join("");
  A.paques = P("M50 8 q30 22 30 52 q0 32 -30 32 q-30 0 -30 -32 q0 -30 30 -52z", "#ffd8e6") + P("M22 48 l9 8 l9 -8 l10 8 l10 -8 l9 8 l9 -8 l2 14 q-30 10 -60 0z", "#9775fa") + [34, 50, 66].map(x => C(x, 78, 4, "#ffd43b")).join("") + [40, 58].map(x => C(x, 34, 4, "#4dabf7")).join("") + shine(38, 26, 4, 8, 25);
  A.anniv = R(16, 46, 68, 46, 4, "#4dabf7") + R(10, 34, 80, 16, 4, "#74c0fc") + R(43, 34, 14, 58, 0, "#ffd43b") + P("M50 34 q-26 -4 -24 -18 q8 -12 24 18z M50 34 q26 -4 24 -18 q-8 -12 -24 18z", "#fa5252") + C(50, 32, 5, "#fa5252") + twinkle(29, 72, 8, "#fff") + twinkle(71, 72, 8, "#fff");
  A.vacances = R(12, 38, 60, 52, 8, "#ff922b") + P("M30 38 v-10 q0 -4 4 -4 h16 q4 0 4 4 v10", "none").replace('fill="none"', 'fill="none" stroke-width="5"') + L("M26 38 v52 M58 38 v52", 4, "#a0663a") + C(42, 64, 9, "#69db7c") + P("M56 34 q-2 -20 22 -22 q22 2 18 24 q-20 -8 -40 -2z", "#ffe066") + L("M55 35 q22 -10 42 2", 5, "#f06595") + G(A.avion, "translate(2 -2) scale(.36)");
  A.bonhomme = E(50, 94, 34, 4, "#d0ebff", false) + C(50, 70, 23, "#fff") + C(50, 36, 17, "#fff") + C(44, 33, 2.4, INK, false) + C(56, 33, 2.4, INK, false) + P("M50 38 l13 3 l-13 3z", "#ff922b") + R(34, 17, 32, 6, 2, INK) + R(40, 3, 20, 15, 2, INK) + C(50, 66, 2.6, INK, false) + C(50, 78, 2.6, INK, false) + P("M34 50 q16 8 32 0 l2 6 q-18 8 -36 0z", "#40c057") + L("M27 64 l-16 -10 M73 64 l16 -10", 3.6, "#a0663a");
  /* at the beach */
  const waves = (y, col) => P(`M0 ${y} q8 -8 17 0 q8 8 17 0 q8 -8 16 0 q8 8 17 0 q8 -8 17 0 q8 8 16 0 v${100 - y} h-100z`, col);
  A.plage = R(0, 46, 100, 22, 0, "#4dabf7", false) + P("M0 64 q30 -8 60 2 q24 6 40 0 v34 h-100z", "#ffe8a3") + L("M52 88 L44 24", 4, "#a0663a") + P("M8 46 q4 -34 34 -36 q30 -2 42 26 q-8 -5 -14 2 q-7 -7 -15 1 q-7 -6 -15 3 q-8 -5 -16 4 q-8 -5 -16 0z", "#fa5252") + P("M42 10 q-12 14 -8 32 q8 -7 15 -3 q8 -8 7 -4 q-2 -16 -14 -25z", "#fff") + C(86, 16, 9, "#ffd43b") + R(60, 80, 32, 11, 3, "#69db7c", true, -4) + L("M70 80 l1 10 M82 79 l1 10", 2.4, "#fff");
  A.mer = C(78, 24, 11, "#ffd43b") + waves(44, "#74c0fc") + waves(60, "#4dabf7") + waves(78, "#228be6") + G(A.bateau, "translate(12 8) scale(.42)") + L("M60 92 q6 -5 12 0 M14 72 q6 -5 12 0", 2.6, "#fff");
  A.coquillage = P("M50 90 q-10 0 -12 -8 q-34 -20 -28 -42 q4 -14 16 -12 q4 -14 14 -12 q4 -8 10 -8 q6 0 10 8 q10 -2 14 12 q12 -2 16 12 q6 22 -28 42 q-2 8 -12 8z", "#ffc9de") + L("M50 82 v-72 M44 80 L30 26 M56 80 L70 26 M40 78 L14 40 M60 78 L86 40", 2.6, "#e64980") + shine(34, 40, 4, 8, 20);
  A.crabe = L("M24 66 l-14 8 M26 74 l-12 12 M76 66 l14 8 M74 74 l12 12 M28 54 l-10 -14 M72 54 l10 -14", 4.6, "#e03131") + P("M18 42 q-14 -8 -8 -24 l8 10 l8 -10 q8 14 -8 24z M82 42 q14 -8 8 -24 l-8 10 l-8 -10 q-8 14 8 24z", "#ff6b6b") + E(50, 64, 30, 20, "#ff6b6b") + L("M42 46 v-10 M58 46 v-10", 4) + C(42, 34, 7, "#fff") + C(58, 34, 7, "#fff") + C(43, 35, 3.2, INK, false) + C(59, 35, 3.2, INK, false) + L("M42 66 q8 7 16 0", 2.8) + blush(32, 68, 63) + shine(38, 52, 7, 3, -15);
  A.chateau = E(50, 90, 46, 7, "#ffe8a3") + R(18, 50, 64, 40, 2, "#f5c97a") + [18, 34, 50, 66].map(x => R(x, 42, 9, 10, 1, "#f5c97a")).join("") + R(10, 34, 20, 56, 2, "#ffd98e") + R(70, 34, 20, 56, 2, "#ffd98e") + P("M8 34 l12 -18 l12 18z M68 34 l12 -18 l12 18z", "#e8a84c") + P("M42 90 v-14 q0 -9 8 -9 q8 0 8 9 v14z", "#8a5a3b") + L("M50 42 v-28", 3) + P("M50 12 l18 6 l-18 7z", "#fa5252") + C(20, 52, 3.4, "#a8702f") + C(80, 52, 3.4, "#a8702f") + C(34, 62, 1.4, "#c98b4a", false) + C(66, 66, 1.4, "#c98b4a", false) + C(30, 78, 1.4, "#c98b4a", false);
  A.seau = P("M22 36 q28 -52 56 0", "none").replace('fill="none"', 'fill="none" stroke-width="4.4"') + G(R(-3, -30, 6, 34, 2, "#ffd43b") + P("M-9 -30 q9 -22 18 0 v6 h-18z", "#ffd43b"), "translate(70 34) rotate(18)") + E(50, 38, 30, 9, "#ffe8a3") + P("M20 38 q30 16 60 0 l-8 52 q-22 8 -44 0z", "#fa5252") + star(50, 68, 11) + shine(32, 62, 3, 11, -6);
  A.maillot = P("M24 26 h52 q4 0 4 5 l6 47 q-15 7 -30 3 l-6 -27 l-6 27 q-15 4 -30 -3 l6 -47 q0 -5 4 -5z", "#22b8cf") + R(22, 22, 56, 12, 3, "#ffd43b") + L("M46 29 l-4 12 M54 29 l4 12", 2.6, "#fff") + blossom(30, 60, 5, "#fff") + blossom(70, 58, 5, "#fff") + blossom(62, 44, 3.6, "#fff");
  A.lunettes = L("M10 42 l-6 -8 M90 42 l6 -8", 4.4) + P("M8 40 h36 q3 0 2 6 q-2 24 -19 24 q-19 0 -21 -24 q-1 -6 2 -6z M56 40 h36 q3 0 2 6 q-2 24 -21 24 q-17 0 -19 -24 q-1 -6 2 -6z", "#5f3dc4") + L("M44 44 q6 -5 12 0", 4.4, "#f06595") + L("M8 40 h36 M56 40 h36", 5, "#f06595") + shine(20, 50, 6, 3, -35) + shine(68, 50, 6, 3, -35);

  /* review parties and stickers for units 4 and 5 */
  A.kermesse = P("M12 48 h76 v44 h-76z", "#fff") + [0, 2, 4].map(i => P(`M${12 + i * 15.2} 48 h15.2 v44 h-15.2z`, "#fa5252")).join("") + P("M50 16 q12 22 44 32 q-10 8 -18 0 q-8 8 -17 0 q-9 8 -18 0 q-9 8 -17 0 q-8 8 -18 0 q32 -10 44 -32z", "#ffd43b") + P("M38 92 q2 -26 12 -32 q10 6 12 32z", INK) + L("M50 16 v-10", 3) + P("M50 4 l15 4 l-15 5z", "#4dabf7") + L("M4 92 h92", 3.5, "#51cf66");
  const burst = (x, y, r, col) => [...Array(10).keys()].map(i => { const a = i * Math.PI / 5; return L(`M${(x + r * .35 * Math.cos(a)).toFixed(1)} ${(y + r * .35 * Math.sin(a)).toFixed(1)} L${(x + r * .8 * Math.cos(a)).toFixed(1)} ${(y + r * .8 * Math.sin(a)).toFixed(1)}`, 3.4, col) + C(x + r * Math.cos(a), y + r * Math.sin(a), 1.8, col, false); }).join("");
  A.feu = R(4, 4, 92, 92, 16, "#2b2d6f") + burst(36, 34, 22, "#ffd43b") + burst(70, 52, 18, "#ff8fab") + burst(34, 72, 13, "#69db7c") + C(76, 20, 1.6, "#fff", false) + C(14, 54, 1.6, "#fff", false) + C(58, 84, 1.6, "#fff", false);
  A.st_ville = P("M50 4 l5 30 q4 30 25 58 h-16 q-4 -14 -14 -14 q-10 0 -14 14 h-16 q21 -28 25 -58z", "#c98b4a") + R(36, 58, 28, 6, 1, "#a8702f") + R(42, 34, 16, 5, 1, "#a8702f") + L("M45 42 l8 14 M55 42 l-8 14", 2, "#8a5a3b") + P("M50 4 h13 v7 h-13z", "#fa5252");
  A.st_metiers = R(6, 40, 60, 34, 4, "#e03131") + P("M66 46 h16 l12 14 v14 h-28z", "#e03131") + P("M71 50 h9 l8 10 h-17z", "#d0ebff") + L("M8 32 L64 22 M10 40 L66 30 M20 30 l1 8 M32 28 l1 8 M44 26 l1 8 M56 24 l1 8", 3, "#adb5bd") + R(72, 38, 9, 8, 3, "#4dabf7") + R(6, 58, 88, 5, 0, "#ffd43b", false) + wheel(24, 76, 10) + wheel(76, 76, 10);
  A.st_zoo = [-60, -36, -12, 12, 36, 60].map((r, i) => G(E(0, -34, 11, 24, i % 2 ? "#38d9a9" : "#22b8cf") + C(0, -46, 6, "#ffd43b") + C(0, -46, 2.8, "#364fc7", false), `translate(50 72) rotate(${r})`)).join("") + E(50, 74, 15, 19, "#4c6ef5") + C(50, 48, 11, "#4c6ef5") + C(46, 46, 2, "#fff", false) + C(54, 46, 2, "#fff", false) + C(46, 46, 1.1, INK, false) + C(54, 46, 1.1, INK, false) + P("M47 51 h6 l-3 6z", "#fab005");
  A.st_resto = P("M26 60 q-20 -4 -16 -22 q6 -18 24 -12 q6 -16 18 -16 q14 0 18 16 q18 -4 22 12 q2 18 -18 22z", "#fff") + P("M26 58 h48 v26 q-24 8 -48 0z", "#fff") + L("M26 74 q24 8 48 0", 5, "#e03131") + L("M40 34 v18 M52 30 v22 M64 34 v18", 2.4, "#ced4da");
  A.st_ou = C(50, 52, 40, "#ffd43b") + C(50, 52, 31, "#fff") + P("M50 26 l8 26 h-16z", "#fa5252") + P("M50 78 l8 -26 h-16z", "#4dabf7") + C(50, 52, 4, "#fff") + C(50, 8, 5, "none") + L("M24 52 h4 M72 52 h4", 3);
  A.st_fete4 = L("M50 46 L28 94 M50 46 L72 94", 5, "#868e96") + C(50, 44, 34, "none").replace('fill="none"', 'fill="none" stroke-width="5"') + [0, 1, 2, 3, 4, 5].map(i => { const a = i * Math.PI / 3, x = 50 + 34 * Math.cos(a), y = 44 + 34 * Math.sin(a); return L(`M50 44 L${x.toFixed(1)} ${y.toFixed(1)}`, 2.4) + C(x, y, 8, ["#fa5252", "#ffd43b", "#51cf66", "#4dabf7", "#b197fc", "#ff922b"][i]); }).join("") + C(50, 44, 7, "#f783ac");
  A.st_bouge = P("M28 4 h18 l10 34 h-14z", "#2f5bd3") + P("M72 4 h-18 l-10 34 h14z", "#e03131") + C(50, 64, 28, "#ffd43b") + C(50, 64, 20, "#ffe066") + star(50, 64, 13, "#fff") + shine(34, 50, 6, 3, -40);
  A.st_emotions = P("M50 90 q-40 -26 -40 -52 q0 -20 20 -20 q14 0 20 14 q6 -14 20 -14 q20 0 20 20 q0 26 -40 52z", "#ff6b8a") + eyes(38, 62, 44, "cheer") + mouth(50, 54, "cheer") + shine(26, 32, 7, 4, -40);
  A.st_heure = R(22, 6, 56, 9, 4, "#a0663a") + R(22, 85, 56, 9, 4, "#a0663a") + P("M29 15 h42 q0 24 -16 35 q16 11 16 35 h-42 q0 -24 16 -35 q-16 -11 -16 -35z", "#e7f5ff") + P("M36 30 h28 q-4 12 -14 19 q-10 -7 -14 -19z", "#ffd43b", false) + P("M33 84 q4 -16 17 -18 q13 2 17 18z", "#ffd43b", false) + L("M50 49 v18", 2.6, "#ffd43b");
  A.st_saisons = P("M22 78 h56 l6 16 h-68z", "#8a5a3b") + C(50, 46, 38, "#d0ebff") + P("M16 62 q34 -14 68 0 q-8 20 -34 22 q-26 -2 -34 -22z", "#fff", false) + P("M50 20 l16 24 h-7 l10 18 h-38 l10 -18 h-7z", "#40c057") + star(50, 20, 6) + [[26, 36], [34, 24], [72, 34], [66, 22], [24, 52], [77, 50]].map(([x, y]) => C(x, y, 2.6, "#fff", false)).join("") + C(50, 46, 38, "none") + shine(28, 26, 7, 3.5, -45);
  A.st_plage = P("M8 62 q6 -36 44 -40 l6 -14 q10 6 10 18 q20 12 20 40 l8 14 q-12 2 -18 -6 q-10 -22 -34 -20 q-20 2 -36 8z", "#4dabf7") + P("M8 62 q18 -10 36 -8 q20 0 28 14 q-10 -8 -28 -6 q-20 4 -36 0z", "#e7f5ff") + C(32, 44, 2.8, INK, false) + L("M12 60 q10 -2 16 -6", 2.2) + L("M4 92 q8 -7 16 0 q8 7 16 0 q8 -7 16 0 q8 7 16 0 q8 -7 16 0 q6 6 12 0", 3.6, "#228be6");
  A.st_fete5 = A.feu;

  /* ---- emoji → drawing ---- */
  const MAP = {
    "☀️": "beau", "👋": "hand", "🚶": "walk", "🙋": "{pierre:wave}", "❓": "question", "🤔": "{pierre:think}", "👍": "thumb", "🙏": "merci",
    "👩": "{maman}", "👨": "{papa}", "👦": "{frere}", "👧": "{soeur}", "👶": "{bebe}", "👵": "{mamie}", "👴": "{papi}", "👪": "famille",
    "🐶": "chien", "🐱": "chat", "🐮": "vache", "🐷": "cochon", "🦆": "canard", "🐓": "coq", "🐰": "{pierre}", "🐟": "poisson", "🐈‍⬛": "{lou}",
    "🙂": "tete", "🙆": "tete", "🤷": "epaules", "🦵": "genoux", "🦶": "pieds", "👀": "yeux", "👂": "oreilles", "👄": "bouche", "👃": "nez",
    "🍎": "pomme", "🍌": "banane", "🥖": "pain", "🧀": "fromage", "🥛": "lait", "💧": "eau", "🎂": "gateau", "🍦": "glace",
    "👕": "tshirt", "👖": "pantalon", "👗": "robe", "👟": "chaussures", "🧦": "chaussettes", "👒": "chapeau", "🧥": "manteau", "🧣": "echarpe",
    "🌧️": "pleut", "❄️": "neige", "🌬️": "vent", "🥵": "chaud", "🥶": "froid", "☁️": "nuage", "🌈": "arc", "🌦️": "pleut", "🌤️": "ciel",
    "✏️": "crayon", "🖊️": "stylo", "📕": "livre", "📖": "livre", "📓": "cahier", "✂️": "ciseaux", "📏": "regle", "🎒": "sac", "👩‍🏫": "chouette", "🧑‍🏫": "chouette",
    "⚽": "ballon", "🧸": "nounours", "🪆": "poupee", "🤖": "robot", "🪁": "cerf", "🧱": "cubes", "🧩": "puzzle", "🎮": "manette",
    "🏠": "maison", "🏡": "maison", "🍳": "cuisine", "🛏️": "lit", "🛁": "bain", "🛋️": "salon", "🌳": "jardin", "🚪": "porte", "🪟": "fenetre",
    "🚗": "voiture", "🚌": "bus", "🚆": "train", "🚲": "velo", "✈️": "avion", "⛵": "bateau", "🏍️": "moto", "🚀": "fusee",
    "🌙": "lune", "⭐": "etoile", "🌟": "etoile", "✨": "brille", "🥕": "carotte", "🧺": "panier", "🚜": "tracteur", "🎨": "palette", "🏫": "ecoleB",
    "⏰": "reveil", "🛝": "toboggan", "☂️": "parapluie", "🍂": "feuille", "🎤": "micro", "🧳": "valise", "💥": "boom", "💤": "zzz", "😴": "dodo",
    "😋": "miam", "💙": "coeurbleu", "🌅": "aube", "🔢": "nombres", "🎉": "fete", "🎭": "carnaval", "📅": "semaine", "🎯": "vingt", "💨": "vent", "🎵": "note", "🃏": "cartes", "🏆": "st_vingt",
    /* unit 4 */
    "🏪": "boulangerie", "🏬": "marche", "🏞️": "parc", "🏊": "piscine", "📚": "biblio", "🎬": "cinema", "🍽️": "resto", "🚉": "gare",
    "👨‍🍳": "boulanger", "👨‍⚕️": "medecin", "👨‍🚒": "pompier", "👮‍♀️": "policiere", "👩‍⚕️": "veto", "📮": "facteur", "👩‍🎤": "chanteuse", "👩‍🚀": "astronaute",
    "🦁": "lion", "🐘": "elephant", "🦒": "girafe", "🐵": "singe", "🐊": "croco", "🦓": "zebre", "🐻": "ours", "🐍": "serpent",
    "🍕": "pizza", "🍟": "frites", "🍝": "pates", "🍲": "soupe", "🥗": "salade", "🍗": "poulet", "🥞": "crepe", "🧃": "jus",
    "🔼": "sur", "🔽": "sous", "📥": "dans", "⏩": "devant", "⏪": "derriere", "🤝": "cote", "⬅️": "gauche", "➡️": "droite",
    "🎪": "kermesse",
    /* unit 5 */
    "🏃": "cours", "🤸": "saute", "💃": "danse", "🥽": "nage", "🎼": "chante", "🤓": "lis", "🖍️": "dessine", "🛌": "dors",
    "😀": "content", "😢": "triste", "😠": "fache", "🥱": "fatigue", "😮": "surpris", "🤒": "malade", "😳": "timide", "😱": "peur",
    "🕐": "h1", "🕒": "h3", "🕕": "h6", "🕗": "h8", "🕙": "h10", "🕛": "midi", "🌃": "minuit", "🕝": "h230",
    "🌷": "printemps", "😎": "ete", "🍁": "automne", "⛄": "hiver", "🎄": "noel", "🥚": "paques", "🎁": "anniv", "🗺️": "vacances", "☃️": "bonhomme",
    "🏖️": "plage", "🌊": "mer", "🐚": "coquillage", "🦀": "crabe", "🏰": "chateau", "🪣": "seau", "🩳": "maillot", "🕶️": "lunettes", "🎆": "feu"
  };
  /* the whole family in one picture */
  A.famille = G(FAM.papa("happy"), "translate(0 2) scale(.55)") + G(FAM.maman("happy"), "translate(45 2) scale(.55)") + G(FAM.soeur("happy"), "translate(4 48) scale(.5)") + G(FAM.pierre("cheer"), "translate(27 46) scale(.54)") + G(FAM.frere("happy"), "translate(50 48) scale(.5)");
  A.famille = svgBodyOnly(A.famille);
  function svgBodyOnly(s) { return s; }

  const CAST = { pierre: FAM.pierre, lou, maman: FAM.maman, papa: FAM.papa, frere: FAM.frere, soeur: FAM.soeur, bebe: FAM.bebe, mamie: FAM.mamie, papi: FAM.papi, chouette };
  /* a word for each character, so a screen reader or a tooltip can name them */
  const NAMES = { pierre: "Pierre", lou: "Lou", maman: "Maman", papa: "Papa", frere: "Pierre's brother", soeur: "Pierre's sister", bebe: "Baby", mamie: "Mamie", papi: "Papi", chouette: "Madame Chouette",
    sourissur: "The mouse on the table", sourissous: "The mouse under the bed", sourisdevant: "The mouse in front of Lou", sourisdans: "The mouse in the bag", sourisder: "The mouse behind Pierre" };

  function draw(key) {
    if (key.startsWith("{")) {
      const [who, mood] = key.slice(1, -1).split(":");
      if (CAST[who]) return svg(CAST[who](mood || "happy")).replace('class="art"', `class="art cast cast-${who}"`);
      key = who;
    }
    if (A[key]) return svg(A[key]);
    return null;
  }
  const seg = typeof Intl !== "undefined" && Intl.Segmenter ? new Intl.Segmenter("en", { granularity: "grapheme" }) : null;
  const graphemes = s => seg ? [...seg.segment(s)].map(x => x.segment) : [...s];
  /* turn a pic string (emoji, {cast:mood} tokens, <br>) into drawings */
  function html(str) {
    if (!str) return "";
    return String(str).split(/(\{[a-z]+(?::[a-z]+)?\}|<br>)/).map(part => {
      if (!part) return "";
      if (part === "<br>") return '<span class="art-br"></span>';
      if (part[0] === "{") return draw(part) || "";
      return graphemes(part).map(g => {
        if (!g.trim()) return "";
        const k = MAP[g] || MAP[g.replace(/️/g, "")] || MAP[g + "️"];
        const d = k && draw(k);
        return d || `<span class="emo">${g}</span>`;
      }).join("");
    }).join("");
  }
  /* how many drawings a pic string makes, so a busy scene can shrink */
  function count(str) { return (html(str).match(/<svg class="art/g) || []).length + (html(str).match(/class="emo"/g) || []).length; }
  window.ART = { html, draw, count, keys: () => Object.keys(A), cast: () => Object.keys(CAST), MAP, NAMES };
})();

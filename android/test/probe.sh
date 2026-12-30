P=com.lingobuddies.petitfrancais
sleep 20
for v in asis internet nometa blank asis; do
  adb uninstall $P >/dev/null 2>&1; adb install /tmp/$v.apk >/dev/null; adb logcat -c
  adb shell am start -W -n $P/.MainActivity | grep Total; p=$(adb shell pidof $P); echo "== $v pid $p"
  for i in $(seq 1 25); do sleep 2; q=$(adb shell pidof $P); [ "$p" = "$q" ] || { echo "PROBE $v DIED after about $((i*2))s now [$q]"; break; }; done
  [ "$p" = "$q" ] && echo "PROBE $v ALIVE 50s"
  adb logcat -d | grep -iE "petitfrancais|chromium|cr_|webview|DEBUG|libc |lowmemory|ANR|GPU" | grep -vE "crashpad: [^-]|avc:" | cut -c1-260 | tail -45
  adb exec-out screencap -p > /tmp/s.png; convert /tmp/s.png -resize 270x -quality 60 /tmp/s.jpg && echo "IMG $v $(base64 -w0 /tmp/s.jpg)"
done

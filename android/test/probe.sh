sleep 5
adb shell am start -W -a android.settings.SETTINGS | grep Total
for i in $(seq 1 15); do sleep 10; timeout 10 adb shell getprop sys.boot_completed >/tmp/x 2>&1 || { echo "PROBE control phone gone after $((i*10))s: $(cat /tmp/x)"; exit 0; }; done; echo "PROBE control phone alive"

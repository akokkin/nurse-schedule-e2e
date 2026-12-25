#!/usr/bin/env bash
set -euo pipefail

if [ -d /tmp/app-apks ]; then
  mapfile -t apks < <(find /tmp/app-apks -name '*.apk' | sort)
  echo "Installing ${#apks[@]} split APK(s)..."
  adb install-multiple -r "${apks[@]}"
else
  echo "Installing single APK..."
  adb install -r /tmp/app-artifact
fi

# Suppress background ANR dialogs and dismiss any lingering boot-time system dialog (e.g. Pixel Launcher ANR)
adb shell settings put secure anr_show_background 0 || true
adb shell am broadcast -a android.intent.action.CLOSE_SYSTEM_DIALOGS >/dev/null 2>&1 || true

set +e
npm run test:android
status=$?
set -e

if [ "$status" -ne 0 ]; then
  echo ""
  echo "=== CI Failure Diagnostics ==="
  echo "--- Focused window ---"
  adb shell dumpsys window | grep -E 'mCurrentFocus|mFocusedApp' || true
  echo "--- UI hierarchy (first 4000 bytes) ---"
  adb shell uiautomator dump /sdcard/ci_fail.xml >/dev/null 2>&1 && adb shell cat /sdcard/ci_fail.xml | head -c 4000 || true
  echo ""
  echo "--- AndroidRuntime / Flutter errors ---"
  adb logcat -d -t 100 AndroidRuntime:E flutter:E *:S || true
  echo "=== End CI Failure Diagnostics ==="
fi

exit "$status"

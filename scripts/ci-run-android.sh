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

npm run test:android

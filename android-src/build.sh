#!/bin/bash
set -e
cd /downloads/bpl/android
SDK=/downloads/sdk
BT=$SDK/android-14
AJ=$SDK/android-34/android.jar
rm -f build/base.apk build/unsigned.apk build/aligned.apk
$BT/aapt2 link -o build/base.apk -I $AJ --manifest AndroidManifest.xml -R build/res.zip -A assets \
  --java build/gen --min-sdk-version 24 --target-sdk-version 34 --version-code 2 --version-name 1.1 --auto-add-overlay
cp build/base.apk build/unsigned.apk
python3 - <<'PY'
import zipfile
z = zipfile.ZipFile('build/unsigned.apk', 'a', zipfile.ZIP_DEFLATED)
z.write('build/dex/classes.dex', 'classes.dex')
z.close()
print('entries:', zipfile.ZipFile('build/unsigned.apk').namelist()[:6])
PY
$BT/zipalign -f 4 build/unsigned.apk build/aligned.apk
$BT/apksigner sign --ks bpl.keystore --ks-pass pass:bplstore2026 --key-pass pass:bplstore2026 \
  --out /downloads/bpl/BurgerPizzaLover-1.1.apk build/aligned.apk
$BT/apksigner verify --print-certs /downloads/bpl/BurgerPizzaLover-1.1.apk | head -4
ls -l /downloads/bpl/BurgerPizzaLover-1.1.apk
$BT/aapt2 dump badging /downloads/bpl/BurgerPizzaLover-1.1.apk | head -5

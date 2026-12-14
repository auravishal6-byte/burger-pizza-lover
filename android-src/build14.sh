#!/bin/bash
set -e
cd /downloads/bpl/android
SDK=/downloads/sdk
BT=$SDK/android-14
AJ=$SDK/android-34/android.jar

rm -rf assets/www
mkdir -p assets
cp -r /downloads/bpl/www assets/www
find assets/www -name '*.map' -delete

rm -f build/base.apk build/unsigned.apk build/aligned.apk
$BT/aapt2 link -o build/base.apk -I $AJ --manifest AndroidManifest.xml -R build/res.zip -A assets \
  --java build/gen --min-sdk-version 24 --target-sdk-version 34 --version-code 5 --version-name 1.4 --auto-add-overlay
cp build/base.apk build/unsigned.apk
python3 - <<'PY'
import zipfile
z = zipfile.ZipFile('build/unsigned.apk', 'a', zipfile.ZIP_DEFLATED)
z.write('build/dex/classes.dex', 'classes.dex')
z.close()
names = zipfile.ZipFile('build/unsigned.apk').namelist()
print('entries:', len(names), 'imgs:', len([n for n in names if n.startswith('assets/www/img/')]))
PY
$BT/zipalign -f 4 build/unsigned.apk build/aligned.apk
$BT/apksigner sign --ks bpl.keystore --ks-pass pass:bplstore2026 --key-pass pass:bplstore2026 \
  --out /downloads/bpl/BurgerPizzaLover-1.4.apk build/aligned.apk
$BT/apksigner verify --print-certs /downloads/bpl/BurgerPizzaLover-1.4.apk | head -3
ls -l /downloads/bpl/BurgerPizzaLover-1.4.apk
sha256sum /downloads/bpl/BurgerPizzaLover-1.4.apk
$BT/aapt2 dump badging /downloads/bpl/BurgerPizzaLover-1.4.apk | head -4


set-item "env:KINTONE_BASE_URL" https://csnf6nhbeofd.cybozu.com
set-item "env:KINTONE_USERNAME" "kkumagai@system-renovate.co.jp"
set-item "env:KINTONE_PASSWORD" "qtm97kpa"
#set-item "env:HTTP_PROXY" "http://192.168.32.4:808"
#set-item "env:HTTPS_PROXY" "http://192.168.32.4:8080"

kintone-customize-uploader import .\customize-manifest.json
#kintone-customize-uploader --watch .\common_dev.json

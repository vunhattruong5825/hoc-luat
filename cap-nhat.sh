#!/bin/sh
# Chạy trước mỗi lần đẩy lên: gắn mã phiên bản vào CSS và JS để trình duyệt không dùng lẫn tệp cũ với tệp mới.
cd "$(dirname "$0")" || exit 1
v=$(cat style.css data.js tai-lieu.js ghi-chu-app.js lich.js app.js | sha256sum | cut -c1-8)
sed -i -E "s/(href|src)=\"(style\.css|data\.js|tai-lieu\.js|ghi-chu-app\.js|lich\.js|app\.js)(\?v=[0-9a-f]*)?\"/\1=\"\2?v=$v\"/" index.html
echo "Phiên bản $v"

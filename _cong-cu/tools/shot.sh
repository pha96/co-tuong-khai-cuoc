#!/bin/zsh
# shot.sh <thư mục bài> <số phần> [end] : chụp màn hình một phần của bài (end = đi tới nước cuối và cuộn cột chữ xuống cuối)
SP="$(cd "$(dirname "$0")/.." && pwd)"
dir=$1; n=$(basename $dir); t=$SP/shots/$n; rm -rf $t; mkdir -p $SP/shots; cp -R $dir $t
if [[ "$3" == "end" ]]; then cp $SP/tools/end.js $t/x.js; else echo "" > $t/x.js; fi
sed 's#</body>#<script src="x.js"></script></body>#' $t/index.html > $t/x.html
out=$SP/shots/$n-s$2${3:+-end}.png
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu --hide-scrollbars --window-size=1360,860 --virtual-time-budget=3000 --screenshot=$out "file://$t/x.html#s$2" >/dev/null 2>&1
echo $out

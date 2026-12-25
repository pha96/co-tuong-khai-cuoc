#!/bin/zsh
# frame.sh <số bài> <giây> : xuất khung hình video tại thời điểm đó ra SP/b<N>/frame_<giây>.jpg (rộng 800px)
SP="$(cd "$(dirname "$0")/.." && pwd)"
f=$(ls $SP/../video/ | grep -E "^$1 ?-" | head -1)
out=$SP/du-lieu/b$1/frame_$2.jpg
ffmpeg -v error -y -ss $2 -i "$SP/../video/$f" -frames:v 1 -vf scale=800:-1 $out && echo $out

# Render an HTML design in this folder to PNG + WebP with headless Chrome.
# usage: bash render.sh <name-without-.html> <width> <height> [t]   (t = transparent background)
# Needs: Google Chrome, Python with Pillow. Output: <name>.webp in this folder.
DIR="$(cd "$(dirname "$0")" && pwd -W 2>/dev/null || pwd)"
C="/c/Program Files/Google/Chrome/Application/chrome.exe"
N=$1; W=$2; H=$3; T=$4
EXTRA=""; [ "$T" = "t" ] && EXTRA="--default-background-color=00000000"
timeout 60 "$C" --headless=new --user-data-dir="$DIR/.chrome" --hide-scrollbars $EXTRA --window-size=$W,$((H+100)) --screenshot="$DIR/$N.png" "file:///$DIR/$N.html" 2>/dev/null
cd "$DIR" && python -c "
import sys
from PIL import Image
n,w,h,t=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),sys.argv[4]
im=Image.open(n+'.png').crop((0,0,w,h))
(im if t=='t' else im.convert('RGB')).save(n+'.webp','WEBP',quality=82,method=6)
print(n+'.webp', im.size)
" "$N" "$W" "$H" "${T:-x}"

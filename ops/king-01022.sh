#!/usr/bin/env bash
set -euo pipefail
export LC_ALL=C
umask 022
S=${1:?site directory required}
B=${2:?backup directory required}
V=${3:?nginx host required}
R=m-0bb5c7fb
fail(){ echo "停止：$1" >&2; exit 1; }
hash(){ sha256sum "$1" | cut -c1-64; }
check(){
  curl -qfsS --noproxy 127.0.0.1 --max-time 10 -H "Host: $V" "http://127.0.0.1/${S##*/}/$1?v=00002701022-$$-$RANDOM" | cmp -s - "$2"
}
[[ $S == /* && $B == /* && -d $S && ! -L $S && ! -L $B ]] || fail '站点或备份目录异常'
mkdir -p "$B"
exec 9>"$B/.sync.lock"
flock -n 9 || fail '已有同步任务'
[[ -f "$S/index.html" && ! -L "$S/index.html" && ! -L "$S/$R" ]] || fail '站点路径异常'
grep -qF '柒号社电竞' "$S/index.html" || fail '不是柒号社首页'
T=$(mktemp -d "$S/.sync.XXXXXXXX")
live=0
finish(){
  rc=$?
  trap - EXIT
  trap '' HUP INT TERM
  if ((live)) && ! cmp -s "$T/old" "$S/index.html"; then
    if ! cmp -s "$T/index.html" "$S/index.html"; then
      fail "首页已被其他操作更改，未再次覆盖；备份位于 $D/index.html"
    fi
    mv -fT "$T/old" "$S/index.html" || fail "请从 $D/index.html 恢复首页"
    echo '已恢复原首页'
  fi
  cd /
  rm -rf -- "$T"
  exit "$rc"
}
trap finish EXIT
trap 'exit 1' HUP INT TERM
cd "$T"
cp -p "$S/index.html" old
check '' old || fail '本机 Nginx 首页校验失败，未切换'
case $(hash old) in
  c6dfbc2cd1e627b0448f5a09dec1886b07cfcbe0567ae07362a6f8df1c3ba42e|cba36ba32fbe4bcef10ac3a9d0a44b5f545f35ddf00abe5f6289b9bcbb602e77|24ce8a8bfc2e02c3d5c43bf7788c3ce6875bc9ebcfb774333554da189d310d88|e55d84db8c413bb8f2cabed01531b9b16e10c34a5288358d35762d910f30579a|02697ebc5422bccbbb1d6402b91311fd90b51dad498ab5c35b75cc0180307373|54f53350797593e03549cd556fa47ef8ed2c3b31a11a2ef3feba76e1b6d36502|72c37d796ae9da29bad96c55298098ca074042be92314e99c31f83cd6a3b5c01|d09f2fa1df66f7bb8378b6abb0cacbc3ddecc5164ca8ee919cf4fd2621a75d22|c4df500f9c2083168e1be2d435cb31e8ee6cd23aa0e3c9e1e5c2876edf4ad565|d31a67e46d0394c2453b818725b14989d0b7a74ae7fad4bb507d65bb5c276402|673ada4b1a378f40361d8ad3d6c68f42d196f9a09fbaed8ca1ca46f839afbe0b|fdb195dc65f83cd4e2909a2465c3c9cf208203ad2ea3a4a0c865ddf5dd6a1464|e8bc25ee38d79cce43b89ec981237f1f0ba311e64f616cd4a1e28892672c1f07) ;;
  *) fail '线上首页与已核对版本不同，未覆盖' ;;
esac
mkdir src
tar -xmzf "${4:?missing archive}" --no-same-owner --no-same-permissions --strip-components=1 -C src --wildcards '*/play/*' '*/assets/*' '*/rules.js' || fail '解包失败，未切换'
[[ -z "$(find src ! -type d ! -type f -print -quit)" ]] || fail '包内包含异常文件，未切换'
mkdir "$R" "$R/assets"
cp -R src/play/art src/play/thumb src/play/club.css src/rules.js "$R/"
for img in src/play/thumb/*.webp; do
  cp "src/assets/${img##*/}" "$R/assets/"
done
sed "s@art/@$R/art/@g;s@thumb/@$R/thumb/@g;s@[.][.]/assets/@$R/assets/@g" src/play/app.js > "$R/app.js"
sed "s@art/@$R/art/@g;s@thumb/@$R/thumb/@g;s@club[.]css@$R/club.css@g;s@app[.]js@$R/app.js@g;s@[.][.]/rules[.]js@$R/rules.js@g;s@ · PLAY PREVIEW@@g;s@href=\"7se[.]html@href=\"$R/7se.html@g" src/play/index.html > index.html
for page in 7se.html 7se-pick.html; do
  sed 's@href="./?via=7se@href="../?via=7se@g' "src/play/$page" > "$R/$page"
done
find "$R" -type f | sort > files
[[ $(wc -l < files) -eq 112 ]] || fail '资源数量不符，未切换'
H=$({ echo index.html; cat files; } | xargs sha256sum | sha256sum | cut -c1-64)
[[ "$H" == bd680107faf464f0bcd5579c2d87d8cc9d2f9bad27890e01a62b9a6961f70d8b ]] || fail '验收版文件校验失败，未切换'
echo '正在核对尾数之王 0.5 倍首推和小客服营业标识，共 113 个文件'
if [[ ! -e "$S/$R" ]]; then
  cp -R "$R" ready
  chmod -R u=rwX,go=rX ready
  mv -T ready "$S/$R"
fi
[[ -d "$S/$R" && ! -L "$S/$R" ]] || fail '目标资源目录异常'
[[ -z "$(find "$S/$R" ! -type d ! -type f -print -quit)" ]] || fail '目标资源含异常文件'
while IFS= read -r f; do
  cmp -s "$S/$f" "$f" && check "$f" "$f" || fail "资源异常 $f，未切换"
done < files
cmp -s old "$S/index.html" || fail '原首页已变化，未覆盖'
if ! cmp -s old index.html; then
  D=$(mktemp -d "$B/$(date +%Y%m%d-%H%M%S)-XXXXXX")
  cp -p old "$D/index.html"
  cmp -s old "$D/index.html" || fail '备份校验失败'
  echo "原首页备份 $D/index.html"
  install -m 644 index.html new
  cmp -s old "$S/index.html" || fail '原首页已变化，未覆盖'
  live=1
  mv -fT new "$S/index.html"
fi
check '' index.html || fail '首页校验失败'
cmp -s index.html "$S/index.html" || fail '首页已变化'
live=0
echo '柒号社同步成功 00002701022 | Nginx 已验证 113 个文件'

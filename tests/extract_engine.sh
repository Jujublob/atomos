#!/bin/bash
set -e
SRC="${1:-/workspace/atomos/index.html}"
A=$(grep -n "^let PEND=" "$SRC" | cut -d: -f1)
B=$(grep -n "^const CR=" "$SRC" | cut -d: -f1)
C=$(grep -n "const DOMC" "$SRC" | cut -d: -f1)
H=$(awk '/^function huckel/{f=1;next} f&&/^}$/{print NR; exit}' "$SRC")
echo "slices: 161-$A, $B-$((C-1)), $C-$H" >&2
{ sed -n "161,${A}p" "$SRC"; echo; sed -n "${B},$((C-1))p" "$SRC"; echo; sed -n "${C},${H}p" "$SRC"; }

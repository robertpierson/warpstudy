#!/bin/sh
# sh tools/play.sh script.mjs : plays it at laptop and phone size at the same time
for s in ${SIZES:-1366x768 390x844}; do timeout ${LIMIT:-80} node --experimental-strip-types --no-warnings tools/play.mjs $1 $s & done; wait

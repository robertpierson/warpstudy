#!/bin/sh
# sh tools/sheet.sh out.png cols width a.png b.png ... : one picture from many
out=$1; cols=$2; w=$3; shift 3; n=$#; args=""; f=""; i=0; for x in "$@"; do args="$args -i $x"; f="$f[$i:v]scale=$w:-2,setsar=1[s$i];"; i=$((i+1)); done
lay=""; i=0; while [ $i -lt $n ]; do c=$((i%cols)); r=$((i/cols)); X=0; k=0; while [ $k -lt $c ]; do X="$X+w0"; k=$((k+1)); done; Y=0; k=0; while [ $k -lt $r ]; do Y="$Y+h0"; k=$((k+1)); done; lay="$lay${lay:+|}$X\_$Y"; i=$((i+1)); done
lay=$(echo "$lay" | sed 's/\\//g'); s=""; i=0; while [ $i -lt $n ]; do s="$s[s$i]"; i=$((i+1)); done
ffmpeg -y -loglevel error $args -filter_complex "$f${s}xstack=inputs=$n:layout=$lay:fill=black" -frames:v 1 "$out"

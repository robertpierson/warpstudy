# Reads tools/film-lines.json and speaks each line with Kokoro-82M (Apache-2.0). Sounds come from misaki (MIT) without eSpeak.
import json, re, sys, wave, os
import numpy as np, onnxruntime as ort
from misaki import en
base='node_modules/@huggingface/transformers/.cache/onnx-community/Kokoro-82M-v1.0-ONNX/'
vocab=json.load(open(base+'tokenizer.json',encoding='utf8'))['model']['vocab']; s=ort.InferenceSession(base+'onnx/model_quantized.onnx')
G={'b':en.G2P(trf=False,british=True,fallback=None),'a':en.G2P(trf=False,british=False,fallback=None)}
def speak(text,voice,speed,out):
  ph=G[voice[0]](text)[0]
  if '❓' in ph: print('UNKNOWN WORD in',text,ph.encode('unicode_escape').decode())
  ids=[vocab[c] for c in ph if c in vocab]; st=np.fromfile(f'node_modules/kokoro-js/voices/{voice}.bin',dtype=np.float32).reshape(-1,1,256)
  a=s.run(None,{'input_ids':np.array([[0,*ids,0]],dtype=np.int64),'style':st[len(ids)],'speed':np.array([speed],dtype=np.float32)})[0].flatten()
  loud=np.where(np.abs(a)>0.006)[0]; a=a[max(0,loud[0]-500):loud[-1]+2500]; a=a/np.abs(a).max()*0.85
  w=wave.open(out,'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(24000); w.writeframes((a*32767).astype(np.int16).tobytes()); w.close(); return round(len(a)/24000,2)
lines=json.load(open(sys.argv[1],encoding='utf8')); os.makedirs(sys.argv[2],exist_ok=True); lens={}
for i,l in enumerate(lines): lens[i]=speak(l.get('spoken',l['text']),l.get('voice','bm_george'),l.get('speed',1.0),f"{sys.argv[2]}/{i}.wav"); print(i,lens[i],l['seg'],l['at'],l['text'])
json.dump(lens,open(sys.argv[2]+'/lens.json','w'))

import sys
p='PLAN.md';s=open(p,encoding='utf8').read()
for a in sys.argv[1:]:
    k='- [ ] '+a
    if k not in s: print('no box:',a)
    s=s.replace(k,'- [x] '+a,1)
open(p,'w',encoding='utf8',newline='\n').write(s); print(s.count('- [x]'),'done',s.count('- [ ]'),'left')

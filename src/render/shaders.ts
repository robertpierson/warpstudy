import { BAYER } from './palette.ts';
export const MAX_COL = 6;
export const SHIP_VERT = /* glsl */ `
in float slot; uniform float uFlap,uWide,uPulse,uTime; out vec3 vN; out vec3 vM; flat out float vS;
void main(){ vec3 p=position; vM=p; vS=slot;
  p.y+=uFlap*p.z*p.z*0.35; p.yz*=1.0+uPulse; float wd=uWide>=1.0?1.0:mix(0.16,1.0,smoothstep(0.0,1.0,clamp(uWide*1.7-(1.1-p.x)*0.33,0.0,1.0))); p.z*=wd;
  vec4 w=modelMatrix*vec4(p,1.0); vN=mat3(modelMatrix)*vec3(normal.x,normal.y,normal.z/max(wd,0.05));
  gl_Position=projectionMatrix*viewMatrix*w; }`;
export const SHIP_FRAG = /* glsl */ `
precision highp float;
in vec3 vN; in vec3 vM; flat in float vS;
uniform vec3 uCol[6]; uniform vec3 uPatA,uPatB; uniform int uPat; uniform float uTime,uSweep,uGhost,uGlow,uBlink,uPatK;
layout(location=0) out vec4 o0; layout(location=1) out vec4 o1;
float h1(vec2 p){ return fract(sin(dot(floor(p),vec2(12.99,78.23)))*43758.5); }
float tri(float x){ return abs(fract(x)*2.0-1.0); }
vec3 paint(){
  int s=int(vS+0.5); vec3 c=uCol[s]; if(s==4) return mix(c,vec3(1.0),0.25*step(0.7,sin(uTime*5.0+vM.x*4.0)))*mix(1.0,0.55,uBlink);
  if(s==3||s==5||uPat==0) return s==5?mix(c,vec3(1.0),0.0):c;
  float x=vM.x,z=vM.z,k=uPatK,m=0.0,m2=0.0;
  if(uPat==1) m=step(0.62,tri(x*2.2*k));                                        // bands
  else if(uPat==2) m=step(length(fract(vec2(x,z)*4.0*k)-0.5),0.3);              // spots
  else if(uPat==3) m=step(0.5,fract((floor(x*5.0*k)+floor(z*5.0*k))*0.5));      // checks
  else if(uPat==4) m=step(0.6,tri((x+abs(z))*2.0*k));                           // chevrons
  else if(uPat==5){ float n=sin(x*7.0*k+sin(z*5.0*k)*1.6)+sin(z*8.0*k+x*3.0); m=step(0.55,n); m2=step(1.25,n);} // camo
  else if(uPat==6){ m=step(0.86,h1(vec2(x,z)*11.0*k)); m2=step(0.95,h1(vec2(x,z)*11.0*k+3.0));}  // stars
  else if(uPat==7){ float f=x*0.6+0.45+0.06*sin(z*20.0*k); m=step(f,0.28); m2=step(f,0.08);}      // dipped tail
  else if(uPat==8){ float f=fract(x*0.8*k-uTime*0.35); m=step(f,0.3); m2=step(f,0.12);}           // moving bands
  else if(uPat==9){ vec2 g=vec2(x,z)*5.0*k; g.x+=0.5*mod(floor(g.y),2.0); m=step(0.42,length(fract(g)-vec2(0.1,0.5)));m=1.0-m; m2=0.0;} // scales
  else if(uPat==10){ m=step(0.0,z*sign(1.0)); }                                  // half and half
  else if(uPat==11){ float w=abs(fract(x*2.0*k+sin(z*9.0*k)*0.18)-0.5); m=step(w,0.09);}          // waves
  else if(uPat==12){ float f=sin(x*6.0*k+uTime*1.5)*sin(z*7.0*k-uTime*1.1); m=step(0.25,f); m2=step(0.6,f);}   // lava lamp
  else if(uPat==13){ vec2 g=abs(fract(vec2(x,z)*3.0*k)-0.5); m=step(0.43,max(g.x,g.y)); m2=m*step(0.8,fract(x*0.5+z*0.3-uTime*0.5)); }   // circuit
  else if(uPat==14){ m=step(0.93,fract(x*0.35-uTime*0.22+z*0.1)); m2=0.0; c=mix(c,uPatA,step(0.5,0.5+0.5*x)); } // shine
  else if(uPat==15){ float f=fract(x*0.55+abs(z)*0.35-uTime*0.12)*6.0; int i=int(f); return uCol[i==3||i==4||i==5?(i==3?0:i==4?1:2):i]; }  // shifting
  else if(uPat==18){ vec2 g=vec2(x-0.1,z*1.25); float r=length(g),v=0.5+0.5*sin(atan(g.y,g.x)*2.0+log(r+0.12)*4.5+uTime*0.9),q=h1(g*13.0); if(q>0.9&&fract(q*31.0+uTime*0.35)>0.3) return vec3(1.0); return r<0.13?uCol[4]:v<0.34?uCol[0]:v<0.58?uCol[1]:v<0.84?uPatA:uPatB; }  // a turning galaxy
  else if(uPat==19){ float f=fract(x*0.8+abs(z)*0.55+uTime*0.3),e=f+0.05*sin(z*30.0+uTime*3.0); return e<0.1?uCol[4]:e<0.26?uPatA:e<0.44?uCol[2]:e<0.62?uCol[1]:e<0.82?uCol[0]:uPatB; }  // sunrise rolling down the wings
  else if(uPat==20){ vec2 g=vec2(x*8.0+uTime*0.9,z*8.0+sin(uTime+x*3.0)*0.4); float q=h1(g); vec2 f=fract(g)-0.5; if(q>0.72) return length(f)<0.3?uPatA:uPatB; }  // snow blowing past
  else if(uPat==16){ m=step(abs(z),0.075); }                                      // race line
  else if(uPat==17){ float a=atan(z,x*0.8); m=step(0.0,sin(a*8.0*k)); }           // sunburst
  return mix(mix(c,uPatA,m),uPatB,m2);
}
void main(){
  vec3 n=normalize(vN); if(!gl_FrontFacing) n=-n; if(n.z<0.0) n=-n;
  float d=max(0.0,dot(n,normalize(vec3(0.55,0.65,0.75))));
  vec3 c=paint(); bool glow=int(vS+0.5)==4,paper=false;
  float edge=vM.x+0.05*sin(vM.z*23.0)+0.03*sin(vM.y*41.0);
  if(edge<uSweep){ c=vec3(1.0,0.945,0.816); glow=false; paper=true; }
  if(abs(edge-uSweep)<0.045&&uSweep>-1.6&&uSweep<1.3){ c=vec3(1.0); glow=true; }
  vec3 dark=c*vec3(0.30,0.27,0.55);
  vec3 s=glow?c:d<0.12?dark:d<0.42?mix(dark,c,0.55):d<0.74?c*0.93:c*1.05+0.04;
  if(paper) s=d<0.12?vec3(0.62,0.71,0.85):d<0.34?vec3(0.84,0.77,1.0):c; s=mix(s,vec3(1.0),uGlow);
  o0=vec4(min(s,1.0),uGhost>0.5?0.5:1.0);
  float z=gl_FragCoord.z*255.0; o1=vec4(n.xy*0.5+0.5,floor(z)/255.0,fract(z));
}`;
export const QUAD_VERT = `void main(){ gl_Position=vec4(position.xy,0.0,1.0); }`;
export const SCENE_FRAG = /* glsl */ `
precision highp float; precision highp int; precision highp sampler2D;
uniform sampler2D tCol,tNrm,tBack,tFront; uniform vec3 uPal[32]; uniform vec2 uRes; uniform float uTime,uEdge,uMix,uScroll,uStill,uDim; uniform int uMode;
uniform ivec4 uSky[2]; uniform ivec4 uBodyR[2]; uniform ivec4 uBodyQ[2]; uniform vec4 uBody[2]; uniform ivec2 uKind[2]; uniform float uRift;
layout(location=0) out vec4 o;
const float B[16]=float[16](${BAYER.map((b) => b.toFixed(5)).join(',')});
uint hs(uvec2 v){ uint h=v.x*374761393u+v.y*668265263u; h=(h^(h>>13))*1274126177u; return h^(h>>16); }
float hf(ivec2 v){ return float(hs(uvec2(v+ivec2(4096)))&0xffffu)/65535.0; }
float ns(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.0-2.0*f); ivec2 k=ivec2(i); return mix(mix(hf(k),hf(k+ivec2(1,0)),f.x),mix(hf(k+ivec2(0,1)),hf(k+ivec2(1,1)),f.x),f.y); }
float fb(vec2 p){ return ns(p)*0.55+ns(p*2.03+7.0)*0.28+ns(p*4.1+19.0)*0.17; }
// Bands with dither only in the middle 35 percent between two bands.
int band(float v,int n,float b){ v=clamp(v,0.0,0.9999)*float(n)-0.5; float f=fract(v); int i=int(floor(v)); float g=clamp((f-0.325)/0.35,0.0,1.0); return clamp(i+(g>b?1:0),0,n-1); }
int pickR(ivec4 a,ivec4 q,int i){ return i<4?a[i]:q[i-4]; }
int skyAt(int z,vec2 p,float b,ivec2 ip){
  ivec4 r=uSky[z]; int kind=uKind[z].y; float m=min(uRes.x,uRes.y); vec2 u=(p+vec2(uScroll*0.25,0.0))/m; float v;
  if(kind==1){ float a=(u.y-0.62)+0.35*sin(u.x*1.6+0.4); v=exp(-a*a*16.0)*(0.35+0.95*fb(u*5.0)); if(hf(ivec2(p+vec2(floor(uScroll*0.25),0.0)))<v*0.09) return hf(ivec2(p))>0.6?23:17; }          // a galaxy arm
  else if(kind==2){ float f=abs(fb(u*3.2)-0.5)*2.0; v=0.75-f*4.5; }                                          // faint web
  else if(kind==3){ v=0.32*fb(u*2.0)+0.25*u.y; }
  else { float d=u.x*0.75+u.y*0.95; v=0.98*smoothstep(0.40,0.80,fb(vec2(d*1.5,u.x*0.35-u.y*0.3)*1.5+float(z)*0.0+3.0)); }
  int c=r[band(v,4,b)]; if(kind==4) c=c;
  for(int L=0;L<2;L++){ float sp=L==0?0.12:0.4; vec2 q=floor(p+vec2(floor(uScroll*sp),0.0)); float cs=L==0?17.0:31.0; ivec2 cell=ivec2(floor(q/cs)); float h=hf(cell+ivec2(L*91,z*0+7));
    if(h>0.5){ vec2 at=floor(vec2(hf(cell*3+5),hf(cell*7+11))*(cs-4.0))+2.0; vec2 d=abs(q-(vec2(cell)*cs+at)); bool tw=uStill>0.5||fract(h*37.0+uTime*0.21)>0.12;
      if(d.x+d.y<0.5&&tw) c=h>0.9?23:h>0.7?17:15; else if(L==1&&h>0.955&&d.x+d.y<1.5&&tw) c=16; } }
  return c;
}
int bodyAt(int z,vec2 p,float b,int under){
  int kind=uKind[z].x; if(kind==0) return under; vec4 bd=uBody[z]; vec2 d=(p-bd.xy)/bd.z; float r=length(d); ivec4 A=uBodyR[z],Q=uBodyQ[z]; int c=under;
  vec2 lit=normalize(vec2(-0.55,-0.6));
  if(kind==4){ // ringed: the ring passes behind, then in front
    float ca=0.94,sa=-0.34; vec2 e=vec2(d.x*ca+d.y*sa,(-d.x*sa+d.y*ca)*6.2); float rr=length(e); bool ring=rr>1.32&&rr<1.98&&!(rr>1.62&&rr<1.69); int rc=rr<1.45?20:rr<1.62?22:rr<1.84?23:19; bool front=e.y>0.0;
    float open=bd.w; if(open>0.0&&abs(e.x)<open*2.3&&rr>1.0) ring=ring&&hf(ivec2(p/2.0))>open*1.2;
    if(ring&&(front||r>1.0)) return (front&&r<1.0&&d.y<0.0)?rc:rc; if(ring&&!front&&r<1.0) {}
  }
  if(kind==6){ float a=atan(d.y,d.x); float fl=0.10*ns(vec2(a*5.0+uTime*0.4,uTime*0.6))+0.05*sin(a*9.0+uTime); if(r<1.0){ int i=band(1.0-r*0.62+0.2*fb(d*5.0+uTime*0.05),4,b); return A[i]; } float g=(1.55+fl*2.0-r)/0.6; if(g>0.0){ int i=band(g*0.95,4,b); if(i>0) return Q[i]; } return under; }
  if(kind==7){ // spiral galaxy, unrolls with bd.w
    vec2 e=vec2(d.x*0.92+d.y*0.38,(-d.x*0.38+d.y*0.92)*1.9); float rr=length(e); if(rr<1.5){ float a=atan(e.y,e.x); float arm=0.5+0.5*cos(2.0*(a-uTime*0.05)-log(rr+0.04)*5.2*(0.25+0.75*bd.w)); float v=exp(-rr*2.6)*1.5+arm*arm*0.85*smoothstep(1.35,0.2,rr)*(0.55+0.7*fb(e*6.0)); int i=band(v*0.9,6,b); if(i>0) return pickR(A,Q,i); } return under; }
  if(r>=1.0){ if(kind==1&&r<1.06) return 12; return c; }
  float zz=sqrt(1.0-r*r); vec3 n=vec3(d,zz); float v=dot(n,normalize(vec3(-0.5,-0.55,0.62))); vec2 s=vec2(asin(clamp(d.x/max(0.05,sqrt(1.0-d.y*d.y)),-1.0,1.0))+uTime*0.015,d.y);
  if(kind==1){ float land=fb(s*2.6+4.0); float cl=fb(s*vec2(2.2,5.0)+vec2(uTime*0.03,9.0)); if(cl>0.62&&v>0.18) return v>0.45?17:15; bool L=land>0.53; return v<0.12?(L?8:1):v<0.42?(L?9:8):(L?(v>0.8?11:10):(v>0.85?12:v>0.62?9:8)); }
  if(kind==2){ float cr=0.0; for(int i=0;i<9;i++){ vec2 q=vec2(hf(ivec2(i,3)),hf(ivec2(i,8)))*1.7-0.85; float R=0.08+0.16*hf(ivec2(i,5)); vec2 f=d-q; float l=length(f); if(l<R) cr=dot(f/R,lit)>0.15?-0.35:-0.13; else if(l<R*1.18&&dot(f,lit)<0.0) cr=0.14; } v+=cr+0.12*(fb(s*7.0)-0.5); }
  else if(kind==3||kind==4){ v+=0.10*sin(d.y*(kind==3?17.0:12.0)+1.3*fb(vec2(s.x*2.0+uTime*0.02,d.y*4.0))*(1.0+bd.w*3.0)); if(kind==3){ vec2 sp=(vec2(s.x,s.y)-vec2(0.25,0.33))*vec2(1.0,2.0); if(length(sp)<0.24) return v>0.45?31:19; } }
  else if(kind==5){ vec2 q=(d-vec2(0.12,0.22))*vec2(2.1,2.0); float ht=pow(q.x*q.x+q.y*q.y-0.35,3.0)+q.x*q.x*q.y*q.y*q.y; v+=ht<0.0?0.28:-0.05+0.18*(fb(s*5.0)-0.5); }
  else if(kind==8){ v+=0.30*(fb(s*vec2(3.0,5.0)+2.0)-0.5); if(d.y<-0.86+0.05*sin(d.x*20.0)) return 17; }
  int i=band(v*0.98+0.06,6,b); return pickR(A,Q,i);
}
int edgeAt(vec2 p,float b,int under){ // the boundary: a curtain of light, and shapes past it when the beam lights them
  vec2 u=p/uRes; float x=u.x-0.70-0.035*sin(u.y*7.0+uTime*0.3)-0.02*sin(u.y*17.0-uTime*0.5); int c=under;
  if(x>0.0){ c=0; float g=uRift; if(g>0.0){ vec2 q=(u-vec2(0.86,0.45))*vec2(uRes.x/uRes.y,1.0); float a=atan(q.y,q.x),r=length(q);
      float v=0.5+0.5*sin(a*7.0+r*26.0-uTime*0.8)*cos(r*40.0+a*3.0+uTime*0.5); float reach=g*1.7-abs(u.y-0.45)*0.9-x*0.6; if(reach>b*0.5){ int i=band(v*min(1.0,reach*1.6),6,b); int ps[6]=int[6](2,26,27,22,13,17); c=ps[i]; 
        vec2 k=fract(q*5.0+vec2(uTime*0.03,0.0))-0.5; float s=max(abs(k.x)+abs(k.y)*0.6,abs(k.y)); if(s<0.12&&reach>0.5) c=12; } } 
    float w=1.0-x*14.0; if(w>b) c=w>0.75?17:w>0.5?13:w>0.3?12:5; }
  else { float w=1.0+x*5.0; float st=ns(vec2(u.y*18.0,uTime*0.4)); if(w*st>0.35+b*0.5) c=w>0.8?6:5; }
  return c;
}
vec4 S(ivec2 p){ return texelFetch(tCol,p,0); }
float Z(ivec2 p){ vec4 n=texelFetch(tNrm,p,0); return n.b*255.0+n.a; }
void main(){
  ivec2 ip=ivec2(gl_FragCoord.xy); ivec2 sc=ivec2(ip.x,int(uRes.y)-1-ip.y); vec2 p=vec2(sc)+0.5; float b=B[(sc.y&3)*4+(sc.x&3)];
  int idx=-1; vec3 col=vec3(0.0); float alpha=1.0;
  if(uMode==0){
    int z=uMix>b?1:0, c=skyAt(z,p,b,sc); c=bodyAt(0,p,b,c); c=bodyAt(1,p,b,c); if(uKind[z].y==4) c=edgeAt(p,b,c);
    idx=c;
  } else alpha=0.0;
  vec4 bk=texelFetch(tBack,sc,0); int bi=int(bk.r*255.0+0.5); if(bi<32){ idx=bi; alpha=1.0; }
  if(uDim>b&&uMode==0) idx=idx==0?0:1;
  vec4 s=S(ip); ivec2 N[4]=ivec2[4](ivec2(1,0),ivec2(-1,0),ivec2(0,1),ivec2(0,-1)); bool ship=false;
  if(s.a>0.75){ ship=true; col=s.rgb; float z0=Z(ip); vec4 n0=texelFetch(tNrm,ip,0); float far=0.0,fold=0.0;
    for(int i=0;i<4;i++){ ivec2 q=ip+N[i]; if(S(q).a>0.75){ if(z0-Z(q)>uEdge) far=1.0; vec2 dn=texelFetch(tNrm,q,0).rg-n0.rg; if(i==3&&length(dn)>0.13&&n0.g>texelFetch(tNrm,q,0).g) fold=1.0; } }
    if(far>0.5) col*=0.42; else if(fold>0.5) col*=1.22; }
  else { bool near=false,gh=false; for(int i=0;i<4;i++){ float a=S(ip+N[i]).a; if(a>0.75) near=true; else if(a>0.25) gh=true; }
    if(near){ idx=0; alpha=1.0; } else if(s.a>0.25){ if(!gh||S(ip+N[0]).a<0.25||S(ip+N[1]).a<0.25||S(ip+N[2]).a<0.25||S(ip+N[3]).a<0.25){ idx=13; alpha=1.0; } else { float z0=Z(ip); bool e=false; for(int i=0;i<4;i++) if(z0-Z(ip+N[i])>uEdge) e=true; if(e){ idx=15; alpha=1.0; } else if(((sc.x+sc.y)&1)==0){ idx=3; alpha=1.0; } } } }
  vec4 fr=texelFetch(tFront,sc,0); int fi=int(fr.r*255.0+0.5); if(fi<32){ idx=fi; ship=false; alpha=1.0; }
  if(ship){ float best=9.0; int k=0; for(int i=0;i<32;i++){ vec3 d=uPal[i]-col; float e=dot(d,d); if(e<best){ best=e; k=i; } } idx=k; alpha=1.0; }
  o=alpha<0.5?vec4(0.0):vec4(uPal[max(idx,0)],1.0);
}`;

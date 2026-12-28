(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var ir=`WarpStudy`,Eo=1e3,cc=1001,il=1002,i=1003,a=1004,o=1005,s=1006,c=1007,l=1008,u=1009,d=1010,f=1011,p=1012,m=1013,h=1014,g=1015,_=1016,v=1017,y=1018,b=1020,x=35902,S=35899,C=1021,w=1022,T=1023,E=1026,D=1027,ee=1028,O=1029,k=1030,A=1031,te=1033,j=33776,M=33777,ne=33778,re=33779,ie=35840,N=35841,ae=35842,P=35843,oe=36196,se=37492,ce=37496,le=37488,ue=37489,de=37490,fe=37491,pe=37808,me=37809,he=37810,ge=37811,_e=37812,ve=37813,ye=37814,be=37815,xe=37816,Se=37817,Ce=37818,we=37819,Te=37820,Ee=37821,et=36492,tt=36494,nt=36495,rt=36283,it=36284,at=36285,ot=36286,st=2300,ct=2301,lt=2302,F=2303,ut=2400,dt=2401,ft=2402,I=3200,pt=`srgb`,mt=`srgb-linear`,L=`linear`,ht=`srgb`,gt=7680,_t=35044,vt=`300 es`,yt=2e3;function bt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var xt={};function St(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Ct(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function R(...e){e=Ct(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function z(...e){e=Ct(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function wt(...e){let t=e.join(` `);t in xt||(xt[t]=!0,R(...e))}var Tt={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},Et=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},en=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),tn=Math.PI/180,nn=180/Math.PI;function rn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(en[e&255]+en[e>>8&255]+en[e>>16&255]+en[e>>24&255]+`-`+en[t&255]+en[t>>8&255]+`-`+en[t>>16&15|64]+en[t>>24&255]+`-`+en[n&63|128]+en[n>>8&255]+`-`+en[n>>16&255]+en[n>>24&255]+en[r&255]+en[r>>8&255]+en[r>>16&255]+en[r>>24&255]).toLowerCase()}function an(e,t,n){return Math.max(t,Math.min(n,e))}function on(e,t,n){return(1-n)*e+n*t}function sn(e){return 2**Math.floor(Math.log2(e))}function cn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}var ln=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=an(this.x,e.x,t.x),this.y=an(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=an(this.x,e,t),this.y=an(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(an(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(an(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},un=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:R(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(an(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=an(this.x,e.x,t.x),this.y=an(this.y,e.y,t.y),this.z=an(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=an(this.x,e,t),this.y=an(this.y,e,t),this.z=an(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(an(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return dn.copy(this).projectOnVector(e),this.sub(dn)}reflect(e){return this.sub(dn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(an(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},dn=new B,fn=new un,V=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return wt(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(pn.makeScale(e,t)),this}rotate(e){return wt(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(pn.makeRotation(-e)),this}translate(e,t){return wt(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(pn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},pn=new V,mn=new V().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hn=new V().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),gn=function(){let e={enabled:!0,workingColorSpace:mt,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=_n(e.r),e.g=_n(e.g),e.b=_n(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=vn(e.r),e.g=vn(e.g),e.b=vn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?L:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[mt]:{primaries:t,whitePoint:r,transfer:L,toXYZ:mn,fromXYZ:hn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:pt},outputColorSpaceConfig:{drawingBufferColorSpace:pt}},[pt]:{primaries:t,whitePoint:r,transfer:ht,toXYZ:mn,fromXYZ:hn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:pt}}}),e}();function _n(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function vn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var yn,bn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{yn===void 0&&(yn=bt(`canvas`)),yn.width=e.width,yn.height=e.height;let t=yn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=yn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=bt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=_n(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(_n(t[e]/255)*255):t[e]=_n(t[e]);return{data:t,width:e.width,height:e.height}}return R(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},xn=0,Sn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:xn++}),this.uuid=rn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Cn(r[t].image)):e.push(Cn(r[t]))}else e=Cn(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Cn(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?bn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(R(`Texture: Unable to serialize Texture.`),{})}var wn=0,Tn=new B,En=class e extends Et{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=cc,i=cc,a=s,o=l,c=T,d=u,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wn++}),this.uuid=rn(),this.name=``,this.source=new Sn(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=f,this.format=c,this.internalFormat=null,this.type=d,this.offset=new ln(0,0),this.repeat=new ln(1,1),this.center=new ln(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new V,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Tn).x}get height(){return this.source.getSize(Tn).y}get depth(){return this.source.getSize(Tn).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){R(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Eo:e.x-=Math.floor(e.x);break;case cc:e.x=e.x<0?0:1;break;case il:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Eo:e.y-=Math.floor(e.y);break;case cc:e.y=e.y<0?0:1;break;case il:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};En.DEFAULT_IMAGE=null,En.DEFAULT_MAPPING=300,En.DEFAULT_ANISOTROPY=1;var er=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=an(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=an(this.x,e.x,t.x),this.y=an(this.y,e.y,t.y),this.z=an(this.z,e.z,t.z),this.w=an(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=an(this.x,e,t),this.y=an(this.y,e,t),this.z=an(this.z,e,t),this.w=an(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(an(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},tr=class extends Et{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:s,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new er(0,0,e,t),this.scissorTest=!1,this.viewport=new er(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new En({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:s,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Sn(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},nr=class extends tr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},rr=class extends En{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=i,this.minFilter=i,this.wrapR=cc,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends En{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=i,this.minFilter=i,this.wrapR=cc,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ar=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/or.setFromMatrixColumn(e,0).length(),i=1/or.setFromMatrixColumn(e,1).length(),a=1/or.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(cr,e,lr)}lookAt(e,t,n){let r=this.elements;return fr.subVectors(e,t),fr.lengthSq()===0&&(fr.z=1),fr.normalize(),ur.crossVectors(n,fr),ur.lengthSq()===0&&(Math.abs(n.z)===1?fr.x+=1e-4:fr.z+=1e-4,fr.normalize(),ur.crossVectors(n,fr)),ur.normalize(),dr.crossVectors(fr,ur),r[0]=ur.x,r[4]=dr.x,r[8]=fr.x,r[1]=ur.y,r[5]=dr.y,r[9]=fr.y,r[2]=ur.z,r[6]=dr.z,r[10]=fr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],ee=r[13],O=r[2],k=r[6],A=r[10],te=r[14],j=r[3],M=r[7],ne=r[11],re=r[15];return i[0]=a*x+o*T+s*O+c*j,i[4]=a*S+o*E+s*k+c*M,i[8]=a*C+o*D+s*A+c*ne,i[12]=a*w+o*ee+s*te+c*re,i[1]=l*x+u*T+d*O+f*j,i[5]=l*S+u*E+d*k+f*M,i[9]=l*C+u*D+d*A+f*ne,i[13]=l*w+u*ee+d*te+f*re,i[2]=p*x+m*T+h*O+g*j,i[6]=p*S+m*E+h*k+g*M,i[10]=p*C+m*D+h*A+g*ne,i[14]=p*w+m*ee+h*te+g*re,i[3]=_*x+v*T+y*O+b*j,i[7]=_*S+v*E+y*k+b*M,i[11]=_*C+v*D+y*A+b*ne,i[15]=_*w+v*ee+y*te+b*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,ee=d*g-f*h,O=_*ee-v*D+y*E+b*T-x*w+S*C;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/O;return e[0]=(o*ee-s*D+c*E)*k,e[1]=(r*D-n*ee-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*ee-c*w)*k,e[5]=(t*ee-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=or.set(r[0],r[1],r[2]).length(),o=or.set(r[4],r[5],r[6]).length(),s=or.set(r[8],r[9],r[10]).length();i<0&&(a=-a),sr.copy(this);let c=1/a,l=1/o,u=1/s;return sr.elements[0]*=c,sr.elements[1]*=c,sr.elements[2]*=c,sr.elements[4]*=l,sr.elements[5]*=l,sr.elements[6]*=l,sr.elements[8]*=u,sr.elements[9]*=u,sr.elements[10]*=u,t.setFromRotationMatrix(sr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=yt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=yt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},or=new B,sr=new ar,cr=new B(0,0,0),lr=new B(1,1,1),ur=new B,dr=new B,fr=new B,pr=new ar,mr=new un,hr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(an(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-an(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(an(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-an(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(an(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-an(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:R(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return pr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(pr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return mr.setFromEuler(this),this.setFromQuaternion(mr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hr.DEFAULT_ORDER=`XYZ`;var gr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},_r=0,vr=new B,yr=new un,br=new ar,xr=new B,Sr=new B,Cr=new B,wr=new un,Tr=new B(1,0,0),Er=new B(0,1,0),ei=new B(0,0,1),ti={type:`added`},ni={type:`removed`},ri={type:`childadded`,child:null},ii={type:`childremoved`,child:null},ai=!0,oi=!0,si=class e extends Et{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_r++}),this.uuid=rn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new B,n=new hr,r=new un,i=new B(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ar},normalMatrix:{value:new V}}),this.matrix=new ar,this.matrixWorld=new ar,this.matrixAutoUpdate=ai,this.matrixWorldAutoUpdate=oi,this.matrixWorldNeedsUpdate=!1,this.layers=new gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return yr.setFromAxisAngle(e,t),this.quaternion.multiply(yr),this}rotateOnWorldAxis(e,t){return yr.setFromAxisAngle(e,t),this.quaternion.premultiply(yr),this}rotateX(e){return this.rotateOnAxis(Tr,e)}rotateY(e){return this.rotateOnAxis(Er,e)}rotateZ(e){return this.rotateOnAxis(ei,e)}translateOnAxis(e,t){return vr.copy(e).applyQuaternion(this.quaternion),this.position.add(vr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Tr,e)}translateY(e){return this.translateOnAxis(Er,e)}translateZ(e){return this.translateOnAxis(ei,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(br.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?xr.copy(e):xr.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?br.lookAt(Sr,xr,this.up):br.lookAt(xr,Sr,this.up),this.quaternion.setFromRotationMatrix(br),r&&(br.extractRotation(r.matrixWorld),yr.setFromRotationMatrix(br),this.quaternion.premultiply(yr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?z(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ti),ri.child=e,this.dispatchEvent(ri),ri.child=null):z(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ni),ii.child=e,this.dispatchEvent(ii),ii.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),br.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),br.multiply(e.parent.matrixWorld)),e.applyMatrix4(br),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ti),ri.child=e,this.dispatchEvent(ri),ri.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,e,Cr),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,wr,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return wt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ai}static set DEFAULT_MATRIX_AUTO_UPDATE(e){wt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ai=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return wt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),oi}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){wt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),oi=e}};si.DEFAULT_UP=new B(0,1,0);var ci=class extends si{constructor(){super(),this.isGroup=!0,this.type=`Group`}},li={type:`move`},ui=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ci,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ci,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ci,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(li)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ci;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},di={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},fi={h:0,s:0,l:0},pi={h:0,s:0,l:0};function mi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var hi=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=gn.workingColorSpace){return this.r=e,this.g=t,this.b=n,gn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=gn.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=an(t,0,1),n=an(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=mi(i,r,e+1/3),this.g=mi(i,r,e),this.b=mi(i,r,e-1/3)}return gn.colorSpaceToWorking(this,r),this}setStyle(e,t=pt){function n(t){t!==void 0&&parseFloat(t)<1&&R(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:R(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);R(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pt){let n=di[e.toLowerCase()];return n===void 0?R(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_n(e.r),this.g=_n(e.g),this.b=_n(e.b),this}copyLinearToSRGB(e){return this.r=vn(e.r),this.g=vn(e.g),this.b=vn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pt){return gn.workingToColorSpace(gi.copy(this),e),Math.round(an(gi.r*255,0,255))*65536+Math.round(an(gi.g*255,0,255))*256+Math.round(an(gi.b*255,0,255))}getHexString(e=pt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gn.workingColorSpace){gn.workingToColorSpace(gi.copy(this),t);let n=gi.r,r=gi.g,i=gi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=gn.workingColorSpace){return gn.workingToColorSpace(gi.copy(this),t),e.r=gi.r,e.g=gi.g,e.b=gi.b,e}getStyle(e=pt){gn.workingToColorSpace(gi.copy(this),e);let t=gi.r,n=gi.g,r=gi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(fi),this.setHSL(fi.h+e,fi.s+t,fi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(fi),e.getHSL(pi),fi.s===0&&(fi.h=pi.h),pi.s===0&&(pi.h=fi.h);let n=on(fi.h,pi.h,t),r=on(fi.s,pi.s,t),i=on(fi.l,pi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gi=new hi;hi.NAMES=di;var _i=class extends si{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hr,this.environmentIntensity=1,this.environmentRotation=new hr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},vi=new B,yi=new B,bi=new B,xi=new B,Si=new B,Ci=new B,wi=new B,Ti=new B,Ei=new B,ea=new B,ta=new er,na=new er,ra=new er,ia=class e{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),vi.subVectors(e,t),r.cross(vi);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){vi.subVectors(r,t),yi.subVectors(n,t),bi.subVectors(e,t);let a=vi.dot(vi),o=vi.dot(yi),s=vi.dot(bi),c=yi.dot(yi),l=yi.dot(bi),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,xi)!==null&&xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,xi)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,xi.x),s.addScaledVector(a,xi.y),s.addScaledVector(o,xi.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ta.setScalar(0),na.setScalar(0),ra.setScalar(0),ta.fromBufferAttribute(e,t),na.fromBufferAttribute(e,n),ra.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ta,i.x),a.addScaledVector(na,i.y),a.addScaledVector(ra,i.z),a}static isFrontFacing(e,t,n,r){return vi.subVectors(n,t),yi.subVectors(e,t),vi.cross(yi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return vi.subVectors(this.c,this.b),yi.subVectors(this.a,this.b),vi.cross(yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Si.subVectors(r,n),Ci.subVectors(i,n),Ti.subVectors(e,n);let s=Si.dot(Ti),c=Ci.dot(Ti);if(s<=0&&c<=0)return t.copy(n);Ei.subVectors(e,r);let l=Si.dot(Ei),u=Ci.dot(Ei);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Si,a);ea.subVectors(e,i);let f=Si.dot(ea),p=Ci.dot(ea);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Ci,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return wi.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(wi,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Si,a).addScaledVector(Ci,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},aa=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(sa.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(sa.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=sa.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,sa):sa.fromBufferAttribute(r,t),sa.applyMatrix4(e.matrixWorld),this.expandByPoint(sa);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ca.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ca.copy(e.boundingBox)),ca.applyMatrix4(e.matrixWorld),this.union(ca)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,sa),sa.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ha),ga.subVectors(this.max,ha),la.subVectors(e.a,ha),ua.subVectors(e.b,ha),da.subVectors(e.c,ha),!ba(ya,la,ua,da,ga)))return!1;fa.subVectors(ua,la),pa.subVectors(da,ua),ma.subVectors(la,da);let t=[0,-fa.z,fa.y,0,-pa.z,pa.y,0,-ma.z,ma.y,fa.z,0,-fa.x,pa.z,0,-pa.x,ma.z,0,-ma.x,-fa.y,fa.x,0,-pa.y,pa.x,0,-ma.y,ma.x,0];return ba(t,la,ua,da,ga)?(_a.crossVectors(fa,pa),t=[_a.x,_a.y,_a.z],ba(t,la,ua,da,ga)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,sa).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(sa).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(oa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),oa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),oa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),oa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),oa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),oa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),oa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),oa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(oa)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},oa=[new B,new B,new B,new B,new B,new B,new B,new B],sa=new B,ca=new aa,la=new B,ua=new B,da=new B,fa=new B,pa=new B,ma=new B,ha=new B,ga=new B,_a=new B,va=new B,ya=[1,0,0,0,1,0,0,0,1];function ba(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){va.fromArray(e,a);let o=i.x*Math.abs(va.x)+i.y*Math.abs(va.y)+i.z*Math.abs(va.z),s=t.dot(va),c=n.dot(va),l=r.dot(va);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var xa=new B,Sa=new ln,Ca=0,wa=class extends Et{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ca++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=_t,this.updateRanges=[],this.gpuType=g,this.version=0,this._normalizationScale=e===void 0?void 0:cn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Sa.fromBufferAttribute(this,t),Sa.applyMatrix3(e),this.setXY(t,Sa.x,Sa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)xa.fromBufferAttribute(this,t),xa.applyMatrix3(e),this.setXYZ(t,xa.x,xa.y,xa.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)xa.fromBufferAttribute(this,t),xa.applyMatrix4(e),this.setXYZ(t,xa.x,xa.y,xa.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xa.fromBufferAttribute(this,t),xa.applyNormalMatrix(e),this.setXYZ(t,xa.x,xa.y,xa.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xa.fromBufferAttribute(this,t),xa.transformDirection(e),this.setXYZ(t,xa.x,xa.y,xa.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=cn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=cn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}(e,this.array):Math.round(e*t)}},Ta=class extends wa{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Ea=class extends wa{constructor(e,t,n){super(new Uint32Array(e),t,n)}},eo=class extends wa{constructor(e,t,n){super(new Float32Array(e),t,n)}},to=new aa,no=new B,ro=new B,io=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?to.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;no.subVectors(e,this.center);let t=no.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(no,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ro.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(no.copy(e.center).add(ro)),this.expandByPoint(no.copy(e.center).sub(ro)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ao=0,oo=new ar,so=new si,co=new B,lo=new aa,uo=new aa,fo=new B,po=new B,mo=new B,ho=class e extends Et{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ao++}),this.uuid=rn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?Ea:Ta)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new V().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return oo.makeRotationFromQuaternion(e),this.applyMatrix4(oo),this}rotateX(e){return oo.makeRotationX(e),this.applyMatrix4(oo),this}rotateY(e){return oo.makeRotationY(e),this.applyMatrix4(oo),this}rotateZ(e){return oo.makeRotationZ(e),this.applyMatrix4(oo),this}translate(e,t,n){return oo.makeTranslation(e,t,n),this.applyMatrix4(oo),this}scale(e,t,n){return oo.makeScale(e,t,n),this.applyMatrix4(oo),this}lookAt(e){return so.lookAt(e),so.updateMatrix(),this.applyMatrix4(so.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(co).negate(),this.translate(co.x,co.y,co.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new eo(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&R(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new aa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];lo.setFromBufferAttribute(n),this.morphTargetsRelative?(po.addVectors(this.boundingBox.min,lo.min),mo.addVectors(this.boundingBox.max,lo.max),this.boundingBox.expandByPoint(po),this.boundingBox.expandByPoint(mo)):(this.boundingBox.expandByPoint(lo.min),this.boundingBox.expandByPoint(lo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&z(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new io);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new B,1/0);else if(e){let n=this.boundingSphere.center;if(lo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];uo.setFromBufferAttribute(n),this.morphTargetsRelative?(po.addVectors(lo.min,uo.min),mo.addVectors(lo.max,uo.max),lo.expandByPoint(po),lo.expandByPoint(mo)):(lo.expandByPoint(uo.min),lo.expandByPoint(uo.max))}lo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)fo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(fo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)fo.fromBufferAttribute(a,t),o&&(co.fromBufferAttribute(e,t),fo.add(co)),r=Math.max(r,n.distanceToSquared(fo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&z(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){z(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new wa(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new B,s[e]=new B;let l=new B,u=new B,d=new B,f=new ln,p=new ln,m=new ln,h=new B,g=new B;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new B,b=new B,x=new B,S=new B;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new wa(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new B,i=new B,a=new B,o=new B,s=new B,c=new B,l=new B,u=new B;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)fo.fromBufferAttribute(e,t),fo.normalize(),e.setXYZ(t,fo.x,fo.y,fo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new wa(a,r,i)}if(this.index===null)return R(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},go=new B,_o=new B,vo=new V,yo=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=go.subVectors(n,t).cross(_o.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(go),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||vo.getNormalMatrix(e),r=this.coplanarPoint(go).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},bo=0,xo=class extends Et{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bo++}),this.uuid=rn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new hi(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gt,this.stencilZFail=gt,this.stencilZPass=gt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){R(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new hi().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new yo().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new ln().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ln().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},So=new B,Co=new B,wo=new B,To=new B,t=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,So)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=So.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(So.copy(this.origin).addScaledVector(this.direction,t),So.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Co.copy(e).add(t).multiplyScalar(.5),wo.copy(t).sub(e).normalize(),To.copy(this.origin).sub(Co);let i=e.distanceTo(t)*.5,a=-this.direction.dot(wo),o=To.dot(this.direction),s=-To.dot(wo),c=To.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Co).addScaledVector(wo,d),f}intersectSphere(e,t){if(e.radius<0)return null;So.subVectors(e.center,this.origin);let n=So.dot(this.direction),r=So.dot(So)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,So)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,ee,O,k,A,te,j;if(y>=b&&y>=x?(w=s,D=u,k=p,j=g,s>=0?(S=c,C=l,T=d,E=f,ee=m,O=h,A=_,te=v):(S=l,C=c,T=f,E=d,ee=h,O=m,A=v,te=_)):b>=x?(w=c,D=d,k=m,j=_,c>=0?(S=l,C=s,T=f,E=u,ee=h,O=p,A=v,te=g):(S=s,C=l,T=u,E=f,ee=p,O=h,A=g,te=v)):(w=l,D=f,k=h,j=v,l>=0?(S=s,C=c,T=u,E=d,ee=p,O=m,A=g,te=_):(S=c,C=s,T=d,E=u,ee=m,O=p,A=_,te=g)),w===0)return null;let M=S/w,ne=C/w,re=1/w,ie=T-M*D,N=E-ne*D,ae=ee-M*k,P=O-ne*k,oe=A-M*j,se=te-ne*j,ce=oe*P-se*ae,le=ie*se-N*oe,ue=ae*N-P*ie;if(r){if(ce<0||le<0||ue<0)return null}else if((ce<0||le<0||ue<0)&&(ce>0||le>0||ue>0))return null;let de=ce+le+ue;if(de===0)return null;let fe=re*(ce*D+le*k+ue*j);return(de>0?fe<0:fe>0)?null:this.at(fe/de,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},es=class extends xo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new hi(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ts=new ar,ns=new t,rs=new io,is=new B,as=new B,os=new B,ss=new B,cs=new B,ls=new B,us=new B,ds=new ln,fs=new ln,ps=new ln,ms=new er,hs=new er,gs=new B,_s=new B,vs=class extends si{constructor(e=new ho,t=new es){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){hs.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(ms.fromBufferAttribute(a[e],t),o?hs.addScaledVector(ms,r):hs.addScaledVector(ms.sub(n),r))}n.add(hs)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),rs.copy(n.boundingSphere),rs.applyMatrix4(i),ns.copy(e.ray).recast(e.near),rs.containsPoint(ns.origin)===!1&&(ns.intersectSphere(rs,is)===null||ns.origin.distanceToSquared(is)>(e.far-e.near)**2)||(ts.copy(i).invert(),ns.copy(e.ray).applyMatrix4(ts),(n.boundingBox===null||ns.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ns)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=ys(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=ys(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=ys(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=ys(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ys(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,as),e.getVertexAttribute(`position`,c,os),e.getVertexAttribute(`position`,l,ss);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;_s.copy(s),_s.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(_s);return c<n.near||c>n.far?null:{distance:c,point:_s.clone(),object:e}}(e,t,n,r,as,os,ss,gs);if(u){let t=new B;ia.getBarycoord(gs,as,os,ss,t),i&&(e.getVertexAttribute(`uv`,s,ds),e.getVertexAttribute(`uv`,c,fs),e.getVertexAttribute(`uv`,l,ps),u.uv=new ln().addScaledVector(ds,t.x).addScaledVector(fs,t.y).addScaledVector(ps,t.z)),a&&(e.getVertexAttribute(`uv1`,s,ds),e.getVertexAttribute(`uv1`,c,fs),e.getVertexAttribute(`uv1`,l,ps),u.uv1=new ln().addScaledVector(ds,t.x).addScaledVector(fs,t.y).addScaledVector(ps,t.z)),o&&(e.getVertexAttribute(`normal`,s,cs),e.getVertexAttribute(`normal`,c,ls),e.getVertexAttribute(`normal`,l,us),u.normal=new B().addScaledVector(cs,t.x).addScaledVector(ls,t.y).addScaledVector(us,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new B,materialIndex:0};ia.getNormal(as,os,ss,n.normal),u.face=n,u.barycoord=t}return u}var bs=class extends En{constructor(e=null,t=1,n=1,r,a,o,s,c,l=i,u=i,d,f){super(null,o,s,c,l,u,r,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},xs=new io,Ss=new ln(.5,.5),Cs=new B,ws=class{constructor(e=new yo,t=new yo,n=new yo,r=new yo,i=new yo,a=new yo){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=yt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xs)}intersectsSprite(e){return xs.center.set(0,0,0),xs.radius=.7071067811865476+Ss.distanceTo(e.center),xs.applyMatrix4(e.matrixWorld),this.intersectsSphere(xs)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Cs.x=r.normal.x>0?e.max.x:e.min.x,Cs.y=r.normal.y>0?e.max.y:e.min.y,Cs.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Cs)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ts=new ar,Es=class e{constructor(){this.coordinateSystem=yt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Ts.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new ws),n[e].setFromProjectionMatrix(Ts,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ws),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},ec=class extends En{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},tc=class extends En{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},nc=class extends En{constructor(e,t,n=h,r,a,o,s=i,c=i,l,u=E,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Sn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},rc=class extends nc{constructor(e,t=h,n=301,r,a,o=i,s=i,c,l=E){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ic=class extends En{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ac=class e extends ho{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new eo(c,3)),this.setAttribute(`normal`,new eo(l,3)),this.setAttribute(`uv`,new eo(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new B;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},oc=class e extends ho{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new eo(p,3)),this.setAttribute(`normal`,new eo(m,3)),this.setAttribute(`uv`,new eo(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}};function sc(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(lc(i))i.isRenderTargetTexture?(R(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(lc(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function n(e){let t={};for(let n=0;n<e.length;n++){let r=sc(e[n]);for(let e in r)t[e]=r[e]}return t}function lc(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function uc(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:gn.workingColorSpace}var dc={clone:sc,merge:n},fc=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pc=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mc=class extends xo{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fc,this.fragmentShader=pc,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=sc(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new hi().setHex(r.value);break;case`v2`:this.uniforms[n].value=new ln().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new er().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new V().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new ar().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},hc=class extends mc{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},gc=class extends xo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=I,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},_c=class extends xo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function vc(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function yc(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var bc=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},xc=class extends bc{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ut,endingEnd:ut}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case dt:i=e,o=2*t-n;break;case ft:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case dt:a=e,s=2*n-t;break;case ft:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Sc=class extends bc{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Cc=class extends bc{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},wc=class extends bc{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=el(n,t,g,y,r);i[p]=Tc(x,o,_,b,m)}return i}};function Tc(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Ec(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function el(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Tc(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Ec(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var tl=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=vc(t,this.TimeBufferType),this.values=vc(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:vc(e.times,Array),values:vc(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),yc(e.settings)&&(n.settings={inTangents:vc(e.settings.inTangents,Array),outTangents:vc(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Cc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Sc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new xc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new wc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case st:t=this.InterpolantFactoryMethodDiscrete;break;case ct:t=this.InterpolantFactoryMethodLinear;break;case lt:t=this.InterpolantFactoryMethodSmooth;break;case F:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return R(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return st;case this.InterpolantFactoryMethodLinear:return ct;case this.InterpolantFactoryMethodSmooth:return lt;case this.InterpolantFactoryMethodBezier:return F}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;yc(this.settings)&&(nl(this.settings.inTangents,e),nl(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;yc(this.settings)&&(rl(this.settings.inTangents,e),rl(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(z(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(z(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){z(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){z(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){z(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===lt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,yc(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function nl(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function rl(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}tl.prototype.ValueTypeName=``,tl.prototype.TimeBufferType=Float32Array,tl.prototype.ValueBufferType=Float32Array,tl.prototype.DefaultInterpolation=ct;var r=class extends tl{constructor(e,t,n){super(e,t,n)}};r.prototype.ValueTypeName=`bool`,r.prototype.ValueBufferType=Array,r.prototype.DefaultInterpolation=st,r.prototype.InterpolantFactoryMethodLinear=void 0,r.prototype.InterpolantFactoryMethodSmooth=void 0;var al=class extends tl{constructor(e,t,n,r){super(e,t,n,r)}};al.prototype.ValueTypeName=`color`;var ol=class extends tl{constructor(e,t,n,r){super(e,t,n,r)}};ol.prototype.ValueTypeName=`number`;var sl=class extends bc{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)un.slerpFlat(i,0,a,c-o,a,c,s);return i}},cl=class extends tl{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new sl(this.times,this.values,this.getValueSize(),e)}};cl.prototype.ValueTypeName=`quaternion`,cl.prototype.InterpolantFactoryMethodSmooth=void 0;var ll=class extends tl{constructor(e,t,n){super(e,t,n)}};ll.prototype.ValueTypeName=`string`,ll.prototype.ValueBufferType=Array,ll.prototype.DefaultInterpolation=st,ll.prototype.InterpolantFactoryMethodLinear=void 0,ll.prototype.InterpolantFactoryMethodSmooth=void 0;var ul=class extends tl{constructor(e,t,n,r){super(e,t,n,r)}};ul.prototype.ValueTypeName=`vector`;var dl=new B,fl=new un,pl=new B,ml=class extends si{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new ar,this.projectionMatrix=new ar,this.projectionMatrixInverse=new ar,this.coordinateSystem=yt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(dl,fl,pl),pl.x===1&&pl.y===1&&pl.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(dl,fl,pl.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(dl,fl,pl),pl.x===1&&pl.y===1&&pl.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(dl,fl,pl.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},hl=new B,gl=new ln,_l=new ln,vl=class extends ml{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=nn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(tn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return nn*2*Math.atan(Math.tan(tn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){hl.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(hl.x,hl.y).multiplyScalar(-e/hl.z),hl.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hl.x,hl.y).multiplyScalar(-e/hl.z)}getViewSize(e,t){return this.getViewBounds(e,gl,_l),t.subVectors(_l,gl)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(tn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},yl=class extends ml{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},bl=-90,xl=1,Sl=class extends si{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new vl(bl,xl,e,t);r.layers=this.layers,this.add(r);let i=new vl(bl,xl,e,t);i.layers=this.layers,this.add(i);let a=new vl(bl,xl,e,t);a.layers=this.layers,this.add(a);let o=new vl(bl,xl,e,t);o.layers=this.layers,this.add(o);let s=new vl(bl,xl,e,t);s.layers=this.layers,this.add(s);let c=new vl(bl,xl,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Cl=class extends vl{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},wl=RegExp(`[\\[\\]\\.:\\/]`,`g`),Tl=`[^\\[\\]\\.:\\/]`,El=`((?:WC+[\\/:])*)`.replace(`WC`,Tl),eu=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Tl),tu=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Tl),nu=RegExp(`^`+El+`([^\\[\\]:\\/]+)?`+eu+tu+`$`),ru=[`material`,`materials`,`bones`,`map`],iu=[`__proto__`,`constructor`,`prototype`],au=class{constructor(e,t,n){let r=n||ou.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ou=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(wl,``)}static parseTrackName(e){let t=nu.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);ru.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){R(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(iu.includes(r)||iu.includes(n.objectIndex)||iu.includes(i)||iu.includes(a)){z(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){z(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){z(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){z(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){z(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){z(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){z(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){z(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function su(e,t,n,r){let i=function(e){switch(e){case u:case d:return{byteLength:1,components:1};case p:case f:case _:return{byteLength:2,components:1};case v:case y:return{byteLength:2,components:4};case h:case m:case g:return{byteLength:4,components:1};case x:case S:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case C:return e*t;case ee:case O:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case w:return e*t*3/i.components*i.byteLength;case T:case te:return e*t*4/i.components*i.byteLength;case j:case M:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ne:case re:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case N:case P:return Math.max(e,16)*Math.max(t,8)/4;case ie:case ae:return Math.max(e,8)*Math.max(t,8)/2;case oe:case se:case le:case ue:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ce:case de:case fe:case pe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case me:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case he:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case be:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Te:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Ee:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case et:case tt:case nt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case rt:case it:return Math.ceil(e/4)*Math.ceil(t/4)*8;case at:case ot:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}ou.Composite=au,ou.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ou.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ou.prototype.GetterByBindingType=[ou.prototype._getValue_direct,ou.prototype._getValue_array,ou.prototype._getValue_arrayElement,ou.prototype._getValue_toArray],ou.prototype.SetterByBindingTypeAndVersioning=[[ou.prototype._setValue_direct,ou.prototype._setValue_direct_setNeedsUpdate,ou.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ou.prototype._setValue_array,ou.prototype._setValue_array_setNeedsUpdate,ou.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ou.prototype._setValue_arrayElement,ou.prototype._setValue_arrayElement_setNeedsUpdate,ou.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ou.prototype._setValue_fromArray,ou.prototype._setValue_fromArray_setNeedsUpdate,ou.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?R(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function cu(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function lu(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var H={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},uu=class extends nr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ec(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new ac(5,5,5),i=new mc({name:`CubemapFromEquirect`,uniforms:sc(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new vs(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=s),new Sl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},du=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Sl(1,10,null),this._boxMesh=new vs(new ac(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=hu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=mu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function fu(e,t,n){return new uu(e,{minFilter:l,generateMipmaps:t,type:_,colorSpace:mt,depthBuffer:n})}function pu(e,t,n){return new mc({name:e,uniforms:t,vertexShader:H.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function mu(e){return pu(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function hu(e){return pu(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var gu=256,_u=256,vu=512,yu=class{constructor(e){this._cubeMapGenerator=new du(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(sn(6/i),16),gu),o=Math.min(2*a,_u),c=2/o,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=fu(a,!1,!1),n.texture.minFilter=s);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=pu(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(sn(n),_u),vu);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=fu(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},U={common:{diffuse:{value:new hi(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new V},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new V}},envmap:{envMap:{value:null},envMapRotation:{value:new V},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new V}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new V}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new V},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new V},normalScale:{value:new ln(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new V},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new V}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new V}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new V}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new hi(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new hi(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0},uvTransform:{value:new V}},sprite:{diffuse:{value:new hi(0xffffff)},opacity:{value:1},center:{value:new ln(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new V},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0}}},bu={basic:{uniforms:n([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.fog]),vertexShader:H.meshbasic_vert,fragmentShader:H.meshbasic_frag},lambert:{uniforms:n([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.fog,U.lights,{emissive:{value:new hi(0)},envMapIntensity:{value:1}}]),vertexShader:H.meshlambert_vert,fragmentShader:H.meshlambert_frag},phong:{uniforms:n([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.fog,U.lights,{emissive:{value:new hi(0)},specular:{value:new hi(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:H.meshphong_vert,fragmentShader:H.meshphong_frag},standard:{uniforms:n([U.common,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.roughnessmap,U.metalnessmap,U.fog,U.lights,{emissive:{value:new hi(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:H.meshphysical_vert,fragmentShader:H.meshphysical_frag},toon:{uniforms:n([U.common,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.gradientmap,U.fog,U.lights,{emissive:{value:new hi(0)}}]),vertexShader:H.meshtoon_vert,fragmentShader:H.meshtoon_frag},matcap:{uniforms:n([U.common,U.bumpmap,U.normalmap,U.displacementmap,U.fog,{matcap:{value:null}}]),vertexShader:H.meshmatcap_vert,fragmentShader:H.meshmatcap_frag},points:{uniforms:n([U.points,U.fog]),vertexShader:H.points_vert,fragmentShader:H.points_frag},dashed:{uniforms:n([U.common,U.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:H.linedashed_vert,fragmentShader:H.linedashed_frag},depth:{uniforms:n([U.common,U.displacementmap]),vertexShader:H.depth_vert,fragmentShader:H.depth_frag},normal:{uniforms:n([U.common,U.bumpmap,U.normalmap,U.displacementmap,{opacity:{value:1}}]),vertexShader:H.meshnormal_vert,fragmentShader:H.meshnormal_frag},sprite:{uniforms:n([U.sprite,U.fog]),vertexShader:H.sprite_vert,fragmentShader:H.sprite_frag},background:{uniforms:{uvTransform:{value:new V},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:H.background_vert,fragmentShader:H.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new V}},vertexShader:H.backgroundCube_vert,fragmentShader:H.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:H.cube_vert,fragmentShader:H.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:H.equirect_vert,fragmentShader:H.equirect_frag},distance:{uniforms:n([U.common,U.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:H.distance_vert,fragmentShader:H.distance_frag},shadow:{uniforms:n([U.lights,U.fog,{color:{value:new hi(0)},opacity:{value:1}}]),vertexShader:H.shadow_vert,fragmentShader:H.shadow_frag}};bu.physical={uniforms:n([bu.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new V},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new V},clearcoatNormalScale:{value:new ln(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new V},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new V},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new V},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new V},sheen:{value:0},sheenColor:{value:new hi(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new V},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new V},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new V},transmissionSamplerSize:{value:new ln},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new V},attenuationDistance:{value:0},attenuationColor:{value:new hi(0)},specularColor:{value:new hi(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new V},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new V},anisotropyVector:{value:new ln},anisotropyMap:{value:null},anisotropyMapTransform:{value:new V}}]),vertexShader:H.meshphysical_vert,fragmentShader:H.meshphysical_frag};var xu={r:0,b:0,g:0},Su=new ar,Cu=new V;Cu.set(-1,0,0,0,1,0,0,0,1);function wu(e,t,n,r,i,a){let o=new hi(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new yu(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(xu,uc(e)),n.buffers.color.setClear(xu.r,xu.g,xu.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new vs(new ac(1,1,1),new mc({name:`BackgroundCubeMaterial`,uniforms:sc(bu.backgroundCube.uniforms),vertexShader:bu.backgroundCube.vertexShader,fragmentShader:bu.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Su.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Cu),l.material.toneMapped=gn.getTransfer(i.colorSpace)!==ht,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new vs(new oc(2,2),new mc({name:`BackgroundMaterial`,uniforms:sc(bu.background.uniforms),vertexShader:bu.background.vertexShader,fragmentShader:bu.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=gn.getTransfer(i.colorSpace)!==ht,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function Tu(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function Eu(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function ed(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(R(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&R(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&R(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function td(e){let t=this,n=null,r=0,i=!1,a=!1,o=new yo,s=new V,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var nd=256,rd=3,id=20,ad=256,od=16,sd=3,cd=new B,ld=new hi,ud=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new du(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=cd}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(ld));let h=new Sl(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(nd,sn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?nd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=fu(e,!1,!1),n=Math.log2(e)-rd;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=fu(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=pu(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ad}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=pu(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:od}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/od);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-sd)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(ad*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=pu(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${id}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function dd(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new ud(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new ud(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new uu(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function fd(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&wt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function pd(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?Ea:Ta)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function md(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function hd(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:z(`WebGLInfo: Unknown draw mode:`,r)}}}}function gd(e,t,n){let r=new WeakMap,i=new er;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),_=new rr(h,p,m,u);_.type=g,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:_,size:new ln(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function _d(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var vd={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function yd(e,t,n,r,i,a){let o=new nr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new ho;u.setAttribute(`position`,new eo([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new eo([0,2,0,0,2,0],2));let d=new hc({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new vs(u,d),p=new yl(-1,1,1,-1,0,1),m=null,h=null,g=!1,v,y=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new nr(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}),c=new nr(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new nc(t,n),a===!0&&(l.format=D,l.type=b)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&x.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,g=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},gn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=vd[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var bd=new En,xd=new nc(1,1),Sd=new rc(1),Cd=new rr,wd=new e,Td=new ec,Ed=[],ef=[],tf=new Float32Array(16),nf=new Float32Array(9),rf=new Float32Array(4);function af(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Ed[i];if(a===void 0&&(a=new Float32Array(i),Ed[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function of(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function sf(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function cf(e,t){let n=ef[t];n===void 0&&(n=new Int32Array(t),ef[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function lf(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function uf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(of(n,t))return;e.uniform2fv(this.addr,t),sf(n,t)}}function df(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(of(n,t))return;e.uniform3fv(this.addr,t),sf(n,t)}}function ff(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(of(n,t))return;e.uniform4fv(this.addr,t),sf(n,t)}}function pf(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(of(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),sf(n,t)}else{if(of(n,r))return;rf.set(r),e.uniformMatrix2fv(this.addr,!1,rf),sf(n,r)}}function mf(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(of(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),sf(n,t)}else{if(of(n,r))return;nf.set(r),e.uniformMatrix3fv(this.addr,!1,nf),sf(n,r)}}function hf(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(of(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),sf(n,t)}else{if(of(n,r))return;tf.set(r),e.uniformMatrix4fv(this.addr,!1,tf),sf(n,r)}}function gf(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function _f(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(of(n,t))return;e.uniform2iv(this.addr,t),sf(n,t)}}function vf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(of(n,t))return;e.uniform3iv(this.addr,t),sf(n,t)}}function yf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(of(n,t))return;e.uniform4iv(this.addr,t),sf(n,t)}}function bf(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function xf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(of(n,t))return;e.uniform2uiv(this.addr,t),sf(n,t)}}function Sf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(of(n,t))return;e.uniform3uiv(this.addr,t),sf(n,t)}}function Cf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(of(n,t))return;e.uniform4uiv(this.addr,t),sf(n,t)}}function wf(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Tf(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?wf(xd):bd,n.setTexture2D(t||a,i)}function Ef(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||wd,i)}function ep(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?wf(Sd):Td,n.setTextureCube(t||a,i)}function tp(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Cd,i)}function np(e,t){e.uniform1fv(this.addr,t)}function rp(e,t){let n=af(t,this.size,2);e.uniform2fv(this.addr,n)}function ip(e,t){let n=af(t,this.size,3);e.uniform3fv(this.addr,n)}function ap(e,t){let n=af(t,this.size,4);e.uniform4fv(this.addr,n)}function op(e,t){let n=af(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function sp(e,t){let n=af(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function cp(e,t){let n=af(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function lp(e,t){e.uniform1iv(this.addr,t)}function up(e,t){e.uniform2iv(this.addr,t)}function dp(e,t){e.uniform3iv(this.addr,t)}function fp(e,t){e.uniform4iv(this.addr,t)}function pp(e,t){e.uniform1uiv(this.addr,t)}function mp(e,t){e.uniform2uiv(this.addr,t)}function hp(e,t){e.uniform3uiv(this.addr,t)}function gp(e,t){e.uniform4uiv(this.addr,t)}function _p(e,t,n){let r=this.cache,i=t.length,a=cf(n,i),o;of(r,a)||(e.uniform1iv(this.addr,a),sf(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?wf(xd):bd;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function vp(e,t,n){let r=this.cache,i=t.length,a=cf(n,i);of(r,a)||(e.uniform1iv(this.addr,a),sf(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||wd,a[e])}function yp(e,t,n){let r=this.cache,i=t.length,a=cf(n,i),o;of(r,a)||(e.uniform1iv(this.addr,a),sf(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?wf(Sd):Td;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function bp(e,t,n){let r=this.cache,i=t.length,a=cf(n,i);of(r,a)||(e.uniform1iv(this.addr,a),sf(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Cd,a[e])}var xp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return lf;case 35664:return uf;case 35665:return df;case 35666:return ff;case 35674:return pf;case 35675:return mf;case 35676:return hf;case 5124:case 35670:return gf;case 35667:case 35671:return _f;case 35668:case 35672:return vf;case 35669:case 35673:return yf;case 5125:return bf;case 36294:return xf;case 36295:return Sf;case 36296:return Cf;case 35678:case 36198:case 36298:case 36306:case 35682:return Tf;case 35679:case 36299:case 36307:return Ef;case 35680:case 36300:case 36308:case 36293:return ep;case 36289:case 36303:case 36311:case 36292:return tp}}(t.type)}},Sp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return np;case 35664:return rp;case 35665:return ip;case 35666:return ap;case 35674:return op;case 35675:return sp;case 35676:return cp;case 5124:case 35670:return lp;case 35667:case 35671:return up;case 35668:case 35672:return dp;case 35669:case 35673:return fp;case 5125:return pp;case 36294:return mp;case 36295:return hp;case 36296:return gp;case 35678:case 36198:case 36298:case 36306:case 35682:return _p;case 35679:case 36299:case 36307:return vp;case 35680:case 36300:case 36308:case 36293:return yp;case 36289:case 36303:case 36311:case 36292:return bp}}(t.type)}},Cp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},wp=/(\w+)(\])?(\[|\.)?/g;function Tp(e,t){e.seq.push(t),e.map[t.id]=t}function Ep(e,t,n){let r=e.name,i=r.length;for(wp.lastIndex=0;;){let a=wp.exec(r),o=wp.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Tp(n,l===void 0?new xp(s,e,t):new Sp(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Cp(s),Tp(n,e)),n=e}}}var em=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Ep(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function tm(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var nm=37297,rm=0,im=new V;function am(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var om={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},sm=new B;function cm(e){return e!==``}function lm(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function um(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var dm=/^[ \t]*#include +<([\w\d./]+)>/gm;function fm(e){return e.replace(dm,pm)}function pm(e,t){let n=H[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return fm(n)}var mm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hm(e){return e.replace(mm,gm)}function gm(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function _m(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var vm={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},ym={302:`ENVMAP_MODE_REFRACTION`},bm={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function xm(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return vm[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:ym[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:bm[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(cm).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(cm).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(cm).join(`
`)).length>0&&(g+=`
`)):(h=[_m(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(cm).join(`
`),g=[_m(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:H.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=om[t];return n===void 0?(R(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,H.colorspace_pars_fragment,function(e,t){let n=function(e){gn._getMatrix(im,gn.workingColorSpace,e);let t=`mat3( ${im.elements.map(e=>e.toFixed(4))} )`;switch(gn.getTransfer(e)){case L:return[t,`LinearTransferOETF`];case ht:return[t,`sRGBTransferOETF`];default:return R(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(gn.getLuminanceCoefficients(sm),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${sm.x.toFixed(4)}, ${sm.y.toFixed(4)}, ${sm.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(cm).join(`
`)),o=fm(o),o=lm(o,n),o=um(o,n),s=fm(s),s=lm(s,n),s=um(s,n),o=hm(o),s=hm(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=tm(i,i.VERTEX_SHADER,v),x=tm(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=am(i,b,`vertex`),n=am(i,x,`fragment`);z(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):R(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new em(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,nm)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=rm++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Sm=0,Cm=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new wm(e),t.set(e,n)),n}},wm=class{constructor(e){this.id=Sm++,this.code=e,this.usedTimes=0}};function Tm(e,t,n,r,i,a){let o=new gr,s=new Cm,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&R(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,ee,O,k;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=bu[S];D=e.vertexShader,ee=e.fragmentShader}else{D=i.vertexShader,ee=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),te=e.state.buffers.depth.getReversed(),j=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,ne=!!i.map,re=!!i.matcap,ie=!!x,N=ie&&x.isPMREMTexture===!0,ae=!!i.aoMap,P=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,se=!!i.normalMap,ce=!!i.displacementMap,le=!!i.emissiveMap,ue=!!i.metalnessMap,de=!!i.roughnessMap,fe=i.anisotropy>0,pe=i.clearcoat>0,me=i.diffuseRoughness>0,he=i.dispersion>0,ge=i.retroreflectivity>0,_e=i.iridescence>0,ve=i.sheen>0,ye=i.transmission>0,be=fe&&!!i.anisotropyMap,xe=pe&&!!i.clearcoatMap,Se=pe&&!!i.clearcoatNormalMap,Ce=pe&&!!i.clearcoatRoughnessMap,we=me&&!!i.diffuseRoughnessMap,Te=_e&&!!i.iridescenceMap,Ee=_e&&!!i.iridescenceThicknessMap,et=ve&&!!i.sheenColorMap,tt=ve&&!!i.sheenRoughnessMap,nt=!!i.specularMap,rt=!!i.specularColorMap,it=!!i.specularIntensityMap,at=ye&&!!i.transmissionMap,ot=ye&&!!i.thicknessMap,st=!!i.gradientMap,ct=!!i.alphaMap,lt=i.alphaTest>0,F=!!i.alphaHash,ut=!!i.extensions,dt=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(dt=e.toneMapping);let ft=N?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,I={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:ee,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:j,instancingColor:j&&m.instanceColor!==null,instancingMorph:j&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:gn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:re,envMap:ie,envMapMode:ie&&x.mapping,envMapPMREM:N,envMapMaxLod:N?ft.length-1:null,envMapSize:N?ft[0].width:null,aoMap:ae,lightMap:P,bumpMap:oe,normalMap:se,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:se&&i.normalMapType===1,normalMapTangentSpace:se&&i.normalMapType===0,packedNormalMap:se&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ue,roughnessMap:de,anisotropy:fe,anisotropyMap:be,clearcoat:pe,clearcoatMap:xe,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ce,diffuseRoughness:me,diffuseRoughnessMap:we,dispersion:he,retroreflection:ge,iridescence:_e,iridescenceMap:Te,iridescenceThicknessMap:Ee,sheen:ve,sheenColorMap:et,sheenRoughnessMap:tt,specularMap:nt,specularColorMap:rt,specularIntensityMap:it,transmission:ye,transmissionMap:at,thicknessMap:ot,gradientMap:st,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ct,alphaTest:lt,alphaHash:F,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:P&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:se&&p(i.normalMap.channel),displacementMapUv:ce&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:ue&&p(i.metalnessMap.channel),roughnessMapUv:de&&p(i.roughnessMap.channel),anisotropyMapUv:be&&p(i.anisotropyMap.channel),clearcoatMapUv:xe&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Se&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Te&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:et&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:tt&&p(i.sheenRoughnessMap.channel),specularMapUv:nt&&p(i.specularMap.channel),specularColorMapUv:rt&&p(i.specularColorMap.channel),specularIntensityMapUv:it&&p(i.specularIntensityMap.channel),transmissionMapUv:at&&p(i.transmissionMap.channel),thicknessMapUv:ot&&p(i.thicknessMap.channel),alphaMapUv:ct&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(se||fe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ne||ct),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&se===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:te,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:dt,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&gn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&gn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ut&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ut&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return I.vertexUv1s=c.has(1),I.vertexUv2s=c.has(2),I.vertexUv3s=c.has(3),c.clear(),I},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=bu[t];n=dc.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new xm(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function Em(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function eh(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function th(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function nh(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||eh),r.length>1&&r.sort(t||th),i.length>1&&i.sort(t||th)}}}function rh(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new nh,e.set(t,[i])):n>=r.length?(i=new nh,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function ih(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new B,color:new hi};break;case`SpotLight`:n={position:new B,direction:new B,color:new hi,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new B,color:new hi,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new B,skyColor:new hi,groundColor:new hi};break;case`RectAreaLight`:n={color:new hi,position:new B,halfWidth:new B,halfHeight:new B}}return e[t.id]=n,n}}}var ah=0;function oh(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function sh(e){let t=new ih,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ln};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ln,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new B,a=new ar,o=new ar;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(oh);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=U.LTC_FLOAT_1,r.rectAreaLTC2=U.LTC_FLOAT_2):(r.rectAreaLTC1=U.LTC_HALF_1,r.rectAreaLTC2=U.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=ah++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function ch(e){let t=new sh(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function lh(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new ch(e),t.set(n,[a])):r>=i.length?(a=new ch(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var uh=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dh=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,fh=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],ph=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],mh=new ar,hh=new B,gh=new B;function _h(e,t,n){let r=new ws,a=new ln,o=new ln,c=new er,l=new gc,u=new _c,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new mc({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ln},radius:{value:4}},vertexShader:uh,fragmentShader:dh}),v=m.clone();v.defines.HORIZONTAL_PASS=1;let y=new ho;y.setAttribute(`position`,new wa(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new vs(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(R(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){R(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),o.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(o.x=Math.floor(f/y.x),a.x=o.x*y.x,p.mapSize.x=o.x),a.y>f&&(o.y=Math.floor(f/y.y),a.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){R(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new nr(a.x,a.y,{format:k,type:_,minFilter:s,magFilter:s,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new nc(a.x,a.y,g),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=E,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i}else d.isPointLight?(p.map=new uu(a.x),p.map.depthTexture=new rc(a.x,h)):(p.map=new nr(a.x,a.y),p.map.depthTexture=new nc(a.x,a.y,h)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=E,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=s,p.map.depthTexture.magFilter=s):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),hh.setFromMatrixPosition(d.matrixWorld),e.position.copy(hh),gh.copy(e.position),gh.add(fh[t]),e.up.copy(ph[t]),e.lookAt(gh),e.updateMatrixWorld(),n.makeTranslation(-hh.x,-hh.y,-hh.z),mh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(mh,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(c)}r=p.getFrustum(t),T(n,l,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new nr(a.x,a.y,{format:k,type:_}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,m,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function vh(e,t){let n=new function(){let t=!1,n=new er,r=null,i=new er(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?oe(e.DEPTH_TEST):se(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Tt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?oe(e.STENCIL_TEST):se(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new hi(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,ee=null,O=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,A=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(A=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),k=A>=2):(A=parseFloat(/^WebGL (\d)/.exec(te)[1]),k=A>=1);let j=null,M={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ie=new er().fromArray(ne),N=new er().fromArray(re);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let P={};P[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),P[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),P[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),P[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),oe(e.DEPTH_TEST),r.setFunc(3),de(!1),fe(1),oe(e.CULL_FACE),ue(0);function oe(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function se(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ce={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ce[103]=e.MIN,ce[104]=e.MAX;let le={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ue(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(se(e.BLEND),p=!1);else if(p===!1&&(oe(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:z(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:z(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:z(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:z(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ce[n],ce[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(le[r],le[i],le[o],le[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function de(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function fe(t){t===0?se(e.CULL_FACE):(oe(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function pe(t,n,i){t?(oe(e.POLYGON_OFFSET_FILL),(D!==n||ee!==i)&&(D=n,ee=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):se(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:oe,disable:se,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ue,setMaterial:function(t,a){t.side===2?se(e.CULL_FACE):oe(e.CULL_FACE);let o=t.side===1;a&&(o=!o),de(o),t.blending===1&&t.transparent===!1?ue(0):ue(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),pe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?oe(e.SAMPLE_ALPHA_TO_COVERAGE):se(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:de,setCullFace:fe,setLineWidth:function(t){t!==E&&(k&&e.lineWidth(t),E=t)},setPolygonOffset:pe,setScissorTest:function(t){t?oe(e.SCISSOR_TEST):se(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+O-1),j!==t&&(e.activeTexture(t),j=t)},bindTexture:function(t,n,r){r===void 0&&(r=j===null?e.TEXTURE0+O-1:j);let i=M[r];i===void 0&&(i={type:void 0,texture:void 0},M[r]=i),(i.type!==t||i.texture!==n)&&(j!==r&&(e.activeTexture(r),j=r),e.bindTexture(t,n||P[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=M[j];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},scissor:function(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))},viewport:function(t){N.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),N.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},j=null,M={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new hi(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,ee=null,ie.set(0,0,e.canvas.width,e.canvas.height),N.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function yh(e,t,n,r,u,d,f){let p=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,m=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),h=new ln,g=new WeakMap,_=new Set,v,y=new WeakMap,b=new Set,x=new FinalizationRegistry(e=>b.delete(e)),S=!1;try{S=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function C(e,t){return S?new OffscreenCanvas(e,t):bt(`canvas`)}function w(e,t,n){let r=1,i=Se(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);v===void 0&&(v=C(n,a));let o=t?C(n,a):v;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),R(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&R(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function T(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function E(t){e.generateMipmap(t)}function ee(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function O(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];R(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||R(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?L:gn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function k(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,R(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function A(e,t){return T(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function te(e){let t=new WeakRef(e);r.get(e).__ref=t,b.add(t),x.register(e,t,t)}function j(e){let t=r.get(e).__ref;t!==void 0&&(b.delete(t),x.unregister(t))}function M(e){re(e.target)}function ne(e){ie(e.target)}function re(e){e.removeEventListener(`dispose`,M),j(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=y.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&N(e),Object.keys(i).length===0&&y.delete(n)}r.remove(e)}(e),e.isVideoTexture&&g.delete(e),e.isHTMLTexture&&_.delete(e)}function ie(t){t.removeEventListener(`dispose`,ne),j(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&re(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),f.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function N(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=y.get(i);delete a[n.__cacheKey],f.memory.textures--}let ae=0;function P(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=f.render.frame;g.get(e)!==t&&(g.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)R(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)R(`WebGLRenderer: Texture marked for update but image is incomplete`);else{pe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function oe(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=de(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=gn.getPrimaries(gn.workingColorSpace),r=i.colorSpace===``?null:gn.getPrimaries(i.colorSpace),l=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,l);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=w(i.image[e],!0,u.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=xe(i,m[e]);let h=m[0],g=d.convert(i.format,i.colorSpace),_=d.convert(i.type),v=O(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=A(i,h),C;if(ue(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=k(i.format===D,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let a=C[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(C=i.mipmaps,y&&b){C.length>0&&S++;let t=Se(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}T(i)&&i.mipmapsAutoUpdate===!0&&E(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let se={[Eo]:e.REPEAT,[cc]:e.CLAMP_TO_EDGE,[il]:e.MIRRORED_REPEAT},ce={[i]:e.NEAREST,[a]:e.NEAREST_MIPMAP_NEAREST,[o]:e.NEAREST_MIPMAP_LINEAR,[s]:e.LINEAR,[c]:e.LINEAR_MIPMAP_NEAREST,[l]:e.LINEAR_MIPMAP_LINEAR},le={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ue(n,o){let s=o.magFilter,c=o.minFilter;if(o.type===1015&&o.format!==1026&&o.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((s!==1003||c!==1003&&c!==1004)&&wt(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),s=i,c=c!==1003&&c!==1006&&o.mipmaps.length>0?a:i),e.texParameteri(n,e.TEXTURE_WRAP_S,se[o.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,se[o.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,se[o.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ce[s]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ce[c]),o.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,le[o.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(o.magFilter===1003||o.minFilter!==1005&&o.minFilter!==1008||o.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(o.anisotropy>1||r.get(o).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(o.anisotropy,u.getMaxAnisotropy())),r.get(o).__currentAnisotropy=o.anisotropy}}}function de(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,M),te(n));let i=n.source,a=y.get(i);a===void 0&&(a={},y.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},f.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&N(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function fe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function pe(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=de(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let l=r.get(c);if(c.version!==l.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=gn.getPrimaries(gn.workingColorSpace),r=i.colorSpace===``?null:gn.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=w(i.image,!1,u.maxTextureSize);r=xe(i,r);let f=d.convert(i.format,i.colorSpace),p=d.convert(i.type),m=O(i.internalFormat,f,p,i.normalized,i.colorSpace,i.isVideoTexture);ue(o,i);let h,g=i.mipmaps,v=i.isVideoTexture!==!0,y=l.__version===void 0||s===!0,b=c.dataReady,x=A(i,r);if(i.isDepthTexture)m=k(i.format===D,i.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(i.isDataTexture){if(g.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);i.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),b&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=fe(n.start,r.width,4),c=fe(t.start,r.width,4);n.start<=i+1&&a===c&&fe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,g[0].width,g[0].height,r.depth);for(let t=0,a=g.length;t<a;t++)if(h=g[t],i.format!==1023){if(f!==null){if(v){if(b){if(i.layerUpdates.size>0){let r=su(h.width,h.height,i.format,i.type);for(let a of i.layerUpdates){let i=h.data.subarray(a*r/h.data.BYTES_PER_ELEMENT,(a+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,f,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],i.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(i.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),b){if(i.layerUpdates.size>0){let t=su(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,f,p,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(i.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(i.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),_.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of _)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(v&&y){let t=Se(g[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=g.length;t<r;t++)h=g[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);i.generateMipmaps=!1}else if(v){if(y){let t=Se(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);T(i)&&i.mipmapsAutoUpdate===!0&&E(o),l.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function me(t,i,a,o,s,c){let l=d.convert(a.format,a.colorSpace),u=d.convert(a.type),f=O(a.internalFormat,l,u,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,f,t,r,i.depth,0,l,u,null):n.texImage2D(s,c,f,t,r,0,l,u,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),be(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,ye(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function he(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=k(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;be(n)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ye(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=d.convert(a.format,a.colorSpace),s=d.convert(a.type),c=O(a.internalFormat,o,s,a.normalized,a.colorSpace);be(n)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ye(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ge(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?oe(i.depthTexture,0):P(i.depthTexture,0);let l=s.__webglTexture,u=ye(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,f=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)be(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else if(i.depthTexture.format===1027)be(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function _e(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ge(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ge(i.__webglFramebuffer[0],t,0):ge(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),he(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),he(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ve=[];function ye(e){return Math.min(u.maxSamples,e.samples)}function be(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function xe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(gn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&R(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):z(`WebGLTextures: Unsupported texture color space:`,n)),t}function Se(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(h.width=e.naturalWidth||e.width,h.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(h.width=e.displayWidth,h.height=e.displayHeight):(h.width=e.width,h.height=e.height),h}this.allocateTextureUnit=function(){let e=ae;return e>=u.maxTextures&&R(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+u.maxTextures),ae+=1,e},this.resetTextureUnits=function(){ae=0},this.getTextureUnits=function(){return ae},this.setTextureUnits=function(e){ae=e},this.setTexture2D=P,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?pe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?pe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=oe,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&me(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&_e(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,ne),te(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,f.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),f.memory.textures++)}if(t.samples>0&&be(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=d.convert(r.format,r.colorSpace),o=d.convert(r.type),c=O(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=ye(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),he(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),ue(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)me(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else me(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);T(i)?E(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),ue(l,o),me(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),T(o)&&E(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),ue(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)me(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else me(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);T(i)?E(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&_e(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(T(a)&&a.mipmapsAutoUpdate===!0){let t=ee(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),E(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(be(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),m===!0&&(ve.length=0,ve.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ve.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ve))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&m){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=me,this.useMultisampledRTT=be,this.dispose=function(){for(let e of b){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ie(t):re(t))}b.clear(),_.clear()}}function bh(e,t){return{convert:function(n,r=``){let i,a=gn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var xh=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Sh=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Ch=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ic(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new mc({vertexShader:xh,fragmentShader:Sh,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new vs(new oc(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wh=class extends Et{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,d=null,f=null,p=null,m=null,g=typeof XRWebGLBinding<`u`,_=new Ch,v={},y=t.getContextAttributes(),x=null,S=null,C=[],w=[],ee=new ln,O=null,k=null,A=new vl;A.viewport=new er;let te=new vl;te.viewport=new er;let j=[A,te],M=new Cl,ne=null,re=null;function ie(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function N(){r.removeEventListener(`select`,ie),r.removeEventListener(`selectstart`,ie),r.removeEventListener(`selectend`,ie),r.removeEventListener(`squeeze`,ie),r.removeEventListener(`squeezestart`,ie),r.removeEventListener(`squeezeend`,ie),r.removeEventListener(`end`,N),r.removeEventListener(`inputsourceschange`,ae);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}ne=null,re=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,se.stop(),n.isPresenting=!1,e.setPixelRatio(O),e.setSize(ee.width,ee.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}n.dispatchEvent({type:`sessionend`})}function ae(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function P(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new ui,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new ui,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new ui,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,ie),r.addEventListener(`selectstart`,ie),r.addEventListener(`selectend`,ie),r.addEventListener(`squeeze`,ie),r.addEventListener(`squeezestart`,ie),r.addEventListener(`squeezeend`,ie),r.addEventListener(`end`,N),r.addEventListener(`inputsourceschange`,ae),y.xrCompatible!==!0&&await t.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(ee),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?D:E,a=y.stencil?b:h);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new nr(f.textureWidth,f.textureHeight,{format:T,type:u,depthTexture:new nc(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new nr(p.framebufferWidth,p.framebufferHeight,{format:T,type:u,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),se.setContext(r),se.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),M.near=te.near=A.near=t,M.far=te.far=A.far=n,(ne!==M.near||re!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),ne=M.near,re=M.far),M.layers.mask=e.layers.mask|6,A.layers.mask=M.layers.mask&-5,te.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;P(M,i);for(let e=0;e<a.length;e++)P(a[e],i);M.projectionMatrix.copy(A.projectionMatrix),M.projectionMatrixInverse.copy(A.projectionMatrixInverse),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=nn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,M,i)},this.getCamera=function(){return M},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)},this.getCameraTexture=function(e){return v[e]};let oe=null,se=new cu;se.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=j[n];o===void 0&&(o=new vl,o.layers.enable(n),o.viewport=new er,j[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new ic,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}oe&&oe(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){oe=e},this.dispose=function(){}}},Th=new ar,Eh=new V;Eh.set(-1,0,0,0,1,0,0,0,1);function eg(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Th.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Eh),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,uc(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function tg(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?R(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):R(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var ng=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),rg=null,ig=class{constructor(e={}){let{canvas:t=function(){let e=bt(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:d=!1,powerPreference:f=`default`,failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:g=!1,outputBufferType:x=u}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=x,w=new Set([te,A,O]),T=new Set([u,h,p,b,v,y]),E=new Uint32Array(4),D=new Int32Array(4),ee={textures:[],min:[],max:[],resolution:[],intensity:[]},j=null,M=null,ne=[],re=[],ie=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,ae=!1,P=null,oe=null,se=null,ce=null;this._outputColorSpace=pt;let le=0,ue=0,de=null,fe=-1,pe=null,me=new er,he=new er,ge=null,_e=new hi(0),ve=0,ye=t.width,be=t.height,xe=1,Se=null,Ce=null,we=new er(0,0,ye,be),Te=new er(0,0,ye,be),Ee=!1,et=new ws,tt=new Es,nt=!1,rt=!1,it=new ar,at=new B,ot=new er,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ct=!1;function lt(){return de===null?xe:1}let F=n;function ut(e,n){return t.getContext(e,n)}let dt,ft,I,mt,L,ht,gt,_t,vt,xt,Ct,wt,Tt,Et,en,tn,nn,rn,an,on,sn,cn,ln;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:d,powerPreference:f,failIfMajorPerformanceCaveat:m};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,fn,!1),t.addEventListener(`webglcontextrestored`,V,!1),t.addEventListener(`webglcontextcreationerror`,pn,!1),F===null){let t=`webgl2`;if((F=ut(t,e))===null)throw ut(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}un()}catch(e){throw t.removeEventListener(`webglcontextlost`,fn,!1),t.removeEventListener(`webglcontextrestored`,V,!1),t.removeEventListener(`webglcontextcreationerror`,pn,!1),z(`WebGLRenderer: `+e.message),e}function un(){dt=new fd(F),dt.init(),sn=new bh(F,dt),ft=new ed(F,dt,e,sn),I=new vh(F,dt),ft.reversedDepthBuffer&&g&&I.buffers.depth.setReversed(!0),oe=F.createFramebuffer(),se=F.createFramebuffer(),ce=F.createFramebuffer(),mt=new hd(F),L=new Em,ht=new yh(F,dt,I,L,ft,sn,mt),gt=new dd(N),_t=new lu(F),cn=new Tu(F,_t),vt=new pd(F,_t,mt,cn),xt=new _d(F,vt,_t,cn,mt),rn=new gd(F,ft,ht),en=new td(L),Ct=new Tm(N,gt,dt,ft,cn,en),wt=new eg(N,L),Tt=new rh,Et=new lh(dt),nn=new wu(N,gt,I,xt,S,c),tn=new _h(N,xt,ft),ln=new tg(F,mt,ft,I),an=new Eu(F,dt,mt),on=new md(F,dt,mt),mt.programs=Ct.programs,N.capabilities=ft,N.extensions=dt,N.properties=L,N.renderLists=Tt,N.shadowMap=tn,N.state=I,N.info=mt}C!==1009&&(ie=new yd(C,t.width,t.height,o,r,i));let dn=new wh(N,F);function fn(e){e.preventDefault(),St(`WebGLRenderer: Context Lost.`),ae=!0}function V(){St(`WebGLRenderer: Context Restored.`),ae=!1;let e=mt.autoReset,t=tn.enabled,n=tn.autoUpdate,r=tn.needsUpdate,i=tn.type;un(),mt.autoReset=e,tn.enabled=t,tn.autoUpdate=n,tn.needsUpdate=r,tn.type=i}function pn(e){z(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function mn(e){let t=e.target;t.removeEventListener(`dispose`,mn),function(e){(function(e){let t=L.get(e).programs;t!==void 0&&(t.forEach(function(e){Ct.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&Ct.releaseShaderCache(e)})(e),L.remove(e)}(t)}function hn(e,t,n,r){P!==null&&e.isNodeMaterial&&P.setObject(r,e),nt===!0&&en.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,tr(e,t,r),e.side=0,e.needsUpdate=!0,tr(e,t,r),e.side=2):tr(e,t,r)}this.xr=dn,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let e=dt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=dt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(e){e!==void 0&&e!==xe&&(xe=e,this.setSize(ye,be,!1))},this.getSize=function(e){return e.set(ye,be)},this.setSize=function(e,n,r=!0){dn.isPresenting?R(`WebGLRenderer: Can't change size while VR device is presenting.`):(ye=e,be=n,t.width=Math.floor(e*xe),t.height=Math.floor(n*xe),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ie!==null&&ie.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ye*xe,be*xe).floor()},this.setDrawingBufferSize=function(e,n,r){ye=e,be=n,xe=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),ie!==null&&ie.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)z(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){R(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ie.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(me)},this.getViewport=function(e){return e.copy(we)},this.setViewport=function(e,t,n,r){e.isVector4?we.set(e.x,e.y,e.z,e.w):we.set(e,t,n,r),I.viewport(me.copy(we).multiplyScalar(lt()).round())},this.getScissor=function(e){return e.copy(Te)},this.setScissor=function(e,t,n,r){e.isVector4?Te.set(e.x,e.y,e.z,e.w):Te.set(e,t,n,r),I.scissor(he.copy(Te).multiplyScalar(lt()).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(e){I.setScissorTest(Ee=e)},this.setOpaqueSort=function(e){Se=e},this.setTransparentSort=function(e){Ce=e},this.getClearColor=function(e){return e.copy(nn.getClearColor())},this.setClearColor=function(){nn.setClearColor(...arguments)},this.getClearAlpha=function(){return nn.getClearAlpha()},this.setClearAlpha=function(){nn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(de!==null){let t=de.texture.format;e=w.has(t)}if(e){let e=de.texture.type,t=T.has(e),n=nn.getClearColor(),r=nn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,F.clearBufferuiv(F.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,F.clearBufferiv(F.COLOR,0,D))}else r|=F.COLOR_BUFFER_BIT}t&&(r|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&F.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),P=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,fn,!1),t.removeEventListener(`webglcontextrestored`,V,!1),t.removeEventListener(`webglcontextcreationerror`,pn,!1),ie!==null&&ie.dispose(),nn.dispose(),Tt.dispose(),Et.dispose(),ht.dispose(),L.dispose(),gt.dispose(),xt.dispose(),vt.dispose(),cn.dispose(),ln.dispose(),Ct.dispose(),dn.dispose(),dn.removeEventListener(`sessionstart`,vn),dn.removeEventListener(`sessionend`,yn),bn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=st);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=st),ht.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=de===null?N.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:gn.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=gt.get(r.envMap||o,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,g=0;r.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(g=N.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=L.get(r),x=M.state.lights;if(nt===!0&&(rt===!0||e!==pe)){let t=e===pe&&r.id===fe;en.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==en.numPlanes||b.numIntersection!==en.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===En(M.state.lightProbeGridArray)?(b.outputColorSpace!==c||b.toneMapping!==g)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=L.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=tr(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,g):tr(r,t,i),P&&r.isNodeMaterial&&P.onUpdateProgram(r,w,b));let T=!1,E=!1,D=!1,O=w.getUniforms(),A=b.uniforms;if(I.useProgram(w.program)&&(D=E=T=!0),r.id!==fe&&(fe=r.id,E=!0),T||pe!==e){I.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(F,`projectionMatrix`,e.projectionMatrix),O.setValue(F,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(F,at.setFromMatrixPosition(e.matrixWorld)),ft.logarithmicDepthBuffer&&O.setValue(F,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(F,`isOrthographic`,e.isOrthographicCamera===!0),pe!==e&&(pe=e,D=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&O.setValue(F,`sunShadowMap`,x.state.sunShadowMap,ht),x.state.directionalShadowMap.length>0&&O.setValue(F,`directionalShadowMap`,x.state.directionalShadowMap,ht),x.state.spotShadowMap.length>0&&O.setValue(F,`spotShadowMap`,x.state.spotShadowMap,ht),x.state.pointShadowMap.length>0&&O.setValue(F,`pointShadowMap`,x.state.pointShadowMap,ht)),i.isSkinnedMesh){O.setOptional(F,i,`bindMatrix`),O.setOptional(F,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(F,`boneTexture`,e.boneTexture,ht))}i.isBatchedMesh&&(O.setOptional(F,i,`batchingTexture`),O.setValue(F,`batchingTexture`,i._matricesTexture,ht),O.setOptional(F,i,`batchingIdTexture`),O.setValue(F,`batchingIdTexture`,i._indirectTexture,ht),O.setOptional(F,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(F,`batchingColorTexture`,i._colorsTexture,ht));let te=n.morphAttributes;if((te.position!==void 0||te.normal!==void 0||te.color!==void 0)&&rn.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,O.setValue(F,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),A.dfgLUT!==void 0&&(A.dfgLUT.value=(rg===null&&(rg=new bs(ng,16,16,k,_),rg.name=`DFG_LUT`,rg.minFilter=s,rg.magFilter=s,rg.wrapS=cc,rg.wrapT=cc,rg.generateMipmaps=!1,rg.needsUpdate=!0),rg)),E){if(O.setValue(F,`toneMappingExposure`,N.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(A,D),a&&r.fog===!0&&wt.refreshFogUniforms(A,a),wt.refreshMaterialUniforms(A,r,xe,be,M.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=ee,t=0;for(let n of M.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;A.probesSH.value=e.textures,A.probesMin.value=e.min,A.probesMax.value=e.max,A.probesResolution.value=e.resolution,A.probesIntensity.value=e.intensity}em.upload(F,rr(b),A,ht)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(em.upload(F,rr(b),A,ht),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(F,`center`,i.center),O.setValue(F,`modelViewMatrix`,i.modelViewMatrix),O.setValue(F,`normalMatrix`,i.normalMatrix),O.setValue(F,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ln.update(n,w),ln.bind(n,w)}}return w}(e,t,n,r,i);I.setMaterial(r,o);let l=n.index,u=1;if(r.wireframe===!0){if((l=vt.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;cn.setup(i,r,c,n,l);let g,v=an;if(l!==null&&(g=_t.get(l),(v=on).setIndex(g)),i.isMesh)r.wireframe===!0?(I.setLineWidth(r.wireframeLinewidth*lt()),v.setMode(F.LINES)):v.setMode(F.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),I.setLineWidth(e*lt()),i.isLineSegments?v.setMode(F.LINES):i.isLineLoop?v.setMode(F.LINE_LOOP):v.setMode(F.LINE_STRIP)}else i.isPoints?v.setMode(F.POINTS):i.isSprite&&v.setMode(F.TRIANGLES);if(i.isBatchedMesh){if(dt.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?_t.get(l).bytesPerElement:1,o=L.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(F,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,h,t)}else v.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),P!==null&&P.renderStart(e,t,n),M=Et.get(n),M.init(t),re.push(M),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),M.setupLights(),P!==null&&P.updateLights(M.state.lightsArray),rt=this.localClippingEnabled,(nt=en.init(this.clippingPlanes,rt))===!0&&en.setGlobalState(this.clippingPlanes,t),P!==null&&tn.render(M.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];hn(o,n,t,e),r.add(o)}else hn(i,n,t,e),r.add(i)}}),M=re.pop(),P!==null&&P.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=L.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}dt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let _n=null;function vn(){bn.stop()}function yn(){bn.start()}let bn=new cu;function xn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)M.pushLight(e),e.castShadow&&M.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?tt:et;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ot.setFromMatrixPosition(e.matrixWorld).applyMatrix4(it);let i=xt.update(e),a=e.material;a.visible&&j.push(e,i,a,n,ot.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?tt:et;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=xt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ot.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ot.copy(e.boundingSphere.center)),ot.applyMatrix4(e.matrixWorld).applyMatrix4(it)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&j.push(e,i,c,n,ot.z,s,t)}}else a.visible&&j.push(e,i,a,n,ot.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)xn(i[e],t,n,r)}function Sn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;M.setupLightsView(n),nt===!0&&en.setGlobalState(N.clippingPlanes,n),r&&I.viewport(me.copy(r)),i.length>0&&wn(i,t,n),a.length>0&&wn(a,t,n),o.length>0&&wn(o,t,n),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function Cn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[r.id]===void 0){let e=dt.has(`EXT_color_buffer_half_float`)||dt.has(`EXT_color_buffer_float`);M.state.transmissionRenderTarget[r.id]=new nr(1,1,{generateMipmaps:!0,type:e?_:u,minFilter:l,samples:Math.max(4,ft.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:gn.workingColorSpace})}let a=M.state.transmissionRenderTarget[r.id],o=r.viewport||me;a.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),c=N.getActiveCubeFace(),d=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(_e),(ve=N.getClearAlpha())<1&&N.setClearColor(0xffffff,.5),N.clear(),ct&&nn.render(n);let f=N.toneMapping;N.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),M.setupLightsView(r),nt===!0&&en.setGlobalState(N.clippingPlanes,r),wn(e,n,r),ht.updateMultisampleRenderTarget(a),ht.updateRenderTargetMipmap(a),dt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Tn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(ht.updateMultisampleRenderTarget(a),ht.updateRenderTargetMipmap(a))}N.setRenderTarget(s,c,d),N.setClearColor(_e,ve),p!==void 0&&(r.viewport=p),N.toneMapping=f}function wn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Tn(o,t,n,s,l,c)}}function Tn(e,t,n,r,i,a){P!==null&&i.isNodeMaterial&&P.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function En(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function tr(e,t,n){t.isScene!==!0&&(t=st);let r=L.get(e),i=M.state.lights,a=M.state.shadowsArray,o=i.state.version,s=Ct.getParameters(e,i.state,a,t,n,M.state.lightProbeGridArray),c=Ct.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=gt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,mn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return ir(e,s),d}else s.uniforms=Ct.getUniforms(e),P!==null&&e.isNodeMaterial&&P.build(e,n,s),e.onBeforeCompile(s,N),d=Ct.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=en.uniform),ir(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=En(M.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function rr(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=em.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ir(e,t){let n=L.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function or(e){let t=L.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ft.textureFormatReadable(e.format),t.__typeReadable=ft.textureTypeReadable(e.type)),t}bn.setAnimationLoop(function(e){_n&&_n(e)}),typeof self<`u`&&bn.setContext(self),this.setAnimationLoop=function(e){_n=e,dn.setAnimationLoop(e),e===null?bn.stop():bn.start()},dn.addEventListener(`sessionstart`,vn),dn.addEventListener(`sessionend`,yn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){z(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ae===!0)return;P!==null&&P.renderStart(e,t);let n=dn.enabled===!0&&dn.isPresenting===!0,r=ie!==null&&(de===null||n)&&ie.begin(N,de);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),dn.enabled===!0&&dn.isPresenting===!0&&(ie===null||ie.isCompositing()===!1)&&(dn.cameraAutoUpdate===!0&&dn.updateCamera(t),t=dn.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,de),M=Et.get(e,re.length),M.init(t),M.state.textureUnits=ht.getTextureUnits(),re.push(M),it.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?tt.setFromArrayCamera(t):et.setFromProjectionMatrix(it,yt,t.reversedDepth),rt=this.localClippingEnabled,nt=en.init(this.clippingPlanes,rt),j=Tt.get(e,ne.length),j.init(),ne.push(j),this.info.render.frame++,dn.enabled===!0&&dn.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&xn(e,t,-1/0,N.sortObjects)}xn(e,t,0,N.sortObjects),j.finish(),P!==null&&P.updateLights(M.state.lightsArray),N.sortObjects===!0&&j.sort(Se,Ce),(ct=dn.enabled===!1||dn.isPresenting===!1||dn.hasDepthSensing()===!1)&&nn.addToRenderList(j,e),this.info.autoReset===!0&&this.info.reset(),nt===!0&&en.beginShadows();let i=M.state.shadowsArray;if(tn.render(i,e,t),nt===!0&&en.endShadows(),(r&&ie.hasRenderPass())===!1){let n=j.opaque,r=j.transmissive;if(M.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Cn(n,r,e,i[t]);ct&&nn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Sn(j,e,n,n.viewport)}}else r.length>0&&Cn(n,r,e,t),ct&&nn.render(e),Sn(j,e,t)}de!==null&&ue===0&&(ht.updateMultisampleRenderTarget(de),ht.updateRenderTargetMipmap(de)),r&&ie.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),cn.resetDefaultState(),fe=-1,pe=null,re.pop(),re.length>0?(M=re[re.length-1],ht.setTextureUnits(M.state.textureUnits),nt===!0&&en.setGlobalState(N.clippingPlanes,M.state.camera)):M=null,ne.pop(),j=ne.length>0?ne[ne.length-1]:null,P!==null&&P.renderEnd()},this.getActiveCubeFace=function(){return le},this.getActiveMipmapLevel=function(){return ue},this.getRenderTarget=function(){return de},this.setRenderTargetTextures=function(e,t,n){let r=L.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),L.get(e.texture).__webglTexture=t,L.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=L.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){de=e,le=t,ue=n;let r=null,i=!1,a=!1;if(e){let o=L.get(e);if(o.__useDefaultFramebuffer!==void 0){I.bindFramebuffer(F.FRAMEBUFFER,o.__webglFramebuffer),me.copy(e.viewport),he.copy(e.scissor),ge=e.scissorTest,I.viewport(me),I.scissor(he),I.setScissorTest(ge),fe=-1;return}if(o.__webglFramebuffer===void 0)ht.setupRenderTarget(e);else if(o.__hasExternalTextures)ht.rebindTextures(e,L.get(e.texture).__webglTexture,L.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&L.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);ht.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=L.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&ht.useMultisampledRTT(e)===!1?L.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,me.copy(e.viewport),he.copy(e.scissor),ge=e.scissorTest}else me.copy(we).multiplyScalar(xe).round(),he.copy(Te).multiplyScalar(xe).round(),ge=Ee;if(n!==0&&(r=oe),I.bindFramebuffer(F.FRAMEBUFFER,r)&&I.drawBuffers(e,r),I.viewport(me),I.scissor(he),I.setScissorTest(ge),i){let r=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=L.get(e.textures[r]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,t.__webglTexture,n)}fe=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=I.getBoundFramebuffer(F.READ_FRAMEBUFFER);I.bindFramebuffer(F.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let u=or(o);if(u.__formatReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&F.readPixels(t,n,r,i,sn.convert(c),sn.convert(l),a)}finally{I.bindFramebuffer(F.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=I.getBoundFramebuffer(F.READ_FRAMEBUFFER);I.bindFramebuffer(F.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let f=or(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,p),F.bufferData(F.PIXEL_PACK_BUFFER,a.byteLength,F.STREAM_READ),F.readPixels(t,n,r,i,sn.convert(u),sn.convert(d),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),I.bindFramebuffer(F.READ_FRAMEBUFFER,o);let m=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(F,m,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,p),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,a),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(p),F.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;ht.setTexture2D(e,0),I.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,n,0,0,o,s,i,a),I.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=sn.convert(t.format),_=sn.convert(t.type),v;t.isData3DTexture?(ht.setTexture3D(t,0),v=F.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(ht.setTexture2DArray(t,0),v=F.TEXTURE_2D_ARRAY):(ht.setTexture2D(t,0),v=F.TEXTURE_2D),I.activeTexture(F.TEXTURE0),I.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,t.flipY),I.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),I.pixelStorei(F.UNPACK_ALIGNMENT,t.unpackAlignment);let y=I.getParameter(F.UNPACK_ROW_LENGTH),b=I.getParameter(F.UNPACK_IMAGE_HEIGHT),x=I.getParameter(F.UNPACK_SKIP_PIXELS),S=I.getParameter(F.UNPACK_SKIP_ROWS),C=I.getParameter(F.UNPACK_SKIP_IMAGES);I.pixelStorei(F.UNPACK_ROW_LENGTH,h.width),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,h.height),I.pixelStorei(F.UNPACK_SKIP_PIXELS,l),I.pixelStorei(F.UNPACK_SKIP_ROWS,u),I.pixelStorei(F.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=L.get(e),r=L.get(t),h=L.get(n.__renderTarget),g=L.get(r.__renderTarget);I.bindFramebuffer(F.READ_FRAMEBUFFER,h.__webglFramebuffer),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(e).__webglTexture,i,d+n),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(t).__webglTexture,a,m+n)),F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.DEPTH_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||L.has(e)){let n=L.get(e),r=L.get(t);I.bindFramebuffer(F.READ_FRAMEBUFFER,se),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,ce);for(let e=0;e<c;e++)w?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,n.__webglTexture,i),T?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,r.__webglTexture,a),i===0?T?F.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):F.copyTexSubImage2D(v,a,f,p,l,u,o,s):F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.COLOR_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?F.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h);I.pixelStorei(F.UNPACK_ROW_LENGTH,y),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,b),I.pixelStorei(F.UNPACK_SKIP_PIXELS,x),I.pixelStorei(F.UNPACK_SKIP_ROWS,S),I.pixelStorei(F.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&F.generateMipmap(v),I.unbindTexture()},this.initRenderTarget=function(e){L.get(e).__webglFramebuffer===void 0&&ht.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?ht.setTextureCube(e,0):e.isData3DTexture?ht.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?ht.setTexture2DArray(e,0):ht.setTexture2D(e,0),I.unbindTexture()},this.resetState=function(){le=0,ue=0,de=null,I.reset(),cn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return yt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=gn._getDrawingBufferColorSpace(e),t.unpackColorSpace=gn._getUnpackColorSpace()}},ag=`07061a 100c2e 1b1450 2c2a66 3d2f8f 6d4be0 a07bff d6c4ff 0f3f66 0f6f86 19b5a5 7af0c8 5ff2ff c8fbff 4d5a94 9fb4d8 dfe9ff ffffff 5c1746 b32a4a ff5a3c ff9a5a ffc247 ffe9a0 fff1d0 d9b8a0 8a3fb0 e84ab8 ffa3dc 7a4a6a 30406e d8433f`.split(` `).map(e=>[0,2,4].map(t=>parseInt(e.slice(t,t+2),16))),W={ink:0,night:1,deep:2,dusk:3,indigo:4,violet:5,lilac:6,mist:7,navy:8,teal:9,sea:10,mint:11,cyan:12,ice:13,steel:14,silver:15,pale:16,white:17,plum:18,crimson:19,red:20,orange:21,gold:22,butter:23,cream:24,tan:25,purple:26,pink:27,rose:28,mauve:29,slate:30,brick:31,none:255},og=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(e=>(e+.5)/16),sg=class{w;h;d;constructor(e,t){this.w=e,this.h=t,this.d=new Uint8Array(e*t).fill(255)}clear(){this.d.fill(255)}px(e,t,n){e|=0,t|=0,e>=0&&t>=0&&e<this.w&&t<this.h&&(this.d[t*this.w+e]=n)}get(e,t){return e>=0&&t>=0&&e<this.w&&t<this.h?this.d[(t|0)*this.w+(e|0)]:255}rect(e,t,n,r,i){let a=Math.max(0,Math.round(e)),o=Math.max(0,Math.round(t)),s=Math.min(this.w,Math.round(e+n)),c=Math.min(this.h,Math.round(t+r));for(let e=o;e<c;e++)s>a&&this.d.fill(i,e*this.w+a,e*this.w+s)}dither(e,t,n,r,i,a){for(let o=Math.max(0,t|0);o<Math.min(this.h,t+r);o++)for(let t=Math.max(0,e|0);t<Math.min(this.w,e+n);t++)a>og[(o&3)*4+(t&3)]&&(this.d[o*this.w+t]=i)}disc(e,t,n,r){for(let i=-n|0;i<=n;i++){let a=Math.sqrt(Math.max(0,n*n-i*i));this.rect(e-a,t+i,a*2,1,r)}}line(e,t,n,r,i){e=Math.round(e),t=Math.round(t),n=Math.round(n),r=Math.round(r);let a=Math.min(2e3,Math.max(Math.abs(n-e),Math.abs(r-t)));for(let o=0;o<=a;o++)this.px(Math.round(e+(n-e)*o/(a||1)),Math.round(t+(r-t)*o/(a||1)),i)}poly(e,t){let n=Math.floor(Math.min(...e.map(e=>e[1]))),r=Math.ceil(Math.max(...e.map(e=>e[1])));for(let i=Math.max(0,n);i<Math.min(this.h,r);i++){let n=[],r=i+.5;e.forEach((t,i)=>{let a=e[(i+1)%e.length];t[1]<=r!=a[1]<=r&&n.push(t[0]+(r-t[1])/(a[1]-t[1])*(a[0]-t[0]))}),n.sort((e,t)=>e-t);for(let e=0;e+1<n.length;e+=2)this.rect(n[e],i,n[e+1]-n[e],1,t)}}sprite(e,t,n,r,i=!1,a=1){n.forEach((n,o)=>{for(let s=0;s<n.length;s++){let c=r[n[i?n.length-1-s:s]];c!==void 0&&(a===1?this.px(Math.floor(e)+s,Math.floor(t)+o,c):this.rect(Math.floor(e)+s*a,Math.floor(t)+o*a,a,a,c))}})}},cg=`
in float slot; uniform float uFlap,uWide,uPulse,uTime; out vec3 vN; out vec3 vM; flat out float vS;
void main(){ vec3 p=position; vM=p; vS=slot;
  p.y+=uFlap*p.z*p.z*0.35; p.yz*=1.0+uPulse; float wd=uWide>=1.0?1.0:mix(0.16,1.0,smoothstep(0.0,1.0,clamp(uWide*1.7-(1.1-p.x)*0.33,0.0,1.0))); p.z*=wd;
  vec4 w=modelMatrix*vec4(p,1.0); vN=mat3(modelMatrix)*vec3(normal.x,normal.y,normal.z/max(wd,0.05));
  gl_Position=projectionMatrix*viewMatrix*w; }`,lg=`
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
}`,ug=`void main(){ gl_Position=vec4(position.xy,0.0,1.0); }`,dg=`
precision highp float; precision highp int; precision highp sampler2D;
uniform sampler2D tCol,tNrm,tBack,tFront; uniform vec3 uPal[32]; uniform vec2 uRes; uniform float uTime,uEdge,uMix,uScroll,uAlt,uStill,uDim; uniform int uMode;
uniform ivec4 uSky[2]; uniform ivec4 uBodyR[2]; uniform ivec4 uBodyQ[2]; uniform vec4 uBody[2]; uniform ivec2 uKind[2]; uniform float uRift;
layout(location=0) out vec4 o;
const float B[16]=float[16](${og.map(e=>e.toFixed(5)).join(`,`)});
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
int townSky(float y,float b){ float v=clamp(y/uRes.y,0.0,1.0); int r[6]=int[6](1,2,3,4,26,27); return r[band(v*1.02,6,b)]; }
vec4 S(ivec2 p){ return texelFetch(tCol,p,0); }
float Z(ivec2 p){ vec4 n=texelFetch(tNrm,p,0); return n.b*255.0+n.a; }
void main(){
  ivec2 ip=ivec2(gl_FragCoord.xy); ivec2 sc=ivec2(ip.x,int(uRes.y)-1-ip.y); vec2 p=vec2(sc)+0.5; float b=B[(sc.y&3)*4+(sc.x&3)];
  int idx=-1; vec3 col=vec3(0.0); float alpha=1.0;
  if(uMode==0){
    int z=uMix>b?1:0; float ay=p.y+uAlt; int c;
    float tk=uAlt/uRes.y; // altitude moves the town sky down and space in
    if(tk<1.6){ vec2 q=vec2(p.x,p.y); float yy=p.y/uRes.y-tk; if(yy<-0.02) { c=skyAt(z,p,b,sc); float f=clamp((-yy)/0.3,0.0,1.0); if(f<b) c=1; } else { c=townSky(yy*uRes.y,b); if(yy<0.5){ int s=skyAt(z,p,b,sc); if(s==17||s==23||s==16||s==15) c=s; } } }
    else c=skyAt(z,p,b,sc);
    if(tk>=1.6){ c=bodyAt(0,p,b,c); c=bodyAt(1,p,b,c); if(uKind[z].y==4) c=edgeAt(p,b,c); }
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
}`,fg=(e,t,n,r,i,a)=>{e.push({p:[t,n,r],s:a},{p:[t,r,i],s:a})};function pg(e,t=8,n=()=>0){let r=[],i=e=>Array.from({length:t},(n,r)=>{let i=(r+.5)/t*Math.PI*2;return[e[0],(e[3]??0)+Math.cos(i)*e[1],(e[4]??0)+Math.sin(i)*e[2]]});for(let a=0;a+1<e.length;a++){let o=i(e[a]),s=i(e[a+1]);for(let e=0;e<t;e++){let i=(e+1)%t;fg(r,o[e],s[e],s[i],o[i],n((e+1)/t%1,a))}}for(let[a,o]of[[e[0],1],[e[e.length-1],0]]){let s=i(a),c=[a[0],a[3]??0,a[4]??0];for(let i=0;i<t;i++){let a=(i+1)%t;r.push({p:o?[c,s[i],s[a]]:[c,s[a],s[i]],s:n(.5,o?0:e.length-2)})}}return r}function mg(e,t,n,r=n,i=1,a=0,o=1){let s=[],c=e.map(e=>{let n=[...e];return n[i]+=t/2,n}),l=e.map(e=>{let n=[...e];return n[i]-=t/2,n}),u=e.reduce((t,n)=>[t[0]+n[0]/e.length,t[1]+n[1]/e.length,t[2]+n[2]/e.length],[0,0,0]),d=e.length;for(let e=1;e+1<d;e++)s.push({p:[c[0],c[e],c[e+1]],s:a?r:n},{p:[l[0],l[e+1],l[e]],s:r});if(a)for(let[e,n]of[[c,1],[l,-1]]){let r=e.map(e=>{let r=e.map((e,t)=>u[t]+(e-u[t])*(1-a));return r[i]=u[i]+(e[i]-u[i])*(1-a)+n*(t/2*a+.006),r});for(let e=1;e+1<d;e++)s.push({p:[r[0],r[e],r[e+1]],s:o})}for(let e=0;e<d;e++){let t=(e+1)%d;fg(s,l[e],l[t],c[t],c[e],r)}return s}var hg=e=>[...e,...e.map(e=>({s:e.s,p:[e.p[0],e.p[2],e.p[1]].map(e=>[e[0],e[1],-e[2]])}))],gg=(e,t,n,r,i,a=3)=>pg([[e-r,i*.8,i*.8,t,n],[e-r*.94,i*1.05,i*1.05,t,n],[e-r*.5,i,i,t,n],[e,i*.55,i*.55,t,n]],8,(e,t)=>t===0?4:a),_g=[{id:`swift`,name:`Swiftwing`,rarity:`common`,say:`Swept wings and twin engines.`,jets:[[-.86,0,.17],[-.86,0,-.17]],tris:()=>[...pg([[-.62,.1,.12],[-.3,.16,.19],[.2,.15,.16],[.62,.09,.1,-.01],[1.12,.012,.016,-.03]],8,(e,t)=>e>.3&&e<.7?5:t>=2&&(e<.13||e>.87)?2:+(t>=3)),...pg([[0,.02,.03,.13],[.16,.08,.07,.13],[.42,.07,.06,.1],[.66,.012,.02,.07]],6,()=>4),...hg([...mg([[.44,0,.12],[.16,0,.5],[-.2,-.03,1],[-.5,-.03,1.04],[-.52,0,.5],[-.5,0,.14]],.045,0,0,1,.3,1),...pg([[-.66,.035,.035,-.03,1.02],[-.5,.05,.05,-.03,1.02],[.02,.04,.04,-.03,1.02],[.12,.022,.022,-.03,1.02],[.24,.018,.018,-.03,1.02]],6,(e,t)=>t>=3?2:3),...gg(-.02,.02,.17,.84,.105),...mg([[-.3,.1,.2],[-.62,.46,.32],[-.8,.46,.32],[-.68,.1,.2]],.035,0,0,2,.35,2)])]},{id:`manta`,name:`Manta`,rarity:`rare`,say:`A calm ray with slow wide wings.`,jets:[[-.72,0,.13],[-.72,0,-.13]],idle:`flap`,tris:()=>[...pg([[-.6,.05,.1],[-.2,.13,.26],[.3,.13,.26],[.62,.05,.17]],8,e=>e>.3&&e<.7?3:0),...hg([...mg([[.64,0,.06],[.66,0,.2],[.42,.02,.5],[.12,.05,.86],[-.3,.1,1.12],[-.2,.05,.78],[-.36,0,.42],[-.5,0,.08]],.07,0,1,1,.1,0),...mg([[.62,.01,.13],[.94,.03,.17],[.95,.03,.21],[.6,.01,.23]],.05,1,1),...pg([[.44,.02,.02,.1,.17],[.5,.05,.05,.1,.17],[.57,.02,.02,.08,.17]],6,()=>4),...gg(-.36,0,.13,.34,.07)]),...pg([[-1.34,.012,.012,.03],[-.9,.024,.024,.01],[-.5,.045,.05]],6,()=>1),...mg([[-1.2,.03,0],[-1.42,.16,0],[-1.5,.16,0],[-1.38,0,0]],.03,4,4,2)]}],vg=(e,t,n,r,i=0,a=17,o=17,s=1)=>({id:e,name:t,rarity:n,cols:r,pat:i,a,b:o,k:s}),yg=[vg(`ember`,`Ember`,`common`,[W.red,W.cream,W.white,W.steel,W.cyan,W.plum]),vg(`lagoon`,`Lagoon`,`common`,[W.sea,W.pink,W.butter,W.slate,W.gold,W.teal],5,W.teal,W.cyan,.9)],bg=e=>yg.find(t=>t.id===e)??yg[0],xg=[W.night,W.night,W.deep,W.indigo],Sg=[{kind:1,r:1,sky:[W.night,W.night,W.deep,W.navy],ramp:[1,8,9,10,11,12]},{kind:2,r:.8,sky:[W.ink,W.night,W.deep,W.dusk],ramp:[W.dusk,W.slate,W.steel,W.silver,W.pale,W.white]},{kind:8,r:.85,sky:[W.ink,W.night,W.plum,W.mauve],ramp:[W.plum,W.crimson,W.brick,W.red,W.orange,W.butter]},{kind:3,r:1.35,sky:xg,ramp:[W.plum,W.crimson,W.mauve,W.orange,W.tan,W.cream]},{kind:4,r:.95,sky:xg,ramp:[W.plum,W.crimson,W.red,W.orange,W.gold,W.butter]},{kind:5,r:.55,sky:[W.ink,W.night,W.navy,W.teal],ramp:[W.dusk,W.mauve,W.steel,W.tan,W.pale,W.white]},{kind:6,r:.95,sky:[W.night,W.deep,W.plum,W.purple],ramp:[W.red,W.orange,W.gold,W.cream,W.none,W.crimson,W.red,W.gold]},{kind:0,r:1,back:1,sky:[W.ink,W.deep,W.indigo,W.violet],ramp:[0,0,0,0,0,0]},{kind:7,r:1.25,x:-.12,y:.12,sky:[W.ink,W.ink,W.night,W.deep],ramp:[W.deep,W.purple,W.pink,W.rose,W.butter,W.white]},{kind:0,r:1,back:2,sky:[W.ink,W.ink,W.night,W.dusk],ramp:[0,0,0,0,0,0]},{kind:0,r:1,back:4,sky:[W.ink,W.night,W.deep,W.indigo],ramp:[0,0,0,0,0,0]}],Cg=e=>new B(...ag[e].map(e=>e/255)),wg=new Map,Tg=(e,t)=>{let n=wg.get(e);return n||wg.set(e,n=function(e){let t=[],n=[],r=[],i=new B,a=new B,o=new B;for(let s of e){i.set(...s.p[0]),a.set(...s.p[1]).sub(i),o.set(...s.p[2]).sub(i),a.cross(o).normalize();for(let e of s.p)t.push(...e),n.push(a.x,a.y,a.z),r.push(s.s)}let s=new ho;return s.setAttribute(`position`,new eo(t,3)),s.setAttribute(`normal`,new eo(n,3)),s.setAttribute(`slot`,new eo(r,1)),s}(t())),n},Eg=3*Math.PI/180,e_=e=>Math.round(e/Eg)*Eg,t_=class{skinId;group=new ci;mat;ship;hoop;jets=[];last=-1;pose={x:0,y:0,size:40};shown=!0;constructor(e,t,n=!1,r=!1){this.skinId=t,this.ship=(e=>_g.find(t=>t.id===e)??_g[0])(e);let i=bg(t);this.mat=new mc({glslVersion:vt,vertexShader:cg,fragmentShader:lg,side:2,blending:0,uniforms:{uCol:{value:i.cols.map(Cg)},uPatA:{value:Cg(i.a??17)},uPatB:{value:Cg(i.b??17)},uPat:{value:i.pat??0},uPatK:{value:i.k??1},uTime:{value:0},uSweep:{value:-9},uGhost:{value:+!!n},uGlow:{value:0},uBlink:{value:0},uFlap:{value:0},uWide:{value:1},uPulse:{value:0}}}),this.group.add(new vs(Tg(this.ship.id,this.ship.tris),this.mat)),this.ship.hoop&&(this.hoop=new vs(Tg(this.ship.id+`-hoop`,this.ship.hoop),this.mat),this.group.add(this.hoop)),this.group.matrixAutoUpdate=!1,this.free=r}free;get u(){return this.mat.uniforms}update(e,t,n=!1){let r=this.pose,i=Math.floor(e*12),a=n?0:i/12;if(this.group.visible=this.shown,!this.shown)return;if(i!==this.last||this.free){this.last=i,this.u.uTime.value=a;let e=this.ship.idle;this.u.uFlap.value=e===`flap`?Math.round(Math.sin(a*2.6)*5)/5:0,this.u.uPulse.value=e===`pulse`?Math.round(Math.sin(a*3)*4)/4*.07:0,this.u.uBlink.value=+(!n&&a%4.2>4.05),this.hoop&&(this.hoop.rotation.x=e_(a*1.6))}let o=r.size/2,s=this.free?e=>e:e_,c=new ar().makeRotationFromEuler(new hr(0,-s(r.yaw??.5),0)),l=new ar().makeRotationZ(s(r.pitch??0)).multiply(c).multiply(new ar().makeRotationX(s(r.roll??.8)));this.group.matrix.makeTranslation(Math.round(r.x),t-Math.round(r.y),r.z??0).multiply(l).scale(new B(o,o,o)),this.group.matrixWorldNeedsUpdate=!0;let u=new B,d=this.u.uFlap.value;this.jets=this.ship.jets.map(e=>(u.set(e[0],e[1]+d*e[2]*e[2]*.35,e[2]*this.u.uWide.value).applyMatrix4(this.group.matrix),{x:Math.round(u.x),y:Math.round(t-u.y)}))}dispose(){this.mat.dispose()}},n_=class{canvas;W=320;H=200;k=3;ok=!0;back;front;views=[];extra=new ci;zoneA=0;zoneB=0;mix=0;scroll=0;alt=9999;still=!1;dim=0;rift=0;bodyOff=[0,0];bodyFx=0;bodyArea={x:.85,y:.2,r:.4};gl;scene=new _i;cam=new yl(0,1,1,0,-1e3,1e3);rt;quad;flat=new _i;comp;texB;texF;ctx;constructor(e,t=!1){this.canvas=e;try{if(t)throw Error(`flat`);this.gl=new ig({canvas:e,antialias:!1,alpha:!1,powerPreference:`high-performance`,preserveDrawingBuffer:!0}),this.gl.outputColorSpace=mt,this.gl.autoClear=!1,this.gl.setPixelRatio(1),this.comp=new mc({glslVersion:vt,vertexShader:ug,fragmentShader:dg,depthTest:!1,depthWrite:!1,blending:0,uniforms:{tCol:{value:null},tNrm:{value:null},tBack:{value:null},tFront:{value:null},uPal:{value:ag.map((e,t)=>Cg(t))},uRes:{value:new ln},uTime:{value:0},uEdge:{value:1},uMix:{value:0},uScroll:{value:0},uAlt:{value:0},uStill:{value:0},uDim:{value:0},uMode:{value:0},uRift:{value:0},uSky:{value:new Int32Array(8)},uBodyR:{value:new Int32Array(8)},uBodyQ:{value:new Int32Array(8)},uBody:{value:[0,1].map(()=>new er)},uKind:{value:new Int32Array(4)}}}),this.quad=new vs(new oc(2,2),this.comp),this.quad.frustumCulled=!1,this.flat.add(this.quad),this.scene.add(this.extra)}catch{this.gl=void 0,this.ok=!1,this.ctx=e.getContext(`2d`)??void 0}this.resize()}resize(e=innerWidth,t=innerHeight,n=devicePixelRatio||1){let r=Math.round(e*n),i=Math.round(t*n),a=t>e*1.05,o=Math.max(1,Math.round(Math.min(r,i)/(a?195:256))),s=Math.ceil(r/o),c=Math.ceil(i/o);if(this.k=o/n,this.canvas.style.width=`${s*o/n}px`,this.canvas.style.height=`${c*o/n}px`,!(s===this.W&&c===this.H&&this.back)){if(this.W=s,this.H=c,this.back=new sg(s,c),this.front=new sg(s,c),!this.gl)this.canvas.width=s,this.canvas.height=c;else{this.gl.setSize(s,c,!1),this.rt?.dispose(),this.rt=this.target(s,c);for(let e of[this.texB,this.texF])e?.dispose();this.texB=this.tex(this.back),this.texF=this.tex(this.front)}}}target(e,t){return new nr(e,t,{count:2,minFilter:i,magFilter:i,generateMipmaps:!1})}tex(e){let t=new bs(e.d,e.w,e.h,ee);return t.minFilter=t.magFilter=i,t.unpackAlignment=1,t.needsUpdate=!0,t}add(e){return this.views.push(e),this.scene.add(e.group),e}remove(e){this.views=this.views.filter(t=>t!==e),this.scene.remove(e.group),e.dispose()}clearShips(){for(let e of[...this.views])this.remove(e)}zone(e,t,n){let r=this.comp.uniforms,i=Math.min(this.W,this.H),a=this.bodyArea;r.uSky.value.set(t.sky,e*4),r.uBodyR.value.set(t.ramp.slice(0,4),e*4),r.uBodyQ.value.set([t.ramp[4],t.ramp[5],t.ramp[6]??17,t.ramp[7]??17],e*4),r.uBody.value[e].set(Math.round(this.W*(a.x+(t.x??0))+n*this.W),Math.round(this.H*(a.y+(t.y??0))),i*a.r*t.r,t.kind===7?1-this.bodyFx:this.bodyFx),r.uKind.value.set([Math.abs(n)>2?0:t.kind,t.back??0],e*2)}render(e){for(let t of this.views)t.update(e,this.H,this.still);if(!this.gl)return this.flat2d(e);let t=this.comp.uniforms,n=Math.max(20,...this.views.map(e=>e.pose.size));t.uTime.value=this.still?4:Math.floor(e*12)/12,t.uStill.value=+!!this.still,t.uMix.value=this.mix,t.uScroll.value=Math.floor(this.scroll),t.uAlt.value=Math.round(this.alt),t.uDim.value=this.dim,t.uRift.value=this.rift,t.uEdge.value=Math.max(.25,n*.06*.1275),t.uRes.value.set(this.W,this.H),this.zone(0,Sg[this.zoneA],this.bodyOff[0]),this.zone(1,Sg[this.zoneB],this.zoneA===this.zoneB?9:this.bodyOff[1]),this.texB.needsUpdate=!0,this.texF.needsUpdate=!0,this.draw(this.scene,this.rt,this.W,this.H,this.texB,this.texF,0,null)}draw(e,t,n,r,i,a,o,s){let c=this.gl,l=this.comp.uniforms;this.cam.right=n,this.cam.top=r,this.cam.updateProjectionMatrix(),c.setRenderTarget(t),c.setClearColor(0,0),c.clear(),c.render(e,this.cam),l.tCol.value=t.textures[0],l.tNrm.value=t.textures[1],l.tBack.value=i,l.tFront.value=a,l.uMode.value=o,l.uRes.value.set(n,r),c.setRenderTarget(s),c.render(this.flat,this.cam),c.setRenderTarget(null)}snapshot(e,t,n,r,i={},a,o=!1){let s=document.createElement(`canvas`);s.width=n,s.height=r;let c=s.getContext(`2d`),l=c.createImageData(n,r),u=new sg(n,r),d=new t_(e,t,o,!0);if(d.pose={x:n/2,y:r/2,size:n*.8,...i},d.update(1,r,!0),a?.(u,d),this.gl){let e=new _i;e.add(d.group);let t=this.target(n,r),i=new nr(n,r),a=this.tex(u),o=this.tex(new sg(n,r));this.comp.uniforms.uEdge.value=Math.max(.2,d.pose.size*.06*.1275),this.draw(e,t,n,r,a,o,1,i);let s=new Uint8Array(n*r*4);this.gl.readRenderTargetPixels(i,0,0,n,r,s);for(let e=0;e<r;e++)l.data.set(s.subarray((r-1-e)*n*4,(r-e)*n*4),e*n*4);t.dispose(),i.dispose(),a.dispose(),o.dispose()}else{let e=bg(t).cols;u.poly([[n*.9,r/2],[n*.2,r*.2],[n*.35,r/2],[n*.2,r*.8]],e[0]),r_(u,l)}return d.dispose(),c.putImageData(l,0,0),s.toDataURL()}flat2d(e){if(!this.ctx)return;let{W:t,H:n}=this,r=new sg(t,n),i=Sg[this.mix>.5?this.zoneB:this.zoneA].sky,a=[1,2,3,4,26,27],o=this.alt<n*1.6;for(let e=0;e<n;e++)r.rect(0,e,t,1,o?a[Math.min(5,Math.floor(Math.max(0,e-this.alt)/n*6))]:i[Math.floor(e/n*2.99)]);for(let i=0;i<70;i++)r.px(((i*97.3-(this.still?0:e*4))%t+t)%t,i*53.7%n,17);for(let e=0;e<r.d.length;e++)this.back.d[e]<32&&(r.d[e]=this.back.d[e]);for(let e of this.views)if(e.shown){let{x:t,y:n,size:i}=e.pose,a=bg(e.skinId).cols;r.poly([[t+i*.5,n],[t-i*.4,n-i*.3],[t-i*.2,n],[t-i*.4,n+i*.3]],a[0]),r.poly([[t+i*.4,n],[t-i*.2,n-i*.06],[t-i*.2,n+i*.06]],a[2])}for(let e=0;e<r.d.length;e++)this.front.d[e]<32&&(r.d[e]=this.front.d[e]);let s=this.ctx.createImageData(t,n);r_(r,s),this.ctx.putImageData(s,0,0)}};function r_(e,t){for(let n=0;n<e.d.length;n++){let r=e.d[n];r<32&&(t.data.set(ag[r],n*4),t.data[n*4+3]=255)}}function i_(e){let t=document.createElement(`canvas`);t.width=e.w,t.height=e.h;let n=t.getContext(`2d`),r=n.createImageData(e.w,e.h);return r_(e,r),n.putImageData(r,0,0),t.toDataURL()}var a_=e=>e-Math.floor(e),o_=(e,t=0)=>a_(Math.sin(e*127.1+t*311.7)*43758.5453),s_=(e,t,n,r,i,a,o,s=1)=>{for(let c=0;c<r*s;c++){let s=c/r,l=Math.max(1,Math.round(a*(1-s*1.15))),u=s<.12?W.white:s<.3?o[0]:s<.62?o[1]:o[2],d=Math.floor(i*12)+c&3;s>.5&&og[(c&3)*4+d]<(s-.5)*1.8||e.rect(t-c,n-Math.floor(l/2)+ +(s>.3&&o_(c>>2,Math.floor(i*12))>.75),1,l,u)}},c_=[{id:`dust`,name:`Comet dust`,rarity:`common`,c:[W.ice,W.cyan,W.violet],draw:(e,t,n,r,i,a,o,s)=>{s_(e,t,n,r,i,a,o);for(let c=0;c<9;c++){let l=a_(o_(c,s)+i*.7),u=l*r*1.35;e.px(t-u,n+(o_(c,s+1)-.5)*(4+l*a*3),l<.5?o[0]:l<.8?o[1]:o[2])}}}],l_=e=>c_.find(t=>t.id===e)??c_[0];function u_(e){let t=typeof e==`string`?function(e){let t=0x811c9dc5;for(let n=0;n<e.length;n++)t=Math.imul(t^e.charCodeAt(n),16777619);return t>>>0}(e):e>>>0;return()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}function d_(e,t){let n=[...e];for(let e=n.length-1;e>0;e--){let r=Math.floor(t()*(e+1));[n[e],n[r]]=[n[r],n[e]]}return n}var f_=()=>crypto.getRandomValues(new Uint32Array(1))[0]>>>1,p_=[{name:`Hyperspeed`,points:100},{name:`Full burn`,points:80},{name:`Cruise`,points:60},{name:`Drift`,points:30}],m_={maxClues:3,callBonus:20,callsPerRace:3,cleanForReward:2,fixedForScout:2,wormSlot:6,wormWin:180,wormMiss:30,secondLookBelow:80,secondLookLift:80,secondLookGap:3,tailGap:60,tailBoost:1.5,tailMinPoints:60,flagLift:60,awayCap:60,fullRace:10,quickRace:5},h_={base:3,wpm:{early:60,elementary:110,middle:150,high:190,college:210},answer:{choice:2,number:4,text:5,expression:12},step:{easy:3,medium:8,hard:15,wormhole:15},bigStep:45,min:1.75,max:5,fallback:2.5,cap:480,round:5,topUp:.5,warnAt:.2},g_=[{id:`early`,name:`Early grades`,questions:6},{id:`elementary`,name:`Elementary`,questions:8},{id:`middle`,name:`Middle school`,questions:10},{id:`high`,name:`High school`,questions:10},{id:`college`,name:`College`,questions:10}],__={easy:{name:`Easy`,mix:[.7,.3,0],coins:1,nearMiss:2},medium:{name:`Medium`,mix:[.2,.5,.3],coins:1.5,nearMiss:1},hard:{name:`Hard`,mix:[0,.3,.7],coins:2,nearMiss:0}},v_=[{at:0,name:`Earth`,icon:`🌍`},{at:100,name:`Moon`,icon:`🌙`},{at:200,name:`Mars`,icon:`🔴`},{at:300,name:`Jupiter`,icon:`🟠`},{at:400,name:`Saturn`,icon:`🪐`},{at:500,name:`Pluto`,icon:`❄️`},{at:600,name:`Nearest star`,icon:`⭐`},{at:700,name:`Edge of the galaxy`,icon:`🌀`},{at:800,name:`Next galaxy`,icon:`🌌`},{at:900,name:`The great dark`,icon:`⚫`},{at:1e3,name:`Edge of the universe`,icon:`✨`}],y_=e=>Math.min(10,Math.max(0,Math.floor(e/100+1e-9))),b_=[`still near Earth`,`past the Moon`,`past Mars`,`past Jupiter`,`past Saturn`,`past Pluto`,`past the nearest star`,`at the edge of the galaxy`,`in the next galaxy`,`in the great dark`,`at the edge of the universe`],x_=e=>b_[y_(e)],S_={perDistance:.1,newBest:10,fixedTwo:10,maxPaidPerDay:2,price:{common:120,rare:250,epic:600,cosmic:1500},crate:200,repeat:80,odds:{common:.6,rare:.28,epic:.1,cosmic:.02}},C_={race:100,lesson:50,fixed:15,returned:10,perSeason:250,seasonLevels:40,perPilot:300},w_=[1,3,7,14],T_=()=>({v:1,ask:null,coins:0,xp:0,season:0,owned:[`ship:swift`,`skin:ember`,`trail:dust`,`beam:classic`,`launch:straight`,`victory:roll`,`banner:plain`],eq:{ship:`swift`,skin:`ember`,trail:`dust`,beam:`classic`,launch:`straight`,victory:`roll`,banner:`plain`},name:``,neighbors:0,races:0,set:{music:.5,fx:.7,mute:!1,clock:`normal`,ready:!1,motion:`auto`,fewer:!1,contrast:!1,read:!1,spelling:!1,learner:`middle`,diff:`medium`,lang:`en`,live:!1,still:!1,power:`auto`,quick:!0},best:{},past:[],resume:null,lessons:[],ideas:{},pace:{},retired:[],helped:{},review:[],paid:{},paidDay:``,gifts:0,giftDay:``,missions:{day:``,list:[],got:{},swapped:!1,done:[]},decks:{},ai:null,launches:0,seen:[],claimed:0}),E_=`warpstudy.v1`,e1=e=>!!e&&typeof e==`object`&&!Array.isArray(e);function t1(e,t,n=0){if(t===void 0||n>8)return e;if(e===null)return t??null;if(Array.isArray(e))return Array.isArray(t)?t.slice(0,5e3):e;if(e1(e)){if(!e1(t))return e;let r=Object.keys(e);return r.length?Object.fromEntries(r.map(r=>[r,t1(e[r],t[r],n+1)])):Object.fromEntries(Object.entries(t).filter(([e])=>e!==`__proto__`).slice(0,5e3))}return typeof e==`number`?typeof t==`number`&&Number.isFinite(t)?t:e:typeof t==typeof e?t:e}var n1={clock:[`normal`,`1.5`,`2`,`off`],motion:[`auto`,`less`,`full`],learner:[`early`,`elementary`,`middle`,`high`,`college`],diff:[`easy`,`medium`,`hard`],lang:[`en`,`es`],power:[`auto`,`low`,`high`]};function r1(e){let t=T_(),n=t1(t,e),r=n.set;for(let[e,n]of Object.entries(n1))n.includes(String(r[e]))||(r[e]=t.set[e]);for(let e of[`music`,`fx`])n.set[e]=Math.min(1,Math.max(0,n.set[e]));for(let e of[`coins`,`xp`,`season`,`neighbors`,`races`,`gifts`,`launches`,`claimed`])n[e]=Math.max(0,Math.floor(n[e]));return n.owned=[...new Set([...t.owned,...n.owned.filter(e=>typeof e==`string`)])],n.name=String(n.name).slice(0,16),n.review=n.review.filter(e=>e1(e)&&typeof e.topic==`string`&&typeof e.q==`string`&&Number.isFinite(e.due)&&Number.isFinite(e.step)),n.past=n.past.filter(e=>e1(e)&&Array.isArray(e.runs)).slice(0,20),n.missions.list=n.missions.list.filter(e=>typeof e==`string`),n.ask!==!0&&n.ask!==!1&&(n.ask=null),!n.resume||e1(n.resume)&&Array.isArray(n.resume.order)&&Array.isArray(n.resume.events)||(n.resume=null),n}var G=T_(),i1=0;function a1(){clearTimeout(i1),i1=0;try{G.ask===!0?localStorage.setItem(E_,JSON.stringify(G)):G.ask===!1&&localStorage.setItem(E_,JSON.stringify({ask:!1}))}catch{}}function o1(){i1||=setTimeout(a1,150)}var s1=()=>JSON.stringify({app:E_,save:G}),c1=(e=new Date)=>`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,`0`)}-${String(e.getDate()).padStart(2,`0`)}`;typeof addEventListener==`function`&&addEventListener(`pagehide`,a1);var l1=e=>440*2**((e-69)/12),u1=null;function d1(e,t,n,r){let i=e.createOscillator(),a=e.createGain(),o=n+(r.at??0),s=r.len??.2,c=r.attack??.005;i.type=r.type??`triangle`,i.frequency.setValueAtTime(r.f??440,o),r.to&&i.frequency.exponentialRampToValueAtTime(Math.max(20,r.to),o+s),a.gain.setValueAtTime(1e-4,o),a.gain.linearRampToValueAtTime(r.gain??.2,o+c),a.gain.exponentialRampToValueAtTime(1e-4,o+s);let l=i;if(r.cut){let t=e.createBiquadFilter();t.type=`lowpass`,t.frequency.setValueAtTime(r.cut,o),r.cutTo&&t.frequency.exponentialRampToValueAtTime(r.cutTo,o+s),t.Q.value=r.q??1,l.connect(t),l=t}l.connect(a),a.connect(t),i.start(o),i.stop(o+s+.02)}function f1(e,t,n,r){let i=e.createBufferSource(),a=e.createGain(),o=e.createBiquadFilter(),s=n+(r.at??0),c=r.len??.2;i.buffer=function(e){if(u1&&u1.sampleRate===e.sampleRate)return u1;let t=e.createBuffer(1,e.sampleRate,e.sampleRate),n=t.getChannelData(0),r=1234567;for(let e=0;e<n.length;e++)r=r*16807%0x7fffffff,n[e]=r/0x7fffffff*2-1;return u1=t}(e),i.loop=!0,o.type=`bandpass`,o.frequency.setValueAtTime(r.band??1e3,s),r.bandTo&&o.frequency.exponentialRampToValueAtTime(r.bandTo,s+c),o.Q.value=r.q??1,a.gain.setValueAtTime(1e-4,s),a.gain.linearRampToValueAtTime(r.gain??.2,s+(r.attack??.01)),a.gain.exponentialRampToValueAtTime(1e-4,s+c),i.connect(o),o.connect(a),a.connect(t),i.start(s,s*7.3%.9),i.stop(s+c+.02)}var p1=(e,t,n,r,i,a={})=>r.forEach((r,o)=>d1(e,t,n,{f:l1(r),at:o*i,len:.28,gain:.16,...a})),m1={tap:(e,t,n)=>{d1(e,t,n,{f:520,to:760,len:.07,gain:.1})},key:(e,t,n)=>{f1(e,t,n,{band:2600,len:.03,gain:.12}),d1(e,t,n,{f:190,len:.03,gain:.05,type:`square`})},right:(e,t,n)=>{p1(e,t,n,[72,76,79,84],.06,{type:`square`,gain:.07,cut:3e3})},soft:(e,t,n)=>{d1(e,t,n,{f:392,to:440,len:.18,gain:.12}),d1(e,t,n,{f:523,at:.12,len:.25,gain:.1})},clue:(e,t,n)=>{p1(e,t,n,[79,86,83],.07,{type:`sine`,gain:.12})},surge:(e,t,n,r=1)=>{f1(e,t,n,{band:220,bandTo:1400+1800*r,len:.55+.6*r,gain:.2+.2*r,attack:.12}),d1(e,t,n,{f:70,to:150+160*r,len:.5+.5*r,gain:.22,type:`sawtooth`,cut:500,cutTo:1800})},roll:(e,t,n)=>{f1(e,t,n,{band:700,bandTo:2600,len:.5,gain:.18,attack:.2}),p1(e,t,n,[76,83,88],.08,{gain:.1})},fold:(e,t,n)=>{f1(e,t,n,{band:3200,bandTo:1500,len:.16,gain:.22,q:.7})},whoosh:(e,t,n)=>{f1(e,t,n,{band:300,bandTo:2200,len:.9,gain:.22,attack:.35})},paint:(e,t,n)=>{p1(e,t,n,[60,64,67,72,76,79,84,88],.07,{type:`sine`,gain:.1,len:.5})},ignite:(e,t,n)=>{f1(e,t,n,{band:120,bandTo:900,len:1.1,gain:.5,attack:.03}),d1(e,t,n,{f:45,to:110,len:1,gain:.35,type:`sawtooth`,cut:260,cutTo:1200})},zone:(e,t,n)=>{for(let[r,i]of[60,67,72,76].entries())d1(e,t,n,{f:l1(i),at:r*.05,len:1.6,gain:.09,attack:.08,type:`sawtooth`,cut:900,cutTo:2400})},coin:(e,t,n)=>{d1(e,t,n,{f:988,len:.06,gain:.08,type:`square`}),d1(e,t,n,{f:1319,at:.05,len:.2,gain:.08,type:`square`})},shake:(e,t,n)=>{f1(e,t,n,{band:500,len:.09,gain:.3}),d1(e,t,n,{f:110,to:80,len:.09,gain:.2})},open:(e,t,n,r=0)=>{f1(e,t,n,{band:900,bandTo:5e3,len:.5,gain:.3}),p1(e,t,n,[60,64,67,72,76,79,84,88,91].slice(0,5+r*4),.05,{type:`square`,gain:.07,cut:4e3,len:.6})},level:(e,t,n)=>{p1(e,t,n,[67,72,76,79,84,88],.08,{type:`square`,gain:.07,cut:3500,len:.5})},poke:(e,t,n,r=0)=>{d1(e,t,n,{f:300+r*60,to:700-r*40,len:.12,gain:.13,type:`square`,cut:2e3}),d1(e,t,n,{f:500+r*50,to:900,at:.1,len:.12,gain:.1})},cheer:(e,t,n)=>{f1(e,t,n,{band:1300,len:.7,gain:.12,attack:.15,q:.6}),p1(e,t,n,[72,79],.09,{gain:.08})},gust:(e,t,n)=>{f1(e,t,n,{band:500,bandTo:1800,len:.45,gain:.16,attack:.15})},notice:(e,t,n)=>{d1(e,t,n,{f:660,len:.18,gain:.08,type:`sine`}),d1(e,t,n,{f:660,at:.22,len:.18,gain:.08,type:`sine`})},beam:(e,t,n,r=.5)=>{d1(e,t,n,{f:90,to:360,len:.6+r,gain:.25,type:`sawtooth`,cut:400,cutTo:4e3}),f1(e,t,n,{band:800,bandTo:4e3,len:.6+r,gain:.25}),p1(e,t,n,[60,67,72,79],.05,{len:.9+r,gain:.1,type:`sawtooth`,cut:2500})},gather:(e,t,n)=>{d1(e,t,n,{f:40,to:640,len:2.2,gain:.16,attack:1.8,type:`sine`}),f1(e,t,n,{band:200,bandTo:6e3,len:2.2,gain:.1,attack:2})},edge:(e,t,n)=>{for(let[r,i]of[36,43,48,55,60,64,67,71,74,79,84].entries())d1(e,t,n,{f:l1(i),len:5.5,gain:.085,attack:.03+r*.01,type:r<4?`sawtooth`:`triangle`,cut:700+r*350,cutTo:300}),d1(e,t,n,{f:l1(i)*1.004,len:5,gain:.05,attack:.05,type:`sawtooth`,cut:1600,cutTo:200});f1(e,t,n,{band:300,bandTo:5e3,len:1.6,gain:.35})},huss:(e,t,n,r=0)=>{f1(e,t,n,{band:900+r*120,bandTo:1700,len:.13,gain:.32,q:1.3,attack:.03}),f1(e,t,n,{band:5200,len:.13,at:.09,gain:.16,q:.8,attack:.02}),d1(e,t,n,{f:170,to:120,len:.1,gain:.06,type:`sawtooth`,cut:700})},knock:(e,t,n)=>{for(let r of[0,.17,.42])d1(e,t,n,{f:170,to:90,at:r,len:.1,gain:.5}),f1(e,t,n,{band:400,at:r,len:.05,gain:.3})},scratch:(e,t,n)=>{f1(e,t,n,{band:2400,bandTo:300,len:.35,gain:.5,q:2})}},h1=60/104,g1=h1*4,_1=[[57,60,64,67],[53,57,60,64],[48,55,60,64],[55,59,62,67]],v1=[[57,60,64,69],[55,58,62,65],[53,57,60,65],[52,56,59,64]];function y1(e,t,n,r,i){let a=(i>=5&&i!==6?v1:_1)[r%4],o=i>=8?12:0;if(i===9)d1(e,t,n,{f:l1(33),len:g1,gain:.1,attack:1,type:`sine`}),r%2==0&&d1(e,t,n,{f:l1(a[2]+24),len:2,gain:.03,attack:.6,type:`sine`});else{for(let r of a)d1(e,t,n,{f:l1(r),len:g1*1.05,gain:.03,attack:.5,type:`sawtooth`,cut:500+i*110});for(let[r,o]of[0,1.5,2,3.5].entries())(i>=1||r%2==0)&&d1(e,t,n,{f:l1(a[0]-24+(r===3?7:0)),at:o*h1,len:.3,gain:.16,type:`triangle`});if(i>=1)for(let r=0;r<8;r++)d1(e,t,n,{f:l1(a[r*(i%3==1?1:3)%4]+12+o+(r===5?12:0)),at:r*h1/2,len:.16,gain:.04,type:`square`,cut:1800});if(i>=2)for(let r of[0,1,2,3])d1(e,t,n,{f:130,to:45,at:r*h1,len:.14,gain:r%2&&i<4?0:.26});if(i>=3)for(let r of[1,3])f1(e,t,n,{band:1900,at:r*h1,len:.12,gain:.12});if(i>=4)for(let r=0;r<8;r++)f1(e,t,n,{band:8e3,at:r*h1/2+.01,len:.04,gain:r%2?.07:.03});if(i>=5)for(let[r,i]of[0,1,2.5].entries())d1(e,t,n,{f:l1(a[3-r]+24),at:i*h1,len:.9,gain:.035,type:`sine`});if(i>=7)for(let[i,o]of[0,.75,1.5,2.25,3].entries())d1(e,t,n,{f:l1(a[(i+r)%4]+24),at:o*h1,len:.4,gain:.035,type:`sawtooth`,cut:2600})}}function b1(e,t,n,r,i=.25){let a=260+i*2600,o=_1[r%4];for(let r of[0,1,2,3])d1(e,t,n,{f:120,to:48,at:r*h1,len:.16,gain:.12+i*.16});for(let r of[.5,1.5,2.5,3.5])d1(e,t,n,{f:l1(o[0]-12),at:r*h1,len:.18,gain:.08+i*.07,type:`sawtooth`,cut:a});for(let r of o.slice(1))for(let o of[0,1.5,3])d1(e,t,n,{f:l1(r),at:o*h1,len:.22,gain:.02+i*.03,type:`square`,cut:a});if(i>.5){for(let r=0;r<8;r++)f1(e,t,n,{band:7e3,at:r*h1/2,len:.04,gain:.05});[0,3,2,3,1,2,0,2].forEach((r,i)=>d1(e,t,n,{f:l1(o[r]+12),at:i*h1/2,len:.2,gain:.045,type:`square`,cut:2400}))}}var x1=null,S1,C1,w1=null,T1=0,E1=0,e0=`off`,t0=0,n0={on:!1,at:()=>0,list:[]},r0=(e,t)=>{n0.on&&n0.list.push({t:n0.at(),k:e,p:t})};function i0(){if(!n0.on)try{if(!x1){x1=new AudioContext;let e=x1.createDynamicsCompressor();e.connect(x1.destination),S1=x1.createGain(),C1=x1.createGain(),S1.connect(e),C1.connect(e),a0(),setInterval(o0,120)}x1.state===`suspended`&&x1.resume()}catch{x1=null}}function a0(){if(!x1)return;let e=+!G.set.mute;S1.gain.value=G.set.fx*e,C1.gain.value=G.set.music*e*.8}function o0(){if(!x1||e0===`off`||G.set.mute||document.hidden)x1&&(T1=Math.max(T1,x1.currentTime+.1));else for(;T1<x1.currentTime+.4;){let e=Math.max(T1,x1.currentTime+.05);e0===`town`?b1(x1,C1,e,E1++,.12):y1(x1,C1,e,E1++,t0),T1=e+g1}}function s0(e,t=0){e!==e0&&(E1=0),(e!==e0||t!==t0)&&r0(`music`,e===`off`?-1:e===`town`?-2:t),e0=e,t0=t}function c0(e,t){if(r0(e,t),x1&&!G.set.mute)try{m1[e](x1,S1,x1.currentTime+.005,t)}catch{}}function l0(e){if(x1){if(e<0||G.set.mute)w1&&w1.g.gain.setTargetAtTime(0,x1.currentTime,.2);else{if(!w1){let e=x1.createOscillator(),t=x1.createBiquadFilter(),n=x1.createGain();e.type=`sawtooth`,t.type=`lowpass`,n.gain.value=0,e.connect(t),t.connect(n),n.connect(S1),e.start(),w1={a:e,f:t,g:n}}w1.a.frequency.setTargetAtTime(42+e*46,x1.currentTime,.3),w1.f.frequency.setTargetAtTime(130+e*420,x1.currentTime,.3),w1.g.gain.setTargetAtTime(.045+e*.03,x1.currentTime,.3)}}}var u0=new Set,d0=0,f0=0,p0=[],m0=()=>d0,h0=e=>(u0.add(e),()=>{u0.delete(e)}),g0=(e,t)=>{let n={at:d0+e,fn:t};return p0.push(n),()=>{p0=p0.filter(e=>e!==n)}},_0=60;function v0(e){let t=Math.min(.1,(e-f0)/1e3||.016);f0=e,_0+=(1/Math.max(.004,t)-_0)*.03,function(e){d0+=e;let t=p0.filter(e=>e.at<=d0);p0=p0.filter(e=>e.at>d0);for(let e of t)e.fn();for(let t of[...u0])t(d0,e)}(t),requestAnimationFrame(v0)}var y0={k:0,n:1,D:2,d:3,i:4,v:5,l:6,L:7,N:8,T:9,a:10,m:11,q:12,I:13,e:14,s:15,S:16,w:17,h:18,x:19,r:20,o:21,g:22,y:23,c:24,t:25,u:26,p:27,f:28,z:29,E:30,b:31},b0=[{name:`Ninja`,act:`hide`,say:`You saw nothing.`,rows:[`...kkkkkk...`,`..kddddddk..`,`..kddddddkrr`,`..kcwkcwkkr.`,`..kddddddk..`,`...kddddk...`,`..kddeeddk..`,`.kdkdrrdkdk.`,`.kdkddddkdk.`,`..k.kddk.k..`,`...kd..dk...`,`...kk..kk...`]},{name:`Wizard`,act:`puff`,say:`Poof! Still here.`,rows:[`.....kk.....`,`....kvgk....`,`...kvvvvk...`,`..kvvgvvvk..`,`.kkkkkkkkkk.`,`..kckcckck..`,`..kwwwwwwk..`,`..kvwwwwvkg.`,`.kvvvwwvvkt.`,`.kvvvvvvvkt.`,`.kvvgvvgvkt.`,`..kkkkkkkk..`]},{name:`Robot`,act:`zap`,say:`Beep. That tickles.`,rows:[`.....r......`,`.....k......`,`..kkkkkkkk..`,`..kssssssk..`,`..kskqqksk..`,`..kssssssk..`,`..kskkkksk..`,`...keeeek...`,`.kskseeskskk`,`.ksksgrsksk.`,`..k.kssk.k..`,`...kkkkkk...`]},{name:`Dragon`,act:`grow`,say:`Rawr. Politely.`,rows:[`..k....k....`,`..kgkkgk....`,`..kaaaak....`,`.kawkawkk...`,`.kaaaaaaak..`,`..kaakkkk.k.`,`..kaaaak.kak`,`.kpkammak.ak`,`.kpkammakaak`,`..k.kmmaaak.`,`...kakkak...`,`...kk..kk...`]},{name:`Fox`,act:`flip`,say:`Wheee!`,rows:[`..k......k..`,`.kok....kok.`,`.koookkoook.`,`.koooooooook`,`.kwkoooowkk.`,`..kwwookwwk.`,`...kwkkwwk..`,`...koooook..`,`..kowwwookw.`,`..kowwwookoo`,`..koookook..`,`...kk.kkk...`]},{name:`Penguin`,act:`slide`,say:`Slip and slide.`,rows:[`....kkkk....`,`...knnnnk...`,`..knnnnnnk..`,`..kwknnkwk..`,`..kwwggwwk..`,`..knwwwwnk..`,`.knnwwwwnnk.`,`.knkwwwwknk.`,`.knkwwwwknk.`,`..kkwwwwkk..`,`...kkkkkk...`,`...gg..gg...`]},{name:`Groundhog`,act:`dig`,say:`Back in a second!`,rows:[`............`,`...kk..kk...`,`..kttkkttk..`,`..ktttttttk.`,`..kkttkktk..`,`..kttkkttk..`,`..ktwwwttk..`,`.kzttttttzk.`,`.kzkcccckzk.`,`..kzcccczk..`,`..kzzzzzzk..`,`..kkk..kkk..`]},{name:`Cat`,act:`spin`,say:`Fine. One pet.`,rows:[`............`,`..k.....k...`,`.ksk...ksk..`,`.kssskkssk..`,`.ksssssssk..`,`.kskgsgksk..`,`.ksssfsssk..`,`..kssssskk..`,`..kwwssk.kk.`,`..kwwssskksk`,`..kssssssssk`,`..kk.kk.kkk.`]},{name:`Astronaut`,act:`float`,say:`Houston, a finger.`,rows:[`...kkkkkk...`,`..kwwwwwwk..`,`.kwNNNNNNwk.`,`.kwNIqNNNwk.`,`.kwNNNNNNwk.`,`..kwwwwwwk..`,`.kwkwrwwkwk.`,`.kwkwwqwkwk.`,`..kkwwwwkk..`,`...kwwwwk...`,`...kwkkwk...`,`...kk..kk...`]},{name:`Baker`,act:`hop`,say:`Careful, warm buns!`,rows:[`..kkkkkkkk..`,`..kwwwwwwk..`,`..kkwwwwkk..`,`...kttttk...`,`...ktkkttk..`,`...kttttk...`,`..kzkzzkzk..`,`.kxxwwwwxxk.`,`.ktkwwwwktk.`,`..k.kwwwk...`,`...kNkkNk...`,`...kk..kk...`]},{name:`Grandma`,act:`dance`,say:`I still got it.`,rows:[`....kkk.....`,`...kssskk...`,`..ksssssssk.`,`..kstttttsk.`,`..kqkttkqk..`,`..kttttttk..`,`...kttxtk...`,`..kuuyyuuk..`,`.ktkuuuuktk.`,`..kuuuuuuk..`,`..kuuuuuuk..`,`...kkkkkk...`]},{name:`Alien`,act:`wave`,say:`Take me to your quiz.`,rows:[`...m....m...`,`...k....k...`,`..kmkkkkmk..`,`.kmmmmmmmmk.`,`.kmkkmmkkmk.`,`.kmkwmmkwmk.`,`..kmmmmmmk..`,`...kmmmmk...`,`..kmkmmkmk..`,`..kmkmmkmk..`,`...kmkkmk...`,`...kk..kk...`]}],x0=e=>[...e].reverse();function S0(e,t,n,r,i,a=99,o=1){let s=b0[t%b0.length],c=s.rows,l=0,u=0,d=!1,f=o,p=a/1.1,m=p<1,h=Math.sin(Math.min(1,p)*Math.PI);if(!m)u=Math.sin(i*3+t*1.7)>.6?-1:0,d=Math.sin(i*.5+t*2.3)>.4,(i+t*1.3)%3.7<.12&&(c=c.map((e,t)=>t===3||t===4?e.replace(/wk/g,`kk`):e));else if(s.act===`spin`)d=Math.floor(p*10)%2==1;else if(s.act===`hop`)u=-Math.abs(Math.sin(p*Math.PI*2))*10;else if(s.act===`zap`){l=Math.floor(p*16)%2?1:-1;for(let t=0;t<5;t++)e.px(n+6*o+Math.cos(t*1.3+p*9)*11,r-6*o+Math.sin(t*1.3+p*9)*10,t%2?12:23)}else if(s.act===`puff`){if(p<.55){for(let t=0;t<7;t++)e.disc(n+6*o+Math.cos(t*.9)*p*14,r-6*o+Math.sin(t*.9)*p*12,3*(1-p),t%2?6:7);return}}else if(s.act===`hide`){if(p>.15&&p<.7){e.rect(n+2*o,r-2*o,8*o,2*o,3);return}u=p<.15?5:0}else if(s.act===`slide`)l=Math.sin(p*Math.PI*2)*12;else if(s.act===`dig`){c=c.slice(0,Math.max(0,Math.round(12*(1-h)))),u=12*o-c.length*o;for(let t=0;t<6;t++)e.px(n+6*o+(t-3)*3,r-h*9*(1+t%3*.3),25)}else if(s.act===`flip`)u=-h*16,p>.3&&p<.7&&(c=x0(c));else if(s.act===`grow`){f=o+ +(p>.15&&p<.8),l=-(f-o)*5;for(let t=0;t<6&&p>.3&&p<.8;t++)e.px(n-6-t*2,r-14*o+(t*7+Math.floor(p*30))%5,t%2?22:20)}else s.act===`dance`?(d=Math.floor(p*8)%2==1,u=Math.floor(p*8)%2?-2:0):s.act===`float`?u=-h*22:s.act===`wave`&&(l=Math.sin(p*20)*3);e.sprite(n+l,r-12*f+u,c,y0,d,f)}function C0(e,t,n,r,i,a=1){let o=[27,12,22,11,20,6,28,21][i%8],s=Math.floor(r*3.5+i*.37)%2?-a:0;e.rect(t+a,n-6*a+s,2*a,2*a,[25,24,29][i%3]),e.rect(t+a,n-4*a+s,2*a,2*a,o),e.rect(t+a,n-2*a+s,a,2*a-s,3),e.rect(t+2*a,n-2*a+s,a,2*a-s,3);let c=(Math.floor(r*3.5+i)+i)%3;e.rect(t,n-(c?6:4)*a+s,a,a,o),e.rect(t+3*a,n-(c===1?4:6)*a+s,a,a,o)}var w0=class{W;H;r;base;spots=[];pad;party;wins=[];roofY;constructor(e,t,n){this.W=e,this.H=t,this.r=n;let r=this.base=new sg(e,t),i=u_(77),a=n.w>n.h*1.1,o=e=>n.x+n.w*e,s=e=>n.y+n.h*e,c=(e,t,n,a,o,s=W.gold)=>{for(let c=t+4;c<t+a-3;c+=6)for(let t=e+3;t<e+n-3;t+=5)if(i()<o){let e=i()<.12?W.cyan:i()<.2?W.orange:s;r.rect(t,c,2,3,e),i()<.12&&this.wins.push({x:t,y:c,c:e,p:i()*20})}else r.rect(t,c,2,3,W.deep)};for(let a=-6;a<e;){let e=12+i()*20,o=n.h*(.1+i()*.2),c=s(.7)-o;r.rect(a,c,e,t-c,W.indigo),i()<.4&&r.rect(a+e/2,c-6,1,6,W.indigo);for(let t=c+3;t<s(.7);t+=5)for(let n=a+2;n<a+e-2;n+=4)i()<.22&&r.px(n,t,W.butter);a+=e+(i()<.3?3:0)}let l=a?.05:-.02,u=a?.27:.3;for(let a=-4-i()*9,o=0;a<e;o++){let e=26+i()*22,d=(a+e/2-n.x)/n.w,f=n.h*(.12+i()*.24),p=s(.8)-f;d>l&&d<u?a+=e*.6:(r.rect(a,p,e,t-p,W.dusk),r.rect(a+e-2,p,2,t-p,W.deep),r.rect(a,p,e,2,W.violet),r.rect(a,p,1,t-p,W.violet),c(Math.round(a),Math.round(p),Math.round(e),Math.round(t-p),.4),o%3==1?(r.rect(a+6,p-9,10,9,W.deep),r.rect(a+5,p-11,12,2,W.indigo),r.rect(a+7,p,1,3,W.deep),r.rect(a+14,p,1,3,W.deep)):o%3==2&&(r.rect(a+e-9,p-12,1,12,W.violet),r.rect(a+e-11,p-10,5,1,W.violet)),this.spots.push({x:Math.round(a+e/2-6),y:Math.round(p)}),a+=e+1)}this.party={x:o(l-.03),y:s(.74),w:n.w*(u-l+.06),h:n.h*.28};let d=this.party;r.rect(d.x,d.y,d.w,t-d.y,W.night),r.poly([[d.x,t],[d.x+d.w*.3,d.y],[d.x+d.w*.7,d.y],[d.x+d.w,t]],W.plum),r.poly([[d.x+d.w*.12,t],[d.x+d.w*.38,d.y],[d.x+d.w*.62,d.y],[d.x+d.w*.88,t]],W.mauve);for(let[e,i]of[[0,.28],[.72,1]]){let a=d.x+d.w*e,o=d.w*(i-e),s=d.y-n.h*.12;r.rect(a,s,o,t-s,W.deep),r.rect(a,s,o,2,W.pink),r.rect(e?a:a+o-1,s,1,t-s,W.pink),c(Math.round(a),Math.round(s),Math.round(o),Math.round(t-s),.5)}let f=o(a?.3:.27),p=this.roofY=Math.round(s(a?.7:.74)),m=n.h*.13,h=o(1)+2;r.poly([[f+14,p],[h,p],[h,p+m],[f,p+m]],W.slate);for(let e=0;e<9;e++)r.line(f+14+e*(h-f)/8,p,f+e*(h-f)/8,p+m,W.dusk);for(let e of[.3,.65])r.line(f+14*(1-e),p+m*e,h,p+m*e,W.dusk);r.rect(f+14,p-5,h-f,5,W.indigo),r.rect(f+14,p-6,h-f,1,W.lilac),r.rect(f-2,p+m,h-f+4,7,W.indigo),r.rect(f-2,p+m,h-f+4,1,W.lilac),r.rect(f,p+m+7,h-f,t,W.deep),r.rect(f,p+m+7,h-f,2,W.night),c(Math.round(f+2),Math.round(p+m+12),Math.round(h-f-4),Math.round(t-p),.45);let g=o(a?.93:.9);for(let e of[0,13])r.rect(g-7+e,p-12,2,14,W.night);r.rect(g-10,p-34,20,23,W.mauve);for(let e=0;e<4;e++)r.rect(g-10+e*5,p-34,1,23,W.plum);r.poly([[g-12,p-34],[g,p-43],[g+12,p-34]],W.crimson),r.rect(g-10,p-26,20,1,W.plum);let _=f+22;r.rect(_,p-11,14,11,W.steel),r.rect(_,p-11,14,2,W.silver);for(let e=0;e<4;e++)r.rect(_+2,p-7+e*2,10,1,W.dusk);this.pad={x:Math.round((f+h)/2+2),y:Math.round(p-n.h*(a?.085:.07)),size:Math.min((h-f)*.62,n.h*.62)};let v=this.pad.size*.62;for(let e=0;e<26;e++){let t=e/26*Math.PI*2;e%2&&r.rect(this.pad.x+Math.cos(t)*v,p+m*.55+Math.sin(t)*m*.4,3,1,W.gold)}this.spots=[{x:f+38,y:p+m*.75},{x:h-40,y:p+m*.95},...this.spots.filter(e=>e.x>n.x&&e.x<n.x+n.w-12&&!(e.x>f-8&&e.y>p-20)),{x:f+12,y:p+m},{x:h-60,y:p+2},{x:_+1,y:p-11},{x:h-22,y:p+m},{x:f+56,y:p+m},{x:h-80,y:p+m},{x:f+74,y:p+2},{x:f+3,y:p+m}].slice(0,12).map(e=>({x:Math.round(e.x),y:Math.round(e.y)}))}draw(e,t,n=0,r=0,i=[],a=!1){if((n=Math.round(n))>=this.H)return;let o=a?1:Math.floor(t*12)/12;if(n<=0)for(let t=0;t<e.d.length;t++){let n=this.base.d[t];n!==255&&(e.d[t]=n)}else for(let t=this.H-1;t>=n;t--)for(let r=0,i=(t-n)*this.W,a=t*this.W;r<this.W;r++){let t=this.base.d[i+r];t!==255&&(e.d[a+r]=t)}for(let t of this.wins)Math.sin(o*.4+t.p)>.7&&e.rect(t.x,t.y+n,2,3,W.deep);let s=this.party,c=s.x+s.w/2,l=s.y+n,u=Math.floor(o*1.7)%4;for(let t=0;t<3;t++){let n=Math.sin(o*.8+t*2.1)*s.w*.24,r=[W.pink,W.cyan,W.gold][(t+u)%3];e.dither(c+n*.6-7,l+9+t*14,14,4,r,.35)}e.rect(c-11,l-3,22,7,W.ink),e.rect(c-11,l+1,22,1,W.cyan);for(let t of[-15,12])e.rect(c+t,l-7,4,11,W.ink),e.rect(c+t+1,l-5+u%2,2,2,W.silver),e.rect(c+t+1,l,2,2,W.silver);C0(e,c-2,l-2,o*1.2,3);let d=Math.min(9,Math.max(3,Math.floor((this.H-s.y)/9)));for(let t=0;t<d;t++){let r=s.y+13+t*8,i=s.w*.17+Math.min(t,6)*.6,a=4+t%2;for(let s=0;s<a;s++)C0(e,c-i+s*i*2/(a-1)+(t*5+s*3)%4-3,r+n,o,s*3+t*5)}for(let t=0;t<3;t++){let r=s.y-T0(this.r.h,.09)+t*11+n,i=s.x+s.w*.26,c=s.x+s.w*.73;for(let n=0;n<=12;n++){let s=n/12,l=i+(c-i)*s,u=r+Math.sin(s*Math.PI)*5;e.px(l,u,W.mist),n%2&&e.rect(l,u+1,1,2,[W.gold,W.pink,W.cyan,W.mint][(n+t+(a?0:Math.floor(o*1.4)))%4])}}for(let a=0;a<Math.min(12,r);a++){let r=this.spots[a];r&&S0(e,a,r.x,r.y+n,o,t-(i[a]??-99))}}},T0=(e,t)=>Math.round(e*t),E0=1.05,ev=1.35,tv=1,nv=Math.tan(24.3*Math.PI/180),rv=.2;function iv(e,t,n,r){let i=[],a=[];return e.forEach((o,s)=>{let c=e[(s+1)%e.length],l=t*o.x+n*o.y-r,u=t*c.x+n*c.y-r;if(l<=1e-9&&i.push(o),l>=-1e-9&&a.push(o),l<-1e-9&&u>1e-9||l>1e-9&&u<-1e-9){let e=l/(l-u),t={u:o.u+(c.u-o.u)*e,v:o.v+(c.v-o.v)*e,x:o.x+(c.x-o.x)*e,y:o.y+(c.y-o.y)*e};i.push(t),a.push(t)}}),[i,a]}var av=e=>Math.abs(e.reduce((t,n,r)=>{let i=e[(r+1)%e.length];return t+n.x*i.y-i.x*n.y},0)),ov=(e,t,n)=>{let r=t*n,i=Math.hypot(r,-1),a=r/i,o=-1/i,s=e.x,c=e.y-ev,l=s*a+c*o;return{...e,x:2*l*a-s,y:2*l*o-c+ev}},sv=function(){let e=[{pts:[[-1.05,-1.35],[E0,-1.35],[E0,ev],[-1.05,ev]].map(([e,t])=>({u:e,v:t,x:e,y:t})),a:0,b:0,k:0}];for(let[t,n]of[[`a`,tv],[`b`,nv]])for(let r of[1,-1]){let i=Math.hypot(1,n),a=r/i,o=n/i,s=n*ev/i,c=[];for(let i of e){if(i[t]){c.push(i);continue}let[e,l]=iv(i.pts,a,o,s);av(e)>1e-6&&c.push({...i,pts:e}),av(l)>1e-6&&c.push({...i,pts:l.map(e=>ov(e,r,n)),[t]:r})}e=c}for(let[t,n]of[[0,0],[rv,1],[-.2,-1]]){let n=[];for(let r of e){let[e,i]=iv(r.pts,1,0,t);av(e)>1e-6&&n.push({...r,pts:e}),av(i)>1e-6&&n.push({...r,pts:i})}e=n}return e}(),cv=new B,lv=new B,uv=new B(0,ev,0),dv=(e,t,n,r)=>{lv.set(t*n,-1,0).normalize(),e.sub(uv).applyAxisAngle(lv,r*t).add(uv)},fv=class{mesh;group=new ci;mat;geo=new ho;tex;canvas=document.createElement(`canvas`);constructor(){let e=sv.reduce((e,t)=>e+(t.pts.length-2)*3,0);this.canvas.width=126,this.canvas.height=162,this.geo.setAttribute(`position`,new eo(new Float32Array(e*3),3)),this.geo.setAttribute(`normal`,new eo(new Float32Array(e*3),3)),this.geo.setAttribute(`uv`,new eo(new Float32Array(e*2),2)),this.tex=new tc(this.canvas),this.tex.minFilter=this.tex.magFilter=i,this.tex.generateMipmaps=!1,this.tex.colorSpace=``,this.mat=new mc({glslVersion:vt,side:2,blending:0,uniforms:{tPage:{value:this.tex}},vertexShader:`out vec3 vN; out vec2 vU; void main(){ vU=uv; vN=mat3(modelMatrix)*normal; gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.0); }`,fragmentShader:`precision highp float; in vec3 vN; in vec2 vU; uniform sampler2D tPage; layout(location=0) out vec4 o0; layout(location=1) out vec4 o1;
        void main(){ vec3 n=normalize(vN); bool f=gl_FrontFacing; if(!f) n=-n; float d=dot(n,normalize(vec3(0.55,0.65,0.75))); vec3 c=f?texture(tPage,vU).rgb:vec3(0.84,0.77,1.0); if(d<0.04) c*=f?vec3(0.62,0.6,0.82):vec3(0.62,0.48,1.0); else if(d<0.22) c*=f?vec3(0.86,0.84,0.95):vec3(0.75,0.63,1.0);
        o0=vec4(c,1.0); float z=gl_FragCoord.z*255.0; o1=vec4(n.xy*0.5+0.5,floor(z)/255.0,fract(z)); }`}),this.mesh=new vs(this.geo,this.mat),this.mesh.frustumCulled=!1,this.group.add(this.mesh),this.group.matrixAutoUpdate=!1,this.write([]),this.fold(0,0,0)}write(e){let t=this.canvas.getContext(`2d`,{willReadFrequently:!0}),n=e=>`rgb(${ag[e].join(`,`)})`;t.fillStyle=n(24),t.fillRect(0,0,126,162),t.fillStyle=n(15);for(let e=30;e<160;e+=17)t.fillRect(0,e,126,1);t.fillStyle=n(21),t.fillRect(15,0,1,162);let r=[];for(let t of e){let e=``;for(let n of t.split(/\s+/))(e+` `+n).trim().length>15&&e&&(r.push(e),e=``),e=(e+` `+n).trim().slice(0,16);if(e&&r.push(e),r.length>7)break}t.fillStyle=`#000`,t.font=`bold 13px "Segoe UI", Verdana, Arial, sans-serif`,t.textBaseline=`alphabetic`;let i=document.createElement(`canvas`);i.width=126,i.height=162;let a=i.getContext(`2d`,{willReadFrequently:!0});a.font=t.font,a.fillStyle=`#fff`,r.slice(0,8).forEach((e,t)=>a.fillText(e,20,27+t*17,103));let o=a.getImageData(0,0,126,162).data,s=t.getImageData(0,0,126,162);for(let e=0;e<o.length;e+=4)o[e+3]>105&&s.data.set(ag[30],e);t.putImageData(s,0,0),this.tex.needsUpdate=!0}fold(e,t,n,r=1){let i=this.geo.getAttribute(`position`),a=this.geo.getAttribute(`normal`),o=this.geo.getAttribute(`uv`),s=0,c=n*1.42,l=n*.16;for(let u of sv){let d=u.pts.map(i=>{if(cv.set(i.u,i.v,0),u.a&&(dv(cv,u.a,tv,Math.PI*e),cv.z-=.012*e),u.b&&(dv(cv,u.b,nv,Math.PI*t),cv.z-=.03*t),n>0){let e=Math.sign(u.pts.reduce((e,t)=>e+t.x,0))||1,t=Math.max(0,cv.x*e),r=cv.z,i=Math.min(t,rv),a=Math.max(0,t-rv);cv.x=e*(Math.cos(c)*i+Math.cos(l)*a+.012*n)-e*Math.sin(c)*r*0,cv.z=r+Math.sin(c)*(i-rv)+Math.sin(l)*a}return new B(cv.y,cv.z,cv.x*r)}),f=new B,p=new B;for(let e=1;e+1<d.length;e++){f.copy(d[e]).sub(d[0]),p.copy(d[e+1]).sub(d[0]),f.cross(p).normalize();for(let t of[0,e,e+1])i.setXYZ(s,d[t].x,d[t].y,d[t].z),a.setXYZ(s,f.x,f.y,f.z),o.setXY(s,(u.pts[t].u+E0)/(2*E0),(u.pts[t].v+ev)/(2*ev)),s++}}i.needsUpdate=a.needsUpdate=o.needsUpdate=!0}place(e,t,n,r,i,a){let o=new ar().makeRotationZ(a).multiply(new ar().makeRotationY(-i)).multiply(new ar().makeRotationX(r));this.group.matrix.makeTranslation(Math.round(e),t,0).multiply(o).scale(new B(n,n,n)),this.group.matrixWorldNeedsUpdate=!0}},pv=e=>Math.min(1,Math.max(0,e)),mv=e=>(e=pv(e))*e*(3-2*e),hv=(e,t,n)=>pv((e-t)/(n-t)),gv=(e,t,n)=>e+(t-e)*n,_v=Math.PI,vv={straight:{name:`Straight up`,rarity:`common`,f:()=>({})}},yv=6.2,bv=class{px;eq;from;at;sound;page=new fv;ship;last=-1;constructor(e,t,n,r,i,a){this.px=e,this.eq=t,this.from=r,this.at=i,this.sound=a,this.page.write(n),this.ship=e.add(new t_(t.ship,t.skin,!1,!0)),e.extra.add(this.page.group)}draw(e,t){let{px:n,at:r,from:i}=this,a=(t,n)=>{this.last<t&&e>=t&&this.sound(n)};a(.1,`whoosh`),a(1.2,`fold`),a(1.85,`fold`),a(2.45,`fold`),a(3,`whoosh`),a(4,`paint`),a(5.15,`ignite`),this.last=e;let o=mv(hv(e,.15,.9)),s=mv(hv(e,1.15,1.8)),c=mv(hv(e,1.8,2.4)),l=mv(hv(e,2.4,2.95)),u=mv(hv(e,2.9,4.3)),d=hv(e,3.55,5.2),f=mv(hv(e,4.5,5.8)),p=(vv[this.eq.launch]?.f??vv.straight.f)(hv(e,2.95,5.1)),m=Math.sin(t*2.2)*1.5*o*(1-f),h=Math.sin(hv(e,2.7,3.3)*_v)*8,g=gv(i.x,r.x,o)+(p.x??0)*r.size,_=gv(i.y,r.y,o)+m+h-Math.sin(u*_v)*n.H*.07+(p.y??0)*r.size,v=gv(gv(1.15,1.67,o),0,f)+(p.pitch??0)+Math.sin(t*1.7)*.03*(1-f),y=gv(gv(.55,1.42,o)+l*-.25,.8,f)+(p.roll??0),b=gv(.12+l*.3,.5,f),x=gv(1,.07,mv(hv(d,.08,.42))),S=r.size/2*gv(.72,1,o),C=d<.42,w=hv(d,.02,.66);if(this.page.group.visible=C,C&&(this.page.fold(s,c,l,x),this.page.place(g,n.H-_,S*gv(1,.82,l),y,b,v)),this.ship.shown=d>.02,this.ship.pose={x:g,y:_,size:r.size,roll:y,yaw:b,pitch:v,z:C?-4:0},this.ship.u.uWide.value=w>=1?1:w,this.ship.u.uSweep.value=gv(1.5,-1.75,hv(d,.45,1)),this.ship.u.uGlow.value=.8*(1-hv(e,5.15,5.5))*(e>5.15),e>5.15){this.ship.update(t,n.H);let i=l_(this.eq.trail),a=mv(hv(e,5.15,5.6));for(let e of this.ship.jets)if(f>.8)i.draw(n.back,e.x,e.y,r.size*.7*a,t,5,i.c,1);else for(let t=0;t<22*a;t++)n.back.rect(e.x-t*Math.cos(v)-1,e.y+t*Math.sin(v),t<6?4:2,t<6?4:2,t<5?17:i.c[t<13?0:1])}if(e>3&&e<5)for(let e=0;e<14;e++){let r=(e*.618+t*1.9)%1,i=e*97%100/100*n.W;n.back.rect(i,r*n.H,1,6+e%4*5,e%3?5:7)}return mv(hv(e,2.95,5))*2.6}end(){this.px.extra.remove(this.page.group),this.px.remove(this.ship)}},xv=(e,t)=>Math.sin(t*(1+e.length%4*.35)+e.charCodeAt(0))*.07,Sv=[{id:`classic`,name:`Classic`,rarity:`common`,draw:(e,t,n,r,i,a,o)=>{e.rect(t,n-i,r,i*2+1,o[1]),e.rect(t,n-(i>>1),r,(i>>1)*2+1,o[0]),e.rect(t,n,r,1,W.white),e.disc(t+r,n,i+1+Math.floor(a*12)%2,W.white)}}],Cv=(e,t,n,r,i,a,o,s)=>{i>1&&(Sv.find(e=>e.id===t)??Sv[0]).draw(e,n,r,i,a,o,s)};function wv(e,t,n,r,i=0){let a=Math.floor(n*12)/12,o=(a*.11+.3)%1;if(o<.3){let n=o/.3,r=t.x+t.w*(1.1-n*1.3),i=t.y+t.h*(.1+n*.35);for(let t=0;t<26;t++)((t+Math.floor(a*12))%5||t<10)&&e.px(r+t*1.6,i-t*.45,t<5?W.white:t<14?W.ice:W.violet);e.rect(r-1,i-1,2,2,W.white)}if(r===`town`){for(let n=0;n<2;n++){let r=(a*.018+n*.5)%1,i=t.x+t.w*(r*1.2-.1),o=t.y+t.h*(.35+n*.3)+Math.sin(a+n)*2,s=n?W.pink:W.cyan;e.poly([[i+8,o],[i-5,o-3],[i-3,o],[i-5,o+3]],W.dusk),e.rect(i-2,o,6,1,W.silver),e.rect(i-9,o,4,1,s),e.px(i-11-Math.floor(a*8)%3,o,s)}return}let s=(a*.028+.62)%1;s<.45&&i>=1&&i<9&&function(e,t,n,r){let i=Math.sin(r*2)*4;e.poly([[t,n],[t+7,n-7],[t+24,n-9],[t+42,n-3],[t+52,n+i*.6],[t+40,n+4],[t+22,n+8],[t+6,n+6]],W.navy),e.poly([[t+2,n+2],[t+8,n+5],[t+24,n+7],[t+36,n+4],[t+20,n+3]],W.steel),e.poly([[t+49,n+i*.6],[t+62,n-6+i],[t+58,n+i],[t+62,n+5+i]],W.navy),e.poly([[t+18,n+4],[t+27,n+5],[t+22,n+13-i*.7]],W.dusk),e.rect(t+7,n-1,2,2,W.butter);for(let i=0;i<5;i++)e.px(t+16+i*5,n-5+i%2,(Math.floor(r*3)+i)%3?W.teal:W.cyan)}(e,t.x+t.w*(1.15-s/.45*1.4),t.y+t.h*.2+Math.sin(a*.8)*5,a);for(let n=0;n<4;n++){let r=(a*(.03+n*.011)+n*.29)%1,o=t.x+t.w*(1.08-r*1.2),s=t.y+t.h*(n*37%80/100+.1),c=2+n%3;i!==9&&(e.disc(o,s,c,W.dusk),e.disc(o-.6,s-.6,c-1,W.mauve),e.px(o-1,s-1,W.tan))}}var Tv=e=>(e=Math.min(1,Math.max(0,e)))*e*(3-2*e),Ev=class{px;mode=`town`;view={x:0,y:0,w:1,h:1};css={x:0,y:0,w:0,h:0};town;parked;folkPoke=[];shipPoke=-99;arrive=0;launch;launchT=0;launchRate=1;launchDone;stills=!1;lanes=[];me=``;focus=``;focusDist=0;onSpots;zone=0;zoneT=9;speed=0;stretch=0;bits=[];rnd=u_(5);onZone;edge=0;edgeOn=!1;beamT=-1;showShip;showEq;showFire=-9;spinA=0;marks=[];low=!1;onEnd;extraDraw;constructor(e,t=!1){this.px=new n_(e,t),this.setView({x:0,y:0,w:innerWidth,h:innerHeight}),addEventListener(`resize`,()=>{this.px.resize(),this.setView(this.css)}),h0((e,t)=>this.frame(e,t))}get calm(){return G.set.motion===`less`||G.set.motion===`auto`&&typeof matchMedia==`function`&&matchMedia(`(prefers-reduced-motion: reduce)`).matches}setView(e){this.css=e;let t=this.px.k;this.view={x:e.x/t,y:e.y/t,w:Math.max(40,e.w/t),h:Math.max(30,e.h/t)},this.town=new w0(this.px.W,this.px.H,this.view);let n=this.view,r=Math.min(this.px.W,this.px.H);this.px.bodyArea={x:(n.x+n.w*.86)/this.px.W,y:(n.y+n.h*.26)/this.px.H,r:Math.min(n.h*.52,n.w*.42)/r}}setMode(e){if(e!==this.mode||e===`town`){if(this.mode=e,this.px.dim=0,e!==`race`){for(let e of this.lanes)this.px.remove(e.view);this.lanes=[],l0(-1),this.edge=0,this.edgeOn=!1,this.px.rift=0,this.beamT=-1}e!==`town`&&this.parked&&(this.px.remove(this.parked),this.parked=void 0),e!==`launch`&&this.launch&&(this.launch.end(),this.launch=void 0),e!==`show`&&this.showShip&&(this.px.remove(this.showShip),this.showShip=void 0),e===`town`&&(this.park(),this.arrive=m0())}}park(){this.parked&&this.px.remove(this.parked),this.parked=this.mode===`town`?this.px.add(new t_(G.eq.ship,G.eq.skin)):void 0}poke(e,t){if(this.mode!==`town`)return null;let n=e/this.px.k,r=t/this.px.k;for(let e=0;e<Math.min(12,G.neighbors);e++){let t=this.town.spots[e];if(t&&n>t.x-3&&n<t.x+15&&r>t.y-16&&r<t.y+3)return this.pokeFolk(e),{folk:e}}let i=this.town.pad;return Math.abs(n-i.x)<i.size*.5&&Math.abs(r-i.y)<i.size*.3?(this.pokeShip(),{ship:!0}):null}pokeFolk(e){this.folkPoke[e]=m0(),c0(`poke`,e%6)}pokeShip(){this.shipPoke=m0(),c0(`roll`)}startLaunch(e,t,n){this.setMode(`launch`);let r=this.view,i=this.town.pad;this.launch=new bv(this.px,G.eq,e,{x:i.x,y:i.y+r.h*.06},{x:r.x+r.w*.5,y:r.y+r.h*.49,size:Math.min(r.w*.78,r.h*.6)},e=>c0(e)),this.stills=this.calm,this.launchT=this.stills?0:t?2.3:0,this.launchRate=t?(yv-2.3)/1.5:1,this.launchDone=n}skipLaunch(){if(this.mode===`launch`){let e=this.launchDone;this.launchDone=void 0,e?.()}}startRace(e,t,n=0){this.setMode(`race`),this.px.clearShips(),this.me=t,this.focus=t,this.focusDist=n,this.zone=y_(n),this.zoneT=9,this.px.zoneA=this.px.zoneB=this.zone,this.px.mix=0,this.px.bodyOff=[0,0],this.bits=[],this.lanes=e.map(e=>({...e,view:this.px.add(new t_(e.eq.ship,e.eq.skin,e.kind===`best`)),dd:e.dist,y:0,h:0,push:0,roll:0,wob:0,hidden:!1,beam:0})),this.onZone?.(this.zone)}lane(e){return this.lanes.find(t=>t.id===e)}surge(e,t,n,r=!1){let i=this.lane(e);i&&(i.dist=t,e===this.me&&(i.push=n,this.stretch=n>=.95&&!this.calm?1.2:0,r&&!this.calm&&(i.roll=1,c0(`roll`)),c0(`surge`,n)))}wobble(e){let t=this.lane(e);t&&(t.wob=1)}fireBeams(){this.beamT=0}midF=.44;tun=0;gustT=0;gustY=0;tunnel(){this.calm||(this.tun=.95)}gust(e){let t=this.lane(e);t&&!this.calm&&(this.gustT=.6,this.gustY=t.y+t.h/2)}rush(e,t){let{px:n}=this,r=this.view,i=this.lane(this.me);if(this.tun>0){this.tun=Math.max(0,this.tun-e);let a=r.x+r.w*.7,o=i.view.pose.y,s=[W.violet,W.cyan,W.pink,W.indigo];for(let e=0;e<9;e++){let i=((t*1.6+e/9)%1)**2,c=4+i*r.w*.75,l=3+i*r.h*.75,u=Math.round(14+c*.9);for(let r=0;r<u;r++){let d=r/u*6.283+e+t*2;n.back.rect(a+Math.cos(d)*c,o+Math.sin(d)*l,1+i*4,1+i*3,s[e%4])}}}if(this.gustT>0){this.gustT=Math.max(0,this.gustT-e);for(let e=0;e<12;e++){let t=r.x+r.w*(1-((1-this.gustT/.6)*1.6+e*.09)%1.3),i=this.gustY+Math.sin(e*2.3)*15;for(let r=0;r<16;r++)n.front.px(t+r,i+Math.sin(r/3+e)*2,e%2?W.white:W.ice)}}}openEdge(){this.edgeOn=!0,this.edge=0}spark(e,t,n,r,i=40,a=0,o=.8,s=1){if(!this.calm){this.low&&(n=Math.ceil(n/2));for(let c=0;c<n&&this.bits.length<700;c++){let n=this.rnd()*6.283,l=i*(.3+this.rnd()*.7);this.bits.push({x:e,y:t,vx:Math.cos(n)*l,vy:Math.sin(n)*l,g:a,life:o*(.5+this.rnd()*.5),age:0,c:r[c%r.length],s})}}}arriveFx(e){let t=this.view,n=this.rnd,r=(e,t)=>{for(let n=0;n<e;n++)this.bits.push(t(n))},i=t.x+t.w,a=e=>({x:i,y:t.y+n()*t.h,vx:-90,vy:0,g:0,life:1.4,age:0,c:17,s:1,...e});this.calm||(e===1&&r(90,()=>a({x:t.x+n()*t.w,y:t.y+t.h,vx:-20-n()*50,vy:-25-n()*60,g:45,c:[W.silver,W.pale,W.steel][n()*3|0],s:n()<.2?2:1})),e===2&&r(140,()=>a({x:i+n()*80,vx:-170-n()*120,vy:n()*16-8,c:[W.red,W.orange,W.brick,W.butter][n()*4|0],s:n()<.3?2:1})),e===3&&r(60,()=>a({x:t.x+t.w*(.6+n()*.4),vx:(n()-.5)*60,vy:(n()-.5)*60,c:[W.cream,W.orange,W.tan][n()*3|0],life:1})),e===4&&r(120,()=>{let e=n()*6.28;return a({x:t.x+t.w*.86+Math.cos(e)*t.w*.2,y:t.y+t.h*.26+Math.sin(e)*9,vx:-60-n()*90,vy:Math.sin(e)*60,c:[W.butter,W.gold,W.red][n()*3|0],s:n()<.3?2:1})}),e===5&&r(70,()=>a({x:i+n()*60,vx:-60-n()*60,vy:10+n()*20,c:[W.white,W.ice,W.pale][n()*3|0],life:1.8})),e===6&&r(110,()=>{let e=n()*6.28;return a({x:t.x+t.w*.86,y:t.y+t.h*.26,vx:Math.cos(e)*130,vy:Math.sin(e)*130,c:[W.butter,W.gold,W.red,W.white][n()*4|0],s:2,life:.9})}),e===7&&r(130,()=>a({x:t.x+n()*t.w,y:t.y+t.h*(.4+n()*.5),vx:-20-n()*60,vy:-30*n(),c:[W.lilac,W.mist,W.white,W.butter][n()*4|0]})),e===8&&r(110,e=>{let n=e*.5;return a({x:t.x+t.w*.75,y:t.y+t.h*.4,vx:Math.cos(n)*(30+e),vy:Math.sin(n)*(16+e*.5),c:[W.pink,W.rose,W.butter][e%3],life:1.2})}),e===9&&r(40,()=>a({x:t.x+n()*t.w,vx:-6,vy:0,c:[W.violet,W.indigo][n()*2|0],life:1.8})),e===10&&r(130,()=>a({x:i,vx:-30-n()*140,vy:(n()-.5)*50,c:[W.cyan,W.ice,W.white,W.lilac][n()*4|0],s:n()<.3?2:1})))}frame(e,t){let{px:n}=this;n.back.clear(),n.front.clear(),n.still=this.calm||this.mode===`town`&&G.set.still,this.low=G.set.power===`low`||G.set.power===`auto`&&_0<42,this.mode===`town`?this.drawTown(e):this.mode===`launch`?this.drawLaunch(e,t):this.mode===`race`?this.drawRace(e,t):this.mode===`show`?this.drawShow(e,t):n.alt=9999,this.extraDraw?.(e),this.drawBits(t),n.render(e)}drawBits(e){let t=this.px.front;this.bits=this.bits.filter(t=>(t.age+=e)<t.life);for(let n of this.bits)n.x+=n.vx*e,n.y+=n.vy*e,n.vy+=n.g*e,n.age/n.life>.7&&Math.floor(n.age*20)%2||t.rect(n.x,n.y,n.s,n.s,n.c)}drawTown(e){let{px:t,town:n}=this,r=t.still,i=n.pad;if(t.alt=0,t.zoneA=t.zoneB=0,t.scroll=0,n.draw(t.back,e,0,G.neighbors,this.folkPoke,r),r||wv(t.back,{x:0,y:0,w:t.W,h:t.H*.42},e,`town`),this.parked){let n=e-this.shipPoke,a=n<1.2,o=a?Math.sin(n/1.2*Math.PI):0,s=this.calm?0:1-Tv((e-this.arrive)/.9),c=r?0:Math.round(Math.sin(e*1.4)*1.4);if(this.parked.pose={x:i.x,y:i.y+c-o*26-s*40,size:i.size,roll:.45+(a?Tv(n/1.2)*Math.PI*2:0)+(r?0:Math.sin(e*.7)*.06),yaw:.5,pitch:o*.25},a||s>.05)for(let n of this.parked.jets)l_(G.eq.trail).draw(t.back,n.x,n.y,26,e,5,l_(G.eq.trail).c,2)}}drawLaunch(e,t){let n=this.launch,{px:r}=this;this.launchT+=t*(this.stills?1:this.launchRate);let i=this.launchT,a=yv;this.stills&&(i=[1,2.2,3,6.1][Math.min(3,Math.floor(this.launchT/.9))],a=this.launchT>=3.6?0:99);let o=n.draw(i,this.stills?1:e)*r.H;r.alt=o,r.zoneA=r.zoneB=0,r.scroll+=t*20,r.back.d.length&&this.town.draw(r.back,e,o*.9,G.neighbors,this.folkPoke,r.still),i>5.1&&n.draw(i,this.stills?1:e),i>=a&&this.skipLaunch()}drawRace(e,t){let{px:n}=this,r=this.view,i=this.lane(this.me),a=this.calm;if(!i)return;n.alt=9999;let o=this.lane(this.focus)??i,s=this.lanes.filter(e=>!e.hidden),c=r.h/(s.length+1),l=r.w*.44/100;for(let e of this.lanes){let n=e.dist-e.dd,r=e.dd;+(e.push>0&&n>0)&&(e.push=Math.max(0,e.push-t*.05)),e.dd=Math.abs(n)<.3?e.dist:e.dd+n*(1-Math.exp(-t*(a?30:3.4))),e.dd===e.dist&&(e.push=0),e===i&&!a&&(this.speed+=((e.dd-r)/Math.max(t,.001)*1.5-this.speed)*Math.min(1,t*6)),e.roll=Math.max(0,e.roll-t/.9),e.wob=Math.max(0,e.wob-t/.9)}let u=o.dd;this.focusDist+=(u-this.focusDist)*(a?1:1-Math.exp(-t*(o===i?5:4))),n.scroll+=t*(a?0:14+this.speed*1.2),this.stretch=Math.max(0,this.stretch-t);let d=y_(this.focusDist);d!==this.zone&&(n.zoneA=this.zone,n.zoneB=d,this.zone=d,this.zoneT=0,this.arriveFx(d),this.onZone?.(d),o===i&&c0(`zone`)),this.zoneT+=t;let f=a?1:Tv(this.zoneT/1.1);n.mix=n.zoneA===n.zoneB?0:f;let p=n.zoneB>=n.zoneA?1:-1;if(n.bodyOff=[-p*f*1.3,p*(1-f)*1.3],n.bodyFx=a?0:Math.max(0,1-this.zoneT/2.2),f>=1&&(n.zoneA=n.zoneB,n.mix=0,n.bodyOff=[0,0]),this.rush(t,e),this.edgeOn&&this.drawEdge(t,i),!a&&!this.low&&wv(n.back,r,e,`space`,d),this.stretch>0)for(let t=0;t<46;t++){let i=r.y+t*61%100/100*r.h,a=r.x+r.w-(e*(240+t%5*90)+t*83)%(r.w+80),o=14+t%4*16;n.back.rect(a,i,o*Math.min(1,this.stretch*1.4),1,t%4==0?W.white:t%3?W.violet:W.ice)}let m=r.y,h=[],g=r.x+r.w*this.midF;for(let o of this.lanes){if(o.hidden){o.view.shown=!1,h.push({id:o.id,x:0,y:0,h:0,side:0,gap:0,dist:o.dd,hidden:!0});continue}let u=o===i?c*2:c;if(o.h=u,o.y+=(m-o.y)*(o.y===0||a?1:Math.min(1,t*6)),m>r.y+1)for(let e=r.x;e<r.x+r.w;e+=6)n.back.rect(e,m,3,1,W.dusk);m+=u;let d=(o.dd-this.focusDist)*l,f=o===i?Math.min(u*(s.length>1?1.4:1.16),r.w*.46):Math.min(u*1.65,r.w*.27),p=o===i?Math.min(r.w*.09,this.speed*.12):0,_=f*.55,v=g+d+p,y=0;v>r.x+r.w+_*.4?y=1:v<r.x-_*.1&&(y=-1);let b=Math.round(o.y+u*.54+(a?0:Math.sin(e*1.6+o.y)*1.3)),x=a?0:xv(o.eq.ship,e);if(o.view.shown=y===0,o.view.pose={x:v,y:b+(o.wob>0&&!a?Math.sin(o.wob*22)*o.wob*3:0),size:f,roll:.8+x+(o.roll>0?Tv(1-o.roll)*Math.PI*2:0)+(o.wob>0&&!a?Math.sin(o.wob*16)*.25*o.wob:0),yaw:.5,pitch:Math.min(.12,this.speed*6e-4)},o.view.shown){o.view.update(e,n.H,n.still);let t=l_(o.eq.trail),s=f*(.5+(o===i?Math.min(1.1,this.speed*.012):.1));if(o.kind!==`best`)for(let[r,i]of o.view.jets.entries())t.draw(n.back,i.x,i.y,s,a?1:e,Math.max(2,Math.round(f/19)),t.c,r+1);this.beamT>=0&&(o.beam=Math.min(1,this.beamT/.9),Cv(n.front,o.eq.beam,v+f*.47,b,o.beam*Math.min(1,o.dd/1e3)*(r.x+r.w-v),Math.max(1,Math.round(f/16*(o.dd>=1e3?1.8:.5+o.dd/1200))),e,t.c))}h.push({id:o.id,x:v*n.k,y:o.y*n.k,h:u*n.k,side:y,gap:Math.round(o.dd-i.dd),dist:o.dd,hidden:!1})}this.beamT>=0&&(this.beamT+=t);let _=[];for(let t=Math.ceil((this.focusDist-60)/50)*50;t<=this.focusDist+130;t+=50){if(t<=0||t>1e3)continue;let i=Math.round(g+(t-this.focusDist)*l);if(!(i<r.x||i>r.x+r.w)){for(let e=r.y+9;e<r.y+r.h;e+=4)n.back.rect(i,e,1,2,t%100?W.dusk:W.steel);t%100==0&&this.gate(i,r,e),_.push({v:t,x:i*n.k,y:r.y*n.k})}}for(let e of this.marks){let t=Math.round(g+(e.v-this.focusDist)*l);t>r.x&&t<r.x+r.w&&(n.back.rect(t,i.y+2,1,i.h-4,e.c),n.back.poly([[t+1,i.y+3],[t+9,i.y+6],[t+1,i.y+9]],e.c))}l0(a?.2:i.dd/1e3+Math.min(1,this.speed/160)),this.onSpots?.(h,_)}gate(e,t,n){let r=Math.floor(t.h/6),i=this.calm?0:Math.floor(n*6);for(let n=0;n<r;n++){let a=Math.round(Math.sin(n/r*Math.PI)*5);this.px.back.rect(e+a,t.y+n*6+1,2,4,(n+i)%5?W.violet:W.cyan)}}drawEdge(e,t){let{px:n}=this,r=this.view,i=this.edge;this.edge+=e*(this.calm?3:1);let a=this.edge,o=t.view.pose.x,s=t.view.pose.y,c=l_(t.eq.trail).c;if(i===0&&c0(`gather`),n.dim=a<2.2?Tv(a/1.6)*.75:Math.max(0,.75-(a-2.2)*2),a<2.2&&!this.calm){for(let e=0;e<60;e++){let t=(a*.8+e*.137)%1,i=e*2.4,l=(1-t)*r.w*.42;n.front.rect(o+Math.cos(i)*l,s+Math.sin(i)*l*.6,t>.7?2:1,t>.7?2:1,e%3?c[0]:W.white)}t.view.u.uGlow.value=Tv((a-.8)/1.4)*.8}if(i<2.2&&a>=2.2&&(c0(`edge`),this.spark(o+40,s,160,[W.white,...c],190,0,1.4,2)),a>=2.2){t.view.u.uGlow.value=Math.max(0,.8-(a-2.2));let e=Tv((a-2.2)/.5),i=Math.round(r.h*.09*(a<3.2?1.5-(a-2.2)*.5:1)),l=o+t.view.pose.size*.46,u=l+(r.x+r.w-l)*e;for(let e=-i;e<=i;e++){let t=Math.abs(e)/i,r=t<.3?W.white:t<.6?c[0]:c[1],o=+(t>.8);for(let t=l;t<u;t+=4)(!o||og[(e&3)*4+(t>>2&3)&15]>.5)&&n.front.rect(t-Math.floor(a*60)%4,s+e,4,1,r)}n.rift=this.calm?1:Math.min(1,(a-2.4)/2.2),!this.calm&&a<6&&this.spark(r.x+r.w*.72,s,2,[W.white,W.cyan,W.pink],70,0,1)}i<5.2&&a>=5.2&&this.onEnd?.()}show(e){let t=this.showEq;this.setMode(`show`),this.showShip&&t&&t.ship===e.ship&&t.skin===e.skin?this.showEq={...e}:(this.showShip&&this.px.remove(this.showShip),this.showEq={...e},this.showShip=this.px.add(new t_(e.ship,e.skin)))}drawShow(e,t){let{px:n}=this,r=this.view,i=this.showShip,a=this.showEq;if(!i||!a)return;n.alt=9999,n.zoneA=n.zoneB=7,n.mix=0,n.scroll+=this.calm?0:t*16,this.spinA+=this.calm?0:t*.6;let o=Math.min(r.w*.72,r.h*.9),s=r.x+r.w*.52,c=r.y+r.h*.5,l=l_(a.trail),u=e-this.showFire;i.pose={x:s,y:c,size:o,roll:.75+Math.sin(this.spinA)*.5,yaw:.5+Math.sin(this.spinA*.7)*.45},i.update(e,n.H,n.still);for(let[t,r]of i.jets.entries())l.draw(n.back,r.x,r.y,o*.55,this.calm?1:e,Math.max(2,Math.round(o/19)),l.c,t+1);u<1.6&&Cv(n.front,a.beam,s+o*.47,c,Tv(u/.4)*r.w,Math.max(2,Math.round(o/16)),e,l.c)}},ey=class extends Error{},ty={arcsin:`asin`,arccos:`acos`,arctan:`atan`,sqrt:`sqrt`,"√":`sqrt`},ny=[`arcsin`,`arccos`,`arctan`,`sqrt`,`asin`,`acos`,`atan`,`sinh`,`cosh`,`tanh`,`sin`,`cos`,`tan`,`sec`,`csc`,`cot`,`abs`,`log`,`exp`,`ln`],ry={sin:Math.sin,cos:Math.cos,tan:Math.tan,sec:e=>1/Math.cos(e),csc:e=>1/Math.sin(e),cot:e=>1/Math.tan(e),asin:Math.asin,acos:Math.acos,atan:Math.atan,sinh:Math.sinh,cosh:Math.cosh,tanh:Math.tanh,sqrt:Math.sqrt,abs:Math.abs,ln:Math.log,log:Math.log10,exp:Math.exp},iy=200,ay=40;function oy(e){if(e.length>iy)throw new ey(`That is longer than 200 characters. Try a shorter form.`);let t=e.normalize(`NFC`).replace(/[−–—]/g,`-`).replace(/[×·∙⋅]/g,`*`).replace(/÷/g,`/`).replace(/²/g,`^2`).replace(/³/g,`^3`).replace(/π/g,` pi `).replace(/\*\*/g,`^`).replace(/[[{]/g,`(`).replace(/[\]}]/g,`)`),n=[],r=0,i=0;for(;r<t.length;){let e=t[r];if(/\s/.test(e)){r++;continue}let a=/^(\d+\.?\d*|\.\d+)/.exec(t.slice(r));if(a){let e=n[n.length-1];if(e?.k===`num`)throw new ey(`There are two numbers side by side. Put a sign between them.`);if(e?.k===`var`&&e.v.length===1&&t[r-1]!==` `)throw new ey(`Is ${e.v}${a[0]} a power or a times? Write ${e.v}^${a[0]} or ${a[0]}${e.v}.`);n.push({k:`num`,v:a[0]}),r+=a[0].length}else if(e===`√`){n.push({k:`fn`,v:`sqrt`}),r++;let e=/^\s*(\d+\.?\d*|[a-z])/i.exec(t.slice(r));if(e){let t=e[1];n.push({k:`(`,v:`(`},/\d/.test(t)?{k:`num`,v:t}:{k:`var`,v:t},{k:`)`,v:`)`}),r+=e[0].length}}else if(/[a-z]/i.test(e)){let e=/^[a-z]+/i.exec(t.slice(r))[0],i=e.toLowerCase(),a=0;for(;a<e.length;){let o=i.slice(a),s=ny.find(e=>o.startsWith(e));if(s){let e=t.slice(r+a+s.length);if(!/^\s*[(|]/.test(e))throw/^\s*(\^|²)/.test(e)?new ey(`Write the power outside, like (${s}(x))^2.`):new ey(`Put brackets after ${s}, like ${s}(x).`);n.push({k:`fn`,v:ty[s]??s}),a+=s.length}else o.startsWith(`pi`)?(n.push({k:`var`,v:`pi`}),a+=2):(n.push({k:`var`,v:e[a]}),a++)}r+=e.length}else if(`+-*/^`.includes(e))n.push({k:`op`,v:e}),r++;else if(e===`(`){if(++i>ay)throw new ey(`That has too many brackets inside brackets.`);n.push({k:`(`,v:e}),r++}else if(e===`)`){if(--i<0)throw new ey(`There is an extra closing bracket.`);n.push({k:`)`,v:e}),r++}else if(e===`|`)n.push({k:`|`,v:e}),r++;else throw new ey(e===`=`?`Type only the answer, with no equals sign.`:`I can't read "${e}" here.`)}if(i>0)throw new ey(`A bracket is still open. Close it with ).`);if(!n.length)throw new ey(`Type an answer first.`);return n}function sy(e,t=!1){let n=0,r=0,i=0,a=e=>!!e&&(e.k===`num`||e.k===`var`||e.k===`fn`||e.k===`(`||e.k===`|`&&!r),o=t=>e[n]?.k===`op`&&e[n].v===t,s=(e,t,n,r=!1)=>({t:`op`,o:e,a:t,b:n,...r?{imp:r}:{}});function c(){if(++i>200)throw new ey(`That is too deep to read.`);let t=u();for(;o(`+`)||o(`-`);){let r=e[n++].v;t=s(r,t,u())}return i--,t}function l(){let t=d();for(;a(e[n]);)t=s(`*`,t,f(),!0);return t}function u(){let r=t?l():d();for(;;)if(o(`*`)||o(`/`)){let i=e[n++].v;r=s(i,r,t?l():d())}else if(!t&&a(e[n]))r=s(`*`,r,f(),!0);else return r}function d(){let t=!1,r=0;for(;o(`-`)||o(`+`);)if(e[n++].v===`-`&&(t=!t),++r>20)throw new ey(`There are too many signs in a row.`);let i=f();return t?{t:`neg`,a:i}:i}function f(){let e=p();return o(`^`)?(n++,s(`^`,e,d())):e}function p(){let t=e[n];if(!t)throw new ey(`Something is missing at the end.`);if(n++,t.k===`num`)return{t:`num`,v:Number(t.v),s:t.v};if(t.k===`var`)return{t:`var`,n:t.v};if(t.k===`fn`){let r=e[n];if(r?.k!==`(`&&r?.k!==`|`)throw new ey(`Put brackets after ${t.v}.`);return{t:`fn`,n:t.v,a:p()}}if(t.k===`(`){let t=r;r=0;let i=c();if(e[n]?.k!==`)`)throw new ey(`A bracket is still open. Close it with ).`);return n++,r=t,i}if(t.k===`|`){r++;let t=c();if(e[n]?.k!==`|`)throw new ey(`Close the | sign.`);return n++,r--,{t:`fn`,n:`abs`,a:t}}throw new ey(t.k===`)`?`There is nothing inside those brackets.`:`Something is missing next to ${t.v}.`)}let m=c();if(n<e.length)throw new ey(`I lost the thread there. Check the signs and brackets.`);return m}var cy=(e,t=!1)=>sy(oy(e),t);function ly(e,t){switch(e.t){case`num`:return e.v;case`var`:return e.n in t?t[e.n]:e.n===`pi`?Math.PI:e.n===`e`?Math.E:NaN;case`neg`:return-ly(e.a,t);case`fn`:return ry[e.n](ly(e.a,t));case`op`:{let n=ly(e.a,t);if(e.o===`^`)return uy(n,e.b,t);let r=ly(e.b,t);return e.o===`+`?n+r:e.o===`-`?n-r:e.o===`*`?n*r:n/r}}}function uy(e,t,n){let r=ly(t,n);if(e<0&&!Number.isInteger(r))for(let t of[3,5,7,9]){let n=r*t;if(Math.abs(n-Math.round(n))<1e-12)return(Math.round(n)%2?-1:1)*(-e)**+r}return e**+r}function dy(e,t=new Set){return e.t===`var`?e.n!==`pi`&&e.n!==`e`&&t.add(e.n):e.t===`op`?(dy(e.a,t),dy(e.b,t)):e.t!==`num`&&dy(e.a,t),t}var fy=[.1371,1.2917,23.8713,-.3719,-1.7331,-7.4137,.7193,2.6171,5.3937,-2.9173,.0517,9.7319,-.8629,3.4591,13.1977,-4.5713,.4457,1.9379],py=e=>fy.map((t,n)=>Object.fromEntries(e.map((e,r)=>[e,r?fy[(n*5+r*7)%18]*(1+r*.137):t]))),my=(e,t,n)=>Math.abs(e-t)<=n*Math.max(1e-6,Math.abs(e),Math.abs(t));function hy(e,t,n){let r={usable:0,match:0,near:0,missing:0,extra:0};for(let i of py(n)){let n=ly(e,i),a=ly(t,i),o=Number.isFinite(n)&&Math.abs(n)<1e200,s=Number.isFinite(a)&&Math.abs(a)<1e200;o&&s?(r.usable++,my(n,a,1e-9)?r.match++:my(n,a,.012)&&r.near++):s?r.missing++:o&&r.extra++}return r}var gy=(e,t,n=[...dy(e),...dy(t)].filter((e,t,n)=>n.indexOf(e)===t))=>{let r=hy(e,t,n);return r.usable>=5&&r.match===r.usable&&r.missing===0},_y=e=>({v:`again`,say:e});function*vy(e){let t={k:`(`,v:`(`},n={k:`)`,v:`)`},r=[],i=0;e.forEach((e,t)=>{e.k===`)`&&i--,r[t]=i,e.k===`(`&&i++});let a=0;for(let i=0;i<e.length;i++){let o=e[i];if(o.k!==`op`||o.v!==`/`&&o.v!==`^`)continue;let s=[],c=[];for(let t=i+1;t<e.length&&r[t]>=r[i];t++)r[t]===r[i]&&e[t].k!==`op`&&e[t].k!==`(`&&e[t].k!==`fn`&&s.push(t);if(o.v===`/`)for(let t=i-1;t>=0&&r[t]>=r[i];t--)r[t]===r[i]&&e[t].k!==`)`&&!(e[t].k===`op`&&`*/^+`.includes(e[t].v))&&c.push(t);for(let r of[-1,...c])for(let o of[-1,...s]){if(r<0&&o<0)continue;if(++a>500)return;let s=[];e.forEach((e,a)=>{a===r&&s.push(t),a===i+1&&o>=0&&s.push(t),s.push(e),a===i-1&&r>=0&&s.push(n),a===o&&s.push(n)}),yield s}}}var yy=e=>e.map(e=>e.v).join(` `);function by(e,t,n={}){let r,i,a;try{r=oy(e),i=sy(r),a=sy(r,!0)}catch(e){return _y(e instanceof ey?e.message:`I could not read that. Check the signs.`)}let o=t.map(e=>cy(e)),s=o.some(e=>dy(e).has(`C`)),c=[...new Set(o.flatMap(e=>[...dy(e)]))].filter(e=>e!==`C`),l=[...(n.ask??``).matchAll(/\[\[(.+?)\]\]/g)].map(e=>e[1]);for(let e of l)try{for(let t of dy(cy(e.replace(/^.*=/,``))))t!==`C`&&!c.includes(t)&&c.push(t)}catch{}c.length||c.push(`x`);let u=[...dy(i)].filter(e=>!c.includes(e)),d=o.map(e=>xy(i,e,c,u,s)),f=d.some(e=>e.v===`right`);for(let e of l)try{if(yy(oy(e.replace(/^.*=/,``)))===yy(r)&&!(f&&n.isDerivative))return _y(`That's the question itself. What comes next?`)}catch{}if(!gy(i,a))return _y(`Add brackets, so I can tell what is on the bottom. Like 1/(2x) or (1/2)x.`);if(f)return{v:`right`};for(let e of vy(r)){let t;try{t=sy(e)}catch{continue}if(o.some(e=>xy(t,e,c,u,s).v===`right`))return _y(`Add brackets around the whole power, top or bottom.`)}return d.find(e=>e.v===`again`)??{v:`wrong`}}function xy(e,t,n,r,i){if(!i){if(r.length)return _y(r.includes(`C`)||r.includes(`c`)?`No + C is needed here.`:`Use the letter ${n[0]}, not ${r[0]}.`);let i=hy(e,t,n);return i.usable<5?i.usable&&i.match===i.usable&&i.missing?_y(`Right in some places, not everywhere.`):i.missing>4?{v:`wrong`}:_y(`I can't check that form. Try writing it another way.`):i.match===i.usable?i.missing?_y(`Right in some places, not everywhere.`):{v:`right`}:i.match+i.near===i.usable?_y(`Very close. Give the exact value.`):{v:`wrong`}}if(r.length>1)return _y(`Use the letter ${n[0]}, and one letter for the constant.`);let a={C:0},o=r[0],s=(e,t)=>ly(e,t),c=r=>{let i=[],c=[],l=0;for(let u of py(n)){let n=s(e,{...u,...o?{[o]:r}:{}}),d=s(t,{...u,...a});Number.isFinite(n)&&Number.isFinite(d)&&Math.abs(n)<1e12?(i.push(n-d),c.push(Math.max(1,Math.abs(n),Math.abs(d)))):Number.isFinite(d)&&l++}return{ok:i.length>=5&&i.every((e,t)=>Math.abs(e-i[0])<=1e-9*Math.max(c[t],c[0])*4),c:i[0],missing:l}},l=c(1.37);if(!l.ok)return{v:`wrong`};if(!o)return _y(`Almost. Don't forget the + C.`);let u=c(4.11);return!u.ok||Math.abs(u.c-l.c)<1e-6?{v:`wrong`}:l.missing?_y(`Right in some places, not everywhere.`):{v:`right`}}var Sy={"+":1,"-":1,"*":2,"/":2,"^":4},Cy=e=>e.t===`op`?Sy[e.o]:e.t===`neg`?1.5:9;function wy(e){let t=(e,t)=>t?[`mrow`,[[`mo`,[`(`]],wy(e),[`mo`,[`)`]]]]:wy(e);switch(e.t){case`num`:return[`mn`,[e.s]];case`var`:return[`mi`,[e.n===`pi`?`π`:e.n]];case`neg`:return[`mrow`,[[`mo`,[`−`]],t(e.a,Cy(e.a)<=1.5)]];case`fn`:return e.n===`sqrt`?[`msqrt`,[wy(e.a)]]:e.n===`abs`?[`mrow`,[[`mo`,[`|`]],wy(e.a),[`mo`,[`|`]]]]:[`mrow`,[[`mi`,[e.n]],[`mo`,[`(`]],wy(e.a),[`mo`,[`)`]]]];case`op`:{if(e.o===`/`)return[`mfrac`,[wy(e.a),wy(e.b)]];if(e.o===`^`)return[`msup`,[t(e.a,Cy(e.a)<9||e.a.t===`fn`),wy(e.b)]];let n=Sy[e.o],r=e.o===`*`?e.imp?[]:[[`mo`,[`×`]]]:[[`mo`,[e.o===`-`?`−`:`+`]]];return[`mrow`,[t(e.a,Cy(e.a)<n),...r,t(e.b,e.o===`+`?Cy(e.b)<n:Cy(e.b)<=n&&(e.o!==`*`||Cy(e.b)!==2))]]}}}var Ty={sqrt:`the square root of`,abs:`the absolute value of`,ln:`natural log of`,log:`log of`,exp:`e to the`,sin:`sine of`,cos:`cosine of`,tan:`tangent of`,sec:`secant of`,csc:`cosecant of`,cot:`cotangent of`,asin:`arc sine of`,acos:`arc cosine of`,atan:`arc tangent of`};function Ey(e){let t=e=>e.t===`num`||e.t===`var`,n=e=>e.t===`op`&&(e.o===`+`||e.o===`-`)?`open bracket ${Ey(e)} close bracket`:Ey(e);switch(e.t){case`num`:return e.s;case`var`:return e.n;case`neg`:return`minus ${n(e.a)}`;case`fn`:return`${Ty[e.n]??e.n} ${n(e.a)}`;case`op`:return e.o===`+`?`${Ey(e.a)} plus ${Ey(e.b)}`:e.o===`-`?`${Ey(e.a)} minus ${n(e.b)}`:e.o===`*`?e.imp?`${n(e.a)} ${n(e.b)}`:`${n(e.a)} times ${n(e.b)}`:e.o===`/`?t(e.a)&&t(e.b)?`${Ey(e.a)} over ${Ey(e.b)}`:`the fraction ${Ey(e.a)} over ${Ey(e.b)}, end fraction`:e.b.t===`num`&&e.b.v===2?`${n(e.a)} squared`:e.b.t===`num`&&e.b.v===3?`${n(e.a)} cubed`:`${n(e.a)} to the power ${t(e.b)?Ey(e.b):`${Ey(e.b)}, end power`}`}}function K(e,t=null,...n){let r=document.createElement(e);for(let[e,n]of Object.entries(t??{}))n!=null&&n!==!1&&(e.startsWith(`on`)&&typeof n==`function`?r.addEventListener(e.slice(2),n):e===`class`?r.className=String(n):e===`style`?r.setAttribute(`style`,String(n)):e in r&&typeof n!=`string`?r[e]=n:r.setAttribute(e,n===!0?``:String(n)));return e2(r,n),r}function e2(e,t){for(let n of t)Array.isArray(n)?e2(e,n):n instanceof Node?e.appendChild(n):n!=null&&n!==!1&&e.appendChild(document.createTextNode(String(n)))}var t2=(e,...t)=>{e.replaceChildren(),e2(e,t)},q=(e,t,n=``,r={})=>K(`button`,{type:`button`,class:`btn ${n}`,onclick:t,...r},e),n2=`http://www.w3.org/1998/Math/MathML`;function r2([e,t]){let n=document.createElementNS(n2,e);for(let e of t)n.append(typeof e==`string`?e:r2(e));return n}function i2(e){try{let t=e.split(`=`).map(e=>e.trim()),n=document.createElementNS(n2,`math`),r=document.createElementNS(n2,`mrow`),i=[];return t.forEach((e,t)=>{if(t){let e=document.createElementNS(n2,`mo`);e.textContent=`=`,r.append(e),i.push(`equals`)}if(/^([a-z]'?\([a-z]\)|[a-z]'|d[a-z]\/d[a-z])$/i.exec(e)){let t=document.createElementNS(n2,`mi`);t.textContent=e,r.append(t),i.push(e)}else{let t=cy(e);r.append(r2(wy(t))),i.push(Ey(t))}}),n.append(r),n.setAttribute(`aria-hidden`,`true`),K(`span`,{class:`math`},n,K(`span`,{class:`sr`},i.join(` `)))}catch{return K(`span`,{class:`math`},e)}}var a2=e=>e.split(/(\[\[.+?\]\])/g).filter(Boolean).map(e=>e.startsWith(`[[`)&&e.endsWith(`]]`)?i2(e.slice(2,-2)):e),o2=e=>e.replace(/\[\[(.+?)\]\]/g,(e,t)=>{try{return t.split(`=`).map(e=>/^[a-z]'?\([a-z]\)$/i.test(e.trim())?e:Ey(cy(e))).join(` equals `)}catch{return t}}),s2=(e,t=document)=>t.querySelector(e),c2=null,l2=0;function u2(e){(c2??=s2(`#live`))&&(c2.textContent=``,clearTimeout(l2),l2=setTimeout(()=>{c2&&(c2.textContent=e)},60))}var d2={on:!1};function f2(e,t){let n=window.speechSynthesis;if(!n)return t?.(),!1;n.cancel();let r=new SpeechSynthesisUtterance(o2(e));r.rate=.95;let i=!1,a=()=>{i||(i=!0,d2.on=!1,t?.())};return r.onend=a,r.onerror=a,d2.on=!0,n.speak(r),!0}var p2=()=>{window.speechSynthesis?.cancel(),d2.on=!1};function m2(e,t=3200){let n=s2(`#toasts`);if(!n)return;let r=K(`div`,{class:`toast`},e);n.append(r),u2(e),setTimeout(()=>r.remove(),t)}var J,h2=(e,t)=>{J=new Ev(e,t)},g2=null,_2=``;function v2(e,t,n={}){p2();let r=g2;if(g2=null,r?.(),_2=e,document.getElementById(`app`).replaceChildren(t),scrollTo(0,0),e!==`menu`&&history.state?.in!==!0&&history.pushState({in:!0},``),n.scene&&(J.setMode(n.scene),n.scene!==`race`&&n.scene!==`show`&&J.setView({x:0,y:0,w:innerWidth,h:innerHeight})),n.tune&&s0(n.tune,0),g2=n.leave??null,n.focus!==!1){let e=t.querySelector(n.focus??`h1, h2`);e&&(e.matches(`button, input, a`)||(e.tabIndex=-1),e.focus({preventScroll:!0}))}n.title&&u2(n.title)}var y2=()=>{let e=document.documentElement.classList;e.toggle(`contrast`,G.set.contrast),e.toggle(`less`,J.calm),document.documentElement.lang=G.set.lang},b2=new Map,x2=(e,t)=>{let n=b2.get(e);return n||(n=t(),b2.size>600&&b2.clear(),b2.set(e,n)),n},S2=(e,t=44,n=26,r=!1,i=!1)=>x2(`s${e.ship}|${e.skin}|${t}|${n}|${r}|${i?e.trail:``}`,()=>J.px.snapshot(e.ship,e.skin,t,n,{size:Math.min(t*.86,n*1.75),x:t/2+(i?t*.12:1),roll:.8,yaw:.5},i?(n,r)=>{let i=l_(e.trail);for(let[e,a]of r.jets.entries())i.draw(n,a.x,a.y,t*.4,1.3,4,i.c,e+1)}:void 0,r)),C2=(e,t=3)=>x2(`f${e}|${t}`,()=>{let n=new sg(14*t,14*t);return S0(n,e,t,13*t,1,99,t),i_(n)}),w2=(e,t=`pix`,n,r)=>K(`img`,{src:e,alt:``,class:t,width:n===void 0?void 0:String(n),height:r===void 0?void 0:String(r)}),T2=e=>x2(`z`+e,()=>{let t=new sg(18,18),n=(e,n,r,i=9,a=9)=>{t.disc(i,a,e,n),t.disc(i-1.5,a-1.5,e*.62,r)};if(e===0&&(n(7,W.teal,W.sea),t.rect(4,5,5,3,W.mint),t.rect(9,9,4,3,W.mint),t.rect(6,12,3,2,W.mint)),e===1&&(n(6,W.silver,W.pale),t.rect(6,7,2,2,W.steel),t.rect(10,10,3,2,W.steel),t.rect(9,5,2,1,W.steel)),e===2&&(n(6,W.brick,W.red),t.rect(5,9,6,1,W.crimson),t.rect(8,6,4,1,W.crimson),t.rect(8,3,3,1,W.white)),e===3){n(8,W.tan,W.cream);for(let[e,n]of[[4,W.orange],[8,W.red],[12,W.orange]])t.rect(9-Math.sqrt(64-(e-9)**2)+1,e,Math.sqrt(64-(e-9)**2)*2-2,2,n);t.rect(10,10,3,2,W.crimson)}if(e===4){n(5,W.gold,W.butter);for(let e=0;e<18;e++){let n=Math.round(11-e*.24);e<5||e>12?t.px(e,n,W.tan):t.px(e,n+1,W.tan),t.px(e,n+1,e<4||e>13?W.red:W.tan)}}if(e===5&&(n(5,W.steel,W.ice),t.rect(8,9,3,3,W.white)),e===6){n(5,W.gold,W.cream);for(let[e,n]of[[9,0],[9,16],[1,8],[16,8],[3,3],[14,3],[3,14],[14,14]])t.rect(e,n,1,2,W.butter)}if(e===7||e===8){let n=e===7?W.lilac:W.pink,r=e===7?W.violet:W.rose;for(let e=0;e<60;e++)for(let i of[0,Math.PI]){let a=e/9,o=1+a*1.15;t.px(9+Math.cos(a+i)*o,9+Math.sin(a+i)*o*.62,e<26?n:r)}t.rect(8,8,3,2,W.white)}if(e===9&&(t.disc(9,9,7,W.violet),t.disc(9,9,6,W.ink),t.px(5,8,W.indigo),t.px(12,11,W.violet),t.px(9,5,W.lilac)),e===10)for(let e=0;e<18;e++){let n=3+Math.round(Math.sin(e/5)*2);t.rect(9-n,e,n*2,1,W.violet),t.rect(9-n+2,e,Math.max(1,n*2-4),1,W.cyan),t.rect(8,e,2,1,W.white)}return i_(t)}),E2=()=>x2(`clue`,()=>{let e=new sg(16,13);return e.rect(0,4,5,5,W.navy),e.rect(1,5,3,3,W.cyan),e.rect(11,4,5,5,W.navy),e.rect(12,5,3,3,W.cyan),e.rect(5,3,6,7,W.silver),e.rect(6,4,4,2,W.white),e.rect(7,0,2,3,W.gold),e.rect(5,6,1,1,W.steel),e.rect(7,10,2,2,W.red),i_(e)}),e4=e=>x2(`t`+e,()=>{let t=new sg(11,11);return e===`pause`?(t.rect(2,1,3,9,W.white),t.rect(6,1,3,9,W.white)):e===`read`?(t.rect(1,1,9,6,W.white),t.rect(3,7,2,2,W.white),t.rect(3,3,5,1,W.indigo),t.rect(3,5,3,1,W.indigo)):(t.rect(1,4,2,3,W.white),t.rect(3,3,1,5,W.white),t.rect(4,2,1,7,W.white),e===`on`?(t.rect(6,4,1,3,W.cyan),t.rect(8,2,1,7,W.cyan)):(t.line(6,4,9,7,W.red),t.line(9,4,6,7,W.red))),i_(t)}),t4=()=>x2(`coin`,()=>{let e=new sg(11,11);return e.disc(5,5,5,W.red),e.disc(5,5,4,W.gold),e.rect(4,2,2,7,W.butter),e.px(3,3,W.white),i_(e)}),n4={};function Y(e,t){let n=G.set.lang===`es`?n4[e]??e:e;if(G.set.lang===`es`&&!(e in n4)&&r4.add(e),t)for(let[e,r]of Object.entries(t))n=n.replaceAll(`{${e}}`,String(r));return n}var r4=new Set,i4=(e,t,n,r,i,a,o)=>({id:e,card:t,level:n,kind:r,ask:i,answer:a,accept:o.a??[],...o.c?{choices:o.c}:{},clues:o.cl,steps:o.st??[o.w],why:o.w,seconds:o.s??0,mistakes:(o.m??[]).map(([e,t])=>({answer:e,why:t})),...o.ck?{check:o.ck}:{},source:o.src}),a4=(e,t)=>({...t,id:e+`t`,twinOf:e}),o4=(e,t,n,r,i,a,o,s)=>({example:e,ask:t,choices:n,right:r,why:a,rule:o,name:s,wrongWhy:i}),s4=e=>({v:1,lang:`en`,...e}),X=(e,t,n,r,i,a,o,s,c,l=1,u)=>{let d=a.map(e=>e[0]);return d.splice(l%(d.length+1),0,i),i4(e,t,n,`choice`,r,i,{c:d,cl:o,w:s,m:a,src:c,st:u})},c4=(e,t,n,r,i,a,o,s,c,l,u)=>i4(e,t,n,`text`,r,i,{a,m:o,cl:s,w:c,src:l,st:u}),l4=(e,t,n,r,i,a,o,s,c,l,u)=>i4(e,t,n,`number`,r,i,{m:o,cl:s,w:c,src:l,st:u,...a?{ck:typeof a==`string`?{how:`sum`,of:a}:a}:{}}),u4=(e,t,n,r,i,a,o,s,c,l,u)=>i4(e,t,n,`expression`,r,i,{m:o,cl:s,w:c,src:l,st:u,ck:a}),d4=(e,t)=>[...e,...t.map((t,n)=>a4(e[n].id,t))],f4=`Percent changes
A percent off means you keep the rest. 20% off means you keep 80%, so multiply by 0.8.
Each new percent works on the new price, not the first price.
$100 with 20% off is $80. Then 20% off again is $64.
Up 10% then down 10% does not bring you back to the start.
Percent change = change divided by the old price, times 100.
To go backwards, divide by what you kept. $64 after 20% off was $80.
A percent up means you add it on. 5% up means multiply by 1.05.`,p4=f4.split(`
`),m4={keep:p4[1],each:p4[2],eg:p4[3],back0:p4[4],change:p4[5],undo:p4[6],up:p4[7]},h4=e=>{let t=Math.round(e*1e6)/1e6;return Number.isInteger(t)?String(t):t.toFixed(2).length>=String(t).length?t.toFixed(2):String(t)},Z=e=>`$`+h4(e),Q=e=>(100-e)/100,g4=e=>String(Math.round(e*1e6)/1e6),_4=(e,t,n,r,i,a,o={})=>{let s=n*Q(r),c=s*Q(i),l=n*Q(r+i);return i4(e,0,t,`number`,`A ${Z(n)} ${a} is ${r}% off, then another ${i}% off the new price. What do you pay?`,h4(c),{a:[Z(c)],cl:[`The second cut comes off the new price.`,`After the first cut it costs ${Z(s)}.`,`Now take ${i}% off ${Z(s)}.`],st:[`${Z(n)} x ${g4(Q(r))} = ${Z(s)}`,`${Z(s)} x ${g4(Q(i))} = ${Z(c)}`],w:`The second cut is ${i}% of ${Z(s)}, not of ${Z(n)}, so you pay ${Z(c)}.`,s:75,m:[[h4(l),`That takes ${r+i}% off at once. The second ${i}% comes off ${Z(s)}, not ${Z(n)}.`],[h4(s),`That is the price after only the first cut. One more to go.`]],ck:{how:`sum`,of:`${n}*${g4(Q(r))}*${g4(Q(i))}`},src:m4.each,...o})},v4=(e,t,n,r)=>i4(e,1,`easy`,`number`,`A ${Z(t)} ${r} is ${n}% off. What do you pay?`,h4(t*Q(n)),{a:[Z(t*Q(n))],cl:[`Think about the part you still pay.`,`You keep ${100-n}% of the price.`,`Multiply ${Z(t)} by ${g4(Q(n))}.`],st:[`${100-n}% stays, so ${Z(t)} x ${g4(Q(n))} = ${Z(t*Q(n))}`],w:`${n}% off means you still pay ${100-n}%, and ${100-n}% of ${Z(t)} is ${Z(t*Q(n))}.`,m:[[h4(t*n/100),`That is how much you save. You pay the rest.`],[h4(t-n),`That takes off ${n} dollars. ${n}% means ${n} out of every 100.`]],ck:{how:`sum`,of:`${t}*${g4(Q(n))}`},src:m4.keep}),y4=(e,t)=>i4(e,1,`easy`,`number`,`A price drops by ${t}%. What one number do you multiply by to get the new price?`,g4(Q(t)),{cl:[`Start from the whole, which is 100%.`,`Take ${t}% away from 100%.`,`Write what is left, ${100-t}%, as a decimal.`],st:[`100% - ${t}% = ${100-t}% = ${g4(Q(t))}`],w:`You keep ${100-t}% of the price, and ${100-t}% as a decimal is ${g4(Q(t))}.`,m:[[g4(t/100),`That gives you the part taken off, not the part you pay.`],[String(100-t),`Right idea. Now write that percent as a decimal.`]],ck:{how:`sum`,of:`1-${g4(t/100)}`},src:m4.keep}),b4=(e,t,n,r)=>i4(e,1,`easy`,`number`,`${r} costs ${Z(t)}. The price goes up ${n}%. What is the new price?`,h4(t*(1+n/100)),{a:[Z(t*(1+n/100))],cl:[`Up means the price gets bigger.`,`First find ${n}% of ${Z(t)}.`,`Add ${Z(t*n/100)} to ${Z(t)}.`],st:[`${Z(t)} x ${g4(1+n/100)} = ${Z(t*(1+n/100))}`],w:`${n}% of ${Z(t)} is ${Z(t*n/100)}, and going up adds it on.`,m:[[h4(t*Q(n)),`That went down. The price went up.`],[h4(t*n/100),`That is only the amount added.`]],ck:{how:`sum`,of:`${t}*${g4(1+n/100)}`},src:m4.up}),x4=(e,t,n,r)=>{let i=t*(1+n/100),a=i*Q(n);return i4(e,2,`medium`,`number`,`${r} costs ${Z(t)}. The price goes up ${n}%, then down ${n}%. What does it cost now?`,h4(a),{a:[Z(a)],cl:[`The two changes are not the same size in dollars.`,`After going up it costs ${Z(i)}.`,`Now take ${n}% off ${Z(i)}.`],st:[`${Z(t)} x ${g4(1+n/100)} = ${Z(i)}`,`${Z(i)} x ${g4(Q(n))} = ${Z(a)}`],w:`The drop is ${n}% of the bigger price ${Z(i)}, so it takes away more than was added.`,m:[[h4(t),`The drop is ${n}% of ${Z(i)}, not of ${Z(t)}, so it is bigger than the rise.`],[h4(i),`That is after the rise. The drop is still to come.`]],ck:{how:`sum`,of:`${t}*${g4(1+n/100)}*${g4(Q(n))}`},src:m4.back0})},S4=(e,t,n,r,i)=>{let a=Math.abs(r-n)/n*100,o=Math.abs(r-n)/r*100,s=r>n?`rise`:`drop`;return i4(e,3,t,`number`,`${i} goes from ${Z(n)} to ${Z(r)}. What percent did the price ${s}?`,h4(a),{a:[h4(a)+`%`],cl:[`Compare the change with where it started.`,`The change is ${Z(Math.abs(r-n))}.`,`Divide ${h4(Math.abs(r-n))} by ${h4(n)}, then times 100.`],st:[`Change: ${Z(Math.max(n,r))} - ${Z(Math.min(n,r))} = ${Z(Math.abs(r-n))}`,`${h4(Math.abs(r-n))} / ${h4(n)} x 100 = ${h4(a)}%`],w:`You always divide by the old price, because that is what the percent is a part of.`,m:[...Number.isInteger(o)?[[h4(o),`That divides by the new price. Divide by the old one.`]]:[],[h4(Math.abs(r-n)),`That is the change in dollars. Turn it into a percent of the old price.`]],ck:{how:`sum`,of:`${Math.abs(r-n)}/${n}*100`},src:m4.change})},C4=(e,t,n,r,i)=>{let a=n*Q(r);return i4(e,4,t,`number`,`After ${r}% off, ${i} costs ${Z(a)}. What was the price before the sale?`,h4(n),{a:[Z(n)],cl:[`${Z(a)} is only part of the old price.`,`${Z(a)} is ${100-r}% of the old price.`,`Divide ${h4(a)} by ${g4(Q(r))}.`],st:[`Old price x ${g4(Q(r))} = ${Z(a)}`,`${h4(a)} / ${g4(Q(r))} = ${Z(n)}`],w:`The sale price is ${100-r}% of the old one, so dividing by ${g4(Q(r))} undoes the cut.`,m:[[h4(a*(1+r/100)),`That adds ${r}% of the sale price. The cut was ${r}% of the old price, which was bigger.`]],ck:{how:`sum`,of:`${g4(a)}/${g4(Q(r))}`},src:m4.undo})},w4=(e,t,n)=>{let r=100-Q(t)*Q(n)*100;return i4(e,0,`hard`,`number`,`A shop takes ${t}% off, then ${n}% off the new price. What single percent off is that?`,g4(r),{a:[g4(r)+`%`],cl:[`Try it on a price of $100.`,`After the first cut, $100 becomes ${Z(100*Q(t))}.`,`Take ${n}% off ${Z(100*Q(t))}, then see how far below $100 you are.`],st:[`$100 x ${g4(Q(t))} = ${Z(100*Q(t))}`,`${Z(100*Q(t))} x ${g4(Q(n))} = ${Z(100*Q(t)*Q(n))}`,`$100 - ${Z(100*Q(t)*Q(n))} = ${Z(r)}, which is ${g4(r)}%`],w:`The second cut works on a smaller price, so together they take off a bit less than ${t+n}%.`,m:[[String(t+n),`You can't add them. The second percent comes off a smaller price.`],[g4(100-r),`That is the percent you still pay. The question asks how much comes off.`]],ck:{how:`sum`,of:`100-100*${g4(Q(t))}*${g4(Q(n))}`},src:m4.each})},T4=(e,t,n,r,i)=>{let a=t*Q(n),o=a*(1+r/100);return i4(e,1,`hard`,`number`,`${i} is marked ${Z(t)}. You get ${n}% off, then ${r}% tax is added to the new price. What do you pay?`,h4(o),{a:[Z(o)],cl:[`Do the changes one at a time, in order.`,`After the discount it is ${Z(a)}.`,`Now add ${r}% of ${Z(a)}.`],st:[`${Z(t)} x ${g4(Q(n))} = ${Z(a)}`,`${Z(a)} x ${g4(1+r/100)} = ${Z(o)}`],w:`The tax is ${r}% of the discounted price ${Z(a)}, so you multiply by ${g4(Q(n))} and then by ${g4(1+r/100)}.`,m:[[h4(t*(1-(n-r)/100)),`That takes ${n-r}% off in one go. The tax is on ${Z(a)}, not on ${Z(t)}.`],[h4(a),`That is before tax.`]],ck:{how:`sum`,of:`${t}*${g4(Q(n))}*${g4(1+r/100)}`},src:m4.up})},E4=(e,t,n,r,i,a,o,s,c,l=1)=>{let u=a.map(e=>e[0]);return u.splice(l%(u.length+1),0,i),i4(e,t,n,`choice`,r,i,{c:u,cl:o,w:s,src:c,m:a})},e3=[_4(`p1`,`medium`,50,10,10,`game`),v4(`p2`,40,25,`hoodie`),y4(`p3`,30),b4(`p4`,60,5,`A skateboard`),v4(`p5`,80,15,`lamp`),y4(`p6`,8),E4(`p7`,0,`easy`,`A shop takes 20% off, then 20% off again. The second 20% is taken from which price?`,`The price after the first cut`,[[`The first price`,`The first price is gone once the first cut is made.`],[`Both prices added`,`You only ever pay one price at a time.`]],[`Imagine paying at the till step by step.`,`The first price tag has already been changed.`,`Look at the tag as it is right now.`],`Each new percent works on the price as it is now.`,m4.each,2),E4(`p8`,2,`easy`,`A $100 price goes up 10%, then down 10%. Where does it end?`,`A little below $100`,[[`Back at exactly $100`,`The drop is 10% of $110, which is $11, not $10.`],[`A little above $100`,`The drop is bigger in dollars than the rise.`]],[`Work out the price after the rise.`,`It rises to $110.`,`Compare 10% of $110 with 10% of $100.`],`It goes to $110, then loses $11, so it ends at $99.`,m4.back0,0),_4(`p9`,`medium`,200,30,10,`bike`),x4(`p10`,80,25,`A pair of skates`),S4(`p11`,`medium`,40,50,`A ticket`),S4(`p12`,`medium`,80,60,`A backpack`),E4(`p13`,0,`medium`,`Maya says 50% off and then 50% off makes it free. Which reason shows the mistake?`,`The second 50% only takes half of what is left`,[[`50% and 50% together only come to 90%`,`Added up they make 100. The trouble is that you can't add them.`],[`Shops are never allowed to go past 50%`,`That is about shops, not about the math.`],[`The first 50% should come second`,`The order makes no difference here.`]],[`Try it with a $100 price.`,`After the first cut it is $50.`,`Half of $50 is still some money.`],`$100 becomes $50, then $25. There is always half of something left.`,m4.each,2),E4(`p14`,3,`medium`,`A price goes from $20 to $25. Sam works out 5 / 25 x 100 = 20%. What went wrong?`,`He divided by the new price`,[[`He should have divided 25 by 20 and stopped`,`That gives 1.25. You still need the change.`],[`He subtracted the wrong way round`,`The change is $5 either way.`],[`Nothing, 20% is right`,`Check it: 20% of $20 is $4, not $5.`]],[`A percent change is a part of something. A part of what?`,`Look at the bottom of his fraction.`,`The old price was $20.`],`You divide by the old price: 5 / 20 is 25%.`,m4.change,1),C4(`p15`,`hard`,80,25,`a coat`),w4(`p16`,20,25),T4(`p17`,50,20,10,`A helmet`),C4(`p18`,`hard`,120,40,`a drone`),w4(`p19`,10,30),E4(`p20`,2,`hard`,`A price falls 50%. What percent rise brings it back to the start?`,`100%`,[[`50%`,`50% of the smaller price only gets you halfway back.`],[`75%`,`Test it: $50 up 75% is $87.50.`],[`150%`,`Test it: $50 up 150% is $125, which is too far.`]],[`Pick a price and cut it in half.`,`Say it falls from $80 to $40.`,`How much must you add to $40, as a part of $40?`],`From $40 back to $80 you add $40, which is all of the new price again.`,m4.back0,1),E4(`p21`,4,`hard`,`Find the step with the mistake. A bag is $60 after 25% off. 1) It is 75% of the old price. 2) So add 25% of $60. 3) The old price was $75.`,`Step 2`,[[`Step 1`,`That is true: 100% take away 25% is 75%.`],[`Step 3`,`Step 3 follows from the line before it. The slip came earlier.`],[`There is no mistake`,`Check: 25% off $75 is $56.25, not $60.`]],[`Check the final answer by taking 25% off it.`,`25% of the old price is not 25% of $60.`,`To undo a multiply, what should you do?`],`You undo times 0.75 by dividing: $60 / 0.75 = $80.`,m4.undo,1),{..._4(`p22`,`wormhole`,250,20,30,`phone`),ask:`A $250 phone is 20% off, then 30% off the new price, then 10% tax is added. What do you pay?`,answer:`154`,accept:[`$154`],clues:[`Three changes, one at a time.`,`After both cuts it is $140.`,`Add a tenth of $140.`],steps:[`$250 x 0.8 = $200`,`$200 x 0.7 = $140`,`$140 x 1.1 = $154`],why:`Each change multiplies the price you have now: 0.8, then 0.7, then 1.1.`,seconds:120,mistakes:[{answer:`150`,why:`That treats it as 40% off in one go.`},{answer:`140`,why:`That is before the tax.`}],check:{how:`sum`,of:`250*0.8*0.7*1.1`}},i4(`p23`,4,`wormhole`,`number`,`After 20% off and then another 25% off the new price, a guitar costs $180. What was the first price?`,`300`,{a:[`$300`],cl:[`Undo the cuts one at a time.`,`Undo the last cut first: divide by 0.75.`,`That gives $240. Undo the first cut too.`],st:[`$180 / 0.75 = $240`,`$240 / 0.8 = $300`],w:`You kept 0.8 and then 0.75, which is 0.6 of the start, and $180 / 0.6 = $300.`,s:120,m:[[`327.27`,`That treats the cuts as 45% at once.`],[`261`,`That adds the percents back on. Divide to undo a cut.`]],ck:{how:`sum`,of:`180/0.75/0.8`},src:m4.undo})],t3=[_4(`p1`,`medium`,60,10,10,`jacket`),v4(`p2`,60,25,`poster set`),y4(`p3`,45),b4(`p4`,40,5,`A board game`),v4(`p5`,20,15,`cap`),y4(`p6`,4),E4(`p7`,0,`easy`,`A plant grows 10% in May and 10% in June. June's 10% is a part of which height?`,`The height at the end of May`,[[`The height at the start of May`,`By June the plant is already taller.`],[`The height at the end of June`,`That is where it ends, after the change.`]],[`Think about the plant on the first of June.`,`It has already grown once.`,`Use the height it has right before June.`],`Each new percent works on the amount you have now.`,m4.each,1),E4(`p8`,2,`easy`,`A $200 price goes up 50%, then down 50%. Where does it end?`,`Below $200`,[[`At exactly $200`,`The drop is 50% of $300, which is $150.`],[`Above $200`,`It gains $100 and then loses $150.`]],[`Work out the price after the rise.`,`It rises to $300.`,`Compare half of $300 with half of $200.`],`It goes to $300, then loses $150, so it ends at $150.`,m4.back0,2),_4(`p9`,`medium`,300,20,10,`tent`),x4(`p10`,40,50,`A puzzle`),S4(`p11`,`medium`,50,65,`A bus pass`),S4(`p12`,`medium`,50,35,`A kite`),E4(`p13`,0,`medium`,`Leo says 60% off and then 40% off makes it free. Which reason shows the mistake?`,`The 40% only comes off the smaller price`,[[`60% off is more than any shop gives`,`That is about shops, not about the math.`],[`You can't use two sales on one thing`,`Plenty of shops let you. The trouble is with the adding.`],[`You must take the 40% off first`,`The order makes no difference here.`]],[`Try it with a $100 price.`,`After the first cut it is $40.`,`40% of $40 is less than $40.`],`$100 becomes $40, then $24. The second cut only takes part of what is left.`,m4.each,0),E4(`p14`,3,`medium`,`A price goes from $50 to $40. Ana works out 10 / 40 x 100 = 25% drop. What went wrong?`,`She divided by the new price`,[[`She should have added 50 and 40`,`A change is a difference, not a total.`],[`She used the wrong change`,`The change really is $10.`],[`Nothing, 25% is right`,`Check it: 25% of $50 is $12.50, not $10.`]],[`A percent change is a part of something. A part of what?`,`Look at the bottom of her fraction.`,`The old price was $50.`],`You divide by the old price: 10 / 50 is 20%.`,m4.change,2),C4(`p15`,`hard`,60,20,`a scooter helmet`),w4(`p16`,50,20),T4(`p17`,80,25,5,`A tent`),C4(`p18`,`hard`,90,30,`a keyboard`),w4(`p19`,40,10),E4(`p20`,2,`hard`,`A price falls 20%. What percent rise brings it back to the start?`,`25%`,[[`20%`,`20% of the smaller price is not enough to get back.`],[`30%`,`Test it: $80 up 30% is $104, which is too far.`],[`40%`,`Test it: $80 up 40% is $112.`]],[`Test it on $100.`,`After the fall it is $80.`,`How much must you add to $80, as a part of $80?`],`From $80 back to $100 you add $20, and 20 / 80 is a quarter.`,m4.back0,2),E4(`p21`,4,`hard`,`Find the step with the mistake. A game is $45 after 10% off. 1) The old price times 0.9 is $45. 2) So the old price is 45 x 0.9. 3) That is $40.50.`,`Step 2`,[[`Step 1`,`That is true: 10% off means you keep 90%.`],[`Step 3`,`The multiplying is right. The slip came earlier.`],[`There is no mistake`,`The old price can't be lower than the sale price.`]],[`Should the old price be bigger or smaller than $45?`,`The first line is fine.`,`To undo a multiply, what should you do?`],`You undo times 0.9 by dividing: $45 / 0.9 = $50.`,m4.undo,3),{..._4(`p22`,`wormhole`,400,25,10,`laptop`),ask:`A $400 laptop is 25% off, then 10% off the new price, then 10% tax is added. What do you pay?`,answer:`297`,accept:[`$297`],clues:[`Three changes, one at a time.`,`After both cuts it is $270.`,`Add a tenth of $270.`],steps:[`$400 x 0.75 = $300`,`$300 x 0.9 = $270`,`$270 x 1.1 = $297`],why:`Each change multiplies the price you have now: 0.75, then 0.9, then 1.1.`,seconds:120,mistakes:[{answer:`300`,why:`The 10% off and the 10% tax do not cancel out.`},{answer:`270`,why:`That is before the tax.`}],check:{how:`sum`,of:`400*0.75*0.9*1.1`}},i4(`p23`,4,`wormhole`,`number`,`After 50% off and then another 20% off the new price, a drum costs $60. What was the first price?`,`150`,{a:[`$150`],cl:[`Undo the cuts one at a time.`,`Undo the last cut first: divide by 0.8.`,`That gives $75. Undo the first cut too.`],st:[`$60 / 0.8 = $75`,`$75 / 0.5 = $150`],w:`You kept 0.5 and then 0.8, which is 0.4 of the start, and $60 / 0.4 = $150.`,s:120,m:[[`200`,`That treats the cuts as 70% at once.`],[`108`,`That adds the percents back on. Divide to undo a cut.`]],ck:{how:`sum`,of:`60/0.8/0.5`},src:m4.undo})],n3=s4({title:`Percent changes`,level:`middle`,notesText:f4,before:E4(`pb`,0,`medium`,`A $100 jacket is 20% off. Then the store takes 20% off again. What do you think you pay?`,`$64`,[[`$60`,`The second cut is 20% of $80, not of $100.`]],[``,``,``],`The second cut is 20% of $80, not of $100, so $64. Each new percent works on the new price.`,m4.each,1),after:E4(`pa`,0,`medium`,`A $200 console is 10% off. Then the store takes 10% off again. What do you pay?`,`$162`,[[`$160`,`That takes 20% off at once. The second 10% comes off $180.`],[`$180`,`That is after only one cut.`]],[``,``,``],`$200 becomes $180, and 10% of $180 is $18, so you pay $162.`,m4.each,1),lesson:{bigIdea:`A percent is always a part of something. When the price changes, the next percent is a part of the new price.`,comparison:`Like biting a cookie: half of it, then half of what is left. You never eat the same size bite twice.`,cards:[o4(`A $100 jacket is 20% off. Now it costs $80. Then 20% off again.`,`How many dollars does the second cut take off?`,[`$20`,`$16`],`$16`,[`$20 is 20% of $100. But the price is $80 now.`,``],`The store looks at the price tag as it is now. It says $80, so 20% of it is $16.`,`Each new percent works on the new price.`,`Successive percent changes`),o4(`20% off means you still pay 80%. So $50 x 0.8 = $40.`,`A price drops 30%. What do you multiply by?`,[`0.3`,`0.7`,`1.3`],`0.7`,[`0.3 finds the part taken off, not what you pay.`,``,`1.3 makes the price go up.`],`All of the price is 100%. Take 30% away and 70% is left to pay.`,`Off: multiply by what you keep. Up: multiply by 1 plus the rise.`,`The multiplier`),o4(`$100 goes up 10% to $110. Then it goes down 10%.`,`Where does it land?`,[`$100`,`$99`,`$101`],`$99`,[`The drop is 10% of $110, which is $11.`,``,`The drop is bigger than the rise, so it ends below $100.`],`The drop is a part of a bigger price, so it takes away more than the rise added.`,`Up and then down by the same percent does not bring you back.`,`Changes that don't cancel`),o4(`A $40 ticket now costs $50. It went up $10.`,`Which one gives the percent change?`,[`10 / 50`,`10 / 40`,`40 / 50`],`10 / 40`,[`50 is the new price. Compare with where it started.`,``,`That compares the prices. You need the change.`],`The question is how big the change is next to where you started. 10 / 40 is 25%.`,`Percent change = change / old price x 100.`,`Percent change`),o4(`A bag costs $64 after 20% off. So $64 is 80% of the old price.`,`How do you find the old price?`,[`64 x 1.2`,`64 / 0.8`,`64 x 0.8`],`64 / 0.8`,[`20% of $64 is smaller than 20% of the old price.`,``,`That takes off another 20%.`],`The sale multiplied by 0.8. Dividing by 0.8 undoes it, like rewinding.`,`To go backwards, divide by what you kept.`,`Reverse percent`)]},questions:[...e3,...t3.map((e,t)=>a4(e3[t].id,e))]}),r3=`How cells divide
A cell copies all its DNA before it divides, so each new cell gets a full set.
Human body cells have 46 chromosomes. After the copying, each chromosome is two matching halves called chromatids.
Prophase: the chromosomes coil up tight and can be seen.
Metaphase: the chromosomes line up in the middle of the cell.
Anaphase: the matching halves are pulled apart to opposite ends.
Telophase: a new nucleus forms around each set.
Cytokinesis: the rest of the cell splits, and there are two cells.
Threads called spindle fibers do the pulling.
Mitosis makes two cells with the same DNA as the first one. The body uses it to grow and to repair.
Meiosis divides twice and makes four cells with half the chromosomes, for eggs and sperm.
Checkpoints stop a cell that has damaged DNA. When they fail, cells can divide without control, which is cancer.`,i3=r3.split(`
`),a3={copy:i3[1],half:i3[2],pro:i3[3],meta:i3[4],ana:i3[5],telo:i3[6],cyto:i3[7],spin:i3[8],mito:i3[9],meio:i3[10],stop:i3[11]},o3=(e,t,n,r)=>l4(e,0,t,`A ${n} body cell has ${r} chromosomes. It divides by mitosis. How many chromosomes does each new cell have?`,String(r),`${r}*2/2`,[[String(r/2),`Half is for eggs and sperm, which come from meiosis.`],[String(r*2),`The copies are shared between two cells, so nobody keeps double.`]],[`The cell copies its DNA before it splits.`,`Each new cell gets one full set.`,`Double the number, then share it between two cells.`],`The DNA is copied first, so both new cells get all ${r}.`,a3.copy,[`Copy: ${r} x 2 = ${r*2}`,`Share between 2 cells: ${r*2} / 2 = ${r}`]),s3=(e,t,n,r,i,a,o)=>l4(e,2,t,n,String(r*2),`${r}*2`,[[String(r),`That counts chromosomes. Each one is two halves now.`],[String(r/2),`Copying makes more, not fewer.`]],i,a,a3.half,o),c3=(e,t,n)=>l4(e,3,`medium`,`A ${t} body cell has ${n} chromosomes. How many are in a ${t} egg cell?`,String(n/2),`${n}/2`,[[String(n),`That would be mitosis. Eggs come from meiosis.`],[String(n*2),`Eggs carry fewer chromosomes, not more.`]],[`Eggs are not made by mitosis.`,`Meiosis leaves half the number.`,`Cut ${n} in half.`],`Eggs come from meiosis, which leaves half: ${n} / 2 = ${n/2}.`,a3.meio),l3=(e,t,n,r)=>l4(e,3,`hard`,`A ${t} egg cell has ${r} chromosomes. How many does a ${t} ${n} cell have?`,String(r*2),`${r}*2`,[[String(r),`A ${n} cell comes from mitosis and has the full number.`],[String(r/2),`The egg is the one with half.`]],[`Eggs come from meiosis. A ${n} cell does not.`,`An egg has half of a body cell's number.`,`Undo the halving.`],`An egg has half, so a body cell has ${r} x 2 = ${r*2}.`,a3.meio),u3=(e,t,n)=>l4(e,3,`hard`,`One cell divides by mitosis. Every new cell divides again, for ${t} rounds in all. How many cells are there?`,String(2**t),`2^${t}`,[[String(n),`That adds 2 each round. Every cell divides, so the number doubles.`],[String(2**(t-1)),`One round short. Double it once more.`]],[`Every cell in the group divides, not only the first one.`,`The number doubles each round.`,`Multiply 2 by itself, ${t} times.`],`Each round doubles the cells, so ${t} rounds give ${Array(t).fill(2).join(` x `)} = ${2**t}.`,a3.mito),d3=(e,t,n)=>l4(e,3,`hard`,t,String(n*2),`${n}+${n}`,[[String(n),`That is what really happens, because meiosis halves the number first.`],[String(n/2),`That is what one real egg carries.`]],[`Mitosis keeps the full number.`,`Egg and sperm would each carry ${n}.`,`Add ${n} and ${n}.`],`Without halving, egg and sperm bring ${n} each, which makes ${n*2}. That is why meiosis halves first.`,a3.meio),f3=(e,t,n)=>l4(e,3,`wormhole`,`A ${t} cell with ${n} chromosomes goes through meiosis. Count the chromosomes in all the cells it makes, added together. How many?`,String(n*2),`4*${n}/2`,[[String(n),`That is two of the new cells. Meiosis makes four.`],[String(n/2),`That is one of the new cells.`]],[`Count the new cells first.`,`Each new cell has half of ${n}.`,`Four cells with ${n/2} each.`],`Four cells with ${n/2} each make ${n*2}. It matches, because ${n} were copied to ${n*2} at the start.`,a3.meio,[`Half of ${n} is ${n/2}`,`4 x ${n/2} = ${n*2}`]),p3=(e,t,n)=>l4(e,2,`wormhole`,`A ${t} cell has ${n} chromosomes before it divides by mitosis. In anaphase, how many chromatids are pulled to each end?`,String(n),`${n}*2/2`,[[String(n*2),`That is all of them. They go to two ends.`],[String(n/2),`Start from the copied number, not the first one.`]],[`Count the halves after copying.`,`There are ${n*2} chromatids in all.`,`Share them between two ends.`],`Copying gives ${n*2} chromatids, and half go to each end, which is ${n}.`,a3.ana,[`${n} x 2 = ${n*2} chromatids`,`${n*2} / 2 = ${n} to each end`]),m3=[c4(`c1`,1,`easy`,`The chromosomes line up in the middle of the cell. Which phase is this?`,`metaphase`,[],[[`anaphase`,`In anaphase they are already being pulled apart.`],[`prophase`,`In prophase they are still packing up.`],[`telophase`,`By then each set is getting its own nucleus.`]],[`It comes right after they coil up.`,`It is the second of the four phases.`,`It starts with "meta".`],`Meta for middle: in metaphase they line up in the middle.`,a3.meta),o3(`c2`,`easy`,`mouse`,40),X(`c3`,0,`easy`,`What must a cell do before it divides?`,`Copy all its DNA`,[[`Build a second nucleus`,`New nuclei form near the end, in telophase.`],[`Let go of half its chromosomes`,`Then the new cells would be missing instructions.`],[`Find another cell to join`,`Dividing starts with one cell, not two.`]],[`Two new cells will both need instructions.`,`Think of a recipe that two kitchens need.`,`The instructions are in the chromosomes.`],`Both new cells need the full set of instructions, so it is copied first.`,a3.copy,2),c4(`c4`,2,`easy`,`After the copying, a chromosome is two matching halves. What is one half called?`,`chromatid`,[`sister chromatid`],[[`chromosome`,`That is the whole thing, both halves together.`],[`nucleus`,`That is the part of the cell that holds the DNA.`]],[`The word looks a lot like chromosome.`,`It starts with "chroma".`,`It ends with "tid".`],`One copied chromosome is two chromatids held together.`,a3.half),X(`c5`,1,`easy`,`Which of these happens first in mitosis?`,`The chromosomes coil up tight`,[[`They line up in the middle`,`They have to pack up before they can line up.`],[`A new nucleus forms`,`That is the last phase, telophase.`],[`The halves are pulled apart`,`They have to be lined up first.`]],[`Think about packing before a trip.`,`Loose threads would get tangled.`,`It is what happens in prophase.`],`Prophase comes first: long loose DNA packs up so it can be moved.`,a3.pro,3),l4(`c6`,3,`easy`,`How many cells does one cell turn into after meiosis?`,`4`,``,[[`2`,`Two is mitosis. Meiosis divides one more time.`],[`8`,`It divides twice, not three times.`]],[`It is more than mitosis makes.`,`The cell divides twice.`,`One becomes two, and then each of those divides again.`],`Meiosis divides twice, so one cell becomes two and then four.`,a3.meio),c4(`c7`,4,`easy`,`What illness is it when cells divide without control?`,`cancer`,[],[[`mitosis`,`Mitosis is the normal way cells divide.`],[`meiosis`,`Meiosis makes eggs and sperm. It is not an illness.`]],[`It can happen when the checks fail.`,`It is named in the last line of the notes.`,`Six letters, starting with c.`],`When checkpoints fail, damaged cells keep dividing, and that is cancer.`,a3.stop),s3(`c8`,`medium`,`A cell with 12 chromosomes has just copied its DNA. How many chromatids does it have?`,12,[`Each copied chromosome has matching halves.`,`There are two halves in each one.`,`Work out 12 x 2.`],`Each of the 12 chromosomes is now two halves, so 12 x 2 = 24.`,[`2 chromatids in each chromosome`,`12 x 2 = 24`]),c4(`c9`,1,`medium`,`Under a microscope, the matching halves are on their way to opposite ends of a cell. Which phase are you seeing?`,`anaphase`,[],[[`telophase`,`By telophase they have already arrived.`],[`metaphase`,`In metaphase they are still in the middle.`],[`cytokinesis`,`That is when the whole cell splits, later on.`]],[`They have already left the middle.`,`It comes after metaphase.`,`It starts with "ana".`],`Halves moving apart means anaphase. A for apart.`,a3.ana),X(`c10`,3,`medium`,`You scrape your knee. How does your skin fill the gap?`,`Skin cells divide by mitosis`,[[`Skin cells divide by meiosis`,`Meiosis is only for eggs and sperm.`],[`Egg cells turn into skin`,`Eggs don't repair skin. Skin cells do.`],[`Old skin cells stretch over it`,`Repair makes new cells.`]],[`Repair needs new cells that match the old ones.`,`One kind of dividing makes matching cells.`,`It is not the kind for eggs and sperm.`],`Repair needs matching cells, and mitosis makes cells with the same DNA.`,a3.mito,0),X(`c11`,2,`medium`,`A drug stops spindle fibers from working. What can't the cell do?`,`Move the chromatids to opposite ends`,[[`Copy its DNA`,`Copying happens earlier and doesn't use these threads.`],[`Coil up its chromosomes`,`Coiling is packing. The threads do the pulling.`],[`Keep its DNA inside the cell`,`The DNA stays. It just can't be pulled.`]],[`Think about what those threads are for.`,`They work like ropes.`,`It is the job done in anaphase.`],`Spindle fibers do the pulling, so without them the halves stay put.`,a3.spin,2),c3(`c12`,`horse`,64),c4(`c13`,1,`medium`,`The new nuclei are done, but the two new cells are still joined. What is the last step called?`,`cytokinesis`,[],[[`telophase`,`Telophase built the nuclei. One step is left.`],[`mitosis`,`That is the name for all the phases together.`],[`anaphase`,`That was earlier, when the halves moved apart.`]],[`It comes after telophase.`,`Its name starts like cytoplasm, the filling of the cell.`,`It starts with "cyto".`],`Cytokinesis splits the rest of the cell, so you end with two cells.`,a3.cyto),c4(`c14`,4,`medium`,`Sunlight damages the DNA in a skin cell. What should stop that cell from dividing?`,`checkpoints`,[`checkpoint`,`a cell cycle checkpoint`],[[`spindle fibers`,`They pull chromatids. They don't look for damage.`],[`cancer`,`That is what can happen when the stop doesn't work.`],[`mitosis`,`That is the dividing itself.`]],[`The cell has its own safety stops.`,`Think of a place where a guard looks at you before you pass.`,`The word starts with "check".`],`Checkpoints look for damage and hold the cell back.`,a3.stop),s3(`c15`,`hard`,`A fruit fly body cell has 8 chromosomes. How many chromatids are in the cell at metaphase?`,8,[`Metaphase comes after the copying.`,`The halves haven't been pulled apart yet.`,`Each chromosome still has both halves.`],`At metaphase the copies are made but not yet split, so 8 x 2 = 16.`,[`Copying is done before mitosis starts`,`At metaphase the halves are still together`,`8 x 2 = 16`]),u3(`c16`,3,6),l3(`c17`,`chimpanzee`,`skin`,24),X(`c18`,3,`hard`,`You find four new cells, each with half the usual chromosomes. What just happened, and where?`,`Meiosis, where eggs or sperm are made`,[[`Mitosis, in healing skin`,`Mitosis makes two cells with full sets.`],[`Meiosis, in healing skin`,`Right process, wrong place. Skin heals by mitosis.`],[`Mitosis, where eggs or sperm are made`,`Right place, wrong process. Mitosis would leave full sets.`]],[`Count the cells, then look at the chromosomes.`,`Which process divides twice?`,`Half a set is useful only when two cells will join.`],`Four cells with half sets means meiosis, and the body only does that for eggs and sperm.`,a3.meio,3),X(`c19`,0,`hard`,`Find the step with the mistake. Mitosis: 1) The DNA is copied. 2) The chromosomes line up. 3) The halves are pulled apart. 4) Each new cell gets half the usual chromosomes.`,`Step 4`,[[`Step 1`,`True. Copying always comes first.`],[`Step 2`,`True. That is metaphase.`],[`Step 3`,`True. That is anaphase.`]],[`Compare it with the before question.`,`What was the copying for?`,`One step describes meiosis.`],`Each new cell gets a full set, because the DNA was copied first.`,a3.mito,3),c4(`c20`,1,`hard`,`A cell is frozen right after its chromosomes line up. Which phase was about to start?`,`anaphase`,[],[[`metaphase`,`Lining up is metaphase, and it is already done.`],[`telophase`,`One phase comes before that one.`],[`prophase`,`That one came first.`]],[`Name the phase it is in now.`,`It is in metaphase. What comes after that?`,`Next, the halves are pulled apart.`],`Lining up is metaphase, and the next phase pulls the halves apart.`,a3.ana),d3(`c21`,`Human body cells have 46 chromosomes. If eggs and sperm were made by mitosis, how many would a baby's cells have?`,46),f3(`c22`,`horse`,64),p3(`c23`,`human`,46)],h3=[c4(``,1,`easy`,`The matching halves are pulled apart to opposite ends of the cell. Which phase is this?`,`anaphase`,[],[[`metaphase`,`In metaphase they are still lined up in the middle.`],[`telophase`,`By then they have arrived and get a new nucleus.`],[`prophase`,`In prophase they are only packing up.`]],[`It comes right after they line up.`,`It is the third of the four phases.`,`It starts with "ana".`],`A for apart: in anaphase the halves move apart.`,a3.ana),o3(``,`easy`,`cow`,60),X(``,0,`easy`,`Why does a cell copy its DNA before it divides?`,`So each new cell gets a full set`,[[`So the cell has more energy`,`DNA is instructions, not fuel.`],[`So one new cell gets twice as much`,`Both new cells get the same amount.`],[`So the old copy can be thrown away`,`Nothing is thrown away. Both copies are used.`]],[`Count how many cells there will be.`,`Both of them need instructions.`,`Think about what would be missing without copying.`],`Two cells need two sets of instructions, so the DNA is doubled first.`,a3.copy,0),c4(``,2,`easy`,`What are the threads that pull the chromatids apart called?`,`spindle fibers`,[`spindle`,`spindle fibres`,`spindle fiber`,`fibers`],[[`chromatids`,`Those are the halves being pulled.`],[`chromosomes`,`Those are what gets moved, not the ropes.`]],[`They work like ropes.`,`Two words. The second one means threads.`,`The first word starts with "spin".`],`Spindle fibers hook on and pull the halves to opposite ends.`,a3.spin),X(``,1,`easy`,`Which of these happens last in mitosis?`,`A new nucleus forms around each set`,[[`The chromosomes coil up`,`That is the very first phase.`],[`The halves are pulled apart`,`One phase still comes after that.`],[`They line up in the middle`,`That is the second phase.`]],[`Think about unpacking after a trip.`,`By now there are two sets, one at each end.`,`It is what happens in telophase.`],`Telophase is last: each set gets its own nucleus again.`,a3.telo,1),l4(``,3,`easy`,`How many cells does one cell turn into after one mitosis?`,`2`,``,[[`4`,`Four is meiosis, which divides twice.`],[`1`,`The point is to end up with more cells.`]],[`It is fewer than meiosis makes.`,`The cell divides only once.`,`One cell splits down the middle, one time.`],`Mitosis divides once, so one cell becomes two matching cells.`,a3.mito),c4(``,4,`easy`,`What are the stops that hold back a cell with damaged DNA called?`,`checkpoints`,[`checkpoint`],[[`spindle fibers`,`Those pull chromatids apart.`],[`phases`,`Phases are the steps. These are the safety stops.`]],[`Think of a place where someone looks at your ticket.`,`It is one long word made of two short ones.`,`It starts with "check".`],`Checkpoints are safety stops that look for damage.`,a3.stop),s3(``,`medium`,`A cell with 20 chromosomes has just copied its DNA. How many chromatids does it have?`,20,[`Each copied chromosome has matching halves.`,`There are two halves in each one.`,`Work out 20 x 2.`],`Each of the 20 chromosomes is now two halves, so 20 x 2 = 40.`,[`2 chromatids in each chromosome`,`20 x 2 = 40`]),c4(``,1,`medium`,`Under a microscope, two new nuclei are forming inside one long cell. Which phase are you seeing?`,`telophase`,[],[[`cytokinesis`,`That comes next, when the cell itself splits.`],[`anaphase`,`In anaphase the halves are still moving.`],[`prophase`,`In prophase there is only one group.`]],[`The halves have already arrived.`,`It is the last of the four phases.`,`It starts with "telo".`],`New nuclei forming means telophase, the last phase.`,a3.telo),X(``,3,`medium`,`A young root is getting longer. Which process adds the new cells?`,`Mitosis, which makes matching cells`,[[`Meiosis, which halves the chromosomes`,`That is for making eggs and sperm, not roots.`],[`Copying DNA without dividing`,`That gives more DNA but no new cell.`],[`Losing damaged cells at checkpoints`,`That stops cells. It doesn't add any.`]],[`Growing needs more of the same cells.`,`The new cells need full sets.`,`One kind of dividing is for growth and repair.`],`Growth needs more of the same cell, and that is mitosis.`,a3.mito,2),X(``,0,`medium`,`A cell splits without copying its DNA first. What is wrong with the new cells?`,`Each one is missing instructions`,[[`They have too much DNA`,`Nothing was added, so there can't be extra.`],[`Nothing, the DNA grows back`,`DNA only doubles when a cell copies it.`],[`They can't be seen`,`You could see them. They just wouldn't work well.`]],[`One set of DNA is shared between two cells.`,`Neither cell can have it all.`,`DNA is what tells a cell what to do.`],`One set shared by two cells leaves both without a full set.`,a3.copy,1),c3(``,`cat`,38),c4(``,1,`medium`,`A cell finishes telophase but never splits in two. Which step did it skip?`,`cytokinesis`,[],[[`anaphase`,`That was done. The sets are already apart.`],[`mitosis`,`That is the name for all the phases together.`],[`metaphase`,`That happened long before telophase.`]],[`The nuclei are fine. The rest of the cell is not.`,`It is the step after the four phases.`,`It starts with "cyto".`],`Cytokinesis is the step that splits the rest of the cell.`,a3.cyto),c4(``,4,`medium`,`A cell with broken DNA divides again and again. Which safety stops failed?`,`checkpoints`,[`checkpoint`,`its checkpoints`],[[`spindle fibers`,`They worked fine. The cell did divide.`],[`chromatids`,`Those are halves of a copied chromosome.`]],[`They should have noticed the damage.`,`Think of a guard who waved the cell through.`,`The word starts with "check".`],`Checkpoints should have held the cell back.`,a3.stop),s3(``,`hard`,`A pea plant cell has 14 chromosomes. How many chromatids are in the cell at prophase?`,14,[`Prophase comes after the copying.`,`The halves are still held together.`,`Each chromosome has both halves.`],`By prophase the copies are made and still joined, so 14 x 2 = 28.`,[`Copying is done before mitosis starts`,`At prophase the halves are still together`,`14 x 2 = 28`]),u3(``,5,10),l3(``,`edible frog`,`muscle`,13),X(``,3,`hard`,`You find two new cells with the same full set of chromosomes as the cell they came from. What happened, and where?`,`Mitosis, in growing bone`,[[`Meiosis, in growing bone`,`Right place, wrong process. Meiosis halves the set.`],[`Meiosis, where sperm are made`,`That would give four cells with half sets.`],[`Mitosis, where the DNA was not copied`,`Without copying, the sets would not be full.`]],[`Count the cells, then look at the chromosomes.`,`Which process keeps the full set?`,`Growth needs matching cells.`],`Two matching cells means mitosis, and bodies use it to grow.`,a3.mito,0),X(``,1,`hard`,`Find the mistake. Mitosis: 1) The chromosomes coil up. 2) The halves are pulled apart. 3) The chromosomes line up. 4) A new nucleus forms around each set.`,`Steps 2 and 3 are swapped`,[[`Step 1 belongs at the end`,`Coiling up is first. It is prophase.`],[`Step 4 belongs at the start`,`New nuclei come last. That is telophase.`],[`Nothing is wrong`,`Check the middle. Can they be pulled apart before they line up?`]],[`Say the four phases in order.`,`Prophase and telophase are in the right place.`,`Look at the two in the middle.`],`They line up in metaphase before the halves are pulled apart in anaphase.`,a3.meta,2),c4(``,1,`hard`,`A cell is frozen right after the halves reach opposite ends. Which phase was about to start?`,`telophase`,[],[[`anaphase`,`Moving apart is anaphase, and it is already done.`],[`cytokinesis`,`One phase comes before that.`],[`metaphase`,`That one came earlier.`]],[`Name the phase it just finished.`,`It just finished anaphase. What comes after that?`,`Next, a new nucleus forms around each set.`],`Anaphase is done, and next each set gets its nucleus.`,a3.telo),d3(``,`Mouse body cells have 40 chromosomes. If mouse eggs and sperm were made by mitosis, how many would a baby mouse's cells have?`,40),f3(``,`pea plant`,14),p3(``,`cow`,60)],g3=s4({title:`How cells divide`,level:`middle`,notesText:r3,before:X(`cb`,0,`medium`,`A skin cell has 46 chromosomes. It splits into two cells. How many does each new cell get?`,`46`,[[`23`,`It would be 23 if nothing was copied first.`]],[``,``,``],`The cell copies all its DNA first. So both new cells get a full 46.`,a3.copy,1),after:X(`ca`,0,`medium`,`A dog's skin cell has 78 chromosomes. It splits into two cells. How many does each new cell get?`,`78`,[[`39`,`That would be half a set. The DNA was copied first.`],[`156`,`That is the copied total, shared between two cells.`]],[``,``,``],`78 are copied to make 156, and each new cell gets 78.`,a3.copy,2),lesson:{bigIdea:`A cell copies everything first, and only then splits. That way both new cells have the full set of instructions.`,comparison:`It is like copying your whole recipe book before you give one to a friend. You both can still cook everything.`,cards:[o4(`Two kitchens need the same recipe book, but there is only one book.`,`What should happen before the kitchens split up?`,[`Tear the book in half`,`Copy the whole book`,`Write new recipes later`],`Copy the whole book`,[`Then each kitchen is missing half the recipes.`,``,`Nobody would know what to cook until then.`],`Now both kitchens have every recipe. A cell does the same with its DNA.`,`Copy first, then split.`,`DNA replication`),o4(`First the chromosomes pack up. Then they line up in the middle.`,`What happens next?`,[`The halves are pulled apart`,`A new nucleus forms`,`They unpack again`],`The halves are pulled apart`,[``,`Not yet. There must be two groups first.`,`They unpack only when the trip is over.`],`Lining up makes it easy to send one half each way. Then a nucleus forms around each group.`,`Pack, line up, pull apart, rebuild.`,`prophase, metaphase, anaphase, telophase`),o4(`A copied chromosome looks like an X. The X is two matching halves.`,`Where should the two halves go?`,[`Both to the same end`,`One to each end`,`Both stay in the middle`],`One to each end`,[`Then one new cell gets two and the other gets none.`,``,`Then nothing gets shared out.`],`One half each way gives both ends the same set. Thin threads do the pulling.`,`One half to each end, every time.`,`chromatids, pulled by spindle fibers`),o4(`A baby starts when an egg and a sperm join and add their chromosomes together.`,`So how many should an egg carry?`,[`A full set`,`Half a set`,`No chromosomes`],`Half a set`,[`Then the baby would have two full sets, and the number would keep doubling.`,``,`Then the mother would pass on nothing.`],`Half plus half makes one full set. So eggs and sperm need a special kind of dividing.`,`Mitosis: two matching cells. Meiosis: four cells with half.`,`mitosis and meiosis`),o4(`A cell notices that its DNA is damaged.`,`What is the safe thing to do?`,[`Divide faster`,`Stop and don't divide`,`Hide the damage`],`Stop and don't divide`,[`Then two cells would have the damage.`,``,`Then every new cell would carry it too.`],`Dividing would copy the damage. If the stops fail, cells can divide without control. That is cancer.`,`Check before you copy.`,`checkpoints`)]},questions:d4(m3,h3)}),_3=`Why World War One started
World War One started in 1914.
Europe was split into two groups of allies. Germany and Austria-Hungary were on one side. France, Russia and Britain were on the other.
An alliance is a promise to help each other in a war.
Three forces had been building for years.
Militarism is building bigger and bigger armies and navies. Britain and Germany raced to build battleships.
Nationalism is strong pride in your own people, and wanting them to have their own country.
Imperialism is taking over other lands for trade and power.
The spark: on June 28, 1914, Archduke Franz Ferdinand was shot in Sarajevo. He was the heir to the throne of Austria-Hungary.
On July 28, Austria-Hungary declared war on Serbia.
Russia got its army ready to help Serbia. Germany declared war on Russia on August 1, and on France on August 3.
On August 4, German soldiers marched into Belgium on their way to France. Britain had promised to protect Belgium, so it declared war on Germany that day.
One shooting did not make a world war by itself. The alliances spread it.`,v3=_3.split(`
`),$={year:v3[1],sides:v3[2],ally:v3[3],mil:v3[5],nat:v3[6],imp:v3[7],spark:v3[8],serbia:v3[9],russia:v3[10],belg:v3[11],sum:v3[12]},y3=[c4(`w1`,0,`easy`,`What do you call a promise between countries to help each other in a war?`,`alliance`,[`an alliance`,`military alliance`],[[`militarism`,`That is building up armies. This is a promise.`],[`nationalism`,`That is pride in your own people.`]],[`It is a kind of teamwork on paper.`,`The countries in one are called allies.`,`It starts with "all" and has eight letters.`],`An alliance ties countries together, so one country's war can become everyone's.`,$.ally),l4(`w2`,1,`easy`,`In which year did World War One start?`,`1914`,``,[[`1918`,`That is the year it ended.`],[`1939`,`That is when World War Two started.`]],[`It is early in the 1900s.`,`It ended in 1918, after about four years.`,`Go back four years from 1918.`],`The shooting and the first declarations of war all came in the summer of 1914.`,$.year),X(`w3`,1,`easy`,`What was the spark that set the war off?`,`The shooting of Archduke Franz Ferdinand`,[[`A German attack on British ships`,`The two navies were rivals, but that is not how it began.`],[`Russia taking over Serbia`,`Russia was helping Serbia, not taking it.`]],[`It happened on one day in June.`,`It happened in the city of Sarajevo.`,`It was about the heir to a throne.`],`The heir to Austria-Hungary was shot on June 28, and everything else followed from that quarrel.`,$.spark,2),c4(`w4`,3,`easy`,`What is building bigger and bigger armies and navies called?`,`militarism`,[],[[`nationalism`,`That one is about pride in your people.`],[`imperialism`,`That one is about taking over other lands.`],[`alliance`,`That is a promise between countries.`]],[`It ends in "ism", like the other two forces.`,`Think of the word for things to do with soldiers.`,`It starts with "milit".`],`Militarism comes from "military". Big armies make war feel easier to start.`,$.mil),c4(`w5`,2,`easy`,`Which country did Austria-Hungary declare war on first?`,`Serbia`,[],[[`Russia`,`Russia came in afterwards, to help.`],[`Germany`,`Germany was on the same side as Austria-Hungary.`],[`Belgium`,`Belgium came in a week later.`]],[`It is a small country, not one of the big powers.`,`Russia got its army ready to help it.`,`It starts with "Ser".`],`Austria-Hungary blamed Serbia for the shooting and declared war on July 28.`,$.serbia),X(`w6`,0,`easy`,`Which countries were on the same side in 1914?`,`France, Russia and Britain`,[[`Germany, France and Russia`,`Germany declared war on both of those.`],[`Britain, Germany and Austria-Hungary`,`Britain went to war against Germany.`]],[`Germany had one big partner here.`,`Austria-Hungary was on Germany's side.`,`Look for the group without Germany in it.`],`Three countries stood against Germany and Austria-Hungary.`,$.sides,0),X(`w7`,2,`easy`,`Why did Britain declare war on Germany?`,`Germany marched into Belgium`,[[`Franz Ferdinand was British`,`He was heir to the throne of Austria-Hungary.`],[`Austria-Hungary attacked Britain`,`Austria-Hungary was busy with Serbia.`]],[`It was about keeping a promise.`,`The promise was to protect a small country.`,`It happened on August 4.`],`Britain had promised to protect Belgium, and Germany had just gone in.`,$.belg,1),X(`w8`,0,`medium`,`Three made-up countries, Redland, Blueland and Pinkland, promise to help each other. Goldland attacks Redland. Who should join in?`,`Blueland and Pinkland`,[[`Only the one closest to Redland`,`The promise doesn't depend on distance.`],[`Nobody, it is Redland's problem`,`That is how it would go with no promise.`],[`Goldland's neighbors`,`Being a neighbor is not a promise.`]],[`Who made a promise to whom?`,`Every member of the group promised the same thing.`,`Redland has two partners.`],`All three made the promise, so an attack on one pulls in the other two.`,$.ally,1),l4(`w9`,2,`medium`,`Franz Ferdinand was shot on June 28. Austria-Hungary declared war on July 28. How many days is that?`,`30`,`30-28+28`,[[`31`,`July has 31 days, but you are crossing the end of June.`],[`28`,`Don't forget the last days of June.`]],[`It is about a month. June is one of the shorter ones.`,`After June 28 there are 2 days left in June.`,`Then add the days of July, up to the 28th.`],`Two days are left in June and 28 more pass in July. The war did not start overnight.`,$.serbia,[`June 28 to June 30: 2 days`,`July 1 to July 28: 28 days`,`2 + 28 = 30`]),c4(`w10`,3,`medium`,`A crowd shouts that their people are the greatest and must have a country of their own. Which force is this?`,`nationalism`,[],[[`militarism`,`No armies here, only pride.`],[`imperialism`,`They want their own land, not somebody else's.`]],[`It is one of the three words that end in "ism".`,`It is the one about pride.`,`It starts with the word for a country and its people.`],`Pride in your people plus wanting your own country is nationalism.`,$.nat),c4(`w11`,2,`medium`,`Which country got its army ready to help Serbia, and then had Germany declare war on it?`,`Russia`,[],[[`France`,`France came two days later.`],[`Britain`,`Britain came in last, over Belgium.`],[`Serbia`,`Serbia was the one being helped.`]],[`It was on the side of Serbia.`,`It is the biggest country on the map.`,`Germany declared war on it on August 1.`],`Russia got ready to help Serbia, so Germany declared war on Russia.`,$.russia),X(`w12`,1,`medium`,`One match lands in dry grass and a whole field burns. In the story of 1914, what is the dry grass?`,`The alliances and the big armies`,[[`The shooting in Sarajevo`,`That is the match. It was quick and small.`],[`The march into Belgium`,`By then the fire was already spreading.`]],[`The grass was there before the match.`,`It is what let the fire spread.`,`Think of what had been building for years.`],`The alliances and armies were there for years. They let one small fire spread.`,$.sum,0),c4(`w13`,3,`medium`,`Two empires both want to take over the same far-off land for its trade. Which force is this?`,`imperialism`,[],[[`nationalism`,`That is about your own people. This is about other people's land.`],[`militarism`,`They might need armies, but the aim here is land and trade.`]],[`It is one of the three words that end in "ism".`,`Look for another word hiding at its start.`,`It sounds like "empire".`],`Taking over other lands for trade and power is imperialism.`,$.imp),X(`w14`,2,`medium`,`Imagine that Russia had stayed home. Which step is most likely to change?`,`Germany declares war on Russia`,[[`Franz Ferdinand is shot`,`That was a month earlier.`],[`Austria-Hungary declares war on Serbia`,`That had already happened when Russia got ready.`]],[`A change can't reach back in time.`,`Put the three steps in order first.`,`Which one was an answer to Russia?`],`Germany declared war because Russia got its army ready. The other two came before.`,$.russia,2),l4(`w15`,2,`hard`,`Austria-Hungary declared war on July 28. Britain joined on August 4. How many days did it take? July has 31 days.`,`7`,`31-28+4`,[[`24`,`You can't take 4 from 28 across two months.`],[`4`,`Don't forget the days left in July.`],[`32`,`You added the dates. Count the days between them.`]],[`Count to the end of July first.`,`July 28 to July 31 is 3 days.`,`Then add the days of August.`],`Three days in July and four in August. In one week the promises pulled in most of the big powers.`,$.belg,[`July 28 to July 31: 3 days`,`August 1 to August 4: 4 days`,`3 + 4 = 7`]),X(`w16`,2,`hard`,`Find the mistake in this order. 1) Franz Ferdinand is shot. 2) Germany marches into Belgium. 3) Austria-Hungary declares war on Serbia. 4) Britain joins.`,`Step 2 comes too early`,[[`Step 1 comes too early`,`The shooting really was the first step.`],[`Step 4 comes too early`,`Britain joined at the end, so that one fits.`],[`Nothing is wrong`,`Look at Belgium. Why was Germany already marching?`]],[`Which step was an answer to which?`,`The first war was between Austria-Hungary and Serbia.`,`Belgium and Britain happened on the same day.`],`Austria-Hungary and Serbia came first, on July 28. Belgium was a week later.`,$.belg,3),l4(`w17`,0,`hard`,`A and B are allies. C and D are allies. D and E are allies too. A attacks C, and everyone keeps every promise. How many countries end up at war?`,`5`,`2+1+1+1`,[[`2`,`That is only A and C. Now follow the promises.`],[`4`,`Close. D is at war now, so who promised to help D?`],[`3`,`Follow both sides. Each one has a partner.`]],[`Start with the two that fight.`,`A brings in B, and C brings in D.`,`Now D is at war. Does D have another friend?`],`A brings B. C brings D, and D brings E. Promises can chain, which is how 1914 spread.`,$.ally,[`A and C fight: 2`,`B helps A, D helps C: 4`,`E helps D: 5`]),c4(`w18`,2,`hard`,`Germany had no quarrel with Belgium. Which country was its army trying to get to?`,`France`,[],[[`Britain`,`Britain is across the sea. It joined because of the march.`],[`Russia`,`Russia is the other way, to the east.`],[`Serbia`,`Austria-Hungary was fighting there, far to the south.`]],[`Belgium was only the way through.`,`It is Belgium's neighbor.`,`Germany had declared war on it the day before, on August 3.`],`Belgium was the way in. Marching through it is what brought Britain into the war.`,$.belg),X(`w19`,1,`hard`,`Someone says, "One shooting caused World War One." What is the fairest reply?`,`It started things, then alliances spread them`,[[`True, without that day nothing was wrong`,`Then why did Britain and France end up fighting?`],[`False, the shooting had no part in it`,`It started the quarrel with Serbia, so it had a part.`],[`False, the war had already begun`,`The first war was declared a month after the shooting.`]],[`The match and the grass both matter.`,`What did the shooting do, and what did it not do?`,`Look for the answer with two parts.`],`A spark needs something to burn. The shooting started a quarrel, and the promises made it huge.`,$.sum,1),l4(`w20`,2,`hard`,`How many days were there from the shooting on June 28 to Britain joining on August 4? June has 30 days and July has 31.`,`37`,`30-28+31+4`,[[`35`,`Don't forget the last 2 days of June.`],[`33`,`Check July. It has 31 days.`],[`7`,`That is from July 28. Start at the shooting.`],[`30`,`That is only up to July 28.`]],[`Split it into June, July and August.`,`There are 2 days left in June.`,`All of July is 31. Then add 4 more.`],`2 days in June, 31 in July and 4 in August. It took just over five weeks.`,$.belg,[`June: 30 - 28 = 2`,`July: 31`,`August: 4`,`2 + 31 + 4 = 37`]),X(`w21`,0,`hard`,`Imagine 1914 with the same shooting but no alliances anywhere. What is most likely?`,`A smaller war between two countries`,[[`No quarrel at all`,`The shooting still happened, so the quarrel is still there.`],[`The same war, just as fast`,`Without promises, who would have to join?`],[`Britain and France fight each other`,`Nothing in this story sets those two against each other.`]],[`What is still there, and what is gone?`,`The quarrel is still there. The promises are gone.`,`Who is left with a reason to fight?`],`Austria-Hungary and Serbia still have a quarrel, but nobody else has promised to join.`,$.sum,2),c4(`w22`,2,`wormhole`,`Take away one promise, and Britain loses the reason these notes give for joining on August 4. Which country was that promise about?`,`Belgium`,[],[[`France`,`France was on Britain's side, but that is not the reason the notes give.`],[`Serbia`,`That was the country Russia was helping.`]],[`It was a small country.`,`It lay between two big enemies.`,`Soldiers went through it.`],`Britain had promised to protect Belgium, so the march through it brought Britain in.`,$.belg),l4(`w23`,0,`wormhole`,`Countries A, B, C, D, E, F, G and H stand in a line. Each one is allied with the countries next to it. A stranger, Z, attacks D. Everyone keeps every promise. How many countries are at war, counting Z?`,`9`,`8+1`,[[`4`,`C and E join, but they have allies too. Keep going.`],[`8`,`Count Z as well.`],[`3`,`That is D and its neighbors. Their neighbors join too.`]],[`Go one step at a time.`,`C and E help D. Who helps C and E?`,`It runs to both ends.`],`The promises run down the line both ways, so all 8 join, plus Z.`,$.ally,[`D is attacked by Z`,`C and E join, then B and F, then A and G, then H`,`8 + Z = 9`])],b3=[c4(``,0,`easy`,`Two countries sign a paper that says "if you are attacked, I will come and help." What is that deal called?`,`alliance`,[`an alliance`,`military alliance`],[[`militarism`,`That is about building armies, not promises.`],[`imperialism`,`That is about taking over other lands.`]],[`It is a promise.`,`Countries that share one are allies.`,`It has eight letters and ends in "ance".`],`A promise to help in a war is an alliance.`,$.ally),l4(``,1,`easy`,`On which day of June 1914 was Franz Ferdinand shot?`,`28`,``,[[`4`,`August 4 is when Britain joined.`],[`1`,`August 1 is when Germany declared war on Russia.`]],[`It was near the end of the month.`,`It was two days before June ended.`,`Exactly one month later came the first declaration of war.`],`He was shot on June 28, and Austria-Hungary declared war exactly a month later.`,$.spark),X(``,1,`easy`,`Who was Archduke Franz Ferdinand?`,`The next ruler of Austria-Hungary`,[[`The king of Serbia`,`Serbia was the country that got blamed.`],[`A general in the German army`,`He was not German. He was heir to a different throne.`]],[`He was important because of his family.`,`An heir is next in line.`,`His country declared war a month later.`],`He was the heir to the throne, so shooting him was an attack on the whole empire.`,$.spark,0),c4(``,3,`easy`,`What is strong pride in your own people called?`,`nationalism`,[],[[`militarism`,`That one is about armies and navies.`],[`imperialism`,`That one is about taking over other lands.`]],[`It ends in "ism", like the other two forces.`,`It comes from a word for a country and its people.`,`It starts with "nat".`],`Nationalism is about your own nation.`,$.nat),c4(``,2,`easy`,`Which country did German soldiers march into on August 4?`,`Belgium`,[],[[`France`,`That is where they were going. They went through somewhere else first.`],[`Russia`,`Russia is to the east. They went west.`],[`Serbia`,`Austria-Hungary was fighting there.`]],[`It is a small country.`,`Britain had promised to protect it.`,`It starts with "Bel".`],`They went through Belgium to get to France.`,$.belg),X(``,0,`easy`,`Which two were allies in 1914?`,`Germany and Austria-Hungary`,[[`Germany and France`,`Germany declared war on France on August 3.`],[`Russia and Austria-Hungary`,`Russia was helping the country Austria-Hungary attacked.`]],[`France, Russia and Britain were one group.`,`Look for two that are not in that group.`,`Both names must be from the other side.`],`Those two stood together, against France, Russia and Britain.`,$.sides,2),X(``,2,`easy`,`Why did Russia get its army ready?`,`To help Serbia`,[[`To help Austria-Hungary`,`Russia was on the other side.`],[`To protect Belgium`,`That was Britain's promise.`]],[`A small country had just been attacked.`,`It was the first country in the war.`,`Austria-Hungary had declared war on it.`],`Russia stood behind Serbia when Austria-Hungary declared war.`,$.russia,1),X(``,0,`medium`,`Two made-up countries, Northby and Southby, are allies. Eastby attacks Southby. Westby has no allies. What do the promises say?`,`Northby must help Southby`,[[`Westby must help Southby`,`Westby made no promise to anyone.`],[`Northby must help Eastby`,`Northby's promise is to Southby.`],[`Everyone must join in`,`Only countries that made a promise have to.`]],[`Who made a promise to whom?`,`There is only one alliance here.`,`Southby is the one that needs help.`],`There is one promise here, and it is Northby's.`,$.ally,2),l4(``,2,`medium`,`Austria-Hungary declared war on July 28. Germany declared war on Russia on August 1. How many days is that? July has 31 days.`,`4`,`31-28+1`,[[`27`,`You can't take 1 from 28 across two months.`],[`3`,`That gets you to July 31. One more day.`],[`29`,`You added the dates. Count the days between them.`]],[`It is less than a week.`,`Count to the end of July first. That is 3 days.`,`Then add August 1.`],`Three days are left in July, plus one in August.`,$.russia,[`July 28 to July 31: 3 days`,`One more to August 1`,`3 + 1 = 4`]),c4(``,3,`medium`,`Every year two rivals count each other's warships and then order more of their own. Which force is this?`,`militarism`,[],[[`nationalism`,`Pride may be behind it, but this is about warships.`],[`imperialism`,`Nobody is taking over land here.`]],[`It is one of the three words that end in "ism".`,`It is the one about armies and navies.`,`It starts like the word for soldiers and their gear.`],`Racing to have the bigger navy is militarism. Britain and Germany did just that.`,$.mil),c4(``,2,`medium`,`Which country declared war on both Russia and France within three days?`,`Germany`,[],[[`Austria-Hungary`,`It declared war on Serbia.`],[`Britain`,`Britain was on the same side as those two.`]],[`It was allied with Austria-Hungary.`,`It raced Britain to build battleships.`,`Its soldiers marched into Belgium.`],`Germany declared war on Russia on August 1 and on France on August 3.`,$.russia),X(``,1,`medium`,`One finger pushes a domino and a long row falls. In the story of 1914, what is the finger?`,`The shooting in Sarajevo`,[[`The promises between countries`,`Those are the row. They pass the push along.`],[`The race to build battleships`,`That had been going on for years.`]],[`The push is short and comes first.`,`The row was set up long before.`,`What happened on June 28?`],`The shooting was the push. The alliances were the row that kept falling.`,$.sum,1),c4(``,3,`medium`,`People in one part of an empire feel they are a separate people and want to rule themselves. Which force is this?`,`nationalism`,[],[[`imperialism`,`The empire took over their land. They want out of it.`],[`militarism`,`There is nothing here about armies.`]],[`It is one of the three words that end in "ism".`,`It is about who "our people" are.`,`It starts with "nat".`],`Wanting your own people to have their own country is nationalism.`,$.nat),X(``,2,`medium`,`Imagine that Germany had never marched into Belgium. Which step is most likely to change?`,`Britain declares war on August 4`,[[`Russia gets its army ready`,`That came before, and it was about Serbia.`],[`Austria-Hungary declares war on Serbia`,`That was a week earlier.`]],[`A change can't reach back in time.`,`Who had made a promise about Belgium?`,`It happened on the same day as the march.`],`Britain's reason was its promise to Belgium. The other two came before.`,$.belg,0),l4(``,2,`hard`,`Austria-Hungary declared war on July 28. Germany declared war on France on August 3. How many days did it take? July has 31 days.`,`6`,`31-28+3`,[[`25`,`You can't take 3 from 28 across two months.`],[`3`,`Count both parts, the end of July and the start of August.`],[`31`,`You added the dates. Count the days between them.`]],[`Count to the end of July first.`,`July 28 to July 31 takes 3 days.`,`Then add the days of August.`],`Three days in July and three in August.`,$.russia,[`July 28 to July 31: 3 days`,`August 1 to August 3: 3 days`,`3 + 3 = 6`]),X(``,2,`hard`,`Find the mistake in this order. 1) Austria-Hungary declares war on Serbia. 2) Russia gets its army ready. 3) Britain declares war. 4) Germany declares war on Russia.`,`Step 3 comes too early`,[[`Step 1 comes too early`,`It was the first declaration of war, so it fits.`],[`Step 2 comes too early`,`Russia was answering step 1, so it fits.`],[`Nothing is wrong`,`Look at Britain. Has anyone marched into Belgium yet?`]],[`Which step was an answer to which?`,`Britain was answering the march into Belgium.`,`Germany declared war on Russia on August 1.`],`Britain joined on August 4, after Germany had declared war on Russia and France.`,$.belg,1),l4(``,0,`hard`,`J and K are allies. L and M are allies. M and N are allies. N and O are allies. J attacks L, and everyone keeps every promise. How many countries end up at war?`,`6`,`2+1+1+1+1`,[[`2`,`That is only J and L. Now follow the promises.`],[`4`,`Keep going. M is at war now, so who helps M?`],[`5`,`One more. Who promised to help N?`]],[`Start with the two that fight.`,`J brings in K, and L brings in M.`,`M brings in N. Is N the end of the chain?`],`K, M, N and O all get pulled in after J and L. The chain keeps going until it runs out of promises.`,$.ally,[`J and L fight: 2`,`K helps J, M helps L: 4`,`N helps M, then O helps N: 6`]),c4(``,2,`hard`,`France had no quarrel with Austria-Hungary or Serbia. Which ally of France was already in the fight before France was?`,`Russia`,[],[[`Britain`,`Britain joined on August 4, a day after France.`],[`Germany`,`Germany was on the other side.`],[`Serbia`,`Serbia was in the fight, but it was the one being helped.`]],[`France was in a group of three.`,`It joined to help Serbia.`,`Germany declared war on it on August 1.`],`Germany was at war with Russia on August 1 and with Russia's ally France two days later.`,$.russia),X(``,1,`hard`,`Someone says, "Alliances alone caused World War One." What is the fairest reply?`,`They spread it, but something had to start it`,[[`True, once you have alliances a war has to come`,`The alliances were there for years without a war.`],[`False, they kept countries out of it`,`They did the opposite. They pulled countries in.`],[`False, there were none in 1914`,`Europe was split into two groups of allies.`]],[`The row of dominoes and the push both matter.`,`Were there alliances before the summer of 1914?`,`Look for the answer with two parts.`],`Europe had alliances for years without this war. It took a spark to set them off.`,$.sum,0),l4(``,2,`hard`,`How many days were there from the shooting on June 28 to Germany declaring war on Russia on August 1? June has 30 days and July has 31.`,`34`,`30-28+31+1`,[[`33`,`Count August 1 too.`],[`32`,`Don't forget the last 2 days of June.`],[`4`,`That is from July 28. Start at the shooting.`],[`30`,`That is only up to July 28.`]],[`Split it into June, July and August.`,`There are 2 days left in June.`,`All of July is 31. Then add 1 more.`],`2 days in June, 31 in July and 1 in August.`,$.russia,[`June: 30 - 28 = 2`,`July: 31`,`August: 1`,`2 + 31 + 1 = 34`]),X(``,0,`hard`,`Imagine 1914 with the same alliances but no shooting. What is the fairest guess?`,`The danger is still there, waiting for a spark`,[[`No war could ever start`,`The rivals, armies and promises are all still there.`],[`The war starts on the same day anyway`,`Without the quarrel, nothing happens on that day.`],[`The allies fight each other`,`Allies promised to help each other.`]],[`What is still there, and what is gone?`,`The dry grass is still there.`,`The match is gone. Is it the only match in the world?`],`The promises and the big armies are still there, so another quarrel could set them off.`,$.sum,1),c4(``,2,`wormhole`,`Austria-Hungary and its ally had promised to stand together. That ally went to war with Serbia's helper, and three days later its march through a small country brought Britain in. Which country was the ally?`,`Germany`,[],[[`Austria-Hungary`,`That is the ally. Whose march was it?`],[`Russia`,`That is the helper. Who went to war with it?`]],[`Start with the ally: Austria-Hungary.`,`The enemy is Serbia, and the helper is Russia.`,`Who declared war on Russia and then marched into Belgium?`],`Austria-Hungary fought Serbia, Russia helped Serbia, and Germany went to war with Russia, then marched into Belgium.`,$.russia),l4(``,0,`wormhole`,`Eleven countries stand in a ring. Each one is allied with the two next to it. A stranger attacks one of them. Everyone keeps every promise. How many countries are at war, counting the stranger?`,`12`,`11+1`,[[`4`,`The neighbors join, but they have allies too. Keep going.`],[`11`,`Count the stranger as well.`],[`3`,`Those are the first to join. Then their allies come.`]],[`Go one step at a time.`,`Two neighbors join. Who helps them?`,`It runs all the way round the ring.`],`The promises run round the whole ring, so all 11 join, plus the stranger.`,$.ally,[`The attacked country and its two neighbors`,`Then their neighbors, all the way round: 11`,`11 + 1 = 12`])],x3=s4({title:`Why World War One started`,level:`middle`,notesText:_3,before:X(`wb`,0,`medium`,`Ana and Ben promise to back each other up. So do Cal and Dee. Ana and Cal start arguing. How many people could end up in the argument?`,`4`,[[`2`,`Ben and Dee made promises, so they get pulled in too.`]],[``,``,``],`Ana brings Ben and Cal brings Dee, so 4. Promises pull other people in.`,$.ally,1),after:X(`wa`,0,`medium`,`Three countries promise to help each other. Two other countries promise the same. One from each group starts a fight. How many countries could end up at war?`,`5`,[[`2`,`Those two started it. Now their partners join.`],[`3`,`That is one whole group. The other side has partners too.`]],[``,``,``],`Three on one side and two on the other makes 5. That is how a small fight grew in 1914.`,$.ally,1),lesson:{bigIdea:`One shooting started a quarrel between two countries. Promises between countries turned it into a world war.`,comparison:`It is like a playground argument where everyone has promised to back up their friends. Two people argue, and soon the whole yard is in it.`,cards:[o4(`Europe had two teams. Germany stood with Austria-Hungary. France, Russia and Britain stood together.`,`One country on a team gets attacked. What happens?`,[`Only that country fights`,`Its team has to help`,`The teams swap places`],`Its team has to help`,[`That is what happens with no promise.`,``,`The promises say who helps whom, so nobody swaps.`],`They had promised to. So every fight between two could become a fight between two teams.`,`A promise to help turns two into many.`,`an alliance`),o4(`In June 1914 a gunman shot the heir to the throne of Austria-Hungary.`,`People have been shot before without a world war. What was different?`,[`The teams were ready to join in`,`Nobody had weapons`,`It was the first quarrel in Europe`],`The teams were ready to join in`,[``,`Countries had been building weapons for years.`,`There had been many quarrels before.`],`A spark on wet grass goes out. This grass was dry, because the teams and armies were ready.`,`The spark starts it. The dry grass spreads it.`,`short-term and long-term causes`),o4(`Austria-Hungary attacks Serbia. Russia gets ready to help Serbia.`,`Germany is on Austria-Hungary's team. What does Germany do?`,[`Joins Russia`,`Declares war on Russia`,`Nothing`],`Declares war on Russia`,[`Russia is on the other team.`,``,`It had promised to stand with Austria-Hungary.`],`Each step was an answer to the one before it. Then came France, Belgium and Britain, all in about a week.`,`Ask what each step was an answer to.`,`a chain reaction`),o4(`Your rival builds 10 battleships. You feel unsafe, so you build 12.`,`What does your rival do next?`,[`Stops building`,`Builds even more`,`Gives you theirs`],`Builds even more`,[`Now they feel unsafe, so they don't stop.`,``,`Rivals don't do that.`],`Both sides feel less safe each time. Pride in your own people and grabbing other lands made it worse.`,`Armies, pride and empires built the pressure.`,`militarism, nationalism and imperialism`)]},questions:d4(y3,b3)}),S3=`Derivatives
The derivative tells you how steep a curve is at each point. That steepness is the slope.
Power rule: the derivative of x^n is n times x^(n-1). Bring the power down, then make it one smaller.
A number in front stays in front. The derivative of a plain number is 0. When parts are added or taken away, do each part by itself.
The derivative of sin(x) is cos(x). The derivative of cos(x) is -sin(x).
The derivative of e^x is e^x. The derivative of ln(x) is 1/x.
Product rule: for two parts multiplied together, take the slope of the first times the second, plus the first times the slope of the second.
Chain rule: for one thing inside another, take the derivative of the outside, keep the inside the same, then multiply by the derivative of the inside.`,C3=S3.split(`
`),w3={slope:C3[1],pow:C3[2],num:C3[3],trig:C3[4],exp:C3[5],prod:C3[6],chain:C3[7]},T3=(e,t)=>({how:`derivative`,of:e,...t===void 0?{}:{from:t}}),E3=[u4(`d1`,1,`easy`,`Find the derivative of [[3x^2 + 5x]].`,`6x + 5`,T3(`3x^2+5x`),[[`3x + 5`,`Bring the 2 down to the front too: 3 times 2 is 6.`],[`6x`,`The 5x has a slope as well. It is 5.`],[`6x^2 + 5`,`After you bring the power down, make it one smaller.`]],[`Do each part by itself, then add them.`,`For the first part, bring the 2 down and multiply it by the 3.`,`The first part gives 6x. Now do 5x, a straight line.`],`Bring each power down and make it one smaller. A straight line like [[5x]] has the same slope everywhere, 5.`,w3.pow,[`[[3x^2]] gives [[6x]]`,`[[5x]] gives 5`,`Add them: [[6x + 5]]`]),l4(`d2`,0,`easy`,`How steep is the curve [[x^2]] at the point where x is 3? Give the slope.`,`6`,T3(`x^2`,3),[[`9`,`That is how high the curve is. The slope comes from the derivative.`],[`2`,`That is the number from the power. Now use x too.`]],[`The slope is the derivative, so find that first.`,`The derivative of [[x^2]] is [[2x]].`,`Put 3 in for x.`],`The derivative [[2x]] gives the slope at any x, so at 3 it is 2 times 3.`,w3.slope,[`The derivative of [[x^2]] is [[2x]]`,`At x = 3: 2 x 3 = 6`]),u4(`d3`,1,`easy`,`Find the derivative of [[4x^3 - 7]].`,`12x^2`,T3(`4x^3-7`),[[`12x^2 - 7`,`A plain number never changes, so its slope is 0.`],[`4x^2`,`Bring the 3 down to the front: 4 times 3 is 12.`],[`12x^3`,`Make the power one smaller too.`]],[`What is the slope of a plain number like 7?`,`It is 0, so only the first part matters.`,`Bring the 3 down, multiply it by 4, and make the power one smaller.`],`The 7 only moves the curve down. It doesn't make it any steeper, so it disappears.`,w3.num,[`[[4x^3]] gives [[12x^2]]`,`7 gives 0`]),X(`d4`,0,`easy`,`A curve is flat at the very top of a hill. What is its derivative there?`,`0`,[[`1`,`A slope of 1 goes up one for every step to the right.`],[`The height of the hill`,`That is how high it is. The derivative is how steep it is.`],[`As big as it can get`,`It is steepest on the side of the hill, not on top.`]],[`The derivative is the slope.`,`How steep is a flat road?`,`If you put a ball there, it would not roll.`],`Flat means no steepness, so the derivative is 0 at the top.`,w3.slope,2,[`The derivative is the slope`,`Flat means a slope of 0`]),u4(`d5`,2,`medium`,`Find the derivative of [[x^2 * sin(x)]].`,`2x*sin(x) + x^2*cos(x)`,T3(`x^2*sin(x)`),[[`2x*cos(x)`,`You can't take both slopes and multiply. Use two pieces and add them.`],[`2x*sin(x)`,`That is the first piece. Now keep the first part and take the slope of the second.`],[`x^2*cos(x)`,`That is the second piece. The first one is missing.`],[`2x*sin(x) - x^2*cos(x)`,`The two pieces are added, and the slope of sine is plus cosine.`]],[`Two parts are multiplied, so use the product rule.`,`First piece: the slope of [[x^2]], times [[sin(x)]].`,`Second piece: [[x^2]], times the slope of [[sin(x)]]. Add them.`],`Each part changes while the other stays, so you get one piece for each and add them.`,w3.prod,[`Slope of the first times the second: [[2x*sin(x)]]`,`First times the slope of the second: [[x^2*cos(x)]]`,`Add them`]),u4(`d6`,3,`medium`,`Find the derivative of [[(3x + 1)^4]].`,`12(3x + 1)^3`,T3(`(3x+1)^4`),[[`4(3x + 1)^3`,`Good start. Now multiply by the derivative of the inside, which is 3.`],[`12x^3`,`Keep the inside the same: 3x + 1.`],[`4*3^3`,`Keep the inside. Only the outside power changes.`]],[`Something is inside a power, so use the chain rule.`,`Outside first: bring the 4 down and make the power 3.`,`Then multiply by the derivative of [[3x + 1]].`],`The inside moves 3 times as fast as x, so the answer gets a times 3.`,w3.chain,[`Outside: [[4(3x + 1)^3]]`,`Inside: the derivative of [[3x + 1]] is 3`,`Multiply: [[12(3x + 1)^3]]`]),l4(`d7`,1,`medium`,`What is the slope of [[x^3 - 2x]] at the point where x is 2?`,`10`,T3(`x^3-2x`,2),[[`4`,`That is the height of the curve at 2. Find the derivative first.`],[`12`,`Don't forget the slope of the second part.`],[`14`,`The second part is taken away, not added.`]],[`Slope means derivative. Find it first.`,`The derivative is [[3x^2 - 2]].`,`Put 2 in for x: 3 times 4, then take away 2.`],`The derivative is [[3x^2 - 2]], and at x = 2 that is 12 - 2.`,w3.slope,[`The derivative is [[3x^2 - 2]]`,`At x = 2: 3 x 4 - 2 = 10`]),X(`d8`,2,`medium`,`Find the step with the mistake. For [[x * e^x]]: 1) The parts are [[x]] and [[e^x]]. 2) Their slopes are 1 and [[e^x]]. 3) Multiply the slopes, so the derivative is [[e^x]].`,`Step 3`,[[`Step 1`,`Those really are the two parts.`],[`Step 2`,`Both slopes are right.`],[`There is no mistake`,`Try the product rule and compare.`]],[`Two parts are multiplied. Which rule is that?`,`The product rule has two pieces.`,`Did they add anything?`],`You don't multiply the slopes. The product rule gives [[e^x + x*e^x]].`,w3.prod,2,[`First piece: [[1 * e^x]]`,`Second piece: [[x * e^x]]`,`Add them: [[e^x + x*e^x]]`]),u4(`d9`,3,`hard`,`Find the derivative of [[x * e^(3x)]].`,`e^(3x) + 3x*e^(3x)`,T3(`x*e^(3x)`),[[`3e^(3x)`,`You can't multiply the two slopes. Use the product rule.`],[`e^(3x) + x*e^(3x)`,`So close. The slope of [[e^(3x)]] needs a times 3 from the inside.`],[`3x*e^(3x)`,`That is the second piece. The first one is missing.`]],[`There are two rules here: product, then chain.`,`First piece: the slope of [[x]], which is 1, times [[e^(3x)]].`,`Second piece: [[x]] times the slope of [[e^(3x)]]. The inside [[3x]] adds a times 3.`],`The product rule gives two pieces, and the chain rule puts the 3 in the second one.`,w3.chain,[`First piece: [[e^(3x)]]`,`Chain rule: the slope of [[e^(3x)]] is [[3e^(3x)]]`,`Second piece: [[3x*e^(3x)]]`,`Add them`]),u4(`d10`,3,`hard`,`Find the derivative of [[ln(x^2 + 1)]].`,`2x/(x^2 + 1)`,T3(`ln(x^2+1)`),[[`1/(x^2 + 1)`,`That is the outside. Now multiply by the derivative of the inside.`],[`1/(2x)`,`Keep the inside as it is, and multiply by its derivative.`],[`2x`,`That is only the inside's derivative. The outside is missing.`]],[`Something is inside [[ln]], so use the chain rule.`,`Outside first: 1 over the inside.`,`Then multiply by the derivative of [[x^2 + 1]].`],`The outside gives 1 over the inside, and the inside changes at [[2x]].`,w3.chain,[`Outside: [[1/(x^2 + 1)]]`,`Inside: the derivative of [[x^2 + 1]] is [[2x]]`,`Multiply: [[2x/(x^2 + 1)]]`]),l4(`d11`,3,`hard`,`What is the slope of [[(x^2 + 1)^3]] at the point where x is 1?`,`24`,T3(`(x^2+1)^3`,1),[[`12`,`You are missing a factor from the inside. Its derivative at 1 is 2.`],[`8`,`That is the height of the curve at 1.`],[`6`,`Check the middle: the inside is 2 at x = 1, and it gets squared.`]],[`Find the derivative with the chain rule first.`,`It is [[3(x^2 + 1)^2 * 2x]].`,`Put 1 in: the bracket is 2, and 2 squared is 4.`],`The chain rule gives [[3(x^2 + 1)^2 * 2x]], and at x = 1 that is 3 times 4 times 2.`,w3.chain,[`The derivative is [[3(x^2 + 1)^2 * 2x]]`,`At x = 1 the bracket is 2`,`3 x 4 x 2 = 24`]),X(`d12`,3,`hard`,`Which one needs both the product rule and the chain rule?`,`[[x^2 * sin(5x)]]`,[[`[[x^2 * sin(x)]]`,`Two parts multiplied, but nothing is tucked inside.`],[`[[sin(5x)]]`,`Something is inside, but nothing is multiplied by it.`],[`[[x^2 + sin(5x)]]`,`These are added, so do each part by itself. No product rule.`]],[`Look for two parts multiplied together.`,`Two of the four have that.`,`Which of those also has something inside another thing?`],`Two parts are multiplied, and the second one has [[5x]] inside the sine.`,w3.prod,3,[`Multiplied parts: product rule`,`Something inside something: chain rule`])],e6=[u4(``,1,`easy`,`Find the derivative of [[5x^2 - 4x]].`,`10x - 4`,T3(`5x^2-4x`),[[`5x - 4`,`Bring the 2 down to the front too: 5 times 2 is 10.`],[`10x`,`The 4x has a slope as well.`],[`10x^2 - 4`,`After you bring the power down, make it one smaller.`]],[`Do each part by itself.`,`For the first part, bring the 2 down and multiply it by the 5.`,`The first part gives 10x. Now do 4x, a straight line.`],`Each power comes down and gets one smaller. The line [[4x]] has a slope of 4 everywhere.`,w3.pow,[`[[5x^2]] gives [[10x]]`,`[[4x]] gives 4`,`Together: [[10x - 4]]`]),l4(``,0,`easy`,`How steep is the curve [[x^2]] at the point where x is 5? Give the slope.`,`10`,T3(`x^2`,5),[[`25`,`That is how high the curve is. The slope comes from the derivative.`],[`2`,`That is the number from the power. Now use x too.`]],[`The slope is the derivative, so find that first.`,`The derivative of [[x^2]] is [[2x]].`,`Put 5 in for x.`],`The derivative is [[2x]], so at 5 the slope is 2 times 5.`,w3.slope,[`The derivative of [[x^2]] is [[2x]]`,`At x = 5: 2 x 5 = 10`]),u4(``,1,`easy`,`Find the derivative of [[2x^5 + 9]].`,`10x^4`,T3(`2x^5+9`),[[`10x^4 + 9`,`A plain number never changes, so its slope is 0.`],[`2x^4`,`Bring the 5 down to the front: 2 times 5 is 10.`],[`10x^5`,`Make the power one smaller too.`]],[`What is the slope of a plain number like 9?`,`It is 0, so only the first part matters.`,`Bring the 5 down, multiply it by 2, and make the power one smaller.`],`The 9 lifts the curve up but doesn't make it steeper, so it disappears.`,w3.num,[`[[2x^5]] gives [[10x^4]]`,`9 gives 0`]),X(``,0,`easy`,`A curve goes downhill at one point. What do you know about its derivative there?`,`It is below 0`,[[`It is above 0`,`That means uphill, as you read from left to right.`],[`It is exactly 0`,`That means flat.`],[`The curve is below 0`,`You can go downhill while you are still high up.`]],[`The derivative is the slope.`,`Uphill is a plus slope.`,`What sign would the opposite have?`],`Downhill means the height is dropping, so the slope is a minus number.`,w3.slope,1,[`The derivative is the slope`,`Going down means a minus slope`]),u4(``,2,`medium`,`Find the derivative of [[x^3 * cos(x)]].`,`3x^2*cos(x) - x^3*sin(x)`,T3(`x^3*cos(x)`),[[`-3x^2*sin(x)`,`You can't take both slopes and multiply. Use two pieces.`],[`3x^2*cos(x) + x^3*sin(x)`,`Check the sign. The slope of cosine is minus sine.`],[`3x^2*cos(x)`,`That is the first piece. The second one is missing.`]],[`Two parts are multiplied, so use the product rule.`,`First piece: the slope of [[x^3]], times [[cos(x)]].`,`Second piece: [[x^3]], times the slope of [[cos(x)]]. Watch the sign.`],`One piece for each part, and the slope of cosine brings a minus.`,w3.prod,[`Slope of the first times the second: [[3x^2*cos(x)]]`,`First times the slope of the second: [[x^3*(-sin(x))]]`,`Together: [[3x^2*cos(x) - x^3*sin(x)]]`]),u4(``,3,`medium`,`Find the derivative of [[(5x - 2)^3]].`,`15(5x - 2)^2`,T3(`(5x-2)^3`),[[`3(5x - 2)^2`,`Good start. Now multiply by the derivative of the inside, which is 5.`],[`15x^2`,`Keep the inside the same: 5x - 2.`]],[`Something is inside a power, so use the chain rule.`,`Outside first: bring the 3 down and make the power 2.`,`Then multiply by the derivative of [[5x - 2]].`],`The inside moves 5 times as fast as x, so the answer gets a times 5.`,w3.chain,[`Outside: [[3(5x - 2)^2]]`,`Inside: the derivative of [[5x - 2]] is 5`,`Multiply: [[15(5x - 2)^2]]`]),l4(``,1,`medium`,`What is the slope of [[2x^3 + x]] at the point where x is 1?`,`7`,T3(`2x^3+x`,1),[[`3`,`That is the height of the curve at 1. Find the derivative first.`],[`6`,`Don't forget the slope of the second part.`]],[`Slope means derivative. Find it first.`,`The derivative is [[6x^2 + 1]].`,`Put 1 in for x.`],`The derivative is [[6x^2 + 1]], and at x = 1 that is 6 + 1.`,w3.slope,[`The derivative is [[6x^2 + 1]]`,`At x = 1: 6 + 1 = 7`]),X(``,3,`medium`,`Find the step with the mistake. For [[sin(4x)]]: 1) The inside is [[4x]]. 2) The outside gives [[cos(4x)]]. 3) So the derivative is [[cos(4x)]].`,`Step 3`,[[`Step 1`,`That really is the inside.`],[`Step 2`,`The outside is right, and it keeps the inside.`],[`There is no mistake`,`Try the chain rule. Is anything missing?`]],[`Something is inside the sine. Which rule is that?`,`The chain rule has one more job after the outside.`,`What is the derivative of [[4x]]?`],`They stopped too soon. Multiply by the derivative of the inside to get [[4cos(4x)]].`,w3.chain,2,[`Outside: [[cos(4x)]]`,`Inside: the derivative of [[4x]] is 4`,`Multiply: [[4cos(4x)]]`]),u4(``,3,`hard`,`Find the derivative of [[x * sin(2x)]].`,`sin(2x) + 2x*cos(2x)`,T3(`x*sin(2x)`),[[`2cos(2x)`,`You can't multiply the two slopes. Use the product rule.`],[`sin(2x) + x*cos(2x)`,`So close. The slope of [[sin(2x)]] needs a times 2 from the inside.`],[`2x*cos(2x)`,`That is the second piece. The first one is missing.`]],[`There are two rules here: product, then chain.`,`First piece: the slope of [[x]], which is 1, times [[sin(2x)]].`,`Second piece: [[x]] times the slope of [[sin(2x)]]. The inside adds a times 2.`],`The product rule gives two pieces, and the chain rule puts the 2 in the second one.`,w3.chain,[`First piece: [[sin(2x)]]`,`Chain rule: the slope of [[sin(2x)]] is [[2cos(2x)]]`,`Second piece: [[2x*cos(2x)]]`,`Add them`]),u4(``,3,`hard`,`Find the derivative of [[e^(x^2)]].`,`2x*e^(x^2)`,T3(`e^(x^2)`),[[`e^(x^2)`,`That is the outside. Now multiply by the derivative of the inside.`],[`e^(2x)`,`Keep the inside as it is, and multiply by its derivative.`],[`x^2*e^(x^2 - 1)`,`That is the power rule. It only works when x is at the bottom.`]],[`Something is inside the power of e, so use the chain rule.`,`Outside first: e to a power stays the same.`,`Then multiply by the derivative of [[x^2]].`],`The outside stays the same, and the inside changes at [[2x]].`,w3.chain,[`Outside: [[e^(x^2)]] stays`,`Inside: the derivative of [[x^2]] is [[2x]]`,`Multiply: [[2x*e^(x^2)]]`]),l4(``,3,`hard`,`What is the slope of [[(x^2 - 1)^2]] at the point where x is 2?`,`24`,T3(`(x^2-1)^2`,2),[[`6`,`You are missing a factor from the inside. Its derivative at 2 is 4.`],[`9`,`That is the height of the curve at 2.`],[`12`,`The derivative of the inside is [[2x]]. At 2 that is 4.`]],[`Find the derivative with the chain rule first.`,`It is [[2(x^2 - 1) * 2x]].`,`Put 2 in: the bracket is 3, and [[2x]] is 4.`],`The chain rule gives [[2(x^2 - 1) * 2x]], and at x = 2 that is 2 times 3 times 4.`,w3.chain,[`The derivative is [[2(x^2 - 1) * 2x]]`,`At x = 2 the bracket is 3`,`2 x 3 x 4 = 24`]),X(``,3,`hard`,`Which one needs the chain rule but not the product rule?`,`[[cos(x^2)]]`,[[`[[x * cos(x)]]`,`Two parts are multiplied, so it needs the product rule.`],[`[[x^2 + cos(x)]]`,`Nothing is inside anything. Do each part by itself.`],[`[[x * cos(x^2)]]`,`This one needs both.`]],[`Look for something tucked inside something else.`,`Two of the four have that.`,`Which of those has nothing multiplied by it?`],`[[x^2]] is inside the cosine, and nothing else is multiplied by it.`,w3.chain,1,[`Something inside something: chain rule`,`No multiplied parts: no product rule`])],t6=s4({title:`Derivatives`,level:`college`,notesText:S3,big:!0,before:X(`db`,2,`medium`,`You want the slope of [[x^2 * x^3]]. Someone takes both slopes and multiplies them: [[2x * 3x^2]]. Is that right?`,`No, it doesn't work that way`,[[`Yes, slopes multiply`,`Try it. [[x^2 * x^3]] is [[x^5]], and its slope is [[5x^4]], not [[6x^3]].`]],[``,``,``],`The curve is really [[x^5]], with slope [[5x^4]]. Multiplying gave [[6x^3]]. Products need their own rule.`,w3.prod,1),after:X(`da`,2,`medium`,`Someone says the slope of [[x^4 * sin(x)]] is [[4x^3 * cos(x)]]. Is that right?`,`No, it needs the product rule`,[[`Yes, that is both slopes multiplied`,`Multiplying the slopes is just the trap from before.`],[`No, it should be [[4x^3 + cos(x)]]`,`Close. Each piece also keeps the other part.`]],[``,``,``],`The product rule gives [[4x^3 * sin(x) + x^4 * cos(x)]]. One part changes at a time.`,w3.prod,1),lesson:{bigIdea:`A derivative tells you how steep a curve is at every point. A few short rules turn any curve into its steepness.`,comparison:`It is like a speedometer. Your trip shows how far you went, and the speedometer shows how fast it is changing right now.`,worked:[`Find the derivative of [[x^2 * e^(3x)]].`,`Two parts are multiplied, so use the product rule.`,`First piece: the slope of [[x^2]] is [[2x]], so we get [[2x * e^(3x)]].`,`The second part has [[3x]] inside, so use the chain rule. Its slope is [[3e^(3x)]].`,`Second piece: [[x^2 * 3e^(3x)]].`,`Add them: [[2x*e^(3x) + 3x^2*e^(3x)]].`],cards:[o4(`You walk up a hill. At first it is gentle, then it gets steep, then flat at the top.`,`Where is the slope 0?`,[`Where it is steepest`,`At the flat top`,`At the bottom`],`At the flat top`,[`Steepest means the biggest slope.`,``,`It is gentle there, but you are already going up.`],`Slope means how much you go up for each step forward. On flat ground you go up nothing.`,`The derivative is the slope at one point.`,`the derivative`),o4(`A square with side x has area [[x^2]]. Make the side a tiny bit longer.`,`The square grows along how many of its sides?`,[`1`,`2`,`4`],`2`,[`It gets wider and taller, so one side is not enough.`,``,`It only grows to the right and up.`],`Two thin strips, each as long as x, so the area grows by [[2x]]. That is why the 2 comes down.`,`Bring the power down, then make it one smaller.`,`the power rule`),o4(`A garden is wide and long. This week both the width and the length grow a little.`,`How do you find the new area?`,[`Multiply the two growths`,`Add a strip for each growth`],`Add a strip for each growth`,[`That is only the tiny corner where they meet.`,``],`One strip comes from the width growing, one from the length. The corner is too tiny to count.`,`Slope of first times second, plus first times slope of second.`,`the product rule`),o4(`A big gear turns a small gear 3 times as fast. The small gear turns a wheel twice as fast as itself.`,`How much faster is the wheel than the big gear?`,[`5 times`,`6 times`,`3 times`],`6 times`,[`Speeds through gears multiply. They don't add.`,``,`The wheel is faster than the small gear too.`],`Each step makes the next one faster, so the speeds multiply. One thing inside another works the same way.`,`Outside first, then times the inside's slope.`,`the chain rule`)]},questions:d4(E3,e6)}),n6=[{id:`percent`,icon:`%`,deck:n3,blurb:`Why 20% off twice is not 40% off.`,about:`Math`},{id:`cells`,icon:`X`,deck:g3,blurb:`How one cell becomes two, with nothing missing.`,about:`Biology`},{id:`ww1`,icon:`!`,deck:x3,blurb:`How one shooting pulled in half the world.`,about:`History`},{id:`deriv`,icon:`d`,deck:t6,blurb:`Big problems, fewer of them, more time.`,about:`Calculus`}],r6=e=>n6.find(t=>t.id===e),i6=[[`x²`,`^2`,`squared`,0],[`xⁿ`,`^()`,`to a power`,1],[`a/b`,`()/()`,`fraction`,4],[`√`,`sqrt()`,`square root`,1],[`π`,`pi`,`pi`,0],[`(`,`(`,`open bracket`,0],[`)`,`)`,`close bracket`,0],[`+ C`,` + C`,`plus C`,0]];function a6(e,t,n,r){if(e.kind===`choice`){let n=t.map(i=>q(K(`span`,null,...a2(e.choices[i])),()=>{n[t.indexOf(i)].getAttribute(`aria-disabled`)!==`true`&&r(i)}));return{el:K(`div`,{class:`choices`,role:`group`,"aria-label":Y(`Choices`)},n),focus:()=>n.find(e=>!e.classList.contains(`gone`))?.focus(),clear:()=>{},lock:e=>n.forEach(t=>t.setAttribute(`aria-disabled`,String(e||t.classList.contains(`gone`)))),cross:(e,r)=>t.forEach((t,i)=>{let a=e.includes(t);n[i].classList.toggle(`gone`,a),n[i].classList.toggle(`yes`,t===r),a&&(n[i].setAttribute(`aria-disabled`,`true`),n[i].querySelector(`.sr`)||n[i].append(K(`span`,{class:`sr`},`, `+Y(`crossed out`))))})}}let i=e.kind===`expression`,a=K(`input`,{type:`text`,id:`answer`,autocomplete:`off`,autocorrect:`off`,autocapitalize:`off`,spellcheck:`false`,inputmode:e.kind===`number`&&!/[/-]/.test(e.answer)?`decimal`:`text`,enterkeyhint:`go`,"aria-label":Y(`Your answer`),placeholder:Y(e.kind===`number`?`Type a number`:i?`Type the math, like 3x^2 + 2x`:`Type your answer`),"aria-describedby":i?`read`:void 0,maxlength:`240`,"data-lpignore":`true`,"data-1p-ignore":``}),o=K(`div`,{id:`read`,class:`small dim`,style:`min-height:1.6rem`}),s=q(Y(`Check`),()=>l(),`main`),c=!1,l=()=>{c||n(a.value)};a.addEventListener(`keydown`,e=>{e.key===`Enter`&&(e.preventDefault(),l())});let u=()=>{if(!i)return;let e=a.value.trim();if(o.replaceChildren(),e)try{o.append(i2(e),K(`span`,null,`  ${Y(`I read:`)} ${Ey(cy(e.replace(/^[a-z]'?(\([a-z]\))?\s*=/i,``)))}`)),o.querySelector(`.sr`)?.remove()}catch{o.append(Y(`Keep typing. I can't read it yet.`))}};a.addEventListener(`input`,u);let d=(e,t)=>{let n=a.selectionStart??a.value.length,r=a.selectionEnd??n,i=a.value.slice(n,r),o=e,s=n+e.length-t;i&&e.includes(`()`)&&(o=e.replace(`()`,`(${i})`),s=n+o.length),a.value=a.value.slice(0,n)+o+a.value.slice(r),a.focus(),a.setSelectionRange(s,s),u()};return{el:K(`div`,{class:`col`,style:`gap:.35rem`},K(`div`,{class:`answer`},a,s),i&&K(`div`,{class:`mathkeys`,role:`group`,"aria-label":Y(`Math keys`)},i6.map(([e,t,n,r])=>q(e,()=>d(t,r),`small`,{"aria-label":Y(n)}))),i&&o),focus:()=>a.focus(),clear:()=>{a.value=``,u()},cross:()=>{},lock:e=>{c=e,a.readOnly=e,s.disabled=e}}}var o6=(e,t)=>t?o6(t,e%t):e<0n?-e:e,s6=(e,t=1n)=>{t<0n&&(e=-e,t=-t);let n=o6(e,t)||1n;return{n:e/n,d:t/n}},c6=(e,t)=>s6(e.n*t.d+t.n*e.d,e.d*t.d),l6=(e,t)=>s6(e.n*t.n,e.d*t.d),u6=(e,t)=>s6(e.n*t.d,e.d*t.n),d6=(e,t)=>e.n===t.n&&e.d===t.d,f6=e=>e.normalize(`NFKC`).replace(/[−–—]/g,`-`).replace(/⁄/g,`/`).replace(/[“”]/g,`"`).replace(/[‘’]/g,`'`).replace(/\s+/g,` `).trim(),p6=`zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen`.split(` `),m6=`twenty thirty forty fifty sixty seventy eighty ninety`.split(` `);function h6(e){let t=e.toLowerCase().replace(/-/g,` `).replace(/\band\b/g,` `).trim().split(/\s+/),n=0,r=0,i=1e9;if(!t[0])return null;for(let e of t){let t=p6.indexOf(e),a=m6.indexOf(e);if(t>=0){if(i<20||i<100&&t>9)return null;r+=t,i=t<10?9:19}else if(a>=0){if(i<100)return null;r+=(a+2)*10,i=99}else if(e===`hundred`&&r>0&&r<10)r*=100,i=100;else if((e===`thousand`||e===`million`)&&r>0)n+=r*(e===`thousand`?1e3:1e6),r=0,i=1e9;else return null}return BigInt(n+r)}function g6(e){let t=/^(-?)(\d*)(?:\.(\d*))?$/.exec(e);if(!t||!t[2]&&!t[3])return null;let n=t[3]??``;return s6(BigInt((t[2]||`0`)+n)*(t[1]?-1n:1n),10n**BigInt(n.length))}var _6={$:`dollar`,usd:`dollar`,buck:`dollar`,"£":`pound`,"€":`euro`,"%":`percent`,cent:`cent`,"¢":`cent`,cm:`centimeter`,centimetre:`centimeter`,mm:`millimeter`,millimetre:`millimeter`,m:`meter`,metre:`meter`,km:`kilometer`,kilometre:`kilometer`,g:`gram`,kg:`kilogram`,mg:`milligram`,s:`second`,sec:`second`,min:`minute`,h:`hour`,hr:`hour`,l:`liter`,litre:`liter`,ml:`milliliter`,ft:`foot`,feet:`foot`,in:`inch`,inche:`inch`,lb:`pound`,mi:`mile`,"°":`degree`,deg:`degree`},v6=e=>{let t=e.toLowerCase().replace(/[.\s]+$/g,``).trim(),n=t.length>2?t.replace(/s$/,``):t;return _6[t]??_6[n]??n};function y6(e){let t=f6(e).replace(/^[a-z]\s*=\s*/i,``).replace(/^(about|=)\s*/i,``).replace(/[.!]+$/,(e,t,n)=>(/\d\.$/.test(n),``));if(t.length>80)return{ok:!1,say:`That is too long for a number.`};let n=``,r=/^(-?)\s*([$£€])\s*/.exec(t);r&&(n=r[2],t=r[1]+t.slice(r[0].length));let i=h6(t);if(i!==null)return{ok:!0,value:s6(i),places:0,unit:n};if(/^[a-z][a-z\s-]+$/i.test(t)){let e=t.split(` `);for(let t=e.length-1;t>0;t--){let n=h6(e.slice(0,t).join(` `));if(n!==null)return{ok:!0,value:s6(n),places:0,unit:v6(e.slice(t).join(` `))}}return{ok:!1,say:`Type a number.`}}let a=/^(-?\d+(?:\.\d+)?)\s*[x*×]\s*10\s*\^\s*(-?\d{1,3})$/i.exec(t);if(a){let e=BigInt(a[2]),t=g6(a[1]);return{ok:!0,value:e<0n?l6(t,s6(1n,10n**-e)):l6(t,s6(10n**e)),places:0,unit:n}}let o=/^(.*?[\d.])\s*([a-z%°¢$£€][a-z%°\s./²³]*)$/i.exec(t);if(o&&!/^x\s*\d/i.test(o[2])&&(n||=o[2].trim(),t=o[1]),t=t.trim(),/^-?\d{1,3}(,\d{3})+(\.\d+)?$/.test(t))t=t.replace(/,/g,``);else if(/\d,\d/.test(t))return{ok:!1,say:`Use a point for decimals, like 1.5. Commas only go in thousands, like 1,000.`};let s=g6(t);if(s)return{ok:!0,value:s,places:(t.split(`.`)[1]??``).length,unit:n};let c=/^(-?)(\d+)\s+(\d+)\s*\/\s*(\d+)$/.exec(t);if(c){if(/^0+$/.test(c[4]))return{ok:!1,say:`The bottom of a fraction cannot be 0.`};let e=c6(s6(BigInt(c[2])),s6(BigInt(c[3]),BigInt(c[4])));return{ok:!0,value:c[1]?s6(-e.n,e.d):e,places:0,unit:n}}let l=/^(-?[\d.]+)\s*\/\s*(-?[\d.]+)$/.exec(t);if(l){let e=g6(l[1]),t=g6(l[2]);if(e&&t&&t.n!==0n)return{ok:!0,value:u6(e,t),places:0,unit:n};if(t&&t.n===0n)return{ok:!1,say:`The bottom of a fraction cannot be 0.`}}return/^-?[\d.]+(\s+[\d.]+)+$/.test(t)?{ok:!1,say:`I see two numbers. Take out the space, or type just one.`}:/[-+*×x/^()÷]/i.test(t)&&/\d/.test(t)?{ok:!1,say:`That is a sum. Finish it and type the result.`}:{ok:!1,say:`Type a number.`}}var b6=e=>{let t=e.d;for(;t%2n==0n;)t/=2n;for(;t%5n==0n;)t/=5n;return t!==1n};function x6(e,t,n){if(n<2||!b6(e))return!1;let r=10n**BigInt(n),i=e.n<0n,a=((i?-e.n:e.n)*r*2n+e.d)/(e.d*2n);return d6(s6(i?-a:a,r),t)}var S6=e=>f6(e).normalize(`NFD`).replace(/[\u0300-\u036f]/g,``).toLowerCase().replace(/'/g,``).replace(/[^\p{L}\p{N}]+/gu,` `).trim().replace(/^(a|an|the) (?=\S)/,``),C6=e=>e.length>3?e.replace(/s$/,``):e,w6=e=>C6(S6(e).replace(/ /g,``)),T6=(e,t)=>{if(e.length!==t.length)return!1;for(let n=0;n<e.length-1;n++)if(e[n]!==t[n])return e[n]===t[n+1]&&e[n+1]===t[n]&&e.slice(n+2)===t.slice(n+2);return!1};function E6(e,t){let n=t.length;return e===t?!1:function(e,t){if(Math.abs(e.length-t.length)>3)return 9;let n=Array.from({length:t.length+1},(e,t)=>t);for(let r=1;r<=e.length;r++){let i=[r];for(let a=1;a<=t.length;a++)i[a]=Math.min(n[a]+1,i[a-1]+1,n[a-1]+(e[r-1]===t[a-1]?0:1));n=i}return n[t.length]}(e,t)<=(n>=9?2:+(n>=5))||n>=6&&T6(e,t)}var eb=/^(?:He|Li|Be|Ne|Na|Mg|Al|Si|Cl|Ar|Ca|Sc|Ti|Cr|Mn|Fe|Co|Ni|Cu|Zn|Ga|Ge|As|Se|Br|Kr|Rb|Sr|Zr|Nb|Mo|Ag|Cd|In|Sn|Sb|Te|Xe|Cs|Ba|Pt|Au|Hg|Pb|Bi|Ra|H|B|C|N|O|F|P|S|K|V|Y|I|W|U|\d|[()+-])+$/;function tb(e){return/[{}<>;_=[\]\\]|\w\(/.test(e)?!0:/\s/.test(e)||!eb.test(e)?!1:/\d/.test(e)||e.length<=2||(e.match(/[A-Z]/g)??[]).length>=2}var nb=`₀₁₂₃₄₅₆₇₈₉`,rb=e=>e.trim().replace(/[₀-₉]/g,e=>String(nb.indexOf(e))).replace(/[‘’]/g,`'`).replace(/[“”]/g,`"`).replace(/\s+/g,``);function ib(e,t,n={}){let r=f6(t);return r?n.tried?.some(e=>f6(e).toLowerCase()===r.toLowerCase())?{v:`again`,say:`You already tried that one.`}:e.kind===`number`?function(e,t){let n=y6(t);if(!n.ok)return{v:`again`,say:n.say};if(n.unit){let t=v6(n.unit),r=function(e){let t=[e.answer,...e.accept].map(y6).flatMap(e=>e.ok&&e.unit?[v6(e.unit)]:[]);if(t.length)return new Set(t);let n=new Set((e.ask.match(/[$£€%°]|[a-z]+/gi)??[]).map(v6));return n.has(`percent`)&&!/what (percent|percentage|%)|percent(age)?\?|how many percent/i.test(e.ask)&&n.delete(`percent`),n}(e);if(r&&!r.has(t)&&![...r].some(e=>e===t))return{v:`again`,say:`Check the unit, or leave it off.`}}for(let t of[e.answer,...e.accept]){let e=y6(t);if(e.ok&&(d6(e.value,n.value)||x6(e.value,n.value,n.places)))return{v:`right`}}return{v:`wrong`}}(e,r):e.kind===`expression`?by(t.trim(),[e.answer,...e.accept],{ask:e.ask,isDerivative:e.check?.how===`derivative`||e.check?.how===`antiderivative`}):function(e,t,n){let r=[e.answer,...e.accept];if(tb(e.answer)){let e=rb(t);return r.some(t=>rb(t)===e)?{v:`right`}:r.some(t=>rb(t).toLowerCase()===e.toLowerCase())?{v:`again`,say:`Check your capitals.`}:{v:`wrong`}}let i=w6(t);if(!i)return{v:`again`,say:`Type an answer first.`};if(r.some(e=>w6(e)===i))return{v:`right`};if(e.mistakes.some(e=>w6(e.answer)===i)||n.deckAnswers?.some(e=>w6(e)===i))return{v:`wrong`};let a=S6(t).split(` `);for(let e of r){let t=S6(e).split(` `);if(a.length===t.length?a.every((e,r)=>C6(e)===C6(t[r])||E6(C6(e),C6(t[r]))&&!n.isWord?.(e)):E6(i,w6(e))&&!a.some(e=>!t.includes(e)&&n.isWord?.(e)))return(n.nearLeft??1)>0?{v:`again`,say:`Close. Check your spelling.`,near:!0}:{v:`wrong`,say:`Very close, but the spelling is off.`}}return{v:`wrong`}}(e,r,n):{v:`again`,say:`Type an answer first.`}}var ab=(e,t)=>[e.answer,...e.accept].some(n=>f6(n)===f6(e.choices?.[t]??``));function ob(e,t){return e.mistakes.find(n=>{if(f6(n.answer).toLowerCase()===f6(t).toLowerCase())return!0;if(e.kind===`number`){let e=y6(n.answer),r=y6(t);return e.ok&&r.ok&&d6(e.value,r.value)}if(e.kind===`expression`)try{return gy(cy(n.answer),cy(t))}catch{return!1}return e.kind===`text`&&!tb(e.answer)&&w6(n.answer)===w6(t)})?.why}var sb=e=>(e.replace(/\[\[|\]\]/g,``).match(/\S+/g)??[]).length,cb=e=>Math.ceil((e-1e-9)/h_.round)*h_.round;function lb(e,t,n=!1){let r=(sb(e.ask)+(e.choices??[]).reduce((e,t)=>e+sb(t),0))/h_.wpm[t]*60;return h_.base+r+h_.answer[e.kind]+Math.max(1,e.steps.length)*(n?h_.bigStep:h_.step[e.level])}function ub(e,t,n=!1){let r=lb(e,t,n),i=e.seconds,a=typeof i==`number`&&Number.isFinite(i)&&i>0?Math.min(r*h_.max,Math.max(r*h_.min,i)):r*h_.fallback;return Math.min(h_.cap,cb(a))}function db(e,t,n=!1){let r=Math.min(h_.cap*2,cb(e*(t===`1.5`?1.5:t===`2`?2:1)));return{total:r,left:r,running:!1,ready:!n,warned:!1,off:t===`off`,stops:[]}}var fb=(e,t)=>e.stops.includes(t)?e:{...e,stops:[...e.stops,t]},pb=864e5,mb=(e,t)=>`${e}#${t}`;function hb(e,t,n,r=Date.now()){let i=G.review.filter(t=>t.topic===e&&t.due<=r).map(e=>e.q),a=u_(n),o={shaky:.65,new:.3,solid:.08};return t.lesson.cards.some((t,n)=>G.ideas[mb(e,n)])?[...i,...t.questions.filter(t=>{var n;return!t.twinOf&&!i.includes(t.id)&&a()<o[!(n=G.ideas[mb(e,t.card)])||n.seen<2?`new`:n.first/n.seen>=.7&&n.clues/n.seen<.6?`solid`:`shaky`]}).map(e=>e.id)]:i}var gb=(e=G.xp)=>Math.floor(e/C_.perPilot)+1;function _b(e){let t=gb();return G.xp+=Math.max(0,Math.round(e)),{from:t,to:gb()}}var vb=[{id:`fix3`,text:`Fix 3 mistakes`,need:3,on:`fixed`},{id:`lesson1`,text:`Finish one lesson`,need:1,on:`lesson`},{id:`race1`,text:`Finish a race`,need:1,on:`race`},{id:`first5`,text:`Get 5 right on the first try`,need:5,on:`first`},{id:`back2`,text:`Bring back 2 missed questions`,need:2,on:`back`},{id:`clue2`,text:`Take a clue, then get it right, 2 times`,need:2,on:`cluewin`},{id:`hard3`,text:`Get 3 hard questions right`,need:3,on:`hard`},{id:`call1`,text:`Call one and land it`,need:1,on:`call`},{id:`after1`,text:`Get an "after" question right`,need:1,on:`after`},{id:`topics2`,text:`Race 2 different topics`,need:2,on:`topic`}],yb={coins:30,xp:40};function bb(e=c1()){let t=G.missions;if(t.day===e&&t.list.length===3)return t;let n=u_(`m`+e),r=vb.map(e=>e.id),i=[];for(;i.length<3;){let e=r.splice(Math.floor(n()*r.length),1)[0];i.push(e)}return G.missions={day:e,list:i,got:{},swapped:!1,done:[]},o1(),G.missions}var xb=[];function Sb(e,t=1){if(t<=0)return;let n=bb();for(let r of n.list){let i=vb.find(e=>e.id===r);i&&i.on===e&&!n.done.includes(r)&&(n.got[r]=Math.min(i.need,(n.got[r]??0)+t),n.got[r]>=i.need&&(n.done.push(r),G.coins+=yb.coins,_b(yb.xp),xb.push(i.text)))}o1()}var Cb=(e,t)=>`${e.topic}|${t}`;function wb(e,t,n=Date.now()){let r=e.me,i=e.total,a=c1(new Date(n));G.paidDay!==a&&(G.paidDay=a,G.paid={});let o=0,s=0,c=0;r.log.forEach((r,i)=>{let a=e.questionAt(i),l=`${t.topic}/${a.id}`,u=G.paid[l]??0;u<S_.maxPaidPerDay&&(o+=r.score),G.paid[l]=u+1;let d=mb(t.topic,a.card),f=G.ideas[d]??={seen:0,first:0,clues:0,slow:0,last:0};f.seen++,r.first&&f.first++,f.clues+=r.clues,(e.times[i]??0)>lb(a,e.s.learner,!!e.s.deck.big)*1.6&&f.slow++,f.last=n,f.seen>12&&(f.seen*=.7,f.first*=.7,f.clues*=.7,f.slow*=.7);let p=G.review.find(e=>e.topic===t.topic&&e.q===a.id);p?r.right&&r.base>=60?(s++,p.step++,p.step>=w_.length?G.review=G.review.filter(e=>e!==p):p.due=n+w_[p.step]*pb):(p.step=0,p.due=n+w_[0]*pb):!r.flagged&&(r.wrong||r.timeouts||r.base<80)&&G.review.push({topic:t.topic,q:a.id,step:0,due:n+w_[0]*pb}),r.flagged&&!G.retired.includes(l)&&G.retired.push(l),r.right&&r.wrong&&c++;let m=(e.times[i]??0)/lb(a,e.s.learner,!!e.s.deck.big);e.times[i]&&(G.pace[a.kind]=(G.pace[a.kind]??m)*.8+m*.2),r.right&&r.clues&&Sb(`cluewin`),r.right&&a.level===`hard`&&Sb(`hard`),r.callHit&&Sb(`call`),r.first&&Sb(`first`)}),G.review=G.review.slice(-400);let l={name:G.name||`You`,eq:{...G.eq},d:e.runLine(),own:e.ownClock||void 0,first:r.log.filter(e=>e.first).length,fixed:c},u=Cb(t,i),d=G.best[u],f=!t.again&&r.dist>0&&(!d||r.dist>d.dist);f&&(G.best[u]={dist:r.dist,run:l});let p=Math.round(o*S_.perDistance*__[e.s.diff].coins)+(f?S_.newBest:0)+Math.floor(c/2)*S_.fixedTwo;G.coins+=p;let m=C_.race+c*C_.fixed+s*C_.returned,h=gb();_b(m),Sb(`race`),Sb(`fixed`,c),Sb(`back`,s),G.past.some(e=>e.topic===t.topic&&c1(new Date(e.when))===a)||Sb(`topic`),G.neighbors=Math.min(12,G.neighbors+1),G.races++,G.resume=null,o1(),l.first;let g=r.log.filter(e=>e.right&&!e.clues).length,_=e.s.diff,v,y;_!==`hard`&&g>=i*.8?v={diff:_===`easy`?`medium`:`hard`,why:`You got ${g} of ${i} with no clues.`}:_!==`easy`&&r.log.filter(e=>e.base<=p_[3].points).length>i/2&&(v={diff:_===`hard`?`medium`:`easy`,why:`A few of these were steep.`});let b=Object.values(G.pace),x=b.reduce((e,t)=>e+t,0)/(b.length||1);G.races>=2&&G.set.clock===`normal`&&(x>2||r.log.filter(e=>e.timeouts).length>=2)&&(y={clock:x>3?`2`:`1.5`,why:`You like time to think.`});let S=r.log.findIndex(e=>e.right&&e.wrong);return{coins:p,newBest:f,had:d?d.dist:null,xp:m,level:{from:h,to:gb()},brought:s,run:l,suggest:v,pace:y,fixed:S>=0?{q:e.questionAt(S),why:e.questionAt(S).why}:void 0}}function Tb(e,t){let n=e.d.map((t,n)=>t-(n?e.d[n-1]:0)),r=Math.max(0,...n),i=n.indexOf(r),a=0,o=0;for(let e of n)a=e>=100?a+1:0,o=Math.max(o,a);return r>=m_.wormWin?`Came through the Wormhole`:e.fixed&&e.fixed>=2?`Fixed ${e.fixed} mistakes mid-flight`:o>=3?`${o} Hyperspeed answers in a row`:e.first&&e.first>=t*.6?`Got ${e.first} of ${t} on the first try`:n.length>3&&n.at(-1)>=80?`Finished with a big surge`:e.fixed?`Turned a wrong guess into a right answer`:r>0?`Best jump: ${r} on question ${i+1}`:`Flew the whole way`}var Eb=(e,t,n)=>Math.max(1,Math.round(e.reduce((e,r)=>e+Math.min(ub(r,t,n),lb(r,t,n)*1.4)+12,0)/60)),e8=(e,t)=>{let n=e.big?t?4:6:t?m_.quickRace:g_.find(e=>e.id===G.set.learner).questions;return 3+e.lesson.cards.length*.5+Eb(e.questions.filter(e=>!e.twinOf&&e.level===`medium`).slice(0,n),G.set.learner,!!e.big)},t8=e=>Math.max(1,m_.fullRace/e.slots.length),n8=(e,t)=>!t.done&&t.q===e.slots.length,r8=(e,t)=>!!e.slots[t.q]?.worm&&!t.wormAsked,i8=(e,t)=>t.worm||n8(e,t),a8=(e,t)=>!t.done&&!i8(e,t)&&!r8(e,t)&&t.calls>0&&!t.called&&!t.clues&&!t.wrong&&!t.timeouts,o8=(e,t)=>!t.done&&!i8(e,t)&&!r8(e,t)&&t.clues<m_.maxClues,s8=(e,t)=>o8(e,t)&&t.scout,c8=e=>p_[e.level].points;function l8(e,t,n,r,i){if(n8(e,t)){let e=t.second,n=t.log[e],i=r?Math.max(n.score,m_.secondLookLift):n.score,a=t.log.map((t,n)=>n===e?{...t,score:i,second:r}:t);return{...t,log:a,dist:t.dist+i-n.score,done:!0}}let a=r&&t.called&&!t.wrong,o=r&&!t.worm&&n>=m_.tailMinPoints&&i!==void 0&&i-t.dist>=m_.tailGap,s=Math.round(n*(o?m_.tailBoost:1))+(a?m_.callBonus:0),c=r&&!t.worm&&t.level===0&&!t.clues&&!t.wrong&&!t.timeouts&&!t.power.length,l=r&&t.wrong>0,u=t.fixed+ +!!l,d=c?t.clean+1:0,f=t.offer;d>=m_.cleanForReward&&(d=0,f=!t.shield||!t.scout);let p=[...t.log,{score:s,base:n,clues:t.clues,wrong:t.wrong,timeouts:t.timeouts,called:t.called,callHit:a,tail:o,worm:t.worm,clean:c,first:r&&!t.wrong&&!t.timeouts&&!t.clues,power:t.power,flagged:!1,right:r}],m=t.q+1,h={...t,q:m,log:p,dist:t.dist+s,clean:d,offer:f,fixed:u,scout:t.scout||l&&u%m_.fixedForScout===0,level:0,clues:0,crossed:[],wrong:0,timeouts:0,called:!1,worm:!1,wormAsked:!1,power:[]};return m===e.slots.length&&(h.second=function(e,t){let n=e.log.findIndex(e=>!e.worm&&!e.flagged&&e.score<m_.secondLookBelow);return n>=0&&t-1-n>=m_.secondLookGap?n:-1}(h,m),h.done=h.second<0),h}function u8(e,t,n,r){let i=e.slots[t.q].choices?e.slots[t.q].choices-t.crossed.length:9;return t.clues>=m_.maxClues||i<=1?l8(e,t,p_[3].points,!1,r):{...t,clues:t.clues+1,level:Math.min(3,t.level+n)}}function d8(e,t,n){if(n.t===`pick`)return!t.offer||!n.pick||t[n.pick]?t:{...t,offer:!1,[n.pick]:!0};if(n.t===`flag`){let r=n.v??t.log.length-1,i=t.log[r];if(t.flagUsed||!i||i.flagged)return t;let a=Math.max(i.score,m_.flagLift);return{...t,flagUsed:!0,done:t.done||t.second===r&&t.q===e.slots.length,dist:t.dist+a-i.score,log:t.log.map((e,t)=>t===r?{...e,score:a,flagged:!0}:e)}}if(t.done||n.q!==t.q||n.t===`cheer`)return t;if(r8(e,t))return n.t===`worm`?{...t,wormAsked:!0,worm:n.v===1}:t;let r=i8(e,t);switch(n.t){case`call`:return a8(e,t)?{...t,called:!0,calls:t.calls-1}:t;case`clue`:return o8(e,t)?{...u8(e,t,1),called:!1}:t;case`scout`:return s8(e,t)?{...u8(e,t,0),called:!1,scout:!1,power:[...t.power,`scout`]}:t;case`right`:return l8(e,t,t.worm?m_.wormWin:c8(t),!0,n.lead);case`timeout`:{if(r)return t.timeouts?l8(e,t,m_.wormMiss,!1,n.lead):{...t,timeouts:1};let i={...t,called:!1,timeouts:t.timeouts+1};return t.shield&&t.clues<m_.maxClues?u8(e,{...i,shield:!1,power:[...t.power,`shield`]},0,n.lead):u8(e,i,1,n.lead)}case`wrong`:{if(r)return l8(e,t,m_.wormMiss,!1,n.lead);let i=e.slots[t.q].choices;if(i&&(n.v===void 0||t.crossed.includes(n.v)||n.v<0||n.v>=i))return t;let a={...t,called:!1,wrong:t.wrong+1,crossed:i?[...t.crossed,n.v]:t.crossed};return t.shield&&t.clues<m_.maxClues?u8(e,{...a,shield:!1,power:[...t.power,`shield`]},0,n.lead):u8(e,a,(i?2:1)+ +!!t.called,n.lead)}default:return t}}var f8=(e,t)=>e.questions.find(e=>e.twinOf===t.id)??t,p8=class{s;id;race;me={q:0,level:0,clues:0,crossed:[],wrong:0,timeouts:0,called:!1,worm:!1,wormAsked:!1,power:[],calls:m_.callsPerRace,shield:!1,scout:!1,clean:0,fixed:0,offer:!1,dist:0,log:[],flagUsed:!1,done:!1,second:-1,seq:0};events=[];clock;tried=[];firstGuess={};reveal=null;near=0;runners=[];seq=0;perm=[];spent=0;times=[];ownClock;onEvent;isWord;extraSpelling=!1;lastSlot=-1;secondId;constructor(e,t=`me`){this.s=e,this.id=t,this.race={slots:e.order.map((t,n)=>({choices:t.choices?.length??0,worm:n===m_.wormSlot&&!!e.worm}))},this.ownClock=!!e.hostClock&&e.hostClock!==e.clock,this.arm()}get slot(){return this.reveal?this.lastSlot:this.me.q}get offered(){return!this.reveal&&r8(this.race,this.me)}get second(){return!this.reveal&&n8(this.race,this.me)}get q(){if(this.reveal)return this.shown;let e=this.me;return n8(this.race,e)?f8(this.s.deck,this.s.order[e.second]):e.worm&&this.s.worm?this.s.worm:this.s.order[Math.min(e.q,this.s.order.length-1)]}shown;questionAt(e){return this.me.log[e]?.worm&&this.s.worm?this.s.worm:this.s.order[e]}get total(){return this.s.order.length}get dist(){return Math.round(this.me.dist*t8(this.race))}get points(){return Math.round((this.me.worm?m_.wormWin:n8(this.race,this.me)?m_.secondLookLift:c8(this.me))*t8(this.race))}get can(){let e=!this.reveal&&!this.offered;return{call:e&&a8(this.race,this.me),clue:e&&o8(this.race,this.me),scout:e&&s8(this.race,this.me)}}get single(){return i8(this.race,this.me)}arm(){let e=this.q;this.shown=e,this.clock=db(ub(e,this.s.learner,!!this.s.deck.big),this.s.clock,!!this.s.ready),this.tried=[],this.near=0,this.spent=0;let t=e.choices?.length??0;this.perm=d_([...Array(t).keys()],u_(`${this.s.seed}|${e.id}`))}lead(){return Math.max(0,...this.runners.filter(e=>e.kind!==`best`).map(e=>this.runnerAt(e,this.me.q)))}runnerAt(e,t){if(e.dist)return e.dist(t);let n=e.run?.d??[];return!n.length||t<=0?0:this.me.done?n[n.length-1]:n[Math.min(t,n.length)-1]}shownAt(e,t=this.me.q){return Math.round(this.runnerAt(e,t)*t8(this.race))}send(e){let t={p:this.id,q:this.me.q,s:this.seq++,...e},n=this.me;return this.me=d8(this.race,n,t),this.me!==n&&(this.events.push(t),this.onEvent?.(t)),n}finishIf(e,t,n){return this.me.log.length>e.log.length||n8(this.race,e)&&this.me.done?(this.lastSlot=e.q,this.times.push(this.spent),this.reveal={v:t,say:n,reveal:!0,gained:Math.round((this.me.dist-e.dist)*t8(this.race)),log:this.me.log[n8(this.race,e)?e.second:this.me.log.length-1]},this.clock=fb(this.clock,`feedback`),this.reveal):(this.clock=(e=>({...e,left:Math.max(e.left,e.total*h_.topUp),warned:!1}))(this.clock),{v:t,say:n,reveal:!1,gained:0})}wrongSay(e){return ob(this.q,e)??(this.me.clues<m_.maxClues&&!this.single?`Not that one. Here's a clue.`:`Not that one.`)}answer(e){if(this.reveal||this.offered||this.me.done)return{v:`again`,say:``,reveal:!1,gained:0};let t=this.q,n=ib(t,e,{nearLeft:(this.extraSpelling?99:__[this.s.diff].nearMiss)-this.near,isWord:this.isWord,tried:this.tried,deckAnswers:this.s.deck.questions.filter(e=>e.kind===`text`&&e.answer!==t.answer&&!t.accept.includes(e.answer)).map(e=>e.answer)});if(n.v===`again`)return n.near&&this.near++,{v:`again`,say:n.say??`Try that again.`,reveal:!1,gained:0,near:n.near};if(n.v===`right`)return this.finishIf(this.send({t:`right`,lead:this.lead()}),`right`,t.why);this.tried.push(e),this.firstGuess[this.me.q]??=e;let r=ob(t,e)??n.say??this.wrongSay(e);return this.finishIf(this.send({t:`wrong`,lead:this.lead()}),`wrong`,r)}choose(e){if(this.reveal||this.offered||this.me.done||this.me.crossed.includes(e))return{v:`again`,say:`That one is crossed out.`,reveal:!1,gained:0};let t=this.q;if(ab(t,e))return this.finishIf(this.send({t:`right`,lead:this.lead()}),`right`,t.why);this.firstGuess[this.me.q]??=t.choices[e];let n=this.wrongSay(t.choices[e]);return this.finishIf(this.send({t:`wrong`,v:e,lead:this.lead()}),`wrong`,n)}clue(){return this.finishIf(this.send({t:`clue`}),`help`,``)}scout(){return this.finishIf(this.send({t:`scout`}),`help`,``)}call(){this.send({t:`call`})}worm(e){this.send({t:`worm`,v:+!!e}),this.arm()}pick(e){this.send({t:`pick`,pick:e})}timeout(){return this.finishIf(this.send({t:`timeout`,lead:this.lead()}),`time`,`Here's some help.`)}flag(){let e=this.me.dist;return this.send({t:`flag`,v:this.lastSlot>=this.total?this.me.second:this.lastSlot}),Math.round((this.me.dist-e)*t8(this.race))}next(){this.reveal&&(this.reveal=null,this.me.done||this.arm())}startClock(){this.clock=(e=>({...e,running:!0}))(this.clock)}readyClock(){this.clock=(e=>({...e,ready:!0}))(this.clock)}hold(e,t){this.clock=t?fb(this.clock,e):((e,t)=>({...e,stops:e.stops.filter(e=>e!==t)}))(this.clock,e)}tick(e){!this.reveal&&!this.clock.stops.length&&(this.spent+=e/1e3);let t=function(e,t){if(!(e.running&&e.ready&&!e.off&&!e.stops.length&&e.left>0)||t<=0)return{clock:e};let n=Math.max(0,e.left-t/1e3);return n===0?{clock:{...e,left:n},event:`timeout`}:!e.warned&&n<=e.total*h_.warnAt?{clock:{...e,left:n,warned:!0},event:`warn`}:{clock:{...e,left:n}}}(this.clock,e);return this.clock=t.clock,t.event}runLine(){return[...Array(this.me.log.length).keys()].map(e=>e===this.me.log.length-1?this.me.dist:((e,t)=>e.log.slice(0,t).reduce((e,t)=>e+t.score,0))(this.me,e+1))}resume(){return{topic:this.s.topic,diff:this.s.diff,learner:this.s.learner,quick:this.s.quick,clock:this.s.clock,seed:this.s.seed,order:this.s.order.map(e=>e.id),worm:this.s.worm?.id,events:this.events,when:Date.now(),friends:this.s.friends,others:this.runners.filter(e=>e.run&&e.kind===`recorded`).map(e=>e.run)}}restore(e){for(let t of e.slice(0,500)){let e=t;e&&typeof e==`object`&&typeof e.t==`string`&&Number.isInteger(e.q)&&(this.me=d8(this.race,this.me,{...e,p:this.id}),this.events.push({...e,p:this.id}),this.seq=Math.max(this.seq,(e.s|0)+1))}this.arm()}},m8=e=>p_[e.level].name,h8={};function g8(e,t){let n=wb(e,t);if(t.again)return _8(e,t,n);let r=K(`div`,{class:`panel col`}),i=K(`main`,{class:`lesson`},r);r.append(K(`h1`,{class:`cyan`,style:`font-size:1.05rem`},Y(`One last thing. No score.`)),cx(t.deck.after,i=>{t.after=i,i&&Sb(`after`),c0(i?`right`:`soft`);let a=t.deck.lesson.cards[t.deck.after.card],o=q(Y(`See the results`),()=>_8(e,t,n),`main big`);r.replaceChildren(K(`h2`,{tabindex:`-1`},Y(i?`You've got it.`:`Not yet. Here's that idea again.`)),K(`p`,{class:`say`},...a2(t.deck.after.why)),...i?[]:[K(`div`,{class:`note`},...a2(a.example)),K(`div`,{class:`rule`},...a2(a.rule)),K(`p`,{class:`dim`},...a2(a.whyTrue??a.why))],o),o.focus(),u2(`${Y(i?`You've got it.`:`Not yet. Here's that idea again.`)} ${o2(t.deck.after.why)}`)})),v2(`after`,i,{scene:`town`,tune:`town`,focus:`.ask`})}function _8(e,t,n){let r=t8(e.race),i=e.dist,a=e.total,o=e.me,s=e=>Math.round(e*r),c=t.title,l=[{name:G.name||Y(`You`),kind:`you`,eq:G.eq,d:i,hi:Tb(n.run,a),own:e.ownClock},...e.runners.filter(e=>e.kind!==`best`).map(t=>({name:t.name,kind:t.kind,eq:t.eq,d:s(t.run?t.run.d[t.run.d.length-1]:e.runnerAt(t,a)),hi:t.run?Tb(t.run,a):Y(`Still flying`),own:t.run?.own}))].sort((e,t)=>t.d-e.d),u=o.log.map((t,n)=>({l:t,i:n,q:e.questionAt(n)})).filter(e=>e.l.score<100&&!e.l.flagged),d=u.map(e=>e.q.id).filter(t=>e.s.order.some(e=>e.id===t)),f=K(`span`,{class:`huge num gold`},String(J.calm?i:0)),p=K(`span`,{class:`num`},`+${J.calm?n.coins:0}`),m=K(`div`,{class:`hero`},K(`h1`,{style:`font-size:1.2rem`},t.again?Y(`Practice flight done`):c),K(`div`,null,f),K(`p`,{style:`font-size:1.35rem;font-weight:800`},Y(`You're {z}.`,{z:Y(x_(i))}))),h=t.again?null:n.newBest?n.had===null?Y(`First flight here. That's your best to beat.`):Y(`New best! {a} farther than before.`,{a:s(o.dist-n.had)}):Y(`Your best here is {b}. You were {a} away.`,{a:Math.max(0,s((n.had??0)-o.dist)),b:s(n.had??0)}),g=t.before!==void 0&&t.after!==void 0?K(`div`,{class:`row`},K(`span`,{class:`stat ${t.before?`mint`:``}`},Y(`Before:`),` `,t.before?Y(`got it`):Y(`not yet`)),K(`span`,{class:`stat ${t.after?`mint`:``}`},Y(`After:`),` `,t.after?Y(`got it`):Y(`not yet`))):t.after===void 0?null:K(`span`,{class:`stat`},Y(`After:`),` `,t.after?Y(`got it`):Y(`not yet`)),_=K(`main`,{class:`page results`},m,K(`div`,{class:`row`},q(Y(`Fly again`),()=>{rx({...t,again:void 0,runs:t.friends?t.runs:[],after:void 0})},`main big`),d.length>0&&q(Y(`Fly these again`),()=>function(e,t){let n=t.map(t=>e.deck.questions.find(e=>e.id===t)).filter(e=>!!e).map(t=>f8(e.deck,t));if(!n.length)return rx(e);ax({...e,again:t,runs:[],friends:!1,host:void 0,before:void 0,after:void 0},{topic:e.topic,deck:e.deck,diff:G.set.diff,learner:G.set.learner,quick:!0,clock:G.set.clock,ready:G.set.ready,seed:f_(),order:n,friends:!1})}(t,d),`big`),h8.share&&!t.again&&q(Y(`Challenge a friend`),()=>{let e=document.getElementById(`share`);e?.scrollIntoView({behavior:J.calm?`auto`:`smooth`}),e?.querySelector(`button`)?.focus({preventScroll:!0})},``),q(Y(`Menu`),yx,`ghost`)),K(`div`,{class:`two`},K(`div`,{class:`panel col`},g,h&&K(`p`,{style:`font-weight:750`},h),n.fixed&&K(`div`,{class:`note`},K(`b`,{class:`mint`},Y(`One thing you fixed: `)),...a2(n.fixed.why)),K(`div`,{class:`row`},K(`span`,{class:`stat gold`},w2(t4(),`pix`,22,22),p,` `,Y(`coins`)),K(`span`,{class:`stat`},`+${n.xp} XP`),e.s.diff!==`easy`&&K(`span`,{class:`dim small`},Y(`{d} pays x{n}`,{d:Y(__[e.s.diff].name),n:__[e.s.diff].coins}))),n.level.to>n.level.from&&K(`p`,{class:`gold`,style:`font-weight:800`},Y(`Pilot level {n}!`,{n:n.level.to})),xb.length>0&&K(`p`,{class:`mint`},Y(`Mission done: {m}`,{m:xb.splice(0).map(e=>Y(e)).join(`, `)})),n.brought>0&&K(`p`,{class:`mint`},Y(`You brought back {n} from last time.`,{n:n.brought})),n.suggest&&K(`div`,{class:`row`},K(`span`,null,Y(n.suggest.why)),q(Y(`Try {d}?`,{d:Y(__[n.suggest.diff].name)}),()=>{G.set.diff=n.suggest.diff,rx({...t,again:void 0,runs:[],friends:!1,host:void 0,after:void 0})},`small`)),n.pace&&K(`div`,{class:`row`},K(`span`,null,Y(n.pace.why)),q(Y(`Use the {c} clock`,{c:n.pace.clock+`x`}),()=>{G.set.clock=n.pace.clock,m2(Y(`Saved. You can change it in Settings.`))},`small`))),K(`div`,{class:`panel`},K(`h2`,null,l.length>1?Y(`How far everyone got`):Y(`Your flight`)),K(`table`,{class:`table`},K(`tbody`,null,l.map(e=>K(`tr`,null,K(`td`,null,w2(S2(e.eq,66,40),`pix`)),K(`td`,null,K(`b`,null,e.name),e.kind!==`you`&&K(`span`,{class:`tag`},Y(e.kind)),e.own&&K(`span`,{class:`tag`},Y(`own clock`)),K(`div`,{class:`small dim`},e.hi)),K(`td`,{class:`num`},K(`b`,{class:`gold`},String(e.d)),K(`div`,{class:`small dim`},Y(x_(e.d)))))))))),u.length>0&&K(`section`,{class:`panel col`},K(`h2`,null,Y(`What you missed`)),K(`p`,{class:`dim small`},Y(`These come back in later flights, after 1, 3, 7 and 14 days.`)),u.map(({l:t,i:n,q:r})=>{let i=e.firstGuess[n];return K(`details`,null,K(`summary`,null,K(`span`,null,...a2(r.ask))),K(`div`,{class:`col`,style:`gap:.4rem;padding:.2rem 0 .8rem`},i===void 0?K(`p`,{class:`dim`},t.clues?Y(`You got there with help.`):Y(`This one flew less than Hyperspeed.`)):K(`p`,null,K(`b`,null,Y(`Your first guess: `)),...a2(r.kind===`expression`?`[[${i}]]`:i),`. `,...a2(ob(r,i)??``)),K(`p`,null,K(`b`,{class:`mint`},Y(`Answer`)+`: `),...a2(r.kind===`expression`?`[[${r.answer}]]`:r.answer)),K(`ol`,{style:`margin:0;padding-left:1.4rem`},r.steps.map(e=>K(`li`,null,...a2(e)))),K(`p`,{class:`small dim`},Y(`From the notes: `),K(`q`,null,...a2(r.source)))))})),h8.share&&!t.again?K(`section`,{class:`panel col`,id:`share`},h8.share(e,t,n)):null),v=[{id:`me`,name:``,kind:`you`,eq:G.eq,dist:i},...e.runners.filter(e=>e.kind!==`best`).slice(0,3).map(e=>({id:e.id,name:e.name,kind:e.kind,eq:e.eq,dist:s(e.run?.d.at(-1)??0)}))],y=()=>{};v2(`results`,_,{focus:`h1`,leave:()=>{J.midF=.44,y(),removeEventListener(`resize`,b)}});let b=()=>{let e=m.getBoundingClientRect(),t=innerWidth<=760;J.midF=t?.44:.66,J.setView({x:0,y:0,w:innerWidth,h:Math.max(180,e.height*(t?.62:1))})};if(J.setMode(`none`),J.startRace(v,`me`,i),b(),addEventListener(`resize`,b),s0(`race`,y_(i)),h8.victory?.(),!J.calm){let e=0;y=h0((t,r)=>{e+=r;let a=1-(1-Math.min(1,e/1.1))**3,o=Math.max(0,Math.min(1,(e-.9)/.8));f.textContent=String(Math.round(i*a));let s=p.textContent;p.textContent=`+${Math.round(n.coins*o)}`,s!==p.textContent&&Math.floor(e*12)!==Math.floor((e-r)*12)&&c0(`coin`),o>=1&&y()}),n.level.to>n.level.from&&g0(1.8,()=>{c0(`level`),m2(Y(`Pilot level {n}!`,{n:n.level.to})),J.spark(J.px.W/2,J.px.H*.2,160,[22,23,17,12],120,40,1.4,2)})}u2(`${Y(`You flew {d}, {z}.`,{d:i,z:Y(x_(i))})} ${h??``}`)}var v8=null,y8=!1;async function b8(){if(!(v8||y8)){y8=!0;try{let e=await fetch(`./words.txt`);if(e.ok){let t=await e.text();t.length>1e5&&(v8=new Set(t.split(/\s+/)))}}catch{}y8=!1}}var x8=e=>!!v8?.has(e.toLowerCase()),S8=[`Go, go, go!`,`Look at you fly!`,`Save me a seat!`,`That was slick!`,`Wave back!`,`Keep it burning!`],C8={},w8={};function T8(e,t){let n=()=>t8(e.race),r=!t.friends,i=()=>innerWidth<=760,a=!1,o=null,s=!1,c=null,l=()=>{},u=0;b8(),e.isWord=x8,e.extraSpelling=G.set.spelling;let d=()=>[{id:`me`,name:G.name||Y(`You`),kind:`you`,eq:G.eq,dist:e.dist},...e.runners.map(t=>({id:t.id,name:t.name,kind:t.kind,eq:t.eq,dist:e.shownAt(t)}))],f=new Map,p=new Map,m=[],h=K(`div`,{class:`scene`,"aria-hidden":`true`}),g=K(`div`,{class:`nextz num`}),_=K(`div`,{class:`bartop`}),v=K(`i`),y=K(`span`,{class:`num`}),b=K(`div`,{class:`clock`,"aria-hidden":`true`},v),x=K(`div`,{class:`map`,role:`group`,"aria-label":Y(`Map bar, from Earth to the edge of the universe`)}),S=K(`div`,{class:`track`}),C=K(`b`),w=K(`div`,{class:`in`}),T=K(`section`,{class:`q`,"aria-label":Y(`Question`)},w),E=new Map,D=K(`div`),ee=K(`main`,{class:`race`},K(`h1`,{class:`sr`},t.title),K(`div`,{class:`scene-wrap`,style:`position:relative;min-height:0`},h,_),K(`div`,{style:`position:relative`},x,D),T);v_.forEach((e,t)=>S.append(K(`div`,{class:`zone`,style:`left:${t*10}%`,"data-z":t},w2(T2(t),`pix`,18,18),K(`span`,null,Y(t===7?`Galaxy edge`:t===10?`The edge`:e.name))))),S.prepend(K(`div`,{class:`rail`},C)),x.append(S);let O=e=>e.kind===`you`?Y(`live`):e.kind===`best`?Y(`your recorded best`):Y(e.kind);for(let e of d()){let t=K(`button`,{type:`button`,class:`mini ${e.id===`me`?`me`:``}`,onclick:()=>te(e.id)},w2(S2(e.eq,44,26,e.kind===`best`),`pix`,44,26),K(`span`,null,e.name));E.set(e.id,t),S.append(t);let n=K(`div`,{class:`lane num ${e.id===`me`?`me`:``}`}),r=K(`div`,{class:`off num`});f.set(e.id,n),p.set(e.id,r),h.append(n,r)}h.append(g);let k=[];function A(){let t=d(),r=S.clientWidth||300,a=[];C.style.width=`${Math.min(100,e.dist/10)}%`;for(let e of[...t].sort((e,t)=>e.dist-t.dist)){let t=Math.min(1e3,e.dist)/1e3*r,n=0;for(;a.some(e=>e.row===n&&Math.abs(e.x-t)<62)&&n<2;)n++;a.push({x:t,row:n});let i=E.get(e.id);i.style.left=`${t}px`,i.style.bottom=`${27+n*33}px`,i.style.zIndex=e.id===`me`?`3`:`2`,i.setAttribute(`aria-label`,Y(`{who}, {kind}, at {d}, {z}. See this ship.`,{who:e.name,kind:O(e),d:e.dist,z:Y(x_(e.dist))}))}x.style.height=`${(i()?94:98)+Math.max(0,...a.map(e=>e.row))*24}px`;let o=y_(e.dist);S.querySelectorAll(`.zone`).forEach((e,t)=>{e.classList.toggle(`now`,t===o),e.classList.toggle(`next`,t===Math.min(10,o+1))}),k.forEach(e=>e.remove()),k=[],J.marks=[];let s=(e,t,n,r,i)=>{if(e<=0)return;let a=K(`i`,{class:`mark `+n,style:`left:${Math.min(100,e/10)}%;background:${t}`,title:r});S.append(a),k.push(a),J.marks.push({v:e,c:i})};if(!G.set.fewer){let t=0;e.me.log.forEach(e=>{let r=t;t+=e.score,(e.callHit||e.power.length||e.tail||e.worm)&&s(Math.round(t*n()),`var(--cyan)`,``,Y(`Skill move used here`),W.cyan),e.score<m_.secondLookBelow&&!e.worm&&e.second===void 0&&s(Math.round(r*n()),`var(--rose)`,`glow`,Y(`A missed question may come back`),W.rose)});for(let t of e.runners)t.run&&s(Math.round(t.run.d[t.run.d.length-1]*n()),t.kind===`best`?`var(--mint)`:`var(--gold)`,`best`,t.kind===`best`?Y(`Your best`):Y(`{who}'s finish`,{who:t.name}),t.kind===`best`?W.mint:W.gold)}}function te(t){if(o===t||t===`me`)return M(t===`me`?E.get(`me`):E.get(t));o=t,J.focus=t;let n=d().find(e=>e.id===t),i=e.runners.find(e=>e.id===t);r&&e.hold(`card`,!0),c0(`tap`);let a=K(`div`,{class:`card`,role:`dialog`,"aria-label":n.name},K(`div`,{class:`row`},w2(S2(n.eq,66,38,n.kind===`best`),`pix`,66,38),K(`b`,{style:`font-size:1.15rem`},n.name),K(`span`,{class:`tag`},O(n)),i.run?.own&&K(`span`,{class:`tag`},Y(`own clock`))),K(`div`,null,K(`b`,{class:`gold num`},String(n.dist)),` `,Y(x_(n.dist)),n.kind!==`best`&&`, ${Y(`place {n}`,{n:(e=>1+d().filter(t=>t.kind!==`best`&&t.dist>d().find(t=>t.id===e).dist).length)(t)})}`),K(`div`,{class:`small dim`},Y(`Question {a} of {b}`,{a:Math.min(e.total,e.me.q+1),b:e.total}),n.kind===`best`?``:`. ${Y(`Last jump`)}: ${j(i)}`),q(Y(`Back to me`),()=>M(E.get(t)),`small`));a.addEventListener(`keydown`,e=>{e.key===`Escape`&&(e.stopPropagation(),M(E.get(t)))}),D.replaceChildren(a),a.querySelector(`button`).focus(),u2(`${n.name}, ${O(n)}. ${n.dist}, ${Y(x_(n.dist))}.`)}let j=t=>{let r=e.me.q,i=Math.round((e.runnerAt(t,r)-e.runnerAt(t,r-1))/1),a=p_.findIndex(e=>i>=e.points);return r?`${Y(p_[a<0?3:a].name)}, ${Math.round(i*n())}`:Y(`at the start line`)};function M(t){o?(o=null,J.focus=`me`,e.hold(`card`,!1),D.replaceChildren(),t?.focus()):t===E.get(`me`)&&u2(Y(`You are at {d}, {z}.`,{d:e.dist,z:Y(x_(e.dist))}))}function ne(e,t=`zonecall`){t===`zonecall`&&h.querySelectorAll(`.zonecall`).forEach(e=>e.remove());let n=K(`div`,{class:t},e);return h.append(n),g0(t===`zonecall`?2.1:1.3,()=>n.remove()),n}function re(e=!1){for(let e of d()){let t=J.lane(e.id);t&&e.id!==`me`&&(t.dist=e.dist)}e||(A(),ie())}function ie(){let t=e.runners.map(t=>({id:t.id,gap:Math.abs(e.shownAt(t)-e.dist)})).sort((e,t)=>e.gap-t.gap),n=ee.classList.contains(`kb`)?0:i()?3:6;t.forEach((e,t)=>{let r=J.lane(e.id);r&&(r.hidden=t>=n)})}let N=K(`div`,{class:`col`,style:`gap:.4rem`}),ae=K(`p`,{class:`fb`}),P=K(`div`,{class:`worth`}),oe=K(`div`,{class:`row`}),se=null,ce=e=>String(Math.round(e*n()));function le(n=!0){if(p2(),c=null,se=null,s)return;if(T.scrollTop=0,e.reveal)return function(n){let r=e.q,i=n.log,a=n.v===`right`,o=q(e.me.done?Y(`Fire the beam`):Y(`Next question`),()=>{e.next(),A(),le()},`main big`,{"data-next":``}),s=a?i.second?Y(`Got it this time`):i.worm?Y(`Through the Wormhole!`):i.callHit?Y(`Called it!`):i.clean?Y(`Clean answer`):Y(`Right`):Y(`Here's how it works`),c=e.me.offer?K(`div`,{class:`note col`,style:`gap:.4rem`},K(`b`,null,Y(`Two clean answers in a row. Pick one:`)),K(`div`,{class:`row`},[`shield`,`scout`].filter(t=>!e.me[t]).map(t=>q(Y(t===`shield`?`Shield: your next miss keeps your level`:`Scout: a clue that keeps your level`),()=>{e.pick(t),c0(`level`),fe(t===`shield`?[W.cyan,W.ice]:[W.gold,W.butter],40),be(),c.replaceChildren(K(`b`,{class:`mint`},Y(t===`shield`?`Shield ready`:`Scout ready`))),u2(Y(t===`shield`?`Shield ready`:`Scout ready`)),o.focus()},`small`)))):null,l=K(`div`,{class:`col`,style:`gap:.4rem`},!e.me.flagUsed&&!i.flagged?q(Y(`This question is wrong`),()=>{let n=e.flag(),i=`${t.topic}/${r.id}`;G.retired.includes(i)||G.retired.push(i),be();let a=J.lane(`me`);a&&(a.dist=e.dist),A(),l.replaceChildren(K(`p`,{class:`mint`},Y(`Thanks. It won't come up again.`)+(n>0?` `+Y(`You move up {n}.`,{n}):``))),u2(l.textContent??``),o.focus()},`small ghost`):null);t2(w,K(`div`,{class:`qhead`},K(`span`,{class:a?`mint`:`gold`,style:`font-size:1.25rem`},s),K(`span`,{class:`gold num`,style:`font-size:1.25rem`},`+${n.gained}`)),K(`p`,{class:`dim small`},...a2(r.ask)),K(`p`,{class:`qtext`,tabindex:`-1`},...a?[]:[Y(`Answer`)+`: `,...a2(r.kind===`expression`?`[[${r.answer}]]`:r.answer),`. `],...a2(r.why)),i.tail&&K(`p`,{class:`cyan`},Y(`Tailwind: you were far behind, so this one flew 50% farther.`)),!a&&n.v===`wrong`&&n.say&&n.say!==r.why&&K(`p`,null,K(`b`,null,Y(`Your guess: `)),...a2(n.say)),K(`div`,{class:`row after`},o,c),K(`details`,{open:!a},K(`summary`,null,Y(`Every step`)),K(`ol`,{style:`margin:.2rem 0 .6rem;padding-left:1.4rem`},r.steps.map(e=>K(`li`,null,...a2(e)))),K(`p`,{class:`small dim`},Y(`From the notes: `),K(`q`,null,...a2(r.source))),l)),(c?c.querySelector(`button`):o)?.focus({preventScroll:!0})}(e.reveal);if(e.me.done)return function(){if(s)return;s=!0,C8.stop?.(),M(),ee.classList.add(`over`);let n=e.dist>=1e3;T.replaceChildren();let r=!1,i=()=>{r||(r=!0,removeEventListener(`keydown`,a,!0),g8(e,t))},a=e=>{e.key!==`Tab`&&(e.preventDefault(),i())};for(let e of d()){let t=J.lane(e.id);t&&(t.dist=e.dist)}setTimeout(Ce,30),A();let o=n?Y(`You've reached the edge of the universe.`):Y(`You flew {d}, {z}.`,{d:e.dist,z:Y(x_(e.dist))}),c=K(`div`,{class:`endcall`},K(`p`,null,o),q(Y(`See the results`),i,`main`));u2(o),addEventListener(`keydown`,a,!0),s0(n?`off`:`race`,y_(e.dist)),g0(J.calm?.1:.9,()=>{n?(J.openEdge(),J.onEnd=()=>{ee.append(c),g0(3.2,i)}):(c0(`beam`,e.dist/1e3),J.fireBeams(),ee.append(c),g0(3,i))})}();if(e.offered)return function(){let t=t=>{e.worm(t),t&&(c0(`roll`),J.tunnel()),be(),le()};t2(w,K(`div`,{class:`qhead`},Y(`Question {a} of {b}`,{a:e.me.q+1,b:e.total})),K(`h2`,{class:`qtext`,tabindex:`-1`},Y(`A Wormhole opens. Take it?`)),K(`p`,null,Y(`One much harder question, one try, no clues. Right flies {a}. A miss flies {b}.`,{a:ce(180),b:ce(30)})),K(`div`,{class:`row`},q(Y(`Take the Wormhole`),()=>t(!0),`big`),q(Y(`Normal question, up to {n}`,{n:ce(100)}),()=>t(!1),`big ghost`))),w.querySelector(`.qtext`).focus({preventScroll:!0}),c0(`zone`)}();let r=e.q,i=e.me,a=e.second;e.startClock(),u=0,N=K(`div`,{class:`col`,style:`gap:.4rem`}),ae=K(`p`,{class:`fb`}),P=K(`div`,{class:`worth num`}),oe=K(`div`,{class:`row`}),c=a6(r,e.perm,t=>de(e.answer(t),t),t=>de(e.choose(t),r.choices[t]));let o=a?Y(`Second look: same idea, one try`):i.worm?Y(`Wormhole: one try`):Y(`Question {a} of {b}`,{a:i.q+1,b:e.total}),l=K(`h2`,{class:`qtext`,tabindex:`-1`},...a2(r.ask));t2(w,K(`div`,{class:`qhead`},K(`span`,null,o),y),b,l,P,N,ae,c.el,oe,function(){let e=K(`div`,{class:`col`,style:`gap:.4rem`}),t=K(`details`,{class:`pads`},K(`summary`,null,Y(`Scratch pad`)),e),n=!1;return t.addEventListener(`toggle`,()=>{if(!t.open||n)return;n=!0;let r=K(`canvas`,{class:`pad`,width:760,height:150,role:`img`,"aria-label":Y(`Drawing pad. The box above it does the same job with typing.`)}),i=r.getContext(`2d`),a=!1;i.strokeStyle=`#1b1450`,i.lineWidth=3,i.lineCap=`round`;let o=e=>{let t=r.getBoundingClientRect();return[(e.clientX-t.left)/t.width*r.width,(e.clientY-t.top)/t.height*r.height]};r.addEventListener(`pointerdown`,e=>{a=!0,r.setPointerCapture(e.pointerId),i.beginPath(),i.moveTo(...o(e)),i.lineTo(...o(e)),i.stroke()}),r.addEventListener(`pointermove`,e=>{a&&(i.lineTo(...o(e)),i.stroke())});for(let e of[`pointerup`,`pointercancel`])r.addEventListener(e,()=>{a=!1});e.append(K(`textarea`,{rows:2,"aria-label":Y(`Scratch notes`),placeholder:Y(`Think here. Nobody sees it, and it is never scored.`)}),r,K(`div`,{class:`row`},q(Y(`Clear drawing`),()=>i.clearRect(0,0,r.width,r.height),`small ghost`)))}),t}()),G.set.ready&&e.clock.total&&G.set.clock!==`off`&&(se=q(Y(`Ready, start my clock`),()=>{e.readyClock(),se?.remove(),se=null,c?.focus()},`small`),oe.before(se)),ue(),pe(),n&&l.focus({preventScroll:!0}),G.set.read&&me()}function ue(){let t=e.me,n=e.q,r=e.can,i=Math.min(3,t.level+1);P.replaceChildren(e.second?Y(`Right lifts it to {n}. A miss costs nothing.`,{n:ce(80)}):t.worm?Y(`Right flies {a}. A miss flies {b}.`,{a:ce(180),b:ce(30)}):`${Y(m8(t))}: ${Y(`a right answer flies {n}`,{n:ce(p_[t.level].points+(t.called?m_.callBonus:0))})}${t.called?` `+Y(`(called)`):``}`);for(let e=u;e<t.clues;e++)N.append(K(`div`,{class:`clue`},w2(E2(),`pix`,32,26),K(`div`,null,K(`b`,{class:`cyan`},Y(`Clue {n}`,{n:e+1})+`: `),...a2(n.clues[e]))));u=t.clues,c?.cross(t.crossed),oe.replaceChildren(...[r.clue&&q(Y(`Clue, then {n}`,{n:ce(p_[i].points)}),()=>de(e.clue(),``),`small`),r.scout&&q(Y(`Use Scout: free clue`),()=>de(e.scout(),``),`small`),r.call&&q(Y(`Call it: +{n}`,{n:ce(20)}),()=>{e.call(),c0(`notice`),ue(),u2(Y(`Called. Right on the first try adds {n}. A miss drops one extra level.`,{n:ce(20)})),c?.focus()},`small`,{title:Y(`Say you are sure. Right first try adds {n}. A miss drops one extra level.`,{n:ce(20)})}),t.shield&&K(`span`,{class:`tag cyan`},Y(`Shield ready`)),t.called&&K(`span`,{class:`tag gold`},Y(`Called: right on the first try adds {n}`,{n:ce(20)}))].filter(e=>!!e))}function de(t,n){if((e.reveal||t.v===`again`)&&t.v===`again`){t.say&&(ae.textContent=t.say,u2(t.say),c0(`notice`));return}if(!t.reveal){t.v===`wrong`||t.v===`time`?(J.wobble(`me`),c0(`soft`)):t.v===`help`&&c0(`clue`);let r=e.me.power.at(-1)===`shield`&&t.v!==`help`;r&&fe([W.cyan,W.ice,W.white],34),ae.replaceChildren(...a2(t.say),r?` `+Y(`Your Shield kept your level.`):``);let i=t.v===`wrong`?w8.explain?.(e,n):null;i&&ae.append(` `,i),ue(),u2([o2(t.say),r?Y(`Your Shield kept your level.`):``,Y(`Clue {n}`,{n:e.me.clues})+`: `+o2(e.q.clues[e.me.clues-1]??``),Y(`A right answer now flies {n}.`,{n:ce(p_[e.me.level].points)})].filter(Boolean).join(` `)),be(),t.v===`wrong`&&e.q.kind!==`choice`&&c?.clear(),c?.focus();return}let r=t.log,i=t.v===`right`,a=d().map(e=>({id:e.id,d:J.lane(e.id)?.dist??0})),o=J.lane(`me`)?.dist??0;if(be(),h.querySelector(`.first`)?.remove(),i)c0(`right`),J.surge(`me`,e.dist,r.worm?1.2:r.base/100,r.callHit),r.worm&&(fe([W.violet,W.cyan,W.pink,W.white],120),J.tunnel());else{J.wobble(`me`),c0(`soft`);let t=J.lane(`me`);t&&(t.dist=e.dist)}re();for(let t of a)t.id!==`me`&&t.d>=o&&t.d>0&&e.dist>e.shownAt(e.runners.find(e=>e.id===t.id))&&(c0(`gust`),J.gust(t.id));if(t.gained&&!G.set.fewer){let e=ne(`+${t.gained}`,`gain num`);e.style.left=innerWidth<700?`26%`:`30%`,e.style.top=innerWidth<700?`30%`:`22%`}le();let s=r.clues?Y(r.clues===1?`with one clue`:`with {n} clues`,{n:r.clues}):``;u2([i?Y(`Right`)+(s?`, `+s:``)+`.`:Y(`Here's how it works.`),r.callHit?Y(`You called it.`):``,r.tail?Y(`Tailwind pushed you farther.`):``,Y(`You flew {n}.`,{n:t.gained}),o2(t.say===e.q.why?t.say:e.q.why),Y(`You're at {d}, {z}.`,{d:e.dist,z:Y(x_(e.dist))}),e.runners.filter(e=>e.kind!==`best`).slice(0,3).map(t=>Y(`{who}, {kind}, is at {d}.`,{who:t.name,kind:Y(t.kind),d:e.shownAt(t)})).join(` `)].filter(Boolean).join(` `))}let fe=(e,t)=>{let n=J.lane(`me`);n&&J.spark(n.view.pose.x,n.view.pose.y,t,e,90,0,.8,2)};function pe(){let t=e.clock,n=t.off||e.reveal||e.offered;b.style.visibility=n?`hidden`:``,v.style.width=`${t.left/t.total*100}%`;let r=Math.ceil(t.left),i=t.off?Y(`Clock off`):t.stops.length?Y(`Clock stopped`):r>=60?`${Math.floor(r/60)}:${String(r%60).padStart(2,`0`)}`:Y(`{n} seconds`,{n:r});y.textContent!==i&&(y.textContent=i)}function me(){let t=e.q;if(e.reveal||e.offered)return void f2(e.reveal?`${t.why} ${t.steps.join(`. `)}`:Y(`A Wormhole opens. Take it?`));e.hold(`reading`,!0),f2(`${t.ask} ${(e.perm.length?e.perm.map(e=>t.choices[e]):[]).join(`. `)}`,()=>e.hold(`reading`,!1))||e.hold(`reading`,!1)}function he(t){if(!(s||t===a)){a=t,e.hold(`pause`,t),t&&p2(),ee.querySelector(`.pauseveil`)?.remove(),T.style.position=`relative`;for(let e of[w])e.inert=t;if(t){let e=q(Y(`Keep flying`),()=>he(!1),`main big`);T.append(K(`div`,{class:`pauseveil`},K(`div`,{class:`col center`},K(`h2`,null,Y(`Paused`)),K(`p`,{class:`dim`},Y(`The question is hidden and the clock has stopped. Your race is saved.`)),K(`div`,{class:`row`,style:`justify-content:center`},e,q(Y(`Save and leave`),ye,`ghost`))))),e.focus()}else(c?w.querySelector(`.qtext`):w.querySelector(`[data-next]`))?.focus()}}let ge=(e,t)=>[w2(e,`pix`,22,22),K(`span`,{class:`tl`},t)],_e=()=>ge(e4(G.set.mute?`off`:`on`),G.set.mute?Y(`Sound on`):Y(`Mute`)),ve=q(_e(),()=>{G.set.mute=!G.set.mute,a0(),o1(),t2(ve,_e())},`small ghost`);_.append(q(ge(e4(`read`),Y(`Read it`)),()=>d2.on?(p2(),e.hold(`reading`,!1)):me(),`small ghost`,{"aria-label":Y(`Read it to me`)}),ve,q(ge(e4(`pause`),Y(`Pause`)),()=>he(!0),`small ghost`));let ye=()=>{be(),yx()};function be(){s||(G.resume={...e.resume(),before:t.before,deck:G.decks[t.topic]||!t.topic.startsWith(`deck-`)?void 0:t.deck,others:t.runs},o1())}let xe=e=>{e.key===`Escape`&&(o?M(E.get(o)):he(!a))},Se=()=>{e.hold(`hidden`,document.hidden),document.hidden&&p2()};function Ce(){let e=h.getBoundingClientRect();J.setView({x:e.left,y:e.top,w:e.width,h:e.height}),ie(),A()}let we=window.visualViewport,Te=()=>{let e=!!we&&i()&&innerHeight>0&&we.height<Ee*.72&&document.activeElement?.tagName===`INPUT`;e!==ee.classList.contains(`kb`)&&(ee.classList.toggle(`kb`,e),setTimeout(Ce,20))},Ee=Math.max(innerHeight,we?.height??0),et=new ResizeObserver(()=>Ce());J.onZone=t=>{if(s0(`race`,t),!(s&&e.dist>=1e3)&&(ne(Y(v_[t].name)),t>0&&r&&!J.calm)){let e=K(`div`,{class:`cheer`},w2(C2((t*5+G.races)%12,3),`pix`,42,42),K(`span`,null,Y(S8[t%S8.length])));h.append(e),c0(`cheer`),g0(2,()=>e.remove())}},J.onSpots=(t,n)=>{let r=h.clientWidth,i=h.getBoundingClientRect();for(let n of t){let t=f.get(n.id),a=p.get(n.id),o=n.id===`me`,s=o?null:e.runners.find(e=>e.id===n.id);if(t.style.display=n.hidden||n.side?`none`:``,a.style.display=!n.hidden&&n.side?``:`none`,n.hidden)continue;let c=Math.round(n.dist),l=o?G.name||Y(`You`):s.name,u=`${l}${o||s.kind===`best`?``:`, ${Y(s.kind)}${s.run?.own?`, `+Y(`own clock`):``}`} ${c}`;if(!n.side)t.textContent!==u&&(t.textContent=u),t.style.transform=`translate(${Math.round(Math.max(0,Math.min(r-160,o?0:n.x-i.left-60)))}px,${Math.round(n.y-i.top+3)}px)`;else{let e=o?n.side>0?`${l} ▶`:`◀ ${l}`:n.side>0?`${l} ${Y(`ahead`)} ${n.gap} ▶`:`◀ ${l} ${Y(`behind`)} ${-n.gap}`;a.textContent!==e&&(a.textContent=e),a.className=`off num ${n.side<0?`l`:``}`,a.style.transform=`translateY(${Math.round(n.y-i.top+n.h*.4)}px)`}}let a=G.set.fewer?n.filter(e=>e.v%100==0):n;for(;m.length<a.length;){let e=K(`div`,{class:`sign num`});m.push(e),h.append(e)}m.forEach((e,t)=>{let n=a[t];if(e.style.display=n?``:`none`,!n)return;let r=n.v%100==0;e.className=`sign num ${r?`z`:``}`;let o=r?Y(v_[n.v/100].name)+` `+n.v:String(n.v);e.textContent!==o&&(e.textContent=o),e.style.transform=`translateX(${Math.round(n.x*J.px.k-i.left+4)}px)`});let o=y_(e.dist)+1,c=o<=10&&!s?Y(`{z} in {n}`,{z:Y(v_[o].name),n:o*100-e.dist}):``;g.textContent!==c&&(g.textContent=c)},v2(`race`,ee,{tune:`race`,focus:!1,leave:()=>{s=!0,l(),et.disconnect(),p2(),removeEventListener(`keydown`,xe),document.removeEventListener(`visibilitychange`,Se),we?.removeEventListener(`resize`,Te),J.onSpots=void 0,J.onZone=void 0,J.marks=[],C8.stop?.()}}),J.startRace(d(),`me`,e.dist),Ce(),et.observe(h),addEventListener(`keydown`,xe),document.addEventListener(`visibilitychange`,Se),we?.addEventListener(`resize`,Te),ee.addEventListener(`focusin`,Te),ee.addEventListener(`focusout`,()=>setTimeout(Te,80)),l=h0((t,n)=>{if(s)return;let r=e.tick(n*1e3);if(r===`timeout`)de(e.timeout(),``);else if(r===`warn`){let t=Y(`{n} seconds left. Then you get a clue.`,{n:Math.ceil(e.clock.left)});ae.textContent=t,u2(t),c0(`notice`)}pe()}),C8.start?.(e,t,()=>{re()}),r&&!e.runners.length&&e.me.q===0&&g0(.4,()=>{if(!s&&!e.me.log.length){let e=K(`div`,{class:`cheer first`},Y(`Fly once to set your best`));h.append(e),g0(3.2,()=>e.remove())}}),le()}var E8=[[`normal`,`Normal`],[`1.5`,`1.5x longer`],[`2`,`2x longer`],[`off`,`Off`]];function ex(e,t,n,r,i){let a=K(`p`,{class:`small dim`}),o=()=>{s.forEach((e,r)=>e.setAttribute(`aria-pressed`,String(t[r][0]===n()))),a.textContent=i?.()??``},s=t.map(([e,t])=>q(t,()=>{r(e),o1(),o()},`small`));return o(),K(`div`,{class:`col`,style:`gap:.25rem`},K(`h3`,null,e),K(`div`,{class:`row`,role:`group`,"aria-label":e},s),i&&a)}var tx={},nx=e=>G.retired.filter(t=>t.startsWith(e+`/`)).map(t=>t.slice(e.length+1));function rx(e){let{deck:t}=e,n=e.host,r={diff:n?.diff??G.set.diff},i=n?.seed??f_(),a=()=>function(e,t){let n=u_(t.seed),r=e=>!e.twinOf&&!t.skip?.includes(e.id)&&!t.skip?.includes(e.ask),i=e.questions.filter(e=>r(e)&&e.level!==`wormhole`),a=e.big?t.quick?4:6:t.quick?m_.quickRace:g_.find(e=>e.id===t.learner).questions,o=Math.min(a,i.length),s=__[t.diff].mix,c=[Math.round(s[0]*o),Math.round(s[1]*o),0];c[2]=o-c[0]-c[1],c[2]<0&&(c[1]+=c[2],c[2]=0);let l=[`easy`,`medium`,`hard`],u=[],d=t.learner===`early`?o:Math.floor(o/2),f=!1,p=l.map(e=>d_(i.filter(t=>t.level===e),n).sort((e,n)=>Number(t.want?.includes(n.id)??!1)-Number(t.want?.includes(e.id)??!1))),m=(e,n)=>{let r=p[e],i=r.findIndex(e=>t.learner===`early`?e.kind===`choice`:e.kind!==`choice`||u.filter(e=>e.kind===`choice`).length<d);return i<0&&!n&&(i=r.length?0:-1),i<0?!1:(u.push(r.splice(i,1)[0]),!0)};if(t.first&&r(e.questions[0])&&e.questions[0].level!==`wormhole`){let t=l.indexOf(e.questions[0].level);p[t]=p[t].filter(t=>t!==e.questions[0]),u.push(e.questions[0]),c[c[t]?t:c.indexOf(Math.max(...c))]--}c.forEach((e,t)=>{for(let n=0;n<e;n++)if(!m(t,!0)){let e=[t,...t===0?[1,2]:t===1?[0,2]:[1,0]];(e.some(e=>m(e,!0))||e.some(e=>m(e,!1)))&&(f||=p[t].length===0)}});let h={easy:0,medium:1,hard:2,wormhole:3},g=t.first?u.slice(0,1):[],_=u.slice(g.length).map((e,t)=>({q:e,k:h[e.level]+n()*1.1+t*1e-6})).sort((e,t)=>e.k-t.k).map(e=>e.q),v=e.questions.filter(e=>r(e)&&e.level===`wormhole`&&e.kind!==`choice`);return{order:[...g,..._],worm:o===m_.fullRace&&v.length?v[Math.floor(n()*v.length)]:void 0,note:f?`This set is short on ${t.diff} questions, so the nearest ones fill in.`:void 0}}(t,{diff:r.diff,learner:G.set.learner,quick:e.quick,seed:i,first:!n&&G.races===0,skip:nx(e.topic),want:hb(e.topic,t,i)}),o=K(`p`,{class:`dim`}),s=K(`p`,{class:`gold`}),c=()=>{let r=a(),i=n?.order?.length??r.order.length,c=G.best[Cb(e,i)];o.textContent=Y(`{n} questions, about {m} minutes.`,{n:i,m:Eb(r.order,G.set.learner,!!t.big)})+(r.note?` `+r.note:``),s.textContent=c?Y(`Your best here: {d}, {z}.`,{d:ix(c.dist,i),z:Y(x_(ix(c.dist,i)))}):Y(`No best yet. Fly once to set it.`)},l=K(`main`,{class:`page`,style:`max-width:760px`},K(`div`,{class:`top`},q(Y(`Menu`),yx,`ghost`),K(`h1`,null,e.title)),K(`div`,{class:`panel col`},K(`div`,{class:`row`},w2(S2(G.eq,96,56,!1,!0),`pix`,144,84),K(`div`,{class:`grow`},s,o)),K(`div`,{class:`row`},q(Y(`Launch`),()=>{let o=a(),s=o.order,c=o.worm;if(n?.order){let e=e=>t.questions.find(t=>t.id===e);s=n.order.map(e).filter(e=>!!e),c=n.worm?e(n.worm):void 0}ax(e,{topic:e.topic,deck:t,diff:r.diff,learner:G.set.learner,quick:e.quick,clock:G.set.clock,hostClock:n?.clock,ready:G.set.ready,seed:i,order:s,worm:c,friends:e.friends,note:o.note})},`main big grow`),q(Y(`See the lesson again`),()=>lx(e),`ghost`))),e.runs.length>0&&K(`div`,{class:`panel col`,style:`gap:.4rem`},K(`h2`,null,Y(`Flying against`)),e.runs.map(e=>K(`div`,{class:`row`},w2(S2(e.eq,66,38),`pix`,66,38),K(`b`,null,e.name),K(`span`,{class:`tag`},Y(`recorded`)),e.own&&K(`span`,{class:`tag`},Y(`own clock`))))),K(`div`,{class:`panel col`,style:`gap:1.1rem`},!n&&ex(Y(`How long`),[[`q`,Y(`Quick flight`)],[`f`,Y(`Full race`)]],()=>e.quick?`q`:`f`,t=>{e.quick=G.set.quick=t===`q`,c()}),n?K(`p`,null,Y(`Same questions as your friend: {d}.`,{d:Y(__[n.diff].name)})):ex(Y(`Difficulty`),Object.keys(__).map(e=>[e,Y(__[e].name)]),()=>r.diff,e=>{r.diff=G.set.diff=e,c()},()=>({easy:Y(`Mostly remembering. Coins x1.`),medium:Y(`Use it somewhere new. Coins x1.5.`),hard:Y(`Mix two ideas. Coins x2.`)})[r.diff]),ex(Y(`Clock`),E8.map(([e,t])=>[e,Y(t)]),()=>G.set.clock,e=>{G.set.clock=e},()=>Y(`Speed never scores. When time runs out you just get a clue.`)),K(`label`,{class:`row`,style:`min-height:48px;flex-wrap:nowrap`},K(`input`,{type:`checkbox`,checked:G.set.ready,onchange:e=>{G.set.ready=e.target.checked,o1()}}),Y(`Start each clock when I press Ready`)),!n&&ex(Y(`My level`),g_.map(e=>[e.id,Y(e.name)]),()=>G.set.learner,e=>{G.set.learner=e,c()},()=>Y(`Sets the clocks, the number of questions and how much gets read to you.`))),tx.friends?.(e));c(),v2(`lobby`,l,{scene:`town`,tune:`town`,title:e.title})}var ix=(e,t)=>Math.round(e*Math.max(1,10/t));function ax(e,t,n){let r=new p8(t);if(r.runners=function(e,t){let n=e.runs.filter(e=>e.d.length===t||e.d.length===t+1).slice(0,6).map((e,t)=>({id:`r`+t,name:e.name,kind:`recorded`,eq:e.eq,run:e})),r=G.best[Cb(e,t)];return r&&!e.friends&&!e.again&&n.push({id:`best`,name:Y(`Your best`),kind:`best`,eq:r.run.eq,run:r.run}),n}(e,r.total),n){r.restore(n),T8(r,e);return}let i=(t.deck.notesText??t.deck.title).split(`
`).map(e=>e.trim()).filter(Boolean).slice(0,9),a=G.launches>0;G.launches++,o1();let o=!1,s=()=>{o||(o=!0,removeEventListener(`keydown`,c,!0),T8(r,e))},c=e=>{[`Shift`,`Control`,`Alt`,`Meta`,`Tab`].includes(e.key)||(e.preventDefault(),e.stopPropagation(),J.skipLaunch())};v2(`launch`,K(`main`,{class:`launch`,onclick:()=>J.skipLaunch()},K(`h1`,{class:`sr`},Y(`Launching`)),q(Y(`Skip`),()=>J.skipLaunch(),`ghost small`)),{scene:`launch`,tune:`off`,focus:!1,leave:()=>{o=!0,removeEventListener(`keydown`,c,!0)}}),u2(Y(`Your notes fold into a paper plane, and the plane opens into your ship.`)),addEventListener(`keydown`,c,!0),J.startLaunch(i,a,s)}function ox(){let e=G.resume;if(!e)return yx();let t=r6(e.topic)?.deck??e.deck??G.decks[e.topic],n=e=>t?.questions.find(t=>t.id===e),r=e.order.map(n);if(!t||!r.length||r.some(e=>!e))return G.resume=null,o1(),m2(Y(`That race changed since you left, so here is a fresh one.`)),t?rx(hx(e.topic,t.title,t)):yx();ax({...hx(e.topic,t.title,t),quick:e.quick,before:e.before,runs:e.others??[],friends:!!e.friends},{topic:e.topic,deck:t,diff:e.diff,learner:e.learner,quick:e.quick,clock:G.set.clock,ready:G.set.ready,seed:e.seed,order:r,worm:e.worm?n(e.worm):void 0,friends:!!e.friends},e.events)}var sx=e=>{let t=J.px.k;J.spark((e.left+e.right)/2/t,e.top/t,26,[22,12,11,17],70,60,.9,2)};function cx(e,t){let n=d_([...(e.choices??[]).keys()],u_(e.id+e.ask)),r=K(`div`,{class:`fb`}),i=a6(e,n,n=>{let i=ib(e,n,{nearLeft:1});i.v===`again`?(r.textContent=i.say??Y(`Try that again.`),u2(r.textContent)):t(i.v===`right`,n)},n=>t(ab(e,n),e.choices[n]));return K(`div`,{class:`col`},K(`p`,{class:`ask`,tabindex:`-1`},...a2(e.ask)),i.el,r)}function lx(e){let{deck:t}=e,n=t.lesson,r=[],i=0,a=K(`div`,{class:`steps`,"aria-hidden":`true`}),o=K(`div`,{class:`panel flip`}),s=K(`span`,{class:`dim small`}),c=K(`main`,{class:`lesson`},K(`div`,{class:`row`,style:`width:min(100%,668px);justify-content:space-between`},q(Y(`Menu`),yx,`ghost small`),K(`span`,{class:`tag`},t.title),q(Y(`Skip to the race`),()=>rx(e),`ghost small`)),o,K(`div`,{style:`width:min(100%,652px)`},a)),l=()=>{i++,f()},u=(e=Y(`Next`))=>q(e,l,`main big`,{"data-next":``}),d=e=>(G.set.read||G.set.learner===`early`)&&q(Y(`Read it to me`),()=>f2(e),`small ghost`);function f(){i&&c0(`fold`),s.textContent=``,o.replaceChildren(r[i]()),o.classList.remove(`flip`),o.offsetWidth,o.classList.add(`flip`),a.replaceChildren(...r.map((e,t)=>K(`i`,{class:t<=i?`on`:``}))),i&&o.querySelector(`h2,.ask`)?.focus({preventScroll:!0}),scrollTo(0,0)}r.push(()=>{let n=K(`div`,{class:`col`},K(`h1`,{class:`cyan`,style:`font-size:1.05rem`},Y(`Take a guess first. No score.`)),cx(t.before,r=>{e.before=r,c0(r?`right`:`soft`),r&&sx(o.getBoundingClientRect()),n.replaceChildren(K(`h2`,{tabindex:`-1`},Y(r?`Yes!`:`Good guess. Here's the twist.`)),K(`p`,{class:`say`},...a2(t.before.why)),u(Y(`Show me why`))),u2(`${r?Y(`Yes!`):``} ${o2(t.before.why)}`),n.querySelector(`[data-next]`).focus()}),d(t.before.ask));return n}),r.push(()=>K(`div`,{class:`col`},K(`h2`,{class:`cyan`,style:`font-size:1.05rem`,tabindex:`-1`},Y(`The big idea`)),K(`p`,{class:`ask`},...a2(n.bigIdea)),K(`p`,{class:`say dim`},...a2(n.comparison)),u(),d(n.bigIdea+` `+n.comparison))),n.cards.forEach((e,t)=>r.push(()=>function(e,t){let n=K(`div`,{class:`col`}),r=d_([...e.choices.keys()],u_(e.ask+t)),i=K(`p`,{class:`fb`}),a=[],s=a6({kind:`choice`,choices:e.choices,answer:e.right,ask:e.ask},r,()=>{},t=>{e.choices[t]===e.right?(c0(`right`),sx(o.getBoundingClientRect()),o.classList.remove(`flip`),o.offsetWidth,o.classList.add(`flip`),t2(n,K(`h2`,{style:`font-size:1.15rem`,class:`mint`,tabindex:`-1`},Y(`Right.`),` `,K(`span`,{style:`color:#fff`},...a2(e.why))),K(`div`,{class:`rule`},...a2(e.rule)),e.whyTrue&&K(`p`,{class:`say`},...a2(e.whyTrue)),K(`p`,{class:`dim`},Y(`It's called`),` `,K(`b`,{class:`gold`},...a2(e.name)),`.`),u()),u2(`${Y(`Right.`)} ${o2(e.why)} ${o2(e.rule)} ${o2(e.whyTrue??``)} ${Y(`It's called`)} ${o2(e.name)}.`),n.querySelector(`[data-next]`).focus()):(a.push(t),s.cross(a),i.replaceChildren(...a2(e.wrongWhy?.[t]??Y(`Not quite. Look at the example again.`))),c0(`soft`),u2(o2(i.textContent??``)))});n.append(K(`div`,{class:`say`},...a2(e.example)),K(`p`,{class:`ask`,tabindex:`-1`},...a2(e.ask)),s.el,i);let c=d(`${e.example} ${e.ask} ${e.choices.join(`. `)}`);return c&&n.append(c),n}(e,t))),n.worked?.length&&r.push(()=>{let e=1,t=K(`ol`,{class:`say`,style:`margin:0;padding-left:1.4rem;display:grid;gap:.6rem`}),r=q(Y(`Next step`),()=>i(),`main big`),i=()=>{if(e>n.worked.length)return l();let i=K(`li`,{class:`clue`,style:`display:list-item`},...a2(n.worked[e-1]));t.append(i),e>1&&u2(o2(n.worked[e-1])),++e>n.worked.length&&r.replaceChildren(Y(`Got it`))};return i(),K(`div`,{class:`col`},K(`h2`,{class:`cyan`,style:`font-size:1.05rem`,tabindex:`-1`},Y(`One worked all the way`)),t,r)}),r.push(()=>{var t=e.topic;let r=G.lessons.includes(t)?0:(G.lessons.push(t),G.lessons=G.lessons.slice(-300),_b(C_.lesson),Sb(`lesson`),o1(),C_.lesson);return c0(`level`),setTimeout(()=>sx(o.getBoundingClientRect()),60),K(`div`,{class:`col`},K(`h2`,{style:`font-size:1.8rem`,tabindex:`-1`},Y(`You're ready to fly.`)),K(`div`,{class:`col`,style:`gap:.5rem`},n.cards.map(e=>K(`div`,{class:`note`},K(`b`,{class:`gold`},...a2(e.name)),K(`div`,null,...a2(e.rule))))),r>0&&K(`p`,{class:`mint`},Y(`+{n} XP for a new lesson`,{n:r})),q(Y(`To the launch pad`),()=>rx(e),`main big`))}),f(),v2(`lesson`,c,{scene:`town`,tune:`town`,focus:`.ask`,title:void 0})}var ux={},dx=(e,t,n=`application/json`)=>{let r=K(`a`,{href:URL.createObjectURL(new Blob([t],{type:n})),download:e});document.body.append(r),r.click(),r.remove(),setTimeout(()=>URL.revokeObjectURL(r.href),4e3)};function fx(){let e=G.set,t=(t,n,r,i)=>K(`label`,{class:`row`,style:`min-height:48px;flex-wrap:nowrap`},K(`input`,{type:`checkbox`,checked:e[n],onchange:t=>{let r=t.target;r.checked&&i&&!i()?r.checked=!1:(e[n]=r.checked,o1(),y2(),a0())}}),K(`span`,null,t,r&&K(`span`,{class:`dim small`,style:`display:block;font-weight:500`},r))),n=(t,n)=>K(`label`,null,t,K(`input`,{type:`range`,min:`0`,max:`1`,step:`0.05`,value:String(e[n]),oninput:t=>{e[n]=Number(t.target.value),a0(),o1()},onchange:()=>c0(`coin`)})),r=K(`input`,{type:`file`,accept:`.json,.txt,application/json`,class:`sr`,"aria-label":Y(`Import a save file`),onchange:async()=>{let e=r.files?.[0];e&&(e.size<5e6&&function(e){try{if(e.length>5e6)return!1;let t=JSON.parse(e.slice(e.indexOf(`{`),e.lastIndexOf(`}`)+1));return t?.app!==E_||!e1(t.save)?!1:(G={...r1(t.save),ask:G.ask},a1(),!0)}catch{return!1}}(await e.text())?(y2(),m2(Y(`Your save is back.`)),fx()):m2(Y(`That file isn't a save from this game.`)),r.value=``)}}),i=!1,a=q(Y(`Delete everything`),()=>{i?(function(){try{localStorage.removeItem(E_)}catch{}G=T_()}(),y2(),m2(Y(`All gone. Nothing is stored here now.`)),yx()):(i=!0,a.replaceChildren(Y(`Press again to delete it all`)),setTimeout(()=>{i=!1,a.replaceChildren(Y(`Delete everything`))},5e3))},`ghost`);v2(`settings`,K(`main`,{class:`page`},K(`div`,{class:`top`},q(Y(`Menu`),yx,`ghost`),K(`h1`,null,Y(`Settings`))),K(`div`,{class:`two`},K(`section`,{class:`panel col`},K(`h2`,null,Y(`Flying`)),ex(Y(`My level`),g_.map(e=>[e.id,Y(e.name)]),()=>e.learner,t=>{e.learner=t}),ex(Y(`Difficulty`),Object.keys(__).map(e=>[e,Y(__[e].name)]),()=>e.diff,t=>{e.diff=t}),ex(Y(`Clock`),E8.map(([e,t])=>[e,Y(t)]),()=>e.clock,t=>{e.clock=t}),t(Y(`Start each clock when I press Ready`),`ready`),t(Y(`Extra spelling help`),`spelling`,Y(`Free tries for near misses on every level.`)),K(`label`,null,Y(`Nickname`),K(`input`,{type:`text`,maxlength:`16`,value:G.name,autocomplete:`off`,placeholder:Y(`Silly is good, like Captain Noodle`),oninput:e=>{G.name=e.target.value.replace(/[^\p{L}\p{N} _.'-]/gu,``).slice(0,16),o1()}}),K(`span`,{class:`small dim`},Y(`Don't use your real name.`)))),K(`section`,{class:`panel col`},K(`h2`,null,Y(`Sound and sight`)),n(Y(`Music`),`music`),n(Y(`Effects`),`fx`),t(Y(`Mute everything`),`mute`),t(Y(`Read questions to me`),`read`,Y(`Uses your browser's voice.`)),t(Y(`High contrast`),`contrast`),t(Y(`Fewer markers`),`fewer`),ex(Y(`Motion`),[[`auto`,Y(`Match my device`)],[`less`,Y(`Less`)],[`full`,Y(`Full`)]],()=>e.motion,t=>{e.motion=t,y2()}),ex(Y(`Effects level`),[[`auto`,Y(`Automatic`)],[`low`,Y(`Low`)],[`high`,Y(`High`)]],()=>e.power,t=>{e.power=t}),ex(Y(`Language`),[[`en`,`English`],[`es`,`Español`]],()=>e.lang,t=>{e.lang=t,a1(),y2(),fx()},()=>Y(`Lessons stay in the language of the notes.`))),K(`section`,{class:`panel col`},K(`h2`,null,Y(`Your progress`)),K(`p`,{class:`dim`},G.ask===!0?Y(`Saved in this browser only. Nothing is sent anywhere.`):Y(`Not being saved. It lasts until you close this page.`)),G.ask===!0?q(Y(`Stop saving on this device`),()=>{G.ask=!1,a1(),fx()},`ghost`):q(Y(`Save my progress`),()=>{G.ask=!0,a1(),fx()}),K(`div`,{class:`row`},q(Y(`Export`),()=>dx(`warpstudy-save.json`,s1())),q(Y(`Import`),()=>r.click()),r),a),K(`section`,{class:`panel col`},K(`h2`,null,Y(`More`)),ux.ai&&q(Y(`Connect my AI`),ux.ai),ux.learned&&q(Y(`What I've learned about you`),ux.learned),ux.pages?.()))),{scene:`town`,tune:`town`,title:Y(`Settings`)})}var px=new Map,mx={percent:e=>{e.poly([[4,8],[22,4],[29,12],[22,20],[4,17]],W.gold),e.poly([[4,8],[22,4],[23,5],[5,10]],W.butter),e.disc(25,12,1.5,W.ink);for(let[t,n]of[[9,9],[16,14]])e.disc(t,n+.5,2,W.crimson),e.px(t,n,W.gold);for(let t=0;t<7;t++)e.px(9+t,15-t,W.crimson)},cells:e=>{e.disc(11,12,8,W.sea),e.disc(21,12,8,W.sea),e.disc(11,12,6,W.mint),e.disc(21,12,6,W.mint),e.disc(10,12,3,W.purple),e.disc(22,12,3,W.purple);for(let t of[9,21])e.line(t,10,t+2,14,W.rose),e.line(t+2,10,t,14,W.rose)},ww1:e=>{e.poly([[3,6],[15,4],[28,7],[29,19],[16,20],[4,18]],W.tan),e.poly([[3,6],[13,4],[12,12],[4,13]],W.steel),e.poly([[13,4],[22,5],[21,11],[12,12]],W.brick),e.poly([[21,6],[28,7],[29,19],[20,18]],W.teal),e.line(9,9,18,15,W.ink),e.line(18,15,25,11,W.ink);for(let[t,n]of[[9,9],[18,15],[25,11]])e.disc(t,n,2,W.red),e.px(t,n,W.butter)},deriv:e=>{e.rect(4,2,1,19,W.silver),e.rect(3,20,27,1,W.silver);for(let t=0;t<48;t++){let n=t/2,r=19-n*n/34;e.rect(5+n,r,1,2,W.cyan)}e.line(9,21,29,4,W.gold),e.disc(20,12,2,W.red)},fractions:e=>{e.disc(16,12,10,W.orange),e.disc(16,12,8,W.butter);for(let t=0;t<6;t++)e.line(16,12,16+Math.cos(t*Math.PI/3)*10,12+Math.sin(t*Math.PI/3)*10,W.red);e.poly([[16,12],[27,8],[27,3],[21,1]],W.night);for(let[t,n]of[[11,8],[12,16],[20,17],[8,13]])e.disc(t,n,1,W.crimson)},photo:e=>{e.disc(26,5,4,W.gold),e.disc(26,5,3,W.butter),e.poly([[4,19],[6,8],[16,5],[21,12],[16,19]],W.sea),e.poly([[4,19],[6,8],[16,5],[12,12]],W.mint),e.line(4,20,17,8,W.teal);for(let[t,n]of[[21,9],[19,7],[22,12]])e.px(t,n,W.butter)},supply:e=>{e.rect(4,2,1,19,W.silver),e.rect(3,20,26,1,W.silver);for(let t of[0,1])e.line(7,4+t,26,18+t,W.pink),e.line(7,18+t,26,4+t,W.cyan);e.disc(16,11.5,3,W.gold),e.disc(16,11.5,1,W.white)},llm:e=>{e.rect(3,4,21,11,W.violet),e.rect(4,5,19,9,W.mist),e.poly([[7,15],[12,15],[7,19]],W.violet);for(let[t,n]of[[6,4],[11,5],[17,3]])e.rect(t,8,n,3,W.indigo);e.rect(21,8,9,9,W.gold),e.rect(22,9,7,7,W.butter),e.rect(24,11,1,1,W.ink),e.rect(25,10,2,1,W.ink),e.rect(27,11,1,1,W.ink),e.rect(25,13,1,1,W.ink),e.rect(26,12,1,1,W.ink),e.rect(25,15,1,1,W.ink)}},hx=(e,t,n)=>({topic:e,title:t,deck:n,quick:G.set.quick,runs:[],friends:!1});function gx(e,t,n){let r=hx(e,t,n);G.lessons.includes(e)?rx(r):lx(r)}var _x={},vx=K(`div`,{style:`position:absolute;inset:0;pointer-events:none;overflow:hidden`});function yx(){let e=q(G.set.still?Y(`Wake the town`):Y(`Still the town`),()=>{G.set.still=!G.set.still,o1(),e.replaceChildren(G.set.still?Y(`Wake the town`):Y(`Still the town`))},`small ghost`),t=e=>()=>{c0(`tap`),(e??bx)()},n=K(`div`,{style:`position:absolute;inset:0;pointer-events:none`}),r=K(`main`,{class:`menu`},n,K(`div`,{class:`col`,style:`gap:1rem;position:relative;z-index:2`},K(`h1`,{class:`logo`},ir),K(`p`,{class:`tagline`},Y(`Learn it, then fly it to the edge of the universe.`)),G.races>0&&K(`div`,{class:`stats`},K(`span`,{class:`stat gold num`},Y(`{n} coins`,{n:G.coins})),K(`span`,{class:`stat num`},Y(`Pilot level {n}`,{n:gb()}))),G.resume&&q(Y(`Keep flying: {t}`,{t:n6.find(e=>e.id===G.resume.topic)?.deck.title??G.resume.deck?.title??Y(`your race`)}),t(ox),`big`),K(`nav`,{class:`keys`,"aria-label":Y(`Main menu`)},q(Y(`Play`),t(xx),`main`),q(Y(`Use my notes`),t(_x.notes)),q(Y(`Friends`),t(_x.friends)),q(Y(`Hangar`),t(_x.hangar)),q([Y(`Season`),_x.badge?.()],t(_x.season)),q(Y(`Settings`),t(fx)))),K(`div`,{class:`stillbtn row`},e),vx);vx.replaceChildren(),v2(`menu`,r,{scene:`town`,tune:`town`,focus:`.keys .main`,title:void 0});let i=()=>{let e=innerWidth<=760;J.setView({x:0,y:e?innerHeight*.08:0,w:innerWidth,h:e?innerHeight*.56:innerHeight}),n.replaceChildren(...function(){let e=J.px.k,t=[],n=(e,t,n)=>{let r=K(`div`,{class:`bubble`},n);r.style.left=`${Math.min(innerWidth-100,Math.max(100,e))}px`,r.style.top=`${t}px`,vx.append(r),setTimeout(()=>r.remove(),1700),u2(n)},r=(e,t,n,r,i,a)=>K(`button`,{type:`button`,class:`hot`,"aria-label":i,style:`left:${e}px;top:${t}px;width:${n}px;height:${r}px`,onclick:a}),i=J.town.pad,a=i.size*e;t.push(r(i.x*e-a*.42,i.y*e-a*.26,a*.84,a*.5,Y(`Your ship. Poke it.`),()=>{J.pokeShip(),n(i.x*e,i.y*e-a*.3,Y(`Vroom! Ready when you are.`))}));for(let i=0;i<Math.min(12,G.neighbors);i++){let a=J.town.spots[i];if(!a)continue;let o=(a.x+6)*e,s=(a.y-6)*e;t.push(r(o-24,s-26,48,48,Y(`{who}, a cartoon neighbor. Poke them.`,{who:Y(b0[i].name)}),()=>{J.pokeFolk(i),n(o,s-24,Y(b0[i].say))}))}return t}())};i();let a=()=>{document.contains(r)?i():removeEventListener(`resize`,a)};addEventListener(`resize`,a)}var bx=()=>xx();function xx(){let e=(e,t)=>q([K(`span`,{class:`row`,style:`justify-content:space-between;width:100%`},w2(function(e){let t=px.get(e);if(!t){let n=new sg(32,24);(mx[e]??(e=>{e.poly([[7,2],[21,2],[26,7],[26,22],[7,22]],W.cream),e.poly([[21,2],[26,7],[21,7]],W.tan);for(let t=0;t<5;t++)e.rect(10,8+t*3,13-t%3*3,1,W.dusk)}))(n),px.set(e,t=i_(n))}return t}(e.id),`pix`,64,48),t===0&&!G.lessons.includes(e.id)?K(`span`,{class:`tag gold`},Y(`Start here`)):G.lessons.includes(e.id)?K(`span`,{class:`tag mint`},Y(`Learned`)):K(`span`,{class:`tag`},Y(e.about))),K(`h2`,null,e.deck.title),K(`span`,null,e.blurb),K(`span`,{class:`small dim`},Y(`About {n} minutes with the lesson`,{n:Math.round(e8(e.deck,!0))}))],()=>{c0(`tap`),gx(e.id,e.deck.title,e.deck)},`topic ${t===0?`first`:``}`),t=Object.entries(G.decks);v2(`play`,K(`main`,{class:`page`},K(`div`,{class:`top`},q(Y(`Menu`),yx,`ghost`),K(`h1`,null,Y(`Pick a topic`))),K(`div`,{class:`cards`},n6.map(e)),t.length>0&&K(`section`,{class:`col`},K(`h2`,null,Y(`From your notes`)),K(`div`,{class:`cards`},t.map(([e,t])=>q([K(`h3`,null,t.title),K(`span`,{class:`small dim`},t.plain?Y(`Straight from your notes`):Y(`Made with an AI, can be wrong`))],()=>gx(e,t.title,t),`topic`)))),K(`div`,{class:`panel row`},w2(C2(1,3),`pix`,42,42),K(`p`,{class:`grow`},Y(`Got a test coming up? Paste your notes and fly those instead.`)),q(Y(`Use my notes`),_x.notes??xx,``))),{scene:`town`,tune:`town`,title:Y(`Pick a topic`)})}(function(){try{let e=localStorage.getItem(E_);if(e&&e.length<5e6){let t=JSON.parse(e);G=t?.ask===!1?{...T_(),ask:!1}:r1(t)}}catch{G=T_()}return G})(),document.title=ir,h2(document.getElementById(`sky`),location.search.includes(`flat`)),y2(),requestAnimationFrame(e=>{f0=e,v0(e)});for(let e of[`pointerdown`,`keydown`])addEventListener(e,i0,{passive:!0});matchMedia(`(prefers-reduced-motion: reduce)`).addEventListener(`change`,y2),addEventListener(`popstate`,()=>{_2!==`menu`&&yx()}),yx(),function(){if(G.ask!==null)return;let e=K(`div`,{class:`savebar`,role:`region`,"aria-label":Y(`Saving`)}),t=t=>{G.ask=t,a1(),e.remove()};e.append(K(`span`,null,Y(`Save your ships and progress on this device? No tracking, no ads.`)),K(`div`,{class:`row`},q(Y(`Save my progress`),()=>t(!0)),q(Y(`Don't save`),()=>t(!1)))),document.body.append(e)}();
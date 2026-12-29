(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var ur=1e3,as=1001,el=1002,tl=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,ee=1030,k=1031,te=1033,A=33776,j=33777,M=33778,ne=33779,re=35840,ie=35841,N=35842,ae=35843,oe=36196,se=37492,ce=37496,le=37488,ue=37489,de=37490,fe=37491,pe=37808,me=37809,he=37810,ge=37811,_e=37812,ve=37813,ye=37814,be=37815,xe=37816,Se=37817,Ce=37818,we=37819,Te=37820,Ee=37821,et=36492,tt=36494,nt=36495,rt=36283,it=36284,at=36285,ot=36286,st=2300,ct=2301,lt=2302,ut=2303,P=2400,dt=2401,ft=2402,pt=3200,mt=`srgb`,F=`srgb-linear`,ht=`linear`,gt=`srgb`,_t=7680,vt=35044,yt=35048,bt=2e3;function xt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var I={};function St(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Ct(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function L(...e){e=Ct(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function wt(...e){e=Ct(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Tt(...e){let t=e.join(` `);t in I||(I[t]=!0,L(...e))}var Et={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},en=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},tn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),nn=1234567,rn=Math.PI/180,an=180/Math.PI;function on(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(tn[e&255]+tn[e>>8&255]+tn[e>>16&255]+tn[e>>24&255]+`-`+tn[t&255]+tn[t>>8&255]+`-`+tn[t>>16&15|64]+tn[t>>24&255]+`-`+tn[n&63|128]+tn[n>>8&255]+`-`+tn[n>>16&255]+tn[n>>24&255]+tn[r&255]+tn[r>>8&255]+tn[r>>16&255]+tn[r>>24&255]).toLowerCase()}function sn(e,t,n){return Math.max(t,Math.min(n,e))}function cn(e,t){return(e%t+t)%t}function ln(e,t,n){return(1-n)*e+n*t}function un(e){return 2**Math.floor(Math.log2(e))}function dn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function fn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=dn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function pn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=dn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var mn={DEG2RAD:rn,RAD2DEG:an,generateUUID:on,clamp:sn,euclideanModulo:cn,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:ln,damp:function(e,t,n,r){return ln(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(cn(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(nn=e);let t=nn+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*rn},radToDeg:function(e){return e*an},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:un,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:L(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:pn,denormalize:fn},R=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=sn(this.x,e.x,t.x),this.y=sn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=sn(this.x,e,t),this.y=sn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(sn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(sn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},hn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:L(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(sn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_n.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_n.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=sn(this.x,e.x,t.x),this.y=sn(this.y,e.y,t.y),this.z=sn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=sn(this.x,e,t),this.y=sn(this.y,e,t),this.z=sn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(sn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return gn.copy(this).projectOnVector(e),this.sub(gn)}reflect(e){return this.sub(gn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(sn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},gn=new z,_n=new hn,vn=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Tt(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(yn.makeScale(e,t)),this}rotate(e){return Tt(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(yn.makeRotation(-e)),this}translate(e,t){return Tt(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(yn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},yn=new vn,bn=new vn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xn=new vn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),Sn=function(){let e={enabled:!0,workingColorSpace:F,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Cn(e.r),e.g=Cn(e.g),e.b=Cn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=wn(e.r),e.g=wn(e.g),e.b=wn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?ht:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[F]:{primaries:t,whitePoint:r,transfer:ht,toXYZ:bn,fromXYZ:xn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:mt},outputColorSpaceConfig:{drawingBufferColorSpace:mt}},[mt]:{primaries:t,whitePoint:r,transfer:gt,toXYZ:bn,fromXYZ:xn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:mt}}}),e}();function Cn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function wn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Tn,En=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Tn===void 0&&(Tn=xt(`canvas`)),Tn.width=e.width,Tn.height=e.height;let t=Tn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Tn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=xt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Cn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Cn(t[e]/255)*255):t[e]=Cn(t[e]);return{data:t,width:e.width,height:e.height}}return L(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},er=0,tr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:er++}),this.uuid=on(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(nr(r[t].image)):e.push(nr(r[t]))}else e=nr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function nr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?En.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(L(`Texture: Unable to serialize Texture.`),{})}var rr=0,ir=new z,ar=class e extends en{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=as,i=as,a=o,s=c,u=w,d=l,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rr++}),this.uuid=on(),this.name=``,this.source=new tr(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=s,this.anisotropy=f,this.format=u,this.internalFormat=null,this.type=d,this.offset=new R(0,0),this.repeat=new R(1,1),this.center=new R(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new vn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ir).x}get height(){return this.source.getSize(ir).y}get depth(){return this.source.getSize(ir).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){L(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ur:e.x-=Math.floor(e.x);break;case as:e.x=e.x<0?0:1;break;case el:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case ur:e.y-=Math.floor(e.y);break;case as:e.y=e.y<0?0:1;break;case el:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ar.DEFAULT_IMAGE=null,ar.DEFAULT_MAPPING=300,ar.DEFAULT_ANISOTROPY=1;var or=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=sn(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=sn(this.x,e.x,t.x),this.y=sn(this.y,e.y,t.y),this.z=sn(this.z,e.z,t.z),this.w=sn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=sn(this.x,e,t),this.y=sn(this.y,e,t),this.z=sn(this.z,e,t),this.w=sn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(sn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},sr=class extends en{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new or(0,0,e,t),this.scissorTest=!1,this.viewport=new or(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new ar({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new tr(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},cr=class extends sr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},lr=class extends ar{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=tl,this.minFilter=tl,this.wrapR=as,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends ar{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=tl,this.minFilter=tl,this.wrapR=as,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},dr=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/fr.setFromMatrixColumn(e,0).length(),i=1/fr.setFromMatrixColumn(e,1).length(),a=1/fr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(mr,e,hr)}lookAt(e,t,n){let r=this.elements;return vr.subVectors(e,t),vr.lengthSq()===0&&(vr.z=1),vr.normalize(),gr.crossVectors(n,vr),gr.lengthSq()===0&&(Math.abs(n.z)===1?vr.x+=1e-4:vr.z+=1e-4,vr.normalize(),gr.crossVectors(n,vr)),gr.normalize(),_r.crossVectors(vr,gr),r[0]=gr.x,r[4]=_r.x,r[8]=vr.x,r[1]=gr.y,r[5]=_r.y,r[9]=vr.y,r[2]=gr.z,r[6]=_r.z,r[10]=vr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],ee=r[2],k=r[6],te=r[10],A=r[14],j=r[3],M=r[7],ne=r[11],re=r[15];return i[0]=a*x+o*T+s*ee+c*j,i[4]=a*S+o*E+s*k+c*M,i[8]=a*C+o*D+s*te+c*ne,i[12]=a*w+o*O+s*A+c*re,i[1]=l*x+u*T+d*ee+f*j,i[5]=l*S+u*E+d*k+f*M,i[9]=l*C+u*D+d*te+f*ne,i[13]=l*w+u*O+d*A+f*re,i[2]=p*x+m*T+h*ee+g*j,i[6]=p*S+m*E+h*k+g*M,i[10]=p*C+m*D+h*te+g*ne,i[14]=p*w+m*O+h*A+g*re,i[3]=_*x+v*T+y*ee+b*j,i[7]=_*S+v*E+y*k+b*M,i[11]=_*C+v*D+y*te+b*ne,i[15]=_*w+v*O+y*A+b*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,ee=_*O-v*D+y*E+b*T-x*w+S*C;if(ee===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/ee;return e[0]=(o*O-s*D+c*E)*k,e[1]=(r*D-n*O-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*O-c*w)*k,e[5]=(t*O-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=fr.set(r[0],r[1],r[2]).length(),o=fr.set(r[4],r[5],r[6]).length(),s=fr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),pr.copy(this);let c=1/a,l=1/o,u=1/s;return pr.elements[0]*=c,pr.elements[1]*=c,pr.elements[2]*=c,pr.elements[4]*=l,pr.elements[5]*=l,pr.elements[6]*=l,pr.elements[8]*=u,pr.elements[9]*=u,pr.elements[10]*=u,t.setFromRotationMatrix(pr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=bt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=bt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},fr=new z,pr=new dr,mr=new z(0,0,0),hr=new z(1,1,1),gr=new z,_r=new z,vr=new z,yr=new dr,br=new hn,xr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(sn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-sn(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(sn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-sn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(sn(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-sn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:L(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return yr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return br.setFromEuler(this),this.setFromQuaternion(br,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xr.DEFAULT_ORDER=`XYZ`;var Sr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Cr=0,wr=new z,Tr=new hn,Er=new dr,ei=new z,ti=new z,ni=new z,ri=new hn,ii=new z(1,0,0),ai=new z(0,1,0),oi=new z(0,0,1),si={type:`added`},ci={type:`removed`},li={type:`childadded`,child:null},ui={type:`childremoved`,child:null},di=!0,fi=!0,pi=class e extends en{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cr++}),this.uuid=on(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new z,n=new xr,r=new hn,i=new z(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new dr},normalMatrix:{value:new vn}}),this.matrix=new dr,this.matrixWorld=new dr,this.matrixAutoUpdate=di,this.matrixWorldAutoUpdate=fi,this.matrixWorldNeedsUpdate=!1,this.layers=new Sr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.multiply(Tr),this}rotateOnWorldAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.premultiply(Tr),this}rotateX(e){return this.rotateOnAxis(ii,e)}rotateY(e){return this.rotateOnAxis(ai,e)}rotateZ(e){return this.rotateOnAxis(oi,e)}translateOnAxis(e,t){return wr.copy(e).applyQuaternion(this.quaternion),this.position.add(wr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ii,e)}translateY(e){return this.translateOnAxis(ai,e)}translateZ(e){return this.translateOnAxis(oi,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Er.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ei.copy(e):ei.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ti.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Er.lookAt(ti,ei,this.up):Er.lookAt(ei,ti,this.up),this.quaternion.setFromRotationMatrix(Er),r&&(Er.extractRotation(r.matrixWorld),Tr.setFromRotationMatrix(Er),this.quaternion.premultiply(Tr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?wt(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(si),li.child=e,this.dispatchEvent(li),li.child=null):wt(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ci),ui.child=e,this.dispatchEvent(ui),ui.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Er.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Er.multiply(e.parent.matrixWorld)),e.applyMatrix4(Er),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(si),li.child=e,this.dispatchEvent(li),li.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ti,e,ni),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ti,ri,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Tt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),di}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Tt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),di=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Tt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),fi}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Tt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),fi=e}};pi.DEFAULT_UP=new z(0,1,0);var B=class extends pi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},mi={type:`move`},hi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new B,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new B,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new B,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(mi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new B;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},gi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},_i={h:0,s:0,l:0},vi={h:0,s:0,l:0};function yi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var bi=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Sn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Sn.workingColorSpace){return this.r=e,this.g=t,this.b=n,Sn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Sn.workingColorSpace){if(e=cn(e,1),t=sn(t,0,1),n=sn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=yi(i,r,e+1/3),this.g=yi(i,r,e),this.b=yi(i,r,e-1/3)}return Sn.colorSpaceToWorking(this,r),this}setStyle(e,t=mt){function n(t){t!==void 0&&parseFloat(t)<1&&L(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:L(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);L(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mt){let n=gi[e.toLowerCase()];return n===void 0?L(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Cn(e.r),this.g=Cn(e.g),this.b=Cn(e.b),this}copyLinearToSRGB(e){return this.r=wn(e.r),this.g=wn(e.g),this.b=wn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mt){return Sn.workingToColorSpace(xi.copy(this),e),Math.round(sn(xi.r*255,0,255))*65536+Math.round(sn(xi.g*255,0,255))*256+Math.round(sn(xi.b*255,0,255))}getHexString(e=mt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Sn.workingColorSpace){Sn.workingToColorSpace(xi.copy(this),t);let n=xi.r,r=xi.g,i=xi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Sn.workingColorSpace){return Sn.workingToColorSpace(xi.copy(this),t),e.r=xi.r,e.g=xi.g,e.b=xi.b,e}getStyle(e=mt){Sn.workingToColorSpace(xi.copy(this),e);let t=xi.r,n=xi.g,r=xi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(_i),this.setHSL(_i.h+e,_i.s+t,_i.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(_i),e.getHSL(vi),_i.s===0&&(_i.h=vi.h),vi.s===0&&(vi.h=_i.h);let n=ln(_i.h,vi.h,t),r=ln(_i.s,vi.s,t),i=ln(_i.l,vi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xi=new bi;bi.NAMES=gi;var Si=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new bi(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ci=class extends pi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xr,this.environmentIntensity=1,this.environmentRotation=new xr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},wi=new z,Ti=new z,Ei=new z,ea=new z,ta=new z,na=new z,ra=new z,ia=new z,aa=new z,oa=new z,sa=new or,ca=new or,la=new or,ua=class e{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),wi.subVectors(e,t),r.cross(wi);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){wi.subVectors(r,t),Ti.subVectors(n,t),Ei.subVectors(e,t);let a=wi.dot(wi),o=wi.dot(Ti),s=wi.dot(Ei),c=Ti.dot(Ti),l=Ti.dot(Ei),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ea)!==null&&ea.x>=0&&ea.y>=0&&ea.x+ea.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,ea)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,ea.x),s.addScaledVector(a,ea.y),s.addScaledVector(o,ea.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return sa.setScalar(0),ca.setScalar(0),la.setScalar(0),sa.fromBufferAttribute(e,t),ca.fromBufferAttribute(e,n),la.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(sa,i.x),a.addScaledVector(ca,i.y),a.addScaledVector(la,i.z),a}static isFrontFacing(e,t,n,r){return wi.subVectors(n,t),Ti.subVectors(e,t),wi.cross(Ti).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wi.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),wi.cross(Ti).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ta.subVectors(r,n),na.subVectors(i,n),ia.subVectors(e,n);let s=ta.dot(ia),c=na.dot(ia);if(s<=0&&c<=0)return t.copy(n);aa.subVectors(e,r);let l=ta.dot(aa),u=na.dot(aa);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(ta,a);oa.subVectors(e,i);let f=ta.dot(oa),p=na.dot(oa);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(na,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ra.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ra,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ta,a).addScaledVector(na,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},da=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(pa.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(pa.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=pa.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,pa):pa.fromBufferAttribute(r,t),pa.applyMatrix4(e.matrixWorld),this.expandByPoint(pa);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ma.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ma.copy(e.boundingBox)),ma.applyMatrix4(e.matrixWorld),this.union(ma)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,pa),pa.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(xa),Sa.subVectors(this.max,xa),ha.subVectors(e.a,xa),ga.subVectors(e.b,xa),_a.subVectors(e.c,xa),!Ea(Ta,ha,ga,_a,Sa)))return!1;va.subVectors(ga,ha),ya.subVectors(_a,ga),ba.subVectors(ha,_a);let t=[0,-va.z,va.y,0,-ya.z,ya.y,0,-ba.z,ba.y,va.z,0,-va.x,ya.z,0,-ya.x,ba.z,0,-ba.x,-va.y,va.x,0,-ya.y,ya.x,0,-ba.y,ba.x,0];return Ea(t,ha,ga,_a,Sa)?(Ca.crossVectors(va,ya),t=[Ca.x,Ca.y,Ca.z],Ea(t,ha,ga,_a,Sa)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pa).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pa).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(fa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fa)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},fa=[new z,new z,new z,new z,new z,new z,new z,new z],pa=new z,ma=new da,ha=new z,ga=new z,_a=new z,va=new z,ya=new z,ba=new z,xa=new z,Sa=new z,Ca=new z,wa=new z,Ta=[1,0,0,0,1,0,0,0,1];function Ea(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){wa.fromArray(e,a);let o=i.x*Math.abs(wa.x)+i.y*Math.abs(wa.y)+i.z*Math.abs(wa.z),s=t.dot(wa),c=n.dot(wa),l=r.dot(wa);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var eo=new z,to=new R,no=0,ro=class extends en{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:no++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=vt,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:dn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)to.fromBufferAttribute(this,t),to.applyMatrix3(e),this.setXY(t,to.x,to.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)eo.fromBufferAttribute(this,t),eo.applyMatrix3(e),this.setXYZ(t,eo.x,eo.y,eo.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)eo.fromBufferAttribute(this,t),eo.applyMatrix4(e),this.setXYZ(t,eo.x,eo.y,eo.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)eo.fromBufferAttribute(this,t),eo.applyNormalMatrix(e),this.setXYZ(t,eo.x,eo.y,eo.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)eo.fromBufferAttribute(this,t),eo.transformDirection(e),this.setXYZ(t,eo.x,eo.y,eo.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?fn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?pn(e,this.array):Math.round(e*t)}},io=class extends ro{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ao=class extends ro{constructor(e,t,n){super(new Uint32Array(e),t,n)}},oo=class extends ro{constructor(e,t,n){super(new Float32Array(e),t,n)}},so=new da,co=new z,lo=new z,uo=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?so.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;co.subVectors(e,this.center);let t=co.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(co,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(lo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(co.copy(e.center).add(lo)),this.expandByPoint(co.copy(e.center).sub(lo)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},fo=0,po=new dr,mo=new pi,ho=new z,go=new da,_o=new da,vo=new z,yo=new z,bo=new z,xo=class e extends en{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fo++}),this.uuid=on(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?ao:io)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new vn().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return po.makeRotationFromQuaternion(e),this.applyMatrix4(po),this}rotateX(e){return po.makeRotationX(e),this.applyMatrix4(po),this}rotateY(e){return po.makeRotationY(e),this.applyMatrix4(po),this}rotateZ(e){return po.makeRotationZ(e),this.applyMatrix4(po),this}translate(e,t,n){return po.makeTranslation(e,t,n),this.applyMatrix4(po),this}scale(e,t,n){return po.makeScale(e,t,n),this.applyMatrix4(po),this}lookAt(e){return mo.lookAt(e),mo.updateMatrix(),this.applyMatrix4(mo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ho).negate(),this.translate(ho.x,ho.y,ho.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new oo(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&L(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new da);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)wt(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];go.setFromBufferAttribute(n),this.morphTargetsRelative?(yo.addVectors(this.boundingBox.min,go.min),bo.addVectors(this.boundingBox.max,go.max),this.boundingBox.expandByPoint(yo),this.boundingBox.expandByPoint(bo)):(this.boundingBox.expandByPoint(go.min),this.boundingBox.expandByPoint(go.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&wt(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new uo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)wt(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new z,1/0);else if(e){let n=this.boundingSphere.center;if(go.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];_o.setFromBufferAttribute(n),this.morphTargetsRelative?(yo.addVectors(go.min,_o.min),bo.addVectors(go.max,_o.max),go.expandByPoint(yo),go.expandByPoint(bo)):(go.expandByPoint(_o.min),go.expandByPoint(_o.max))}go.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)vo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(vo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)vo.fromBufferAttribute(a,t),o&&(ho.fromBufferAttribute(e,t),vo.add(ho)),r=Math.max(r,n.distanceToSquared(vo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&wt(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){wt(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new ro(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new z,s[e]=new z;let l=new z,u=new z,d=new z,f=new R,p=new R,m=new R,h=new z,g=new z;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new z,b=new z,x=new z,S=new z;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new ro(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new z,i=new z,a=new z,o=new z,s=new z,c=new z,l=new z,u=new z;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)vo.fromBufferAttribute(e,t),vo.normalize(),e.setXYZ(t,vo.x,vo.y,vo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new ro(a,r,i)}if(this.index===null)return L(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},So=new z,Co=new z,wo=new vn,To=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=So.subVectors(n,t).cross(Co.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(So),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||wo.getNormalMatrix(e),r=this.coplanarPoint(So).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Eo=0,es=class extends en{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Eo++}),this.uuid=on(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new bi(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_t,this.stencilZFail=_t,this.stencilZPass=_t,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){L(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new bi().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new To().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new R().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new R().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ts=new z,ns=new z,rs=new z,is=new z,t=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ts)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ts.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ts.copy(this.origin).addScaledVector(this.direction,t),ts.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ns.copy(e).add(t).multiplyScalar(.5),rs.copy(t).sub(e).normalize(),is.copy(this.origin).sub(ns);let i=e.distanceTo(t)*.5,a=-this.direction.dot(rs),o=is.dot(this.direction),s=-is.dot(rs),c=is.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ns).addScaledVector(rs,d),f}intersectSphere(e,t){if(e.radius<0)return null;ts.subVectors(e.center,this.origin);let n=ts.dot(this.direction),r=ts.dot(ts)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ts)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,ee,k,te,A,j;if(y>=b&&y>=x?(w=s,D=u,k=p,j=g,s>=0?(S=c,C=l,T=d,E=f,O=m,ee=h,te=_,A=v):(S=l,C=c,T=f,E=d,O=h,ee=m,te=v,A=_)):b>=x?(w=c,D=d,k=m,j=_,c>=0?(S=l,C=s,T=f,E=u,O=h,ee=p,te=v,A=g):(S=s,C=l,T=u,E=f,O=p,ee=h,te=g,A=v)):(w=l,D=f,k=h,j=v,l>=0?(S=s,C=c,T=u,E=d,O=p,ee=m,te=g,A=_):(S=c,C=s,T=d,E=u,O=m,ee=p,te=_,A=g)),w===0)return null;let M=S/w,ne=C/w,re=1/w,ie=T-M*D,N=E-ne*D,ae=O-M*k,oe=ee-ne*k,se=te-M*j,ce=A-ne*j,le=se*oe-ce*ae,ue=ie*ce-N*se,de=ae*N-oe*ie;if(r){if(le<0||ue<0||de<0)return null}else if((le<0||ue<0||de<0)&&(le>0||ue>0||de>0))return null;let fe=le+ue+de;if(fe===0)return null;let pe=re*(le*D+ue*k+de*j);return(fe>0?pe<0:pe>0)?null:this.at(pe/fe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},os=class extends es{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new bi(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ss=new dr,cs=new t,ls=new uo,us=new z,ds=new z,fs=new z,ps=new z,ms=new z,hs=new z,gs=new z,_s=new R,vs=new R,ys=new R,bs=new or,xs=new or,Ss=new z,Cs=new z,ws=class extends pi{constructor(e=new xo,t=new os){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){xs.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(bs.fromBufferAttribute(a[e],t),o?xs.addScaledVector(bs,r):xs.addScaledVector(bs.sub(n),r))}n.add(xs)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ls.copy(n.boundingSphere),ls.applyMatrix4(i),cs.copy(e.ray).recast(e.near),ls.containsPoint(cs.origin)===!1&&(cs.intersectSphere(ls,us)===null||cs.origin.distanceToSquared(us)>(e.far-e.near)**2)||(ss.copy(i).invert(),cs.copy(e.ray).applyMatrix4(ss),(n.boundingBox===null||cs.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,cs)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=Ts(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=Ts(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=Ts(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=Ts(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Ts(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,ds),e.getVertexAttribute(`position`,c,fs),e.getVertexAttribute(`position`,l,ps);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;Cs.copy(s),Cs.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Cs);return c<n.near||c>n.far?null:{distance:c,point:Cs.clone(),object:e}}(e,t,n,r,ds,fs,ps,Ss);if(u){let t=new z;ua.getBarycoord(Ss,ds,fs,ps,t),i&&(e.getVertexAttribute(`uv`,s,_s),e.getVertexAttribute(`uv`,c,vs),e.getVertexAttribute(`uv`,l,ys),u.uv=new R().addScaledVector(_s,t.x).addScaledVector(vs,t.y).addScaledVector(ys,t.z)),a&&(e.getVertexAttribute(`uv1`,s,_s),e.getVertexAttribute(`uv1`,c,vs),e.getVertexAttribute(`uv1`,l,ys),u.uv1=new R().addScaledVector(_s,t.x).addScaledVector(vs,t.y).addScaledVector(ys,t.z)),o&&(e.getVertexAttribute(`normal`,s,ms),e.getVertexAttribute(`normal`,c,hs),e.getVertexAttribute(`normal`,l,gs),u.normal=new z().addScaledVector(ms,t.x).addScaledVector(hs,t.y).addScaledVector(gs,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new z,materialIndex:0};ua.getNormal(ds,fs,ps,n.normal),u.face=n,u.barycoord=t}return u}var Es=class extends ar{constructor(e=null,t=1,n=1,r,i,a,o,s,c=tl,l=tl,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ec=class extends ro{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},tc=new dr,nc=new dr,rc=[],ic=new da,ac=new dr,oc=new ws,sc=new uo,cc=class extends ws{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ec(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,ac)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new da),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,tc),ic.copy(e.boundingBox).applyMatrix4(tc),this.boundingBox.union(ic)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new uo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,tc),sc.copy(e.boundingSphere).applyMatrix4(tc),this.boundingSphere.union(sc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(oc.geometry=this.geometry,oc.material=this.material,oc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sc.copy(this.boundingSphere),sc.applyMatrix4(n),e.ray.intersectsSphere(sc)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,tc),nc.multiplyMatrices(n,tc),oc.matrixWorld=nc,oc.raycast(e,rc);for(let e=0,n=rc.length;e<n;e++){let n=rc[e];n.instanceId=i,n.object=this,t.push(n)}rc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ec(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Es(new Float32Array(r*this.count),r,this.count,D,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},lc=new uo,uc=new R(.5,.5),dc=new z,fc=class{constructor(e=new To,t=new To,n=new To,r=new To,i=new To,a=new To){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=bt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),lc.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),lc.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(lc)}intersectsSprite(e){return lc.center.set(0,0,0),lc.radius=.7071067811865476+uc.distanceTo(e.center),lc.applyMatrix4(e.matrixWorld),this.intersectsSphere(lc)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(dc.x=r.normal.x>0?e.max.x:e.min.x,dc.y=r.normal.y>0?e.max.y:e.min.y,dc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(dc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},pc=new dr,mc=class e{constructor(){this.coordinateSystem=bt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];pc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new fc),n[e].setFromProjectionMatrix(pc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new fc),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},hc=class extends ar{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},gc=class extends ar{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},_c=class extends ar{constructor(e,t,n=m,r,i,a,o=tl,s=tl,c,l=T,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new tr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},vc=class extends _c{constructor(e,t=m,n=301,r,i,a=tl,o=tl,s,c=T){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},yc=class extends ar{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},bc=class e extends xo{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new oo(c,3)),this.setAttribute(`normal`,new oo(l,3)),this.setAttribute(`uv`,new oo(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new z;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},xc=class e extends xo{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new z,g=new z;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=-.5/r:_===p&&(C=.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new oo(o,3)),this.setAttribute(`normal`,new oo(s,3)),this.setAttribute(`uv`,new oo(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Sc=class e extends xo{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new z,l=new R;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new oo(a,3)),this.setAttribute(`normal`,new oo(o,3)),this.setAttribute(`uv`,new oo(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},V=class e extends xo{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new z,_=new z,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new oo(u,3)),this.setAttribute(`normal`,new oo(d,3)),this.setAttribute(`uv`,new oo(f,2));function _(n){let i=p,a=new R,m=new z,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Cc=class e extends V{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},wc=class e extends xo{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new z,r=new z,i=new z;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new z;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new z;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new z,t=new z,n=new z,r=new z,o=new R,s=new R,c=new R;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new oo(i,3)),this.setAttribute(`normal`,new oo(i.slice(),3)),this.setAttribute(`uv`,new oo(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},Tc=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){L(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new R:new z);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new z,r=[],i=[],a=[],o=new z,s=new dr;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new z)}i[0]=new z,a[0]=new z;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(sn(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(sn(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ec=class extends Tc{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new R){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},n=class extends Ec{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function r(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var nl=new z,rl=new z,il=new r,al=new r,ol=new r,sl=class extends Tc{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new z){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(rl.subVectors(n[0],n[1]).add(n[0]),s=rl);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(nl.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=nl),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),il.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),al.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),ol.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(il.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),al.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),ol.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(il.calc(o),al.calc(o),ol.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new z().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function cl(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function ll(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function ul(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var dl=class extends Tc{constructor(e=new R,t=new R,n=new R,r=new R){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new R){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(ul(e,n.x,r.x,i.x,a.x),ul(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fl=class extends Tc{constructor(e=new z,t=new z,n=new z,r=new z){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new z){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(ul(e,n.x,r.x,i.x,a.x),ul(e,n.y,r.y,i.y,a.y),ul(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},pl=class extends Tc{constructor(e=new R,t=new R){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new R){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ml=class extends Tc{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new z){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hl=class extends Tc{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){let n=this.v0,r=this.v1,i=this.v2;return t.set(ll(e,n.x,r.x,i.x),ll(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gl=class extends Tc{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=this.v0,r=this.v1,i=this.v2;return t.set(ll(e,n.x,r.x,i.x),ll(e,n.y,r.y,i.y),ll(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_l=class extends Tc{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new R){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(cl(a,o.x,s.x,c.x,l.x),cl(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new R().fromArray(n))}return this}},vl=Object.freeze({__proto__:null,ArcCurve:n,CatmullRomCurve3:sl,CubicBezierCurve:dl,CubicBezierCurve3:fl,EllipseCurve:Ec,LineCurve:pl,LineCurve3:ml,QuadraticBezierCurve:hl,QuadraticBezierCurve3:gl,SplineCurve:_l}),yl=class extends Tc{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new vl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new vl[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},bl=class extends yl{constructor(e){super(),this.type=`Path`,this.currentPoint=new R,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new pl(this.currentPoint.clone(),new R(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new hl(this.currentPoint.clone(),new R(e,t),new R(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new dl(this.currentPoint.clone(),new R(e,t),new R(n,r),new R(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new _l([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new Ec(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},xl=class extends bl{constructor(e){super(e),this.uuid=on(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new bl().fromJSON(n))}return this}};function Sl(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=Cl(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=Cl(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(su(o))}i.sort(ru);for(let e=0;e<i.length;e++)n=iu(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return Tl(a,o,n,s,c,l,0),o}function Cl(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=vu(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=vu(i/r|0,e[i],e[i+1],a);return a&&fu(a,a.next)&&(yu(a),a=a.next),a}function wl(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(fu(n,n.next)||du(n.prev,n,n.next)===0)){if(yu(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function Tl(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=ou(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?eu(e,r,i,a):El(e))t.push(c.i,e.i,l.i),yu(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=tu(wl(e),t),Tl(e,t,n,r,i,a,2)):o===2&&nu(e,t,n,r,i,a):Tl(wl(e),t,n,r,i,a,1);break}}}function El(e){let t=e.prev,n=e.next;if(du(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&lu(r,o,i,s,a,c,p.x,p.y)&&du(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function eu(e,t,n,r){let i=e.prev,a=e.next;if(du(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=ou(f,p,t,n,r),_=ou(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&lu(o,l,s,u,c,d,v.x,v.y)&&du(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&lu(o,l,s,u,c,d,y.x,y.y)&&du(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&lu(o,l,s,u,c,d,v.x,v.y)&&du(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&lu(o,l,s,u,c,d,y.x,y.y)&&du(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function tu(e,t){let n=e;do{let r=n.prev,i=n.next.next;!fu(r,i)&&pu(r,n,n.next,i)&&gu(r,i)&&gu(i,r)&&(t.push(r.i,n.i,i.i),yu(n),yu(n.next),n=e=i),n=n.next}while(n!==e);return wl(n)}function nu(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&uu(o,e)){let s=_u(o,e);o=wl(o,o.next),s=wl(s,s.next),Tl(o,t,n,r,i,a,0),Tl(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function ru(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function iu(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(fu(e,n))return n;do{if(fu(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&cu(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);gu(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&au(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=_u(n,e);return wl(r,r.next),wl(n,n.next)}function au(e,t){return du(e.prev,e,t.prev)<0&&du(t.next,e,e.next)<0}function ou(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function su(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function cu(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function lu(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&cu(e,t,n,r,i,a,o,s)}function uu(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&pu(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(gu(e,t)&&gu(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(du(e.prev,e,t.prev)||du(e,t.prev,t))||fu(e,t)&&du(e.prev,e,e.next)>0&&du(t.prev,t,t.next)>0)}function du(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function fu(e,t){return e.x===t.x&&e.y===t.y}function pu(e,t,n,r){let i=hu(du(e,t,n)),a=hu(du(e,t,r)),o=hu(du(n,r,e)),s=hu(du(n,r,t));return!!(i!==a&&o!==s||i===0&&mu(e,n,t)||a===0&&mu(e,r,t)||o===0&&mu(n,e,r)||s===0&&mu(n,t,r))}function mu(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function hu(e){return e>0?1:e<0?-1:0}function gu(e,t){return du(e.prev,e,e.next)<0?du(e,t,e.next)>=0&&du(e,e.prev,t)>=0:du(e,t,e.prev)<0||du(e,e.next,t)<0}function _u(e,t){let n=bu(e.i,e.x,e.y),r=bu(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function vu(e,t,n,r){let i=bu(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function yu(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function bu(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var xu=class{static triangulate(e,t,n=2){return Sl(e,t,n)}},Su=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];Cu(e),wu(n,e);let a=e.length;t.forEach(Cu);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,wu(n,t[e]);let o=xu.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function Cu(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function wu(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var Tu=class e extends xo{constructor(e=new xl([new R(.5,.5),new R(-.5,.5),new R(-.5,-.5),new R(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new oo(r,3)),this.setAttribute(`uv`,new oo(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?Eu:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new z,b=new z,x=new z}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;Su.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];Su.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||wt(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let ee=C.length;function k(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new R(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new R(r/a,i/a)}let te=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),te[e]=k(D[e],D[n],D[r]);let A=[],j,M=te.concat();for(let e=0,t=E;e<t;e++){let t=w[e];j=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),j[e]=k(t[e],t[r],t[i]);A.push(j),M=M.concat(j)}let ne;if(p===0)ne=Su.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],te[t],a);ae(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];j=A[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],j[e],a);ae(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}ne=Su.triangulateShape(e,t)}let re=ne.length,ie=d+f;for(let e=0;e<ee;e++){let t=l?O(C[e],M[e],ie):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),ae(x.x,x.y,x.z)):ae(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<ee;t++){let n=l?O(C[t],M[t],ie):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),ae(x.x,x.y,x.z)):ae(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],te[e],r);ae(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];j=A[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],j[e],r);_?ae(i.x,i.y+g[s-1].y,g[s-1].x+n):ae(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=ee*e;for(let e=0;e<re;e++){let n=ne[e];oe(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=ee*e;for(let e=0;e<re;e++){let n=ne[e];oe(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<re;e++){let t=ne[e];oe(t[2],t[1],t[0])}for(let e=0;e<re;e++){let t=ne[e];oe(t[0]+ee*s,t[1]+ee*s,t[2]+ee*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;N(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];N(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function N(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=ee*e,a=ee*(e+1);se(t+r+n,t+i+n,t+i+a,t+r+a)}}}function ae(e,t,n){a.push(e),a.push(t),a.push(n)}function oe(e,t,i){ce(e),ce(t),ce(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);le(o[0]),le(o[1]),le(o[2])}function se(e,t,i,a){ce(e),ce(t),ce(a),ce(t),ce(i),ce(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);le(s[0]),le(s[1]),le(s[3]),le(s[1]),le(s[2]),le(s[3])}function ce(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function le(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new vl[i.type]().fromJSON(i)),new e(r,t.options)}},Eu={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new R(a,o),new R(s,c),new R(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new R(o,1-c),new R(l,1-d),new R(f,1-m),new R(h,1-_)]:[new R(s,1-c),new R(u,1-d),new R(p,1-m),new R(g,1-_)]}},ed=class e extends wc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},td=class e extends wc{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},nd=class e extends xo{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new oo(p,3)),this.setAttribute(`normal`,new oo(m,3)),this.setAttribute(`uv`,new oo(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},rd=class e extends xo{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new z,p=new R;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r+n+1,a=r+n+2,s=r+1;o.push(r,i,s),o.push(i,a,s)}}this.setIndex(o),this.setAttribute(`position`,new oo(s,3)),this.setAttribute(`normal`,new oo(c,3)),this.setAttribute(`uv`,new oo(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},id=class e extends xo{constructor(e=new xl([new R(0,.5),new R(-.5,-.5),new R(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new oo(r,3)),this.setAttribute(`normal`,new oo(i,3)),this.setAttribute(`uv`,new oo(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;Su.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];Su.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=Su.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}},ad=class e extends xo{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new z,d=new z,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new oo(p,3)),this.setAttribute(`normal`,new oo(m,3)),this.setAttribute(`uv`,new oo(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},od=class e extends xo{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new z,f=new z,p=new z;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new oo(c,3)),this.setAttribute(`normal`,new oo(l,3)),this.setAttribute(`uv`,new oo(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},sd=class e extends xo{constructor(e=new gl(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new z,s=new z,c=new R,l=new z,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),function(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}()})(),this.setIndex(p),this.setAttribute(`position`,new oo(u,3)),this.setAttribute(`normal`,new oo(d,3)),this.setAttribute(`uv`,new oo(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new vl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function cd(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(ud(i))i.isRenderTargetTexture?(L(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(ud(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function ld(e){let t={};for(let n=0;n<e.length;n++){let r=cd(e[n]);for(let e in r)t[e]=r[e]}return t}function ud(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function dd(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Sn.workingColorSpace}var fd={clone:cd,merge:ld},pd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,md=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hd=class extends es{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pd,this.fragmentShader=md,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=cd(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new bi().setHex(r.value);break;case`v2`:this.uniforms[n].value=new R().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new z().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new or().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new vn().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new dr().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},gd=class extends hd{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},_d=class extends es{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:``},this.type=`MeshToonMaterial`,this.color=new bi(0xffffff),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bi(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new R(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},vd=class extends es{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=pt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},yd=class extends es{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function bd(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function xd(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Sd=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Cd=class extends Sd{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:P,endingEnd:P}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case dt:i=e,o=2*t-n;break;case ft:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case dt:a=e,s=2*n-t;break;case ft:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},wd=class extends Sd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Td=class extends Sd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ed=class extends Sd{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=nf(n,t,g,y,r);i[p]=ef(x,o,_,b,m)}return i}};function ef(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function tf(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function nf(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=ef(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=tf(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var rf=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=bd(t,this.TimeBufferType),this.values=bd(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:bd(e.times,Array),values:bd(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),xd(e.settings)&&(n.settings={inTangents:bd(e.settings.inTangents,Array),outTangents:bd(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Td(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new wd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Cd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ed(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case st:t=this.InterpolantFactoryMethodDiscrete;break;case ct:t=this.InterpolantFactoryMethodLinear;break;case lt:t=this.InterpolantFactoryMethodSmooth;break;case ut:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return L(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return st;case this.InterpolantFactoryMethodLinear:return ct;case this.InterpolantFactoryMethodSmooth:return lt;case this.InterpolantFactoryMethodBezier:return ut}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;xd(this.settings)&&(af(this.settings.inTangents,e),af(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;xd(this.settings)&&(of(this.settings.inTangents,e),of(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(wt(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(wt(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){wt(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){wt(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){wt(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===lt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,xd(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function af(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function of(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}rf.prototype.ValueTypeName=``,rf.prototype.TimeBufferType=Float32Array,rf.prototype.ValueBufferType=Float32Array,rf.prototype.DefaultInterpolation=ct;var sf=class extends rf{constructor(e,t,n){super(e,t,n)}};sf.prototype.ValueTypeName=`bool`,sf.prototype.ValueBufferType=Array,sf.prototype.DefaultInterpolation=st,sf.prototype.InterpolantFactoryMethodLinear=void 0,sf.prototype.InterpolantFactoryMethodSmooth=void 0;var cf=class extends rf{constructor(e,t,n,r){super(e,t,n,r)}};cf.prototype.ValueTypeName=`color`;var lf=class extends rf{constructor(e,t,n,r){super(e,t,n,r)}};lf.prototype.ValueTypeName=`number`;var uf=class extends Sd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)hn.slerpFlat(i,0,a,c-o,a,c,s);return i}},df=class extends rf{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new uf(this.times,this.values,this.getValueSize(),e)}};df.prototype.ValueTypeName=`quaternion`,df.prototype.InterpolantFactoryMethodSmooth=void 0;var ff=class extends rf{constructor(e,t,n){super(e,t,n)}};ff.prototype.ValueTypeName=`string`,ff.prototype.ValueBufferType=Array,ff.prototype.DefaultInterpolation=st,ff.prototype.InterpolantFactoryMethodLinear=void 0,ff.prototype.InterpolantFactoryMethodSmooth=void 0;var pf=class extends rf{constructor(e,t,n,r){super(e,t,n,r)}};pf.prototype.ValueTypeName=`vector`;var mf=class extends pi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new bi(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},hf=class extends mf{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(pi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new bi(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},gf=new dr,_f=new z,vf=new z,yf=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new R(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new dr,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fc,this._frameExtents=new R(1,1),this._viewportCount=1,this._viewports=[new or(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;_f.setFromMatrixPosition(e.matrixWorld),t.position.copy(_f),vf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(vf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){gf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(gf,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(gf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},bf=new z,xf=new hn,Sf=new z,Cf=class extends pi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new dr,this.projectionMatrix=new dr,this.projectionMatrixInverse=new dr,this.coordinateSystem=bt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(bf,xf,Sf),Sf.x===1&&Sf.y===1&&Sf.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bf,xf,Sf.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(bf,xf,Sf),Sf.x===1&&Sf.y===1&&Sf.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bf,xf,Sf.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},wf=new z,Tf=new R,Ef=new R,ep=class extends Cf{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=an*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(rn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return an*2*Math.atan(Math.tan(rn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){wf.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(wf.x,wf.y).multiplyScalar(-e/wf.z),wf.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(wf.x,wf.y).multiplyScalar(-e/wf.z)}getViewSize(e,t){return this.getViewBounds(e,Tf,Ef),t.subVectors(Ef,Tf)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(rn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},tp=class extends Cf{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},np=class extends yf{constructor(){super(new tp(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},rp=class extends mf{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(pi.DEFAULT_UP),this.updateMatrix(),this.target=new pi,this.shadow=new np}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},ip=-90,ap=1,op=class extends pi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ep(ip,ap,e,t);r.layers=this.layers,this.add(r);let i=new ep(ip,ap,e,t);i.layers=this.layers,this.add(i);let a=new ep(ip,ap,e,t);a.layers=this.layers,this.add(a);let o=new ep(ip,ap,e,t);o.layers=this.layers,this.add(o);let s=new ep(ip,ap,e,t);s.layers=this.layers,this.add(s);let c=new ep(ip,ap,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},sp=class extends ep{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},cp=RegExp(`[\\[\\]\\.:\\/]`,`g`),lp=`[^\\[\\]\\.:\\/]`,up=`((?:WC+[\\/:])*)`.replace(`WC`,lp),dp=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,lp),fp=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,lp),pp=RegExp(`^`+up+`([^\\[\\]:\\/]+)?`+dp+fp+`$`),mp=[`material`,`materials`,`bones`,`map`],hp=[`__proto__`,`constructor`,`prototype`],gp=class{constructor(e,t,n){let r=n||_p.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},_p=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(cp,``)}static parseTrackName(e){let t=pp.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);mp.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){L(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(hp.includes(r)||hp.includes(n.objectIndex)||hp.includes(i)||hp.includes(a)){wt(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){wt(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){wt(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){wt(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){wt(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){wt(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){wt(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){wt(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){wt(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){wt(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){wt(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){wt(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function vp(e,t,n,r){let i=function(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case S:return e*t;case D:case O:return e*t/i.components*i.byteLength;case ee:case k:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case te:return e*t*4/i.components*i.byteLength;case A:case j:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case M:case ne:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ie:case ae:return Math.max(e,16)*Math.max(t,8)/4;case re:case N:return Math.max(e,8)*Math.max(t,8)/2;case oe:case se:case le:case ue:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ce:case de:case fe:case pe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case me:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case he:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case be:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Te:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Ee:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case et:case tt:case nt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case rt:case it:return Math.ceil(e/4)*Math.ceil(t/4)*8;case at:case ot:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}_p.Composite=gp,_p.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},_p.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},_p.prototype.GetterByBindingType=[_p.prototype._getValue_direct,_p.prototype._getValue_array,_p.prototype._getValue_arrayElement,_p.prototype._getValue_toArray],_p.prototype.SetterByBindingTypeAndVersioning=[[_p.prototype._setValue_direct,_p.prototype._setValue_direct_setNeedsUpdate,_p.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_p.prototype._setValue_array,_p.prototype._setValue_array_setNeedsUpdate,_p.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_p.prototype._setValue_arrayElement,_p.prototype._setValue_arrayElement_setNeedsUpdate,_p.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_p.prototype._setValue_fromArray,_p.prototype._setValue_fromArray_setNeedsUpdate,_p.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?L(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function yp(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function bp(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var xp={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},Sp=class extends cr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new hc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new bc(5,5,5),i=new hd({name:`CubemapFromEquirect`,uniforms:cd(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new ws(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new op(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Cp=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new op(1,10,null),this._boxMesh=new ws(new bc(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=em(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ep(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=em(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ep(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function wp(e,t,n){return new Sp(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:F,depthBuffer:n})}function Tp(e,t,n){return new hd({name:e,uniforms:t,vertexShader:xp.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Ep(e){return Tp(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function em(e){return Tp(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var tm=256,nm=256,rm=512,im=class{constructor(e){this._cubeMapGenerator=new Cp(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(un(6/i),16),tm),s=Math.min(2*a,nm),c=2/s,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=wp(a,!1,!1),n.texture.minFilter=o);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Tp(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`));let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/s),f.sourceSize.value=s,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(un(n),nm),rm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=wp(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},H={common:{diffuse:{value:new bi(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new vn},alphaMap:{value:null},alphaMapTransform:{value:new vn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new vn}},envmap:{envMap:{value:null},envMapRotation:{value:new vn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new vn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new vn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new vn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new vn},normalScale:{value:new R(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new vn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new vn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new vn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new vn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new bi(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new bi(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new vn},alphaTest:{value:0},uvTransform:{value:new vn}},sprite:{diffuse:{value:new bi(0xffffff)},opacity:{value:1},center:{value:new R(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new vn},alphaMap:{value:null},alphaMapTransform:{value:new vn},alphaTest:{value:0}}},am={basic:{uniforms:ld([H.common,H.specularmap,H.envmap,H.aomap,H.lightmap,H.fog]),vertexShader:xp.meshbasic_vert,fragmentShader:xp.meshbasic_frag},lambert:{uniforms:ld([H.common,H.specularmap,H.envmap,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.fog,H.lights,{emissive:{value:new bi(0)},envMapIntensity:{value:1}}]),vertexShader:xp.meshlambert_vert,fragmentShader:xp.meshlambert_frag},phong:{uniforms:ld([H.common,H.specularmap,H.envmap,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.fog,H.lights,{emissive:{value:new bi(0)},specular:{value:new bi(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:xp.meshphong_vert,fragmentShader:xp.meshphong_frag},standard:{uniforms:ld([H.common,H.envmap,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.roughnessmap,H.metalnessmap,H.fog,H.lights,{emissive:{value:new bi(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xp.meshphysical_vert,fragmentShader:xp.meshphysical_frag},toon:{uniforms:ld([H.common,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.gradientmap,H.fog,H.lights,{emissive:{value:new bi(0)}}]),vertexShader:xp.meshtoon_vert,fragmentShader:xp.meshtoon_frag},matcap:{uniforms:ld([H.common,H.bumpmap,H.normalmap,H.displacementmap,H.fog,{matcap:{value:null}}]),vertexShader:xp.meshmatcap_vert,fragmentShader:xp.meshmatcap_frag},points:{uniforms:ld([H.points,H.fog]),vertexShader:xp.points_vert,fragmentShader:xp.points_frag},dashed:{uniforms:ld([H.common,H.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xp.linedashed_vert,fragmentShader:xp.linedashed_frag},depth:{uniforms:ld([H.common,H.displacementmap]),vertexShader:xp.depth_vert,fragmentShader:xp.depth_frag},normal:{uniforms:ld([H.common,H.bumpmap,H.normalmap,H.displacementmap,{opacity:{value:1}}]),vertexShader:xp.meshnormal_vert,fragmentShader:xp.meshnormal_frag},sprite:{uniforms:ld([H.sprite,H.fog]),vertexShader:xp.sprite_vert,fragmentShader:xp.sprite_frag},background:{uniforms:{uvTransform:{value:new vn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xp.background_vert,fragmentShader:xp.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new vn}},vertexShader:xp.backgroundCube_vert,fragmentShader:xp.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xp.cube_vert,fragmentShader:xp.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xp.equirect_vert,fragmentShader:xp.equirect_frag},distance:{uniforms:ld([H.common,H.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xp.distance_vert,fragmentShader:xp.distance_frag},shadow:{uniforms:ld([H.lights,H.fog,{color:{value:new bi(0)},opacity:{value:1}}]),vertexShader:xp.shadow_vert,fragmentShader:xp.shadow_frag}};am.physical={uniforms:ld([am.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new vn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new vn},clearcoatNormalScale:{value:new R(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new vn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new vn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new vn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new vn},sheen:{value:0},sheenColor:{value:new bi(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new vn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new vn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new vn},transmissionSamplerSize:{value:new R},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new vn},attenuationDistance:{value:0},attenuationColor:{value:new bi(0)},specularColor:{value:new bi(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new vn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new vn},anisotropyVector:{value:new R},anisotropyMap:{value:null},anisotropyMapTransform:{value:new vn}}]),vertexShader:xp.meshphysical_vert,fragmentShader:xp.meshphysical_frag};var om={r:0,b:0,g:0},sm=new dr,cm=new vn;cm.set(-1,0,0,0,1,0,0,0,1);function lm(e,t,n,r,i,a){let o=new bi(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new im(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(om,dd(e)),n.buffers.color.setClear(om.r,om.g,om.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new ws(new bc(1,1,1),new hd({name:`BackgroundCubeMaterial`,uniforms:cd(am.backgroundCube.uniforms),vertexShader:am.backgroundCube.vertexShader,fragmentShader:am.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(sm.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(cm),l.material.toneMapped=Sn.getTransfer(i.colorSpace)!==gt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new ws(new nd(2,2),new hd({name:`BackgroundMaterial`,uniforms:cd(am.background.uniforms),vertexShader:am.background.vertexShader,fragmentShader:am.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Sn.getTransfer(i.colorSpace)!==gt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function um(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function dm(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function fm(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(L(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&L(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&L(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function pm(e){let t=this,n=null,r=0,i=!1,a=!1,o=new To,s=new vn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var mm=256,hm=3,gm=20,_m=256,vm=16,ym=3,bm=new z,xm=new bi,Sm=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Cp(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=bm}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(xm));let h=new op(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(mm,un(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?mm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=wp(e,!1,!1),n=Math.log2(e)-hm;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=wp(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Tp(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${_m}u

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
	`),this._integrationMaterial=Tp(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:vm}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/vm);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-ym)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(_m*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Tp(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${gm}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function Cm(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new Sm(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new Sm(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new Sp(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function wm(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Tt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Tm(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?ao:io)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function Em(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function eh(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:wt(`WebGLInfo: Unknown draw mode:`,r)}}}}function th(e,t,n){let r=new WeakMap,i=new or;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new lr(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:_,size:new R(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function nh(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var rh={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function ih(e,t,n,r,i,a){let o=new cr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new xo;u.setAttribute(`position`,new oo([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new oo([0,2,0,0,2,0],2));let d=new gd({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ws(u,d),p=new tp(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new cr(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new cr(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new _c(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,_=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Sn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=rh[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var ah=new ar,oh=new _c(1,1),sh=new vc(1),ch=new lr,lh=new e,uh=new hc,dh=[],fh=[],ph=new Float32Array(16),mh=new Float32Array(9),hh=new Float32Array(4);function gh(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=dh[i];if(a===void 0&&(a=new Float32Array(i),dh[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function _h(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function vh(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function yh(e,t){let n=fh[t];n===void 0&&(n=new Int32Array(t),fh[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function bh(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function xh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(_h(n,t))return;e.uniform2fv(this.addr,t),vh(n,t)}}function Sh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(_h(n,t))return;e.uniform3fv(this.addr,t),vh(n,t)}}function Ch(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(_h(n,t))return;e.uniform4fv(this.addr,t),vh(n,t)}}function wh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(_h(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),vh(n,t)}else{if(_h(n,r))return;hh.set(r),e.uniformMatrix2fv(this.addr,!1,hh),vh(n,r)}}function Th(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(_h(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),vh(n,t)}else{if(_h(n,r))return;mh.set(r),e.uniformMatrix3fv(this.addr,!1,mh),vh(n,r)}}function Eh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(_h(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),vh(n,t)}else{if(_h(n,r))return;ph.set(r),e.uniformMatrix4fv(this.addr,!1,ph),vh(n,r)}}function eg(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function tg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(_h(n,t))return;e.uniform2iv(this.addr,t),vh(n,t)}}function ng(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(_h(n,t))return;e.uniform3iv(this.addr,t),vh(n,t)}}function rg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(_h(n,t))return;e.uniform4iv(this.addr,t),vh(n,t)}}function ig(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function ag(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(_h(n,t))return;e.uniform2uiv(this.addr,t),vh(n,t)}}function og(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(_h(n,t))return;e.uniform3uiv(this.addr,t),vh(n,t)}}function sg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(_h(n,t))return;e.uniform4uiv(this.addr,t),vh(n,t)}}function cg(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function lg(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?cg(oh):ah,n.setTexture2D(t||a,i)}function ug(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||lh,i)}function dg(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?cg(sh):uh,n.setTextureCube(t||a,i)}function fg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||ch,i)}function pg(e,t){e.uniform1fv(this.addr,t)}function mg(e,t){let n=gh(t,this.size,2);e.uniform2fv(this.addr,n)}function hg(e,t){let n=gh(t,this.size,3);e.uniform3fv(this.addr,n)}function gg(e,t){let n=gh(t,this.size,4);e.uniform4fv(this.addr,n)}function _g(e,t){let n=gh(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function vg(e,t){let n=gh(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function yg(e,t){let n=gh(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function bg(e,t){e.uniform1iv(this.addr,t)}function xg(e,t){e.uniform2iv(this.addr,t)}function Sg(e,t){e.uniform3iv(this.addr,t)}function Cg(e,t){e.uniform4iv(this.addr,t)}function wg(e,t){e.uniform1uiv(this.addr,t)}function Tg(e,t){e.uniform2uiv(this.addr,t)}function Eg(e,t){e.uniform3uiv(this.addr,t)}function e_(e,t){e.uniform4uiv(this.addr,t)}function t_(e,t,n){let r=this.cache,i=t.length,a=yh(n,i),o;_h(r,a)||(e.uniform1iv(this.addr,a),vh(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?cg(oh):ah;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function n_(e,t,n){let r=this.cache,i=t.length,a=yh(n,i);_h(r,a)||(e.uniform1iv(this.addr,a),vh(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||lh,a[e])}function r_(e,t,n){let r=this.cache,i=t.length,a=yh(n,i),o;_h(r,a)||(e.uniform1iv(this.addr,a),vh(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?cg(sh):uh;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function i_(e,t,n){let r=this.cache,i=t.length,a=yh(n,i);_h(r,a)||(e.uniform1iv(this.addr,a),vh(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||ch,a[e])}var a_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return bh;case 35664:return xh;case 35665:return Sh;case 35666:return Ch;case 35674:return wh;case 35675:return Th;case 35676:return Eh;case 5124:case 35670:return eg;case 35667:case 35671:return tg;case 35668:case 35672:return ng;case 35669:case 35673:return rg;case 5125:return ig;case 36294:return ag;case 36295:return og;case 36296:return sg;case 35678:case 36198:case 36298:case 36306:case 35682:return lg;case 35679:case 36299:case 36307:return ug;case 35680:case 36300:case 36308:case 36293:return dg;case 36289:case 36303:case 36311:case 36292:return fg}}(t.type)}},o_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return pg;case 35664:return mg;case 35665:return hg;case 35666:return gg;case 35674:return _g;case 35675:return vg;case 35676:return yg;case 5124:case 35670:return bg;case 35667:case 35671:return xg;case 35668:case 35672:return Sg;case 35669:case 35673:return Cg;case 5125:return wg;case 36294:return Tg;case 36295:return Eg;case 36296:return e_;case 35678:case 36198:case 36298:case 36306:case 35682:return t_;case 35679:case 36299:case 36307:return n_;case 35680:case 36300:case 36308:case 36293:return r_;case 36289:case 36303:case 36311:case 36292:return i_}}(t.type)}},s_=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},c_=/(\w+)(\])?(\[|\.)?/g;function l_(e,t){e.seq.push(t),e.map[t.id]=t}function u_(e,t,n){let r=e.name,i=r.length;for(c_.lastIndex=0;;){let a=c_.exec(r),o=c_.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){l_(n,l===void 0?new a_(s,e,t):new o_(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new s_(s),l_(n,e)),n=e}}}var d_=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);u_(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function f_(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var p_=37297,m_=0,h_=new vn;function g_(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var __={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},v_=new z;function y_(e){return e!==``}function b_(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function x_(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var S_=/^[ \t]*#include +<([\w\d./]+)>/gm;function C_(e){return e.replace(S_,w_)}function w_(e,t){let n=xp[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return C_(n)}var T_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function E_(e){return e.replace(T_,e1)}function e1(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function t1(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var n1={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},r1={302:`ENVMAP_MODE_REFRACTION`},i1={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function a1(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return n1[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:r1[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:i1[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(y_).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(y_).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(y_).join(`
`)).length>0&&(g+=`
`)):(h=[t1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(y_).join(`
`),g=[t1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:xp.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=__[t];return n===void 0?(L(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,xp.colorspace_pars_fragment,function(e,t){let n=function(e){Sn._getMatrix(h_,Sn.workingColorSpace,e);let t=`mat3( ${h_.elements.map(e=>e.toFixed(4))} )`;switch(Sn.getTransfer(e)){case ht:return[t,`LinearTransferOETF`];case gt:return[t,`sRGBTransferOETF`];default:return L(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(Sn.getLuminanceCoefficients(v_),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${v_.x.toFixed(4)}, ${v_.y.toFixed(4)}, ${v_.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(y_).join(`
`)),o=C_(o),o=b_(o,n),o=x_(o,n),s=C_(s),s=b_(s,n),s=x_(s,n),o=E_(o),s=E_(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=f_(i,i.VERTEX_SHADER,v),x=f_(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=g_(i,b,`vertex`),n=g_(i,x,`fragment`);wt(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):L(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new d_(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,p_)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=m_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var o1=0,s1=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new c1(e),t.set(e,n)),n}},c1=class{constructor(e){this.id=o1++,this.code=e,this.usedTimes=0}};function l1(e,t,n,r,i,a){let o=new Sr,s=new s1,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&L(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,ee,k;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=am[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),ee=e.id,k=t.id}let te=e.getRenderTarget(),A=e.state.buffers.depth.getReversed(),j=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,ne=!!i.map,re=!!i.matcap,ie=!!x,N=ie&&x.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,ce=!!i.normalMap,le=!!i.displacementMap,ue=!!i.emissiveMap,de=!!i.metalnessMap,fe=!!i.roughnessMap,pe=i.anisotropy>0,me=i.clearcoat>0,he=i.diffuseRoughness>0,ge=i.dispersion>0,_e=i.retroreflectivity>0,ve=i.iridescence>0,ye=i.sheen>0,be=i.transmission>0,xe=pe&&!!i.anisotropyMap,Se=me&&!!i.clearcoatMap,Ce=me&&!!i.clearcoatNormalMap,we=me&&!!i.clearcoatRoughnessMap,Te=he&&!!i.diffuseRoughnessMap,Ee=ve&&!!i.iridescenceMap,et=ve&&!!i.iridescenceThicknessMap,tt=ye&&!!i.sheenColorMap,nt=ye&&!!i.sheenRoughnessMap,rt=!!i.specularMap,it=!!i.specularColorMap,at=!!i.specularIntensityMap,ot=be&&!!i.transmissionMap,st=be&&!!i.thicknessMap,ct=!!i.gradientMap,lt=!!i.alphaMap,ut=i.alphaTest>0,P=!!i.alphaHash,dt=!!i.extensions,ft=0;i.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(ft=e.toneMapping);let pt=N?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,mt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:ee,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:j,instancingColor:j&&m.instanceColor!==null,instancingMorph:j&&m.morphTexture!==null,outputColorSpace:te===null?e.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:Sn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:re,envMap:ie,envMapMode:ie&&x.mapping,envMapPMREM:N,envMapMaxLod:N?pt.length-1:null,envMapSize:N?pt[0].width:null,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:ce,displacementMap:le,emissiveMap:ue,normalMapObjectSpace:ce&&i.normalMapType===1,normalMapTangentSpace:ce&&i.normalMapType===0,packedNormalMap:ce&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:de,roughnessMap:fe,anisotropy:pe,anisotropyMap:xe,clearcoat:me,clearcoatMap:Se,clearcoatNormalMap:Ce,clearcoatRoughnessMap:we,diffuseRoughness:he,diffuseRoughnessMap:Te,dispersion:ge,retroreflection:_e,iridescence:ve,iridescenceMap:Ee,iridescenceThicknessMap:et,sheen:ye,sheenColorMap:tt,sheenRoughnessMap:nt,specularMap:rt,specularColorMap:it,specularIntensityMap:at,transmission:be,transmissionMap:ot,thicknessMap:st,gradientMap:ct,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:lt,alphaTest:ut,alphaHash:P,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:ce&&p(i.normalMap.channel),displacementMapUv:le&&p(i.displacementMap.channel),emissiveMapUv:ue&&p(i.emissiveMap.channel),metalnessMapUv:de&&p(i.metalnessMap.channel),roughnessMapUv:fe&&p(i.roughnessMap.channel),anisotropyMapUv:xe&&p(i.anisotropyMap.channel),clearcoatMapUv:Se&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Te&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ee&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:et&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:tt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:nt&&p(i.sheenRoughnessMap.channel),specularMapUv:rt&&p(i.specularMap.channel),specularColorMapUv:it&&p(i.specularColorMap.channel),specularIntensityMapUv:at&&p(i.specularIntensityMap.channel),transmissionMapUv:ot&&p(i.transmissionMap.channel),thicknessMapUv:st&&p(i.thicknessMap.channel),alphaMapUv:lt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ce||pe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ne||lt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ce===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:A,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ft,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&Sn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&i.emissiveMap.isVideoTexture===!0&&Sn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:dt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(dt&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return mt.vertexUv1s=c.has(1),mt.vertexUv2s=c.has(2),mt.vertexUv3s=c.has(3),c.clear(),mt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=am[t];n=fd.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new a1(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function u1(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function d1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function f1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function p1(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||d1),r.length>1&&r.sort(t||f1),i.length>1&&i.sort(t||f1)}}}function m1(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new p1,e.set(t,[i])):n>=r.length?(i=new p1,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function h1(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new z,color:new bi};break;case`SpotLight`:n={position:new z,direction:new z,color:new bi,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new z,color:new bi,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new z,skyColor:new bi,groundColor:new bi};break;case`RectAreaLight`:n={color:new bi,position:new z,halfWidth:new z,halfHeight:new z}}return e[t.id]=n,n}}}var g1=0;function _1(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function v1(e){let t=new h1,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new R};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new R,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new z,a=new dr,o=new dr;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(_1);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=H.LTC_FLOAT_1,r.rectAreaLTC2=H.LTC_FLOAT_2):(r.rectAreaLTC1=H.LTC_HALF_1,r.rectAreaLTC2=H.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=g1++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function y1(e){let t=new v1(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function b1(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new y1(e),t.set(n,[a])):r>=i.length?(a=new y1(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var x1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,S1=`uniform sampler2D shadow_pass;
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
}`,C1=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],w1=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],T1=new dr,E1=new z,e0=new z;function t0(e,t,n){let r=new fc,i=new R,a=new R,s=new or,c=new vd,l=new yd,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new hd({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new R},radius:{value:4}},vertexShader:x1,fragmentShader:S1}),_=p.clone();_.defines.HORIZONTAL_PASS=1;let v=new xo;v.setAttribute(`position`,new ro(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ws(v,p),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let x=this.type;this.render=function(t,n,c){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||t.length===0)return;this.type===2&&(L(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let l=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let _=x!==this.type;_&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let l=0,u=t.length;l<u;l++){let u=t[l],f=u.shadow;if(f===void 0){L(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;i.copy(f.mapSize);let v=f.getFrameExtents();i.multiply(v),a.copy(f.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/v.x),i.x=a.x*v.x,f.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/v.y),i.y=a.y*v.y,f.mapSize.y=a.y));let y=e.state.buffers.depth.getReversed();if(f.camera._reversedDepth=y,f.map===null||_===!0){if(f.map!==null&&(f.map.depthTexture!==null&&(f.map.depthTexture.dispose(),f.map.depthTexture=null),f.map.dispose()),this.type===3){if(u.isPointLight){L(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}f.map=new cr(i.x,i.y,{format:ee,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),f.map.texture.name=u.name+`.shadowMap`,f.map.depthTexture=new _c(i.x,i.y,h),f.map.depthTexture.name=u.name+`.shadowMapDepth`,f.map.depthTexture.format=T,f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=tl,f.map.depthTexture.magFilter=tl}else u.isPointLight?(f.map=new Sp(i.x),f.map.depthTexture=new vc(i.x,m)):(f.map=new cr(i.x,i.y),f.map.depthTexture=new _c(i.x,i.y,m)),f.map.depthTexture.name=u.name+`.shadowMap`,f.map.depthTexture.format=T,this.type===1?(f.map.depthTexture.compareFunction=y?518:515,f.map.depthTexture.minFilter=o,f.map.depthTexture.magFilter=o):(f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=tl,f.map.depthTexture.magFilter=tl);f.camera.updateProjectionMatrix()}f.map.isWebGLCubeRenderTarget!==!0&&(f.map.width!==i.x||f.map.height!==i.y)&&f.map.setSize(i.x,i.y);let b=f.map.isWebGLCubeRenderTarget?6:f.getViewportCount();u.isPointLight!==!0&&f.updateMatrices(u,c);let x=f.camera.layers.mask&0xfffffffe?f.camera.layers:c.layers;for(let t=0;t<b;t++){let i=f.getCamera(t);if(u.isPointLight){let e=f.camera,n=f.matrix,r=u.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),E1.setFromMatrixPosition(u.matrixWorld),e.position.copy(E1),e0.copy(e.position),e0.add(C1[t]),e.up.copy(w1[t]),e.lookAt(e0),e.updateMatrixWorld(),n.makeTranslation(-E1.x,-E1.y,-E1.z),T1.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),f._frustum.setFromProjectionMatrix(T1,e.coordinateSystem,e.reversedDepth)}if(f.map.isWebGLCubeRenderTarget)e.setRenderTarget(f.map,t),e.clear();else{t===0&&(e.setRenderTarget(f.map),e.clear());let n=f.getViewport(t);s.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),p.viewport(s)}r=f.getFrustum(t),w(n,c,i,u,x,this.type)}f.isPointLightShadow!==!0&&this.type===3&&S(f,c),f.needsUpdate=!1}x=this.type,b.needsUpdate=!1,e.setRenderTarget(l,u,f)};function S(n,r){let a=t.update(y);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,_.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,_.needsUpdate=!0),n.mapPass===null?n.mapPass=new cr(i.x,i.y,{format:ee,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,y,null),_.uniforms.shadow_pass.value=n.mapPass.texture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,_,y,null)}function C(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function w(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=C(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=C(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)w(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function n0(e,t){let n=new function(){let t=!1,n=new or,r=null,i=new or(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?se(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Et[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new bi(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,te=0,A=e.getParameter(e.VERSION);A.indexOf(`WebGL`)===-1?A.indexOf(`OpenGL ES`)!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(A)[1]),k=te>=2):(te=parseFloat(/^WebGL (\d)/.exec(A)[1]),k=te>=1);let j=null,M={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ie=new or().fromArray(ne),N=new or().fromArray(re);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),se(e.DEPTH_TEST),r.setFunc(3),fe(!1),pe(1),se(e.CULL_FACE),de(0);function se(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ce(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};le[103]=e.MIN,le[104]=e.MAX;let ue={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function de(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ce(e.BLEND),p=!1);else if(p===!1&&(se(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:wt(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:wt(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:wt(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:wt(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(le[n],le[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ue[r],ue[i],ue[o],ue[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function fe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function pe(t){t===0?ce(e.CULL_FACE):(se(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function me(t,n,i){t?(se(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ce(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:se,disable:ce,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:de,setMaterial:function(t,a){t.side===2?ce(e.CULL_FACE):se(e.CULL_FACE);let o=t.side===1;a&&(o=!o),fe(o),t.blending===1&&t.transparent===!1?de(0):de(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),me(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:fe,setCullFace:pe,setLineWidth:function(t){t!==E&&(k&&e.lineWidth(t),E=t)},setPolygonOffset:me,setScissorTest:function(t){t?se(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+ee-1),j!==t&&(e.activeTexture(t),j=t)},bindTexture:function(t,n,r){r===void 0&&(r=j===null?e.TEXTURE0+ee-1:j);let i=M[r];i===void 0&&(i={type:void 0,texture:void 0},M[r]=i),(i.type!==t||i.texture!==n)&&(j!==r&&(e.activeTexture(r),j=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=M[j];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){wt(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){wt(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){wt(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){wt(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){wt(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){wt(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){wt(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){wt(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){wt(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){wt(`WebGLState:`,e)}},scissor:function(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))},viewport:function(t){N.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),N.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},j=null,M={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new bi(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ie.set(0,0,e.canvas.width,e.canvas.height),N.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function r0(e,t,n,r,l,u,d){let f=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,p=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),m=new R,h=new WeakMap,g=new Set,_,v=new WeakMap,y=new Set,b=new FinalizationRegistry(e=>y.delete(e)),x=!1;try{x=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function S(e,t){return x?new OffscreenCanvas(e,t):xt(`canvas`)}function C(e,t,n){let r=1,i=Se(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);_===void 0&&(_=S(n,a));let o=t?S(n,a):_;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),L(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&L(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function w(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function T(t){e.generateMipmap(t)}function D(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function O(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];L(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||L(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?ht:Sn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function ee(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,L(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function k(e,t){return w(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function te(e){let t=new WeakRef(e);r.get(e).__ref=t,y.add(t),b.register(e,t,t)}function A(e){let t=r.get(e).__ref;t!==void 0&&(y.delete(t),b.unregister(t))}function j(e){ne(e.target)}function M(e){re(e.target)}function ne(e){e.removeEventListener(`dispose`,j),A(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=v.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ie(e),Object.keys(i).length===0&&v.delete(n)}r.remove(e)}(e),e.isVideoTexture&&h.delete(e),e.isHTMLTexture&&g.delete(e)}function re(t){t.removeEventListener(`dispose`,M),A(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ne(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),d.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function ie(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=v.get(i);delete a[n.__cacheKey],d.memory.textures--}let N=0;function ae(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=d.render.frame;h.get(e)!==t&&(h.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)L(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)L(`WebGLRenderer: Texture marked for update but image is incomplete`);else{pe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function oe(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=de(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=Sn.getPrimaries(Sn.workingColorSpace),r=i.colorSpace===``?null:Sn.getPrimaries(i.colorSpace),d=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=C(i.image[e],!0,l.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=xe(i,m[e]);let h=m[0],g=u.convert(i.format,i.colorSpace),_=u.convert(i.type),v=O(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=k(i,h),D;if(ue(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=ee(i.format===E,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){D=m[t].mipmaps;for(let r=0;r<D.length;r++){let a=D[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(D=i.mipmaps,y&&b){D.length>0&&S++;let t=Se(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<D.length;r++){let i=D[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<D.length;r++){let i=D[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}w(i)&&i.mipmapsAutoUpdate===!0&&T(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let se={[ur]:e.REPEAT,[as]:e.CLAMP_TO_EDGE,[el]:e.MIRRORED_REPEAT},ce={[tl]:e.NEAREST,[i]:e.NEAREST_MIPMAP_NEAREST,[a]:e.NEAREST_MIPMAP_LINEAR,[o]:e.LINEAR,[s]:e.LINEAR_MIPMAP_NEAREST,[c]:e.LINEAR_MIPMAP_LINEAR},le={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ue(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&Tt(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=tl,s=s!==1003&&s!==1006&&a.mipmaps.length>0?i:tl),e.texParameteri(n,e.TEXTURE_WRAP_S,se[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,se[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,se[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ce[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ce[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,le[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,l.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function de(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,j),te(n));let i=n.source,a=v.get(i);a===void 0&&(a={},v.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},d.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ie(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function fe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function pe(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=de(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let d=r.get(c);if(c.version!==d.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=Sn.getPrimaries(Sn.workingColorSpace),r=i.colorSpace===``?null:Sn.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=C(i.image,!1,l.maxTextureSize);r=xe(i,r);let f=u.convert(i.format,i.colorSpace),p=u.convert(i.type),m=O(i.internalFormat,f,p,i.normalized,i.colorSpace,i.isVideoTexture);ue(o,i);let h,_=i.mipmaps,v=i.isVideoTexture!==!0,y=d.__version===void 0||s===!0,b=c.dataReady,x=k(i,r);if(i.isDepthTexture)m=ee(i.format===E,i.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(i.isDataTexture){if(_.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)h=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);i.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),b&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=fe(n.start,r.width,4),c=fe(t.start,r.width,4);n.start<=i+1&&a===c&&fe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,_[0].width,_[0].height,r.depth);for(let t=0,a=_.length;t<a;t++)if(h=_[t],i.format!==1023){if(f!==null){if(v){if(b){if(i.layerUpdates.size>0){let r=vp(h.width,h.height,i.format,i.type);for(let a of i.layerUpdates){let i=h.data.subarray(a*r/h.data.BYTES_PER_ELEMENT,(a+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,f,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)h=_[t],i.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(i.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),b){if(i.layerUpdates.size>0){let t=vp(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,f,p,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(i.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(i.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),g.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of g)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&y){let t=Se(_[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)h=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);i.generateMipmaps=!1}else if(v){if(y){let t=Se(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);w(i)&&i.mipmapsAutoUpdate===!0&&T(o),d.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function me(t,i,a,o,s,c){let l=u.convert(a.format,a.colorSpace),d=u.convert(a.type),p=O(a.internalFormat,l,d,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,p,t,r,i.depth,0,l,d,null):n.texImage2D(s,c,p,t,r,0,l,d,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),be(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,ye(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function he(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=ee(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;be(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ye(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=u.convert(a.format,a.colorSpace),s=u.convert(a.type),c=O(a.internalFormat,o,s,a.normalized,a.colorSpace);be(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ye(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ge(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?oe(i.depthTexture,0):ae(i.depthTexture,0);let l=s.__webglTexture,u=ye(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)be(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,p,d,l,0);else if(i.depthTexture.format===1027)be(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,p,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function _e(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ge(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ge(i.__webglFramebuffer[0],t,0):ge(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),he(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),he(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ve=[];function ye(e){return Math.min(l.maxSamples,e.samples)}function be(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function xe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Sn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&L(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):wt(`WebGLTextures: Unsupported texture color space:`,n)),t}function Se(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(m.width=e.naturalWidth||e.width,m.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(m.width=e.displayWidth,m.height=e.displayHeight):(m.width=e.width,m.height=e.height),m}this.allocateTextureUnit=function(){let e=N;return e>=l.maxTextures&&L(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+l.maxTextures),N+=1,e},this.resetTextureUnits=function(){N=0},this.getTextureUnits=function(){return N},this.setTextureUnits=function(e){N=e},this.setTexture2D=ae,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?pe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?pe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=oe,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&me(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&_e(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,M),te(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,d.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),d.memory.textures++)}if(t.samples>0&&be(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=u.convert(r.format,r.colorSpace),o=u.convert(r.type),c=O(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=ye(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),he(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),ue(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)me(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else me(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);w(i)?T(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),ue(l,o),me(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),w(o)&&T(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),ue(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)me(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else me(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);w(i)?T(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&_e(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(w(a)&&a.mipmapsAutoUpdate===!0){let t=D(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),T(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(be(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),p===!0&&(ve.length=0,ve.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ve.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ve))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&p){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=me,this.useMultisampledRTT=be,this.dispose=function(){for(let e of y){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?re(t):ne(t))}y.clear(),g.clear()}}function i0(e,t){return{convert:function(n,r=``){let i,a=Sn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var a0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,o0=`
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

}`,s0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new yc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new hd({vertexShader:a0,fragmentShader:o0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ws(new nd(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},c0=class extends en{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new s0,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new R,ee=null,k=null,te=new ep;te.viewport=new or;let A=new ep;A.viewport=new or;let j=[te,A],M=new sp,ne=null,re=null;function ie(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function N(){r.removeEventListener(`select`,ie),r.removeEventListener(`selectstart`,ie),r.removeEventListener(`selectend`,ie),r.removeEventListener(`squeeze`,ie),r.removeEventListener(`squeezestart`,ie),r.removeEventListener(`squeezeend`,ie),r.removeEventListener(`end`,N),r.removeEventListener(`inputsourceschange`,ae);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}ne=null,re=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,ce.stop(),n.isPresenting=!1,e.setPixelRatio(ee),e.setSize(O.width,O.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}n.dispatchEvent({type:`sessionend`})}function ae(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function oe(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new hi,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new hi,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new hi,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if((r=u)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,ie),r.addEventListener(`selectstart`,ie),r.addEventListener(`selectend`,ie),r.addEventListener(`squeeze`,ie),r.addEventListener(`squeezestart`,ie),r.addEventListener(`squeezeend`,ie),r.addEventListener(`end`,N),r.addEventListener(`inputsourceschange`,ae),b.xrCompatible!==!0&&await t.makeXRCompatible(),ee=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new cr(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new _c(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new cr(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ce.setContext(r),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),M.near=A.near=te.near=t,M.far=A.far=te.far=n,(ne!==M.near||re!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),ne=M.near,re=M.far),M.layers.mask=e.layers.mask|6,te.layers.mask=M.layers.mask&-5,A.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;oe(M,i);for(let e=0;e<a.length;e++)oe(a[e],i);M.projectionMatrix.copy(te.projectionMatrix),M.projectionMatrixInverse.copy(te.projectionMatrixInverse),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=an*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,M,i)},this.getCamera=function(){return M},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)},this.getCameraTexture=function(e){return v[e]};let se=null,ce=new yp;ce.setAnimationLoop(function(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=j[n];o===void 0&&(o=new ep,o.layers.enable(n),o.viewport=new or,j[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new yc,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}se&&se(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}),this.setAnimationLoop=function(e){se=e},this.dispose=function(){}}},l0=new dr,u0=new vn;u0.set(-1,0,0,0,1,0,0,0,1);function d0(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(l0.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(u0),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,dd(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function f0(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?L(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):L(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var p0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),m0=null,h0=class{constructor(e={}){let{canvas:t=function(){let e=xt(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:d=!1,powerPreference:p=`default`,failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:b=!1,outputBufferType:x=l}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=x,w=new Set([te,k,O]),T=new Set([l,m,f,y,_,v]),E=new Uint32Array(4),D=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[],intensity:[]},j=null,M=null,ne=[],re=[],ie=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,ae=!1,oe=null,se=null,ce=null,le=null;this._outputColorSpace=mt;let ue=0,de=0,fe=null,pe=-1,me=null,he=new or,ge=new or,_e=null,ve=new bi(0),ye=0,be=t.width,xe=t.height,Se=1,Ce=null,we=null,Te=new or(0,0,be,xe),Ee=new or(0,0,be,xe),et=!1,tt=new fc,nt=new mc,rt=!1,it=!1,at=new dr,ot=new z,st=new or,ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},lt=!1;function ut(){return fe===null?Se:1}let P=n;function dt(e,n){return t.getContext(e,n)}let ft,pt,F,ht,gt,_t,vt,yt,I,Ct,Tt,Et,en,tn,nn,rn,an,on,sn,cn,ln,un,dn;try{let e={alpha:!0,depth:r,stencil:i,antialias:s,premultipliedAlpha:u,preserveDrawingBuffer:d,powerPreference:p,failIfMajorPerformanceCaveat:h};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,mn,!1),t.addEventListener(`webglcontextrestored`,R,!1),t.addEventListener(`webglcontextcreationerror`,hn,!1),P===null){let t=`webgl2`;if((P=dt(t,e))===null)throw dt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}fn()}catch(e){throw t.removeEventListener(`webglcontextlost`,mn,!1),t.removeEventListener(`webglcontextrestored`,R,!1),t.removeEventListener(`webglcontextcreationerror`,hn,!1),wt(`WebGLRenderer: `+e.message),e}function fn(){ft=new wm(P),ft.init(),ln=new i0(P,ft),pt=new fm(P,ft,e,ln),F=new n0(P,ft),pt.reversedDepthBuffer&&b&&F.buffers.depth.setReversed(!0),se=P.createFramebuffer(),ce=P.createFramebuffer(),le=P.createFramebuffer(),ht=new eh(P),gt=new u1,_t=new r0(P,ft,F,gt,pt,ln,ht),vt=new Cm(N),yt=new bp(P),un=new um(P,yt),I=new Tm(P,yt,ht,un),Ct=new nh(P,I,yt,un,ht),on=new th(P,pt,_t),nn=new pm(gt),Tt=new l1(N,vt,ft,pt,un,nn),Et=new d0(N,gt),en=new m1,tn=new b1(ft),an=new lm(N,vt,F,Ct,S,u),rn=new t0(N,Ct,pt),dn=new f0(P,ht,pt,F),sn=new dm(P,ft,ht),cn=new Em(P,ft,ht),ht.programs=Tt.programs,N.capabilities=pt,N.extensions=ft,N.properties=gt,N.renderLists=en,N.shadowMap=rn,N.state=F,N.info=ht}C!==1009&&(ie=new ih(C,t.width,t.height,s,r,i));let pn=new c0(N,P);function mn(e){e.preventDefault(),St(`WebGLRenderer: Context Lost.`),ae=!0}function R(){St(`WebGLRenderer: Context Restored.`),ae=!1;let e=ht.autoReset,t=rn.enabled,n=rn.autoUpdate,r=rn.needsUpdate,i=rn.type;fn(),ht.autoReset=e,rn.enabled=t,rn.autoUpdate=n,rn.needsUpdate=r,rn.type=i}function hn(e){wt(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function gn(e){let t=e.target;t.removeEventListener(`dispose`,gn),function(e){(function(e){let t=gt.get(e).programs;t!==void 0&&(t.forEach(function(e){Tt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&Tt.releaseShaderCache(e)})(e),gt.remove(e)}(t)}function _n(e,t,n,r){oe!==null&&e.isNodeMaterial&&oe.setObject(r,e),rt===!0&&nn.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,nr(e,t,r),e.side=0,e.needsUpdate=!0,nr(e,t,r),e.side=2):nr(e,t,r)}this.xr=pn,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let e=ft.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ft.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(e){e!==void 0&&e!==Se&&(Se=e,this.setSize(be,xe,!1))},this.getSize=function(e){return e.set(be,xe)},this.setSize=function(e,n,r=!0){pn.isPresenting?L(`WebGLRenderer: Can't change size while VR device is presenting.`):(be=e,xe=n,t.width=Math.floor(e*Se),t.height=Math.floor(n*Se),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ie!==null&&ie.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(be*Se,xe*Se).floor()},this.setDrawingBufferSize=function(e,n,r){be=e,xe=n,Se=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),ie!==null&&ie.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)wt(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){L(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ie.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(he)},this.getViewport=function(e){return e.copy(Te)},this.setViewport=function(e,t,n,r){e.isVector4?Te.set(e.x,e.y,e.z,e.w):Te.set(e,t,n,r),F.viewport(he.copy(Te).multiplyScalar(ut()).round())},this.getScissor=function(e){return e.copy(Ee)},this.setScissor=function(e,t,n,r){e.isVector4?Ee.set(e.x,e.y,e.z,e.w):Ee.set(e,t,n,r),F.scissor(ge.copy(Ee).multiplyScalar(ut()).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(e){F.setScissorTest(et=e)},this.setOpaqueSort=function(e){Ce=e},this.setTransparentSort=function(e){we=e},this.getClearColor=function(e){return e.copy(an.getClearColor())},this.setClearColor=function(){an.setClearColor(...arguments)},this.getClearAlpha=function(){return an.getClearAlpha()},this.setClearAlpha=function(){an.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(fe!==null){let t=fe.texture.format;e=w.has(t)}if(e){let e=fe.texture.type,t=T.has(e),n=an.getClearColor(),r=an.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,P.clearBufferuiv(P.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,P.clearBufferiv(P.COLOR,0,D))}else r|=P.COLOR_BUFFER_BIT}t&&(r|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&P.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),oe=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,mn,!1),t.removeEventListener(`webglcontextrestored`,R,!1),t.removeEventListener(`webglcontextcreationerror`,hn,!1),ie!==null&&ie.dispose(),an.dispose(),en.dispose(),tn.dispose(),_t.dispose(),gt.dispose(),vt.dispose(),Ct.dispose(),I.dispose(),un.dispose(),dn.dispose(),Tt.dispose(),pn.dispose(),pn.removeEventListener(`sessionstart`,yn),pn.removeEventListener(`sessionend`,bn),xn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ct);let s=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=ct),_t.resetTextureUnits();let a=t.fog,s=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=fe===null?N.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:Sn.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=vt.get(r.envMap||s,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,_=0;r.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(_=N.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=gt.get(r),x=M.state.lights;if(rt===!0&&(it===!0||e!==me)){let t=e===me&&r.id===pe;nn.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==nn.numPlanes||b.numIntersection!==nn.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===tr(M.state.lightProbeGridArray)?(b.outputColorSpace!==c||b.toneMapping!==_)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=gt.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=nr(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,_):nr(r,t,i),oe&&r.isNodeMaterial&&oe.onUpdateProgram(r,w,b));let T=!1,E=!1,D=!1,O=w.getUniforms(),k=b.uniforms;if(F.useProgram(w.program)&&(D=E=T=!0),r.id!==pe&&(pe=r.id,E=!0),T||me!==e){F.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(P,`projectionMatrix`,e.projectionMatrix),O.setValue(P,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(P,ot.setFromMatrixPosition(e.matrixWorld)),pt.logarithmicDepthBuffer&&O.setValue(P,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(P,`isOrthographic`,e.isOrthographicCamera===!0),me!==e&&(me=e,D=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&O.setValue(P,`sunShadowMap`,x.state.sunShadowMap,_t),x.state.directionalShadowMap.length>0&&O.setValue(P,`directionalShadowMap`,x.state.directionalShadowMap,_t),x.state.spotShadowMap.length>0&&O.setValue(P,`spotShadowMap`,x.state.spotShadowMap,_t),x.state.pointShadowMap.length>0&&O.setValue(P,`pointShadowMap`,x.state.pointShadowMap,_t)),i.isSkinnedMesh){O.setOptional(P,i,`bindMatrix`),O.setOptional(P,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(P,`boneTexture`,e.boneTexture,_t))}i.isBatchedMesh&&(O.setOptional(P,i,`batchingTexture`),O.setValue(P,`batchingTexture`,i._matricesTexture,_t),O.setOptional(P,i,`batchingIdTexture`),O.setValue(P,`batchingIdTexture`,i._indirectTexture,_t),O.setOptional(P,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(P,`batchingColorTexture`,i._colorsTexture,_t));let te=n.morphAttributes;if((te.position!==void 0||te.normal!==void 0||te.color!==void 0)&&on.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,O.setValue(P,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),k.dfgLUT!==void 0&&(k.dfgLUT.value=(m0===null&&(m0=new Es(p0,16,16,ee,g),m0.name=`DFG_LUT`,m0.minFilter=o,m0.magFilter=o,m0.wrapS=as,m0.wrapT=as,m0.generateMipmaps=!1,m0.needsUpdate=!0),m0)),E){if(O.setValue(P,`toneMappingExposure`,N.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(k,D),a&&r.fog===!0&&Et.refreshFogUniforms(k,a),Et.refreshMaterialUniforms(k,r,Se,xe,M.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=A,t=0;for(let n of M.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;k.probesSH.value=e.textures,k.probesMin.value=e.min,k.probesMax.value=e.max,k.probesResolution.value=e.resolution,k.probesIntensity.value=e.intensity}d_.upload(P,rr(b),k,_t)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(d_.upload(P,rr(b),k,_t),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(P,`center`,i.center),O.setValue(P,`modelViewMatrix`,i.modelViewMatrix),O.setValue(P,`normalMatrix`,i.normalMatrix),O.setValue(P,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];dn.update(n,w),dn.bind(n,w)}}return w}(e,t,n,r,i);F.setMaterial(r,s);let l=n.index,u=1;if(r.wireframe===!0){if((l=I.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;un.setup(i,r,c,n,l);let _,v=sn;if(l!==null&&(_=yt.get(l),(v=cn).setIndex(_)),i.isMesh)r.wireframe===!0?(F.setLineWidth(r.wireframeLinewidth*ut()),v.setMode(P.LINES)):v.setMode(P.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),F.setLineWidth(e*ut()),i.isLineSegments?v.setMode(P.LINES):i.isLineLoop?v.setMode(P.LINE_LOOP):v.setMode(P.LINE_STRIP)}else i.isPoints?v.setMode(P.POINTS):i.isSprite&&v.setMode(P.TRIANGLES);if(i.isBatchedMesh){if(ft.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?yt.get(l).bytesPerElement:1,o=gt.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(P,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,h,t)}else v.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),oe!==null&&oe.renderStart(e,t,n),M=tn.get(n),M.init(t),re.push(M),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),M.setupLights(),oe!==null&&oe.updateLights(M.state.lightsArray),it=this.localClippingEnabled,(rt=nn.init(this.clippingPlanes,it))===!0&&nn.setGlobalState(this.clippingPlanes,t),oe!==null&&rn.render(M.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];_n(o,n,t,e),r.add(o)}else _n(i,n,t,e),r.add(i)}}),M=re.pop(),oe!==null&&oe.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=gt.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ft.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let vn=null;function yn(){xn.stop()}function bn(){xn.start()}let xn=new yp;function Cn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)M.pushLight(e),e.castShadow&&M.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?nt:tt;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&st.setFromMatrixPosition(e.matrixWorld).applyMatrix4(at);let i=Ct.update(e),a=e.material;a.visible&&j.push(e,i,a,n,st.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?nt:tt;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ct.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),st.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),st.copy(e.boundingSphere.center)),st.applyMatrix4(e.matrixWorld).applyMatrix4(at)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&j.push(e,i,c,n,st.z,s,t)}}else a.visible&&j.push(e,i,a,n,st.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Cn(i[e],t,n,r)}function wn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;M.setupLightsView(n),rt===!0&&nn.setGlobalState(N.clippingPlanes,n),r&&F.viewport(he.copy(r)),i.length>0&&En(i,t,n),a.length>0&&En(a,t,n),o.length>0&&En(o,t,n),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function Tn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[r.id]===void 0){let e=ft.has(`EXT_color_buffer_half_float`)||ft.has(`EXT_color_buffer_float`);M.state.transmissionRenderTarget[r.id]=new cr(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,pt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Sn.workingColorSpace})}let a=M.state.transmissionRenderTarget[r.id],o=r.viewport||he;a.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),u=N.getActiveCubeFace(),d=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(ve),(ye=N.getClearAlpha())<1&&N.setClearColor(0xffffff,.5),N.clear(),lt&&an.render(n);let f=N.toneMapping;N.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),M.setupLightsView(r),rt===!0&&nn.setGlobalState(N.clippingPlanes,r),En(e,n,r),_t.updateMultisampleRenderTarget(a),_t.updateRenderTargetMipmap(a),ft.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,er(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(_t.updateMultisampleRenderTarget(a),_t.updateRenderTargetMipmap(a))}N.setRenderTarget(s,u,d),N.setClearColor(ve,ye),p!==void 0&&(r.viewport=p),N.toneMapping=f}function En(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&er(o,t,n,s,l,c)}}function er(e,t,n,r,i,a){oe!==null&&i.isNodeMaterial&&oe.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function tr(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function nr(e,t,n){t.isScene!==!0&&(t=ct);let r=gt.get(e),i=M.state.lights,a=M.state.shadowsArray,o=i.state.version,s=Tt.getParameters(e,i.state,a,t,n,M.state.lightProbeGridArray),c=Tt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=vt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,gn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return ir(e,s),d}else s.uniforms=Tt.getUniforms(e),oe!==null&&e.isNodeMaterial&&oe.build(e,n,s),e.onBeforeCompile(s,N),d=Tt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=nn.uniform),ir(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=tr(M.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function rr(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=d_.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ir(e,t){let n=gt.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function ar(e){let t=gt.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=pt.textureFormatReadable(e.format),t.__typeReadable=pt.textureTypeReadable(e.type)),t}xn.setAnimationLoop(function(e){vn&&vn(e)}),typeof self<`u`&&xn.setContext(self),this.setAnimationLoop=function(e){vn=e,pn.setAnimationLoop(e),e===null?xn.stop():xn.start()},pn.addEventListener(`sessionstart`,yn),pn.addEventListener(`sessionend`,bn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){wt(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ae===!0)return;oe!==null&&oe.renderStart(e,t);let n=pn.enabled===!0&&pn.isPresenting===!0,r=ie!==null&&(fe===null||n)&&ie.begin(N,fe);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),pn.enabled===!0&&pn.isPresenting===!0&&(ie===null||ie.isCompositing()===!1)&&(pn.cameraAutoUpdate===!0&&pn.updateCamera(t),t=pn.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,fe),M=tn.get(e,re.length),M.init(t),M.state.textureUnits=_t.getTextureUnits(),re.push(M),at.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?nt.setFromArrayCamera(t):tt.setFromProjectionMatrix(at,bt,t.reversedDepth),it=this.localClippingEnabled,rt=nn.init(this.clippingPlanes,it),j=en.get(e,ne.length),j.init(),ne.push(j),this.info.render.frame++,pn.enabled===!0&&pn.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&Cn(e,t,-1/0,N.sortObjects)}Cn(e,t,0,N.sortObjects),j.finish(),oe!==null&&oe.updateLights(M.state.lightsArray),N.sortObjects===!0&&j.sort(Ce,we),(lt=pn.enabled===!1||pn.isPresenting===!1||pn.hasDepthSensing()===!1)&&an.addToRenderList(j,e),this.info.autoReset===!0&&this.info.reset(),rt===!0&&nn.beginShadows();let i=M.state.shadowsArray;if(rn.render(i,e,t),rt===!0&&nn.endShadows(),(r&&ie.hasRenderPass())===!1){let n=j.opaque,r=j.transmissive;if(M.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Tn(n,r,e,i[t]);lt&&an.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];wn(j,e,n,n.viewport)}}else r.length>0&&Tn(n,r,e,t),lt&&an.render(e),wn(j,e,t)}fe!==null&&de===0&&(_t.updateMultisampleRenderTarget(fe),_t.updateRenderTargetMipmap(fe)),r&&ie.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),un.resetDefaultState(),pe=-1,me=null,re.pop(),re.length>0?(M=re[re.length-1],_t.setTextureUnits(M.state.textureUnits),rt===!0&&nn.setGlobalState(N.clippingPlanes,M.state.camera)):M=null,ne.pop(),j=ne.length>0?ne[ne.length-1]:null,oe!==null&&oe.renderEnd()},this.getActiveCubeFace=function(){return ue},this.getActiveMipmapLevel=function(){return de},this.getRenderTarget=function(){return fe},this.setRenderTargetTextures=function(e,t,n){let r=gt.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),gt.get(e.texture).__webglTexture=t,gt.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=gt.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){fe=e,ue=t,de=n;let r=null,i=!1,a=!1;if(e){let o=gt.get(e);if(o.__useDefaultFramebuffer!==void 0){F.bindFramebuffer(P.FRAMEBUFFER,o.__webglFramebuffer),he.copy(e.viewport),ge.copy(e.scissor),_e=e.scissorTest,F.viewport(he),F.scissor(ge),F.setScissorTest(_e),pe=-1;return}if(o.__webglFramebuffer===void 0)_t.setupRenderTarget(e);else if(o.__hasExternalTextures)_t.rebindTextures(e,gt.get(e.texture).__webglTexture,gt.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&gt.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);_t.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=gt.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&_t.useMultisampledRTT(e)===!1?gt.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,he.copy(e.viewport),ge.copy(e.scissor),_e=e.scissorTest}else he.copy(Te).multiplyScalar(Se).round(),ge.copy(Ee).multiplyScalar(Se).round(),_e=et;if(n!==0&&(r=se),F.bindFramebuffer(P.FRAMEBUFFER,r)&&F.drawBuffers(e,r),F.viewport(he),F.scissor(ge),F.setScissorTest(_e),i){let r=gt.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=gt.get(e.textures[r]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=gt.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,t.__webglTexture,n)}pe=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){wt(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=gt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=F.getBoundFramebuffer(P.READ_FRAMEBUFFER);F.bindFramebuffer(P.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let u=ar(o);if(u.__formatReadable===!1){wt(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){wt(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&P.readPixels(t,n,r,i,ln.convert(c),ln.convert(l),a)}finally{F.bindFramebuffer(P.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=gt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=F.getBoundFramebuffer(P.READ_FRAMEBUFFER);F.bindFramebuffer(P.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let f=ar(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.bufferData(P.PIXEL_PACK_BUFFER,a.byteLength,P.STREAM_READ),P.readPixels(t,n,r,i,ln.convert(u),ln.convert(d),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),F.bindFramebuffer(P.READ_FRAMEBUFFER,o);let m=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(P,m,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,a),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(p),P.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;_t.setTexture2D(e,0),F.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,n,0,0,o,s,i,a),F.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=ln.convert(t.format),_=ln.convert(t.type),v;t.isData3DTexture?(_t.setTexture3D(t,0),v=P.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(_t.setTexture2DArray(t,0),v=P.TEXTURE_2D_ARRAY):(_t.setTexture2D(t,0),v=P.TEXTURE_2D),F.activeTexture(P.TEXTURE0),F.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,t.flipY),F.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),F.pixelStorei(P.UNPACK_ALIGNMENT,t.unpackAlignment);let y=F.getParameter(P.UNPACK_ROW_LENGTH),b=F.getParameter(P.UNPACK_IMAGE_HEIGHT),x=F.getParameter(P.UNPACK_SKIP_PIXELS),S=F.getParameter(P.UNPACK_SKIP_ROWS),C=F.getParameter(P.UNPACK_SKIP_IMAGES);F.pixelStorei(P.UNPACK_ROW_LENGTH,h.width),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,h.height),F.pixelStorei(P.UNPACK_SKIP_PIXELS,l),F.pixelStorei(P.UNPACK_SKIP_ROWS,u),F.pixelStorei(P.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=gt.get(e),r=gt.get(t),h=gt.get(n.__renderTarget),g=gt.get(r.__renderTarget);F.bindFramebuffer(P.READ_FRAMEBUFFER,h.__webglFramebuffer),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,gt.get(e).__webglTexture,i,d+n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,gt.get(t).__webglTexture,a,m+n)),P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.DEPTH_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||gt.has(e)){let n=gt.get(e),r=gt.get(t);F.bindFramebuffer(P.READ_FRAMEBUFFER,ce),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,le);for(let e=0;e<c;e++)w?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,n.__webglTexture,i),T?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r.__webglTexture,a),i===0?T?P.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):P.copyTexSubImage2D(v,a,f,p,l,u,o,s):P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.COLOR_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?P.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h);F.pixelStorei(P.UNPACK_ROW_LENGTH,y),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,b),F.pixelStorei(P.UNPACK_SKIP_PIXELS,x),F.pixelStorei(P.UNPACK_SKIP_ROWS,S),F.pixelStorei(P.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&P.generateMipmap(v),F.unbindTexture()},this.initRenderTarget=function(e){gt.get(e).__webglFramebuffer===void 0&&_t.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?_t.setTextureCube(e,0):e.isData3DTexture?_t.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?_t.setTexture2DArray(e,0):_t.setTexture2D(e,0),F.unbindTexture()},this.resetState=function(){ue=0,de=0,fe=null,F.reset(),un.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return bt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Sn._getDrawingBufferColorSpace(e),t.unpackColorSpace=Sn._getUnpackColorSpace()}},g0={hatchback:[494,622],rider:[587,740],fourByFour:[392,494],van:[349,440],bus:[262,330],lorry:[185,233,277],policeCar:[523,659],ambulance:[370,466],fireEngine:[208,262,311]},_0={policeCar:{notes:[880,1175],each:.17},ambulance:{notes:[659,494],each:.5},fireEngine:{notes:[330,247],each:.95}},v0=.78,y0=class{ctx;master;smashBus;engine;wail;drooping=0;bend;air;noise;muted=!1;constructor(e){this.ctx=e;let t=e.createDynamicsCompressor();t.threshold.value=-10,t.ratio.value=5,t.attack.value=.002,t.release.value=.12,this.master=e.createGain(),this.master.gain.value=v0,this.master.connect(t).connect(e.destination),this.noise=e.createBuffer(1,e.sampleRate,e.sampleRate);let n=this.noise.getChannelData(0),r=1;for(let e=0;e<n.length;e++)r=r*16807%0x7fffffff,n[e]=r/0x7fffffff*2-1;this.bend=e.createConstantSource(),this.bend.offset.value=0,this.bend.start(),this.smashBus=this.newBus(),this.air=e.createGain(),this.air.gain.value=0;let i=e.createBufferSource(),a=e.createBiquadFilter();i.buffer=this.noise,i.loop=!0,a.type=`lowpass`,a.frequency.value=480,i.connect(a).connect(this.air).connect(this.master),i.start(),this.startEngine(),this.startSiren()}newBus(){let e=this.ctx.createGain();return e.connect(this.master),e}setMuted(e){this.muted=e,this.master.gain.setTargetAtTime(e?0:v0,this.ctx.currentTime,.01)}slow(e){this.bend.offset.setTargetAtTime(e?-1200:0,this.ctx.currentTime,e?.02:.07)}cut(){let e=this.smashBus;e.gain.setTargetAtTime(0,this.ctx.currentTime,.02),setTimeout(()=>e.disconnect(),200),this.smashBus=this.newBus()}drive(e,t=1){let n=this.ctx.currentTime,{gain:r,a:i,b:a}=this.engine;if(e===null){r.gain.setTargetAtTime(0,n,.025);for(let e of[i,a])e.frequency.setTargetAtTime(60,n,.05)}else r.gain.setTargetAtTime(.2/(1+e/5),n,.04),i.frequency.setTargetAtTime(118*t,n,.03),a.frequency.setTargetAtTime(177*t,n,.03)}siren(e,t=0,n=0){let r=this.ctx.currentTime,{gain:i,o:a}=this.wail,o=e&&_0[e];r<this.drooping||(i.gain.setTargetAtTime(o?.055/(1+t/16):0,r,.06),o&&(this.wail.pan.pan.setTargetAtTime(n,r,.05),a.frequency.setTargetAtTime(o.notes[Math.floor(r/o.each)%2],r,.012)))}droop(){let e=this.ctx.currentTime,{gain:t,o:n}=this.wail,r=n.frequency.value;this.drooping=e+.46,t.gain.cancelScheduledValues(e),t.gain.setValueAtTime(.05,e),t.gain.setValueAtTime(.05,e+.2),t.gain.linearRampToValueAtTime(0,e+.44),n.frequency.cancelScheduledValues(e),n.frequency.setValueAtTime(r,e),n.frequency.exponentialRampToValueAtTime(r*.3,e+.44)}startSiren(){let e=this.ctx,t=e.createGain(),n=e.createStereoPanner(),r=e.createBiquadFilter(),i=e.createOscillator();this.bend.connect(i.detune),t.gain.value=0,r.type=`lowpass`,r.frequency.value=1700,i.type=`square`,i.frequency.value=600,i.connect(r).connect(t).connect(n).connect(this.master),i.start(),this.wail={gain:t,pan:n,o:i}}setAir(e){this.air.gain.setTargetAtTime(.05*e,this.ctx.currentTime,.06)}startEngine(){let e=this.ctx,t=e.createGain(),n=e.createGain(),r=e.createOscillator(),i=e.createGain(),a=e.createBiquadFilter();t.gain.value=0,n.gain.value=.7,i.gain.value=.3,r.frequency.value=23,a.type=`lowpass`,a.frequency.value=900,r.connect(i).connect(n.gain),r.start();let[o,s]=[118,177].map((t,n)=>{let r=e.createOscillator();return r.type=n?`square`:`sawtooth`,r.frequency.value=t,this.bend.connect(r.detune),r.connect(a),r.start(),r});a.connect(n).connect(t).connect(this.master),this.engine={gain:t,a:o,b:s}}play(e,t=1,n=0,r=this.ctx.currentTime,i=1){let a=this.ctx,o=a.createGain(),s=a.createStereoPanner();o.gain.value=t,s.pan.value=Math.max(-.7,Math.min(.7,n)),o.connect(s).connect(this.smashBus);let c=Math.max(r,a.currentTime);switch(e){case`contact`:this.thump(o,c,230,80,.16,.9),this.hiss(o,c,900,.7,.05,.5),this.ring(o,c,240,.09,.4);break;case`door`:this.ring(o,c,330,.2,.55),this.hiss(o,c,2e3,.8,.04,.45),this.thump(o,c,260,150,.07,.5),this.ring(o,c+.15,350,.09,.2);break;case`bonnet`:this.sheet(o,c,210,.5,.5),this.hiss(o,c,1500,.8,.04,.35);break;case`panel`:this.ring(o,c,250,.24,.5),this.hiss(o,c,1300,.7,.06,.45);break;case`nose`:this.thump(o,c,240,100,.12,.8),this.ring(o,c,185,.18,.45),this.hiss(o,c,800,.7,.07,.5);break;case`bumper`:for(let[e,t]of[[0,.6],[.09,.3],[.15,.15]])this.hiss(o,c+e,1e3,3,.05,t),this.thump(o,c+e,460,380,.05,t*.6);break;case`glass`:[2350,3120,4180,2790,5200].forEach((e,t)=>this.tone(o,c+t*.032,e,.14,.14));break;case`tyre`:for(let[e,t]of[[0,.7],[.14,.35]])this.thump(o,c+e,210,330,.09,t);break;case`roof`:this.sheet(o,c,160,.55,.6),this.thump(o,c,230,95,.16,.8),this.hiss(o,c,1100,.7,.06,.45);break;case`chassis`:this.thump(o,c,200,85,.16,.9),this.hiss(o,c,600,.8,.08,.4),this.ring(o,c+.05,420,.06,.15);break;case`skid`:this.sweep(o,c,1500,600,.38,.3,4);break;case`roll`:for(let e=0;e<9;e++)this.hiss(o,c+.68*(e/9)**.85,480,1.5,.05,.2);break;case`wobble`:for(let e=0;e<7;e++)this.ring(o,c+.4*(1-(1-e/7)**1.7),540+e*18,.03,.13+e*.02);break;case`lastWheel`:this.thump(o,c,330,170,.1,.9),this.tone(o,c,742,.75,.4),this.tone(o,c,1187,.5,.2),this.tone(o,c,2010,.22,.1),this.thump(o,c+.16,300,220,.05,.25),this.tone(o,c+.16,742,.3,.1);break;case`creak`:{let e=a.createOscillator(),t=a.createBiquadFilter(),n=a.createGain();e.type=`sawtooth`,t.type=`bandpass`,t.frequency.value=1150,t.Q.value=5,e.frequency.setValueAtTime(95,c),e.frequency.linearRampToValueAtTime(150,c+.2),e.frequency.linearRampToValueAtTime(80,c+.38),n.gain.setValueAtTime(0,c),n.gain.linearRampToValueAtTime(.7,c+.05),n.gain.linearRampToValueAtTime(0,c+.38),e.connect(t).connect(n).connect(o),e.start(c),e.stop(c+.4);break}case`lastRoof`:this.thump(o,c,280,120,.2,1),this.tone(o,c,196,.8,.5),this.tone(o,c,311,.55,.28),this.tone(o,c,523,.3,.12),this.thump(o,c+.15,260,200,.05,.25),this.thump(o,c+.28,260,210,.04,.13);break;case`sweep`:this.sweep(o,c,500,1300,.6,.25,1);break;case`contactClang`:this.thump(o,c,220,80,.16,.9),this.tone(o,c,523,.3,.3),this.tone(o,c,1319,.2,.15),this.hiss(o,c,700,.7,.05,.5);break;case`contactSlab`:this.thump(o,c,200,70,.2,1),this.sheet(o,c,150,.3,.5),this.hiss(o,c,700,.7,.06,.5);break;case`contactCoach`:this.thump(o,c,190,65,.22,1),this.hiss(o,c,500,.6,.1,.7),this.tone(o,c+.03,2637,.12,.08),this.tone(o,c+.05,3520,.12,.06);break;case`contactLorry`:this.thump(o,c,180,55,.28,1),this.ring(o,c,155,.2,.6),this.hiss(o,c,420,.6,.12,.8);break;case`contactPolice`:this.thump(o,c,235,85,.15,.9),this.hiss(o,c,1e3,.7,.05,.5),this.ring(o,c,300,.1,.4),this.ring(o,c+.05,720,.05,.2);break;case`contactAmbulance`:this.thump(o,c,205,72,.19,1),this.sheet(o,c,165,.25,.4);for(let[e,t]of[[.03,2093],[.06,2637],[.1,2349]])this.tone(o,c+e,t,.09,.09);break;case`contactFire`:this.thump(o,c,180,55,.27,1),this.hiss(o,c,420,.6,.12,.7);for(let e=0;e<4;e++)this.ring(o,c+.03+e*.03,700+e%2*130,.06,.25-e*.04);break;case`tired`:{let e=a.createOscillator(),t=a.createGain(),n=a.createBiquadFilter();e.type=`square`,n.type=`lowpass`,n.frequency.value=900,e.frequency.setValueAtTime(247,c),e.frequency.exponentialRampToValueAtTime(165,c+.24),t.gain.setValueAtTime(0,c),t.gain.linearRampToValueAtTime(.4,c+.03),t.gain.linearRampToValueAtTime(0,c+.25),e.connect(n).connect(t).connect(o),e.start(c),e.stop(c+.27);break}case`lastCat`:this.thump(o,c,230,110,.13,.8),this.hiss(o,c,420,.6,.08,.3),this.tone(o,c+.2,3136,.5,.22),this.tone(o,c+.2,6272,.2,.05);break;case`tube`:this.tone(o,c,587,.45,.35),this.tone(o,c,1480,.3,.18),this.tone(o,c,2793,.15,.1),this.thump(o,c,260,150,.06,.5),this.tone(o,c+.11,587,.2,.15);break;case`can`:this.ring(o,c,610,.12,.5),this.ring(o,c+.1,660,.08,.25),this.sweep(o,c+.02,500,900,.16,.25,6);break;case`plastic`:this.thump(o,c,340,210,.13,.9),this.thump(o,c+.02,510,330,.09,.4),this.thump(o,c+.15,380,260,.07,.3);break;case`pop`:this.thump(o,c,260,720,.07,.8),this.hiss(o,c+.05,1600,2,.03,.25);break;case`heavy`:this.thump(o,c,210,75,.2,1),this.sheet(o,c,128,.4,.55),this.hiss(o,c,700,.7,.08,.5);break;case`thunk`:this.thump(o,c,230,130,.09,.9),this.hiss(o,c,900,.8,.04,.4),this.thump(o,c+.14,230,160,.05,.3);break;case`bigTyre`:for(let[e,t]of[[0,.8],[.15,.4],[.25,.2]])this.thump(o,c+e,160,235,.11,t);break;case`lastTyre`:this.thump(o,c,250,105,.18,1),this.thump(o,c+.02,180,320,.2,.5),this.tone(o,c,440,.4,.22),this.tone(o,c,698,.25,.1),this.thump(o,c+.19,170,260,.1,.4),this.thump(o,c+.32,180,240,.07,.2);break;case`lastKayak`:this.thump(o,c,330,185,.22,1),this.tone(o,c,233,.35,.4),this.tone(o,c,466,.2,.18),this.hiss(o,c,900,1,.05,.4),this.thump(o,c+.17,390,250,.12,.45),this.thump(o,c+.29,420,290,.08,.22);break;case`slab`:this.hiss(o,c,380,.5,.14,.55),this.sheet(o,c,105,.5,.6),this.thump(o,c,190,80,.14,.55);break;case`ladder`:for(let e=0;e<7;e++)this.ring(o,c+e*.034,820+e*5%7*70,.07,.4-e*.03);this.sheet(o,c,120,.4,.5);break;case`lastLadder`:this.thump(o,c,230,90,.2,1),this.sheet(o,c,110,.5,.6);for(let e=0;e<9;e++)this.ring(o,c+.05+.4*(e/9)**1.4,940-e*40,.06,.4-e*.03);break;case`lastDoor`:this.hiss(o,c,420,.5,.12,.6),this.thump(o,c,240,100,.16,.85),this.sheet(o,c,165,.7,.7),this.tone(o,c+.12,1568,.12,.12);break;case`coach`:this.thump(o,c,180,80,.16,.7),this.ring(o,c,175,.32,.55),this.hiss(o,c,1e3,.6,.08,.45);for(let e=0;e<4;e++)this.tone(o,c+.03+e*.028,2300+e*330,.07,.06);break;case`bell`:this.thump(o,c,190,80,.18,.8),this.ding(o,c+.04,.3);break;case`slideOff`:this.sweep(o,c,700,340,.24,.5,2),this.sweep(o,c,1500,900,.22,.3,9);break;case`lastBell`:this.thump(o,c,210,70,.24,1),this.ring(o,c,150,.3,.5),this.hiss(o,c,500,.6,.1,.6),this.ding(o,c+.13,.5),this.ding(o,c+.3,.4);break;case`thud`:this.thump(o,c,250*i,110*i,.13,1),this.hiss(o,c,620*i,.6,.07,.7),this.tone(o,c,310*i,.12,.2);break;case`squeak`:this.sweep(o,c,1500,1050,.34,2.2,20),this.sweep(o,c+.42,1350,1e3,.2,1.6,20);break;case`bonk`:this.tone(o,c,415,.32,.5),this.tone(o,c,668,.18,.25),this.thump(o,c,420,240,.09,1);break;case`splash`:this.hiss(o,c,1300,.5,.3,.8);for(let[e,t]of[[.14,900],[.24,1250],[.33,1050]])this.thump(o,c+e,t,t*1.5,.03,.2);break;case`flutter`:for(let e=0;e<16;e++)this.hiss(o,c+.9*(e/16)**1.3,1900+e%4*350,1.2,.045,.55-e*.025);break;case`crunch`:for(let[e,t,n]of[[0,2600,1],[.035,1700,.8],[.07,3100,.6],[.12,1500,.45],[.15,2300,.3]])this.hiss(o,c+e,t,1.6,.028,n);this.thump(o,c,520,300,.05,.5);break;case`tick`:this.tone(o,c,2350*i,.035,.5),this.tone(o,c,3500*i,.02,.3),this.hiss(o,c,4200,3,.012,.4);break;case`paper`:this.hiss(o,c,1500*i,.7,.05,1),this.thump(o,c,380*i,190*i,.06,.7);break;case`ding`:this.ding(o,c,.6);break;case`lastWall`:this.hiss(o,c,330,.4,.22,1),this.thump(o,c,200,65,.26,1),this.sheet(o,c,98,.6,.7),this.ding(o,c+.24,.3);break;case`bin`:this.thump(o,c,280,160,.16,.95),this.thump(o,c+.01,420,300,.1,.4);for(let e=1;e<5;e++)this.thump(o,c+e*.065,270-e*8,190,.05,.34-e*.06),this.hiss(o,c+e*.065,600,1.5,.04,.2-e*.03);break;case`lid`:this.thump(o,c,420,300,.09,.7),this.hiss(o,c,1100,1,.04,.4),this.thump(o,c+.1,440,340,.06,.3);break;case`hydraulic`:this.sweep(o,c,3800,1200,.22,.5,.8),this.thump(o,c,170,75,.18,.8);break;case`beacon`:this.heavyPlastic(o,c),this.tone(o,c+.06,880,.12,.18),this.tone(o,c+.18,660,.16,.18);break;case`lastLid`:this.thump(o,c,400,260,.1,1),this.hiss(o,c,1e3,1,.05,.5);for(let e=0;e<11;e++){let t=c+.12+.42*(1-(1-e/11)**1.9);this.thump(o,t,430+e*14,350+e*12,.035,.5-e*.035)}this.thump(o,c+.56,330,220,.08,.6);break;case`contactMoped`:this.thump(o,c,280,110,.12,.85),this.ring(o,c,420,.12,.45),this.hiss(o,c,1200,.8,.04,.4),this.tone(o,c+.02,1975,.35,.12);break;case`tinny`:this.ring(o,c,540,.13,.55),this.hiss(o,c,2300,.9,.03,.35),this.ring(o,c+.1,580,.06,.2);break;case`twang`:for(let[e,t]of[[0,.5],[.12,.25],[.2,.12]])this.tone(o,c+e,880,.3,t),this.tone(o,c+e,2217,.15,t*.4);this.thump(o,c,300,200,.05,.4);break;case`smallTyre`:for(let[e,t]of[[0,.7],[.11,.35],[.19,.18]])this.thump(o,c+e,290,440,.07,t);break;case`cardboard`:this.hiss(o,c,520,.7,.08,.9),this.thump(o,c,210,150,.09,.8),this.hiss(o,c+.09,700,.9,.05,.35);break;case`splat`:this.hiss(o,c,700,.5,.13,1),this.thump(o,c,250,90,.14,1),this.sweep(o,c+.02,1700,420,.24,.7,2.5);for(let[e,t]of[[.15,520],[.21,640],[.3,480]])this.thump(o,c+e,t,t*1.6,.035,.22);break;case`squeal`:{let e=a.createOscillator(),t=a.createGain(),n=a.createOscillator(),r=a.createGain(),i=a.createBiquadFilter();e.type=`triangle`,e.frequency.setValueAtTime(980,c),e.frequency.linearRampToValueAtTime(1180,c+.5),e.frequency.exponentialRampToValueAtTime(430,c+1.7),n.frequency.setValueAtTime(9,c),n.frequency.linearRampToValueAtTime(26,c+1.7),r.gain.value=55,n.connect(r).connect(e.frequency),i.type=`bandpass`,i.frequency.value=1e3,i.Q.value=1.2,t.gain.setValueAtTime(5e-4,c),t.gain.linearRampToValueAtTime(.32,c+.12),t.gain.setValueAtTime(.32,c+1.4),t.gain.linearRampToValueAtTime(5e-4,c+1.72),e.connect(i).connect(t).connect(o),e.start(c),e.stop(c+1.75),n.start(c),n.stop(c+1.75);break}case`flop`:this.thump(o,c,220,110,.12,.7),this.hiss(o,c,450,.6,.09,.5);break;case`wipe`:this.sweep(o,c,600,1500,.7,.9,2),this.sweep(o,c+.1,1250,2100,.55,3,18),this.thump(o,c+.72,260,190,.06,.4);break;case`slap`:this.hiss(o,c,900,.6,.07,1),this.thump(o,c,330,140,.11,1),this.sweep(o,c+.03,1300,500,.14,.4,2.5),this.thump(o,c+.16,420,620,.04,.2);break;case`launch`:this.sweep(o,c,500,2400,.22,.5,3);break;case`whistle`:{let e=a.createOscillator(),t=a.createGain();e.frequency.setValueAtTime(1500,c),e.frequency.exponentialRampToValueAtTime(700,c+.16),t.gain.setValueAtTime(5e-4,c),t.gain.linearRampToValueAtTime(.35,c+.05),t.gain.linearRampToValueAtTime(5e-4,c+.16),e.connect(t).connect(o),e.start(c),e.stop(c+.18);break}case`leaves`:for(let e=0;e<9;e++)this.hiss(o,c+e/9*.8+e%2*.03,2600+e%4*600,.9,.07,.5+e%3*.2);break;case`scrape`:for(let[e,t]of[[0,.22],[.42,.26]])this.sweep(o,c+e,1500,1900,t,1,9),this.sweep(o,c+e,640,720,t,.8,6);break;case`zip`:this.sweep(o,c,900,4200,.22,1,5);for(let e=0;e<9;e++)this.hiss(o,c+e*.023,1800+e*260,3,.014,.5);break;case`clicks`:for(let e of[0,.09])this.hiss(o,c+e,3100,2.5,.018,.9),this.thump(o,c+e,940,620,.025,.7),this.tone(o,c+e,2093,.03,.15);break;case`bang`:for(let[e,t]of[[0,1],[.24,.26]])this.thump(o,c+e,250,75,.2,t),this.hiss(o,c+e,520,.5,.13,t*.9),this.thump(o,c+e,420,180,.06,t*.5);break;case`ting`:this.tone(o,c,2489,.6,.4),this.tone(o,c,3951,.35,.18),this.tone(o,c,6272,.12,.08),this.hiss(o,c,3600,2,.015,.4);break;case`scurry`:for(let e=0;e<6;e++)this.hiss(o,c+e*.068,800+e%2*260,1.4,.03,.8),this.thump(o,c+e*.068,340+e%2*60,230,.03,.4);break;case`lost`:this.fall(o,c,392,220,.6);break;case`lostLast`:this.fall(o,c,294,156,.95);break;case`quack`:this.quack(o,c,1,.13);break;case`bigQuack`:this.quack(o,c,.85,.34);break;case`squawk`:this.quack(o,c,1.5,.09),this.quack(o,c+.1,1.75,.09),this.quack(o,c+.2,1.35,.16);break;case`peck`:this.thump(o,c,760,980,.04,.5),this.hiss(o,c,2600,2,.02,.2);break;case`swish`:this.sweep(o,c,500,1100,.13,.35,1.2);break;case`finish`:[392,523,659,784].forEach((e,t)=>{this.tone(o,c+t*.12,e,.5,.3),this.tone(o,c+t*.12,e*2,.3,.1)}),this.quack(o,c+.62,1,.3);break;case`step`:this.hiss(o,c,750,1,.03,.5)}}horn(e,t){let n=this.ctx,r=n.currentTime,i=n.createGain(),a=n.createBiquadFilter(),o=n.createStereoPanner(),s=e===`lorry`||e===`fireEngine`?.75:e===`bus`?.6:.4;a.type=`lowpass`,a.frequency.value=1500,o.pan.value=t,i.gain.setValueAtTime(0,r),i.gain.linearRampToValueAtTime(.11,r+.03),i.gain.setValueAtTime(.11,r+s-.08),i.gain.linearRampToValueAtTime(0,r+s);for(let t of g0[e]){let e=n.createOscillator();e.type=`sawtooth`,e.frequency.value=t,this.bend.connect(e.detune),e.connect(a),e.start(r),e.stop(r+s)}a.connect(i).connect(o).connect(this.master)}fall(e,t,n,r,i){for(let[a,o]of[[1,.6],[2,.16]]){let s=this.ctx.createOscillator(),c=this.ctx.createGain();s.type=`triangle`,s.frequency.setValueAtTime(n*a,t),s.frequency.setValueAtTime(n*a,t+i*.2),s.frequency.exponentialRampToValueAtTime(r*a,t+i*.85),c.gain.setValueAtTime(0,t),c.gain.linearRampToValueAtTime(o,t+.02),c.gain.setValueAtTime(o,t+i*.55),c.gain.linearRampToValueAtTime(0,t+i),s.connect(c).connect(e),s.start(t),s.stop(t+i+.02)}}ding(e,t,n){this.tone(e,t,1760,.55,n),this.tone(e,t,4752,.25,n*.35),this.tone(e,t,3520,.3,n*.2)}heavyPlastic(e,t){this.thump(e,t,210,85,.18,.9),this.sheet(e,t,140,.3,.4),this.hiss(e,t,800,.7,.07,.4)}quack(e,t,n,r){let i=this.ctx,a=i.createOscillator(),o=i.createGain();a.type=`sawtooth`,a.frequency.setValueAtTime(250*n,t),a.frequency.linearRampToValueAtTime(290*n,t+r*.25),a.frequency.linearRampToValueAtTime(185*n,t+r),o.gain.setValueAtTime(0,t),o.gain.linearRampToValueAtTime(1,t+.012),o.gain.setValueAtTime(1,t+r*.55),o.gain.linearRampToValueAtTime(0,t+r);for(let[e,t,r]of[[1050,6,2.6],[2250,7,1.3]]){let s=i.createBiquadFilter(),c=i.createGain();s.type=`bandpass`,s.frequency.value=e*(.9+n*.1),s.Q.value=t,c.gain.value=r,a.connect(s).connect(c).connect(o)}o.connect(e),a.start(t),a.stop(t+r+.02)}tone(e,t,n,r,i){let a=this.ctx.createOscillator(),o=this.ctx.createGain();a.frequency.value=n,this.bend.connect(a.detune),o.gain.setValueAtTime(i,t),o.gain.exponentialRampToValueAtTime(5e-4,t+r),a.connect(o).connect(e),a.start(t),a.stop(t+r+.02)}ring(e,t,n,r,i){[1,1.47,2.09,2.76,4.07].forEach((a,o)=>this.tone(e,t,n*a,r/(1+o*.35),i*.6/(1+o*.6)))}sheet(e,t,n,r,i){let a=this.ctx.createGain(),o=this.ctx.createOscillator(),s=this.ctx.createGain();a.gain.value=.65,s.gain.value=.35,o.frequency.setValueAtTime(17,t),o.frequency.linearRampToValueAtTime(9,t+r),o.connect(s).connect(a.gain),a.connect(e),o.start(t),o.stop(t+r+.05),this.ring(a,t,n,r,i)}thump(e,t,n,r,i,a){let o=this.ctx.createOscillator(),s=this.ctx.createGain();o.type=`triangle`,this.bend.connect(o.detune),o.frequency.setValueAtTime(n,t),o.frequency.exponentialRampToValueAtTime(r,t+i),s.gain.setValueAtTime(a,t),s.gain.exponentialRampToValueAtTime(5e-4,t+i),o.connect(s).connect(e),o.start(t),o.stop(t+i+.02)}hiss(e,t,n,r,i,a){let o=this.ctx.createBufferSource(),s=this.ctx.createBiquadFilter(),c=this.ctx.createGain();o.buffer=this.noise,s.type=`bandpass`,s.frequency.value=n,s.Q.value=r,this.bend.connect(s.detune),c.gain.setValueAtTime(a,t),c.gain.exponentialRampToValueAtTime(5e-4,t+i),o.connect(s).connect(c).connect(e),o.start(t,n%700/1e3),o.stop(t+i+.02)}sweep(e,t,n,r,i,a,o){let s=this.ctx.createBufferSource(),c=this.ctx.createBiquadFilter(),l=this.ctx.createGain();s.buffer=this.noise,c.type=`bandpass`,c.Q.value=o,this.bend.connect(c.detune),c.frequency.setValueAtTime(n,t),c.frequency.exponentialRampToValueAtTime(r,t+i),l.gain.setValueAtTime(5e-4,t),l.gain.linearRampToValueAtTime(a,t+i*.2),l.gain.exponentialRampToValueAtTime(5e-4,t+i),s.connect(c).connect(l).connect(e),s.start(t),s.stop(t+i+.02)}},U={name:`Ducks Crossing`,start:`Tap to cross`,sign:`Ducks crossing`,numberPlate:`HA7 CH`,vehicles:{hatchback:`cars`,rider:`delivery riders`,fourByFour:`4x4s`,van:`vans`,bus:`buses`,lorry:`bin lorries`,policeCar:`police cars`,ambulance:`ambulances`,fireEngine:`fire engines`},driving:{hatchback:`in a hatchback`,rider:`on a delivery moped`,fourByFour:`in a 4x4`,van:`in a van`,bus:`in a double-decker`,lorry:`in a bin lorry`,policeCar:`in a police car`,ambulance:`in an ambulance`,fireEngine:`in a fire engine`},formerly:{hatchback:`formerly of a hatchback`,rider:`formerly of a delivery moped`,fourByFour:`formerly of a 4x4`,van:`formerly of a van`,bus:`formerly of a double-decker`,lorry:`formerly of a bin lorry`,policeCar:`formerly of a police car`,ambulance:`formerly of an ambulance`,fireEngine:`formerly of a fire engine`},runOverBy:`by`,reportedBy:`Crossed safely. Reported by`,newDriver:`New driver`,driversMet:`Drivers met`,notMet:`Not met yet`,stillOut:e=>`${e} still out there`,meetAll:e=>`Meet all ${e}`,roads:{duckLane:{name:`Duck Lane`,traffic:`4x4s, vans, double-deckers`,fresh:`4x4s, vans, double-deckers`},highStreet:{name:`High Street`,traffic:`Delivery riders, bin lorries`,fresh:`delivery riders`},townHall:{name:`Town Hall`,traffic:`Police cars, fire engines`,fresh:`the emergency services`}},planned:[{name:`Coast Road`,traffic:`Caravans, ice cream vans`},{name:`The Roadworks`,traffic:`Cement mixers, diggers`},{name:`The Bypass`,traffic:`Car transporters`}],notices:{cleaner:`Window cleaning suspended`,postie:`Post delayed`,builders:`Tea break extended`,queue:`No service`},floored:{lane:`Tree felled`,shops:`No further collections`,civic:`Statue removed for cleaning`},dressedAs:{lane:`dressed as a tree`,shops:`dressed as a post box`,civic:`dressed as a statue`},hunter:`Duncan Cover`,fairGame:`Fair game`,sparesLeft:e=>e?`${e} spare ${e===1?`duck`:`ducks`} left`:U.lastDuck,lastDuck:`Last duck`,settings:`Settings`,on:`On`,off:`Off`,switches:{sound:`Sound`,vibration:`Vibration`,zoom:`Camera zoom`},difficulty:`Difficulty`,fromNextRoad:`From the next road`,hard:{sunday:`Easy`,weekday:`Normal`,rushHour:`Hard`},traffic:{sunday:`Sunday`,weekday:`Weekday`,rushHour:`Rush hour`},means:{sunday:`Slower traffic`,weekday:`Normal traffic`,rushHour:`Faster traffic, and more of it`},spareDucks:e=>`${e} spare ducks`,clearBest:`Clear best score`,sureClear:`Clear them all?`,forget:`Start from scratch`,sureForget:`Forget everything?`,lessons:{stay:`Stay in its way. It will stop.`,again:`Vehicle stopped. Do that again.`,dodge:`Lights flashing: too big. Move over.`,shot:`Not a tree. Move over.`},standInFront:`Stand in front`,tooBig:`Too big: move over`,howTo:`How to cross`,walksItself:`The duck walks by itself.`,understood:`Understood`,breadDoes:`One size bigger`,slowDoes:`Slows traffic`,swipeLeft:`Tap or swipe`,swipeRight:`Tap or swipe`,whenFull:`Tap here when yellow`,paused:`Stop`,pause:`Pause`,carryOn:`Go`,startAgain:`Start again`,leave:`Leave the road`,choose:`Choose a road`,close:`Close`,shut:`Not open yet`,home:`Home`,fresh:e=>`New: ${e}`,diversion:`Diversion to the next road`,allOpen:`All roads open`,grown:e=>`Weight limit raised: ${e}`,painted:`DUCKLINGS`,swarmReady:`Tap DUCKLINGS to release them`,bread:`Bread: one size bigger`,slow:`Traffic slowed`,busStop:[`BUS`,`STOP`],slowSign:`SLOW`,pizza:`PIZZA`,busBack:`How's my driving?`,wardrobe:`Wardrobe`,ducksTab:`Ducks`,costumes:{roman:`Roman soldier`,viking:`Viking`,victorian:`Victorian`,fire:`Firefighter`,lollipop:`Lollipop person`,warden:`Traffic warden`,christmas:`Christmas`,halloween:`Halloween`,summer:`Summer`},items:{romanHelmet:`Roman helmet`,romanArmour:`Roman armour`,romanShield:`Roman shield`,fireHelmet:`Fire helmet`,fireJacket:`Fire jacket`,fireHose:`Fire hose`,santaHat:`Santa hat`,santaCoat:`Red coat`,santaSack:`Sack`,lollipopCap:`Peaked cap`,lollipopCoat:`Hi-vis coat`,lollipop:`Lollipop`,wardenCap:`Warden's cap`,wardenTabard:`Tabard`,wardenBook:`Ticket book`,victorianHat:`Top hat`,victorianWaistcoat:`Waistcoat`,victorianMonocle:`Monocle`,vikingHelmet:`Viking helmet`,vikingCloak:`Fur cloak`,vikingBoat:`Longboat`,witchHat:`Witch hat`,witchCape:`Cape`,witchBroom:`Broom`,sunHat:`Sun hat`,rubberRing:`Rubber ring`,sunglasses:`Sunglasses`,mallard:`Mallard`,tufted:`Tufted duck`,runner:`Runner duck`,eider:`Eider`,mandarin:`Mandarin`},issued:e=>`${e} issued.`,seeWardrobe:`See wardrobe.`,everything:`Everything`,toEarn:({count:e,what:t,during:n})=>(t===`seed`?`Eat ${e} seeds off the road`:t===`bread`?`Eat ${e} loaves`:t===`pickup`?`Take ${e} loaves or signs`:t===`swarm`?`Release ducklings ${e} times`:t===`slow`?`Take ${e} SLOW signs`:`Stop ${e.toLocaleString(`en-GB`)} ${t===`any`?`vehicles`:U.vehicles[t]}`)+(n?U.during[n]:``),during:{halloween:` in October`,summer:` in summer`},noEffect:`The original`,allDoubled:`full set, doubled.`,oneOfEach:`all three count double.`,perks:e=>{let t=e=>`${Math.round(e*100)}%`;return[e.lives&&`${e.lives} extra ${e.lives===1?`life`:`lives`}`,e.meter&&`ducklings fill ${t(e.meter)} faster`,e.ducklings&&`${e.ducklings} more ${e.ducklings===1?`duckling`:`ducklings`}`,e.safe&&`${e.safe}s more safety`,e.lane&&`lane changes ${t(e.lane)} faster`,e.points&&`${t(e.points)} more points`,e.seed&&`seed worth ${t(e.seed)} more`,e.roadSeed&&`road seed worth ${t(e.roadSeed)} more`,e.bread&&`bread ${t(e.bread)} sooner`,e.pickup&&`pickups last ${e.pickup}s longer`,e.bigPoints&&`${t(e.bigPoints)} more for vans and up`,e.carPoints&&`${t(e.carPoints)} more for cars`,e.wreckSeed&&`seed from wrecks worth ${t(e.wreckSeed)} more`,e.carSeed&&`seed from cars worth ${t(e.carSeed)} more`,e.breadTime&&`bread lasts ${e.breadTime}s longer`,e.slowTime&&`SLOW lasts ${e.slowTime}s longer`,e.slowOften&&`SLOW ${t(e.slowOften)} sooner`,e.horn&&`horns sound ${e.horn}s earlier`,e.ticket&&`every ${e.ticket>1?`fifth`:`tenth`} vehicle scores double`].filter(Boolean).join(`, `)},won:`Road closed.`,lost:`Run over.`,score:`Score`,best:`Best`,newBest:`New best`,previousBest:`Previous best`,smashed:`Vehicles stopped`,again:`Cross again`},b0={about:`Driver names for the end screens. All invented. The last one is always met last.`,drivers:`Ted Gantry.Phillipa Ironworks.Colin Bypass.Maureen Trellis.Keith Bollard.Sandra Contraflow.Nigel Dishcloth.Priya Roundabout.Barry Skirting.Glenda Forklift.Winston Layby.Doreen Gravel.Clive Underlay.Fatima Turnstile.Gordon Spatula.Beryl Hardshoulder.Derek Lampshade.Yvonne Tarmac.Trevor Cutlery.Imogen Scaffold.Malcolm Drainpipe.Mei Carpark.Rodney Casserole.Patricia Girder.Desmond Teacosy.Lorraine Viaduct.Howard Grouting.Agnes Loudly.Stuart Cardigan.Olwen Pipework.Graham Biscuit.Nadia Crossbeam.Bernard Custard.Tina Multistorey.Alan Wetwipe.Rosalind Plinth.Kwame Floorboard.Hilary Dustpan.Geoffrey Kneecap.Brenda Catflap.Ian Guttering.Constance Wheelbarrow.Raj Lawnmower.Norma Skip.Leonard Marmalade.Joyce Hinge.Terry Driftwood.Siobhan Cupboard.Roland Gearstick.Deborah Pantry.Kevin Obelisk.Marjorie Flange.Victor Handrail.Edna Turbine.Omar Stepladder.Pauline Kettle.Dennis Doorstop.Zainab Weatherproof.Frank Topsoil.Sheila Bunker.Hugo Paperclip.Wendy Concrete.Morris Handbrake.Abigail Trowel.Reginald Soup.Carol Crankshaft.Dev Parsnip.Mavis Allotment.Gary Windsock.Prudence Tarpaulin.Lionel Shed.Bronwen Aggregate.Eric Thermostat.Chidi Doorbell.Vera Loudhailer.Simon Halfpipe.Gwendoline Magnet.Russell Hatstand.Anita Coathanger.Percy Cement.Judith Overpass.Hamish Radiator.Noreen Flatpack.Bartholomew Van.Susan Colander.Alfie Toolbox.Dolores Cone.Tobias Gravy.Linda Junction.Cedric Plywood.Helga Umbrella.Martin Sandwichboard.Olive Ratchet.Quentin Mudflap.Ruth Escalator.Stanley Bucket.Ursula Breadbin.Walter Feature.Yusuf Greenhouse.Hugh Mann`.split(`.`)},x0=b0.drivers.at(-1),S0=b0.drivers.filter(e=>e!==x0),C0=b0.drivers.length,w0={lives:0,meter:0,safe:0,lane:0,seed:0,roadSeed:0,points:0,ducklings:0,bread:0,pickup:0,bigPoints:0,carPoints:0,wreckSeed:0,carSeed:0,breadTime:0,slowTime:0,slowOften:0,horn:0,ticket:0},T0={lives:3,meter:.3,safe:1.5,lane:.5,seed:.3,roadSeed:.3,points:.3,ducklings:3,bread:.5,pickup:3,bigPoints:.3,carPoints:.3,wreckSeed:.3,carSeed:.3,breadTime:4,slowTime:3,slowOften:.5,horn:1,ticket:2},E0=.3,ev=[`halloween`,`summer`],tv=[`roman`,`viking`,`victorian`,`fire`,`lollipop`,`warden`,`christmas`,`halloween`,`summer`],nv={romanHelmet:{costume:`roman`,slot:`head`,effect:`lives`,amount:1,needs:{what:`hatchback`,count:25}},romanArmour:{costume:`roman`,slot:`body`,effect:`meter`,amount:.1,needs:{what:`van`,count:25}},romanShield:{costume:`roman`,slot:`extra`,effect:`safe`,amount:.75,needs:{what:`any`,count:100}},fireHelmet:{costume:`fire`,slot:`head`,effect:`lives`,amount:1,needs:{what:`fourByFour`,count:80}},fireJacket:{costume:`fire`,slot:`body`,effect:`meter`,amount:.1,needs:{what:`rider`,count:48}},fireHose:{costume:`fire`,slot:`extra`,effect:`ducklings`,amount:1,needs:{what:`swarm`,count:20}},santaHat:{costume:`christmas`,slot:`head`,effect:`roadSeed`,amount:.1,needs:{what:`seed`,count:120}},santaCoat:{costume:`christmas`,slot:`body`,effect:`bread`,amount:.25,needs:{what:`bread`,count:2}},santaSack:{costume:`christmas`,slot:`extra`,effect:`pickup`,amount:1,needs:{what:`pickup`,count:10}},lollipopCap:{costume:`lollipop`,slot:`head`,effect:`slowTime`,amount:1,needs:{what:`slow`,count:11}},lollipopCoat:{costume:`lollipop`,slot:`body`,effect:`lives`,amount:1,needs:{what:`fourByFour`,count:160}},lollipop:{costume:`lollipop`,slot:`extra`,effect:`slowOften`,amount:.25,needs:{what:`slow`,count:22}},wardenCap:{costume:`warden`,slot:`head`,effect:`carPoints`,amount:.1,needs:{what:`hatchback`,count:230}},wardenTabard:{costume:`warden`,slot:`body`,effect:`carSeed`,amount:.1,needs:{what:`van`,count:240}},wardenBook:{costume:`warden`,slot:`extra`,effect:`ticket`,amount:1,needs:{what:`any`,count:1450}},victorianHat:{costume:`victorian`,slot:`head`,effect:`points`,amount:.1,needs:{what:`bus`,count:160}},victorianWaistcoat:{costume:`victorian`,slot:`body`,effect:`wreckSeed`,amount:.1,needs:{what:`lorry`,count:80}},victorianMonocle:{costume:`victorian`,slot:`extra`,effect:`horn`,amount:.5,needs:{what:`any`,count:1750}},vikingHelmet:{costume:`viking`,slot:`head`,effect:`bigPoints`,amount:.1,needs:{what:`van`,count:295}},vikingCloak:{costume:`viking`,slot:`body`,effect:`breadTime`,amount:2,needs:{what:`bread`,count:32}},vikingBoat:{costume:`viking`,slot:`extra`,effect:`ducklings`,amount:1,needs:{what:`swarm`,count:110}},witchHat:{costume:`halloween`,slot:`head`,effect:`slowTime`,amount:1,needs:{what:`slow`,count:6,during:`halloween`}},witchCape:{costume:`halloween`,slot:`body`,effect:`safe`,amount:.75,needs:{what:`van`,count:95,during:`halloween`}},witchBroom:{costume:`halloween`,slot:`extra`,effect:`lane`,amount:.1,needs:{what:`swarm`,count:32,during:`halloween`}},sunHat:{costume:`summer`,slot:`head`,effect:`roadSeed`,amount:.1,needs:{what:`hatchback`,count:120,during:`summer`}},rubberRing:{costume:`summer`,slot:`body`,effect:`lives`,amount:1,needs:{what:`bus`,count:95,during:`summer`}},sunglasses:{costume:`summer`,slot:`extra`,effect:`points`,amount:.1,needs:{what:`any`,count:920,during:`summer`}}},rv=Object.keys(nv),iv=e=>rv.filter(t=>nv[t].costume===e),av={mallard:null,tufted:{effect:`seed`,amount:.1,needs:{what:`fourByFour`,count:32}},runner:{effect:`lane`,amount:.25,needs:{what:`rider`,count:24}},eider:{effect:`lives`,amount:1,needs:{what:`bus`,count:40}},mandarin:{effect:`points`,amount:.1,needs:{what:`lorry`,count:36}}},ov=Object.keys(av);function sv(e,t){let n=t.getMonth()+1;return e===`christmas`?n===12||n===1&&t.getDate()<=5:e===`halloween`?n===10:e!==`summer`||n>=6&&n<=8}var cv=e=>e.length===3&&new Set(e.map(e=>nv[e].costume)).size===1;function lv(e,t=`mallard`){let n={...w0},r=cv(e)?2:1,i=({effect:e,amount:t},r)=>{n[e]=Math.min(T0[e],n[e]+t*r)};for(let t of e)i(nv[t],r);let a=av[t];return a&&i(a,1),n}var uv={duckLane:{id:`duckLane`,length:102,scenery:`lane`,tutorial:!0,people:[],hunter:[[22,`shot`],[43,`shot`],[64,`shot`],[85,`shot`]],vehicles:[[`hatchback`],[`fourByFour`],[`van`],[`bus`]],from:[0,17,43,72],seed:[0,26,85,187],company:[[0,0],[10,.35],[43,.55]]},highStreet:{id:`highStreet`,length:130,scenery:`shops`,tutorial:!1,people:[`cleaner`,`postie`,`builders`,`queue`],hunter:[[18,`shot`],[39,`trap`],[60,`shot`],[81,`trap`],[102,`shot`],[121,`shot`]],vehicles:[[`rider`,`hatchback`],[`fourByFour`],[`van`],[`bus`],[`lorry`]],from:[0,13,34,65,96],seed:[0,27,88,189,319],company:[[0,0],[10,.35],[34,.55],[96,.7]]},townHall:{id:`townHall`,length:135,scenery:`civic`,tutorial:!1,people:[],hunter:[[17,`shot`],[38,`trap`],[59,`shot`],[80,`trap`],[101,`shot`],[122,`shot`]],vehicles:[[`hatchback`,`rider`],[`policeCar`,`policeCar`,`fourByFour`],[`ambulance`,`ambulance`,`van`],[`bus`],[`fireEngine`]],from:[0,12,32,62,92],seed:[0,26,87,190,326],company:[[0,0],[8,.45],[32,.6],[92,.75]]}},dv=[`duckLane`,`highStreet`,`townHall`],fv=e=>dv[dv.indexOf(e)+1]??null,W={lane:{width:2},duck:{scale:[.72,1,1.35,1.72,2.1],titleHeadTurn:58},speed:{waddle:1.4,vehicle:11},steer:.15,grow:{swell:.07},hits:{spare:3,safe:1.5},power:{perSmash:.08,swarm:{ducklings:7,speed:17,reach:60,hurry:3.5,until:2.2},bread:{seconds:8,laneChange:2,hold:14},slow:{seconds:3,traffic:.3},every:17},screen:{every:20,clear:1.2},pizza:{leaves:.4,splat:.85,slides:1.25,drops:3,wiped:6,clean:6.8,lastFalls:7.8,over:8.4},passengers:{kicks:.58,leaves:.65,lands:.85,apart:.08,squeaks:1.3,peels:2.2,peelApart:.25,drifts:1.5,bell:4.4,off:4.7,over:5.3,most:2},letters:{after:25,until:.6,lands:[.8,.92,1.04],peels:[2.6,2.75,2.9],falls:.5,card:3.4,drops:5,over:5.5},street:{points:50,wheel:1.1,busy:2.5,over:2,reach:{near:9,far:15,middle:11.5},watch:2,ease:.3,first:16,apart:16,seen:66,behind:14.6,passer:7,plank:1.4,queue:{near:9,far:22,clears:1.1,after:10},stares:{near:5,far:22},hides:9,past:2.5},hunter:{pops:17,sets:24,peeks:12.5,late:2,stray:2,leaves:3,shots:{sunday:1,weekday:2,rushHour:2},more:1,aims:1.1,again:.4,lock:{sunday:1.3,weekday:.85,rushHour:.7},second:.8,spare:1.6,gives:8,behind:8,string:1.5,reach:{near:8,far:17},floored:{points:100,seed:4},dodged:{points:25,seed:4},room:{beside:8,across:4},hush:1.5,after:.2,waits:4},signs:26,traffic:{gap:1.8},smash:{speed:1.75,freeze:.06,beatSpacing:.19,settle:.16,driver:.25,pause:.17,lastPart:.28,linger:.05,clear:.3,fall:.625,pushIn:.04},camera:{title:{fov:56,position:[1.1,2.6,3.9],target:[-.3,.75,-3.2]},play:{halfWidth:.3,follow:.55,small:{height:4.6,back:7.4,targetHeight:.6,targetAhead:3.6},large:{height:7.4,back:9.2,targetHeight:.6,targetAhead:3.6}}}},pv=8,mv=4.6;function hv(e){let t=0;return{shops:Array.from({length:pv},(n,r)=>{let i=r+e,a=3.1+i*5%8/7*1.1,o=3.5+i*3%8/7*1.4,s=t-a/2;return t-=a,{k:i,wide:a,tall:o,awning:r%2==0,mid:s,windows:[s-a*.23,s+a*.23],door:s-a/2+.52}}),length:-t+mv}}var gv={[-1]:hv(0),1:hv(3)},_v=(e,t,n)=>-12+(e<0?-t:t)+n*gv[e].length,vv=[`shopper`,`umbrella`,`jogger`,`pushchair`,`wheelchair`,`phone`],yv=2,bv=e=>(e.state===`aimed`||e.state===`going`)&&(e.version===`A`||e.kind!==`passer`&&e.kind!==`queue`),xv=W.street,Sv=class{cast;buses;taken;people=[];dice;ids=0;nextAt=xv.first;side;turn=[];last=null;ending={cleaner:`A`,builders:`A`};passing;constructor(e,t,n=0,r=[]){this.cast=t,this.buses=n,this.taken=r,this.dice=e*69621%0x7ffffffe+1,this.side=this.roll()<.5?-1:1,this.passing=Math.floor(this.roll()*vv.length)}roll(){return this.dice=this.dice*48271%0x7fffffff,this.dice/0x7fffffff}place(e,t,n){let{shops:r}=gv[t],i=[],a=e=>t<0?e.windows[0]:e.windows[1],o=Math.floor((n+12)/gv[t].length);for(let s of Array.from({length:12},(e,t)=>o-1+t))r.forEach((r,o)=>{if(r.awning||e===`cleaner`&&(r.tall<3.85||r.tall>4.55))return;let c=_v(t,e===`cleaner`?a(r):e===`builders`?r.mid:r.door,s)-(e===`builders`?xv.plank:0);c>=n&&(e===`passer`||this.room(t,c))&&i.push({at:c,shop:r,i:o})});let{at:s,shop:c,i:l}=i.sort((e,t)=>e.at-t.at)[0],u=r.length,d=r[(l+(t<0?1:u-1))%u],f=Math.abs(a(c)-c.mid),p=c.wide/2-f+d.wide/2-Math.abs((t<0?d.windows[1]:d.windows[0])-d.mid);return{at:s,tall:c.tall,next:{on:p,tall:d.tall}}}room(e,t){return!this.taken.some(n=>Math.abs(n.at-t)<(n.side===e?W.hunter.room.beside:W.hunter.room.across))}add(e,t,n){this.people.push({id:++this.ids,kind:e,side:t,version:`A`,who:0,look:0,asked:!1,...this.place(e,t,n),state:`waiting`,time:0,wheel:null})}pick(e){let t=e/W.speed.waddle>this.buses+xv.queue.after,n=e=>e!==`queue`||t;this.turn.some(n)||(()=>{let e=this.cast.filter(e=>!this.turn.includes(e)),t=[];for(;e.length;)t.push(...e.splice(Math.floor(this.roll()*e.length),1));t.length>1&&t[0]===this.last&&t.push(t.shift()),this.turn.push(...t)})();let r=Math.max(0,this.turn.findIndex(n));return this.last=this.turn.splice(r,1)[0]}put(e,t,n,r=1){this.people=this.people.filter(e=>e.at<t+8),this.add(e,r,t+14),Object.assign(this.people.at(-1),{version:n,asked:!0,who:n===`A`?0:this.passing}),this.passing=(this.passing+1)%vv.length,this.nextAt=this.people.at(-1).at+xv.apart}get busy(){return this.people.some(e=>bv(e)&&e.time<xv.over)}smashed(e,t){let n=!this.people.some(e=>bv(e)&&e.time<xv.busy),r=n&&this.people.find(n=>n.kind===`queue`&&n.state!==`missed`&&!bv(n)&&(e.bus||n.asked)&&this.near(n,t,xv.queue));r?(r.asked||(r.version=`A`),r.state=`aimed`,r.time=-xv.queue.clears):n&&this.aim(e.lane,e.bin,t);for(let e of this.people)e.kind===`passer`&&e.state===`waiting`&&(e.version===`B`||!e.asked)&&this.near(e,t,xv.stares)&&(e.version=`B`,e.state=`going`,e.time=0)}near(e,t,{near:n,far:r}){let i=e.at-t.walked;return i>=n&&i<=r}aim(e,t,n){let r=this.people.filter(t=>{let r=t.at-n.walked-W.speed.waddle*xv.wheel;return!(t.state===`waiting`?!(t.asked&&t.kind===`passer`&&t.version===`B`):t.kind===`passer`&&t.state===`going`&&t.version===`B`&&!t.asked&&t.time>.8)||t.kind===`queue`||t.kind===`passer`&&t.who>=yv||r>xv.reach.far||e!==t.side&&e!==0?!1:e===t.side?r>=xv.reach.near:r>=xv.reach.middle&&n.clear(t.side,r)}).sort((e,t)=>Number(e.kind===`passer`)-Number(t.kind===`passer`)||e.at-t.at)[0];r&&(r.kind===`passer`&&(r.version=`A`),r.state=`aimed`,r.time=-xv.wheel,r.wheel={lane:e,from:n.front+1.4,bin:t})}step(e,t){let n=null;for(;this.nextAt<t.walked+xv.seen;){this.add(this.pick(this.nextAt),this.side,this.nextAt);let{at:e}=this.people.at(-1);this.add(`passer`,this.side,e+xv.passer),this.people.at(-1).who=this.passing,this.passing=(this.passing+1)%vv.length,this.room(this.side,this.people.at(-1).at)||this.people.pop(),this.side=this.side===1?-1:1,this.nextAt=e+xv.apart}for(let r of this.people)r.state!==`waiting`&&(r.time+=e),r.kind===`queue`&&this.watch(r,t,e),r.state===`waiting`&&r.kind!==`passer`&&r.at-t.walked<xv.reach.near-1&&(r.state=`missed`,r.time=0),r.state!==`aimed`||r.time<0||(r.state=`going`,n=r,r.kind!==`cleaner`&&r.kind!==`builders`||r.asked||(r.version=this.ending[r.kind],this.ending[r.kind]=r.version===`A`?`B`:`A`),r.kind===`postie`&&r.version===`A`&&!t.post(this.roll())&&(r.version=`B`));return this.people=this.people.filter(e=>e.at-t.walked>-xv.behind),n}watch(e,{walked:t,buses:n},r){let i=e.at-t,a=n.some(e=>e>i-6&&e<i+14);e.look=Math.min(1,Math.max(0,e.look+(a?r:-r)/.35)),e.state===`waiting`&&i>xv.queue.near&&i<xv.queue.far&&n.some(e=>e<0&&e>-2)&&(e.version=`B`,e.state=`going`,e.time=0),e.state===`going`&&e.version===`B`&&e.time>2.4&&!e.asked&&(e.version=`A`,e.state=`waiting`)}};function Cv(e,t,n,r,i=1){let a=W.camera.title;e.clearViewOffset(),e.aspect=t/n,e.fov=a.fov,e.zoom=1,e.position.fromArray(a.position),e.lookAt(new z().fromArray(a.target)),e.updateProjectionMatrix(),e.updateMatrixWorld();let o=W.duck.scale[i-1],s=Math.max(...[-.4,.4].map(t=>(1-new z(t*o,0,.5*o).project(e).y)/2*n)),c=Math.max(0,s+12-r);c&&e.setViewOffset(t,n,0,c,t,n)}function wv(e,t,n,r){e.clearViewOffset(),e.aspect=t/n,e.zoom=1,e.fov=mn.radToDeg(2*Math.atan(Math.max(Math.tan(mn.degToRad(25)),.212/e.aspect))),e.position.set(0,2.1,9.4),e.lookAt(0,1.75,0),e.updateProjectionMatrix(),e.updateMatrixWorld();let i=(t,r)=>(1-new z(0,t,r).project(e).y)/2*n,a=Math.max(0,i(0,1.6)+12-r);return e.setViewOffset(t,n,0,a,t,n),i(1.62,-2.3)-a}function Tv(e,t,n,r=0,i=0){let{small:a,large:o,halfWidth:s}=W.camera.play,c=(n-1)/4,l=e=>mn.lerp(a[e],o[e],c);e.clearViewOffset(),e.aspect=t,e.fov=mn.radToDeg(2*Math.atan(s/Math.min(t,.75))),e.zoom=1+r,e.position.set(i,l(`height`),l(`back`)),e.lookAt(i,l(`targetHeight`),-l(`targetAhead`)),e.updateProjectionMatrix()}var Ev=class{side=0;held=0;follow(e,t,n){let{watch:r,ease:i}=W.street,a=e*W.camera.play.follow,o=t.find(e=>bv(e)&&e.time>-i&&e.time<r),s=o&&(this.held===0||o.side===this.side);return s&&(this.side=o.side),this.held=mn.clamp(this.held+(s?n:-n)/i,0,1),mn.lerp(a,a*this.side<0?0:a,mn.smoothstep(this.held,0,1))}reset(){this.held=0}};function ey(e,t,n){e.updateMatrixWorld();let r=new z(t,n,.5).unproject(e).sub(e.position);return e.position.clone().addScaledVector(r,-e.position.y/r.y)}var ty=[`hatchback`,`rider`,`fourByFour`,`van`,`bus`,`lorry`,`policeCar`,`ambulance`,`fireEngine`],ny={hatchback:{size:1,points:10,seed:2,front:1.5,length:3,depth:5},rider:{size:1,points:15,seed:2,front:.95,length:1.9,depth:4},fourByFour:{size:2,points:25,seed:4,front:1.75,length:3.6,depth:5.6},van:{size:3,points:50,seed:6,front:2.1,length:4.2,depth:7.4},bus:{size:4,points:100,seed:8,front:2.6,length:5.2,depth:8.3},policeCar:{size:2,points:30,seed:4,front:1.72,length:3.5,depth:5.6},ambulance:{size:3,points:60,seed:6,front:2.1,length:4.2,depth:7.4},fireEngine:{size:5,points:300,seed:10,front:2.6,length:5.2,depth:7.6},lorry:{size:5,points:250,seed:10,front:2.6,length:5.2,depth:7.6}};function ry(e,t=40,n=32){let r=new sl(e.map(e=>new z(e[0],e[1],e[2])),!1,`centripetal`),i=new sl(e.map((e,t)=>new z(e[3],e[4],t*.001)),!1,`catmullrom`,.5),a=[],o=[],s=new z(1,0,0);for(let e=0;e<=t;e++){let o=e/t,c=r.getPoint(o),l=i.getPoint(o),u=new z().crossVectors(s,r.getTangent(o)).normalize(),d=new z().crossVectors(r.getTangent(o),u).normalize();for(let e=0;e<n;e++){let t=e/n*Math.PI*2,r=c.clone().addScaledVector(d,Math.cos(t)*Math.max(l.x,.002)).addScaledVector(u,Math.sin(t)*Math.max(l.y,.002));a.push(r.x,r.y,r.z)}}for(let e=0;e<t;e++)for(let t=0;t<n;t++){let r=e*n+t,i=e*n+(t+1)%n;o.push(r,i,r+n,i,i+n,r+n)}let c=a.length/3,l=r.getPoint(0),u=r.getPoint(1);a.push(l.x,l.y,l.z,u.x,u.y,u.z);for(let e=0;e<n;e++){let r=(e+1)%n,i=t*n;o.push(c,r,e,c+1,i+e,i+r)}let d=0,f=e=>new z(a[e*3],a[e*3+1],a[e*3+2]);for(let e=0;e<o.length;e+=3)d+=f(o[e]).dot(f(o[e+1]).cross(f(o[e+2])));d<0&&o.reverse();let p=new xo;return p.setAttribute(`position`,new oo(a,3)),p.setIndex(o),p.computeVertexNormals(),p}function iy(e,t,n=48){let r=ry(e,100,n),i=Array.from(r.getIndex().array),a=t.map(()=>[]);for(let e=0;e<i.length;e+=3){let r=i.slice(e,e+3),o=Math.min(...r.map(e=>e>=101*n?(e-101*n)*100:Math.floor(e/n))),s=t.findIndex(e=>o<Math.round(e.until*100));a[s<0?t.length-1:s].push(...r)}r.setIndex(a.flat());let o=0;return a.forEach((e,t)=>{r.addGroup(o,e.length,t),o+=e.length}),new ws(r,t.map(e=>e.material))}function G(e,t,n,r=.05){let i=e/2-r,a=t/2-r,o=Math.min(r*1.5,i,a),s=new xl;return s.moveTo(-i+o,-a),s.lineTo(i-o,-a),s.quadraticCurveTo(i,-a,i,-a+o),s.lineTo(i,a-o),s.quadraticCurveTo(i,a,i-o,a),s.lineTo(-i+o,a),s.quadraticCurveTo(-i,a,-i,a-o),s.lineTo(-i,-a+o),s.quadraticCurveTo(-i,-a,-i+o,-a),ay(s,n,r)}function ay(e,t,n=.04){let r=Math.max(t-n*2,.001),i=new Tu(e,{depth:r,bevelEnabled:!0,bevelSize:n,bevelThickness:n,bevelSegments:4,curveSegments:14});return i.translate(0,0,-r/2),i}function K(e,t,n,r=32){return new ad(1,r,Math.round(r*.7)).scale(e,t,n)}function q(e,t,n){let r=new xc(n,e.distanceTo(t),4,12);return r.applyQuaternion(new hn().setFromUnitVectors(new z(0,1,0),t.clone().sub(e).normalize())),r.translate((e.x+t.x)/2,(e.y+t.y)/2,(e.z+t.z)/2),r}function oy(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new xo;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=sy(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=sy(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function sy(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?h:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new ro(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);var J={plain:0,matt:1,enamel:2,chrome:3,glass:4,brick:5,slate:6,leaves:7,stone:8,canvas:9,grass:10,timber:11,paving:12,render:13},cy=(()=>{let e=779;return()=>(e=e*48271%0x7fffffff)/0x7fffffff})(),ly=new Es(Uint8Array.from({length:262144},()=>Math.floor(cy()*256)),256,256);ly.magFilter=o,ly.minFilter=1008,ly.wrapS=ly.wrapT=ur,ly.generateMipmaps=!0,ly.needsUpdate=!0;var uy={value:ly},dy=`
uniform sampler2D grain;
float n1(vec2 p){ return texture2D(grain, p / 256.).x - .5; }
float fb(vec2 p){ return n1(p) + .53 * n1(2.18 * p + 13.) + .26 * n1(p * 4.64) + .14 * n1(9.4 * p + 7.); }
`;function fy(e,t){let n=e.geometry.getAttribute(`position`).count;return e.geometry.setAttribute(`finish`,new ro(new Float32Array(n).fill(t),1)),e}function py(e){e.onBeforeCompile=e=>{e.uniforms.grain=uy,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float finish; varying float vFinish; varying vec3 vAt, vWorld, vFace, vLocal;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vFinish = finish; vAt = position; vLocal = normal;`).replace(`#include <project_vertex>`,`#include <project_vertex>
        vec4 wp = vec4(transformed, 1.); vec3 wn = objectNormal;
        #ifdef USE_INSTANCING
          wp = instanceMatrix * wp; wn = mat3(instanceMatrix) * wn;
        #endif
        vWorld = (modelMatrix * wp).xyz; vFace = mat3(modelMatrix) * wn;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
        varying float vFinish; varying vec3 vAt, vWorld, vFace, vLocal; ${dy}`).replace(`#include <color_fragment>`,`#include <color_fragment>
        int made = int(vFinish + .5); float gloss = 0., shade = 1.; vec3 extra = vec3(0.);
        vec3 face = normalize(vFace), eye = normalize(cameraPosition - vWorld), ray = reflect(-eye, face);
        {
          vec3 c = diffuseColor.rgb; vec3 a = abs(vLocal);
          vec2 uv = a.y > .75 ? vAt.xz : vec2(vAt.x + vAt.z * .937, vAt.y);
          float grit = n1(uv * 97.), soft = fb(uv * 2.3);
          if (made == 0) { c *= 1. + .05 * grit; gloss = .02; }
          else if (made == 1) { c *= 1. + .1 * fb(vec2(vAt.z * 9. + vAt.x * 3., vAt.y * 34. + vAt.x * 20.)) + .06 * grit; }
          else if (made == 2) { c *= .97 + .03 * grit; gloss = .27; }
          else if (made == 3) { gloss = .5; }
          else if (made == 4) { float up = smoothstep(-.1, .5, ray.y); c *= .55 + .45 * up; c += vec3(.10, .13, .16) * smoothstep(.72, .9, sin((vAt.x + vAt.z + vAt.y * .6) * 5.5)); gloss = .2; }
          else if (made == 5 || made == 6 || made == 8 || made == 12) {
            bool tile = made == 6, stone = made == 8, pave = made == 12;
            vec2 g = (tile ? vec2(vAt.z, length(vAt.xy)) : pave ? vAt.zx : uv) * (tile ? vec2(3.6, 6.) : stone ? vec2(1.25, 2.6) : pave ? vec2(1.35, 1.75) : vec2(3.6, 9.4));
            g.x += .5 * mod(floor(g.y), 2.);
            vec2 cell = fract(g), fw = max(fwidth(g), vec2(.001));
            float each = n1(floor(g) + .5);
            vec2 e = vec2(.028, .055);
            vec2 m2 = smoothstep(e - fw * .55, e + fw * .55, min(cell, 1. - cell));
            float joint = (1. - m2.x * m2.y) * (1. - smoothstep(.35, 1., fw.y));
            c *= 1. + each * (stone ? .16 : pave ? .14 : .34) + .16 * grit + soft * (stone ? .16 : .2);
            c = mix(c, tile ? c * .42 : pave ? c * .62 : stone ? c * .74 : vec3(.52, .46, .39), joint * (stone ? .7 : .62));
            shade = made == 12 ? 1. : .74 + .26 * smoothstep(0., .8, vWorld.y); gloss = tile ? .06 : .01;
          }
          else if (made == 7 || made == 10) {
            vec2 leaf = vec2(vWorld.x - vAt.z * .6, vAt.y + vAt.z * .71);
            float bunch = fb(leaf * 5.2), fine = fb(leaf * 21.);
            float near = 1. - smoothstep(.02, .09, fwidth(leaf.y));
            c *= max(.34, .97 + .62 * bunch + near * (.75 * fine + .25 * grit));
            c += vec3(.07, .06, .015) * smoothstep(.3, .7, fine + .4 * bunch);
            if (made == 10) { c = diffuseColor.rgb * (1. + .20 * fb(vAt.xz * vec2(1.7, 1.1)) + near * (.16 * fb(vAt.xz * vec2(30., 12.)) + .1 * grit)); }
            shade = made == 10 ? 1. : .62 + .38 * smoothstep(0., 1.2, vWorld.y);
          }
          else if (made == 9) { c *= 1. + .06 * sin(vAt.z * 90.) * (1. - smoothstep(.2, .8, fwidth(vAt.z * 30.))) + .1 * soft; }
          else if (made == 11) { c *= .97 + .26 * fb(uv * vec2(3., 44.)); gloss = .02; }
          else if (made == 13) { c *= 1. + .1 * soft + .08 * grit - .16 * smoothstep(.1, .5, fb(vec2(uv.x * 9., uv.y * .7))) ; shade = .8 + .2 * smoothstep(0., .8, vWorld.y); }
          diffuseColor.rgb = c;
          float edge = 1. - max(dot(eye, face), 0.);
          vec3 sky = mix(vec3(.10, .115, .10), vec3(.80, .88, .95), smoothstep(-.08, .26, ray.y));
          float spark = max(0., dot(ray, normalize(vec3(-.45, .84, .48))));
          if (made == 3) { diffuseColor.rgb *= .35; }
          extra = gloss * (sky * (.22 + edge * edge * edge * .9) + pow(spark, 28.) * .75 + pow(spark, 130.) * 1.3);
        }`).replace(`#include <opaque_fragment>`,`outgoingLight = outgoingLight * shade + extra;
#include <opaque_fragment>`)};let t=e.clone.bind(e);return e.clone=()=>py(t()),e}var my=new Uint8Array(64);for(let e=0;e<64;e++){let t=mn.smoothstep(e/63,.12,.98);my[e]=Math.round(255*(.3+.7*t))}var hy=new Es(my,64,1,D);hy.minFilter=hy.magFilter=o,hy.needsUpdate=!0;var gy=new Map;function _y(e){let t=gy.get(e);return t||gy.set(e,t=py(new _d({color:e,gradientMap:hy}))),t}var vy;function yy(){return vy??=py(new _d({vertexColors:!0,gradientMap:hy}))}function by(e){let t=e.children.filter(e=>e.isMesh&&[e.material].flat().every(e=>e.isMeshToonMaterial));if(!t.length)return e;let n=t.map(e=>{e.updateMatrix();let t=(e.geometry.index?e.geometry.toNonIndexed():e.geometry.clone()).applyMatrix4(e.matrix);t.deleteAttribute(`uv`),t.hasAttribute(`finish`)||t.setAttribute(`finish`,new ro(new Float32Array(t.getAttribute(`position`).count),1));let n=[e.material].flat();if(n[0].vertexColors)return t;let r=t.getAttribute(`position`).count,i=new Float32Array(r*3),a=n.length>1?e.geometry.groups:[{start:0,count:r,materialIndex:0}];for(let e of a)for(let t=e.start;t<e.start+e.count;t++)n[e.materialIndex].color.toArray(i,t*3);return t.clearGroups(),t.setAttribute(`color`,new ro(i,3))});return e.remove(...t),e.add(new ws(oy(n),yy())),e}function Y(e,t,n=``){let r=new ws(e,_y(t));return r.name=n,r}function xy(e,t){let n=e.getAttribute(`position`).count,r=new Float32Array(n*3),i=new bi(t);for(let e=0;e<n;e++)i.toArray(r,e*3);return e.setAttribute(`color`,new ro(r,3))}var Sy,Cy=class extends pi{opacity;constructor(e=.42){super(),this.opacity=e}copy(e,t){return super.copy(e,t),this.opacity=e.opacity,this}};function wy(e,t,n=.42){let r=new Cy(n);return r.scale.set(e,1,t),r.position.y=.012,r}var Ty=class{room=0;at;shade;mesh=new ws(new xo,new os({map:function(){if(Sy)return Sy;let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`),n=t.createRadialGradient(64,64,18,64,64,64);return n.addColorStop(0,`rgba(8,10,14,1)`),n.addColorStop(.55,`rgba(8,10,14,0.8)`),n.addColorStop(1,`rgba(8,10,14,0)`),t.fillStyle=n,t.fillRect(0,0,128,128),Sy=new gc(e)}(),vertexColors:!0,transparent:!0,depthWrite:!1}));constructor(){this.mesh.frustumCulled=!1,this.mesh.renderOrder=1,this.make(64)}make(e){this.room=e;let t=new xo,n=new Float32Array(e*8),r=new Float32Array(e*12),i=[];for(let t=0;t<e;t++){n.set([0,1,1,1,0,0,1,0],t*8),i.push(...[0,2,1,2,3,1].map(e=>e+t*4));for(let e=0;e<4;e++)r[t*12+e*3+1]=1}this.at=new ro(new Float32Array(e*12),3),this.shade=new ro(new Float32Array(e*16).fill(1),4),this.at.setUsage(yt),this.shade.setUsage(yt),t.setAttribute(`position`,this.at),t.setAttribute(`color`,this.shade),t.setAttribute(`uv`,new ro(n,2)),t.setAttribute(`normal`,new ro(r,3)),t.setIndex(i),this.mesh.geometry.dispose(),this.mesh.geometry=t}gather(e){e.updateMatrixWorld();let t=[];e.traverseVisible(e=>{e instanceof Cy&&e.opacity>.01&&t.push(e)}),t.length>this.room&&this.make(t.length*2),t.forEach((e,t)=>{let n=e.matrixWorld.elements;for(let r=0;r<4;r++){let i=r&1?.5:-.5,a=r&2?.5:-.5,o=t*4+r;this.at.setXYZ(o,n[0]*i+n[8]*a+n[12],n[1]*i+n[9]*a+n[13],n[2]*i+n[10]*a+n[14]),this.shade.setW(o,Math.min(1,e.opacity*1.5))}}),this.at.needsUpdate=this.shade.needsUpdate=!0,this.mesh.geometry.setDrawRange(0,t.length*6),this.mesh.visible=t.length>0}},Ey=new Map;function e2(e,t=0xffffff){let n=Ey.get(t);if(!n){let e=document.createElement(`canvas`);e.width=e.height=64;let r=e.getContext(`2d`),i=r.createRadialGradient(32,32,2,32,32,32);i.addColorStop(0,`rgba(255,255,255,1)`),i.addColorStop(.3,`rgba(255,252,235,0.85)`),i.addColorStop(1,`rgba(255,250,225,0)`),r.fillStyle=i,r.fillRect(0,0,64,64),Ey.set(t,n=new os({color:t,map:new gc(e),transparent:!0,depthWrite:!1,fog:!1}))}let r=new ws(new nd(e,e),n);return r.renderOrder=5,r}var X={cream:0xf3f0e6,red:0xb23a3a,sack:0xcdb587,charcoal:3817542,hiVis:0xd8dc4a,silver:0xd5d9d8,yellow:0xe8bf3c,hose:0xd9cfae,steel:0xaab2b5,dark:8226441,brass:0xc79a45,blue:3498143,navy:2832981,plum:6110039,night:3354698,orange:0xd9822f,straw:0xd9bf7c,leather:7031346};function t2(e){return iy([[0,.4,.2,.41,.25],[0,.4,.1,.432,.264],[0,.4,-.18,.422,.275],[0,.43,-.42,.345,.25],[0,.43,-.55,.265,.195],[0,.425,-.62,.175,.13],[0,.42,-.65,.05,.04]],e.map(([e,t])=>({until:e,material:_y(t)})))}var n2=()=>Y(ry([[0,.4,.03,.4,.25],[0,.4,.025,.44,.278],[0,.4,-.045,.44,.28],[0,.4,-.05,.4,.25]],12,48),X.leather),r2=(e,t)=>Array.from({length:e},(n,r)=>t(r/e*Math.PI*2,r)),i2=(e,t,n)=>new ad(1,36,14,0,Math.PI*2,0,Math.PI*.5).scale(e,t,n);function a2(e,t,n){let r=new B;return r.add(Y(ry([[0,.1,.012,.16,.19],[0,.15,.012,.205,.235],[0,.185,.012,.195,.225],[0,.2,.012,.1,.12]],20,36),e)),r.add(Y(new V(1,1,.06,40).scale(.163,1,.198).translate(0,.085,.012),t)),r.add(Y(K(.135,.016,.1,28).rotateX(.2).translate(0,.066,-.2),X.charcoal),Y(K(.026,.026,.014,16).translate(0,.095,-.186),n)),r}var o2={romanHelmet:function(){let e=new B,t=new ad(1,36,14,0,Math.PI*2,0,Math.PI*.5).scale(.165,.142,.2);e.add(Y(t.translate(0,.055,.012),X.steel));let n=new od(1,.075,8,40).rotateX(Math.PI/2).scale(.166,.2,.2);e.add(Y(n.translate(0,.06,.012),X.brass)),e.add(Y(K(.15,.022,.085,24).rotateX(.35).translate(0,.02,.185),X.steel));for(let t of[-1,1])e.add(Y(G(.022,.16,.085,.01).rotateX(-.18).rotateZ(t*-.08).translate(t*.146,-.035,.035),X.steel));let r=new xl;return r.moveTo(-.17,.05),r.quadraticCurveTo(-.2,.2,-.02,.215),r.quadraticCurveTo(.2,.21,.235,0),r.lineTo(.185,0),r.quadraticCurveTo(.14,.13,0,.135),r.quadraticCurveTo(-.11,.13,-.13,.05),e.add(Y(ay(r,.062,.014).rotateY(-Math.PI/2).translate(0,.075,.012),X.blue)),e.add(Y(G(.036,.045,.2,.012).translate(0,.198,.012),X.brass)),e},romanArmour:function(){let e=new B;e.add(t2([.17,.2,.37,.4,.57,.6,.77,.8,1].map((e,t)=>[e,t%2?X.dark:X.steel])));for(let t of[-1,1])for(let n of[-.3,-.12])e.add(Y(K(.022,.014,.022,12).translate(t*.13,n<-.2?.688:.672,n),X.brass));return e},romanShield:function(){let e=new B,t=(e,t,n,r)=>{let i=new xl;return i.absarc(0,0,t,Math.PI/2-n,Math.PI/2+n,!1),i.absarc(0,0,e,Math.PI/2+n,Math.PI/2-n,!0),ay(i,r,.008)},n=new B;n.add(Y(t(.448,.47400000000000003,.685,.74),X.brass),Y(t(.46,.49,.64,.68),X.blue)),n.add(Y(K(.085,.05,.085,24).translate(0,.495,0),X.brass));let r=(e,t)=>new z(Math.sin(e)*.49,Math.cos(e)*.49,t);for(let e of[-1,1])for(let t of[-1,1])n.add(Y(q(r(e*.25,t*.12),r(e*.47,t*.24),.017),X.brass));n.position.set(0,.262,.13),n.rotation.x=.07;for(let e of n.children)e.geometry.applyMatrix4(new dr().compose(n.position,n.quaternion,n.scale));return e.add(...n.children),e.add(n2()),e},fireHelmet:function(){let e=new B;e.add(Y(new ad(1,36,14,0,Math.PI*2,0,Math.PI*.5).scale(.176,.165,.212).translate(0,.05,.012),X.yellow)),e.add(Y(new od(1,.08,8,40).rotateX(Math.PI/2).scale(.18,.18,.216).translate(0,.056,.012),X.charcoal));let t=new xl;return t.absarc(0,0,.2,.35,Math.PI-.35,!1),t.absarc(0,0,.14,Math.PI-.35,.35,!0),e.add(Y(ay(t,.05,.012).rotateY(-Math.PI/2).scale(1,.92,1.05).translate(0,.045,.012),X.yellow)),e.add(Y(new ad(1,28,8,Math.PI*1.12,Math.PI*.76,Math.PI*.26,Math.PI*.16).scale(.196,.196,.235).translate(0,.05,.01),X.charcoal)),e.add(Y(G(.2,.15,.03,.012).rotateX(-.25).translate(0,-.02,.2),X.charcoal)),e.add(Y(G(.09,.055,.02,.008).rotateX(-.35).translate(0,.115,.206),X.silver)),e},fireJacket:function(){return new B().add(t2([[.1,X.hiVis],[.15,X.silver],[.21,X.hiVis],[.46,X.charcoal],[.52,X.hiVis],[.57,X.silver],[.63,X.hiVis],[1,X.charcoal]]))},fireHose:function(){let e=new B,t=new B;for(let[e,n]of[[.235,0],[.165,.004],[.21,.066],[.14,.066]])t.add(Y(new od(e,.036,10,40).rotateX(Math.PI/2).translate(0,n,0),X.hose));t.add(Y(new V(.075,.075,.11,24).translate(0,.035,0),X.charcoal)),t.add(Y(q(new z(.12,.09,.19),new z(.3,.1,.24),.034),X.hose),Y(q(new z(.31,.1,.243),new z(.43,.11,.276),.03),X.brass),Y(K(.045,.045,.045,16).translate(.44,.112,.28),X.brass));let n=new dr().makeRotationX(.07).setPosition(0,.7,.12);for(let e of t.children)e.geometry.applyMatrix4(n);return e.add(...t.children,n2()),e},santaHat:function(){let e=new B;return e.add(Y(ry([[0,.045,0,.158,.19],[0,.13,.02,.142,.165],[0,.215,.075,.095,.1],[0,.235,.17,.062,.062],[0,.17,.25,.036,.036],[0,.1,.285,.02,.02]],36,30),X.red)),e.add(Y(new od(1,.19,12,44).rotateX(Math.PI/2).scale(.158,.2,.192).translate(0,.065,.012),X.cream)),e.add(Y(K(.05,.05,.05,20).translate(0,.075,.292),X.cream)),e},santaCoat:function(){let e=new B;return e.add(t2([[.13,X.cream],[.3,X.red],[.4,X.charcoal],[1,X.red]])),e},santaSack:function(){let e=new B;return e.add(Y(ry([[0,.72,.5,.05,.03],[0,.755,.42,.22,.1],[0,.78,.2,.265,.145],[0,.765,0,.2,.115],[0,.755,-.11,.07,.055],[0,.775,-.19,.11,.075],[0,.78,-.2,.09,.055]],44,32),X.sack)),e.add(Y(new od(.066,.02,10,24).scale(1.1,.95,1).translate(0,.756,-.11),X.cream),n2()),e.add(Y(G(.12,.02,.12,.008).rotateX(.05).rotateZ(-.3).translate(.1,.905,.24),11111e3)),e.add(Y(G(.11,.11,.1,.012).rotateZ(.3).translate(-.05,.845,-.2),4161414),Y(G(.026,.116,.106,.006).rotateZ(.3).translate(-.05,.845,-.2),X.cream)),e},vikingHelmet:function(){let e=new B;e.add(Y(i2(.168,.155,.202).translate(0,.055,.012),X.steel)),e.add(Y(new od(1,.1,8,40).rotateX(Math.PI/2).scale(.168,.2,.2).translate(0,.062,.012),X.brass)),e.add(Y(G(.034,.03,.37,.01).translate(0,.2,.012).scale(1,1,.72),X.brass));for(let t of[-1,1])e.add(Y(ry([[0,0,0,.05,.05],[0,.01,.07,.044,.044],[0,.075,.135,.03,.03],[0,.19,.15,.004,.004]],22,16).rotateY(t*Math.PI/2).translate(t*.14,.125,.01),X.cream)),e.add(Y(new od(.047,.014,8,20).rotateY(Math.PI/2).translate(t*.166,.127,.01),X.brass));return e},vikingCloak:function(){let e=new B().add(t2([[.08,9139029],[.55,6244662],[.6,X.brass],[1,6244662]]));for(let[t,n,r,i,a]of[[-.3,.37,.245,.43,.072],[-.4,.325,.225,.435,.066]])e.add(...r2(17,(e,o)=>Y(K(a,a*.85,a*1.1,10).translate(Math.cos(e)*n,i+Math.sin(e)*r,t+o%2*.02),o%2?0xa58d6c:9665113)));return e},vikingBoat:function(){let e=new B;[[.2,.36,.6,7031346],[.27,.41,.67,8214585],[.34,.435,.72,7031346],[.4,.44,.745,X.brass]].forEach(([t,n,r,i],a)=>{let o=new od(1,.1,8,48).rotateX(Math.PI/2).scale(n,a===3?.24:.46,r),s=o.getAttribute(`position`);for(let e=0;e<s.count;e++)s.setY(e,s.getY(e)+t+.15*Math.min(1,Math.abs(s.getZ(e)/r))**4);o.computeVertexNormals(),e.add(Y(o,i))}),e.add(Y(ry([[0,.3,-.68,.04,.05],[0,.45,-.77,.038,.05],[0,.57,-.8,.034,.045],[0,.64,-.785,.03,.03]],24,14),7031346)),e.add(Y(K(.045,.045,.07,16).translate(0,.645,-.805),7031346),...[-1,1].map(e=>Y(K(.012,.016,.016,8).translate(e*.04,.66,-.82),X.cream))),e.add(Y(ry([[0,.3,.7,.04,.05],[0,.5,.86,.036,.045],[0,.72,.93,.03,.036],[0,.84,.86,.024,.026],[0,.8,.79,.02,.02]],28,14),7031346));for(let t of[-1,1])[-.34,-.06,.22].forEach((n,r)=>{let i=t*(.468-Math.abs(n)*.1),a=t*n*-.3;e.add(Y(new V(.115,.115,.026,26).rotateZ(Math.PI/2).rotateY(a).translate(i,.37,n),r===1?X.yellow:X.blue)),e.add(Y(K(.026,.036,.036,14).translate(i+t*.007,.37,n),X.steel))});return e},victorianHat:function(){let e=new B;return e.add(Y(new V(.158,.138,.245,40).translate(0,.2,.012),X.charcoal),Y(new V(.144,.142,.055,40).translate(0,.112,.012),X.plum)),e.add(Y(new V(1,1,.022,44).scale(.225,1,.255).translate(0,.078,.012),X.charcoal)),e},victorianWaistcoat:function(){let e=new B().add(t2([[.05,X.brass],[.88,X.plum],[.9,X.brass],[1,X.cream]]));for(let[t,n]of[[.35,-.625],[.29,-.575],[.235,-.51]])e.add(Y(K(.024,.024,.02,12).translate(0,t,n),X.brass));let t=e=>new z(-.27+e*.54,.41-Math.sin(e*Math.PI)*.12,-.53-Math.sin(e*Math.PI)*.08);for(let n=0;n<12;n++)e.add(Y(K(.017,.017,.017,8).translate(...t(n/11).toArray()),X.brass));return e},victorianMonocle:function(){let e=new B;e.add(Y(new od(.052,.011,10,30).rotateY(Math.PI/2-.12).translate(.151,.024,-.068),X.brass));for(let t=0;t<8;t++)e.add(Y(K(.008,.008,.008,6).translate(.15-t*.002,-.032-Math.sin(t/7*Math.PI)*.045-t*.008,-.05+t*.021),X.brass));return e},lollipopCap:()=>a2(X.charcoal,X.hiVis,X.silver),lollipopCoat:()=>new B().add(t2([[.1,X.hiVis],[.17,X.silver],[.4,X.hiVis],[.47,X.silver],[.7,X.hiVis],[.76,X.silver],[1,X.hiVis]])),lollipop:function(){let e=new B,t=new B;t.add(Y(new V(.215,.215,.03,44),X.charcoal),Y(new V(.185,.185,.04,44),X.yellow),Y(G(.27,.05,.075,.012),X.charcoal));let n=new dr().makeRotationX(.75).setPosition(0,.86,.36);for(let e of t.children)e.geometry.applyMatrix4(n);return e.add(...t.children,Y(q(new z(0,.715,-.3),new z(0,.8,.3),.024),X.cream),n2()),e},wardenCap:()=>a2(X.navy,X.cream,X.yellow),wardenTabard:()=>new B().add(t2([[.07,X.silver],[.3,X.navy],[.36,X.yellow],[.42,X.navy],[.48,X.yellow],[1,X.navy]])),wardenBook:function(){let e=new B,t=new B;t.add(Y(G(.34,.05,.42,.014),X.navy),Y(G(.3,.05,.38,.008).translate(0,.03,0),X.cream),Y(G(.26,.012,.075,.004).translate(0,.06,-.12),X.yellow));for(let e of[-.02,.05,.12])t.add(Y(G(e>.1?.15:.24,.012,.022,.004).translate(e>.1?-.045:0,.058,e),X.dark));t.add(Y(q(new z(.205,.05,-.14),new z(.205,.05,.12),.016),X.yellow));let n=new dr().makeRotationX(.12).setPosition(0,.715,.12);for(let e of t.children)e.geometry.applyMatrix4(n);return e.add(...t.children,n2())},witchHat:function(){let e=new B;return e.add(Y(ry([[0,.07,.012,.165,.195],[0,.16,.02,.12,.135],[0,.255,.05,.072,.075],[0,.31,.12,.04,.04],[0,.285,.2,.006,.006]],36,30),X.night)),e.add(Y(new V(1,1,.02,44).scale(.275,1,.31).translate(0,.07,.012),X.night),Y(new V(.88,1,.045,40).scale(.166,1,.198).translate(0,.102,.012),X.orange)),e.add(Y(G(.06,.055,.02,.006).translate(0,.105,-.183),X.brass)),e},witchCape:function(){let e=new B;return e.add(((e,t,n,r)=>{let i=new ad(1,52,18,0,Math.PI*2,0,Math.PI*.47),a=i.getAttribute(`position`);for(let e=0;e<a.count;e++)a.setY(e,Math.max(0,a.getY(e))**.62);return i.scale(e,t,n).translate(0,.42,.12).computeVertexNormals(),Y(i,r)})(.49,.292,.6,X.night),Y(new od(1,.03,8,52).rotateX(Math.PI/2).scale(.476,.5,.59).translate(0,.44,.12),X.orange)),e.add(t2([[.6,X.night],[.66,X.orange],[1,X.night]])),e},witchBroom:function(){let e=new B,t=(e,t,n)=>new z(e,t,n);e.add(Y(q(t(-.16,.74,-.36),t(.07,.75,.44),.024),X.leather));let n=ry([[0,0,0,.035,.035],[0,0,.09,.075,.06],[0,0,.26,.125,.07],[0,0,.42,.14,.05]],24,18).rotateY(.28).translate(.065,.755,.42);e.add(Y(n,X.straw));for(let n of[-.07,0,.07])e.add(Y(q(t(.09+n*.6,.818,.56),t(.17+n*1.5,.808,.82),.009),0xa98a4a));return e.add(Y(new od(.062,.018,8,20).rotateY(.28).translate(.085,.755,.49),X.orange),n2()),e},sunHat:function(){let e=new B;return e.add(Y(i2(.17,.165,.2).translate(0,.075,.012),X.straw),Y(new V(.97,1,.05,40).scale(.174,1,.205).translate(0,.105,.012),X.blue)),e.add(Y(ry([[0,.058,.012,.3,.33],[0,.072,.012,.29,.32],[0,.09,.012,.16,.19]],12,44),X.straw)),e},rubberRing:function(){let e=new B,t=Math.PI/4;for(let n=0;n<8;n++)e.add(Y(new od(1,.19,14,10,t).rotateZ(n*t).rotateX(Math.PI/2).scale(.413,.42,.64).translate(0,.36,.02),n%2?X.cream:4890549));return e},sunglasses:function(){let e=new B,t=(e,t,n)=>new z(e,t,n);for(let n of[-1,1])e.add(Y(G(.115,.082,.024,.01).rotateY(n*-1.2).translate(n*.139,.026,-.078),1908512)),e.add(Y(q(t(n*.158,.056,-.02),t(n*.15,.056,.09),.01),X.yellow),Y(q(t(n*.122,.052,-.13),t(n*.05,.058,-.184),.011),X.yellow));return e.add(Y(q(t(-.05,.058,-.184),t(.05,.058,-.184),.011),X.yellow)),e}},s2={victorianMonocle:`head`,sunglasses:`head`,vikingBoat:`body`,rubberRing:`body`};function c2(e,t){for(let n of Object.keys(o2)){let r=e[s2[n]??(nv[n].slot===`head`?`head`:`torso`)],i=r.getObjectByName(n);!i&&t.includes(n)&&(i=by(o2[n]()),i.name=n,r.add(i)),i&&(i.visible=t.includes(n))}let n=e.head.getObjectByName(`crest`);n&&(n.visible=!t.some(e=>nv[e].slot===`head`))}var l2={line:0xe4e4dc,signRed:`#c8202b`,signWhite:`#f6f5ef`,signBlack:`#1d1f20`,signPole:9410198,duck:{body:9069892,breast:0xa47c55,wing:7689016,wingTip:5585705,edge:0xc9a77c,head:9924941,cap:7163706,rump:0xd9c29c,flash:3894456,flashEdge:0xf3f0e6,bill:0xd8932f,leg:0xdf8a2c,eye:1512207},car:{paint:6267827,paintDark:5016217,trim:3422524,glass:0xbfd6da,tyre:2500907,hub:0xc9cecd,lamp:0xf5efd8,seat:4869973},person:{skin:0xe0b08e,jumper:0xb8a04a,hair:7033922,trousers:5069419}},u2=l2.duck,d2=.23,f2=(e,t,n)=>new z(e,t,n),p2={mallard:{},tufted:{size:.9,colours:{body:3356221,breast:2500654,wing:0xe9e8e0,wingTip:2500654,flash:3356221,head:3091260,cap:2499377,bill:9413555,leg:8227475,rump:2500654,eye:0xe9b93a}},runner:{size:.95,upright:.62,wide:.78,head:[1.23,-.42],neck:[[0,.62,-.13,.19,.15],[0,.8,-.27,.125,.12],[0,.98,-.35,.088,.092],[0,1.19,-.41,.088,.098]],colours:{body:0xd9c7a2,breast:0xe6d8b8,wing:0xc4ab7d,wingTip:0xa88f63,flash:0xb59a6c,flashEdge:0xe6d8b8,head:0xe2d2ae,cap:0xb99f70,rump:0xe9dec4,bill:0xc9a23a}},eider:{size:1.05,wide:1.02,colours:{body:0xf0eee6,breast:0xe8cdb9,wing:0xf3f1ea,wingTip:2829617,flash:2829617,flashEdge:0xf3f1ea,head:0xf0eee6,cap:2829617,rump:2829617,bill:0x9aa886,leg:0x9a9a62}},mandarin:{colours:{body:9071948,breast:6111086,wing:0xb98c55,wingTip:4995632,flash:3111535,flashEdge:0xf3f0e6,head:0xf0e8d6,cap:3108184,rump:0xf0e8d6,bill:0xd9704a,leg:0xdf9a3c}}},m2=e=>{let t={...l2.duck,...p2[e].colours};return[t.body,t.wing,t.wingTip,t.rump]};function h2(e=`mallard`,t={}){let{colours:n,size:r=1,upright:i=0,wide:a=1,neck:o,head:[s,c]=[.84,-.5]}=p2[e],l={...l2.duck,...n,...t},u=new B,d=new B,f=new B,p=new B,m=new B;f.add(Y(ry([[0,.53,.68,.06,.04],[0,.48,.56,.2,.11],[0,.43,.38,.33,.2],[0,.4,.1,.42,.25],[0,.4,-.18,.41,.26],[0,.43,-.4,.32,.23],[0,.46,-.55,.18,.15],[0,.46,-.58,.04,.04]],60,48),l.body,`body`)),f.add(Y(K(.29,.2,.19).translate(0,.42,-.44),l.breast,`breast`)),f.add(Y(ry([[0,.53,.71,.05,.02],[0,.45,.6,.17,.08],[0,.36,.43,.25,.12],[0,.29,.22,.1,.06]],30,32),l.rump,`rump`)),f.add(Y(ry([[0,.54,.46,.16,.05],[0,.55,.6,.125,.036],[0,.575,.73,.07,.024],[0,.64,.84,.005,.005]],36,24),l.wingTip,`tail`));for(let e of[-1,1]){let t=iy([[-.01,.14,-.4,.03,.05],[.015,.13,-.18,.075,.18],[.015,.135,.1,.085,.195],[-.06,.165,.38,.07,.14],[-.2,.22,.72,.015,.02]].map(([t,n,r,i,a])=>[e*t,n,r,i,a]),[{until:.58,material:_y(l.wing)},{until:.61,material:_y(l.flashEdge)},{until:.72,material:_y(l.flash)},{until:.75,material:_y(l.flashEdge)},{until:1,material:_y(l.wingTip)}]);t.name=`wing`,t.position.set(e*.39,.34,0),t.rotation.z=e*.5,f.add(t)}p.add(Y(ry(o??[[0,.45,-.3,.17,.12],[0,.58,-.44,.115,.115],[0,.69,-.48,.09,.095],[0,.8,-.49,.09,.1]],30,32),l.head,`neck`)),m.position.set(0,s,c),m.add(Y(K(.145,.142,.18,40),l.head,`skull`)),m.add(Y(K(.113,.112,.17,40).translate(0,.037,.014),l.cap,`crown`)),m.add(Y(ry([[0,-.01,-.13,.072,.058],[0,-.035,-.22,.068,.038],[0,-.052,-.31,.086,.025],[0,-.055,-.37,.05,.015]],28,24),l.bill,`bill`));for(let e of[-1,1]){m.add(Y(K(.02,.028,.028,16).translate(e*.128,.026,-.065),l.eye,`eye`));let t=new ad(1,20,10,0,Math.PI*2,0,Math.PI*.5).scale(.026,.034,.036);m.add(Y(t.translate(e*.127,.029,-.065),l.cap,`lid`))}if(p.add(m),(e===`tufted`||e===`mandarin`)&&m.add(function(e){let t=new B;if(e===`tufted`)for(let e of[-.035,0,.035])t.add(Y(ry([[e,.11,.08,.03,.03],[e*1.4,.1,.19,.028,.03],[e*2,0,.26,.02,.022],[e*2.6,-.12,.27,.004,.004]],18,12),2499377));else t.add(Y(ry([[0,.13,-.09,.05,.02],[0,.165,.03,.085,.045],[0,.11,.2,.08,.06],[0,-.02,.32,.01,.01]],24,20),3108184),Y(ry([[0,.08,.1,.06,.05],[0,.03,.2,.07,.06],[0,-.1,.31,.01,.01]],18,16),0xb9693a));return t.name=`crest`,by(t)}(e)),e===`mandarin`)for(let e of[-1,1]){if(m.add(Y(K(.03,.036,.12,16).rotateX(.12).translate(e*.118,.045,.04),0xf6f3ea)),m.add(Y(K(.03,.075,.1,16).rotateX(.5).translate(e*.122,-.075,.03),0xd98338)),t.body)continue;let n=new xl;n.moveTo(-.17,0),n.quadraticCurveTo(-.08,.3,.2,.33),n.quadraticCurveTo(.13,.14,.17,-.02),f.add(Y(ay(n,.045,.014).rotateY(-Math.PI/2).rotateZ(e*-.18).translate(e*.29,.55,.32),0xdd8a35))}let h=new xl;h.moveTo(-.03,-.05),h.lineTo(-.13,.2),h.quadraticCurveTo(-.06,.16,0,.24),h.quadraticCurveTo(.06,.16,.13,.2),h.lineTo(.03,-.05);let g=[-1,1].map(e=>{let t=new B;t.position.set(e*.18,d2,.06),t.add(Y(q(f2(0,0,0),f2(0,-.19,0),.032),l.leg,`shin`));let n=Y(ay(h,.03,.012),l.leg,`foot`);return n.rotation.set(-Math.PI/2,0,-e*.2),n.position.y=-.23+.02,t.add(n),u.add(t),t});f.position.set(0,.4-.4*Math.cos(i),-.4*Math.sin(i)),f.rotation.x=i,f.scale.x=a;for(let e of[f,p,m,...g]){for(let t of e.children)t.isMesh&&fy(t,t.name===`eye`?J.enamel:J.matt);by(e)}return d.add(f,p),d.scale.setScalar(r),u.add(d,wy(1.35,1.6)),{root:u,body:d,torso:f,neck:p,head:m,legs:g,top:(s+.21)*r}}var g2={body:0xd8b04c,breast:0xe6c668,wing:8217144,wingTip:7296562,flash:8217144,head:0xe2bf5c,cap:8217144,rump:0xe6c668,bill:0xc98a35,leg:0xd08a35};function _2(){let e=h2(`mallard`,{...g2,flashEdge:g2.wing});return e.torso.scale.set(1.12,1.1,.8),e.neck.scale.set(.9,.95,1.22),e.neck.position.z=.06,e.head.scale.setScalar(1.5),e.head.position.y+=.04,e}function v2(e,t){e.root.scale.setScalar(W.duck.scale[t-1])}function y2(e,t){let n=Math.sin(t*Math.PI*2);e.body.rotation.z=n*.09,e.body.position.x=-n*.03,e.neck.rotation.z=-n*.09,e.legs.forEach((e,t)=>{let r=Math.max(0,t?n:-n);e.position.y=d2+r*.06,e.rotation.x=-r*.75})}var b2=e=>.87*W.duck.scale[e-1],x2=7,S2=class e{root=new B;static half=1.75;static ahead=.62;constructor(){for(let t=0;t<x2;t++){let n=_2(),r=(t/6-.5)*2*e.half;y2(n,t*.37),n.root.scale.setScalar(.4),n.root.position.set(r,0,.25*(1-(r/e.half)**2)),n.root.rotation.y=Math.PI-.32*(r/e.half),this.root.add(n.root)}}},C2=class e{root=new B;static duck={x:.05,z:1.2,turn:Math.PI/2,scale:.95};static waiting=-2.3;down;static at=[[-.86,1.25,.6],[-1.28,1.18,.1],[1.16,1.25,.4]];constructor(){this.down=e.at.map(()=>{let t=_2();return t.root.scale.setScalar(.36),t.root.rotation.y=e.duck.turn,this.root.add(t.root),t})}pose(t=0){this.root.visible=t<1,e.at.forEach(([e,n,r],i)=>{let a=this.down[i];a.root.position.set(e-t*4.5,0,n),y2(a,r+t*4)})}poseBeside(e,t,n){this.root.visible=!0,this.down.forEach((e,t)=>{e.root.visible=t===0});let r=this.down[0];r.root.position.set(e,t,n),r.root.rotation.y=.15,r.root.scale.setScalar(.34),y2(r,.6)}reset(){this.down.forEach(t=>{t.root.visible=!0,t.root.scale.setScalar(.36),t.root.rotation.y=e.duck.turn})}},w2=l2.car,Z=(e,t,n)=>new z(e,t,n);function T2(e,t,n){return ay(e,t,n).rotateY(-Math.PI/2)}function E2(e,t,n,r){let i=new xo;return i.setAttribute(`position`,new oo([e,t,n,r].flatMap(e=>e.toArray()),3)),i.setIndex([0,1,2,0,2,3]),i.computeVertexNormals(),i}function e4(e){let t=new Map;for(let n of e){let e=n.material;t.set(e,[...t.get(e)??[],n])}return[...t].map(([e,t])=>{t.sort((e,t)=>e.renderOrder-t.renderOrder);let n=new ws(oy(t.map(t=>{t.updateMatrix();let n=(t.geometry.index?t.geometry.toNonIndexed():t.geometry.clone()).applyMatrix4(t.matrix);return e.map||n.deleteAttribute(`uv`),n})),e);return n.renderOrder=t[0].renderOrder,n})}var t4=new Set([w2.tyre,w2.seat]),n4=e=>{let t=e.material.color?.getHex();e.material.isMeshToonMaterial&&fy(e,t===w2.hub?J.chrome:t4.has(t)?J.matt:J.enamel)};function r4(e,t=!0){let n=new B,r=e4(e),i=new da;for(let e of r)i.union(new da().setFromBufferAttribute(e.geometry.getAttribute(`position`)));let a=i.getCenter(new z),o=i.getSize(new z).multiplyScalar(.5);for(let e of r)e.geometry.translate(-a.x,-a.y,-a.z),t&&n4(e),n.add(e);return by(n),n.position.copy(a),{node:n,home:a,half:o,shadow:wy(1,1,0)}}var i4={red:0xb8433a,amber:0xdf9422,plate:0xe9c04f,glass:5662821},a4=new os({vertexColors:!0,transparent:!0,side:2,depthWrite:!1});function o4(e,t,n){let r=e.getAttribute(`position`).count,i=new Float32Array(r*4),a=new bi(t);for(let e=0;e<r;e++)a.toArray(i,e*4),i[e*4+3]=n;return new ws(e.setAttribute(`color`,new ro(i,4)),a4)}var s4=new os({color:w2.lamp}),c4=new os({color:5214176}),l4=()=>e2(1.5,6069503);function u4(e,t){for(let n of[0,1]){let r=e.getObjectByName(`blue${n}`);r&&(r.visible=t===n||t===`both`)}}var d4=class{bins={};lamps=[];blues=[];later=[];rolling={x:.7,z:.9,radius:.27,width:.24};put(e,t){return(this.bins[e]??=[]).push(t),t}add(e,t,n){return this.put(e,Y(t,n))}box(e,t,n,r,i,a,o,s,c=.04){this.add(e,G(t,n,r,Math.min(c,t/2.2,n/2.2,r/2.2)).translate(i,a,o),s)}pane(e,t){this.put(e,o4(t,w2.glass,.34)).renderOrder=3}glint(e,t){this.put(e,o4(t,0xffffff,.22)).renderOrder=4}back(e,t,n,r,i,a=.2){for(let i of[-1,1])this.box(e,.11,a,.05,i*t,n,r,i4.red,.02),this.box(e,.11,.09,.05,i*t,n+a/2+.07,r,i4.amber,.02);i!==null&&this.box(e,.44,.11,.03,0,i,r-.005,i4.plate,.01)}endings(...e){return this.later=e,this}lampPair(e,t,n,r,i){for(let a of[-1,1])this.add(e,new V(i*1.25,i*1.25,.1,28).rotateX(Math.PI/2).translate(a*t,n,r-.05),w2.hub),this.put(e,new ws(K(i,i,.05,20).translate(a*t,n,r),s4)),this.lamps.push(Z(a*t,n,r+.08))}bluePair(e,t,n,r,i,a,o){for(let s of[-1,1])this.put(e,new ws(K(i,a,o,20).translate(s*t,n,r),c4)),this.blues.push({part:e,at:Z(s*t,n+.03,r+o+.06)})}wheels(e,t,n,r,i,a=!1){this.rolling={x:e,z:t,radius:r,width:i};for(let[o,s]of[[`F`,t],[`R`,n]])for(let t of[-1,1]){let n=a&&o===`R`?`wheelsR`:`wheel${o}${t<0?`L`:`R`}`,c=n=>n.rotateZ(Math.PI/2).translate(t*e,r,s);this.add(n,c(new V(r,r,i,32)),w2.tyre),this.add(n,c(new V(r*.61,r*.61,i+.03,26)),w2.hub);for(let a=0;a<4;a++){let o=a/4*Math.PI*2;this.add(n,new V(r*.08,r*.08,i+.045,8).rotateZ(Math.PI/2).translate(t*e,r+Math.sin(o)*r*.35,s+Math.cos(o)*r*.35),w2.trim)}}}finish(e,t,n){let r=Object.fromEntries(Object.entries(this.bins).map(([e,t])=>[e,r4(t)]));return this.blues.forEach(({part:e,at:t},n)=>{let i=r[e],a=l4();a.name=`blue${n}`,a.visible=!1,a.geometry.translate(t.x-i.home.x,t.y-i.home.y,t.z-i.home.z),i.node.add(a)}),f4({parts:r,driver:r4(e,!1),shadow:wy(t*1.4,n*1.2,.5),wheel:this.rolling,lamps:this.lamps,blues:this.blues.map(e=>e.at),endings:this.later})}};function f4(e){let t=new B,n=[...Object.values(e.parts),e.driver];for(let e of n)t.add(e.node,e.shadow);t.add(e.shadow);let r=new Map;for(let e of n)for(let t of e.node.children){let e=t.material,n=r.get(e);n||r.set(e,n={material:e.clone(),full:e.opacity}),n.material.transparent=!0,t.material=n.material}let i=e=>{for(let t of r.values())t.material.opacity=t.full*e};return{...e,root:t,fade:i}}function p4(e){e.fade(1);let t=e=>{let t=new B;for(let n of e.node.children){let e=new ws(n.geometry,n.material);e.renderOrder=n.renderOrder,e.name=n.name,e.visible=!n.name,t.add(e)}return t.position.copy(e.home),{node:t,home:e.home,half:e.half,shadow:wy(1,1,0)}},n=e.shadow.clone();return n.opacity=.5,f4({parts:Object.fromEntries(Object.entries(e.parts).map(([e,n])=>[e,t(n)])),driver:t(e.driver),shadow:n,wheel:e.wheel,lamps:e.lamps,blues:e.blues,endings:e.endings})}function m4(e,t,n,r,i,a=`#f6f5ef`){let o=document.createElement(`canvas`);o.height=96,o.width=Math.round(96*t/n);let s=o.getContext(`2d`);s.fillStyle=a,s.fillRect(0,0,o.width,96),s.fillStyle=`#1d1f20`,s.font=`700 58px Overpass`,s.textAlign=`center`,s.textBaseline=`middle`,s.fillText(e,o.width/2,53);let c=new gc(o);c.colorSpace=mt,c.anisotropy=8;let l=new ws(new nd(t,n),new os({map:c}));return l.position.set(0,r,i),l.rotation.y=Math.PI,l}function h4(e,t,n,r,i,a,o,s=!1){let c=document.createElement(`canvas`);c.height=128,c.width=Math.round(128*t/n);let l=c.getContext(`2d`);l.fillStyle=a,l.fillRect(0,0,c.width,128),s&&(l.translate(c.width,0),l.scale(-1,1));let u=116;for(l.fillStyle=o,l.textAlign=`center`,l.textBaseline=`middle`,l.font=`700 ${u}px Overpass`;u>40&&l.measureText(e)?.width>c.width*.92;)l.font=`700 ${u-=4}px Overpass`;l.fillText(e,c.width/2,72);let d=new gc(c);d.colorSpace=mt,d.anisotropy=8;let f=new ws(new nd(t,n),new os({map:d}));return f.position.set(...r),f.rotation.x=i,f}function g4(e,t,n,r,i,a=[]){let o=new xl;o.moveTo(e,r-.06),o.lineTo(e,n);for(let[e,t]of i)o.lineTo(e-t,n),o.absarc(e,n,t,Math.PI,0,!0);o.lineTo(t,n),o.lineTo(t,r-.06),o.lineTo(t-.06,r);for(let[e,t,n]of[...a].reverse())o.lineTo(t,r),o.lineTo(t,n),o.lineTo(e,n),o.lineTo(e,r);return o.lineTo(e+.06,r),o.closePath(),o}function _4(e){let t=new B,n=[],r=Object.entries(e.parts).filter(([t])=>!e.endings.includes(t)).map(([,e])=>e);for(let i of[...r,e.driver])for(let e of i.node.children){if(e.name)continue;let r=new ws(e.geometry.clone().translate(i.home.x,i.home.y,i.home.z),e.material);r.renderOrder=e.renderOrder,e.material.isMeshToonMaterial?t.add(r):n.push(r)}by(t);let i=e.shadow.clone(),a=new B;a.name=`flash`;for(let t of e.lamps){let e=e2(1.5);e.position.copy(t),a.add(e)}return a.visible=!1,e.blues.forEach((e,n)=>{let r=l4();r.name=`blue${n}`,r.visible=!1,r.position.copy(e),t.add(r)}),t.add(...e4(n),i,a),t}function v4(e,t,n,r){return[G(.44,.6,.14,.05).translate(e,.92+t,n-.42),G(.44,.14,.5,.05).translate(e,.6+t,n-.18)].map(e=>Y(e,r))}function y4(e,t,n,r){let i=[],a=(r,a)=>{i.push(Y(r.translate(e,t,n),a))},{skin:o,top:s,hair:c}=r,l=r.seat??w2.seat,u=r.trousers??l2.person.trousers;if(r.loose||i.push(...v4(e,t,n,l)),a(K(.23,.3,.16,18).translate(0,.94,-.22),s),r.hiVis)for(let e of[.88,1])a(new V(.236,.24,.035,20).scale(1,1,.71).translate(0,e,-.22),0xe9eadf);a(K(.15,.17,.15,20).translate(0,1.31,-.18),o);let d=(e,t)=>new ad(1,22,12,0,Math.PI*2,0,Math.PI*.46).scale(e,t,e*1.03);a(d(.162,.18).rotateX(-.3).translate(0,1.32,-.185),c),r.bun&&a(K(.085,.085,.085,14).translate(0,1.52,-.24),c);let f=r.hatColor??c;r.hat===`flat`&&(a(K(.19,.055,.2,18).translate(0,1.44,-.17),f),a(K(.12,.02,.08,14).translate(0,1.42,.02),f)),r.hat===`hard`&&(a(d(.185,.17).translate(0,1.39,-.18),f),a(new V(.21,.21,.02,22).translate(0,1.39,-.16),f)),r.hat===`peaked`&&(a(new V(.2,.155,.1,22).translate(0,1.45,-.18),f),a(new V(.157,.157,.035,22).translate(0,1.4,-.18),2304044),a(K(.12,.012,.07,14).translate(0,1.39,-.01),2304044)),r.hat===`beanie`&&(a(d(.172,.2).translate(0,1.35,-.19),f),a(new V(.175,.175,.055,22).translate(0,1.37,-.185),f)),r.hat===`helmet`&&(a(d(.205,.22).translate(0,1.345,-.19),f),a(K(.13,.016,.07,14).translate(0,1.4,0),f)),r.shades&&a(G(.2,.055,.03,.012).translate(0,1.325,-.035),1776927),r.beard&&a(K(.125,.1,.09,16).translate(0,1.235,-.11),c);for(let e of[-1,1]){if(r.shades||a(K(.016,.022,.012,10).translate(e*.055,1.32,-.035),l2.duck.eye),r.loose)continue;let t=r.holds===`sausageRoll`?Z(e*.07,1.12,.06):r.holds===`wheel`?Z(e*.13,1.02,.16):Z(e*.13,.8,.02);a(q(Z(e*.2,1.02,-.18),t,.045),s),a(q(Z(e*.1,.73,-.15),Z(e*.12,.75,.16),.07),u),a(q(Z(e*.12,.75,.16),Z(e*.12,.6,.4),.055),u),a(K(.055,.06,.1,12).translate(e*.12,.59,.46),w2.tyre)}return r.holds===`wheel`&&a(new od(.17,.02,8,26).rotateX(-.45).translate(0,1,.19),w2.tyre),r.holds===`sausageRoll`&&(a(q(Z(-.12,1.17,.09),Z(.12,1.17,.09),.06),0xd39a4e),a(K(.045,.045,.045,10).translate(.165,1.17,.09),0xb0705a)),i}var b4=1.3,x4={bucket:0xd8762f,rim:0xb85f22,ladder:0xc9cecd,rung:0xaeb4b3,bag:0x9c3a34,lid:8794155,letter:0xf6f1e2,stamp:4165492,navy:3095632,water:0xa9cdd8,dark:2500907,metal:9146771};function S4(e){let t=e.legs??`stand`,n=t===`sit`?-.56:.03,r=e.trousers??5069419,i=[],a=(e,t)=>{i.push(Y(e,t))};y4(0,n,.2,{...e,loose:!0}).forEach((t,r)=>{r&&(e.nod||e.turn)&&t.geometry.translate(0,-1.16-n,0).rotateX(e.nod??0).rotateY(e.turn??0).translate(0,1.16+n,0),i.push(t)}),a(K(.19,.13,.15,14).translate(0,.72+n,-.02),r),e.apron&&a(G(.3,.5,.05,.02).translate(0,.8+n,.13),e.apron);for(let i of[-1,1]){let o=Z(i*.1,.7+n,-.02),s=t===`hang`?i>0==!!e.kick?.24:-.02:0,c=t===`perch`?Z(i*.12,.68,.36):t===`sit`?Z(i*.17,.16,.36):Z(i*.11,.4+s*.3,s),l=t===`perch`?Z(i*.12,.3,.38):t===`sit`?Z(i*.22,.08,.72):Z(i*.11,.07+s*.4,t===`hang`?s*.3-.08:0);a(q(o,c,.085),r),a(q(c,l,e.shorts?.052:.07),e.shorts?e.skin:r),a(K(.07,t===`sit`?.12:.06,t===`sit`?.07:.12,10).translate(l.x,l.y,l.z+.04),2830131);let u=(i<0?e.handL:e.handR)??Z(i*.3,.68+n,.05);a(q(Z(i*.2,1.08+n,0),u,.05),e.top),a(K(.055,.055,.055,10).translate(u.x,u.y,u.z),e.skin)}return i}function C4(...e){let[t,...n]=e.map(e=>by(new B().add(...e)).children[0]);return n.length&&(t.geometry.morphAttributes.position=n.map(e=>{let n=e.geometry.getAttribute(`position`);if(n.count!==t.geometry.getAttribute(`position`).count)throw Error(`shapes differ`);return n})),t.updateMorphTargets(),t.frustumCulled=!1,t}function w4(e,t){let n=[];for(let r of[-1,1])n.push(Y(q(Z(r*.26,-t,0),Z(r*.26,e,0),.035),x4.ladder));for(let r=.3-Math.floor(t/.3)*.3;r<e-.1;r+=.3)n.push(Y(q(Z(-.26,r,0),Z(.26,r,0),.026),x4.rung));return n}function T4(e=.27){return[Y(new V(e,e*.76,e*1.75,24).translate(0,e*.87,0),x4.bucket),Y(new od(e,.03,8,26).rotateX(Math.PI/2).translate(0,e*1.75,0),x4.rim),Y(new V(e*.9,e*.9,.02,24).translate(0,e*1.76,0),5917242),Y(new od(e*1.02,.018,6,22,Math.PI).translate(0,e*1.6,0),x4.metal)]}function E4(e){let t=[],n=(e,n)=>{t.push(Y(e,n))};n(G(.56,e?.5:.72,.44,.09).translate(0,e?.42:.56,0),x4.bag),n(G(.6,.09,.48,.04).rotateX(e?-1.25:0).translate(0,e?.74:.95,e?-.3:0),x4.lid),n(e?G(.44,.03,.32,.01).translate(0,.67,0):G(.34,.2,.02,.01).translate(.02,.98,.02),e?3810595:x4.letter),n(G(.3,.2,.02,.01).translate(0,e?.45:.6,.23),x4.letter),n(q(Z(-.22,1.1,-.3),Z(.22,1.1,-.3),.03),x4.dark);for(let e of[-1,1])n(new V(.15,.15,.07,20).rotateZ(Math.PI/2).translate(e*.32,.15,-.06),x4.dark),n(q(Z(e*.22,.5,-.22),Z(e*.22,1.1,-.3),.024),x4.metal);return t}function e3(e){return[Y(new bc(e,e*.66,.012),x4.letter),Y(new bc(e*.17,e*.2,.018).translate(e*.36,e*.18,0),x4.stamp),...[[0,.4],[-.09,.3],[-.18,.36]].map(([t,n])=>Y(new bc(e*n,e*.035,.018).translate(-e*.05,e*t,0),5593178))]}var t3=()=>[Y(new V(.36,.36,.26,26).rotateZ(Math.PI/2),x4.dark),Y(new V(.22,.22,.29,22).rotateZ(Math.PI/2),x4.ladder),...[0,1,2,3].map(e=>Y(new V(.03,.03,.305,8).rotateZ(Math.PI/2).translate(0,.13*Math.sin(e*Math.PI/2),.13*Math.cos(e*Math.PI/2)),3422524))],n3=()=>[Y(G(.5,.74,.52,.05),5205848),Y(G(.56,.08,.6,.03).translate(0,.4,0),4151879),...[-1,1].map(e=>Y(new V(.1,.1,.06,16).rotateZ(Math.PI/2).translate(e*.24,-.32,-.26),x4.dark))],Q=(e,t,n)=>Math.min(1,Math.max(0,(e-t)/(n-t))),r3=e=>e*e*(3-2*e),i3=mn.lerp;function a3(e,t,n,r,i=1,a=0,o=0){let s=new dr().compose(Z(t,n,r),new hn().setFromEuler(new xr(0,o,a,`YXZ`)),Z(i,i,i));for(let t of e)t.geometry.applyMatrix4(s);return e}var o3=e=>(t,n,r,i,a,o,s=0,c=0)=>{let l=fy(Y(t,n),r);return l.position.set(i,a,o),l.rotation.set(c,0,s),e.add(l),l},s3=2.3,c3=(e,t,n)=>new bc(e,t,n),l3=(e,t,n=e,r=12)=>new V(n,e,t,r),u3=0xe9e2cf,d3=0xc3bba8,f3=3094328,p3=5857385,m3=6057331,h3=2304043,g3=0xa8603f,_3=0xa19d91,v3=0xa2a19b;function y3(e){return()=>(e=e*1664525+0x3c6ef35f>>>0)/4294967296}function b3(e,t,n,r=.62,i=.98,a=u3){e(c3(.1,i+.1,r+.1),a,J.plain,0,t,n),e(c3(.05,i-.04,r-.05),m3,J.glass,.045,t,n),e(c3(.06,.045,r),a,J.plain,.055,t,n),e(c3(.055,i,.03),a,J.plain,.055,t,n),e(c3(.17,.085,r+.24),d3,J.stone,.045,t-i/2-.075,n),e(c3(.09,.15,r+.24),d3,J.stone,.02,t+i/2+.115,n)}function x3(e,t,n,r,i=1.15,a=3,o=9262915){e(c3(.52,i,.34+a*.24),o,J.brick,t,n+i/2,r),e(c3(.62,.1,.44+a*.24),d3,J.stone,t,n+i-.12,r);for(let o=0;o<a;o++)e(l3(.1,.34,.08),g3,J.plain,t,n+i+.16,r+(o-(a-1)/2)*.25),e(l3(.065,.02),h3,J.plain,t,n+i+.335,r+(o-(a-1)/2)*.25)}function S3(e,t,n,r,i,a,o,s,c=p3){let l=new xl;l.moveTo(0,0),l.lineTo(-i,0),l.lineTo(-i/2,a),l.closePath(),e(new Tu(l,{depth:r,bevelEnabled:!1}),o,s,0,t,n-r/2);let u=i/2+.2,d=a*(u/(i/2)),f=Math.atan2(d,u);for(let o of[1,-1])e(c3(Math.hypot(u,d),.09,r+.12),c,J.slate,-i/2+o*u/2,t+a-d/2+.05,n,-o*f);e(c3(.16,.11,r+.14),8019538,J.plain,-i/2,t+a+.09,n),e(c3(.12,.1,r+.06),f3,J.enamel,.2,t-d+a+0,n)}function C3(e,t,n,r){let i=-t/2,a=(n,r,a,o,s)=>e(new nd(r-n,t).rotateX(-Math.PI/2),o,s,(n+r)/2,a,i);n===null?a(-40,2.0999999999999996,0,r,J.grass):(a(-3.4,2.0999999999999996,0,n,J.paving),a(-40,-3.4,-.01,r,J.grass));let o=Math.round(t/.92),s=t/o;for(let t=0;t<o;t++)e(c3(.2,.2,s-.02),t%3?_3:0x99958a,J.plain,2.1999999999999997,-.07,-(t+.5)*s)}var w3=new ed(1,1);function T3(e,t,n=1,r=1){let i=(r===1?w3:new ed(1,r)).clone(),a=i.getAttribute(`position`),o=new Map;for(let r=0;r<a.count;r++){let i=[a.getX(r),a.getY(r),a.getZ(r)].map(e=>e.toFixed(3)).join();o.has(i)||o.set(i,.82+t()*.3);let s=e*o.get(i);a.setXYZ(r,a.getX(r)*s,a.getY(r)*s*n,a.getZ(r)*s)}let s=i.getAttribute(`normal`);for(let e=0;e<a.count;e++){let t=Math.hypot(a.getX(e),a.getY(e),a.getZ(e));s.setXYZ(e,a.getX(e)/t,a.getY(e)/t,a.getZ(e)/t)}return i.rotateY(t()*6)}function E3(e,t,n,r,i,a=!1,o=20){let s=a?[3952179,4610617,5268800]:[4874042,5795394,6783052];e(l3(.2*r,2.7*r,.13*r,9),6115396,J.timber,t,1.3*r,n);for(let a=0;a<o;a++){let c=a*2.4,l=a/(o-1),u=Math.sin(Math.PI*(.16+.8*l))*1.35*r*(.6+.4*i());e(T3((.5+i()*.3)*r*(o<15?1.25:1),i,.9),s[Math.min(2,Math.floor(l*2.2+i()*.9))],J.leaves,t+Math.cos(c)*u,(2.5+l*2.5)*r,n+Math.sin(c)*u)}}var e6=1.45,t6=8088132,n6=6115640,r6=0xb8923c,i6=6251074,a6=0xc9c4b6,o6=0xe2ac8c,s6=0xd08f74,c6=4873797,l6=2961968,u6=0xeadfc8,d6=0x9a8b6e,f6=7042426,p6=7227952,m6=0xf6f5ef,h6=1908512,g6=7035464,_6=4865329,v6=4874042,y6=6256198,b6=0x9c3a34,x6=8138025,S6=2830131,C6=8031099,w6=6714986,T6=0xb98f5c,E6=9399106,eb={[v6]:J.leaves,[y6]:J.leaves,[g6]:J.timber,[_6]:J.timber,[b6]:J.enamel,[x6]:J.enamel,[C6]:J.enamel,[w6]:J.enamel},$=(e,t)=>fy(Y(e,t),eb[t]??J.plain),tb=(e,t,n,r,i=24)=>new V(e,t,r-n,i).translate(0,(n+r)/2,0);function nb(e,t,n,r=.075){return[-1,1].flatMap(i=>[$(K(r,r*1.15,.03,14).translate(i*r*1.15,e,t),m6),$(K(r*.45,r*.5,.03,12).translate(i*r*1.15+n*r*.45,e-r*.1,t+.018),h6)])}var rb=(e,t,n)=>[...[-1,1].map(n=>$(q(Z(n*.02,1.27+e,.19),Z(n*.17,1.23+e,.13),.034),t)),...[-1,1].map(n=>$(K(.045,.045,.035,10).translate(n*.19,1.245+e,.115),t)),$(K(.04,.036,.045,12).translate(0,1.315+e,.185),n),...[-1,1].map(n=>$(q(Z(n*.03,1.385+e,.17),Z(n*.1,1.4+e,.15),.016),t))],ib=e=>[-1,1].flatMap(t=>[$(tb(.1,.09,.05,.4,14).translate(t*.11,0,0),e),$(K(.095,.08,.17,12).translate(t*.11,.075,.07),e),$(G(.18,.04,.33,.015).translate(t*.11,.02,.06),l6)]);function ab(e){let t=e??f6,n=e??p6,r=[];for(let e of[-1,1])r.push($(new V(.04,.04,.95,14).rotateX(Math.PI/2).translate(e*.045,0,.72),t),$(new V(.115,.05,.24,18).rotateX(Math.PI/2).translate(e*.1,0,1.26),t)),r.push($(new V(.093,.093,.02,18).rotateX(Math.PI/2).translate(e*.1,0,1.375),h6));return r.push($(G(.13,.12,.34,.03).translate(0,-.035,.32),n),$(G(.1,.17,.4,.035).rotateX(-.16).translate(0,-.07,.03),n)),r}function ob(e,t){let n=e=>t??e,r=e===`aim`?{handL:Z(-.02,1.08,.62),handR:Z(.14,1.09,.26)}:e===`look`?{handL:Z(-.1,1.02,.46),handR:Z(.1,.72,.5)}:e===`string`?{handL:Z(-.12,.98,.34),handR:Z(.14,.94,.3)}:{handL:Z(-.27,.72,.06),handR:Z(.34,.86,.14)},i=e===`aim`?ab(t).map(e=>(e.geometry.rotateX(-.1).translate(.06,1.14,.16),e)):e===`look`?ab(t).map(e=>(e.geometry.rotateX(-Math.PI/2-.16).translate(0,.06,.6),e)):ab(t).map(e=>(e.geometry.rotateX(-Math.PI/2).translate(.36,.3,.14),e));return[...S4({skin:n(o6),top:n(t6),hair:n(a6),hat:`flat`,hatColor:n(i6),trousers:n(n6),nod:e===`aim`?.1:0,...r}),...ib(t?w6:c6),$(K(.245,.24,.15,18).translate(0,.94,.02),t?w6:r6),...rb(.03,t?w6:a6,n(s6)),...i]}function sb(e,t=0){return e===`lane`?[...ib(c6),$(tb(.3,.36,.34,2.05),g6),$(new od(.36,.03,8,24).rotateX(Math.PI/2).translate(0,.36,0),_6),$(K(.24,.13,.06,18).translate(0,1.42,.27),_6),...nb(1.42,.32,t),...ub(.45,1.2,.36).map(e=>(e.geometry.translate(0,-.45,-.36).rotateX(-.035).translate(0,.45,.36),e)),...db(1.5),...fb(2.45,1)]:e===`shops`?[...ib(c6),$(tb(.38,.38,.32,1.62),b6),$(tb(.41,.41,.3,.46),S6),$(G(.34,.3,.02,.01).translate(0,.98,.375),m6),...[.08,.02,-.04].map((e,t)=>$(G([.24,.2,.22][t],.022,.02,.005).translate(0,.98+e,.39),7173239)),$(G(.46,.17,.05,.02).translate(0,1.38,.35),h6),...nb(1.38,.385,t,.068),...pb(1.62)]:[...a3(ob(`rest`,C6),0,.5,0),...nb(1.86,.17,t,.05),...mb()]}function cb(e,t){return e===`lane`?[...ob(t),$(tb(.31,.36,.34,.86),g6),$(new od(.31,.035,8,24).rotateX(Math.PI/2).translate(0,.86,0),_6),...fb(2.02,.86)]:e===`shops`?[...ob(t),$(tb(.38,.38,.32,.88),b6),$(tb(.41,.41,.3,.44),S6),$(new od(.375,.03,8,26).rotateX(Math.PI/2).translate(0,.88,0),x6),...pb(1.5)]:[...a3(ob(t,C6),0,.5,0),...nb(1.86,.17,0,.05),...mb()]}function lb(e,t=1){let n={handL:Z(-.42+.34*t,.12+.28*t,.12+.2*t),handR:Z(.42-.34*t,.12+.28*t,.12+.2*t)},r=e===`civic`,i=r?C6:o6,a=r?w6:a6;return[...S4({legs:`sit`,skin:i,top:u6,hair:a,hat:`flat`,hatColor:r?C6:i6,trousers:u6,...n}),...rb(-.5599999999999999,a,r?C6:s6),...[0,1,2,3].map(e=>$(K(.022,.022,.015,8).translate(0,.56-e*.09,.14+(e===1||e===2?.022:.006)),d6)),...[-1,1].flatMap(e=>[$(K(.095,.16,.085,12).translate(e*.22,.13,.76),r?w6:c6),$(G(.18,.32,.04,.015).translate(e*.22,.14,.84),l6)])]}var ub=(e,t,n)=>[$(G(.05,t-e,.03,.01).translate(0,(e+t)/2,n),0xc9cecd),...Array.from({length:7},(r,i)=>$(new bc(.1,.018,.03).translate(0,e+.06+i*(t-e-.12)/6,n+.006),f6)),$(G(.05,.13,.03,.012).translate(.01,t-.09,n+.035),0xe0c04f)],db=e=>[-1,1].flatMap(t=>[$(q(Z(t*.26,e,0),Z(t*.72,e+.3,.06),.045),g6),$(K(.14,.12,.12,12).translate(t*.78,e+.36,.06),y6)]),fb=(e,t)=>{let n=y3(3);return Array.from({length:26},(r,i)=>{let a=i*2.4,o=i/25,s=Math.sin(Math.PI*(.12+.8*o))*.66*t;return $(T3((.33+n()*.12)*t,n,.9).translate(Math.cos(a)*s,e-.35*t+o*1.15*t,Math.sin(a)*s),o>.55&&i%2?y6:v6)})},pb=e=>[$(tb(.44,.44,e,e+.09),x6),$(K(.42,.2,.42,22).translate(0,e+.1,0),b6)],mb=()=>[$(G(.86,.5,.74,.02).translate(0,.25,0),T6),$(G(.88,.08,.76,.01).translate(0,.33,0),0xd9c39a),...[-1,1].map(e=>{let t=new xl;return t.moveTo(0,.09),t.lineTo(.08,-.01),t.lineTo(.03,-.01),t.lineTo(.03,-.09),t.lineTo(-.03,-.09),t.lineTo(-.03,-.01),t.lineTo(-.08,-.01),t.closePath(),$(ay(t,.02,.003).translate(e*.13,.15,.375),h6)})],hb=()=>{let e=[];for(let t of[-1,1])e.push($(new bc(.03,.62,.9).translate(t*.485,.31,0),T6),$(new bc(1,.62,.03).translate(0,.31,t*.435),t>0?T6:E6));return e.push($(new bc(1,.03,.9).translate(0,.62,0),0xc79d69),$(new bc(1.004,.012,.14).translate(0,.638,0),0xe0cfa6),$(new bc(.03,.2,.14).translate(0,0,0).rotateY(Math.PI/2).translate(0,.54,.452),0xe0cfa6)),e},gb=new os({vertexColors:!0,transparent:!0,depthWrite:!1}),_b={body:0xecb9a4,breast:0xf2c9b6,wing:0xdfa48d,wingTip:0xd4937c,flash:0xdfa48d,flashEdge:0xe6b09b,rump:0xf0c3af},vb=new dr,yb=new hn,bb=new xr,xb=new z,Sb=new z,Cb=new bi,wb=class{max;colour;mesh;n=0;constructor(e,t,n,r){this.max=n,this.colour=r,this.mesh=new cc(e,t,n),r!==void 0&&this.mesh.setColorAt(n-1,Cb.set(r)),this.mesh.frustumCulled=!1}begin(){this.n=0}put(e,t,n,r=1,i=0,a=0,o=0,s=this.colour){this.place(vb.compose(xb.set(e,t,n),yb.setFromEuler(bb.set(i,a,o)),Sb.setScalar(r)),s)}place(e,t=this.colour){this.n>=this.max||(t!==void 0&&this.mesh.setColorAt(this.n,Cb.set(t)),this.mesh.setMatrixAt(this.n++,e))}end(){this.mesh.count=this.n,this.mesh.visible=this.n>0,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}};function Tb(){let e=new xl;return e.moveTo(-.3,-.34),e.lineTo(.3,-.34),e.lineTo(.3,.1),e.bezierCurveTo(.46,.2,.36,.42,.16,.4),e.lineTo(-.16,.4),e.bezierCurveTo(-.36,.42,-.46,.2,-.3,.1),e.closePath(),[Y(ay(e,.16,.03),0xb97a3c),Y(ay(e,.18,.02).scale(.84,.84,1),0xf0dcae)]}function Eb(){let e=by(new B().add(...Tb()));return e.position.y=.6,e.name=`spin`,new B().add(e,wy(.8,.5))}function e8(){let e=document.createElement(`canvas`);e.width=256,e.height=256;let t=e.getContext(`2d`);t.fillStyle=l2.signRed,t.beginPath(),t.arc(128,128,126,0,7),t.fill(),t.fillStyle=l2.signWhite,t.beginPath(),t.arc(128,128,100,0,7),t.fill(),t.fillStyle=l2.signBlack,t.font=`700 66px Overpass`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillText(U.slowSign,128,136);let n=new gc(e);n.colorSpace=mt,n.anisotropy=8;let r=new ws(new Sc(.42,36),new os({map:n}));r.position.set(0,.85,.05);let i=by(new B().add(Y(new V(.42,.42,.05,36).rotateX(Math.PI/2).translate(0,.85,.01),l2.signPole),Y(q(new z(0,0,0),new z(0,.6,0),.04),l2.signPole),Y(G(.5,.06,.3,.02).translate(0,.04,0),l2.car.trim)));return new B().add(i,r,wy(.8,.5))}var t8=`M1 14L8 11C8 5 13 1 19 2C25 3 27 9 25 14C29 17 35 15 40 11C41 20 36 28 27 29C17 30 11 25 12 18C9 17 5 16 1 16ZM18 28L17 35L11 37L20 38L22 29ZM26 28L29 34L25 37L33 36L30 27Z`,n8=[4479034,5137472,5992776],r8=[0xf0ead6,0xe3c55a,0xf0ead6,0xb9a3c4];function i8(e,t){let n=new B,r=o3(n),i=y3(t),a=e.length*6;C3(r,a,null,8097624),[...e].forEach((e,t)=>{let n=-t*6,a=n-3;for(let e=0;e<34;e++){let t=-.42+i()*i()*1.1,a=n-i()*6,o=.14+i()*.2;r(new Cc(.05+i()*.04,o,4),e%2?8360792:7439948,J.plain,t,o/2-.02,a,(i()-.5)*.7,(i()-.5)*.7),e%7==0&&r(new td(.042,0),r8[e/7%4],J.plain,t+.06,o+.03,a)}for(let e=0;e<14;e++){let e=.08+i()*.1;r(new Cc(.045,e,4),8360792,J.plain,s3-.24-i()*.1,e/2-.01,n-i()*6,(i()-.5)*.8,(i()-.5)*.8)}if(e===`h`||e===`t`){r(c3(.95,1.15,6),3886129,J.leaves,-.95,.55,a);for(let e=0;e<24;e++){let t=e%3;r(T3(.33+i()*.18,i,.85),n8[Math.floor(i()*3)],J.leaves,t===0?-.95+(i()-.5)*.7:-.52+i()*.12,t===0?1.18+i()*.1:.22+i()*.85,n-(e+i())/24*6)}e===`t`&&E3(r,-2.2,a,1.05+i()*.3,i)}else if(e===`g`){for(let e of[n-.3,n-6+.3])r(c3(.2,1.4,.2),6969928,J.timber,-.75,.68,e),r(T3(.55,i),n8[1],J.leaves,-.98,.5,e+(e===n-.3?.15:-.15));for(let e of[.28,.52,.76,1,1.2])r(c3(.07,.1,5.25),9404264,J.timber,-.72,e,a);r(c3(.06,.1,Math.hypot(5.2,.9)),8746593,J.timber,-.67,.74,a,0,Math.atan2(.9,5.2));for(let e of[-.75,.75])r(new nd(9,.4).rotateX(-Math.PI/2),8156248,J.grass,-4.9,.012,a+e)}else if(e===`w`){r(c3(.42,.95,6),0x9a9483,J.stone,-.85,.47,a);for(let e=0;e<13;e++)r(c3(.5,.22+i()*.06,.4),e%2?9275512:0xa39d8c,J.stone,-.85,1.03,n-(e+.5)*(6/13),0,(i()-.5)*.3);E3(r,-3.4,a+1.2,1.15,i,!0)}else if(e===`c`){let e=(e,t,n,i,a,o,s,c)=>r(e,t,n,-2.4+i,a,o,s,c);r(c3(3.6,2.6,5.2),0xd9cdb2,J.render,-4.2,1.3,a),S3(e,2.6,a,5.2,3.6,1.6,0xd9cdb2,J.render,7036240);for(let t of[-1.6,1.6])b3(e,1.95,a+t,.6,.72),b3(e,.85,a+t,.7,.85);r(c3(.1,1.8,.9),5073500,J.timber,-2.37,.9,a),r(c3(.5,.09,1.3),u3,J.plain,-2.15,1.95,a),x3(e,-1.8,3.9,a-2.2,1,2);for(let e of[a-1.95,a+1.95]){r(c3(.3,.6,2.1),0x9a6650,J.brick,-.8,.3,e),r(c3(.4,.08,2.15),d3,J.stone,-.8,.63,e);for(let t=0;t<4;t++)r(T3(.3,i),n8[t%3],J.leaves,-1.25,.5,e-.8+t*.5)}}if(t%2)for(let e=0;e<2;e++)E3(r,-7-i()*6,a+(e-.5)*3,1.2+i()*.6,i,!0,11)});let o=by(n).children[0];return{shape:o.geometry,material:o.material,length:a}}var a8=(e,t,n)=>new z(e,t,n),o8=3095352,s8=0xf0ead8,c8=0x9a7350,l8=0x9c3a34,u8=5928006,d8={[o8]:J.enamel,[c8]:J.timber,[u8]:J.leaves,[l8]:J.enamel,[s8]:J.plain,4147788:J.enamel,3094072:J.enamel},f8=e=>{let t=new xl;return e.forEach(([e,n],r)=>r?t.lineTo(e,n):t.moveTo(e,n)),t.closePath(),t},p8=(e,t,n,r=0)=>{let i=new xl;if(i.absarc(e,t,n,0,Math.PI*2),r){let n=new bl;n.absarc(e,t,r,0,Math.PI*2),i.holes.push(n)}return i},m8=[{color:0xb97a3c,shapes:()=>{let e=new xl;return e.moveTo(-.27,-.24),e.lineTo(.27,-.24),e.lineTo(.27,.05),e.bezierCurveTo(.42,.14,.34,.32,.14,.3),e.lineTo(-.14,.3),e.bezierCurveTo(-.34,.32,-.42,.14,-.27,.05),[e]}},{color:5210005,shapes:()=>{let e=new xl;return e.moveTo(-.32,0),e.quadraticCurveTo(-.08,.26,.17,.03),e.lineTo(.35,.2),e.lineTo(.35,-.2),e.lineTo(.17,-.03),e.quadraticCurveTo(-.08,-.26,-.32,0),[e]}},{color:3818054,shapes:()=>[p8(-.16,-.2,.13,.065),p8(.16,-.2,.13,.065),f8([[-.14,-.1],[-.06,-.13],[.2,.32],[.12,.34]]),f8([[.14,-.1],[.06,-.13],[-.2,.32],[-.12,.34]])]},{color:0xc79a34,shapes:()=>[p8(-.19,0,.16,.075),f8([[-.05,-.05],[.35,-.05],[.35,-.2],[.27,-.2],[.27,-.09],[.2,-.09],[.2,-.17],[.13,-.17],[.13,-.05],[.13,.05],[.35,.05],[-.05,.05]].slice(0,9).concat([[.35,.05],[-.05,.05]]))]},{color:6127466,shapes:()=>{let e=new xl;return e.absellipse(0,-.04,.2,.19,0,Math.PI*2,!1,0),[e,p8(.24,-.02,.12,.065),f8([[-.16,-.12],[-.36,.12],[-.28,.14],[-.12,.04]]),p8(0,.2,.05),f8([[-.13,.12],[.13,.12],[.1,.18],[-.1,.18]])]}},{color:7031352,shapes:()=>[f8([[-.17,.32],[.09,.32],[.09,-.02],[.3,-.1],[.32,-.27],[-.17,-.27]])]}],h8=[[0x9c5f49,J.brick],[0xdcd0b4,J.render],[9065538,J.brick],[0xb27a5a,J.brick],[0xc9c4b4,J.render],[9721930,J.brick],[0xa7ada2,J.render]],g8=[31e5,4154960,5980256,2765624,9069110,3498090],_8=3,v8=(e,t,n)=>new z(e,t,n),y8=[0xcbbd98,0x9a5f49,0xb7b6aa,0xd6d2c4],b8=0xe0d7bf,x8=0xa99f87,S8=8035464,C8=4151888,w8=3095352,T8=4874046,E8=6714730,ex=1908512,tx=[6.8,6.6,5.6,8.6],nx={[y8[0]]:J.stone,[y8[1]]:J.brick,[y8[2]]:J.stone,[b8]:J.render,[x8]:J.render,[S8]:J.render,[C8]:J.timber,[w8]:J.enamel,[T8]:J.leaves,[E8]:J.enamel,8097624:J.grass,0xaba693:J.paving,5269084:J.timber};function rx(e,t,n,r,i,a,o){e(new V(t*1.14,t*1.14,.08,28).rotateZ(Math.PI/2),ex,n,r,i),e(new V(t,t,.1,28).rotateZ(Math.PI/2),0xf6f5ef,n+.01,r,i);for(let[s,c,l]of[[(a+o/60)/12,.52,.09],[o/60,.8,.06]]){let a=s*Math.PI*2;e(new bc(.03,t*c,t*l).translate(0,t*c/2,0).rotateX(a),ex,n+.075,r,i)}}function ix(e){if(e===`civic`)return function(){let e=[],t=(t,n,r,i,a=0)=>{e.push(xy(t.translate(r,i,a),n))},n=0xc9c6ba;for(let e of[-1,1]){t(new nd(13,8.4),0xb0afa5,e*10.6,4.2),t(new nd(13.4,.6),n,e*10.6,8.5,.05);for(let n=0;n<4;n++)for(let r of[2.7,6])t(new nd(1.2,1.8),9411227,e*(6.1+n*3),r,.1);for(let r of[4.35,5.35])t(new nd(.62,8.2),n,e*r,4.1,.3)}let r=new xl;r.moveTo(-6,0),r.lineTo(-6,9.6),r.lineTo(6,9.6),r.lineTo(6,0),r.lineTo(3.7,0),r.lineTo(3.7,3.6),r.absarc(0,3.6,3.7,0,Math.PI,!1),r.lineTo(-3.7,0),r.closePath(),t(new nd(8,8),0xa4abaa,0,3.6,-.3),t(new id(r,30),0xbcb9ac,0,0,.15);let i=new xl;i.moveTo(-6.7,0),i.lineTo(6.7,0),i.lineTo(0,3),t(new id(i),n,0,9.5,.35),t(new nd(4.6,8.4),0xb0afa5,0,14.4,-.1),t(new nd(5.3,.6),n,0,18.7);let a=new xl;a.moveTo(-2.7,0),a.lineTo(2.7,0),a.lineTo(0,5.4),t(new id(a),9742495,0,19),t(new Sc(1.8,40),4870740,0,15.9,.05),t(new Sc(1.58,40),0xf0eee4,0,15.9,.1),t(new nd(.26,.9).translate(0,.45,0).rotateZ(-1.9),3422524,0,15.9,.15),t(new nd(.18,1.3).translate(0,.65,0).rotateZ(1.2),3422524,0,15.9,.16);let o=new ws(oy(e),new os({vertexColors:!0,fog:!1}));return o.position.z=-72,o.scale.y=.78,o}();let t=[],n=(e,n,r,i,a=0)=>{t.push(xy(e.index?e.toNonIndexed().translate(r,i,a):e.translate(r,i,a),n))},r=y3(5),i=(e,t,i,a,o,s)=>{for(let c=0;c<e;c++)n(K(a*(.7+r()*.6),a*(.6+r()*.5),.5,12),o,(c/(e-1)-.5)*t,i+r()*a*.4,s)};if(e===`lane`){for(let[e,t,r,i,a]of[[-30,46,15,0xb4bfbd,-4],[28,50,17,0xb0bcb9,-4],[6,38,9.5,0xa5b3a8,-2]])n(K(t,r,1,40),i,e,0,a);i(46,76,5.2,1.7,0xa0aea3,-1.2),i(40,80,1.2,2.3,9412496,.4);let e=-8.4;n(new bc(3.4,11,1),0xa7a89e,e,5.5);for(let t of[-1,0,1])n(new bc(.7,.9,1.1),0xa7a89e,e+t*1.32,11.4);n(new Cc(1.55,6.4,4).rotateY(Math.PI/4).scale(1,1,.2),9805468,e,14.2,.1),n(new nd(.9,1.9),8620936,e,8.4,.6),n(new bc(7.4,5.4,.8),0xa19f94,-3.2,2.7);let t=new xl;t.moveTo(-4,0),t.lineTo(4,0),t.lineTo(3.4,2.6),t.lineTo(-4,2.6),n(new id(t),9739163,-3.2,5.4,.5)}else{for(let[e,t,r,i]of[[-26,44,15,0xb4bfbd],[30,46,17,0xb1bcba]])n(K(t,r,1,40),i,e,0,-4);for(let e=0;e<15;e++){let t=(e-7)*5.4+r()*2,i=11.6+r()*2.4;if(Math.abs(t)<7){r();continue}n(new bc(4.6,i,.5),0xaaaca6,t,i/2,-2);let a=new xl;a.moveTo(-2.6,0),a.lineTo(2.6,0),a.lineTo(0,1.7),n(new id(a),0x9ea5a7,t,i,-1.9),n(new bc(.6,1.6,.2),0xa5a29b,t+1.3,i+1.3,-1.95)}let e=new xl;e.moveTo(-34,0),e.lineTo(-34,10.6),e.lineTo(34,10.6),e.lineTo(34,0),e.closePath();for(let[t,n,r]of[[0,4.2,4.2],[-11,3.7,4.4],[11,3.7,4.4],[-21,3.7,4.4],[21,3.7,4.4]]){let i=new bl;i.moveTo(t-n,.01),i.lineTo(t-n,r),i.absarc(t,r,n,Math.PI,0,!0),i.lineTo(t+n,.01),i.closePath(),e.holes.push(i)}n(new id(e,24),0xa08b7f,0,0,.4),n(new nd(68,.55),0xb3aca0,0,10.7,.5),n(new nd(68,.3),9733499,0,9.9,.45);for(let[e,t,r]of[[0,4.2,4.2],[-11,3.7,4.4],[11,3.7,4.4]])n(new rd(t,t+.55,30,1,0,Math.PI),0xb3aca0,e,r,.5);for(let e of[-5.9,5.9])n(new nd(1.3,10.6),9929593,e,5.3,.48);for(let e of[-9.5,-20.3]){n(new nd(10.2,2.5),8361883,e,12.3,.3),n(new nd(10.2,.7),0xbfc3bd,e,12.7,.35);for(let t=0;t<6;t++)n(new nd(1.05,.55),7372677,e-4+t*1.6,12.7,.4)}}let a=new ws(oy(t),new os({vertexColors:!0,fog:!1}));return a.position.z=-76,a.scale.y=.8,a}var ax=0xc3cccf,ox=(e,t=()=>!0)=>(e.traverse(e=>{t(e)&&e.layers.enable(1)}),e),sx=W.lane.width*1.5,cx=-26,lx=new dr().makeScale(1,-1,1),ux=class{mesh;pond=new cr(256,384);from=new ep;was=new bi;reflections=1;constructor(e,t){this.mesh=new ws(new nd(sx*2,t-e,1,1).rotateX(-Math.PI/2).translate(0,0,(t+e)/2),new hd({uniforms:{grain:uy,pond:{value:this.pond.texture},seen:{value:new R},walked:{value:0},town:{value:0},wetness:{value:1},mist:{value:new bi(ax)}},vertexShader:`varying vec3 at; void main(){ vec4 w = modelMatrix * vec4(position, 1.); at = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`varying vec3 at; uniform sampler2D pond; uniform vec2 seen; uniform float walked, town, wetness; uniform vec3 mist; ${dy}
      float box(vec2 p, vec2 b){ vec2 d = abs(p) - b; return max(d.x, d.y); }
      void main(){
        vec2 p = vec2(at.x, at.z - walked); float s = -p.y, x = abs(p.x);
        vec3 E = normalize(cameraPosition - at);
        vec3 grit = texture2D(grain, p * vec2(.62, .91)).xyz - .5;
        float fine = fb(p * vec2(9., 26.)), damp = fb(p * vec2(1.1, .62));
        float wet = smoothstep(-.35, .55, damp + fine * .22);
        float aa = clamp(fwidth(x) * .6, .001, .13), az = clamp(fwidth(s) * .55, .002, 1.8);
        // Tarmac, darker where tyres run.
        float dirt = .92 + grit.x * .42 + fine * .22 + .1 * damp;
        float tracks = abs(abs(mod(p.x + 1., 2.) - 1.) - .52);
        vec3 c = vec3(.118, .124, .132) * dirt * (.92 + .08 * smoothstep(.04, .3, tracks));
        // Repairs: one in every other 17-unit stretch, laid square, with a tar seam. Never the colour or shape of anything she can pick up.
        float block = floor((s + 6.) / 17.); vec4 r = texelFetch(grain, ivec2(int(mod(block, 256.)), 29), 0);
        vec2 cut = vec2(p.x - (4.4 * r.x - 2.2), mod(s + 6., 17.) - (4. + 9. * r.y)); vec2 ext = vec2(.42 + .55 * r.w, .8 + 1.7 * r.z);
        float blur = max(aa, min(.2, az)) + .004, seam = box(cut, ext) + fine * .012;
        float has = step(.42, r.z), repair = has * (1. - smoothstep(-blur, blur, seam)), tar = has * (1. - smoothstep(.012, .03 + blur, abs(seam)));
        c *= 1. - repair * (.09 + .1 * r.y) - .22 * tar;
        // Gutter: water gathers and leaves a dark edge.
        float gutter = smoothstep(${(sx-.75).toFixed(2)}, ${sx.toFixed(2)}, x); c *= 1. - .34 * gutter;
        // The sky and the street, broken up by the grain.
        vec2 uv = gl_FragCoord.xy / seen; uv.y = 1. - uv.y;
        uv += (grit.xy + vec2(fine, damp)) * vec2(.010, .036) * (1.25 - .7 * wet);
        vec3 mirror = texture2D(pond, uv).rgb * .4;
        for (int i = 1; i <= 2; i++) { vec2 o = vec2(.003, .014) * float(i); mirror += .15 * (texture2D(pond, uv + o).rgb + texture2D(pond, uv - o).rgb); }
        float glance = pow(1. - E.y, 2.);
        float light = wetness * (.07 + .30 * glance + .13 * wet + .1 * gutter) * (1. - .4 * repair - .2 * tar);
        c = mix(c, mirror, light);
        // Lane lines: 100 mm wide, 2 m long, 4 m apart.
        float dash = abs(mod(s + 1.6, 6.) - 3.);
        float white = (1. - smoothstep(.052 - aa, .052 + aa, abs(x - 1.) + fine * .008)) * (1. - smoothstep(1. - az, 1. + az, dash));
        float worn = (.93 + .12 * grit.x - .30 * smoothstep(.2, .6, fine - grit.z * .4));
        c = mix(c, vec3(.80, .79, .74) * (.94 + .1 * grit.y), white * worn);
        // Double yellows in town, in lengths, with an end bar.
        float part = abs(mod(s, 46.) - 23.), two = abs(abs(x - ${(sx-.27).toFixed(2)}) - .075) - .034;
        float ends = max(abs(x - ${(sx-.27).toFixed(2)}) - .11, abs(part - 16.) - .04);
        float yellow = town * (1. - smoothstep(-aa, aa, min(max(two, part - 16.), ends) + fine * .008));
        c = mix(c, vec3(.74, .50, .11) * (.94 + .1 * grit.y), yellow * worn);
        // Cat's eyes, in every other gap between the lane lines.
        vec2 eye = vec2(x - 1., mod(s + 1.6, 12.) - 6.); float gone = 1. - smoothstep(18., 34., -at.z);
        c = mix(c, vec3(.062), gone * (1. - smoothstep(-aa, aa, box(eye, vec2(.052, .06)))));
        c = mix(c, vec3(.60, .64, .65), gone * (1. - smoothstep(-aa, aa, box(vec2(abs(eye.x) - .024, eye.y + .012), vec2(.011, .02)))));
        // A gully every 23, on alternate sides, and an iron cover now and then.
        float side = sign(p.x), n = floor((s + (side < 0. ? 0. : 11.5)) / 23.); vec2 g = vec2(x - ${(sx-.24).toFixed(2)}, mod(s + (side < 0. ? 0. : 11.5), 23.) - 9.);
        float grate = 1. - smoothstep(-aa, aa, box(g, vec2(.17, .26)));
        c = mix(c, mix(vec3(.018), vec3(.10, .098, .094), max(smoothstep(.3, .7, abs(fract(g.y * 13.) - .5) * 2.), step(.145, abs(g.x)))), grate * gone);
        vec2 lid = vec2(p.x - (mod(floor(s / 31.), 2.) * 3.4 - 1.72), mod(s, 31.) - 17.); float rl = length(lid);
        c = mix(c, vec3(.075, .073, .07) * (1. + .5 * step(.5, fract((lid.x + lid.y) * 9.)) * step(rl, .22)), gone * (1. - smoothstep(.28 - aa, .28 + aa, rl)));
        c *= 1. - .5 * gone * (1. - smoothstep(.012, .03 + aa, abs(rl - .28)));
        c *= 1. - .3 * smoothstep(${(sx-.16).toFixed(2)}, ${sx.toFixed(2)}, x);
        c = mix(c, mist, smoothstep(24., 86., distance(cameraPosition, at)));
        gl_FragColor = vec4(c, 1.);
        #include <colorspace_fragment>
      }`})),this.mesh.frustumCulled=!1,this.from.matrixAutoUpdate=this.from.matrixWorldAutoUpdate=!1,this.from.layers.set(1)}walk(e){this.mesh.material.uniforms.walked.value=e}town(e){this.mesh.material.uniforms.town.value=Number(e)}reflect(e,t,n){e.getDrawingBufferSize(this.mesh.material.uniforms.seen.value),n.updateMatrixWorld();let r=this.from;r.matrixWorld.copy(lx).multiply(n.matrixWorld).multiply(lx),r.matrixWorldInverse.copy(r.matrixWorld).invert(),r.projectionMatrix.copy(lx).multiply(n.projectionMatrix).multiply(lx),r.projectionMatrixInverse.copy(r.projectionMatrix).invert();let i=[],a=[];t.traverseVisible(e=>{e.userData.row?(i.push([e,e.count]),e.count=2):e.userData.traffic&&e.position.z<cx&&a.push(e)});for(let e of a)e.visible=!1;let o=e.getClearColor(this.was);e.setClearColor(ax),e.setRenderTarget(this.pond),e.clear(),e.setClearColor(o),this.reflections&&e.render(t,r),e.setRenderTarget(null);for(let[e,t]of i)e.count=t;for(let e of a)e.visible=!0}},dx=W.lane.width*1.5,fx={lane:e=>e?i8(`hthgwhch`,7):i8(`hghthwth`,23),shops:e=>function(e){let t=new B,n=o3(t),r=y3(41+e),{shops:i,length:a}=hv(e);C3(n,a,v3,9080696);let o=e?[`parapet`,`pair`,`pair`,`gable`,`parapet`,`pair`,`pair`,`gable`]:[`pair`,`pair`,`gable`,`parapet`,`pair`,`pair`,`parapet`,`gable`];i.forEach(({k:t,wide:r,tall:a,mid:s,awning:c,windows:l,door:u},d)=>{let f=o[d],[p,m]=h8[(f===`pair`&&o[d-1]===`pair`&&d%2!=+!!e?t-1:t)%h8.length],h=g8[t%g8.length],g=f===`pair`?i[(e?d%4==1:d%4==0)?d+1:d-1]:null,_=g?Math.max(a,g.tall)+.05:a+(f===`parapet`?.5:0);if(n(c3(_8,_,r),p,m,-1.5,_/2,s),g&&g.mid<s){let e=r+g.wide,t=s+r/2-e/2;S3(n,_,t,e,_8,1.35,p,m),x3(n,-1.1,_+.55,s-r/2,1.35,4)}if(f===`gable`&&(function(e,t,n,r,i,a,o,s){let c=new xl;c.moveTo(-r/2,0),c.lineTo(r/2,0),c.lineTo(0,a),c.closePath(),e(new Tu(c,{depth:i,bevelEnabled:!1}).rotateY(-Math.PI/2),o,s,0,t,n);let l=r/2+.14,u=a*(l/(r/2)),d=Math.atan2(u,l),f=Math.hypot(l,u);for(let r of[1,-1])e(c3(i+.3,.09,f),p3,J.slate,-i/2+.12,t+a-u/2+.05,n+r*l/2,0,r*d),e(c3(.07,.17,f),u3,J.plain,.24,t+a-u/2-.02,n+r*l/2,0,r*d)}(n,_,s,r,_8,1.45,p,m),n(new V(.24,.24,.08,20).rotateZ(Math.PI/2),u3,J.plain,.02,_+.55,s),n(new V(.18,.18,.1,20).rotateZ(Math.PI/2),m3,J.glass,.03,_+.55,s)),f===`parapet`){n(c3(.34,.13,r+.04),d3,J.stone,-.02,_+.04,s),n(c3(.2,.1,r),d3,J.stone,.04,_-.42,s),n(c3(_8,.1,r),6974828,J.plain,-1.7,_-.1,s),x3(n,-1.9,_-.2,s+r*.3,1.1,2);let e=new xl;e.moveTo(-.62,0),e.lineTo(.62,0),e.absarc(0,0,.62,0,Math.PI,!1),n(new Tu(e,{depth:.2,bevelEnabled:!1}).rotateY(Math.PI/2),p,m,-.12,_+.08,s)}n(l3(.04,_-2),f3,J.enamel,.06,2+(_-2)/2,s-r/2+.06),n(c3(.12,1.78,r-.16),h,J.timber,.02,.89,s);let v=s+.42,y=r-1.35;n(c3(.05,1.02,y),m3,J.glass,.075,1.02,v),n(c3(.09,.05,y),h,J.timber,.085,1.33,v);for(let e of[-.5,-.17,.17,.5])n(c3(.09,1.04,.045),h,J.timber,.085,1.02,v+e*y);n(c3(.07,.3,y-.1),h3,J.enamel,.07,.27,v),n(c3(.05,1.5,.66),h3,J.plain,.07,.8,u),n(c3(.05,1.42,.56),h,J.timber,.085,.76,u),n(c3(.05,.78,.38),m3,J.glass,.1,1.04,u),n(c3(.05,.03,.2),0xb8974a,J.enamel,.12,.6,u),n(c3(.3,.08,.72),d3,J.stone,.18,.03,u);for(let e of[-1,1])n(c3(.18,1.86,.15),h,J.timber,.07,.93,s+e*(r/2-.12)),n(c3(.24,.12,.21),u3,J.plain,.09,1.78,s+e*(r/2-.12));n(c3(.18,.3,r-.1),h,J.enamel,.08,1.9,s),n(c3(.3,.07,r),h,J.timber,.13,2.09,s);for(let e of[1.78,2.02])n(c3(.02,.02,r-.3),0xbfa05c,J.plain,.178,e,s);for(let e of l)b3(n,a-.85,e);if(c){let e=(r-.3)/10;for(let t=0;t<10;t++){let r=s+(t-4.5)*e,i=t%2?h:u3;n(c3(.95,.035,e),i,J.canvas,.54,1.74,r,-.42),n(new V(e/2,e/2,.025,10,1,!1,0,Math.PI).rotateX(Math.PI/2).rotateZ(-Math.PI/2).rotateY(Math.PI/2),i,J.canvas,.97,1.5,r),n(c3(.025,.09,e),i,J.canvas,.97,1.53,r)}}});let s=-(a-mv)-mv/2;for(let e of[-1,1])n(c3(.28,1.75,1.15),9722186,J.brick,-.14,.87,s+e*1.72),n(c3(.4,.1,1.2),d3,J.stone,-.14,1.79,s+e*1.72),n(c3(.42,2.05,.42),9065538,J.brick,-.14,1.02,s+e*1.12),n(c3(.52,.12,.52),d3,J.stone,-.14,2.1,s+e*1.12);for(let e of[-1,1]){n(c3(.08,1.6,.86),4743763,J.timber,-.14,.86,s+e*.45);for(let t of[.4,1.35])n(c3(.1,.09,.8),3953735,J.timber,-.1,t,s+e*.45)}E3(n,-2.4,s+.3,1.25,r);for(let e=0;e<6;e++)n(T3(.36,r),5663553,J.leaves,-.55,1.75+r()*.25,s+2-e*.75);{let n=t,r=i,a=e?-1:1,o=(e,t,r,i,a)=>{let o=fy(Y(e,t),d8[t]??J.plain);o.position.set(r,i,a),n.add(o)},s=(e,t,n,r,i,a,s)=>o(new bc(e,t,n),r,i,a,s);r.filter(e=>e.awning).forEach(({mid:e,wide:t},n)=>{let r=n=>e+a*(t/2-n),i=m8[(n+(a<0?3:0))%m8.length],c=r(.6);o(q(a8(0,0,0),a8(1.25,0,0),.025),o8,.03,3.12,c),o(new V(.44,.44,.06,28).rotateX(Math.PI/2),s8,.8,2.62,c),o(new od(.44,.035,6,28),o8,.8,2.62,c);for(let e of i.shapes())o(ay(e,.12,.008).scale(.92,.92,1),i.color,.8,2.62,c);if(n===0)for(let e=0;e<3;e++){let t=r(.45+e*.62),n=[0xd98a3a,8364108,0xe0c04f][e];o(new bc(.62,.2,.54).rotateZ(-.35),c8,.62,.5,t),s(.4,.4,.5,c8,.5,.2,t);for(let e=0;e<3;e++)for(let r=0;r<3;r++)o(K(.085,.085,.085,7),n,.44+e*.18,.67-e*.066,t-.17+r*.17)}if(n===1){let e=r(.95);o(new V(.34,.34,.05,16),s8,.7,.72,e),o(q(a8(0,0,0),a8(0,.7,0),.035),o8,.7,0,e);for(let t of[-1,1]){s(.34,.05,.34,6127498,.7,.44,e+t*.52),s(.34,.42,.05,6127498,.7,.68,e+t*.69);for(let n of[-.14,.14])o(q(a8(0,0,0),a8(0,.42,0),.02),o8,.7+n,0,e+t*.52)}}if(n===2){let e=r(1.35);for(let[t,n]of[[.42,.44],[.58,.44],[.74,.44],[.32,.68],[.3,.84]])s(n>.5?.04:.13,n>.5?.12:.04,1.4,c8,t,n,e);for(let t of[-.55,.55])s(.5,.05,.06,o8,.56,.4,e+t),s(.06,.4,.06,o8,.34,.2,e+t),s(.06,.4,.06,o8,.78,.2,e+t);o(new V(.22,.19,.72,16),4147788,.6,.36,r(.3)),o(new V(.24,.24,.07,16),3094072,.6,.75,r(.3))}if(n===3){let e=r(.5);o(new V(.25,.25,1.25,20),l8,.5,.68,e),o(K(.29,.13,.29,18),l8,.5,1.34,e),o(new V(.27,.27,.12,20),2830131,.5,.06,e),s(.03,.05,.24,2830131,.75,1.1,e),s(.3,.05,.03,2830131,.5,1.1,e+a*.255)}if(n%2==0){let e=r(0);o(new V(.035,.06,4,10),o8,.3,2,e),o(q(a8(0,0,0),a8(.62,0,0),.025),o8,.3,3.8,e),o(new V(.17,.1,.32,12),0xf3ecd2,.3,4.1,e),o(new Cc(.23,.16,12),o8,.3,4.34,e),o(K(.24,.2,.24,12),u8,.8200000000000001,3.48,e);for(let t=0;t<7;t++)o(K(.065,.065,.065,7),[0xc77d9a,0xe6c94f,0xf0ead8][t%3],.8200000000000001+.2*Math.cos(t*.9),3.54+.07*Math.sin(t*2.3),e+.2*Math.sin(t*.9))}})}let c=by(t).children[0];return{shape:c.geometry,material:c.material,length:a}}(e?0:3),civic:e=>function(e){let t=new B,n=o3(t),r=y3(90+e),i=(e,n,r,i,a,o=0)=>{let s=fy(Y(e,n),nx[n]??J.plain);return s.position.set(r,i,a),s.rotation.y=o,t.add(s),s},a=(e,t,n,r,a,o,s)=>i(new bc(e,t,n),s,r,a,o),o=(e,t,n,r)=>{for(let n=0;n<4;n++)a(.95-n*.2,.13,t+.5-n*.12,(.95-n*.2)/2,.065+n*.13,e,n%2?x8:b8);for(let o=0;o<r;o++){let s=e+(o/(r-1)-.5)*(t-.4);i(new V(.14,.18,n,18),b8,.3,.52+n/2,s),a(.46,.12,.46,.3,.56,s,b8),a(.44,.1,.44,.3,.42+n,s,b8),a(.5,.08,.5,.3,.51+n,s,x8)}a(.8,.34,t+.2,.16,.74+n,e,b8),a(.92,.08,t+.34,.18,.94+n,e,x8);let o=new xl,s=new xl,c=t/2+.2;o.moveTo(-c,0),o.lineTo(c,0),o.lineTo(0,t*.24),o.closePath(),s.moveTo(-c+.45,.1),s.lineTo(c-.45,.1),s.lineTo(0,t*.24-.12),s.closePath(),i(new Tu(o,{depth:.6,bevelEnabled:!1}).rotateY(Math.PI/2),b8,-.08,.98+n,e),i(new id(s).rotateY(Math.PI/2),x8,.535,.98+n,e),a(.12,1.75,.95,.06,1.4,e,C8)},s=(e,t,r,i)=>b3(n,e,t,i,r,b8),c=(e,t,n)=>{a(.22,.26,e-t,n,.13,(e+t)/2,x8);for(let r of[.42,1.06])a(.04,.04,e-t,n,r,(e+t)/2,w8);for(let r=e-.1;r>t;r-=.2)i(new V(.018,.018,.98,5),w8,n,.72,r),i(new Cc(.034,.1,5),w8,n,1.25,r)},l=0,u=e?[2,3,1]:[0,3,1];C3(n,u.reduce((e,t)=>e+tx[t],0),0xaba693,8688746);for(let e of u){let t=tx[e],u=[5.6,4.3,4.9,0][e],d=l-t/2,f=y8[e];if(e===3){a(9,.1,t-.1,-4.6,.04,d,8097624),a(1.5,.12,2.6,-.62,.05,d,0xaba693),a(6,.13,1.1,-3.5,.05,d,0xaba693),c(l-.15,d+1.35,-.12),c(d-1.35,l-t+.15,-.12);for(let e of[-1,1]){a(.32,1.35,.32,-.12,.67,d+e*1.3,y8[0]),a(.42,.1,.42,-.12,1.39,d+e*1.3,b8),i(K(.15,.15,.15,14),b8,-.12,1.58,d+e*1.3);for(let t=0;t<3;t++)i(T3(.55,r,1),T8,-1.2,.5,d+e*(2.5+t*.95))}a(1.1,1.05,1.1,-.9,.52,d,y8[0]),a(1.25,.12,1.25,-.9,1.08,d,b8),a(1.3,.16,1.3,-.9,.1,d,x8),i(new V(.2,.34,.95,16),E8,-.9,1.6,d),i(K(.27,.36,.22,16),E8,-.9,2.2,d),i(K(.17,.19,.17,16),E8,-.9,2.7,d);for(let e of[-1,1])i(q(v8(0,2.34,e*.23),v8(.1,1.98,e*.31),.07),E8,-.9,0,d),i(q(v8(.1,1.98,e*.31),v8(.36,2.06,e*.13),.065),E8,-.9,0,d),i(new bc(.26,.04,.2).rotateX(e*.2).rotateZ(.5),E8,-.52,2.13,d+e*.1);i(K(.09,.09,.15,12),9278875,-.9,2.97,d),i(K(.055,.06,.055,10),8029066,-.9,3.08,d+.11),E3(n,-4.6,d+2.6,1.5,r),E3(n,-5.4,d-2.4,1.7,r,!0),E3(n,-9,d,1.9,r,!0)}else{if(a(3,u,t,-1.5,u/2,d,f),a(.16,.5,t+.04,.02,.25,d,x8),e!==1){a(3.3,.2,t+.1,-1.5,u+.08,d,b8),a(.16,.1,t,.03,u*.56,d,b8);for(let e=0,n=Math.round(t/.3);e<n;e++)a(.12,.09,.12,.1,u-.08,l-(e+.5)*(t/n),b8)}if(e!==1)for(let e of[-1,1])for(let n=0;n<9;n++)a(.08,.4,n%2?.3:.44,.02,.72+n*.5,d+e*(t/2-(n%2?.15:.22)),b8);if(e===0){for(let e of[-1,1])for(let t of[1.6,4.2])s(t,d+e*2.45,1.15,.62);for(let e of[-1,0,1])s(4.2,d+e*1.1,.95,.6);o(d,3.4,2.1,4),a(1.5,1.6,1.5,-1.1,u+.9,d,f),a(1.72,.14,1.72,-1.1,u+1.72,d,b8),i(new ad(.86,20,10,0,Math.PI*2,0,Math.PI/2).scale(1,1.05,1),S8,-1.1,u+1.78,d),i(new V(.14,.17,.42,10),b8,-1.1,u+2.8,d),i(new Cc(.2,.36,10),S8,-1.1,u+3.18,d),rx(i,.52,-.34,u+.9,d,4,10);for(let e of[1,-1]){let t=new B;rx((e,n,r,i,a)=>{let o=Y(e,n);return o.position.set(r,i,a),t.add(o),o},.52,0,0,0,e>0?9:2,e>0?35:50);for(let n of t.children)i(n.geometry.clone().translate(n.position.x,n.position.y,n.position.z).rotateY(-e*Math.PI/2),n.material.color.getHex(),-1.1,u+.9,d+e*.77)}}if(e===1){for(let e of[1.45,3.35])for(let t=0;t<5;t++)e<2&&t===2||s(e,d+(t-2)*1.2,.92,.72);a(.12,1.85,1,.06,1,d,5269084),a(.9,.1,1.7,.42,2.08,d,x8),a(.5,.12,1.5,.26,.06,d,b8),a(3.2,.12,t+.06,-1.5,u+.04,d,x8);for(let e of[-1,1])i(new V(.24,.17,.5,14),x8,.42,.25,d+e*1.05),i(T3(.34,r,1.1),T8,.42,.8,d+e*1.05);x3(n,-2,u,d-1.6,1,2,9262915)}if(e===2){o(d,4.2,1.9,5);for(let e of[-1.6,-.55,.55,1.6])s(4.15,d+e,.72,.5);S3(n,u+.18,d,t-.1,3,.9,f,J.stone,S8)}}if(e!==1){let t=l-.05;i(new V(.04,.07,3.6,10),w8,.36,1.8,t),i(new V(.1,.12,.5,10),w8,.36,.25,t),i(K(.2,.22,.2,14),0xf3ecd2,.36,3.75,t),i(new V(.05,.16,.12,12),w8,.36,3.98,t),i(q(v8(0,0,0),v8(.64,0,0),.025),w8,.36,3.32,t),i(G(.5,.72,.03,.01),e%2?4156326:0xf0ead8,.72,2.95,t)}l-=t}let d=by(t).children[0];return{shape:d.geometry,material:d.material,length:-l}}(e?0:2)},px={width:2,lift:1.2,turn:.2,lane:{x:-3.75,y:0,scale:1},town:{x:-3.69,y:.6,scale:.625}},mx=W.lane.width,hx=mx*1.5,gx=.09,_x=W.hunter,vx=e=>e===`lane`?e6:1.8,yx=Z(.06,1.28,1.54),bx=.5,xx=.44,Sx=.8,Cx=.25,wx=.6,Tx=.9,Ex=2.5,e5=.9,t5=.6,n5=Z(0,0,1),r5=0x9aa3a4,i5=2830131,a5=4936276,o5=[[.16,1.55],[-.14,1.15],[-.62,.9],[.52,.8],[.42,.28]],s5=[[-.35,.1],[.32,-.12],[.12,.35],[-.22,.62],[.05,-.25]],c5=class{signs;root=new B;looks={};slots;road=`lane`;rings={};ring=new B;ringX=0;wheel=C4(t3());trap=C4([...hb().map(e=>(e.geometry.translate(0,0,.44).rotateX(-.72).translate(0,.02,-.44),e)),$(q(Z(.24,0,.26),Z(.2,.56,.2),.028),p6),$(new V(.29,.22,.03,26).translate(0,.02,-.02),m6),...a3(Tb(),0,.29,.02,.62)]);box=C4(hb());line=new ws;shadows=[wy(.8,.8,.3),wy(1.2,1.1,.35)];aim=new wb(new bc(.07,.07,1),new os({color:0xc8202b}),48);smoke=new wb(K(1,1,1,14),_y(0xffffff),24,0xf0ead8);spots=new wb(new Sc(1,18),new os({color:0xffffff}),40,i5);wheels=new Map;said=new Set;clouds=[];dents=[];holed=new Map;seen=null;flying=null;constructor(e){this.signs=e,this.slots=[0].map(()=>{let e=this.look(`lane`),t=new B,n=new B,r=wy(.95,.85,.35),i=e=>{let t=new ws(e.geometry,e.material);return t.frustumCulled=!1,t.updateMorphTargets(),n.add(t),t},a={root:t,turn:n,hiding:i(e.hiding),out:i(e.out),floored:i(e.floored),remains:i(e.remains),shadow:r};return r.position.y=.012,t.add(n,r),this.root.add(t),a}),this.line.material=_y(0xf6f5ef),this.line.frustumCulled=!1,this.line.visible=!1,this.root.add(this.ring,this.wheel,this.trap,this.box,this.line,...this.shadows,this.aim.mesh,this.smoke.mesh,this.spots.mesh);for(let e of[!0,!1])this.ringFor(1,e)}look(e){return this.looks[e]??={hiding:C4(sb(e),sb(e,-1),sb(e,1)),out:C4(cb(e,`aim`),cb(e,`string`),cb(e,`look`),function(e){let t=()=>ob(`rest`).map(e=>(e.geometry.scale(.6,1,.2),e));return e===`lane`?[...t(),$(tb(.3,.36,.34,2.05),g6),$(new od(.31,.035,8,24).rotateX(Math.PI/2).translate(0,1.95,0),_6),...fb(2.45,1)]:e===`shops`?[...t(),$(tb(.38,.38,.32,1.62),b6),$(tb(.41,.41,.3,.46),S6),$(new od(.375,.03,8,26).rotateX(Math.PI/2).translate(0,1.6,0),x6),...pb(1.62)]:sb(e)}(e)),floored:C4(lb(e,0),lb(e,1)),remains:C4(e===`lane`?[...fb(0,.86).map(e=>(e.geometry.scale(1.05,.72,1.05).translate(1.05,.42,-.75),e)),...a3([$(tb(.31,.36,-.3,.3),g6),$(tb(.27,.27,.27,.31),_6)],-.62,.34,.1,1,1.45,.5),...a3(ab(),-.5,.06,.7,1,0,2.2)]:e===`shops`?[...a3(pb(0),.75,.16,.45,1,.3),...a3([$(tb(.38,.38,-.3,.3),b6),$(tb(.34,.34,.27,.31),h6),$(tb(.41,.41,-.32,-.18),S6)],-.68,.4,0,1,1.45,.4),...a3(ab(),-.5,.06,.8,1,0,2.2)]:[...mb().map(e=>(e.geometry.scale(1.15,.35,1.1).translate(0,0,-.5),e)),...a3(ab(C6),-.6,.06,.6,1,0,2.2)])}}ringFor(e,t){let n=`${e}${t}`;return this.rings[n]||this.ring.add(this.rings[n]=function(e,t){let n=.98+.42*e,r=[],i=[],a=[],o=(e,t,n,o,s=e)=>{let c=e.toNonIndexed().getAttribute(`position`),l=s.toNonIndexed().getAttribute(`position`),u=new bi(n);for(let e=0;e<c.count;e++)r.push(c.getX(e),t,-c.getY(e)),i.push(l.getX(e),t,-l.getY(e)),a.push(u.r,u.g,u.b,o)},s=0xc8202b,c=(e,t)=>new rd(e-t,e,48).scale(1,n,1);t&&o(new Sc(.97,48).scale(1,n,1),.013,m6,.5),o(c(.97,t?.17:.07),.015,s,t?1:.75),t&&o(c(.1,.09),.017,s,.9,c(.9,.09));for(let[e,r]of[[1,0],[-1,0],[0,1],[0,-1]])o(new nd(e?.3:.09,e?.09:.3).translate(e*.85,r*(.97*n-.12),0),.019,s,t?1:.75);let l=new xo().setAttribute(`position`,new oo(r,3)).setAttribute(`color`,new oo(a,4));l.morphAttributes.position=[new oo(i,3)];let u=new ws(l,gb);return u.renderOrder=1,u.frustumCulled=!1,u.updateMorphTargets(),u.userData={x:.97,z:.97*n},u}(e,t)),this.rings[n]}dress(e){if(e===this.road)return;this.road=e;let t=this.look(e);for(let e of this.slots)for(let n of[`hiding`,`out`,`floored`,`remains`])e[n].geometry=t[n].geometry,e[n].updateMorphTargets()}hide(){this.root.visible=!1}reset(){this.wheels.clear(),this.said.clear(),this.holed.clear(),this.clouds=[],this.dents=[],this.seen=this.flying=null,this.ringX=0,this.hide()}bang(e,t,n=e.lane){let r=this.reach(),i=e.at-t.walked,a=Math.atan2(t.x-e.side*r,i),o=vx(this.road),s=(this.road===`civic`?1.8:1.3)*o,c=2.2*o/e6;if(this.clouds.push({x:e.side*r+Math.sin(a)*c,y:gx+s,at:e.at-Math.cos(a)*c,born:t.clock,dust:!1}),e.result!==`miss`)return null;this.clouds.push({x:n*mx,y:.2,at:t.walked,born:t.clock,dust:!0}),this.dents.push({x:n*mx,at:t.walked}),this.dents=this.dents.slice(-3);let l=this.signs.map((e,t)=>({i:t,d:-e.position.z})).filter(e=>e.d>4&&e.d<24).sort((e,t)=>e.d-t.d)[0];return l?(this.holed.set(l.i,-l.d),l.i):null}trapped(e){this.drop(`over`,e)}drop(e,t){this.flying={how:e,born:t.clock,side:this.seen?.lane??(t.lane||1),size:Math.min(mx*.95,Math.max(this.seen?.size??0,1.55*t.scale)),from:null},this.seen=null}covers(e){let t=this.flying;return t?.how===`over`&&e-t.born<.6}launch(e,t,n){this.wheels.set(e.id,{from:t,walked:n})}reach(){return hx+(this.road===`lane`?1.1:.85)}draw(e,t,n,r,i=()=>{}){this.root.visible=!0;let a=e.hunters.filter(t=>t.here!==null&&t.at-e.walked<60&&t.at-e.walked>-_x.leaves).slice(0,1);this.wheel.visible=this.shadows[0].visible=!1,this.slots.forEach((t,o)=>{t.root.visible=!!a[o],a[o]&&this.pose(t,a[o],e,n,r,i)}),this.follow(a,e,t,n),this.setTrap(e,r),this.throwBox(e,n),this.marks(e,n)}pose(e,t,n,r,i,a){let o=t.at-n.walked,s=t.side*.6,c=vx(this.road),{turn:l}=e,u=r?1:Q(t.here??0,0,Tx);u>0&&u<1&&!this.said.has(`${t.id}`)&&(this.said.add(`${t.id}`),a(this.road===`lane`?`leaves`:`scrape`,.5,s));let d=this.reach()+Ex*(1-r3(u)),f=t.side*n.x-d,p=Math.atan2(f,Math.max(2,o));e.root.position.set(t.side*d,gx-(this.road===`lane`&&!r?3*(1-r3(Q(t.here??0,0,.3))):0),-o),e.root.scale.set(c*t.side,c,c),e.shadow.visible=i&&o<32,l.position.set(0,0,0),l.rotation.set(0,0,0);for(let t of[`hiding`,`out`,`floored`,`remains`])e[t].visible=!1;if(t.wheel!==null&&!this.wheels.has(t.id)&&this.wheels.set(t.id,{from:.87*n.scale+1.4,walked:n.walked}),this.roll(t,n,d,r,a),t.state===`floored`){this.undress(e,r?4:t.time);return}let m=t.time,h=Q(m,0,Cx),g=0,_=0;if(t.state===`hiding`)g=1;else if(t.state===`aiming`&&!t.result)g=r?1-h:1-(1+2.7*(h-1)**3+1.7*(h-1)**2);else if(t.state===`done`){let e=t.trick===`trap`||!t.result?0:t.result===`hit`?.9:1.4;g=r3(Q(m,e,e+.25)),t.result===`miss`&&(_=r3(Q(m,.35,.6))*(1-r3(Q(m,1.15,1.35)))),t.result===`hit`&&!r&&(l.position.y=.07*Math.abs(Math.sin(Q(m,.15,.8)*Math.PI*3)))}if(g>=1){let t=e.hiding,n=mn.clamp(p/.45,-1,1);t.visible=!0,t.morphTargetInfluences[0]=Math.max(0,-n),t.morphTargetInfluences[1]=Math.max(0,n),!r&&u>0&&u<1&&(l.position.y=.09*Math.abs(Math.sin(u*Math.PI*7)),l.rotation.z=.09*Math.sin(u*Math.PI*7));return}let v=e.out,y=v.morphTargetInfluences;v.visible=!0,y[0]=t.trick===`trap`?1-g:0,y[1]=_*(1-g),y[2]=g,l.rotation.y=p*(1-Math.max(0,g)),t.result&&t.state!==`locked`&&!r&&(l.rotation.x=-.15*Q(m,0,.05)*(1-r3(Q(m,.05,.35))))}undress(e,t){let{floored:n,remains:r}=e,i=Q(t,0,.5),a=Q(t,0,.15);n.visible=r.visible=!0,n.position.y=1.2/vx(this.road)*4*i*(1-i),n.morphTargetInfluences[0]=r3(Q(t,.5,.9));let o=e6/vx(this.road),s=o*(.35+.65*(1-(1-a)**2));r.scale.set(s,o,s),r.position.y=.45*Math.sin(Math.PI*Q(t,0,.4))}roll(e,t,n,r,i){let a=this.wheels.get(e.id);if(!a)return;let o=e.state===`floored`?0:e.wheel??0,s=1-Math.min(1,o/.8),c=e.state===`floored`?r?4:e.time:0;if(s<=0||r&&c===0)return;let l=e.side*mx,u=t.walked-a.walked-a.from,d=e.at-t.walked,f=e.side*(n-.75),p=-d+.75*vx(this.road)/e6,m=s*3,h=Math.min(2,Math.floor(m)),g=[1.2,.8,.55][h]*4*(m-h)*(1-(m-h)),_=Q(c,0,.9),v=.3*Math.sin(_*Math.PI),y=_*Math.PI*2,b=r3(Q(c,.75,1.2)),x=i3(l,f,s**1.25)+e.side*v*Math.sin(y),S=i3(u,p,s)+v*Math.cos(y),C=Math.abs(x)>hx?gx:0;this.wheel.visible=this.shadows[0].visible=!0,this.wheel.position.set(x,C+i3(.36,.15,b)+g,S),this.wheel.rotation.set(-s*14-_*6,-e.side*(.5*s+_*Math.PI*2*(1-b)),Math.PI/2*b,`YZX`),this.shadows[0].position.set(x,C+.012,S);for(let t of[.53,.27])o>0&&o<=t&&o+.1>t&&!this.said.has(`${e.id} ${t}`)&&(this.said.add(`${e.id} ${t}`),i(`tyre`,.3,e.side*.4))}follow(e,t,n,r){let i=e.find(e=>e.trick===`shot`&&(e.state===`aiming`||e.state===`locked`)),a=mn.clamp(t.size,1,5);for(let e of Object.values(this.rings))e.visible=!1;if(this.aim.begin(),!i){this.ringX=t.x,this.aim.end();return}let o=i.state===`locked`,s=o?i.lane*mx:r?t.lane*mx:t.x;this.ringX=r?s:i3(s,this.ringX,Math.exp(-n/(o?.03:.15)));let c=this.ringFor(a,o);c.visible=!0,c.position.x=this.ringX,c.morphTargetInfluences[0]=o?1-Q(i.time,0,t.lock):0,(o||i.time>=Cx)&&this.sightLine(this.slots[e.indexOf(i)],c,o),this.aim.end()}from=Z(0,0,0);to=Z(0,0,0);along=Z(0,0,0);way=new hn;thick=Z(1,1,1);sightLine(e,t,n){let{from:r,to:i,along:a,way:o,thick:s,m:c}=this,{x:l,z:u}=t.userData;e.turn.updateWorldMatrix(!0,!1),e.turn.localToWorld(r.copy(yx).setY(yx.y+(this.road===`civic`?bx:0)));let d=r.x-t.position.x,f=r.z,p=1/Math.hypot(d/l,f/u);i.set(t.position.x+d*p,.03,f*p);let m=a.subVectors(r,i).length();a.divideScalar(m),o.setFromUnitVectors(n5,a);for(let e=0;e<m;e+=n?m:Sx){let t=n?m:Math.min(xx,m-e);this.aim.place(c.compose(r.copy(i).addScaledVector(a,e+t/2),o,s.set(1,1,t)))}}setTrap(e,t){let n=e.items.find(e=>e.kind===`trap`&&e.d>-8);if(this.trap.visible=this.shadows[1].visible=!!n,this.line.visible=!1,!n){this.seen&&this.seen.d<4&&this.seen.d>-.5&&this.drop(e.hunters.some(t=>t.trick===`trap`&&t.state===`floored`&&Math.abs(t.at-_x.string-e.walked-this.seen.d)<2)?`bread`:`nothing`,e),this.seen=null;return}if(this.seen?.id!==n.id){this.seen={id:n.id,lane:n.lane,d:n.d,size:mn.clamp(1.5*e.scale,1.25,mx*.9)};let{size:t}=this.seen,r=vx(this.road),i=gx+(this.road===`civic`?1.4:.9)*r;this.line.geometry.dispose(),this.line.geometry=function(e,t){let n=e.clone().lerp(t,.5);return n.y=Math.min(e.y,t.y)*.35+.04,$(new sd(new gl(e,n,t),20,.018,6),m6)}(Z(.2*t,.5*t,.2*t),Z(n.lane*(this.reach()-(this.road===`civic`?.1:.35)*r-mx),i,.25*r-_x.string)).geometry}let{size:r}=this.seen;this.seen.d=n.d,this.trap.position.set(n.lane*mx,0,-n.d),this.trap.scale.setScalar(r),this.shadows[1].position.set(n.lane*mx,.012,-n.d-.1),this.shadows[1].scale.set(1.25*r,1,1.2*r),this.shadows[1].visible=t;let i=e.hunters.find(t=>t.trick===`trap`&&Math.abs(t.at-_x.string-e.walked-n.d)<2);this.line.visible=!!i&&(i.here??0)>=Tx&&(i.state===`hiding`||i.state===`aiming`),this.line.position.copy(this.trap.position)}throwBox(e,t){let n=this.flying,r=this.box;if(r.visible=!!n,!n)return;let i=e.clock-n.born,a=n.how===`over`?wx:n.how===`nothing`?.35:0,o=a+(t?.01:.65),s=n.how===`over`?-.32*e.scale:-(.87*e.scale+.45*n.size);if(r.scale.setScalar(n.size),i<a){let a=Q(i,0,.15)**2,o=n.how===`over`?.55*e.scale:0,c=t||i<.15?0:Math.sin(i*22);r.position.set(n.how===`over`?e.x:n.side*mx,i3(.7*n.size,o,a)+.03*Math.abs(c),s),r.rotation.set(-.5*(1-a),0,.05*c);return}n.from??={x:r.visible&&n.how!==`bread`?r.position.x:n.side*mx,walked:e.walked};let c=Q(i,a,o),l=n.side*(hx+1.2);r.position.set(i3(n.from.x,l,c),i3(n.how===`over`?.55*e.scale:0,gx,c)+6.8*c*(1-c),s-1.6*c+e.walked-n.from.walked),r.rotation.set(-Math.PI*2*c,.5*c,-n.side*.9*Math.sin(c*Math.PI)),r.position.z>9&&(this.flying=null)}m=new dr;marks(e,t){let{smoke:n,spots:r,m:i}=this;n.begin(),r.begin(),this.clouds=this.clouds.filter(t=>e.clock-t.born<(t.dust?t5:e5));for(let r of this.clouds){let i=(e.clock-r.born)/(r.dust?t5:e5),a=r.dust?5:4,o=t?1:1-(1-Math.min(1,i*3))**2;for(let s=0;s<a;s++){let a=s*2.4+.6,c=(r.dust?.32:.34)*o*(.6+s%3*.3),l=(r.dust?.17:.42)*(.75+s*2%3*.18)*(.55+.45*o)*(1-Q(i,.45,1)**2);n.put(r.x+c*Math.cos(a),r.y+c*.7*Math.sin(a)+(t?0:(r.dust?.5:.7)*i),e.walked-r.at+.1*s,l,0,0,0,r.dust?0xc4c4b6:0xf0ead8)}}this.dents=this.dents.filter(t=>e.walked-t.at<8);for(let t of this.dents)for(let[n,i]of s5)r.put(t.x+n,.02,e.walked-t.at+i,.075,-Math.PI/2,0,0,a5);for(let[e,t]of this.holed){let n=this.signs[e],{z:a}=n.position;if(a<t-40)this.holed.delete(e);else if(this.holed.set(e,a),n.updateMatrix(),n.visible)for(let[e,t]of o5)for(let[a,o,s]of[[.14,.1,r5],[.085,.115,i5]])r.place(i.makeScale(a,a,1).setPosition(e,px.lift+t,o).premultiply(n.matrix),s)}n.end(),r.end()}},l5={stop:.15,slow:.75,rate:.3,sign:2,apart:1.5},u5=e=>e<l5.stop?0:e<l5.slow?(e-l5.stop)*l5.rate:(l5.slow-l5.stop)*l5.rate+e-l5.slow,d5=l5.slow-u5(l5.slow),f5=class{time=1/0;stopped=1/0;start(e){return this.time=0,e||this.stopped<l5.apart?!1:(this.stopped=0,!0)}reset(){this.time=this.stopped=1/0}get telling(){return this.time<l5.sign}get slowed(){return this.stopped<l5.slow}advance(e){if(this.time+=e,this.stopped===1/0)return e;let t=this.stopped;return this.stopped+=e,u5(this.stopped)-u5(t)}},p5=l2.car,m5={paint:6970019,dark:5523338,cream:0xefe6cf,floor:9146258,seat:4161414},h5=[{skin:0xf0c9ad,top:0xb7d3c8,hair:0xd9d6cf,bun:!0},{skin:9067068,top:0xe0a33a,hair:2366488},{skin:0xc98f66,top:5999536,hair:2892060,hat:`beanie`,hatColor:0xd98a4a},{skin:0xe8bd9c,top:8034908,hair:9067062,beard:!0},{skin:7226670,top:0xe6d9b8,hair:1906453,shades:!0},{skin:0xf0c9ad,top:0xc77d9a,hair:0xb5652e,bun:!0},{skin:0xd8a27e,top:5595243,hair:0x9a9a96,hat:`flat`,hatColor:7170652},{skin:0xc08a60,top:5217674,hair:3352095}],g5=e=>[e%2?.42:-.42,1.52,1.45-Math.floor(e/2)*1.08],_5=W.passengers,v5=3,y5=.36,b5=.42,x5=.012,S5=[5595243,5069419,9272170,5919560,4608095,4015700],C5=[9,-7,13,-11,5,-6],w5=4,T5=5,E5={[-1]:[[.36,.19,`above`],[.8,.2,`above`],[.17,.35,`above`],[.82,.48,`beside`],[.55,.36,`above`],[.78,.76,`beside`]],0:[[.23,.22,`above`],[.75,.2,`above`],[.2,.49,`beside`],[.8,.46,`beside`],[.49,.35,`above`],[.8,.75,`beside`]],1:[[.2,.2,`above`],[.64,.19,`above`],[.18,.48,`beside`],[.83,.35,`above`],[.45,.36,`above`],[.22,.76,`beside`]]},e7=(e,t,n)=>Math.min(1,Math.max(0,(e-t)/(n-t))),t7=mn.lerp,n7=e=>e*e*(3-2*e);function r7(e,t,n,r=0,i=0){let a=new B,o=(e,t)=>a.add(Y(e,t));for(let t of y4(0,.03,.2,{...e,loose:!0}))a.add(t);o(K(.2,.14,.15,14).translate(0,.74,0),t),o(K(.042,.05,.02,12).translate(0,1.255,.165),5910314),o(K(.036,.026,.03,10).translate(0,1.31,.17),new bi(e.skin).multiplyScalar(.72).getHex());for(let n of[-1,1]){let a=n<0?r:0,s=Z(n*.6,1.44-a,.04-i),c=Z(n*(.42+a*.2),1.16-a*.3,.02-i*.4),l=Z(n*.27,.46,.03),u=Z(n*.4,.12,.02);o(q(Z(n*.2,1.09,0),c,.055),e.top),o(q(c,s,.05),e.top),o(K(.075,.08,.03,12).translate(s.x,s.y+.03,s.z+.06),e.skin);for(let t=0;t<5;t++){let r=(t-2)*.36*(t===(n>0?0:4)?1.35:1)-n*.2;o(q(Z(s.x,s.y+.05,s.z+.06),Z(s.x+Math.sin(r)*.15,s.y+.05+Math.cos(r)*.15,s.z+.06),.019),e.skin)}o(q(Z(n*.1,.72,0),l,.088),t),o(q(l,u,.07),t),o(K(.075,.13,.06,12).rotateZ(n*.9).translate(u.x+n*.06,u.y-.02,.05),2830131)}return n&&o(q(Z(.63,0,.06-i),Z(.61,1.9,.06-i),.032),0xe8c24a),by(a).children[0].geometry.translate(0,-.85,0)}function i7(e){let t=e.getAttribute(`position`),n=e.morphAttributes.position[1],r=new Set,i=new z,a=new z;for(let e=0;e<24;e++)for(let o of[-1.5,-.4,.4,1.5])for(let s of[t,n]){i.set(Math.cos(e*Math.PI/12),Math.sin(e*Math.PI/12),o);let n=-1/0,c=0;for(let e=0;e<t.count;e++){let t=a.fromBufferAttribute(s,e).dot(i);t>n&&(n=t,c=e)}r.add(c)}return[...r].map(e=>({held:new z().fromBufferAttribute(t,e),lifted:new z().fromBufferAttribute(n,e)}))}var a7=class{root=new B;people;edges;last=0;constructor(){this.root.matrixAutoUpdate=!1;let e=h5.slice(0,6).map((e,t)=>{let n=(n=0,r=0)=>r7(e,S5[t],t===T5,n,r),r=n();return r.morphAttributes.position=[n(.3).getAttribute(`position`),n(0,.45).getAttribute(`position`)],r});this.edges=e.map(i7),this.people=e.map(e=>{let t=new ws(e,yy());return t.frustumCulled=!1,this.root.add(t),t})}hide(){this.root.visible=!1,this.last=0}pose(e,t,n,r,i,a=()=>{}){this.root.visible=e>=_5.leaves&&e<_5.over;let o=t=>this.last<t&&e>=t&&e-t<.3,s=E5[n];for(let e=1;e<6;e++)o(_5.lands+e*_5.apart)&&a(`thud`,.8,(s[e][0]-.5)*1.2,1+e*.09);for(let e=0;e<6;e++)o(this.leaves(e))&&a(`pop`,.22,(s[e][0]-.5)*1.2);if(o(_5.squeaks)&&a(`squeak`,.5,0),o(_5.bell)&&a(`ding`,1,(s[T5][0]-.5)*1.2),this.last=e,!this.root.visible)return;t.updateMatrixWorld(),this.root.matrix.copy(t.matrixWorld),this.root.matrixWorldNeedsUpdate=!0;let[c,,,,,l]=t.projectionMatrix.elements,u=1/c,d=1/l,f=y5*2*Math.min(u,d*.7)*v5/1.5;this.people.forEach((a,o)=>this.one(a,o,e,t,n,r,i,u,d,f))}leaves(e){return e===T5?_5.off:_5.peels+e*_5.peelApart}one(e,t,n,r,i,a,o,s,c,l){let[u,d,f]=E5[i][t],p=u<.5?-1:1,m=t%2?1:-1,h=_5.lands+t*_5.apart,g=e7(n,_5.leaves+t*.03,h),_=this.leaves(t),v=e7(n,_,t===T5?_5.over:_+_5.drifts);if(e.visible=v<1,!e.visible)return;let[y,b,x]=g5(t),S=Z(i*W.lane.width+y,b+1,-a-2.6+x),C=-S.clone().applyMatrix4(r.matrixWorldInverse).z;S.project(r);let w=n7(g),T=g**1.7,E=Math.sin(v*Math.PI/2)**1.1,D=t7(t7((S.x+1)/2,u,w),p<0?.16:.84,n7(v))+.07*Math.sin(v*9+t)*v*(1-v*.6),O=t7(t7((1-S.y)/2,d,T),.17,n7(v)),ee=1/t7(t7(1/(C*l),1/v5,T),1/34,E),k=e7(n,h,h+.14),te=g<1?0:.14*(1-k);e.rotation.set(-.95*n7(e7(v,0,.7)),0,mn.degToRad(C5[t])+m*(1-g)*1.5+.45*Math.sin(v*8)*v),e.scale.set(l*(1+te),l*(1-te*.6),l*t7(t7(1,b5,e7(g,.8,1)),1,e7(v,0,.3))),e.morphTargetInfluences[0]=t===w5?n7(e7(n,_5.squeaks,_5.squeaks+.7))*(1-e7(n,_,_+.2)):0,e.morphTargetInfluences[1]=e7(n,_-.12,_+.1);let A=0,j=0;for(let n of this.edges[t]){let t=n.held.clone().lerp(n.lifted,e.morphTargetInfluences[1]).multiply(e.scale).applyEuler(e.rotation),r=1/Math.max(.5,ee-t.z);A=Math.max(A,-p*(t.x*r/(2*s)+(D-.5)*(ee*r-1))),j=Math.max(j,-t.y*r/(2*c)+(O-.5)*(ee*r-1))}if(f===`above`)O=Math.min(O,o.top-j-x5);else{let e=n7(e7(O+j,o.top-.1,o.top-x5)),t=(p>0?o.right:1-o.left)+A+x5,n=p>0?D:1-D,r=Math.max(n,t7(0,t,e));D=p>0?r:1-r}e.position.set((D-.5)*2*s*ee,(.5-O)*2*c*ee,-ee)}},o7=0xb98d57,s7=0xd9742c,c7=0xf0ead8,l7=0xc98f4a,u7=.84,d7=.98,f7=1.62,p7=-1.4,m7=-.75,h7=-2.5,g7=[-.28,-1.03,-1.78,-2.53],_7=.36,v7=-.95,y7=[{skin:1578e4,top:0x9a9c8a,hair:7029286,beard:!0,hat:`hard`,hatColor:0xf3ecd2,trousers:599e4},{skin:5913128,top:0xd9742c,hair:2038295,hat:`hard`,hatColor:0xe6c94f,trousers:4608095},{skin:0xc58a62,top:6258570,hair:2760731,bun:!0,hat:`hard`,hatColor:0xf3ecd2,trousers:5919560},{skin:0xe8b894,top:8228698,hair:0xb9b4aa,beard:!0,hat:`hard`,hatColor:0xe6c94f,trousers:5595243}],b7=(e,t,n)=>[Y(new V(.085,.075,.17,14).translate(e,t,n),c7),Y(new od(.05,.016,6,12).translate(e+.1,t,n),c7),Y(new V(.07,.07,.01,14).translate(e,t+.085,n),8014634)];function x7(e,t,n){let r=t===`sit`?-.56:.03,[i,a,o]={rest:[.2,.92,.3],sip:[.1,1.2,.24],cheers:[.3,1.62,.2],catch:[.2,.96,.32],dunk:[.14,.98,.34]}[n],s=n===`catch`?Z(-.24,1.42+r,.42):n===`dunk`?Z(.02,1.2+r,.34):Z(-.26,.76+r,.24);return[...S4({...y7[e],legs:t,handR:Z(i,a+r,o),handL:s,nod:n===`sip`?-.12:n===`dunk`?.25:0}),...b7(i,a+r+.1,o+.05)]}var S7=e=>[-1,1].flatMap(t=>[Y(q(Z(d7+t*.12,.78,e),Z(d7+t*.36,0,e+.2),.04),s7),Y(q(Z(d7+t*.12,.78,e),Z(d7+t*.36,0,e-.2),.04),s7),Y(q(Z(d7+t*.27,.36,e-.12),Z(d7+t*.27,.36,e+.12),.026),s7)]).concat(Y(G(.42,.08,.12,.02).translate(d7,.78,e),s7)),C7=()=>[Y(G(.46,.09,f7*2,.02).translate(0,.02,0),o7),...[-1,1].map(e=>Y(new bc(.47,.095,.05).translate(0,.02,e*1.5),9398846))],w7=e=>e+.06-.6*b4;function T7(){let e=e=>{for(let t of e)t.geometry.translate(-.98,0,1.4).rotateY(_7).translate(d7,0,p7);return e},t=(...t)=>e([...S7(m7),...S7(h7),...a3(C7(),d7,u7,p7),...g7.flatMap((e,n)=>a3(x7(n,`perch`,t[n]),d7,w7(u7),e,b4,0,v7))]);return C4(t(`rest`,`rest`,`rest`,`rest`),t(`sip`,`rest`,`sip`,`rest`),t(`rest`,`sip`,`rest`,`sip`),t(`cheers`,`cheers`,`cheers`,`cheers`))}var E7=[{skin:1578e4,top:6965870,hair:0xd9d5cb,bun:!0,trousers:9272170},{skin:5913128,top:4015700,hair:2038295,trousers:4015700},{skin:0xe8b894,top:4165492,hair:0xb06a34,hat:`beanie`,hatColor:0xe0a83a,trousers:4608095}],e9=[[.42,.42],[.92,.06],[1.42,-.3]];function t9(){let e=e=>[Y(q(Z(.3,0,-.655),Z(.3,2.75,-.655),.045),9146771),Y(new bc(.86,.68,.05).translate(.3,2.75,-.58),0xe9eadf),...E7.flatMap((t,n)=>{let r=e===`sit`&&n===0,i={...t,legs:r?`sit`:`stand`},a=r?-.56:0;e===`look`&&(i.turn=-1.2),e===`watch`&&(i.handL=Z(.03,1.1,.34),i.nod=.3,i.turn=-.1),e===`droop`&&(i.nod=.42),r&&(i.handR=Z(.13,1+a,.42),i.handL=Z(-.13,1+a,.42),i.nod=.3);let o=i.handL??Z(-.3,.68+a,.05);return a3([...S4(i),Y(K(.075,.06,.075,12).translate(o.x,o.y+.045,o.z),0xe6b83a),...n?[]:[Y(G(.18,.3,.3,.05).translate(-.34,.66+a,-.04),4157304)]],e9[n][0],0,e9[n][1],b4)})];return C4(e(`wait`),e(`look`),e(`watch`),e(`sit`),e(`droop`))}function n9(){let e=document.createElement(`canvas`);e.width=256,e.height=196;let t=e.getContext(`2d`);t.fillStyle=`#1f57a4`,t.fillRect(0,0,256,196),t.fillStyle=`#ffffff`,t.font=`700 82px Overpass`,t.textAlign=`center`,t.textBaseline=`middle`,U.busStop.forEach((e,n)=>t.fillText(e,128,62+n*82));let n=new gc(e);n.colorSpace=mt,n.anisotropy=8;let r=new ws(new nd(.78,.6),new os({map:n}));return r.position.set(.3,2.75,-.548),r}function r9(e,t,n,r,i=t.look){let a=e.morphTargetInfluences;if(a.fill(0),n===null){a[0]=r3(i);return}if(t.version===`B`){let e=r3(Q(n,.35,.7))*(1-r3(Q(n,2,2.4)));a[0]=r3(i)*(1-e),a[3]=e;return}let o=r3(Q(n,-.95,-.65)),s=r3(Q(n,.1,.35)),c=r3(Q(n,1.05,1.35)),l=r?Q(n,1.2,1.21):r3(Q(n,1.35,1.75));a[0]=o*(1-s),a[1]=s*(1-c),a[2]=l,a[3]=0}var i9={A:[[.35,`tick`,.9],[.6,`tick`,.9,.9],[.85,`tick`,.9],[1.72,`flop`,.3]],B:[]},a9=.28,o9=-1.15,s9=(e,t,n,r)=>[Y(G(.24,.27,.16,.04).translate(e,t-.2,n),r),Y(new od(.07,.014,6,14,Math.PI).translate(e,t-.07,n),r)],c9=(e,t,n,r,i=.05)=>[Y(new od(r,i/2,8,24).rotateY(Math.PI/2).translate(e,t,n),x4.dark),...[0,1,2].map(i=>Y(q(Z(e,t+r*Math.cos(i*1.047),n+r*Math.sin(i*1.047)),Z(e,t-r*Math.cos(i*1.047),n-r*Math.sin(i*1.047)),.01),x4.metal))],l9={skin:9067068,top:0xe0a53f,hair:2760731,bun:!0,trousers:5069419},u9={skin:1578e4,top:5925722,hair:0xd9d5cb,hat:`flat`,hatColor:7301724,trousers:7300698},d9=[e=>{let t=e===`react`;return a3([...S4({...l9,turn:t?o9:.1,handR:t?Z(.16,1.18,.24):void 0}),...s9(-.32,.68,.05,0xdcd3bd),...t?s9(.2,1.12,.24,4157304):s9(.32,.68,.05,4157304),Y(q(Z(t?.2:.32,t?.98:.6,t?.24:.02),Z(t?.28:.42,t?1.4:1.02,t?.2:-.04),.045),0xd39a4e)],t?a9:0,0,0,b4)},e=>{let t=e===`react`,n=t?Z(.24,1.14,.26):Z(.32,.72,.1),r=t?2.02:.1,i=new Cc(t?.62:.075,t?.3:.52,8,1,!1).translate(n.x,t?1.95:.4,n.z);return a3([...S4({...u9,turn:t?o9:-.1,nod:t?-.1:0,handR:n}),...s9(-.32,.68,.05,0xa8763a),Y(i,3495531),Y(q(n,Z(n.x,r,n.z),.02),x4.dark)],0,0,0,b4)},e=>{let t=e===`react`;return a3(S4({skin:0xc58a62,top:0xd98a4e,hair:2760731,bun:!0,trousers:4015700,shorts:!0,legs:t?`stand`:`hang`,kick:e===`busy`,turn:t?o9:0,handL:t?Z(-.24,.84,.06):Z(-.25,e===`busy`?1.12:.92,e===`busy`?.3:.06),handR:t?Z(.24,.84,.06):Z(.25,e===`busy`?.92:1.12,e===`busy`?.06:.3)}),t?a9:0,0,0,b4)},e=>{let t=e===`react`,n=t?.38:.52;return a3([...S4({skin:0xe0b08e,top:7309978,hair:9067052,trousers:4608095,turn:t?o9:0,nod:t?0:e===`busy`?.35:.1,handL:Z(-.19,.94,n-.18),handR:Z(.19,.94,n-.18)}),Y(q(Z(-.2,.94,n-.18),Z(.2,.94,n-.18),.025),x4.dark),...[-1,1].flatMap(e=>[Y(q(Z(e*.19,.94,n-.18),Z(e*.19,.18,n+.4),.022),x4.metal),Y(new V(.11,.11,.05,16).rotateZ(Math.PI/2).translate(e*.22,.11,n+.42),x4.dark),Y(new V(.11,.11,.05,16).rotateZ(Math.PI/2).translate(e*.22,.11,n-.02),x4.dark)]),Y(G(.36,.26,.42,.08).translate(0,.42,n+.2),8014679),Y(K(.2,.2,.2,14).translate(0,.62,n+.06),8014679),Y(K(.1,.11,.1,14).translate(0,.62,n+.26),0xe8b894),Y(G(.32,.1,.3,.04).translate(0,.5,n+.3),0xe6c94f)],t?a9:0,0,0,b4)},e=>{let t=e===`react`||e===`clap`;return a3([...a3(S4({skin:5913128,top:0xa8505e,hair:2038295,trousers:5595243,legs:`sit`,turn:t?o9:0,...t?Object.fromEntries(Object.entries(e===`clap`?{handL:Z(-.03,1.06,.36),handR:Z(.03,1.06,.36)}:{handL:Z(-.27,1.08,.32),handR:Z(.27,1.08,.32)}).map(([e,t])=>[e,t.setY(t.y-.56)])):{handL:Z(-.32,.36,.14),handR:Z(.32,.36,.14)}}),0,.34,0),...[-1,1].flatMap(e=>c9(e*.33,.34,-.02,.32)),Y(G(.46,.08,.46,.03).translate(0,.42,.06),x4.navy),Y(G(.46,.5,.07,.03).translate(0,.72,-.24),x4.navy),...[-1,1].flatMap(e=>[Y(q(Z(e*.24,.42,.26),Z(e*.2,.26,.74),.024),x4.metal),Y(new V(.08,.08,.04,14).rotateZ(Math.PI/2).translate(e*.24,.08,.5),x4.dark),Y(q(Z(e*.24,.42,.26),Z(e*.24,.1,.5),.02),x4.metal)]),Y(G(.42,.03,.2,.01).translate(0,.34,.74),x4.dark)],0,0,0,b4)},e=>{let t=e===`react`,n=t?Z(-.24,1.32,.42):Z(.2,1.3,.02),r=S4({skin:0xe8b894,top:5208668,hair:7029286,beard:!0,trousers:4015700,turn:t?o9:e===`busy`?.35:-.05,handR:n,handL:t?Z(-.36,1.26,.34):void 0}),i=new bc(t?.22:.05,t?.13:.2,t?.03:.1);return t&&i.rotateY(o9),a3([...r,Y(i.translate(n.x+(t?-.03:.02),n.y+.06,n.z),1776927)],0,0,0,b4)}];function f9(e,t,n,r){let i=e.morphTargetInfluences,a=t.state===`going`?r3(Q(t.time,.3,.55))*(1-r3(Q(t.time,2.6,3))):0,o=t.who===4?Math.sin(Q(t.time,1,1.5)*Math.PI)**3*a:0,s=t.who===2?11:1.3;i[0]=r?0:(.5-.5*Math.cos(n*s+t.id))*(1-a),i[1]=a-o,i[2]=o,e.position.y=t.who===2&&!r?.05*Math.abs(Math.sin(n*s/2))*(1-a):0}var p9=W.lane.width*1.5,m9=.09,h9=3.9,g9=1.1,_9=.35,v9=.95,y9=3.05,b9=2.5599999999999996,x9=25,S9=4,C9=Z(0,0,0),w9=Z(1.3,1.3,1.3),T9=new hn,E9=new xr,eS=new dr,tS=.3,nS=.82,rS=1,iS=1.3,aS=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)},oS={skin:0xe0b08e,top:0xe9dfc4,hair:7031354,hat:`beanie`,hatColor:6965870,trousers:5008006,apron:5008006},sS={skin:9067068,top:x4.bag,hair:2366488,trousers:x4.navy,shorts:!0},cS=()=>[Y(q(Z(0,0,0),Z(.07,.17,0),.02),x4.metal),Y(G(.05,.05,.36,.015).translate(.09,.19,0),x4.dark)];function lS(){let e=(e,t=0)=>[...a3(w4(3.55,g9),0,0,0,1,-.35),...a3(T4(),.12,1.25,.34),...a3([...S4({...oS,nod:t,handL:Z(-.26,1.02,.12),handR:Z(.42,e,.08)}),...a3(cS(),.42,e,.08,.77)],.6,1.4,.2,b4)];return C4(e(1.52),e(1),e(1.25,.5))}function uS(){let e=(e,t=0)=>[...a3([...S4({...sS,nod:t,hat:`peaked`,hatColor:x4.navy,handL:Z(-.33,1.08,-.06),handR:Z(.36+e,.78,.1-e*.3)}),...a3(e3(.3),.46+e,.76,.12-e*.3)],1.35,0,0,b4),...a3(E4(!1),.62,0,.12,b4)];return C4(e(0),e(.24,.35))}var dS=(e,t)=>({A:{x:e,z:t},B:{x:e,z:t}}),fS=class{root=new B;waiting;sets;wheels=new Map;heard=new Map;pigeons;now=0;pace=1;seen={clock:0,walked:0};passed=new Map;looks=new Map;missed={[-1]:{at:0,by:0},1:{at:0,by:0}};constructor(){let e=C4([Y(K(.1,.1,.17,14).rotateX(-.25).translate(0,.17,0),9279388),Y(K(.055,.06,.06,12).translate(0,.32,.13),6714746),Y(K(.06,.09,.06,12).translate(0,.25,.1),7309952),Y(G(.1,.03,.16,.01).rotateX(.15).translate(0,.14,-.2),5002585),Y(new Cc(.018,.05,8).rotateX(Math.PI/2).translate(0,.315,.205),3817282),...[-1,1].map(e=>Y(q(Z(e*.04,0,.01),Z(e*.04,.1,0),.012),0xb56a5a))]);this.pigeons=new cc(e.geometry,e.material,8),this.pigeons.frustumCulled=!1,this.root.add(this.pigeons);let t=(e,t,[n,r,i,a])=>{let o=new B,s=wy(n,r,.35);return e.position.x=t,s.position.set(i,.012,a),o.add(e,s),this.root.add(o),o},n=(e,n,r)=>{let i=e();return[0,1].map(e=>{let a=e?new ws(i.geometry,i.material):i;return a.frustumCulled=!1,a.updateMorphTargets(),t(a,n,r)})};this.waiting={cleaner:n(lS,v9,[1.2,1.1,1.25,.1]),postie:n(uS,0,[1.9,1.1,1.25,.1]),builders:n(T7,0,[1.4,4,1.05,-1.4]),queue:n(t9,0,[1.9,1.7,.92,.06]),passer:d9.map(e=>C4(e(`idle`),e(`busy`),e(`react`),e(`clap`))).map(e=>t(e,1.2,[1.1,1.1,1.2,.05]))};for(let e of this.waiting.queue)e.add(n9());this.sets={cleaner:function(){let e=new B,t=lS(),n=C4(w4(3.55,g9)),r=C4(T4()),i={...oS,legs:`hang`,handL:Z(-.2,1.62,0),handR:Z(.2,1.62,0)},a=C4(a3(S4(i),0,0,0,b4),a3(S4({...i,kick:!0}),0,0,0,b4)),o=C4(a3(S4({...oS,legs:`sit`,handL:Z(-.36,.12,.1),handR:Z(.36,.12,.1)}),0,0,0,b4)),s=C4(cS()),c=new ws(new Sc(1,36).rotateX(-Math.PI/2),new os({color:x4.water,transparent:!0,opacity:.7,depthWrite:!1})),l=C4(Array.from({length:9},(e,t)=>Y(K(.035,.075,.035,8).translate(.42*Math.cos(t*.7),t%3*.05,.42*Math.sin(t*.7)),x4.water))),u=wy(1.1,1.1,.35);return e.add(t,n,r,a,o,s,c,l,u),{root:e,show:({version:e,tall:i,next:d},f)=>{let p=i-h9,m=e===`A`;for(let e of[n,r,a,o,s,c,l])e.visible=m;if(t.visible=!m,!m){let e=r3(Q(f,.05,.8)),n=Math.sin(e*Math.PI);t.position.set(v9,i3(p,d.tall-h9,e),-d.on*e),t.rotation.set(.1*Math.sin(Q(f,.8,1.2)*Math.PI*2)*(1-Q(f,.8,1.2)),0,_9*n+.06*Math.sin(Q(f,0,.8)*20)*n),t.morphTargetInfluences[0]=f<1.5?0:.5-.5*Math.cos((f-1.5)*5),t.morphTargetInfluences[1]=.4*Math.sin(Q(f,.9,1.4)*Math.PI),u.position.set(1.4,.012,-d.on*e+.1);return}let h=Q(f,0,.5)**1.8;n.position.set(v9,i3(p,.05,h),0),n.rotation.set(-Math.PI/2*h,0,-.35*(1-h),`YXZ`);let g=Q(f,.15,iS),_=Q(f,iS,1.55);r.position.set(i3(1.07,1.5,g),i3(1.25+p,1.27,g)+11.6*g*(1-g)+.09*Math.sin(_*Math.PI),i3(.34,.1,g)),r.rotation.set(.12*Math.sin(_*Math.PI),0,Math.PI*3*g+.1*_);let v=b9+p-1.62*b4,y=r3(Q(f,0,.25)),b=Q(f,nS,rS)**2;a.visible=f<nS,o.visible=!a.visible,a.position.set(i3(1.55,1.95,y),i3(1.4+p,v,y),.2),a.rotation.z=.07*Math.sin(f*11),a.morphTargetInfluences[0]=.5+.5*Math.sin(f*22),o.position.set(i3(1.95,1.5,b),i3(v+.7,0,b)+.05*Math.sin(Q(f,rS,1.15)*Math.PI),.1);let x=Q(f,2,2.55);s.visible=f>.2,s.position.set(2.1399999999999997,y9+p+.25-.72*x**1.6,0),s.rotation.z=-.15;let S=r3(Q(f,1.32,1.9));c.visible=S>0,c.position.set(1.35,.014,.25),c.scale.set(.95*S,1,1.15*S);let C=Q(f,iS,1.7000000000000002);l.visible=C>0&&C<1,l.position.set(1.5,.85-.8*C*C,.1),l.scale.setScalar(.7+C*.9),u.position.set(1.5,.013,.2)},hits:dS(.6499999999999999,.25),cues:{A:[[0,`ladder`,.45],[rS,`flop`,.4],[iS,`bonk`,1],[1.35,`splash`,.5],[2,`squeak`,.4]],B:[[0,`ladder`,.45],[.8,`thunk`,.6],[1.6,`squeak`,.5]]}}}(),postie:function(){let e=new B,t=uS(),n=C4(E4(!0)),r=(e,t)=>({...sS,legs:`sit`,handL:Z(-.44,e,.12),handR:Z(.44,t,.12)}),i=C4(a3(S4(r(.98,1.02)),0,0,0,b4),a3(S4(r(.14,.14)),0,0,0,b4)),a=C4([Y(new V(.2,.155,.1,20),x4.navy),Y(new V(.157,.157,.035,20).translate(0,-.05,0),2304044),Y(K(.12,.012,.07,12).translate(0,-.06,.17),2304044)]);a.scale.setScalar(b4);let o=C4(e3(.34)),s=new cc(o.geometry,o.material,x9),c=wy(1.7,1.2,.35);s.frustumCulled=!1,c.position.set(.95,.012,.15),e.add(t,n,i,a,s,c);let l=new dr,u=new hn,d=new xr,f=Z(0,0,0),p=Z(1,1,1),m=Z(2.34,.95,0);return{root:e,show:({version:e},r)=>{let o=r>=.15;if(t.visible=!o,n.visible=i.visible=a.visible=s.visible=o,t.position.y=.05*Math.sin(Q(r,0,.15)*Math.PI),t.morphTargetInfluences.fill(0),!o)return;let c=Q(r,.15,.6);n.position.set(.62,.22*Math.sin(Math.min(1,c*1.6)*Math.PI),.12),n.rotation.set(-.18*Math.sin(c*Math.PI),0,0),n.scale.setScalar(b4);let h=Q(r,.15,.4)**2;i.position.set(1.45,.7*(1-h),.05),i.morphTargetInfluences[0]=r3(Q(r,1.1,1.6));let g=Q(r,.15,.9),_=Q(r,.9,1.05);a.position.set(1.47,i3(1.95,1.16,g)+4.4*g*(1-g)+.05*Math.sin(_*Math.PI),.07),a.rotation.set(0,Math.PI*4*g,.1);for(let t=0;t<x9;t++){let[n,i,a,o]=[aS(t,1),aS(t,2),aS(t,3),aS(t,4)],c=1.7+n*2.1,h=.15+i*1.95,g=-1.2+a*2.5,_=.15+o*.12,v=Q(r,_,_+.4);if(p.setScalar(1),e===`A`){let e=Q(r,_+.4,_+1.3+c*.35),o=Math.sin(e*9+t)*.25*(1-e);f.set(i3(.62,h,.6*v+.4*e)+o*.6,e?i3(c,.02+t*.002,e):i3(.9,c,1-(1-v)**2.2),i3(.12,g,.6*v+.4*e));let s=1-r3(Q(e,.75,1));d.set(-Math.PI/2+s*(n*5+r*(2+i*3)),s*(i*5+r*2),a*6+s*r*2)}else{let e=t===24,o=Q(r,.75+t*.065,.97+t*.065),s=.08*Math.sin(r*6+t);f.set(i3(.62,h*.7,v),i3(.9,c*.75+.4,1-(1-v)**2.2)+s,i3(.12,g*.8,v)).lerp(m,r3(o));let l=r3(o);d.set(i3(n*5+r*2,Math.PI/2,l),i3(i*5,0,l),i3(a*6+r,0,l)),o>=1&&(p.setScalar(+!!e),e&&(f.x=2.28,d.z=.16*Math.sin(Q(r,2.55,3)*25)*(1-Q(r,2.55,3))-.12))}s.setMatrixAt(t,l.compose(f,u.setFromEuler(d),p))}s.instanceMatrix.needsUpdate=!0},hits:dS(.5,.55),cues:{A:[[0,`flop`,.5],[.15,`flutter`,.6]],B:[[0,`flop`,.5],[.15,`flutter`,.5],...Array.from({length:12},(e,t)=>[.97+t*.13,`paper`,.22,1.2+t%3*.1]),[2.56,`lid`,.5]]}}}(),builders:function(){let e=new B,t=C4(S7(0)),n=C4(S7(0)),r=C4(C7()),i=y7.map((e,t)=>C4(...[x7(t,`perch`,`rest`),x7(t,`sit`,`rest`),x7(t,`sit`,`catch`),x7(t,`sit`,`dunk`),x7(t,`perch`,`sip`)].map(e=>a3(e,0,0,0,b4)))),a=C4([Y(new V(.15,.15,.05,20),l7),...[0,1,2,3,4].map(e=>Y(new V(.014,.014,.056,6).translate(.08*Math.cos(e*1.257),0,.08*Math.sin(e*1.257)),9067052))]),o=new B,s=new B().add(t,n,r,a,...i);o.position.set(d7,0,p7),o.rotation.y=_7,s.position.set(-.98,0,1.4),e.add(o.add(s));let c=Z(0,0,0),l=Z(0,0,0);return{root:e,show:({version:e},o)=>{let s=e===`A`,u=s?h7:m7,d=s?.2200000000000002:-3.02,f=Math.abs(d-u),p=Math.asin(.8099999999999999/f)*r3(Q(o,0,.24))*(1+.05*Math.sin(Q(o,.24,.5)*9)*(1-Q(o,.24,.5))),m=Math.sign(d-u),h=(e,t)=>t.set(d7,u7-e*Math.sin(p),u+m*e*Math.cos(p));h(m*(p7-u),c),r.position.copy(c),r.rotation.x=m*p;let g=s?t:n,_=s?n:t,v=Q(o,0,.35);_.position.set(0,0,u),_.rotation.set(0,0,0),g.position.set(.1*v,.1*v,(s?m7:h7)-.2*v),g.rotation.set(0,0,0),g.rotation.x=1.35*v**1.6;let y=s?[0,1,2,3]:[3,2,1],b=d+m*.32,x=s?.36:d7;i.forEach((e,t)=>{let n=y.indexOf(t),r=m*(g7[t]-u),i=e.morphTargetInfluences;if(i.fill(0),n<0){let t=r3(Q(o,.05,.3)),n=.12*Math.sin(Q(o,.3,.7)*Math.PI);h(r,e.position),e.position.y+=w7(0)+n,e.rotation.set(0,v7,.05*t),i[3]=.5-.5*Math.cos(Math.max(0,o-1.2)*4);return}let a=.18+n*.14,s=Q(o,a,a+.22)**1.5,d=Q(o,a+.22,a+.34);if(h(i3(r,f-.25,s),c),c.y+=w7(0),e.position.set(i3(c.x,x,d),i3(c.y,n*.46*b4,d)+.35*Math.sin(d*Math.PI),i3(c.z,b,d)),e.rotation.set(0,i3(v7,-.36+.06*(n%2?1:-1),d),0),i[0]=d,n===y.length-1){let t=r3(Q(o,1.7,1.95))*(1-Q(o,2.1,2.3)),n=r3(Q(o,2.1,2.3));i[0]=d*(1-t-n),i[1]=t,i[2]=n,l.copy(e.position)}});let S=Q(o,1.5,1.86)**1.4,C=Q(o,1.86,2.02),w=r3(Q(o,2.1,2.3));a.visible=s&&o>.2,h(i3(.15,f,S),c),c.y+=.09,a.position.set(i3(c.x,l.x+i3(-.24,.05,w)*b4,C),i3(c.y,l.y+i3(.92,.7,w)*b4,C)+.3*Math.sin(C*Math.PI),i3(c.z,l.z+i3(.46,.4,w)*b4,C)),a.rotation.set(i3(p,Math.PI/2,C),S*9*(1-C),0)},hits:{A:{x:.45,z:-.55},B:{x:.35,z:-1.9}},cues:{A:[[0,`thunk`,.6],[.24,`ladder`,.25],...[0,1,2,3].map(e=>[.52+e*.14,`flop`,.35]),[1.5,`slideOff`,.2],[2.3,`crunch`,1]],B:[[0,`thunk`,.6],[.24,`ladder`,.25],...[0,1,2].map(e=>[.52+e*.14,`flop`,.35])]}}}(),passer:function(){let e=new B,t=[l9,u9].map(e=>C4(...[{handL:Z(-.3,.66,.06),handR:Z(.3,.66,.06),turn:0},{handL:Z(-.36,1,.24),handR:Z(.36,1,.24),nod:.3}].map(t=>a3(S4({...e,...t}),0,0,0,b4)))),n=C4([...s9(0,.2,0,0xdcd3bd),...s9(.3,.16,.1,4157304)]),r=C4([Y(K(.13,.13,.13,12),0xd98a3a),Y(new V(.016,.016,.03,6).translate(0,.13,0),5205820)]),i=new cc(r.geometry,r.material,6),a=new dr,o=new dr;return i.frustumCulled=!1,e.add(...t,n,i),{root:e,show:(e,r)=>{t.forEach((t,n)=>{t.visible=n===e.who,t.position.x=1.2,t.morphTargetInfluences[0]=r3(Q(r,.1,.35))*(1-.6*r3(Q(r,1.8,2.3)))});let s=Q(r,0,.5);n.position.set(i3(.9,.95,s),.35*Math.sin(s*Math.PI)+.02,i3(.2,-.5,s)),n.rotation.set(-1.3*s,.6*s,0);for(let e=0;e<6;e++){let t=Math.max(0,r-.35-e*.2),n=2.1*t,s=Math.min(1,t/.18);a.makeTranslation(i3(.7,.34,s),.13+.45*(1-s*s),-.1+n).multiply(o.makeRotationX(n/.13)),t<=0&&a.scale(Z(0,0,0)),i.setMatrixAt(e,a)}i.instanceMatrix.needsUpdate=!0},hits:{A:{x:.8,z:.4},B:{x:.8,z:.4}},cues:{A:[[0,`flop`,.5],...[0,1,2,3,4,5].map(e=>[.52+e*.2,`pop`,.22,1.2-e*.05])],B:[]}}}()};for(let e of Object.values(this.sets)){let t={wheel:C4(t3()),bin:C4(n3()),shadow:wy(.8,.8,.3)};this.wheels.set(e,t),e.root.add(t.wheel,t.bin,t.shadow),this.root.add(e.root)}}hide(){this.root.visible=!1,this.heard.clear()}keepTime(e,t,n){if(t<this.seen.clock){this.now=0,this.pace=1,this.passed.clear(),this.looks.clear(),this.seen={clock:t,walked:e};for(let e of[-1,1])this.missed[e].by=0}let r=t-this.seen.clock,i=r/tS;this.pace=n?Math.max(0,this.pace-i):Math.min(1,this.pace+i),this.now+=r*r3(this.pace);for(let t of[-1,1])this.missed[t].by+=(e-this.seen.walked)*(1-r3(this.pace));this.seen={clock:t,walked:e}}draw(e,t,n,r,i,a=()=>{},o=!1){this.root.visible=e.length>0,this.keepTime(t,n,o),this.root.visible&&this.flock(t,this.now,r);let s={cleaner:0,postie:0,builders:0,queue:0,passer:0};for(let e of Object.values(this.sets))e.root.visible=!1;for(let e of Object.values(this.waiting))for(let t of e)t.visible=!1;for(let n of e){let e=n.at-t,o=this.sets[n.kind],c=t=>{t.visible=!0,t.position.set(n.side*p9,m9,-e),t.scale.x=n.side};if(e>56||e<-8)continue;let l=n.kind===`queue`||n.kind===`passer`&&n.version===`B`,u=n.state===`going`&&!l,d=r?n.time<.4?Math.min(n.time,0):4:n.time;if(!u){let t=this.waiting[n.kind][n.kind===`passer`?n.who:s[n.kind]++];t&&(c(t),t.children[1].visible=i&&e<32,this.idle(t,n,this.now,r))}if(n.kind===`queue`)for(let t of this.waiting.queue)t.visible&&t.position.z===-e&&(t.children[2].scale.x=n.side);let f=n.kind===`queue`?i9:o.cues,p=this.heard.get(n.id)??-1/0,m=n.state===`going`&&(n.kind!==`passer`||n.version===`A`);for(let[e,t,r,i]of f[n.version])m&&p<e&&n.time>=e&&n.time-e<.3&&a(t,r,n.side*.6,i);if(n.wheel)for(let e of[-.53,-.27])p<e&&n.time>=e&&n.time-e<.2&&a(n.wheel.bin?`bin`:`tyre`,.3,n.side*.4);if((n.state===`going`||n.state===`aimed`)&&this.heard.set(n.id,n.time),o&&n.wheel&&(n.state===`going`||n.state===`aimed`)){c(o.root);for(let e of o.root.children)e.visible=u;if(u&&o.show(n,d),this.roll(n,d,t,r,o),!i)for(let e of o.root.children)e instanceof Cy&&(e.visible=!1)}}}idle(e,t,n,r){let i=e.children[0],a=i.morphTargetInfluences;t.state===`missed`&&!this.passed.has(t.id)&&this.passed.set(t.id,n-t.time);let o=t.state===`missed`?n-this.passed.get(t.id):0;switch(t.kind){case`cleaner`:{let e=1-Q(o,0,.2);i.position.y=t.tall-h9,a[0]=r?.4:(.5-.5*Math.cos(n*5+t.id))*e,a[1]=Math.sin(Q(o,.3,1)*Math.PI);break}case`postie`:a[0]=r3(Q(o,.1,.5));break;case`builders`:{let e=r3(Q(o,.1,.4))*(1-r3(Q(o,1.8,2.2))),i=i=>r?0:Math.max(0,Math.sin(n*1.4+t.id+i))**2*(1-e);a[0]=i(0),a[1]=i(Math.PI),a[2]=e;break}case`queue`:{let e=this.looks.get(t.id)??t.look,n=e+(t.look-e)*r3(this.pace);this.looks.set(t.id,n),r9(i,t,t.state===`going`||t.state===`aimed`?t.time:null,r,n);break}case`passer`:f9(i,t,n,r)}}flock(e,t,n){let r=0;for(let i of[-1,1]){let{shops:a,length:o}=gv[i],s=_v(i,a[2].mid,0),c=s+Math.ceil((e-6-s)/o)*o,l=this.missed[i];l.at!==c&&(l.at=c,l.by=0);for(let a=0;a<S9;a++,r++){let[o,s,u]=[aS(r,5),aS(r,6),aS(r,7)],d=c+(o-.5)*2.4,f=Math.max(0,e-l.by+9+s*2-d),p=f*.4,m=f>0,h=t*9+a*2,g=m||n?0:Math.max(0,Math.sin(t*2+a*2.1)-.6)*2;C9.set(i*(p9+Math.min(1.25,.3+s*.6+p*.12)),m9+(m&&!n?.015*Math.abs(Math.sin(h)):0),e-d-p),T9.setFromEuler(E9.set(g+(m&&!n?.07*Math.sin(h):0),m?Math.PI-i*.25:u*6,0,`YXZ`)),this.pigeons.setMatrixAt(r,eS.compose(C9,T9,w9))}}this.pigeons.instanceMatrix.needsUpdate=!0}roll(e,t,n,r,i){let{wheel:a,bin:o,shadow:s}=this.wheels.get(i),c=i.hits[e.version],l=e.wheel,u=l.bin?o:a,d=Q(t,-.8,0),f=Q(t,0,.45);if(a.visible=o.visible=!1,u.visible=s.visible=t>-.8&&!(r&&t<=0),!u.visible)return;let p=e.side*l.lane*W.lane.width-p9,m=e.at-(n-W.speed.waddle*(e.time+W.street.wheel)+l.from),h=l.bin?.42:.36,g=d*3,_=Math.min(2,Math.floor(g)),v=[1.2,.8,.55][_]*4*(g-_)*(1-(g-_)),y=i3(p,c.x,d**1.25),b=i3(m,c.z,d),x=y<0?-.09:0,S=r3(f),C=Math.atan2(c.x-p,m-c.z);u.position.set(y-.1*S,i3(x+h+v,l.bin?.29:.15,S)+.12*Math.sin(f*Math.PI),b+.45*S),l.bin?u.rotation.set(-d*Math.PI*4+S*Math.PI/2,C*(1-S)+.4*S,0,`YXZ`):u.rotation.set(-d*14,-C,Math.PI/2*S,`YZX`),s.position.set(u.position.x,x+.012,u.position.z)}},pS=`/apps/ducks-crossing/assets/card-missed-you-BECKcMzi.svg`,mS=`/apps/ducks-crossing/assets/pizza-pepperoni-9Eu0tVhS.svg`,hS=`/apps/ducks-crossing/assets/pizza-trail-Dq5hMO_T.svg`,gS=`/apps/ducks-crossing/assets/pizza-whole-CUz2m7oO.svg`,_S=`/apps/ducks-crossing/assets/wiper-BmG3QXJh.svg`,vS=W.pizza,yS=(e,t,n)=>Math.min(1,Math.max(0,(e-t)/(n-t))),bS=(e,t,n)=>e+(t-e)*n,xS=e=>e*e*(3-2*e),SS={x:.74,y:.38,width:.44},CS=class{root=document.createElement(`div`);img;mess=document.createElement(`div`);arm=document.createElement(`i`);still=matchMedia(`(prefers-reduced-motion: reduce)`);last=0;reach=.55;constructor(){this.root.id=`pizza`,this.root.hidden=!0;let e=(e,t)=>{let n=new Image;return n.src=e,n.alt=``,t.append(n),n};this.root.append(this.mess,this.arm),this.img={trail:e(hS,this.mess),one:e(mS,this.mess),two:e(mS,this.root),pizza:e(gS,this.root),wiper:e(_S,this.root)},document.body.append(this.root)}hide(){this.root.hidden=!0,this.last=0}pose(e,t,n,r,i=()=>{}){this.root.hidden=e<vS.leaves;let a=innerWidth,o=innerHeight,s=SS.width*a,{trail:c,one:l,two:u,pizza:d,wiper:f}=this.img,p=this.still.matches,m=p?[]:[[vS.slides,`squeal`,.55],[vS.drops,`flop`,.7],[vS.wiped,`wipe`,.7],[vS.lastFalls,`peck`,.4]];for(let[n,r,a]of m)this.last<n&&e>=n&&e-n<.3&&i(r,a,t*.5);this.last=e,e<=vS.splat&&(this.reach=Math.min(.56,r.top-.03));let h=(e,t,n,r,i=``)=>{e.style.width=`${r}px`,e.style.transform=`translate(${t*a-r/2}px, ${n}px) ${i}`},g=function(e,t,n,r,i){let a=t>0?n.x:1-n.x,o=t>0?r.right:1-r.left,s=yS(e,vS.leaves,vS.splat),c=yS(e,vS.slides,vS.drops),l=bS(bS(n.y,SS.y,s),1+i,c**2.3),u=xS(s)*xS(yS(l+i/2,r.top-.1,r.top-.01)),d=Math.max(bS(a,SS.x,xS(s)),bS(0,o+SS.width/2+.015,u));return{x:t>0?d:1-d,y:l}}(p?vS.splat:e,t,n,r,s/o*1.1),_=yS(e,vS.leaves,vS.splat),v=yS(e,vS.splat,vS.splat+.16),y=bS(.12,1,_**2.2),b=1-v,x=_<1?``:`scale(${1+.22*b}, ${1-.16*b})`;h(d,g.x,g.y*o-s*.47,s,p?``:`rotate(${(1-_)*t*-540}deg) scale(${y}) ${x}`),d.style.transformOrigin=`50% ${s*.47}px`,d.style.display=e<vS.drops&&(!p||e>=vS.splat)?``:`none`,this.root.style.opacity=p?String(1-yS(e,vS.slides+.5,vS.drops)):`1`;let S=SS.y*o-s*.52,C=Math.min(this.reach*o,g.y*o+s*.1),w=t>0?SS.x:1-SS.x,T=!p&&e>=vS.slides;this.mess.style.display=T&&e<vS.clean?``:`none`,h(c,w,S,s*.94,`scaleY(${Math.max(.01,(C-S)/(s*.94*(235/256)))})`),c.style.transformOrigin=`50% 0`,h(l,w-t*.11,S+s*.3,s*.17);let E=yS(e,vS.wiped,vS.clean),D=t>0?1.1-1.3*E:-.1+1.3*E,O=Math.max(this.reach*o-S+30,200);this.mess.style.clipPath=E>0?t>0?`inset(0 ${Math.max(0,1-D)*100}% 0 0)`:`inset(0 0 0 ${Math.max(0,D)*100}%)`:``,f.style.display=!p&&E>0&&E<1?``:`none`;let ee=O/.86;f.style.width=`${ee}px`,f.style.transform=`translate(${D*a-ee/2}px, ${S+O/2-ee*.390625}px) rotate(${t>0?-81:99}deg)`,f.style.transformOrigin=`50% ${100/300*100}%`,f.style.clipPath=`inset(0 0 55% 0)`,this.arm.style.display=f.style.display,this.arm.style.top=`${S+O/2-ee*.022}px`,this.arm.style.height=`${ee*.044}px`,this.arm.style.left=t>0?`${D*100}%`:`-2%`,this.arm.style.right=t>0?`-2%`:`${(1-D)*100}%`;let k=yS(e,vS.lastFalls,vS.over);u.style.display=T?``:`none`,h(u,t>0?.9:.1,S+s*.52+k**2*o,s*.17,`rotate(${k*80*t}deg)`)}},wS=W.letters,TS=(e,t,n)=>Math.min(1,Math.max(0,(e-t)/(n-t))),ES=[[`/apps/ducks-crossing/assets/letter-reminder-pt1n0xUW.svg`,.1,-.44,8,.8],[`/apps/ducks-crossing/assets/letter-plain-BTn2FXrK.svg`,-.05,-.06,-8,.82],[`/apps/ducks-crossing/assets/letter-do-not-bend-JBJk2mLH.svg`,.06,.38,4,.8]],eC=class{root=document.createElement(`div`);all;still=matchMedia(`(prefers-reduced-motion: reduce)`);last=0;constructor(){this.root.id=`letters`,this.root.hidden=!0,this.all=[...ES.map(([e])=>e),pS].map(e=>{let t=new Image;return t.src=e,t.alt=``,this.root.append(t),t}),document.body.append(this.root)}hide(){this.root.hidden=!0,this.last=0}pose(e,t,n,r=()=>{}){this.root.hidden=e<wS.lands[0]-.1;let i=innerWidth,a=innerHeight,o=SS.width*Math.min(i,a*.62),s=this.still.matches,c=t=>this.last<t&&e>=t&&e-t<.3;wS.lands.forEach((e,n)=>{c(e)&&r(`paper`,.75,t*.5,1+n*.12)}),wS.peels.forEach(e=>{c(e)&&r(`swish`,.25,t*.5)}),c(wS.card)&&r(`paper`,1,t*.5,.85),this.last=e;let l=n.top*a-10,u=l-84,d=Math.min(o,u/1.42),f=Math.min(a*.4,l-d*.72),p=t>0?SS.x:1-SS.x,m=(r,o,c,l,u,d,m,h)=>{let g=this.all[r],_=TS(e,m-.1,m),v=TS(e,h,h+wS.falls);if(g.style.display=_>0&&v<1?``:`none`,g.style.display)return;let y=(f+c)/a+(s?0:v*v*1.15),b=function(e,t,n,r,i,a){let o=a>0?e:1-e,s=a>0?i.right:1-i.left,c=xS(yS(t+r/2,i.top-.1,i.top-.01)),l=Math.max(o,bS(0,s+n/2+.015,c));return a>0?l:1-l}((p*i+o)/i,y,l/i,u*1.25/a,n,t),x=s?0:Math.sin(v*7)*14*t,S=s?1:1.9-.9*_*_;g.style.width=`${l}px`,g.style.opacity=String(s?Math.min(_,1-v):Math.min(1,_*2)),g.style.transform=`translate(${b*i-l/2}px, ${y*a-u/2}px) rotate(${d+x}deg) scale(${S})`};ES.forEach(([,e,n,r,i],a)=>m(a,e*d*t,n*d,d*i,d*i*.66,r,wS.lands[a],wS.peels[a])),m(3,0,0,d*.98,d*.7,0,wS.card,wS.drops)}},tC={D:[616,[563,251,559,223,553,195,544,168,533,142,520,116,505,92,487,70,470,53,452,38,431,26,410,16,388,8,364,3,340,0,105,0,105,559,340,559,364,557,388,552,410,544,431,533,452,521,470,506,487,490,505,467,520,443,533,418,544,392,553,364,559,337,563,308,564,279],[343,472,362,468,379,460,396,450,412,437,425,423,436,406,447,383,456,358,462,332,467,306,468,279,467,253,462,227,456,201,447,176,436,152,425,136,412,122,396,109,379,99,362,92,343,87,323,85,201,85,201,474,323,474]],U:[616,[194,382,197,399,204,416,212,431,222,445,235,458,249,468,264,477,280,483,297,487,315,487,333,487,350,483,366,477,381,468,395,458,407,445,418,431,426,416,433,399,436,382,438,365,438,0,534,0,534,365,533,389,529,412,522,435,513,456,501,477,486,497,470,514,450,530,431,543,409,554,386,563,363,569,339,574,315,574,290,574,266,569,243,563,220,554,199,543,179,530,161,514,144,497,129,477,117,456,108,435,101,412,97,389,96,365,96,0,192,0,192,365]],C:[592,[203,113,191,128,180,144,172,161,164,190,157,219,154,250,153,279,154,310,157,340,164,369,172,398,180,416,191,432,203,446,218,459,236,470,256,479,276,486,297,490,318,492,339,490,359,485,378,478,397,468,413,456,427,441,440,424,449,406,456,387,548,405,541,428,531,449,519,470,505,489,490,507,472,523,453,537,433,550,411,559,389,567,366,573,342,576,318,577,281,575,244,569,221,562,198,551,177,538,157,523,138,507,122,489,107,468,94,446,83,422,73,396,67,370,62,341,59,310,57,279,59,249,62,219,67,188,73,163,83,138,94,114,107,90,122,71,138,52,157,35,177,20,198,8,221,-2,244,-11,281,-16,318,-18,342,-17,366,-14,389,-8,411,-1,433,10,453,22,472,36,490,52,505,70,519,90,531,110,541,132,548,154,456,173,449,153,440,135,427,119,413,104,397,91,378,81,359,73,339,69,318,68,297,69,276,73,256,80,236,89,218,101]],K:[552,[529,0,416,0,198,253,198,0,102,0,102,560,198,560,198,384,276,294,430,560,537,560,339,220]],L:[428,[417,560,417,475,198,475,198,0,102,0,102,560]],N:[672,[197,154,470,560,576,560,576,0,480,0,480,405,208,0,101,0,101,560,197,560]],G:[620,[280,576,318,578,345,576,372,574,390,569,406,562,421,552,435,540,447,527,458,513,458,560,543,560,543,246,297,246,297,331,458,331,458,387,456,402,452,417,445,430,436,443,425,454,418,459,400,471,381,480,360,487,339,491,318,492,296,491,275,487,254,480,235,471,217,459,202,447,189,432,180,416,171,399,163,370,156,340,153,310,152,280,153,250,156,220,163,190,171,162,180,144,189,128,202,114,217,101,235,90,254,80,275,73,296,70,318,68,339,70,360,73,381,80,400,90,418,101,432,113,444,126,454,141,462,157,543,115,529,91,514,71,498,53,479,36,459,21,438,8,415,-1,392,-10,355,-16,318,-17,280,-16,243,-10,220,-1,197,8,176,21,156,36,138,53,121,71,106,91,93,114,81,138,73,163,67,189,61,219,58,250,56,280,58,310,61,341,67,371,73,397,81,422,93,446,106,469,121,489,138,507,156,524,176,539,197,552,220,562,243,570]],S:[548,[485,399,485,378,482,357,476,337,468,318,456,301,443,285,427,271,409,260,390,252,370,246,218,211,206,207,195,200,185,192,178,181,173,170,170,157,169,144,170,131,173,118,180,106,189,96,200,88,212,83,231,77,251,73,271,72,291,73,310,76,329,82,346,90,362,99,376,111,389,126,399,142,474,81,461,63,446,47,428,32,410,19,389,9,368,1,346,-4,318,-8,290,-11,262,-11,233,-8,205,-3,178,4,159,13,140,24,124,37,110,53,97,71,87,90,80,109,76,130,74,150,75,171,79,190,85,210,94,229,105,246,118,261,134,275,150,286,169,296,188,303,339,337,351,341,363,348,373,357,382,368,387,380,391,393,391,406,390,420,386,432,379,444,370,454,359,463,352,467,333,475,313,481,293,484,272,485,251,483,231,480,211,473,188,459,166,442,146,424,129,403,54,463,73,486,95,506,118,523,144,539,170,550,197,559,225,566,253,570,281,571,310,570,339,566,358,562,377,555,396,546,413,535,427,521,442,507,454,490,463,472,472,453,478,434,481,419]],O:[624,[421,562,443,552,465,539,484,524,503,507,520,489,534,469,548,446,558,422,568,397,574,371,580,341,583,310,584,280,583,249,580,219,574,189,568,163,558,138,548,114,534,91,520,71,503,52,484,36,465,21,443,8,421,-2,397,-10,360,-16,323,-18,285,-16,249,-10,225,-2,203,8,182,21,161,36,143,52,127,71,112,91,98,114,87,138,78,163,72,189,66,219,63,249,62,280,63,310,66,341,72,371,78,397,87,422,98,446,112,469,127,489,143,507,161,524,182,539,203,552,225,562,249,570,285,576,323,577,360,576,397,570],[438,447,450,432,461,416,470,399,478,370,484,340,488,310,489,280,488,250,484,220,478,190,470,162,461,144,450,128,438,114,424,101,405,90,386,80,365,73,345,69,323,68,302,69,280,73,260,80,240,90,223,101,208,114,195,128,184,144,177,162,168,190,162,220,158,250,157,280,158,310,162,340,168,370,177,399,184,416,195,432,208,447,223,459,240,471,260,480,280,486,302,490,323,492,345,490,365,486,386,480,405,471,424,459]],W:[732,[182,559,52,0,151,0,240,387,329,0,436,0,525,387,615,0,713,0,582,559,476,559,383,144,289,559]],I:[292,[102,0,198,0,198,560,102,560]]},nC=0xf7d046,rC=.09,iC=.9,aC=.04,oC=e=>e-Math.min(96,e*.115);function sC(e,t){let n=e=>1-2*e,r=oC(t)/t,i=ey(e,1,n(r)),a=i.x-e.position.x;return{near:i.z,far:ey(e,0,n(r-rC)).z,half:Math.min(iC,a-W.lane.width*W.camera.play.follow-aC)}}var cC=class{root=new B;mesh;canvas=document.createElement(`canvas`);drawn=-1;filled=0;constructor(){this.canvas.width=1024,this.canvas.height=220;let e=new gc(this.canvas);e.colorSpace=mt,e.anisotropy=16,this.mesh=new ws(new nd(1,1).rotateX(-Math.PI/2),new os({map:e,transparent:!0,depthWrite:!1,fog:!1})),this.mesh.frustumCulled=!1,this.root.add(this.mesh),this.paint(0)}paint(e){if(e===this.drawn)return;this.drawn=e;let t=this.canvas.getContext(`2d`),{width:n,height:r}=this.canvas;t.clearRect(0,0,n,r);let i=new Path2D,a=0;for(let e of U.painted){let[t,...n]=tC[e];for(let e of n){for(let t=0;t<e.length;t+=2)i[t?`lineTo`:`moveTo`](a+e[t],e[t+1]);i.closePath()}a+=t}let o=new DOMMatrix().translate(12,14).scale((n-24)/a,(r-28)/560),s=new Path2D;s.addPath(i,o),t.strokeStyle=t.fillStyle=`#fff`,t.lineWidth=6,t.lineJoin=`round`,t.stroke(s),t.save(),t.beginPath(),t.rect(0,0,12+(n-24)*e,r),t.clip(),t.fill(s,`evenodd`),t.restore(),this.mesh.material.map.needsUpdate=!0}get ends(){let{position:e,scale:t}=this.mesh;return{near:e.z+t.z/2,far:e.z-t.z/2}}place(e,t,n,r,i,a,o){this.root.visible=!0,this.filled=n<this.filled?n:Math.min(n,this.filled+i*.5),this.paint(r?1:Math.round(this.filled*100)/100),this.mesh.material.color.set(r?nC:l2.line);let s=r&&!o?1+.045*Math.sin(a*7):1,{near:c,far:l,half:u}=sC(e,t);this.mesh.scale.set(u*2*s,1,(c-l)*s),this.mesh.position.set(0,.009,(c+l)/2)}},lC=l2.car,uC={paint:0xe3cb42,dark:0xc2ab30,green:4161372,bed:0xf0ede2,frame:0xb9bdbb,plaster:0xdba887},dC=[{skin:9067068,top:4090700,hair:2366488,bun:!0,hiVis:!0,trousers:4090700,seat:0xf0ede2},{skin:0xe8bd9c,top:4090700,hair:0x9a9a96,beard:!0,hiVis:!0,trousers:4090700,seat:0xf0ede2}],fC=l2.car,pC={paint:0x9a372e,dark:8203816,shutter:0xc3c7c5,line:0xa9aeac,yellow:0xe0c545,cream:0xf0e6c8,ladder:0xcdd1cf,hose:0xd9c89a,cat:0xd58a48,catPale:0xf1dfc2},mC={top:0xb8955a,trousers:0xb8955a,hat:`helmet`,hatColor:0xe0b23a,hiVis:!0,seat:4869973},hC=[{skin:9067068,hair:2366488,...mC},{skin:0xf0c9ad,hair:0xb5652e,...mC},{skin:0xd8a27e,hair:3813160,beard:!0,...mC}],gC=l2.car,_C={paint:0xe8e8e0,dark:0xc4c7c4,blue:3826856,yellow:0xd9cc4a,cone:0xe0702c},vC=l2.car,yC={paint:0xd2a03a,dark:0xb58727,kayak:0xe8743b,can:6126160},bC=l2.car,xC=l2.car,SC={paint:9678922,dark:8033337,body:0xdfe0d6,bins:[4157272,8018492,5140380],beacon:0xf2a62e,lid:0xe8b93a},CC=l2.car,wC={green:4165492,dark:3372897,cream:0xf3ead2,inside:4866100,plum:6965880,jeans:4608095,crust:0xc98d3a,sauce:0xd9642e,cheese:0xf2c65a,pepperoni:0xb5472f},TC=Z(.34,1.86,.02),EC=Math.PI/3;function ew(e){let t=document.createElement(`canvas`);t.width=t.height=256;let n=t.getContext(`2d`);n.fillStyle=`#f3ead2`,n.fillRect(0,0,256,256);let r=(e,t,r,i)=>{n.fillStyle=i,n.beginPath(),n.arc(e,t,r,0,7),n.fill()};r(128,96,70,`#c98d3a`),r(128,96,57,`#f2c65a`);for(let[e,t]of[[105,76],[152,84],[120,122],[156,122]])r(e,t,13,`#b5472f`);n.fillStyle=`#1d1f20`,n.font=`700 58px Overpass`,n.textAlign=`center`,n.fillText(U.pizza,128,232);let i=new gc(t);i.colorSpace=mt,i.anisotropy=8;let a=new ws(new nd(.44,.44),new os({map:i}));return a.position.set(0,1.12,-.66+e*.293),a.rotation.y=e>0?0:Math.PI,a}var tw=l2.car,nw={paint:0xe9e9e1,dark:0xc6c8c2,crate:0x9a7550,ladder:0xb9bdbb},rw={hatchback:function(){let e=new d4,t=new xl;t.moveTo(-1.28,.36),t.lineTo(-1.14,.3),t.absarc(-.82,.3,.32,Math.PI,0,!0),t.lineTo(.56,.3),t.absarc(.88,.3,.32,Math.PI,0,!0),t.lineTo(1.32,.34),t.quadraticCurveTo(1.38,.62,1.3,.8),t.quadraticCurveTo(1,.93,.6,.94),t.lineTo(.47,.94),t.lineTo(.47,.45),t.lineTo(-.35,.45),t.lineTo(-.35,.95),t.lineTo(-1.24,.96),t.quadraticCurveTo(-1.36,.7,-1.28,.36);let n=new xl;n.moveTo(.64,.6),n.lineTo(.64,.94),n.quadraticCurveTo(1,.93,1.3,.8),n.quadraticCurveTo(1.38,.62,1.32,.34),n.lineTo(1.22,.34),n.lineTo(1.2,.6),n.closePath(),e.add(`nose`,T2(n,1.42,.05),bC.paint),e.add(`nose`,G(1.34,.1,.5,.03).translate(0,.9,.42),bC.paint);let r=new xl;r.moveTo(-1.28,.36),r.quadraticCurveTo(-1.36,.7,-1.24,.95),r.lineTo(-1.08,.95),r.lineTo(-1.08,.36),r.closePath(),e.add(`tail`,T2(r,1.42,.05),bC.paint),e.add(`tail`,G(1.66,.17,.2,.06).translate(0,.42,-1.34),bC.trim),e.box(`tail`,1,.34,.04,0,.72,-1.37,bC.paintDark,.02),e.box(`tail`,.95,.29,.05,0,.72,-1.375,bC.paint,.02),e.box(`tail`,.26,.04,.05,0,.83,-1.4,bC.trim,.015);for(let t of[-1,1])e.box(`tail`,.13,.17,.06,t*.61,.68,-1.37,i4.red,.02),e.box(`tail`,.13,.08,.06,t*.61,.82,-1.35,i4.amber,.02);e.put(`tail`,m4(U.numberPlate,.52,.13,.7,-1.406,`#e9c04f`)),e.add(`chassis`,G(1.3,.2,2.3,.04).translate(0,.4,-.02),bC.trim),e.add(`chassis`,G(.44,.6,.14,.05).translate(.33,.86,-.42),bC.seat),e.add(`chassis`,G(.44,.14,.46,.05).translate(.33,.56,-.2),bC.seat);let i=e.add(`bonnet`,G(1.34,.06,.72,.025),bC.paint);i.position.set(0,.965,.92),i.rotation.x=.17;for(let n of[-1,1]){let r=n<0?`sideL`:`sideR`,i=n<0?`doorL`:`doorR`;e.add(r,T2(t,.14,.05).translate(n*.74,0,0),bC.paint),e.add(i,G(.05,.5,.86,.02).translate(n*.805,.68,.06),bC.paintDark),e.add(i,G(.055,.46,.82,.02).translate(n*.812,.68,.06),bC.paint),e.add(i,G(.05,.035,.14,.012).translate(n*.845,.82,-.2),bC.trim),e.add(i,G(.15,.13,.1,.035).translate(n*.89,1.05,.5),bC.paint)}e.add(`roof`,G(1.24,.12,1.3,.05),bC.paint).position.set(0,1.6,-.42);for(let t of[-1,1])e.add(`roof`,q(Z(t*.7,.96,.66),Z(t*.55,1.57,.2),.045),bC.paint),e.add(`roof`,q(Z(t*.7,.96,-1.2),Z(t*.55,1.57,-1.02),.08),bC.paint),e.add(`roof`,q(Z(t*.7,.96,-.36),Z(t*.56,1.57,-.36),.035),bC.trim),e.add(`roof`,q(Z(t*.64,.5,.6),Z(t*.69,.94,.64),.035),bC.trim),e.add(`roof`,q(Z(t*.62,.5,-1.06),Z(t*.68,.94,-1.14),.035),bC.trim);return e.pane(`windscreen`,E2(Z(-.7,.97,.66),Z(.7,.97,.66),Z(.55,1.56,.2),Z(-.55,1.56,.2))),e.pane(`tail`,E2(Z(-.7,.97,-1.2),Z(.7,.97,-1.2),Z(.55,1.56,-1.02),Z(-.55,1.56,-1.02))),e.glint(`windscreen`,E2(Z(-.5,1,.655),Z(-.3,1,.655),Z(-.12,1.53,.243),Z(-.28,1.53,.243))),e.lampPair(`nose`,.54,.7,1.44,.14),e.add(`nose`,G(.56,.14,.08,.03).translate(0,.7,1.37),bC.trim),e.add(`bumper`,G(1.66,.17,.2,.06).translate(0,.42,1.4),bC.trim),e.put(`bumper`,function(){let e=document.createElement(`canvas`);e.width=384,e.height=96;let t=e.getContext(`2d`);t.fillStyle=`#f6f5ef`,t.fillRect(0,0,384,96),t.fillStyle=`#1d1f20`,t.font=`700 80px Overpass`,t.textAlign=`center`,t.fillText(U.numberPlate,192,77);let n=new gc(e);n.colorSpace=mt,n.anisotropy=8;let r=new ws(new nd(.52,.13),new os({map:n}));return r.position.set(0,.43,1.515),r}()),e.wheels(.7,.88,-.82,.27,.24),e.finish(y4(-.33,0,0,{...l2.person,top:l2.person.jumper,holds:`wheel`}),1.65,3.1)},rider:function(){let e=new d4;for(let[t,n]of[[`wheelF`,.64],[`wheelB`,-.6]]){let r=e=>e.rotateZ(Math.PI/2).translate(0,.25,n);e.add(t,r(new V(.25,.25,.14,28)),CC.tyre),e.add(t,r(new V(.13,.13,.17,22)),CC.hub)}e.box(`chassis`,.36,.09,.62,0,.36,.16,wC.dark),e.box(`chassis`,.38,.36,.78,0,.56,-.44,wC.green,.12),e.box(`chassis`,.18,.1,.06,0,.66,-.84,i4.red,.02);for(let t of[-1,1])e.box(`chassis`,.07,.07,.06,t*.16,.65,-.84,i4.amber,.02);e.box(`chassis`,.24,.16,.03,0,.5,-.85,i4.plate,.01),e.box(`seat`,.34,.12,.6,0,.8,-.28,CC.trim,.05);let t=e.add(`shield`,G(.54,.62,.09,.04),wC.green);t.position.set(0,.68,.42),t.rotation.x=-.16,e.add(`shield`,new V(.13,.13,.12,26).rotateX(Math.PI/2).translate(0,.94,.45),wC.green),e.add(`shield`,K(.105,.105,.05,18).translate(0,.94,.51),CC.lamp),e.box(`mudguard`,.2,.07,.46,0,.55,.66,wC.green,.03),e.box(`mudguard`,.24,.13,.03,0,.6,.89,wC.cream,.012),e.box(`box`,.64,.5,.58,0,1.13,-.66,wC.cream,.05),e.box(`box`,.54,.03,.48,0,1.375,-.66,wC.inside,.01);for(let t of[1,-1])e.put(`box`,ew(t));e.box(`lid`,.68,.08,.62,0,1.42,-.66,wC.cream,.035),e.add(`bars`,q(Z(-.33,1.1,.34),Z(.33,1.1,.34),.025),CC.trim);for(let t of[-1,1])e.add(`bars`,q(Z(t*.24,1.1,.34),Z(t*.36,1.1,.34),.038),CC.tyre);let n=(t,n,r)=>{e.add(t,q(n,r,.055),wC.plum),e.add(t,K(.055,.055,.055,12).translate(r.x,r.y,r.z),l2.person.skin)};for(let e of[-1,1])n(`arms`,Z(e*.2,1.14,-.16),Z(e*.28,1.12,.3));n(`armUp`,Z(.2,1.14,-.16),Z(TC.x,TC.y-.09,TC.z)),n(`armUp`,Z(-.2,1.14,-.16),Z(-.17,.86,.14));let r=(t,n,r,i,a,o)=>{e.add(t,new V(n,n,r,o?10:40,1,!1,o?-EC/2:EC/2,o?EC:Math.PI*2-EC).translate(TC.x,TC.y+i,TC.z),a)};for(let[e,t]of[[`pizza`,!1],[`slice`,!0]])r(e,.58,.05,0,wC.crust,t),r(e,.52,.056,.004,wC.sauce,t),r(e,.48,.062,.006,wC.cheese,t);let i=(t,n,r)=>e.add(t,new V(.075,.075,.02,16).translate(TC.x+Math.sin(n)*r,TC.y+.045,TC.z+Math.cos(n)*r),wC.pepperoni);i(`slice`,.08,.36);for(let[e,t]of[[1.1,.35],[2.1,.33],[3.1,.36],[4.2,.34],[5.2,.35],[2.7,.08]])i(`pizza`,e,t);let a=y4(0,.12,.02,{skin:l2.person.skin,top:wC.plum,hair:wC.cream,hat:`helmet`,loose:!0});for(let e of[-1,1])a.push(Y(q(Z(e*.11,.86,-.12),Z(e*.19,.76,.2),.075),wC.jeans),Y(q(Z(e*.19,.76,.2),Z(e*.2,.47,.32),.06),wC.jeans)),a.push(Y(K(.06,.06,.11,12).translate(e*.2,.44,.38),CC.tyre));return e.endings(`armUp`,`pizza`,`slice`).finish(a,.8,1.9)},fourByFour:function(){let e=new d4;e.box(`chassis`,1.36,.22,3,0,.56,0,vC.trim),e.box(`chassis`,.44,.6,.14,.34,1.16,-.42,vC.seat),e.box(`chassis`,.44,.14,.5,.34,.86,-.2,vC.seat);let t=g4(-1.5,1.5,.5,1.26,[[-1,.44],[1,.44]],[[-.46,.5,.64]]);for(let n of[-1,1]){let r=n<0?`L`:`R`;e.add(`side${r}`,T2(t,.14,.04).translate(n*.79,0,0),yC.paint);for(let t of[-1,1])e.box(`side${r}`,.12,.09,1.04,n*.9,.98,t,vC.trim);e.box(`door${r}`,.06,.62,.98,n*.85,.94,.02,yC.dark),e.box(`door${r}`,.066,.56,.92,n*.86,.94,.02,yC.paint),e.box(`door${r}`,.05,.04,.16,n*.9,1.12,-.26,vC.trim),e.box(`door${r}`,.18,.2,.1,n*.97,1.4,.5,vC.trim)}e.box(`nose`,1.44,.7,.98,0,.92,1.02,yC.paint,.07),e.box(`nose`,.8,.22,.06,0,.98,1.52,vC.trim);for(let t of[-.24,0,.24])e.box(`nose`,.05,.2,.05,t,.98,1.55,vC.hub);e.lampPair(`nose`,.55,.98,1.56,.13),e.box(`nose`,.2,.05,.5,0,1.29,1.05,yC.dark),e.box(`tail`,1.44,.72,.16,0,.92,-1.44,yC.paint),e.box(`tail`,1,.6,.03,0,.95,-1.525,yC.dark,.012),e.box(`tail`,.95,.55,.04,0,.95,-1.53,yC.paint,.015),e.box(`tail`,.05,.16,.05,.38,1.02,-1.56,vC.trim,.015),e.box(`tail`,1.5,.14,.12,0,.6,-1.54,vC.trim),e.back(`tail`,.73,.88,-1.53,null,.18),e.box(`tail`,.44,.11,.03,0,.6,-1.61,i4.plate,.01),e.pane(`cabin`,E2(Z(-.68,1.27,-1.4),Z(.68,1.27,-1.4),Z(.66,1.94,-1.36),Z(-.66,1.94,-1.36))),e.box(`cabin`,1.5,.1,1.9,0,2,-.45,yC.paint,.045);for(let t of[-1,1]){e.add(`cabin`,q(Z(t*.7,1.24,.56),Z(t*.66,1.98,.36),.05),yC.paint),e.add(`cabin`,q(Z(t*.7,1.24,-.5),Z(t*.68,1.98,-.5),.045),vC.trim),e.add(`cabin`,q(Z(t*.7,1.24,-1.38),Z(t*.68,1.98,-1.34),.08),yC.paint);for(let n of[.52,-1.34])e.add(`cabin`,q(Z(t*.64,.68,n),Z(t*.69,1.24,n),.035),vC.trim);e.add(`cabin`,q(Z(t*.62,2.12,.4),Z(t*.62,2.12,-1.3),.025),vC.trim)}for(let t of[.3,-.45,-1.2])e.add(`cabin`,q(Z(-.62,2.12,t),Z(.62,2.12,t),.025),vC.trim);e.pane(`cabin`,E2(Z(-.68,1.26,.57),Z(.68,1.26,.57),Z(.62,1.95,.38),Z(-.62,1.95,.38))),e.glint(`cabin`,E2(Z(-.5,1.28,.575),Z(-.28,1.28,.575),Z(-.08,1.93,.395),Z(-.26,1.93,.395))),e.add(`kayak`,ry([[.1,2.34,1.35,.02,.02],[.1,2.3,.8,.2,.13],[.1,2.28,-.4,.28,.16],[.1,2.3,-1.5,.2,.13],[.1,2.36,-2,.02,.02]],30,18),yC.kayak),e.box(`kayak`,.3,.06,.6,.1,2.43,-.35,vC.trim),e.box(`bullBar`,1.7,.2,.16,0,.56,1.62,vC.trim);for(let t of[-.42,.42])e.add(`bullBar`,q(Z(t,.6,1.68),Z(t,1.2,1.66),.035),vC.hub);return e.add(`bullBar`,q(Z(-.42,1.2,1.66),Z(.42,1.2,1.66),.035),vC.hub),e.add(`snorkel`,q(Z(.9,1.26,.76),Z(.86,2.1,.5),.045),vC.trim),e.box(`snorkel`,.12,.16,.16,.86,2.18,.52,vC.trim),e.box(`can`,.34,.46,.2,-.45,1.05,-1.64,yC.can),e.box(`can`,.12,.08,.12,-.52,1.31,-1.64,vC.trim),e.wheels(.76,1,-1,.38,.28),e.finish(y4(-.34,.3,0,{skin:0xf0c9ad,top:4152139,hair:0xe2c37a,bun:!0,shades:!0,holds:`wheel`,trousers:0xe3dccb}),1.85,3.6)},van:function(){let e=new d4;e.box(`chassis`,1.4,.2,3.9,0,.5,-.05,tw.trim),e.box(`chassis`,1.3,.05,2.4,0,.62,-.85,nw.dark),e.box(`chassis`,.46,.5,.5,.05,.88,-1,nw.crate);for(let t of y4(.05,.5,-.8,{skin:0xd8a27e,top:8226964,hair:3813160,beard:!0,holds:`sausageRoll`,seat:nw.crate,trousers:5595243}))e.put(`chassis`,t);e.box(`chassis`,.3,.24,.42,-.48,.76,-.4,5077416);let t=g4(-2.05,.42,.45,2.2,[[-1.3,.4]]),n=g4(.46,2,.45,1.16,[[1.35,.4]]);for(let r of[-1,1]){let i=r<0?`L`:`R`;e.add(`side${i}`,T2(t,.1,.035).translate(r*.83,0,0),nw.paint),e.box(`side${i}`,.03,.06,2.3,r*.885,1.2,-.82,nw.dark),e.add(`nose`,T2(n,.1,.035).translate(r*.82,0,0),nw.paint),e.box(`door${i}`,.05,.72,.5,r*.87,.98,.72,nw.dark),e.box(`door${i}`,.056,.66,.45,r*.877,.98,.72,nw.paint),e.box(`door${i}`,.16,.3,.1,r*.98,1.44,.98,tw.trim)}e.box(`nose`,1.56,.56,.72,0,.9,1.6,nw.paint,.07),e.box(`nose`,.86,.16,.06,0,.98,1.97,tw.trim),e.lampPair(`nose`,.6,.92,2,.13),e.box(`bumper`,1.76,.22,.2,0,.5,1.98,tw.trim),e.box(`cab`,1.5,.1,.62,0,2.02,.7,nw.paint);for(let t of[-1,1])e.add(`cab`,q(Z(t*.76,1.16,1.3),Z(t*.68,2,.92),.05),nw.paint),e.add(`cab`,q(Z(t*.76,.66,.5),Z(t*.7,2,.5),.045),nw.paint);e.pane(`cab`,E2(Z(-.74,1.18,1.31),Z(.74,1.18,1.31),Z(.66,1.98,.95),Z(-.66,1.98,.95))),e.glint(`cab`,E2(Z(-.5,1.2,1.315),Z(-.26,1.2,1.315),Z(-.06,1.96,.965),Z(-.26,1.96,.965))),e.box(`roof`,1.66,.1,2.5,0,2.27,-.82,nw.paint,.045);for(let t of[-1,1])for(let n of[-1.95,.3])e.add(`roof`,q(Z(t*.7,.68,n),Z(t*.7,2.24,n),.035),nw.dark);for(let t of[-.5,-.1])e.add(`roof`,q(Z(t,2.42,.6),Z(t,2.42,-2.1),.03),nw.ladder);for(let t=0;t<7;t++)e.add(`roof`,q(Z(-.5,2.42,.4-t*.38),Z(-.1,2.42,.4-t*.38),.022),nw.ladder);for(let t of[-1,1]){let n=t<0?`rearL`:`rearR`;e.box(n,.76,1.68,.08,t*.4,1.32,-2.08,nw.paint),e.box(n,.46,.44,.03,t*.4,1.76,-2.115,i4.glass,.012);for(let r of[.8,1.86])e.box(n,.05,.14,.04,t*.75,r,-2.12,tw.trim,.012);e.box(n,.1,.26,.04,t*.68,1.12,-2.12,i4.red,.015),e.box(n,.1,.1,.04,t*.68,1.32,-2.12,i4.amber,.015)}return e.box(`rearR`,.05,.3,.04,.1,1.2,-2.125,tw.trim,.012),e.box(`rearL`,.44,.11,.03,-.36,.72,-2.12,i4.plate,.01),e.box(`chassis`,1.66,.16,.14,0,.42,-2.08,tw.trim),e.wheels(.74,1.35,-1.3,.33,.26),e.finish(y4(-.36,.12,.62,{skin:0xe0b08e,top:0xe9a93a,hair:7227955,hat:`hard`,hatColor:0xf3efe2,hiVis:!0,beard:!0,holds:`wheel`}),1.8,4.2)},bus:function(){let e=new d4;e.box(`chassis`,1.5,.2,4.9,0,.5,0,p5.trim),e.box(`chassis`,1.6,.05,4.8,0,.62,0,m5.floor);for(let t of[-1,1])for(let n of[-2.2,1.35])e.add(`chassis`,q(Z(t*.68,.6,n),Z(t*.68,1.92,n),.035),0xe8c24a);let t=g4(-2.5,2.35,.42,1.2,[[-1.6,.42],[1.55,.42]]);for(let n of[-1,1]){let r=n<0?`sideL`:`sideR`,i=n<0?`upperL`:`upperR`;e.add(r,T2(t,.1,.035).translate(n*.88,0,0),m5.paint),e.box(r,.09,.14,4.8,n*.88,1.95,-.08,m5.cream),e.box(i,.09,.5,4.8,n*.88,2.28,-.08,m5.paint),e.box(i,.09,.1,4.8,n*.88,3.4,-.08,m5.paint);for(let t of[-2.44,-1.25,-.05,1.15,2.28])e.box(r,.08,.72,.08,n*.88,1.56,t,m5.paint),e.box(i,.08,.9,.08,n*.88,2.95,t,m5.paint);e.pane(r,E2(Z(n*.88,1.2,-2.4),Z(n*.88,1.2,2.24),Z(n*.88,1.88,2.24),Z(n*.88,1.88,-2.4))),e.pane(i,E2(Z(n*.88,2.53,-2.4),Z(n*.88,2.53,2.24),Z(n*.88,3.36,2.24),Z(n*.88,3.36,-2.4)))}e.box(`nose`,1.84,.74,.16,0,.84,2.44,m5.paint,.06),e.box(`nose`,1.86,.18,.18,0,.46,2.48,p5.trim),e.box(`nose`,.7,.14,.05,0,.8,2.54,p5.trim),e.lampPair(`nose`,.68,.8,2.56,.12),e.pane(`nose`,E2(Z(-.84,1.22,2.44),Z(.84,1.22,2.44),Z(.84,1.92,2.4),Z(-.84,1.92,2.4))),e.box(`frontTop`,1.84,.46,.14,0,2.2,2.4,m5.paint,.05),e.box(`frontTop`,1.2,.26,.04,0,2.2,2.49,2304044);for(let t=0;t<6;t++)e.box(`frontTop`,t%2?.07:.12,.12,.02,-.42+t*.17,2.2,2.515,0xf2b533,.005);for(let t of[-.86,.86])e.box(`frontTop`,.1,.9,.12,t,2.92,2.38,m5.paint);e.pane(`frontTop`,E2(Z(-.82,2.46,2.4),Z(.82,2.46,2.4),Z(.82,3.36,2.36),Z(-.82,3.36,2.36))),e.glint(`frontTop`,E2(Z(-.6,2.48,2.41),Z(-.3,2.48,2.41),Z(-.02,3.34,2.37),Z(-.28,3.34,2.37))),e.box(`rear`,1.84,2.9,.1,0,1.9,-2.52,m5.paint),e.box(`rear`,1.4,.72,.04,0,2.92,-2.57,i4.glass,.015),e.box(`rear`,1.4,.54,.04,0,1.58,-2.57,i4.glass,.015),e.box(`rear`,1.72,.09,.05,0,2.14,-2.575,m5.cream,.02),e.put(`rear`,m4(U.busBack,1.4,.24,2.36,-2.58)),e.box(`rear`,1.1,.34,.04,0,.9,-2.57,m5.dark,.015),e.box(`rear`,1.86,.15,.1,0,.53,-2.57,p5.trim),e.back(`rear`,.76,.92,-2.575,.68,.28),e.box(`roof`,1.84,.12,4.95,0,3.52,-.05,m5.cream,.055);for(let t of[`deck`,`emptied`])e.box(t,1.62,.1,4.5,0,2.02,-.1,m5.floor),h5.forEach((n,r)=>{for(let i of t===`emptied`&&r<6?v4(...g5(r),m5.seat):y4(...g5(r),{...n,seat:m5.seat}))e.put(t,i)});return e.endings(`emptied`),e.wheels(.8,1.55,-1.6,.36,.26),e.finish(y4(-.42,.12,1.75,{skin:9067068,top:3494010,hair:2760989,hat:`peaked`,hatColor:3494010,holds:`wheel`,trousers:2831168}),1.95,5.2)},lorry:function(){let e=new d4;e.box(`chassis`,1.4,.24,4.9,0,.62,-.05,xC.trim),e.box(`nose`,1.84,.95,.2,0,1,2.44,SC.paint,.06),e.box(`nose`,1.1,.24,.06,0,1.12,2.55,xC.trim),e.box(`nose`,1.88,.24,.22,0,.52,2.48,0xf0e6c8);for(let t=0;t<5;t++)e.box(`nose`,.16,.2,.03,-.72+t*.36,.52,2.585,xC.trim,.01);e.lampPair(`nose`,.7,.84,2.56,.13);let t=g4(1.28,2.4,.5,1.46,[[1.75,.4]]);for(let n of[-1,1]){let r=n<0?`doorL`:`doorR`;e.add(r,T2(t,.1,.03).translate(n*.87,0,0),SC.paint),e.box(r,.05,.05,.18,n*.94,1.3,1.5,xC.trim),e.box(r,.14,.42,.1,+n,1.85,2.3,xC.trim)}e.box(`cab`,1.8,.14,1.3,0,2.4,1.82,SC.paint,.06);for(let t of[-1,1])e.add(`cab`,q(Z(t*.84,1.46,2.42),Z(t*.82,2.38,2.34),.05),SC.paint),e.add(`cab`,q(Z(t*.84,.78,1.26),Z(t*.82,2.38,1.26),.05),SC.paint),e.add(`cab`,new V(.1,.12,.16,18).translate(t*.6,2.54,1.9),SC.beacon);e.pane(`cab`,E2(Z(-.82,1.48,2.45),Z(.82,1.48,2.45),Z(.8,2.34,2.37),Z(-.8,2.34,2.37))),e.glint(`cab`,E2(Z(-.6,1.5,2.455),Z(-.32,1.5,2.455),Z(-.06,2.32,2.38),Z(-.3,2.32,2.38)));let n=g4(-1.95,1.12,.6,2.72,[[-1.35,.42]]);for(let t of[-1,1]){let r=t<0?`sideL`:`sideR`;e.add(r,T2(n,.1,.035).translate(t*.88,0,0),SC.body);for(let n of[-.8,0,.8])e.box(r,.05,1.9,.1,t*.95,1.72,n,SC.paint)}e.box(`top`,1.84,.12,3.1,0,2.8,-.42,SC.body,.05),e.box(`hopper`,1.84,1.5,.5,0,1.95,-2.28,SC.paint,.1),e.box(`hopper`,1.7,.5,.5,0,.98,-2.24,SC.dark,.08),e.box(`hopper`,1.3,.62,.04,0,1.72,-2.53,xC.trim,.015),e.box(`hopper`,1.3,.1,.1,0,1.38,-2.54,SC.dark,.03);for(let t of[-1,1])e.add(`hopper`,q(Z(t*.78,1.36,-2.54),Z(t*.78,2.5,-2.54),.04),xC.hub);e.back(`hopper`,.74,1.02,-2.5,1,.2),e.box(`chassis`,1.8,.2,.12,0,.56,-2.48,0xf0e6c8);for(let t=0;t<5;t++)e.box(`chassis`,.16,.17,.03,-.72+t*.36,.56,-2.55,xC.trim,.01);return[[-.5,.55],[.45,.1],[-.3,-.85]].forEach(([t,n],r)=>{e.box(`bin${r+1}`,.6,.95,.62,t,1.28,n,SC.bins[r],.06),e.box(`bin${r+1}`,.68,.09,.72,t,1.79,n,SC.bins[r],.03),e.box(`bin${r+1}`,.5,.06,.08,t,1.72,n-.38,xC.trim)}),e.box(`lid`,1,.12,.95,.35,2.35,-.5,SC.lid,.045),e.box(`lid`,.5,.08,.1,.35,2.43,-.95,xC.trim),e.wheels(.78,1.75,-1.35,.4,.28,!0),e.finish(y4(-.4,.42,1.72,{skin:0xc98f66,top:0xe8743b,hair:2892060,hat:`beanie`,hatColor:3494010,hiVis:!0,holds:`wheel`,trousers:0xd9692f}),1.95,5.2)},policeCar:function(){let e=new d4;e.box(`chassis`,1.36,.22,3,0,.5,0,gC.trim),e.box(`chassis`,.44,.6,.14,.34,1.06,-.42,gC.seat),e.box(`chassis`,.44,.14,.5,.34,.78,-.2,gC.seat);let t=g4(-1.55,1.5,.44,1.2,[[-1,.42],[1.02,.42]],[[-.46,.52,.6]]);for(let n of[-1,1]){let r=n<0?`L`:`R`;e.add(`side${r}`,T2(t,.14,.04).translate(n*.79,0,0),_C.paint),e.box(`door${r}`,.06,.62,1,n*.85,.88,.03,_C.dark),e.box(`door${r}`,.066,.56,.94,n*.86,.88,.03,_C.paint),e.box(`door${r}`,.18,.18,.1,n*.97,1.3,.5,gC.trim);for(let t=0;t<3;t++)for(let i of[0,1])e.box(`door${r}`,.03,.15,.3,n*.9,.86+i*.15,-.28+t*.31,(t+i)%2?_C.blue:_C.yellow,.005);for(let[t,i]of[[-1.38,2],[.68,2]])for(let a=0;a<i;a++)for(let i of[0,1])e.box(`side${r}`,.03,.15,.3,n*.875,.96+i*.15,t+.15+a*.31,(a+i)%2?_C.blue:_C.yellow,.005)}e.box(`nose`,1.44,.62,1,0,.86,1.02,_C.paint,.07),e.box(`nose`,.84,.18,.06,0,.9,1.53,gC.trim),e.lampPair(`nose`,.57,.9,1.56,.12);for(let t=0;t<8;t++)e.box(`nose`,.17,.1,.03,-.6+t*.171,1.1,1.53,t%2?_C.blue:_C.yellow,.005);e.put(`nose`,h4(`POLICE`,1.16,.4,[0,1.185,1.06],-Math.PI/2,`#e8e8e0`,`#27477f`)),e.box(`bumper`,1.72,.2,.18,0,.5,1.62,gC.trim),e.box(`bumper`,.46,.12,.03,0,.52,1.72,0xf6f5ef,.01),e.box(`tail`,1.44,.7,.16,0,.86,-1.48,_C.paint);for(let t=0;t<8;t++)e.box(`tail`,.17,.12,.03,-.6+t*.171,1.08,-1.57,t%2?_C.blue:_C.yellow,.005);e.back(`tail`,.73,.86,-1.56,.7,.2),e.box(`cabin`,1.46,.1,1.85,0,1.9,-.46,_C.paint,.045);for(let t of[-1,1])e.add(`cabin`,q(Z(t*.7,1.18,.62),Z(t*.64,1.88,.36),.05),_C.paint),e.add(`cabin`,q(Z(t*.7,1.18,-.5),Z(t*.67,1.88,-.5),.045),gC.trim),e.add(`cabin`,q(Z(t*.7,1.18,-1.42),Z(t*.67,1.88,-1.32),.08),_C.paint);e.pane(`cabin`,E2(Z(-.68,1.2,.63),Z(.68,1.2,.63),Z(.6,1.86,.38),Z(-.6,1.86,.38))),e.glint(`cabin`,E2(Z(-.5,1.22,.635),Z(-.28,1.22,.635),Z(-.08,1.84,.395),Z(-.26,1.84,.395))),e.box(`cabin`,1.24,.52,.04,0,1.54,-1.4,i4.glass,.015),e.box(`lights`,1.3,.07,.34,0,1.99,-.28,gC.trim,.03),e.bluePair(`lights`,.35,2.06,-.28,.29,.13,.17),e.box(`lights`,.14,.13,.3,0,2.07,-.28,0xf0f0ea,.03),e.box(`cone`,.86,.08,.86,0,.72,-1,_C.cone,.03),e.add(`cone`,new V(.07,.31,.92,26).translate(0,1.2,-1),_C.cone);for(let[t,n]of[[1.12,.222],[1.36,.16]])e.add(`cone`,new V(n-.02,n+.028,.15,26).translate(0,t,-1),0xf3f1e8);return e.wheels(.76,1.02,-1,.36,.26),e.endings(`cone`).finish(y4(-.34,.24,.02,{skin:0xc98f66,top:0xd6cb45,hair:2892060,hat:`peaked`,hatColor:2568508,hiVis:!0,holds:`wheel`,trousers:2568508}),1.85,3.5)},ambulance:function(){let e=new d4;e.box(`chassis`,1.4,.2,3.9,0,.5,-.05,lC.trim),e.box(`chassis`,1.4,.05,2.4,0,.62,-.85,0xc6c8c2);let t=g4(-2.05,.42,.45,2.5,[[-1.3,.4]]),n=g4(.46,2,.45,1.16,[[1.35,.4]]);for(let r of[-1,1]){let i=r<0?`L`:`R`;e.add(`side${i}`,T2(t,.1,.035).translate(r*.86,0,0),uC.paint);for(let t=0;t<6;t++)for(let n of[0,1])(t+n)%2&&e.box(`side${i}`,.03,.26,.4,r*.92,1.1+n*.26,-1.84+t*.4,uC.green,.005);e.add(`nose`,T2(n,.1,.035).translate(r*.82,0,0),uC.paint),e.box(`door${i}`,.05,.72,.5,r*.87,.98,.72,uC.dark),e.box(`door${i}`,.056,.66,.45,r*.877,.98,.72,uC.paint),e.box(`door${i}`,.16,.34,.1,r*.99,1.46,.98,lC.trim)}e.box(`nose`,1.56,.56,.72,0,.9,1.6,uC.paint,.07),e.box(`nose`,.86,.13,.06,0,.82,1.97,lC.trim),e.lampPair(`nose`,.62,.86,2,.12);for(let t=0;t<8;t++)t%2&&e.box(`nose`,.19,.12,.03,-.66+t*.19,1.1,1.965,uC.green,.005);e.put(`nose`,h4(`AMBULANCE`,1.42,.32,[0,1.19,1.63],-Math.PI/2,`#e3cb42`,`#2c5d43`,!0)),e.box(`bumper`,1.76,.22,.2,0,.5,1.98,lC.trim),e.box(`cab`,1.5,.1,.62,0,2.02,.7,uC.paint);for(let t of[-1,1])e.add(`cab`,q(Z(t*.76,1.16,1.3),Z(t*.68,2,.92),.05),uC.paint),e.add(`cab`,q(Z(t*.76,.66,.5),Z(t*.7,2,.5),.045),uC.paint);e.bluePair(`cab`,.44,2.13,.72,.24,.11,.15),e.box(`cab`,1.4,.06,.3,0,2.07,.72,lC.trim,.02),e.pane(`cab`,E2(Z(-.74,1.18,1.31),Z(.74,1.18,1.31),Z(.66,1.98,.95),Z(-.66,1.98,.95))),e.glint(`cab`,E2(Z(-.5,1.2,1.315),Z(-.26,1.2,1.315),Z(-.06,1.96,.965),Z(-.26,1.96,.965))),e.box(`roof`,1.76,.12,2.56,0,2.56,-.8,uC.paint,.05),e.box(`roof`,1.62,.42,.08,0,2.32,.42,uC.paint,.03);for(let t=0;t<8;t++)t%2&&e.box(`roof`,.2,.14,.03,-.7+t*.2,2.3,.47,uC.green,.005);for(let t of[-1,1]){let n=t<0?`rearL`:`rearR`;e.box(n,.8,1.9,.08,t*.42,1.44,-2.08,uC.paint),e.box(n,.5,.46,.03,t*.42,1.95,-2.115,i4.glass,.012);for(let r=0;r<4;r++)for(let i of[0,1])(r+i)%2&&e.box(n,.18,.2,.02,t*.42-.28+r*.19,1.16+i*.2,-2.125,uC.green,.004);e.box(n,.1,.24,.04,t*.74,.84,-2.12,i4.red,.015),e.box(n,.1,.1,.04,t*.74,1.04,-2.12,i4.amber,.015)}e.box(`chassis`,1.66,.16,.14,0,.42,-2.08,lC.trim),e.box(`stretcher`,1.46,.13,.6,0,1.04,-.92,uC.bed,.05),e.box(`stretcher`,1.5,.05,.64,0,.95,-.92,uC.frame,.02);for(let t of[-1,1])for(let n of[-1.16,-.68])e.add(`stretcher`,q(Z(t*.62,.94,n),Z(t*.62,.74,n),.025),uC.frame),e.add(`stretcher`,new V(.07,.07,.05,16).rotateX(Math.PI/2).translate(t*.62,.72,n),lC.tyre);dC.forEach((t,n)=>{let r=n?.36:-.36;for(let n of y4(r,.44,-.72,t))e.put(`stretcher`,n);e.add(`stretcher`,new V(.105,.09,.19,18).translate(r,1.34,-.56),n?6262704:0xc77d9a),e.add(`stretcher`,new V(.088,.088,.01,18).translate(r,1.44,-.56),9067066)}),e.wheels(.74,1.35,-1.3,.33,.26);for(let t of[.6,.6+Math.PI/2])e.add(`wheelFR`,new bc(.02,.13,.5).rotateX(t).translate(.594,.33,1.35),uC.plaster);return e.finish(y4(-.36,.12,.62,{skin:0xf0c9ad,top:4090700,hair:0xb5652e,hiVis:!0,holds:`wheel`,trousers:4090700}),1.85,4.2)},fireEngine:function(){let e=new d4;e.box(`chassis`,1.4,.24,4.9,0,.62,-.05,fC.trim),hC.forEach((t,n)=>{for(let r of y4((n-1)*.5,.42,.35,t))e.put(`chassis`,r)}),e.box(`nose`,1.84,.95,.2,0,1,2.44,pC.paint,.06),e.box(`nose`,1.1,.2,.06,0,.84,2.55,fC.trim),e.put(`nose`,h4(`FIRE`,1,.34,[0,1.17,2.553],0,`#9a372e`,`#f0e6c8`)),e.box(`nose`,1.88,.24,.22,0,.52,2.48,pC.cream);for(let t=0;t<5;t++)e.box(`nose`,.16,.2,.03,-.72+t*.36,.52,2.585,pC.paint,.01);e.lampPair(`nose`,.72,.88,2.56,.13);let t=g4(.72,2.4,.5,1.46,[[1.75,.4]]);for(let n of[-1,1]){let r=n<0?`doorL`:`doorR`;e.add(r,T2(t,.1,.03).translate(n*.87,0,0),pC.paint),e.box(r,.03,.14,1.6,n*.93,1.3,1.56,pC.yellow,.01),e.box(r,.14,.42,.1,+n,1.85,2.3,fC.trim)}e.box(`cab`,1.8,.14,1.75,0,2.4,1.6,pC.paint,.06),e.box(`cab`,1.5,.08,.34,0,2.5,2,fC.trim,.03);for(let t of[-1,1])e.add(`cab`,q(Z(t*.84,1.46,2.42),Z(t*.82,2.38,2.34),.05),pC.paint),e.add(`cab`,q(Z(t*.84,1.46,.8),Z(t*.82,2.38,.8),.05),pC.paint);e.bluePair(`cab`,.46,2.58,2,.27,.13,.17),e.pane(`cab`,E2(Z(-.82,1.48,2.45),Z(.82,1.48,2.45),Z(.8,2.34,2.37),Z(-.8,2.34,2.37))),e.glint(`cab`,E2(Z(-.6,1.5,2.455),Z(-.32,1.5,2.455),Z(-.06,2.32,2.38),Z(-.3,2.32,2.38)));let n=g4(-2.45,.66,.6,2.42,[[-1.35,.42]]);for(let t of[-1,1]){let r=t<0?`sideL`:`sideR`;e.add(r,T2(n,.1,.035).translate(t*.88,0,0),pC.paint);for(let n of[-2.02,-1.12,-.22]){e.box(r,.04,1,.76,t*.94,1.8,n,pC.shutter,.01);for(let i=0;i<4;i++)e.box(r,.05,.03,.72,t*.945,1.45+i*.22,n,pC.line,.005)}e.box(r,.03,.14,3,t*.94,1.18,-.9,pC.yellow,.01)}e.box(`top`,1.84,.12,3.15,0,2.48,-.9,pC.dark,.05),e.box(`rear`,1.84,1.7,.12,0,1.6,-2.5,pC.paint,.05);for(let t=0;t<4;t++)for(let n of[-1,1]){let r=e.add(`rear`,q(Z(n*.1,.92+t*.4,-2.575),Z(n*.86,1.22+t*.4,-2.575),.05).scale(1,1,1),t%2?pC.yellow:pC.cream);r.renderOrder=0}e.back(`rear`,.74,1,-2.57,.84,.2),e.box(`chassis`,1.8,.2,.12,0,.56,-2.48,pC.cream),e.add(`ladder`,new V(.34,.38,.16,24).translate(0,2.63,-1.75),fC.trim);for(let t of[-.31,.31])e.add(`ladder`,q(Z(t,2.84,-1.8),Z(t,2.84,1.95),.04),pC.ladder),e.add(`ladder`,q(Z(t,3,-1.6),Z(t,3,1.75),.022),pC.ladder);for(let t=0;t<11;t++)e.add(`ladder`,q(Z(-.31,2.84,-1.7+t*.35),Z(.31,2.84,-1.7+t*.35),.028),pC.ladder);e.add(`reel`,new V(.3,.3,.42,24).rotateZ(Math.PI/2).translate(.55,2.72,-2.15),pC.hose);for(let t of[.32,.78])e.add(`reel`,new V(.37,.37,.04,24).rotateZ(Math.PI/2).translate(t,2.72,-2.15),fC.trim);e.add(`cat`,ry([[0,1.3,-.98,.3,.2],[0,1.48,-.92,.33,.3],[0,1.75,-.78,.22,.24],[0,1.92,-.7200000000000001,.14,.14]].map(([e,t,n,r,i])=>[e,t,n,r,i]),24,20),pC.cat),e.add(`cat`,K(.15,.24,.08,16).translate(0,1.58,-.6000000000000001),pC.catPale),e.add(`cat`,K(.27,.23,.22,22).translate(0,2.08,-.68),pC.cat),e.add(`cat`,K(.12,.09,.08,14).translate(0,2,-.49000000000000005),pC.catPale),e.add(`cat`,K(.028,.02,.02,10).translate(0,2.045,-.41500000000000004),9062978);for(let t of[-1,1])e.add(`cat`,new Cc(.105,.2,4).rotateY(Math.PI/4).translate(t*.17,2.3,-.7000000000000001),pC.cat),e.add(`cat`,K(.034,.045,.02,12).translate(t*.105,2.1100000000000003,-.47500000000000003),l2.duck.eye),e.add(`cat`,K(.1,.07,.13,14).translate(t*.13,1.2,-.6200000000000001),pC.catPale);return e.add(`cat`,ry([[.2,1.22,-1,.08,.08],[.46,1.24,-.92,.085,.085],[.62,1.4000000000000001,-.8,.08,.08],[.6,1.62,-.78,.055,.055]],20,12),pC.cat),e.wheels(.78,1.75,-1.35,.4,.28,!0),e.endings(`cat`).finish(y4(-.4,.42,1.72,{skin:0xe0b08e,hair:7227955,holds:`wheel`,...mC}),1.95,5.2)}},iw=[`sunday`,`weekday`,`rushHour`],aw={sunday:{speed:8,gap:2.4,spare:4,seed:.75,company:.8,tooBig:.7,oneBigger:1},weekday:{get speed(){return W.speed.vehicle},get gap(){return W.traffic.gap},get spare(){return W.hits.spare},seed:1,company:1,tooBig:.7,oneBigger:.7},rushHour:{speed:13,gap:1.5,spare:2,seed:1.25,company:1.4,tooBig:.95,oneBigger:.7}};function ow(e=W.smash){let t=[0,1,2,3].map(t=>e.freeze+t*e.beatSpacing),n=t[3]+e.settle,r=n+e.driver,i=r+e.pause,a=i+e.lastPart,o=a+e.linger;return{beats:t,collapsed:n,driverDone:r,pauseEnd:i,lastLands:a,clearFrom:o,clearBy:o+e.clear}}var sw=e=>{let t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)};function cw(e,t=ow(),n=W.smash.pushIn){let r=W.smash.fall;return n*sw(e/(.35*r))*(1-sw((e-t.lastLands-.1*r)/(.7*r)))}var lw=W.hunter,uw=class{setting;all;dice;constructor(e,t,n){this.setting=n,this.dice=e*40692%0x7fffff06+1;let r=this.roll()<.5?-1:1;this.all=t.map(([e,t],n)=>{n&&this.roll()<.7&&(r=r===1?-1:1);let i=(this.roll()-.5)*lw.stray;return{id:n+1,side:r,trick:t,at:(e+i)*W.speed.waddle+lw.pops,state:`hiding`,time:0,here:n?null:9,lane:r,barrels:1,result:null,wheel:null,set:!1}})}roll(){return this.dice=this.dice*48271%0x7fffffff,this.dice/0x7fffffff}get lock(){return lw.lock[this.setting]*(this.now?.result?lw.second:1)}get now(){return this.all.find(e=>e.state===`aiming`||e.state===`locked`)}stage(e){return this.all.some(t=>{let n=t.at-e,r=t.trick===`trap`?lw.peeks:lw.pops;return t.state===`hiding`?n<r+lw.hush&&n>r-lw.waits:t.trick===`trap`?t.state===`aiming`&&n>lw.string+4:t.state===`aiming`||t.state===`locked`||t.state===`done`&&t.time<lw.after})}live(e){let t=this.all.find(t=>t.trick===`trap`&&t.at>e);return!!t&&t.state!==`floored`}aim(e,t){let n=this.now;if(!n||n.wheel!==null||e!==n.side||n.trick===`shot`&&n.state===`aiming`&&!n.result)return!1;let r=n.at-t.walked-W.speed.waddle*W.street.wheel;return r>lw.reach.far||r<lw.reach.near?!1:(n.wheel=W.street.wheel,!0)}put(e,t,n){let r=n+(e===`trap`?lw.sets+1:lw.pops+5);for(let e=this.all.length-1;e>=0;e--){let t=this.all[e];t.state===`hiding`&&!t.set&&t.at>n&&Math.abs(t.at-r)<16&&this.all.splice(e,1)}for(let e of this.all)e.at>r&&(e.here=null);let i=Math.max(0,...this.all.map(e=>e.id))+1,a=this.all.findIndex(e=>e.at>r);this.all.splice(a<0?this.all.length:a,0,{id:i,side:t,trick:e,at:r,state:`hiding`,time:0,here:null,lane:t,barrels:1,result:null,wheel:null,set:!1})}mob(e,t){let n=this.now;return n&&n.at-t.walked<e&&n.at>t.walked?this.floor(n):null}floor(e){return e.state=`floored`,e.time=0,e.wheel=null,{type:`floored`,hunter:e}}step(e,t,n,r=!1,i=!1){let a=[],o=this.all.find(e=>e.at-t.walked>-lw.leaves);for(let s of this.all){let c=s.at-t.walked;if(s.here!==null)s.here+=e;else if(s===o)s.here=0;else break;if(c>70)break;if(c<-lw.behind)continue;s.time+=e;let l=e=>{s.state=e,s.time=0};s.wheel!==null&&(s.wheel-=e)<=0?a.push(this.floor(s)):r||(s.trick===`trap`&&!s.set&&c<lw.sets&&c>lw.sets-lw.late&&(s.set=!0,a.push({type:`sets`,hunter:s})),s.state===`hiding`&&(s.trick===`trap`?s.set&&c<lw.peeks:c<lw.pops&&c>lw.pops-lw.waits&&!i)&&!this.now?(l(`aiming`),s.barrels=s.trick===`trap`?1:lw.shots[this.setting]+(t.full?lw.more:0),a.push({type:`pops`,hunter:s})):s.state===`aiming`&&s.trick===`trap`?c<lw.string&&l(`done`):s.state===`aiming`?(s.lane=t.lane,s.time>=(s.result?lw.again:lw.aims)&&!n&&t.way(this.lock)?(l(`locked`),a.push({type:`locks`,hunter:s})):c<lw.gives&&l(`done`)):s.state===`locked`&&s.time>=this.lock&&(s.barrels--,s.result=t.lane===s.lane?`hit`:`miss`,a.push({type:`fires`,hunter:s,lane:s.lane}),s.barrels>0&&s.result===`miss`&&c>lw.gives?l(`aiming`):l(`done`)))}return a}},dw=1/120,fw=58,pw=-14,mw=4.5,hw=class{rng;plan;perks;setting;clock=0;walked=0;score=0;smashes=0;eaten={road:0,wreck:0};hits=0;lane=0;x=0;size=1;meter=0;safe=0;bread=0;slow=0;swarm=null;screen=null;street;hunting;over=null;vehicles=[];wrecks=[];items=[];events=[];only=null;pick=`both`;beginner=!1;hunted=!0;calm=!1;queue=[];spare=0;ids=0;wave=0;nextWave=36;lastLane=0;nextSeed=8;seedLane=1;nextPower=14;lastPower=`slow`;planned=null;nextScreen=0;taken=0;been=new Set;thrown=0;emptied=!1;turn={};flow;needed;constructor(e=1,t=uv.duckLane,n=w0,r=!0,i=`weekday`){this.rng=e,this.plan=t,this.perks=n,this.setting=i,this.flow=aw[i],this.needed=t.seed.map(e=>Math.round(e*this.flow.seed)),this.hunting=t.hunter.length?new uw(e,t.hunter,i):null,this.street=r&&t.people.length?new Sv(e,t.people,t.from[t.vehicles.findIndex(e=>e.includes(`bus`))],this.hunting?.all):null}get spares(){return Math.max(0,this.flow.spare+this.perks.lives-this.hits)}get breadFor(){return W.power.bread.seconds+this.perks.pickup+this.perks.breadTime}get slowFor(){return W.power.slow.seconds+this.perks.pickup+this.perks.slowTime}get ducklings(){return W.power.swarm.ducklings+this.perks.ducklings}get safeFor(){return W.hits.safe+this.perks.safe}get top(){return this.plan.vehicles.length}get seed(){return this.eaten.road+this.eaten.wreck}get strength(){return Math.min(this.top,this.size+ +(this.bread>0))}get front(){return(e=>.87*W.duck.scale[e-1])(this.size)}get progress(){let e=this.needed;return this.size>=this.top?1:(this.seed-e[this.size-1])/(e[this.size]-e[this.size-1])}get frozen(){return this.wrecks.some(e=>!e.swarm&&e.time<W.smash.freeze)}get speed(){return this.flow.speed*(this.hurrying?W.power.swarm.hurry:this.slow>0?W.power.slow.traffic:1)}get hurrying(){return this.emptied&&!this.planned&&!this.over}get ready(){return this.meter>=1&&this.swarm===null&&!this.over}get moving(){return this.queue.length>0}steer(e){!this.over&&this.queue.length<2&&this.queue.push(e)}release(){return this.ready?(this.meter=0,this.swarm=-3,this.events.push({type:`swarm`}),!0):!1}advance(e){for(this.spare+=Math.min(e,.1);this.spare>=dw;)this.spare-=dw,this.step()}setSize(e){this.size=Math.min(e,this.top),this.eaten={road:this.needed[this.size-1],wreck:0}}pace(e){let{speed:t}=W.smash,n=1/0;for(let t of this.vehicles)t.lane===e.lane&&!t.done&&t.d>e.at&&(n=Math.min(n,t.d));let r=(n-e.at-ny[e.type].depth)/this.speed-dw;return r<=0?1e6:Math.max(t,(ow().clearBy-e.time)/r)}random(){return this.rng=this.rng*16807%0x7fffffff,this.rng/0x7fffffff}step(){let e=this.frozen,t=ow();for(let e of this.wrecks)e.time+=dw*this.pace(e),this.pay(e,t.lastLands,t.clearBy);if(this.wrecks=this.wrecks.filter(e=>e.time<t.clearBy),this.runScreen(t.lastLands),e)return;this.clock+=dw,this.safe=Math.max(0,this.safe-dw);let n=this.vehicles.some(e=>!e.done&&e.lane===this.lane&&ny[e.type].size===this.size+1&&e.d>0&&e.d<W.power.bread.hold*(this.flow.speed/W.speed.vehicle));this.bread>0&&(this.bread=Math.max(n?dw:0,this.bread-dw)),this.slow=Math.max(0,this.slow-dw);let r=this.over===`lost`?0:W.speed.waddle*dw;this.walked+=r;for(let e of this.wrecks)e.swarm&&(e.at-=r);this.move(),this.traffic(),this.road(r),this.pavements(),this.hunt(),this.runSwarm(),!this.over&&this.clock>this.plan.length&&!this.vehicles.length&&!this.wrecks.length&&this.end(!0)}end(e){this.over=e?`won`:`lost`,this.queue=[],this.events.push({type:`end`,won:e})}move(){let e=this.lane*W.lane.width,t=W.lane.width/W.steer/(this.bread>0?W.power.bread.laneChange:1)*(1+this.perks.lane)*dw;if(Math.abs(e-this.x)>t){this.x+=Math.sign(e-this.x)*t;return}if(this.x=e,!this.queue.length)return;let n=this.lane+this.queue[0];Math.abs(n)>1?this.queue.shift():this.vehicles.some(e=>e.lane===n&&!e.done&&e.d<=this.front&&e.d+ny[e.type].length>-.7)||(this.queue.shift(),this.lane=n,this.events.push({type:`steer`}))}traffic(){this.emptied&&this.vehicles.some(e=>!e.done&&e.d>0&&e.d<W.power.swarm.until*this.flow.speed)&&(this.emptied=!1);let e=this.speed*dw;for(let t of this.vehicles){let n=t.d;t.d-=e,!t.honked&&t.d<fw+this.flow.speed*this.perks.horn&&(t.honked=!0,ny[t.type].size>this.strength&&this.events.push({type:`horn`,vehicle:t})),t.done||this.over||t.lane!==this.lane||t.d>this.front||n<=this.front-1.2||(this.strength>=ny[t.type].size?this.smash(t,!1):this.safe===0&&this.hit(t))}this.vehicles=this.vehicles.filter(e=>!e.done&&e.d>pw),this.nextWave-=e,this.nextWave<80&&this.clock+this.nextWave/this.flow.speed<this.plan.length&&this.spawn()}smash(e,t){e.done=!0;let n=e.type===`rider`&&!t?this.pizzaSide(e):null,r=e.type===`bus`&&!t&&this.canThrow(),i=this.clock>=this.taken&&!this.stage&&(!this.saving||this.pick===`C`),a=e.type===`rider`?n&&i?`A`:`B`:r&&i?`C`:this.pick===`A`||this.pick===`B`?this.pick:this.turn[e.type]??`A`;a!==`C`&&(this.turn[e.type]=a===`A`?`B`:`A`);let o=ny[e.type],s=ow().clearBy/W.smash.speed*this.speed,c=t=>this.vehicles.some(n=>n!==e&&!n.done&&n.lane===t&&n.d+ny[n.type].length>e.d&&n.d<e.d+o.length+s),l={id:++this.ids,type:e.type,version:a,lane:e.lane,at:t?e.d:this.front,time:0,swarm:t,seed:o.seed,busy:{left:c(e.lane-1),right:c(e.lane+1)}};n&&(l.side=n===1?-1:1,this.stick(`pizza`,n,l,i)),r&&(this.thrown++,this.stick(`passengers`,e.lane===1?-1:1,l,i)),t||this.hunting?.aim(e.lane,this.quarry)||this.stage||this.street?.smashed({lane:e.lane,bus:e.type===`bus`,bin:e.type===`lorry`},this.view),this.wrecks.push(l),this.smashes++,this.score+=this.worth(e.type),!t&&this.swarm===null&&this.meter<1&&(this.meter=Math.min(1,this.meter+W.power.perSmash*(1+this.perks.meter)),this.meter>.999&&(this.meter=1,this.events.push({type:`ready`}))),this.events.push({type:`smash`,wreck:l})}hides(e,t,n){return n>this.size&&t!==-e}pizzaSide(e){if(this.pick===`B`||this.planned||this.clock<this.nextScreen)return null;let t=[1,-1].filter(t=>t!==e.lane&&!this.vehicles.some(e=>!e.done&&e.d>0&&this.hides(t,e.lane,ny[e.type].size)));return t.length>1?t[this.random()<.5?0:1]:t[0]??null}stick(e,t,n,r){this.planned={kind:e,side:t,time:0,from:n},this.nextScreen=this.clock+W.screen.every,r&&this.take(this.planned)}take(e){this.screen=e,this.taken=this.clock+W.screen.every,this.been.add(e.kind)}get saving(){let{after:e,until:t}=W.letters;return!!this.street&&this.plan.people.includes(`postie`)&&!this.been.has(`letters`)&&(this.been.has(`pizza`)||this.clock>=e)&&this.clock<t*this.plan.length}view=(e=>({get walked(){return e.walked},get front(){return e.front},get buses(){return e.stage?[]:e.vehicles.filter(e=>e.type===`bus`&&!e.done).map(e=>e.d)},clear:(t,n)=>e.swarm===null&&!e.vehicles.some(r=>!r.done&&r.lane===t&&r.d+ny[r.type].length>0&&r.d-e.speed*W.street.wheel<n+1),post:t=>e.post(t)}))(this);get letterPace(){return Math.max(1,W.letters.over/(75.5/this.flow.speed-W.screen.clear))}post(e){if(this.screen||this.over||this.emptied||this.clock<this.taken||this.stage)return!1;let t=[1,-1].filter(e=>e!==this.lane&&!this.vehicles.some(t=>!t.done&&t.d>0&&this.hides(e,t.lane,ny[t.type].size)));return t.length?(this.take({kind:`letters`,side:t[+(t.length>1&&e<.5)],time:0,from:null}),!0):!1}worth(e){let{points:t,bigPoints:n,carPoints:r,ticket:i}=this.perks,{size:a}=ny[e],o=Math.min(E0,t+(a>=3?n:0)+(e===`hatchback`?r:0));return Math.round(ny[e].points*(1+o))*(i&&this.smashes%Math.round(10/i)===0?2:1)}pavements(){let e=this.street?.step(dw,this.view);e&&!this.over&&(this.score+=Math.round(W.street.points*(1+this.perks.points)),this.events.push({type:`street`,person:e}))}canThrow(){return this.calm||this.planned||this.pick===`A`||this.pick===`B`||this.pick!==`C`&&(this.clock<this.nextScreen||this.thrown>=W.passengers.most)?!1:!this.vehicles.some(e=>!e.done&&e.d>0&&ny[e.type].size>this.size)}runScreen(e){this.screen?.kind===`letters`&&(this.screen.time+=.008333333333333333*this.letterPace)>W.letters.over&&(this.screen=null);let t=this.planned;if(!t)return;let[n,r]=t.kind===`pizza`?[W.pizza.splat,W.pizza.over]:[W.passengers.lands,W.passengers.over];t.time=t.time<n?Math.min(1,t.from.time/e)*n:t.time+dw,t.time>r&&(this.screen===t&&(this.screen=null),this.planned=null)}lose(e){!this.over&&this.safe===0&&this.hit(e===`hunter`?e:{id:0,type:this.plan.vehicles[0][0],lane:this.lane,d:0,honked:!0,done:!0})}lastDuck(){this.hits=this.flow.spare+this.perks.lives}hit(e){let t=this.spares===0;this.hits++,this.safe=this.safeFor,this.events.push({type:`hit`,by:e}),t&&this.end(!1)}get stage(){return this.hunted&&!!this.hunting?.stage(this.walked)}quarry=(e=>({get walked(){return e.walked},get lane(){return e.lane},get full(){return e.size>=e.top},way:t=>{let n=[-1,0,1].filter(t=>Math.abs(t-e.lane)===1).map(t=>e.vehicles.filter(e=>!e.done&&e.lane===t&&e.d+ny[e.type].length>-.7)),r=n.map(n=>n.some(n=>ny[n.type].size>e.size&&n.d<e.front+e.flow.speed*(t+W.hunter.spare))),i=n.map(n=>!n.some(n=>ny[n.type].size>e.strength&&n.d<e.front+e.flow.speed*(t+W.hunter.spare))),a=n.map(n=>n.some(n=>n.d<e.front+e.flow.speed*t));return r.some(e=>!e)&&n.every((e,t)=>!i[t]||!a[t])}}))(this);hunt(){let e=this.hunting;if(!e||this.over)return;let t=e.step(dw,this.quarry,this.safe>0||!!this.screen||this.swarm!==null||this.emptied,!this.hunted,!!this.screen||!!this.street?.busy),n=this.swarm===null?null:e.mob(this.swarm,this.quarry);n&&t.push(n);for(let e of t){this.events.push({type:`hunter`,deed:e}),e.type===`sets`&&this.items.push({id:++this.ids,kind:`trap`,lane:e.hunter.lane,d:W.hunter.sets-W.hunter.string});let t=e.type===`floored`?W.hunter.floored:e.type===`fires`&&e.hunter.result===`miss`?W.hunter.dodged:null;if(t){this.score+=Math.round(t.points*(1+this.perks.points));for(let e=0;e<t.seed;e++)this.eat(`wreck`)}e.type===`fires`&&e.hunter.result===`hit`&&this.safe===0&&this.hit(`hunter`)}}pay(e,t,n){let r=ny[e.type].seed*Math.min(1,Math.max(0,(e.time-t)/(n-t)));for(;ny[e.type].seed-e.seed<Math.floor(r+1e-6);)e.seed--,this.eat(`wreck`,e.type)}eat(e,t){if(this.over)return;let{seed:n,roadSeed:r,wreckSeed:i,carSeed:a}=this.perks;this.eaten[e]+=1+(e===`road`?n+r:Math.min(E0,n+i+(t===`hatchback`?a:0))),this.events.push({type:`eat`,from:e}),this.size<this.top&&this.seed>=this.needed[this.size]&&(this.size++,this.events.push({type:`grow`,size:this.size}))}road(e){for(let t of this.items)t.d-=e;let t=this.front+.25;if(this.items=this.items.filter(e=>!this.over&&e.d<t&&e.d>-.5&&Math.abs(this.x-e.lane*W.lane.width)<.9?(e.kind===`trap`&&this.hunting?.live(this.walked)?this.safe===0&&e.d>0&&(this.events.push({type:`trapped`}),this.hit(`hunter`)):e.kind===`trap`?(this.bread=this.breadFor,this.events.push({type:`pickup`,kind:`bread`})):e.kind===`seed`?this.eat(`road`):(e.kind===`bread`?this.bread=this.breadFor:this.slow=this.slowFor,this.events.push({type:`pickup`,kind:e.kind})),!1):e.d>-8),this.nextSeed-=e,this.nextSeed<=0){this.nextSeed+=7.5;for(let e=0;e<5;e++)this.items.push({id:++this.ids,kind:`seed`,lane:this.seedLane,d:(this.walked<9?7:24)+e*.55});this.seedLane=this.otherLane(this.seedLane)}if(this.nextPower-=dw,this.nextPower<=0){this.nextPower+=W.power.every;let e=this.lastPower===`slow`&&this.size<this.top?`bread`:`slow`;this.lastPower=e,e===`slow`&&(this.nextPower-=W.power.every*this.perks.bread),(e===`bread`||this.size>=this.top)&&(this.nextPower-=W.power.every*this.perks.slowOften),this.items.push({id:++this.ids,kind:e,lane:this.otherLane(this.seedLane),d:20})}}runSwarm(){if(this.swarm!==null){this.swarm+=W.power.swarm.speed*dw;for(let e of this.vehicles)!e.done&&e.d>-1&&e.d<=this.swarm&&this.smash(e,!0);this.swarm>W.power.swarm.reach*this.ducklings/W.power.swarm.ducklings&&(this.swarm=null,this.emptied=!0)}}otherLane(e){let[t,n]=[-1,0,1].filter(t=>t!==e);return this.random()<.5?t:n}spawn(){let e=this.nextWave,t=this.wave++;this.nextWave+=this.flow.gap*this.flow.speed;let n=(e,t,n)=>this.vehicles.push({id:++this.ids,type:this.only??e,lane:t,d:n,honked:!1,done:!1}),{from:r,company:i,tutorial:a,vehicles:o}=this.plan;if(t===0){n(o[0][0],0,e);return}if(a&&t===1){n(`hatchback`,1,e),this.lastLane=1;return}if(a&&this.beginner&&t===2){for(let t of[-1,0,1])n(`hatchback`,t,e);this.lastLane=0;return}if(a&&t===5){n(`fourByFour`,this.lane,e),this.lastLane=this.lane;return}let s=e=>{let t=o[e-1];return t.length>1?t[Math.floor(this.random()*t.length)]:t[0]},c=this.clock+e/this.flow.speed,l=r.filter(e=>c>=e).length,u=Math.min(this.size,l),d=this.random()<.3?this.lastLane:this.otherLane(this.lastLane),f=u;for(;f>1&&this.random()<.38;)f--;let p=i.filter(([e])=>c>=e).at(-1)[1]*this.flow.company;if(this.random()<p){let t=[-1,0,1].filter(e=>e!==d&&e!==this.lastLane),r=t[Math.floor(this.random()*t.length)],i=this.planned,a=i?.kind===`pizza`?i.time<W.pizza.clean&&this.hides(i.side,r,this.size+1):i?.kind===`passengers`&&(e-mw)/this.flow.speed<W.passengers.over-i.time+W.screen.clear;n(s(l>this.size&&this.random()<this.flow.tooBig&&!a?Math.min(l,this.size+(this.random()<this.flow.oneBigger?1:2)):1+Math.floor(this.random()*u)),r,e-mw)}n(s(f),d,e),this.lastLane=d}},gw=`ducks.save`,_w=[`seed`,`bread`,`slow`,`pickup`,`swarm`],vw=()=>({road:dv[0],open:[dv[0]],best:{},stopped:{},done:{},season:{},pieces:[],wearing:[],ducks:[`mallard`],duck:`mallard`,drivers:[],learnt:{stop:!1,dodge:!1,shot:!1,told:!1},settings:{sound:!0,vibration:!0,zoom:!0,traffic:`weekday`}});function yw(e){let t=vw();try{let n=JSON.parse(e??`{}`);Array.isArray(n.open)&&(t.open=dv.filter((e,t)=>t===0||n.open.includes(e))),n.road&&t.open.includes(n.road)&&(t.road=n.road);for(let[e,r]of Object.entries(n.best??{}))typeof r?.score==`number`&&(t.best[e]={score:r.score,worn:Array.isArray(r.worn)?r.worn:[]});for(let e of ty){let r=n.stopped?.[e];typeof r==`number`&&r>0&&(t.stopped[e]=Math.floor(r))}let r=Object.keys(t.stopped).length>0;t.learnt={stop:n.learnt?.stop??r,dodge:n.learnt?.dodge??r,shot:n.learnt?.shot??!1,told:n.learnt?.told??n.learnt?.dodge??r};for(let e of _w){let r=n.done?.[e];typeof r==`number`&&r>0&&(t.done[e]=Math.floor(r))}if(n.done&&n.done.slow===void 0){let e=(t.done.pickup??0)-(t.done.bread??0);e>0&&(t.done.slow=e)}for(let e of ev)for(let r of[...ty,..._w]){let i=n.season?.[e]?.[r];typeof i==`number`&&i>0&&((t.season[e]??={})[r]=Math.floor(i))}if(Array.isArray(n.ducks)&&(t.ducks=ov.filter(e=>e===`mallard`||n.ducks.includes(e))),n.duck&&t.ducks.includes(n.duck)&&(t.duck=n.duck),Array.isArray(n.drivers))for(let e of n.drivers)S0.includes(e?.name)&&e.vehicle in ny&&!t.drivers.some(t=>t.name===e.name)&&t.drivers.push({name:e.name,vehicle:e.vehicle});if(Array.isArray(n.pieces)&&(t.pieces=rv.filter(e=>n.pieces.includes(e))),Array.isArray(n.wearing))for(let e of t.pieces)n.wearing.includes(e)&&ww(t,e,!0);for(let e of[`sound`,`vibration`,`zoom`])typeof n.settings?.[e]==`boolean`&&(t.settings[e]=n.settings[e]);n.settings&&iw.includes(n.settings.traffic)&&(t.settings.traffic=n.settings.traffic)}catch{}return t}var bw=(e,t)=>`${e}/${t}`;function xw(e,t,n,r,i=[]){let a=bw(t,n),o=e.best[a]?.score??0;return r>o&&(e.best[a]={score:r,worn:i}),o}function Sw(e,{what:t,count:n,during:r}){let i=r?e.season[r]??{}:{...e.stopped,...e.done},a=t===`any`?ty.reduce((e,t)=>e+(i[t]??0),0):i[t];return Math.min(n,a??0)}function Cw(e,t,n=new Date){t in ny?e.stopped[t]=(e.stopped[t]??0)+1:e.done[t]=(e.done[t]??0)+1;for(let r of ev)if(sv(r,n)){let n=e.season[r]??={};n[t]=(n[t]??0)+1}let r=t=>Sw(e,t)>=t.count,i=rv.filter(t=>!e.pieces.includes(t)&&sv(nv[t].costume,n)&&r(nv[t].needs)),a=ov.filter(t=>!e.ducks.includes(t)&&r(av[t].needs));return e.pieces.push(...i),e.ducks.push(...a),[...i,...a]}function ww(e,t,n){(!n||e.pieces.includes(t))&&(e.wearing=e.wearing.filter(e=>e!==t&&!(n&&nv[e].slot===nv[t].slot)),n&&e.wearing.push(t))}function Tw(e,t,n=Math.random()){let r=S0.filter(t=>!e.drivers.some(e=>e.name===t)),i=r.length?r:S0,a=i[Math.floor(n*i.length)];return r.length&&e.drivers.push({name:a,vehicle:t}),{name:a,fresh:r.length>0}}function Ew(e,t){e.open.includes(t)||e.open.push(t)}function eT(e){try{localStorage.setItem(gw,JSON.stringify(e))}catch{}}var tT=(e,t,n,r=.03)=>n.map(([n,i,a,o],s)=>({part:n,on:e,delay:.02+s*r,flight:.25,hop:.25,to:[i,a],turn:[0,0,o],bounce:.1,sound:t,gain:.35})),nT={hatchback:{A:{driver:`slides`,last:{kind:`wheel`,part:`wheelFR`,sound:`lastWheel`},falls:[{part:`doorL`,on:0,flight:.22,to:[-2,.15],turn:[0,.12,1],bounce:.1,left:!0,sound:`door`,gain:1},{part:`bumper`,on:0,delay:.1,flight:.14,to:[0,1.36],bounce:.05,sound:`bumper`,gain:.35},{part:`doorR`,on:1,flight:.22,to:[2,.3],turn:[0,-.15,-1],bounce:.1,left:!0,sound:`door`,gain:1},{part:`windscreen`,on:1,delay:.1,flight:.24,hop:.25,to:[1.95,.7],turn:[.58,-.2,0],sound:`glass`,gain:.35},{part:`roof`,on:2,flight:.42,hop:1,to:[2.1,-1.2],turn:[0,.1,-2],bounce:.14,sound:`roof`,gain:1},{part:`tail`,on:2,delay:.1,flight:.24,to:[0,-2],turn:[-1,0,0],bounce:.05,sound:`panel`,gain:.35},{part:`sideL`,on:3,flight:.2,to:[-1.18,0],turn:[0,0,1],bounce:.05,rest:.03,sound:`panel`,gain:.9},{part:`sideR`,on:3,delay:.04,flight:.2,to:[1.22,-.1],turn:[0,0,-1],bounce:.05,rest:.03,sound:`panel`,gain:.6},{part:`nose`,on:3,delay:.02,flight:.14,to:[0,.72],turn:[0,.05,.05],bounce:.04,sound:`nose`,gain:1},{part:`bonnet`,on:3,flight:.3,hop:.9,to:[-2.3,1.1],turn:[4,.3,0],bounce:.08,left:!0,sound:`bonnet`,gain:.4},{part:`wheelFL`,on:3,delay:.05,flight:.26,hop:.2,to:[-2.7,-.5],turn:[0,0,1],bounce:.1,sound:`tyre`,gain:.35},{part:`wheelRL`,on:3,delay:.08,flight:.24,hop:.2,to:[-1.7,-1.9],turn:[0,0,1],bounce:.1,sound:`tyre`,gain:.3},{part:`wheelRR`,on:3,delay:.1,flight:.24,hop:.2,to:[1.3,-2.4],turn:[0,0,-1],bounce:.1,sound:`tyre`,gain:.3},{part:`chassis`,on:3,delay:.12,flight:.14,to:[0,-.02],bounce:.03,sound:`chassis`,gain:.6}]},B:{driver:`stays`,last:{kind:`topple`,part:`roof`,footY:.5,footZ:-1.06,slide:.55,sound:`lastRoof`},falls:[{part:`bonnet`,on:0,flight:.36,hop:1.1,to:[-2.2,1],turn:[4,.3,0],bounce:.08,left:!0,sound:`bonnet`,gain:1},{part:`bumper`,on:0,delay:.08,flight:.14,to:[0,1.36],bounce:.05,sound:`bumper`,gain:.35},{part:`doorR`,on:1,flight:.22,to:[2,.3],turn:[0,-.15,-1],bounce:.1,left:!0,sound:`door`,gain:1},{part:`doorL`,on:1,delay:.08,flight:.22,to:[-2,.1],turn:[0,.12,1],bounce:.1,left:!0,sound:`door`,gain:.7},{part:`windscreen`,on:1,delay:.1,flight:.26,hop:.25,to:[1.95,.8],turn:[.58,-.2,0],sound:`glass`,gain:.35},{part:`sideL`,on:2,flight:.2,to:[-1.18,0],turn:[0,0,1],bounce:.05,rest:.03,sound:`panel`,gain:1},{part:`sideR`,on:2,delay:.05,flight:.2,to:[1.22,0],turn:[0,0,-1],bounce:.05,rest:.03,sound:`panel`,gain:.7},{part:`nose`,on:2,delay:.1,flight:.14,to:[0,.72],turn:[0,.05,.05],bounce:.04,sound:`nose`,gain:.6},{part:`tail`,on:3,flight:.24,hop:.2,to:[2.2,-1.9],turn:[-1,.2,0],bounce:.06,sound:`nose`,gain:1},{part:`wheelFL`,on:3,delay:.02,flight:.24,hop:.2,to:[-2.4,-.7],turn:[0,0,1],bounce:.1,sound:`tyre`,gain:.4},{part:`wheelFR`,on:3,delay:.05,flight:.24,hop:.2,to:[2.5,-.6],turn:[0,0,-1],bounce:.1,sound:`tyre`,gain:.35},{part:`wheelRL`,on:3,delay:.08,flight:.24,hop:.2,to:[-1.8,-2],turn:[0,0,1],bounce:.1,sound:`tyre`,gain:.35},{part:`wheelRR`,on:3,delay:.1,flight:.24,hop:.2,to:[1.3,-2.6],turn:[0,0,-1],bounce:.1,sound:`tyre`,gain:.35},{part:`chassis`,on:`settle`,delay:.02,flight:.14,to:[0,-.02],bounce:.03,sound:`chassis`,gain:.8}]}},rider:{A:{driver:`first`,last:{kind:`screen`,part:`pizza`,sound:`splat`},carries:[`arms`,`bars`],hides:[`armUp`,`slice`],falls:[{part:`mudguard`,on:0,flight:.24,hop:.6,to:[.95,.3],turn:[0,.4,2],bounce:.08,sound:`tinny`,gain:.8},{part:`shield`,on:1,flight:.2,to:[-.15,.4],turn:[1,.1,0],bounce:.05,sound:`tinny`,gain:1},{part:`wheelF`,on:1,delay:.06,flight:.24,hop:.2,to:[-1,.1],turn:[0,0,1],bounce:.1,sound:`smallTyre`,gain:.6},{part:`box`,on:2,flight:.18,to:[.42,-.55],turn:[0,.14,0],bounce:.06,sound:`cardboard`,gain:1},{part:`seat`,on:2,delay:.04,flight:.3,hop:.7,to:[1.15,-.3],turn:[2,.5,0],bounce:.1,sound:`pop`,gain:.6},{part:`lid`,on:3,flight:.2,hop:.6,to:[.5,-1.15],turn:[-1,0,0],bounce:.04,sound:`cardboard`,gain:.5},{part:`chassis`,on:3,delay:.03,flight:.2,to:[-.35,-.5],turn:[0,.5,1],bounce:.05,sound:`tinny`,gain:.9},{part:`wheelB`,on:3,delay:.06,flight:.24,hop:.3,to:[-.9,-1.4],turn:[0,0,1],bounce:.1,sound:`smallTyre`,gain:.5}]},B:{driver:`first`,side:1,last:{kind:`slip`,part:`slice`,sound:`slap`},carries:[`armUp`],balances:[`pizza`],hides:[`arms`],falls:[{part:`bars`,on:0,flight:.28,hop:.7,to:[-1.1,.1],turn:[0,.6,2],bounce:.1,sound:`twang`,gain:1},{part:`mudguard`,on:0,delay:.1,flight:.2,hop:.2,to:[-.5,.5],turn:[0,.3,0],bounce:.05,sound:`tinny`,gain:.4},{part:`shield`,on:1,flight:.2,to:[-.2,.3],turn:[1,.1,0],bounce:.05,sound:`tinny`,gain:1},{part:`seat`,on:1,delay:.05,flight:.3,hop:.7,to:[-1.2,-.5],turn:[2,.4,0],bounce:.1,sound:`pop`,gain:.6},{part:`lid`,on:2,flight:.28,hop:.9,to:[-1,-1.5],turn:[2,.4,0],bounce:.06,sound:`cardboard`,gain:.6},{part:`box`,on:2,delay:.03,flight:.2,to:[.1,-1.2],turn:[1,.2,0],bounce:.06,sound:`cardboard`,gain:1},{part:`wheelF`,on:3,flight:.24,hop:.2,to:[-.95,.15],turn:[0,0,1],bounce:.1,sound:`smallTyre`,gain:.6},{part:`wheelB`,on:3,delay:.05,flight:.24,hop:.3,to:[.85,-1.5],turn:[0,0,-1],bounce:.1,sound:`smallTyre`,gain:.5},{part:`chassis`,on:3,delay:.02,flight:.2,to:[-.3,-.4],turn:[0,.4,1],bounce:.05,sound:`tinny`,gain:1}]}},fourByFour:{A:{driver:`spins`,last:{kind:`wheel`,part:`wheelFR`,sound:`lastTyre`},falls:[{part:`bullBar`,on:0,flight:.18,to:[0,1.6],bounce:.06,sound:`tube`,gain:1},{part:`can`,on:0,delay:.12,flight:.3,hop:.5,to:[-1.9,-1.9],turn:[1,.3,0],bounce:.1,sound:`can`,gain:.5},{part:`kayak`,on:1,flight:.34,hop:.5,to:[-2.1,-.2],turn:[0,.12,2],bounce:.12,sound:`plastic`,gain:1},{part:`snorkel`,on:1,delay:.1,flight:.26,hop:.3,to:[1.9,.7],turn:[0,0,-1],bounce:.08,sound:`pop`,gain:.6},{part:`cabin`,on:2,flight:.42,hop:.9,to:[2.4,-1.3],turn:[0,.12,-2],bounce:.12,sound:`heavy`,gain:1},{part:`doorL`,on:2,delay:.08,flight:.24,to:[-2,1],turn:[0,.15,1],bounce:.1,left:!0,sound:`thunk`,gain:.45},{part:`doorR`,on:2,delay:.14,flight:.24,to:[2.1,.9],turn:[0,-.15,-1],bounce:.1,left:!0,sound:`thunk`,gain:.4},{part:`nose`,on:3,flight:.2,to:[0,.8],turn:[0,.05,.04],bounce:.05,sound:`heavy`,gain:1},{part:`sideL`,on:3,delay:.03,flight:.24,to:[-1.3,0],turn:[0,0,1],bounce:.05,rest:.03,sound:`thunk`,gain:.6},{part:`sideR`,on:3,delay:.06,flight:.24,to:[1.3,0],turn:[0,0,-1],bounce:.05,rest:.03,sound:`thunk`,gain:.5},{part:`tail`,on:3,delay:.08,flight:.24,to:[0,-2.3],turn:[-1,0,0],bounce:.05,sound:`thunk`,gain:.35},...tT(3,`bigTyre`,[[`wheelFL`,-2.6,.3,1],[`wheelRL`,-1.9,-2,1],[`wheelRR`,1.5,-2.4,-1]]),{part:`chassis`,on:3,delay:.12,flight:.14,to:[0,-.02],bounce:.03,sound:`chassis`,gain:.6}]},B:{driver:`stays`,last:{kind:`sky`,part:`kayak`,from:0,height:7,to:[1.75,.1],turn:[0,4.12,2],sound:`lastKayak`},falls:[{part:`bullBar`,on:0,delay:.04,flight:.18,to:[0,1.6],bounce:.06,sound:`tube`,gain:1},{part:`doorL`,on:1,flight:.24,to:[-2,.6],turn:[0,.15,1],bounce:.1,left:!0,sound:`thunk`,gain:1},{part:`doorR`,on:1,delay:.08,flight:.24,to:[2.3,1],turn:[0,-.15,-1],bounce:.1,left:!0,sound:`thunk`,gain:.7},{part:`snorkel`,on:1,delay:.12,flight:.26,hop:.4,to:[2.5,-.6],turn:[0,0,-1],bounce:.08,sound:`pop`,gain:.6},{part:`cabin`,on:2,flight:.42,hop:1,to:[-2.4,-1.4],turn:[0,-.12,2],bounce:.12,sound:`heavy`,gain:1},{part:`can`,on:2,delay:.1,flight:.3,hop:.4,to:[-.6,-2.7],turn:[1,.3,0],bounce:.1,sound:`can`,gain:.5},{part:`nose`,on:3,flight:.2,to:[0,.8],turn:[0,.05,.04],bounce:.05,sound:`heavy`,gain:1},{part:`sideL`,on:3,delay:.03,flight:.24,to:[-1.3,0],turn:[0,0,1],bounce:.05,rest:.03,sound:`thunk`,gain:.6},{part:`sideR`,on:3,delay:.06,flight:.24,to:[1.3,0],turn:[0,0,-1],bounce:.05,rest:.03,sound:`thunk`,gain:.5},{part:`tail`,on:3,delay:.08,flight:.24,to:[0,-2.3],turn:[-1,0,0],bounce:.05,sound:`thunk`,gain:.35},...tT(3,`bigTyre`,[[`wheelFL`,-2.6,.2,1],[`wheelFR`,2.6,-1,-1],[`wheelRL`,-1.7,-2.3,1],[`wheelRR`,1.5,-2.4,-1]]),{part:`chassis`,on:`settle`,delay:.02,flight:.14,to:[0,-.02],bounce:.03,sound:`chassis`,gain:.8}]}},van:{A:{driver:`stays`,last:{kind:`topple`,part:`roof`,footY:.68,footZ:-1.95,slide:.3,sound:`lastLadder`},falls:[{part:`cab`,on:0,flight:.36,hop:.9,to:[2.3,.6],turn:[0,.1,-2],bounce:.1,sound:`slab`,gain:.9},{part:`bumper`,on:0,delay:.08,flight:.14,to:[0,1.92],bounce:.05,sound:`bumper`,gain:.4},{part:`sideL`,on:1,flight:.3,to:[-2,-.8],turn:[0,0,1],bounce:.05,sound:`slab`,gain:1},{part:`doorL`,on:1,delay:.08,flight:.22,to:[-2.1,1.3],turn:[0,.2,1],bounce:.1,left:!0,sound:`door`,gain:.4},{part:`sideR`,on:2,flight:.3,to:[2,-.8],turn:[0,0,-1],bounce:.05,sound:`slab`,gain:1},{part:`doorR`,on:2,delay:.08,flight:.22,to:[2.6,1.5],turn:[0,-.2,-1],bounce:.1,left:!0,sound:`door`,gain:.4},{part:`rearL`,on:3,flight:.3,to:[-.45,-3],turn:[-1,0,.03],bounce:.05,sound:`slab`,gain:.8},{part:`rearR`,on:3,delay:.06,flight:.3,to:[.45,-3.05],turn:[-1,0,-.03],bounce:.05,sound:`slab`,gain:.5},{part:`nose`,on:3,delay:.02,flight:.16,to:[0,1.2],bounce:.04,sound:`nose`,gain:.9},...tT(3,`tyre`,[[`wheelFL`,-2.7,.4,1],[`wheelFR`,2.8,.2,-1],[`wheelRL`,-1.4,-2.6,1],[`wheelRR`,1.5,-2.7,-1]]),{part:`chassis`,on:`settle`,delay:.02,flight:.14,to:[0,-.05],bounce:.03,sound:`chassis`,gain:.8}]},B:{driver:`slides`,last:{kind:`slide`,part:`sideL`,to:[-2,-.6],turn:[0,0,1],sound:`lastDoor`},falls:[{part:`roof`,on:0,flight:.44,hop:1.5,to:[2.5,-1.4],turn:[0,.1,-2],bounce:.12,sound:`ladder`,gain:1},{part:`cab`,on:1,flight:.34,hop:.8,to:[-2.4,.6],turn:[0,-.1,2],bounce:.1,sound:`slab`,gain:.9},{part:`bumper`,on:1,delay:.08,flight:.14,to:[0,1.92],bounce:.05,sound:`bumper`,gain:.4},{part:`sideR`,on:2,flight:.3,to:[2,-.7],turn:[0,0,-1],bounce:.05,rest:.06,sound:`slab`,gain:1},{part:`doorL`,on:3,flight:.22,to:[-2.9,1.4],turn:[0,.2,1],bounce:.1,left:!0,sound:`door`,gain:.6},{part:`doorR`,on:3,delay:.05,flight:.22,to:[2.4,1.5],turn:[0,-.2,-1],bounce:.1,left:!0,sound:`door`,gain:.5},{part:`rearL`,on:3,delay:.04,flight:.3,to:[-.5,-3],turn:[-1,0,.03],bounce:.05,sound:`slab`,gain:.6},{part:`rearR`,on:3,delay:.08,flight:.3,to:[.5,-3.05],turn:[-1,0,-.03],bounce:.05,sound:`slab`,gain:.5},{part:`nose`,on:3,delay:.02,flight:.16,to:[0,1.2],bounce:.04,sound:`nose`,gain:1},...tT(3,`tyre`,[[`wheelFL`,-2.8,-.2,1],[`wheelFR`,2.9,.4,-1],[`wheelRL`,-1.4,-2.6,1],[`wheelRR`,1.6,-2.7,-1]]),{part:`chassis`,on:3,delay:.12,flight:.14,to:[0,-.05],bounce:.03,sound:`chassis`,gain:.6}]}},bus:{A:{driver:`stays`,hides:[`emptied`],last:{kind:`slide`,part:`deck`,to:[-1.95,-.3],turn:[0,.1,0],sound:`lastBell`},falls:[{part:`roof`,on:0,flight:.44,hop:1,to:[2.7,-.9],turn:[0,.06,-2],bounce:.1,sound:`coach`,gain:1},{part:`frontTop`,on:1,flight:.4,hop:.4,to:[1.9,1.7],turn:[1,0,-.1],bounce:.08,sound:`glass`,gain:.9},{part:`upperL`,on:1,delay:.04,flight:.4,to:[-2.7,-.1],turn:[0,0,1],bounce:.05,sound:`coach`,gain:1},{part:`upperR`,on:2,flight:.4,to:[2.7,-.1],turn:[0,0,-1],bounce:.05,rest:.14,sound:`coach`,gain:1},{part:`rear`,on:2,delay:.1,flight:.36,to:[0,-4.1],turn:[-1,0,0],bounce:.05,sound:`coach`,gain:.6},{part:`sideL`,on:3,flight:.24,to:[-1.8,0],turn:[0,0,1],bounce:.04,rest:.03,sound:`coach`,gain:.9},{part:`sideR`,on:3,delay:.05,flight:.24,to:[1.8,0],turn:[0,0,-1],bounce:.04,rest:.03,sound:`coach`,gain:.7},{part:`nose`,on:3,delay:.02,flight:.16,to:[0,2.35],bounce:.04,sound:`nose`,gain:1},...tT(3,`bigTyre`,[[`wheelFL`,-3,1.2,1],[`wheelFR`,3,.8,-1],[`wheelRL`,-1.6,-3.2,1],[`wheelRR`,1.7,-3.3,-1]]),{part:`chassis`,on:`settle`,delay:.02,flight:.14,to:[0,0],bounce:.03,sound:`chassis`,gain:.8}]},B:{driver:`slides`,hides:[`emptied`],last:{kind:`topple`,part:`rear`,footY:.45,footZ:-2.52,sound:`lastWall`},falls:[{part:`nose`,on:0,flight:.18,to:[0,2.35],bounce:.04,sound:`nose`,gain:1},{part:`frontTop`,on:0,delay:.08,flight:.4,hop:.4,to:[-2,1.7],turn:[1,0,.1],bounce:.08,sound:`glass`,gain:.8},{part:`sideL`,on:1,flight:.24,to:[-1.8,0],turn:[0,0,1],bounce:.04,sound:`coach`,gain:1},{part:`sideR`,on:1,delay:.08,flight:.24,to:[1.8,0],turn:[0,0,-1],bounce:.04,sound:`coach`,gain:.8},{part:`roof`,on:2,flight:.44,hop:1,to:[2.8,-.9],turn:[0,.06,-2],bounce:.1,rest:.12,sound:`coach`,gain:1},{part:`upperL`,on:2,delay:.06,flight:.34,to:[-2.7,-.1],turn:[0,0,1],bounce:.05,rest:.12,sound:`coach`,gain:.6},{part:`upperR`,on:2,delay:.1,flight:.34,to:[2.4,-.1],turn:[0,0,-1],bounce:.05,rest:.26,sound:`coach`,gain:.5},{part:`deck`,on:3,flight:.3,to:[0,-.15],bounce:.1,rest:.2,sound:`bell`,gain:1},...tT(3,`bigTyre`,[[`wheelFL`,-3,1.2,1],[`wheelFR`,3.1,.8,-1],[`wheelRL`,-2.2,-3.2,1],[`wheelRR`,2.3,-3.3,-1]]),{part:`chassis`,on:3,flight:.14,to:[0,0],bounce:.03,sound:`chassis`,gain:.6}]},C:{driver:`stays`,last:{kind:`throw`,part:`emptied`,full:`deck`,sound:`thud`},falls:[{part:`roof`,on:0,flight:.44,hop:1,to:[2.7,-.9],turn:[0,.06,-2],bounce:.1,sound:`coach`,gain:1},{part:`frontTop`,on:1,flight:.4,hop:.4,to:[-1.9,1.7],turn:[1,0,.1],bounce:.08,sound:`glass`,gain:.9},{part:`upperL`,on:1,delay:.04,flight:.4,to:[-2.7,-.1],turn:[0,0,1],bounce:.05,sound:`coach`,gain:1},{part:`upperR`,on:2,flight:.4,to:[2.7,-.1],turn:[0,0,-1],bounce:.05,rest:.14,sound:`coach`,gain:1},{part:`rear`,on:2,delay:.1,flight:.36,to:[0,-4.1],turn:[-1,0,0],bounce:.05,sound:`coach`,gain:.6},{part:`sideL`,on:3,flight:.24,to:[-1.8,0],turn:[0,0,1],bounce:.04,rest:.03,sound:`coach`,gain:.9},{part:`sideR`,on:3,delay:.05,flight:.24,to:[1.8,0],turn:[0,0,-1],bounce:.04,rest:.03,sound:`coach`,gain:.7},{part:`nose`,on:3,delay:.02,flight:.16,to:[0,2.35],bounce:.04,sound:`nose`,gain:1},...tT(3,`bigTyre`,[[`wheelFL`,-3,1.2,1],[`wheelFR`,3,.8,-1],[`wheelRL`,-1.6,-3.2,1],[`wheelRR`,1.7,-3.3,-1]]),{part:`chassis`,on:`settle`,delay:.02,flight:.14,to:[0,0],bounce:.03,sound:`chassis`,gain:.8}]}},lorry:{A:{driver:`spins`,last:{kind:`sky`,part:`lid`,from:0,height:8,to:[1.75,1],turn:[0,5.2,4],sound:`lastLid`},falls:[{part:`top`,on:0,flight:.4,hop:1,to:[2.7,-1.6],turn:[0,.08,-2],bounce:.1,sound:`heavy`,gain:1},{part:`sideL`,on:1,flight:.32,to:[-2.2,-.4],turn:[0,0,1],bounce:.05,sound:`heavy`,gain:1},{part:`bin1`,on:1,delay:.1,flight:.34,hop:.7,to:[-2.4,1.1],turn:[0,.3,3],bounce:.14,left:!0,sound:`bin`,gain:.7},{part:`sideR`,on:2,flight:.32,to:[2.2,-.4],turn:[0,0,-1],bounce:.05,sound:`heavy`,gain:.9},{part:`bin2`,on:2,delay:.1,flight:.34,hop:.7,to:[2.7,-1.6],turn:[0,-.4,-3],bounce:.14,left:!0,sound:`bin`,gain:.8},{part:`cab`,on:3,flight:.36,hop:.6,to:[-2.6,.9],turn:[0,.1,2],bounce:.1,rest:.1,sound:`beacon`,gain:1},{part:`bin3`,on:3,delay:.04,flight:.34,hop:.7,to:[-.4,-3.4],turn:[-3,.2,0],bounce:.14,sound:`bin`,gain:.8},{part:`hopper`,on:3,delay:.02,flight:.24,to:[0,-2.7],turn:[-.15,0,0],bounce:.05,sound:`hydraulic`,gain:.8},{part:`doorL`,on:3,delay:.02,flight:.22,to:[-1.6,1.8],turn:[0,0,1],bounce:.06,sound:`thunk`,gain:.4},{part:`doorR`,on:3,delay:.05,flight:.22,to:[1.7,1.8],turn:[0,0,-1],bounce:.06,sound:`thunk`,gain:.4},{part:`nose`,on:3,flight:.16,to:[0,2.3],bounce:.04,sound:`nose`,gain:.8},...tT(3,`bigTyre`,[[`wheelFL`,-3,-.6,1],[`wheelFR`,3.1,-.6,-1]]),{part:`wheelsR`,on:3,delay:.1,flight:.2,to:[0,-1.4],sound:`bigTyre`,gain:.3},{part:`chassis`,on:3,delay:.1,flight:.14,to:[0,0],bounce:.03,sound:`chassis`,gain:.7}]},B:{driver:`stays`,last:{kind:`wheel`,part:`wheelFR`,sound:`lastTyre`},falls:[{part:`top`,on:0,flight:.4,hop:1.2,to:[-2.8,-1.6],turn:[0,-.08,2],bounce:.1,sound:`heavy`,gain:.8},{part:`bin1`,on:0,delay:.06,flight:.4,hop:2.2,to:[-2.4,1.2],turn:[0,.3,4],bounce:.14,left:!0,sound:`bin`,gain:1},{part:`bin2`,on:1,delay:.06,flight:.4,hop:2.2,to:[2.7,.4],turn:[0,-.3,-4],bounce:.14,left:!0,sound:`bin`,gain:1},{part:`lid`,on:1,delay:.1,flight:.4,hop:1.4,to:[2.7,-1.2],turn:[0,.4,-2],bounce:.08,rest:.1,sound:`lid`,gain:.6},{part:`bin3`,on:2,delay:.06,flight:.4,hop:2.2,to:[-.4,-3.5],turn:[-4,.2,0],bounce:.14,sound:`bin`,gain:1},{part:`hopper`,on:2,flight:.24,to:[0,-2.7],turn:[-.15,0,0],bounce:.05,sound:`hydraulic`,gain:.7},{part:`sideL`,on:3,flight:.3,to:[-2.2,-.4],turn:[0,0,1],bounce:.05,sound:`heavy`,gain:1},{part:`sideR`,on:3,delay:.05,flight:.3,to:[2.2,-.4],turn:[0,0,-1],bounce:.05,sound:`heavy`,gain:.8},{part:`cab`,on:3,flight:.34,hop:.7,to:[-2.7,1],turn:[0,.1,2],bounce:.1,rest:.1,sound:`beacon`,gain:.9},{part:`doorL`,on:3,delay:.02,flight:.22,to:[-1.6,1.8],turn:[0,0,1],bounce:.06,sound:`thunk`,gain:.4},{part:`doorR`,on:3,delay:.05,flight:.22,to:[1.7,1.8],turn:[0,0,-1],bounce:.06,sound:`thunk`,gain:.4},{part:`nose`,on:3,flight:.16,to:[0,2.3],bounce:.04,sound:`nose`,gain:.8},...tT(3,`bigTyre`,[[`wheelFL`,-3,-.6,1]]),{part:`wheelsR`,on:3,delay:.1,flight:.2,to:[0,-1.4],sound:`bigTyre`,gain:.3},{part:`chassis`,on:`settle`,delay:.02,flight:.14,to:[0,0],bounce:.03,sound:`chassis`,gain:.8}]}},policeCar:{A:{driver:`stays`,hides:[`cone`],last:{kind:`hover`,part:`lights`,sound:`thunk`},falls:[{part:`bumper`,on:0,flight:.16,to:[0,1.56],bounce:.06,sound:`bumper`,gain:1},{part:`doorL`,on:0,delay:.08,flight:.24,to:[-2,.5],turn:[0,.15,1],bounce:.1,left:!0,sound:`door`,gain:.6},{part:`doorR`,on:1,flight:.24,to:[2,.6],turn:[0,-.15,-1],bounce:.1,left:!0,sound:`door`,gain:1},{part:`tail`,on:1,delay:.1,flight:.24,to:[0,-2.3],turn:[-1,0,0],bounce:.05,sound:`panel`,gain:.5},{part:`cabin`,on:2,flight:.42,hop:.7,to:[2.4,-1.4],turn:[0,.12,-2],bounce:.12,sound:`roof`,gain:1},{part:`sideL`,on:3,flight:.22,to:[-1.28,0],turn:[0,0,1],bounce:.05,rest:.03,sound:`panel`,gain:.8},{part:`sideR`,on:3,delay:.05,flight:.22,to:[1.28,0],turn:[0,0,-1],bounce:.05,rest:.03,sound:`panel`,gain:.6},{part:`nose`,on:3,delay:.02,flight:.16,to:[0,.8],turn:[0,.05,.04],bounce:.05,sound:`nose`,gain:1},...tT(3,`tyre`,[[`wheelFL`,-2.6,.2,1],[`wheelFR`,2.6,-.4,-1],[`wheelRL`,-1.8,-2.1,1],[`wheelRR`,1.5,-2.4,-1]]),{part:`chassis`,on:`settle`,delay:.02,flight:.14,to:[0,-.02],bounce:.03,sound:`chassis`,gain:.8}]},B:{driver:`slides`,last:{kind:`sky`,part:`cone`,from:0,height:7,to:[1.5,.6],turn:[0,.3,4],sound:`pop`},falls:[{part:`tail`,on:0,flight:.26,hop:.3,to:[-.4,-2.3],turn:[-1,.1,0],bounce:.05,sound:`panel`,gain:1},{part:`bumper`,on:0,delay:.08,flight:.16,to:[0,1.56],bounce:.06,sound:`bumper`,gain:.4},{part:`cabin`,on:1,flight:.42,hop:1,to:[-2.4,-1.3],turn:[0,-.12,2],bounce:.12,sound:`roof`,gain:1},{part:`lights`,on:1,delay:.06,flight:.36,hop:1.4,to:[-2,1],turn:[0,.4,0],bounce:.12,left:!0,sound:`beacon`,gain:.6},{part:`doorL`,on:2,flight:.24,to:[-2.4,.2],turn:[0,.15,1],bounce:.1,sound:`door`,gain:1},{part:`doorR`,on:2,delay:.08,flight:.24,to:[2.5,-.5],turn:[0,-.15,-1],bounce:.1,sound:`door`,gain:.7},{part:`sideL`,on:3,flight:.22,to:[-1.28,0],turn:[0,0,1],bounce:.05,rest:.03,sound:`panel`,gain:.8},{part:`sideR`,on:3,delay:.05,flight:.22,to:[1.28,-.4],turn:[0,0,-1],bounce:.05,rest:.03,sound:`panel`,gain:.6},{part:`nose`,on:3,delay:.02,flight:.16,to:[0,.8],turn:[0,.05,.04],bounce:.05,sound:`nose`,gain:1},...tT(3,`tyre`,[[`wheelFL`,-2.7,-.4,1],[`wheelFR`,2.7,-1.2,-1],[`wheelRL`,-1.8,-2.2,1],[`wheelRR`,1.5,-2.5,-1]]),{part:`chassis`,on:3,delay:.12,flight:.14,to:[0,-.02],bounce:.03,sound:`chassis`,gain:.6}]}},ambulance:{A:{driver:`stays`,last:{kind:`slide`,part:`stretcher`,to:[-1.95,-.6],turn:[0,.1,0],sound:`lastBell`},falls:[{part:`cab`,on:0,flight:.36,hop:.9,to:[2.3,.6],turn:[0,.1,-2],bounce:.1,sound:`beacon`,gain:1},{part:`bumper`,on:0,delay:.08,flight:.14,to:[0,1.92],bounce:.05,sound:`bumper`,gain:.4},{part:`roof`,on:1,flight:.44,hop:1.2,to:[2.6,-1.5],turn:[0,.1,-2],bounce:.12,sound:`slab`,gain:1},{part:`sideL`,on:2,flight:.3,to:[-2.15,-.8],turn:[0,0,1],bounce:.05,sound:`slab`,gain:1},{part:`sideR`,on:2,delay:.07,flight:.3,to:[2.15,-.8],turn:[0,0,-1],bounce:.05,rest:.06,sound:`slab`,gain:.7},{part:`doorL`,on:3,flight:.22,to:[-2.1,1.3],turn:[0,.2,1],bounce:.1,left:!0,sound:`door`,gain:.5},{part:`doorR`,on:3,delay:.05,flight:.22,to:[2.6,1.5],turn:[0,-.2,-1],bounce:.1,left:!0,sound:`door`,gain:.4},{part:`rearL`,on:3,delay:.03,flight:.3,to:[-.45,-3.1],turn:[-1,0,.03],bounce:.05,sound:`slab`,gain:.6},{part:`rearR`,on:3,delay:.07,flight:.3,to:[.45,-3.15],turn:[-1,0,-.03],bounce:.05,sound:`slab`,gain:.5},{part:`nose`,on:3,delay:.02,flight:.16,to:[0,1.2],bounce:.04,sound:`nose`,gain:1},...tT(3,`tyre`,[[`wheelFL`,-2.7,.4,1],[`wheelFR`,2.8,.2,-1],[`wheelRL`,-1.4,-2.6,1],[`wheelRR`,1.5,-2.7,-1]]),{part:`chassis`,on:`settle`,delay:.02,flight:.14,to:[0,-.05],bounce:.03,sound:`chassis`,gain:.8}]},B:{driver:`slides`,last:{kind:`wheel`,part:`wheelFR`,sound:`lastTyre`},falls:[{part:`roof`,on:0,flight:.44,hop:1.5,to:[2.6,-1.5],turn:[0,.1,-2],bounce:.12,sound:`slab`,gain:1},{part:`cab`,on:1,flight:.34,hop:.8,to:[-2.4,.6],turn:[0,-.1,2],bounce:.1,sound:`beacon`,gain:1},{part:`bumper`,on:1,delay:.08,flight:.14,to:[0,1.92],bounce:.05,sound:`bumper`,gain:.4},{part:`sideL`,on:2,flight:.3,to:[-2.15,-.8],turn:[0,0,1],bounce:.05,sound:`slab`,gain:.9},{part:`sideR`,on:2,delay:.06,flight:.3,to:[2.15,-.8],turn:[0,0,-1],bounce:.05,rest:.06,sound:`slab`,gain:.8},{part:`doorL`,on:3,flight:.22,to:[-2.9,1.4],turn:[0,.2,1],bounce:.1,left:!0,sound:`door`,gain:.5},{part:`doorR`,on:3,delay:.05,flight:.22,to:[2.9,-.2],turn:[0,-.2,-1],bounce:.1,sound:`door`,gain:.4},{part:`rearL`,on:3,delay:.04,flight:.3,to:[-.5,-3.1],turn:[-1,0,.03],bounce:.05,sound:`slab`,gain:.6},{part:`rearR`,on:3,delay:.08,flight:.3,to:[.5,-3.15],turn:[-1,0,-.03],bounce:.05,sound:`slab`,gain:.5},{part:`nose`,on:3,delay:.02,flight:.16,to:[0,1.2],bounce:.04,sound:`nose`,gain:1},...tT(3,`tyre`,[[`wheelFL`,-2.8,-.2,1],[`wheelRL`,-1.4,-2.6,1],[`wheelRR`,1.6,-2.7,-1]]),{part:`chassis`,on:3,delay:.1,flight:.14,to:[0,-.05],bounce:.03,sound:`chassis`,gain:.6},{part:`stretcher`,on:3,delay:.1,flight:.14,to:[0,-.95],bounce:.04,rest:.3,sound:`thunk`,gain:.3}]}},fireEngine:{A:{driver:`stays`,last:{kind:`sky`,part:`cat`,from:1,height:8,to:[-.4,1.7],turn:[0,8,0],onto:`driver`,sound:`lastCat`},falls:[{part:`cab`,on:0,flight:.36,hop:.9,to:[2.7,.7],turn:[0,.1,-2],bounce:.1,sound:`beacon`,gain:1},{part:`ladder`,on:1,flight:.44,hop:2.4,to:[-2.8,-.6],turn:[0,.06,4],bounce:.12,sound:`ladder`,gain:1},{part:`reel`,on:1,delay:.08,flight:.34,hop:.8,to:[1.2,-3.6],turn:[2,.2,0],bounce:.14,sound:`bin`,gain:.5},{part:`top`,on:2,flight:.4,hop:.9,to:[2.7,-1.8],turn:[0,.08,-2],bounce:.1,rest:.1,sound:`heavy`,gain:1},{part:`sideL`,on:2,delay:.06,flight:.3,to:[-2.1,-.7],turn:[0,0,1],bounce:.05,sound:`heavy`,gain:.8},{part:`sideR`,on:3,flight:.3,to:[2.1,-.7],turn:[0,0,-1],bounce:.05,sound:`heavy`,gain:.9},{part:`rear`,on:3,delay:.05,flight:.3,to:[0,-3.9],turn:[-1,0,0],bounce:.05,sound:`heavy`,gain:.6},{part:`doorL`,on:3,delay:.02,flight:.22,to:[-1.7,1.7],turn:[0,0,1],bounce:.06,sound:`thunk`,gain:.4},{part:`doorR`,on:3,delay:.05,flight:.22,to:[1.7,1.7],turn:[0,0,-1],bounce:.06,sound:`thunk`,gain:.4},{part:`nose`,on:3,flight:.16,to:[0,2.3],bounce:.04,sound:`nose`,gain:.8},...tT(3,`bigTyre`,[[`wheelFL`,-3,.9,1],[`wheelFR`,3.1,-.4,-1]]),{part:`wheelsR`,on:3,delay:.1,flight:.2,to:[0,-1.4],sound:`bigTyre`,gain:.3},{part:`chassis`,on:`settle`,delay:.02,flight:.14,to:[0,0],bounce:.03,sound:`chassis`,gain:.8}]},B:{driver:`stays`,hides:[`cat`],last:{kind:`raise`,part:`ladder`,footY:2.6,footZ:-1.75,yaw:.95,sound:`lastLadder`},falls:[{part:`cab`,on:0,flight:.36,hop:.9,to:[-2.7,.7],turn:[0,.1,2],bounce:.1,sound:`beacon`,gain:1},{part:`sideL`,on:1,flight:.3,to:[-2.1,-.7],turn:[0,0,1],bounce:.05,sound:`heavy`,gain:1},{part:`reel`,on:1,delay:.08,flight:.34,hop:.8,to:[-1.2,-3.6],turn:[2,.2,0],bounce:.14,sound:`bin`,gain:.5},{part:`sideR`,on:2,flight:.3,to:[2.1,-.7],turn:[0,0,-1],bounce:.05,sound:`heavy`,gain:1},{part:`rear`,on:2,delay:.08,flight:.3,to:[0,-3.9],turn:[-1,0,0],bounce:.05,sound:`heavy`,gain:.6},{part:`doorL`,on:3,delay:.02,flight:.22,to:[-1.7,1.7],turn:[0,0,1],bounce:.06,sound:`thunk`,gain:.4},{part:`doorR`,on:3,delay:.05,flight:.22,to:[1.7,1.7],turn:[0,0,-1],bounce:.06,sound:`thunk`,gain:.4},{part:`nose`,on:3,flight:.16,to:[0,2.3],bounce:.04,sound:`nose`,gain:1},...tT(3,`bigTyre`,[[`wheelFL`,-3,.9,1],[`wheelFR`,3.1,-.4,-1]]),{part:`wheelsR`,on:3,delay:.1,flight:.2,to:[0,-1.4],sound:`bigTyre`,gain:.3},{part:`top`,on:3,flight:.24,to:[0,-1.1],bounce:.05,rest:.55,sound:`heavy`,gain:.8},{part:`chassis`,on:`settle`,delay:.02,flight:.14,to:[0,0],bounce:.03,sound:`chassis`,gain:.8}]}}},rT=Math.PI/2,iT=e=>Math.min(1,Math.max(0,e)),aT=e=>{let t=iT(e);return t*t*(3-2*t)},oT={hatchback:`contact`,rider:`contactMoped`,fourByFour:`contactClang`,van:`contactSlab`,bus:`contactCoach`,lorry:`contactLorry`,policeCar:`contactPolice`,ambulance:`contactAmbulance`,fireEngine:`contactFire`},sT=()=>W.smash.fall,cT=new xr,lT=new hn,uT=new z;function dT(e,t){let n=0;for(let r=0;r<4;r++)uT.set(r&1?e.x:-e.x,e.y,r&2?e.z:-e.z).applyQuaternion(t),n=Math.min(n,uT.y,-uT.y);return n}function fT(e,t){let n=0;for(let r=0;r<4;r++)n=Math.max(n,Math.abs(uT.set(r&1?e.x:-e.x,e.y,r&2?e.z:-e.z).applyQuaternion(t).z));return n}var pT=class{car;vehicle;name;stage;line;cues;rollFrom;path;flashing;script;front;brow=0;side;constructor(e,t,n,r,i=ow()){this.car=e,this.vehicle=t,this.name=n,this.stage=r,this.line=i;let a=this.script=nT[t][n]??nT[t].A,o=e.wheel;this.front=ny[t].front,this.flashing=a.last.kind===`hover`,this.side=r.side??a.side??-1;for(let[t,n]of Object.entries(e.parts))!e.endings.includes(t)&&n.home.z+n.half.z>this.front-.5&&(this.brow=Math.max(this.brow,n.home.y+n.half.y-1.2));let s=e=>((r.laneX??0)+e)/5;this.cues=[{at:0,sound:oT[t],gain:1,pan:s(0),kind:`contact`}];for(let e of a.falls)this.cues.push({at:this.starts(e)+e.flight*sT(),sound:e.sound,gain:e.gain,pan:s(this.landing(e.to[0])),kind:`fall`});let c=r.carZ+o.z;this.path=new sl([new z(o.x,0,c),new z(Math.max(o.x+.1,r.duckClear),0,c+.65),new z(Math.max(o.x+.15,r.duckClear),0,(c+.65+r.wheelEnd.z)/2),new z(r.wheelEnd.x,0,r.wheelEnd.z)],!1,`centripetal`),this.rollFrom=Math.max(i.collapsed,i.pauseEnd-.65*sT());let l=(e,t,n,r=0)=>this.cues.push({at:e,sound:t,gain:n,pan:s(r),kind:`extra`});a.driver!==`stays`&&l(a.driver===`first`?i.beats[0]:i.collapsed,`skid`,.5,1.2*this.side);let{last:u}=a;u.kind===`wheel`&&(l(this.rollFrom,`roll`,.3,1),l(i.pauseEnd,`wobble`,.45,1.2)),u.kind===`topple`&&l(i.pauseEnd,`creak`,.45),u.kind===`slide`&&l(i.pauseEnd,u.part===`deck`?`slideOff`:`creak`,.45,u.to[0]),u.kind===`sky`&&(l(i.beats[u.from],`launch`,.4),l(i.pauseEnd,`whistle`,.4,u.to[0])),u.kind===`hover`&&l(i.pauseEnd,`tired`,.5),u.kind===`raise`&&l(i.pauseEnd,`creak`,.45),u.kind===`slip`&&l(i.pauseEnd,`slideOff`,.35,1.2),u.kind===`screen`&&l(i.pauseEnd-.12,`launch`,.4),u.kind===`throw`&&l(this.real(W.passengers.leaves),`launch`,.5),this.cues.push({at:i.lastLands,sound:u.sound,gain:1,pan:s(u.kind===`wheel`||u.kind===`slip`?1.2:u.kind===`screen`?-1.5*this.side:`to`in u?u.to[0]:0),kind:`last`}),l(i.clearFrom,`sweep`,.35),this.cues.sort((e,t)=>e.at-t.at)}landing(e){let{busy:t}=this.stage;return(e<0?t?.left:t?.right)?mn.clamp(e,-.4,.4):e}ground(e){return .12*aT((Math.abs((this.stage.laneX??0)+e)-2.7)/.4)}starts(e){return(e.on===`settle`?this.line.collapsed:this.line.beats[e.on])+(e.delay??0)*sT()}pose(e){let{car:t,line:n,stage:r}=this,i=this.script,a=n.beats[0];t.root.visible=e<n.clearBy;let o=iT((e-a)/(.22*sT()));t.root.rotation.x=.07*Math.sin(o*Math.PI),t.root.position.set(0,1.4*Math.sin(t.root.rotation.x),r.carZ-this.brow*Math.sin(t.root.rotation.x)),t.shadow.opacity=.5*(1-aT((e-n.beats[2])/(.3*sT())));for(let n of i.falls)this.fall(t.parts[n.part],n,e);let s=t.parts.chassis.node.position.y-t.parts.chassis.home.y,{last:c}=i,l=t.parts[c.part];for(let[e,n]of Object.entries(t.parts))n.node.visible=!i.hides?.includes(e)&&(c.kind!==`screen`||e!==c.part);c.kind===`wheel`?this.wheel(l,e):c.kind===`topple`?this.topple(l,c,e,s):c.kind===`slide`?this.slide(l,c,e,s):c.kind===`sky`?this.sky(l,c,e):c.kind===`hover`?this.hover(l,e):c.kind===`raise`?this.raise(l,c,e,s):c.kind===`throw`&&this.throwOff(l,t.parts[c.full],e,s),this.driver(e,s,i.driver);for(let n of i.carries??[])this.carry(t.parts[n],!1,e);for(let n of i.balances??[])this.carry(t.parts[n],!0,e);c.kind===`slip`&&this.slip(l,e);for(let n of i.hides??[])this.carry(t.parts[n],!1,e);c.kind===`screen`&&this.carry(l,!1,e),this.clear(e);for(let e of[...Object.values(t.parts),t.driver])e.shadow.visible=!r.far&&e.shadow.opacity>.01}fall(e,t,n){let r=iT((n-this.starts(t))/(t.flight*sT())),[i,a,o]=t.turn??[0,0,0],s=e.node;lT.setFromEuler(cT.set(i*rT,a*rT,o*rT));let c=this.landing(t.to[0]),l=-dT(e.half,lT)+(t.rest??.01)+this.ground(c);s.quaternion.setFromEuler(cT.set(i*r*rT,a*r*rT,o*r*rT));let u=4*(t.hop??0);s.position.set(mn.lerp(e.home.x,c,r),e.home.y+(l-e.home.y)*r*r+u*r*(1-r),mn.lerp(e.home.z,t.to[1],r));let d=n-this.starts(t)-t.flight*sT();if(d>0&&t.bounce){let e=d/sT(),n=iT(e/.16),r=iT((e-.16)/.1),i=Math.sin(n*Math.PI)+.35*Math.sin(r*Math.PI);s.position.y+=t.bounce*i,s.rotateX(.5*t.bounce*i)}r>0&&(s.position.y=Math.max(s.position.y,-dT(e.half,s.quaternion)+.01+this.ground(s.position.x))),c!==t.to[0]&&(s.position.z=Math.min(s.position.z,this.front-.1-fT(e.half,s.quaternion))),t.left&&c===t.to[0]&&d>0&&(s.position.z+=d*W.speed.waddle),this.shade(e,r)}shade(e,t){let n=e.node,r=Math.max(0,n.position.y-.4);uT.copy(e.half).applyQuaternion(n.quaternion);let i=Math.max(Math.abs(uT.x),.2),a=Math.max(Math.abs(uT.z),.2);e.shadow.position.set(n.position.x,.013,n.position.z),e.shadow.scale.set(i*2.7,1,a*2.7),e.shadow.opacity=.34*t/(1+r*2)}wheel(e,t){let n=e.node,{line:r,stage:i}=this,a=this.car.wheel,o=iT((t-this.rollFrom)/(r.pauseEnd-this.rollFrom)),s=o*(1.35-.35*o),c=this.path.getPointAt(s),l=this.path.getTangentAt(s),u=Math.atan2(l.x,l.z)*aT(o*4),d=s*this.path.getLength()/a.radius,f=iT((t-r.pauseEnd)/(r.lastLands-r.pauseEnd)),p=f===0?.06*Math.sin(o*14)*o:rT*f**2.4+.3*Math.sin(f*Math.PI*3)*(1-f),m=iT((t-r.lastLands)/(.16*sT())),h=p-(m>0&&m<1?.12*Math.sin(m*Math.PI):0);n.quaternion.setFromEuler(cT.set(0,u+f*2.2,0)).multiply(lT.setFromAxisAngle(uT.set(0,0,1),-h)).multiply(lT.setFromAxisAngle(uT.set(1,0,0),d)),n.position.set(c.x,a.radius*Math.abs(Math.cos(h))+(a.width/2+.015)*Math.abs(Math.sin(h)),c.z-i.carZ),t>r.lastLands&&(n.position.z+=(t-r.lastLands)*W.speed.waddle),e.shadow.position.set(n.position.x,.014,n.position.z),e.shadow.scale.set(a.radius*2.8,1,a.radius*3),e.shadow.opacity=.4*aT((t-r.beats[3])/(.2*sT()))}topple(e,t,n,r){let i=e.node,{line:a}=this,o=iT((n-a.pauseEnd)/(a.lastLands-a.pauseEnd)),s=(n-a.lastLands)/sT(),c=t.part===`rear`?rT:Math.PI,l=s>0?(c===Math.PI?.16:.05)*Math.exp(-s*7)*Math.sin(s*24):0,u=(n-a.collapsed)/sT()-.16,d=u>0&&o===0?.035*Math.exp(-u*9)*Math.sin(u*40):0,f=-c*o**1.9+l+d;i.quaternion.setFromAxisAngle(uT.set(1,0,0),f);let p=t.footY+r,m=t.footZ-(t.slide??0)*o,h=e.home.y-t.footY,g=e.home.z-t.footZ,_=p+h*Math.cos(f)-g*Math.sin(f),v=m+h*Math.sin(f)+g*Math.cos(f);i.position.set(e.home.x,Math.max(_,o>.3?-dT(e.half,i.quaternion)+.01:0),v),this.shade(e,o)}slide(e,t,n,r){let i=e.node,{line:a}=this,o=iT((n-a.pauseEnd)/(a.lastLands-a.pauseEnd)),s=this.landing(t.to[0]),c=(n-a.lastLands)/sT(),[l,u,d]=t.turn??[0,0,0];i.quaternion.setFromEuler(cT.set(l*rT,u*rT,d*rT));let f=-dT(e.half,i.quaternion)+.01+(s===t.to[0]?this.ground(s):.2),p=e.home.y+r,m=c>0?.1*Math.exp(-c*9)*Math.abs(Math.sin(c*16)):0,h=o**1.9;i.rotation.set(l*h*rT,u*o*rT,d*h*rT+(d?0:.13*Math.sin(o*Math.PI))),i.position.set(mn.lerp(e.home.x,s,o**1.3),mn.lerp(p,f,o**3)+m+.12*Math.sin(o*Math.PI),mn.lerp(e.home.z,t.to[1],o)),i.position.y=Math.max(i.position.y,-dT(e.half,i.quaternion)+.01),this.shade(e,o)}sky(e,t,n){let r=e.node,{line:i}=this,a=i.beats[t.from],o=iT((n-a)/(i.lastLands-a)),s=(n-i.lastLands)/sT(),c=this.landing(t.to[0]),[l,u,d]=t.turn;r.quaternion.setFromEuler(cT.set(l*o*rT,u*o*rT,d*o*rT));let f=s>0?.22*Math.exp(-s*6)*Math.abs(Math.sin(s*20)):0;f&&r.quaternion.premultiply(lT.setFromAxisAngle(uT.set(Math.cos(s*22),0,Math.sin(s*22)),f));let p=t.onto?this.crown()+e.half.y-.03:-dT(e.half,r.quaternion)+.01+this.ground(c);r.position.set(mn.lerp(e.home.x,c,o),o<1?Math.max(mn.lerp(e.home.y,p,o)+t.height*4*o*(1-o),p):p,mn.lerp(e.home.z,t.to[1],o)),this.shade(e,o)}crown(){let e=this.car.parts.chassis;return this.car.driver.home.y+this.car.driver.half.y+(e.half.y+.01-e.home.y)}hover(e,t){let n=e.node,{line:r}=this,i=this.car.driver,a=iT((t-r.pauseEnd)/(r.lastLands-r.pauseEnd)),o=(t-r.lastLands)/sT(),s=this.crown()+e.half.y-.02,c=.05*Math.sin(t*7)*aT(t*3)*(1-a),l=o>0?.09*Math.exp(-o*9)*Math.abs(Math.sin(o*18)):0;n.rotation.set(0,0,.05*Math.sin(t*5)*(1-a)+.1*a),n.position.set(mn.lerp(e.home.x,i.home.x,aT(a)),mn.lerp(e.home.y+c,s,a*a)+l,mn.lerp(e.home.z,i.home.z,a)),this.shade(e,0)}raise(e,t,n,r){let i=e.node,{line:a,stage:o}=this,s=aT((n-a.beats[0])/(a.collapsed-a.beats[0])),c=iT((n-a.pauseEnd)/(a.lastLands-a.pauseEnd)),l=(n-a.lastLands)/sT(),u=c**2.2,d=o.busy?.left?+!o.busy.right:-1,f=(1-u)*s*.03*Math.sin(n*9),p=l>0?.03*Math.exp(-l*8)*Math.abs(Math.sin(l*26)):0,m=-(rT*s+rT*.99*u)+f+p,h=aT((n-a.beats[3])/(.3*sT())),g=mn.lerp(t.footY+r,1.02,h);i.quaternion.setFromAxisAngle(uT.set(0,1,0),d*t.yaw*u).multiply(lT.setFromAxisAngle(new z(1,0,0),m));let _=new z(e.home.x,e.home.y-t.footY,e.home.z-t.footZ).applyQuaternion(i.quaternion),v=mn.lerp(g,.32,u);i.position.set(_.x,v+_.y,t.footZ+_.z),c>.2&&(i.position.y=Math.max(i.position.y,-dT(e.half,i.quaternion)+.01)),this.shade(e,c)}real(e){return e/W.passengers.lands*this.line.lastLands}throwOff(e,t,n,r){let{kicks:i,leaves:a}=W.passengers,o=this.real(i),s=this.real(a),c=.34*iT((n-o)/(s-o))*(1-iT((n-s)/(this.line.lastLands-s))**2);for(let n of[e,t]){let e=n.home.y-1.97,t=n.home.z-2.15;n.node.rotation.set(c,0,0),n.node.position.set(n.home.x,1.97+r+e*Math.cos(c)-t*Math.sin(c),2.15+e*Math.sin(c)+t*Math.cos(c)),this.shade(n,0)}t.node.visible=n<s,e.node.visible=!t.node.visible}driver(e,t,n){let r=this.car.driver,i=r.node,{line:a}=this;if(n===`stays`){i.quaternion.identity(),i.position.set(r.home.x,r.home.y+t,r.home.z),this.shade(r,0);return}let o=n===`first`?a.beats[0]:a.collapsed,s=iT((e-o)/(n===`first`?.9*sT():a.driverDone-o)),c=1-(1-s)**2.6,{side:l}=this,u=l*((l<0?this.stage.busy?.left:this.stage.busy?.right)?.62:1.32),d=r.half.y+.12+this.ground(u)*c;i.position.set(mn.lerp(r.home.x,u,c),mn.lerp(r.home.y+t,d,aT(s*2.2)),mn.lerp(r.home.z,this.front-.75,c));let f=n===`spins`?Math.PI*2*c:0;i.rotation.set(.1*Math.sin(s*Math.PI),f-l*.3*c,.07*Math.sin(s*Math.PI*2)*(1-s)),this.shade(r,s)}carry(e,t,n){let r=this.car.driver,i=e.node;uT.copy(e.home).sub(r.home).applyQuaternion(r.node.quaternion),i.position.copy(r.node.position).add(uT),t?i.quaternion.setFromEuler(cT.set(0,r.node.rotation.y,0)):i.quaternion.copy(r.node.quaternion),i.scale.setScalar(t?.3+.7*aT(n/(.35*sT())):1),e.shadow.opacity=0}slip(e,t){this.carry(e,!0,t);let n=e.node,{line:r,stage:i}=this,a=iT((t-r.pauseEnd)/(r.lastLands-r.pauseEnd));if(a===0)return;let o=aT(a*3),s=i.wheelEnd.z-i.carZ,c=e.half.y+.012,l=i.duckClear>i.wheelEnd.x?i.duckClear:mn.lerp(i.duckClear,i.wheelEnd.x,a);n.position.set(mn.lerp(n.position.x,l,o),mn.lerp(n.position.y,c,a*a)+.5*a*(1-a),mn.lerp(n.position.z,s,a**2.4)+(t>r.lastLands?(t-r.lastLands)*W.speed.waddle:0)),n.rotation.set(.9*Math.sin(a*Math.PI),n.rotation.y*(1-a)+1.2*a,0),n.position.y=Math.max(n.position.y,-dT(e.half,n.quaternion)+.012),this.shade(e,a)}clear(e){let{line:t,car:n}=this,r=iT((e-t.clearFrom)/(t.clearBy-t.clearFrom));if(n.fade(1-aT(r)),r!==0)for(let e of[...Object.values(n.parts),n.driver]){let t=e.node.position.x,n=this.stage.laneX??0,i=e.node.position.z+fT(e.half,e.node.quaternion)<this.front,a=(n&&i?Math.sign(n):t>.15?1:-1)*8*r*r*(1.6-.6*r);e.node.position.x+=a,e.shadow.position.x+=a,e.shadow.opacity*=1-aT(r)}}},mT=`/apps/ducks-crossing/assets/button-close-DZOY08yM.svg`,hT=`/apps/ducks-crossing/assets/button-home-DGDW5FW-.svg`,gT=`/apps/ducks-crossing/assets/button-pause-BUPDLHOX.svg`,_T=`/apps/ducks-crossing/assets/button-restart-Bb-vGKat.svg`,vT=`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20100%20100'%3e%3ccircle%20cx='50'%20cy='50'%20r='50'%20fill='%23f6f5ef'/%3e%3ccircle%20cx='50'%20cy='50'%20r='44'%20fill='%231f5ba6'/%3e%3cpath%20d='M42%2036a8.500%208.500%200%201%201%2011.500%208q-3.500%201.500-3.500%205.500v1.500L25%2066q-2.500%205%203%205h44q5.500%200%203-5L50%2051'%20fill='none'%20stroke='%23f6f5ef'%20stroke-width='6'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/svg%3e`,yT=`<circle cx="C" cy="17" r="3.4"/>`,bT=(...e)=>e.map(e=>yT.replace(`C`,String(e))).join(``),xT={hatchback:`<path d="M9 16v-4l3-1 3-4h9l4 4 4 1v4z"/>${bT(14,27)}`,rider:`<path d="M4 3h9v7H4zM16 1a2.6 2.6 0 1 1 .1 0zM13 6l5-1 4 4 4-1v2l-5 1-3-2v3l3 3h5l2-6-2-2h4l3 8-3 2H16l-3-2H5l1-4h7z"/>${bT(9,30)}`,fourByFour:`<path d="M7 15V8l1-4h16l2 4 7 1v6zM9 1h13v2H9z"/>${bT(13,28)}`,van:`<path d="M5 16V3h20l5 6 6 2v5z"/>${bT(12,30)}`,bus:`<path d="M3 16V0h34v16zM6 3v3h28V3zM6 8v3h28V8z" fill-rule="evenodd"/>${bT(11,30)}`,lorry:`<path d="M1 16V1h25v15zM28 16V3h7l4 6v7zM5 4v8h2V4zM11 4v8h2V4zM17 4v8h2V4z" fill-rule="evenodd"/>${bT(9,32)}`,policeCar:`<path d="M7 15.5V8.5l1.5-4.5H12V1.5h8V4h4.5L27 8.5l7 1.5v5.5zM10.5 5.8 9.8 8.5H15V5.8zM17 5.8v2.7h7.3L23 5.8z" fill-rule="evenodd"/>${bT(13,28)}`,ambulance:`<path d="M3 16V2.5h22V.5h5v3l5.5 6 2.5 1.5v5zM6 6v3h4V6zM14 6v3h4V6zM10 9v3h4V9zM18 9v3h4V9zM27.5 5.5v4h5l-3.5-4z" fill-rule="evenodd"/>${bT(12,30)}`,fireEngine:`<path d="M1 16.5V6h23V4h10l4.5 5v7.5zM28 6.2V10h7.2L32 6.2zM4 8.5v4h5v-4zM11 8.5v4h5v-4zM18 8.5v4h4v-4z" fill-rule="evenodd"/><path d="M1 0h25v1.3H1zM1 3h25v1.3H1zM4 1h1.3v2.5H4zM9 1h1.3v2.5H9zM14 1h1.3v2.5H14zM19 1h1.3v2.5H19z"/>${bT(9,31)}`},ST=`<svg viewBox="0 0 24 20"><path d="M2 10q5 4 9 0 1-1 1-4a4 4 0 0 1 8-1l4 2-4 1q0 3-1 5 0 5-7 5-8 0-10-8z"/></svg>`,CT=class{root=document.createElement(`div`);shown={};note=0;quiet=!1;later=[];sizes=5;constructor(e){this.root.id=`hud`,this.root.innerHTML=`
      <div id="crossed"><i></i></div>
      <div id="top"><button class="round" id="halt" aria-label="${U.pause}"><img src="${gT}" alt=""></button><div id="score">0</div>
      <div id="grow"><div id="icons"></div><div id="bar"><i></i></div></div></div>
      <button class="round" id="swap" aria-label="${U.wardrobe}"><img src="${vT}" alt=""></button>
      <div id="spare" role="img"></div>
      <div id="toast" role="status"></div>
      <div id="power" hidden><span></span><b><i></i></b></div>
      <div id="end" hidden><div id="verdict"><h1></h1><small id="how"></small><b id="who"></b><small id="what"></small><p></p><button id="met"><span>${U.newDriver}</span><span></span></button></div><div id="ways">
        <button id="onward"><small>${U.diversion}</small><b></b><svg viewBox="0 0 34 30"><path d="M0 9h17V0l17 15-17 15v-9H0z"/></svg></button>
        <button id="again">${U.again}</button>
        <button class="round" id="replay" aria-label="${U.again}"><img src="${_T}" alt=""></button>
        <button class="round" id="fitting" aria-label="${U.wardrobe}"><img src="${vT}" alt=""></button>
        <button class="round" id="leave" aria-label="${U.home}"><img src="${hT}" alt=""></button></div></div>`,document.body.append(this.root),this.$(`#met`).addEventListener(`click`,e.drivers),this.$(`#halt`).addEventListener(`click`,e.pause),this.$(`#swap`).addEventListener(`click`,e.dress);let t=(e,t)=>this.$(e).addEventListener(`click`,()=>{this.hideEnd(),t()});t(`#onward`,e.onward),t(`#again`,e.again),t(`#replay`,e.again),t(`#leave`,e.home),this.$(`#fitting`).addEventListener(`click`,e.wardrobe)}road(e){this.sizes=e.length,this.shown={},this.later=[],this.hush(!1),this.$(`#icons`).innerHTML=e.map(([e])=>`<svg viewBox="0 0 40 21" data-v="${e}">${xT[e]}</svg>`).join(``)}$(e){return this.root.querySelector(e)}set(e,t,n){this.shown[e]!==t&&(this.shown[e]=t,n(t))}update(e){this.set(`score`,e.score.toLocaleString(`en-GB`),e=>{this.$(`#score`).textContent=e}),this.set(`crossed`,e.crossed.toFixed(3),e=>{this.$(`#crossed i`).style.transform=`scaleX(${e})`}),this.set(`size`,String(e.size),()=>this.root.querySelectorAll(`#icons svg`).forEach((t,n)=>t.classList.toggle(`beaten`,n<e.size))),this.set(`grow`,((e.size-.5+(e.size<this.sizes?e.progress:.5))/this.sizes).toFixed(3),e=>{this.$(`#bar i`).style.transform=`scaleX(${e})`}),this.set(`spare`,e.spare?String(e.spare):`last ${e.last}`,()=>{let t=this.$(`#spare`);t.innerHTML=e.spare?ST.repeat(e.spare):`${ST}<b>${U.lastDuck}</b>`,t.setAttribute(`aria-label`,U.sparesLeft(e.spare)),t.className=e.spare?``:`last`,t.style.visibility=e.spare||e.last?``:`hidden`,e.spare&&(t.classList.remove(`lost`),t.offsetWidth,t.classList.add(`lost`))}),this.set(`power`,e.power?.label??``,e=>{this.$(`#power`).hidden=!e,this.$(`#power span`).textContent=e}),e.power&&this.set(`left`,e.power.left.toFixed(2),e=>{this.$(`#power b i`).style.transform=`scaleX(${Math.min(1,Number(e))})`})}fresh(e){this.$(`#swap`).classList.toggle(`fresh`,e)}hush(e){e!==this.quiet&&(this.quiet=e,e?(clearTimeout(this.note),this.$(`#toast`).classList.contains(`on`)&&this.later.unshift(this.$(`#toast`).textContent),this.$(`#toast`).classList.remove(`on`)):this.next())}next(){let e=this.quiet?void 0:this.later.shift();e&&this.toast(e)}get plate(){return this.$(`#spare`).getBoundingClientRect()}toast(e){if(this.quiet){this.later.push(e);return}let t=this.$(`#toast`);t.textContent=e,t.classList.add(`on`),clearTimeout(this.note),this.note=window.setTimeout(()=>{t.classList.remove(`on`),this.next()},1800)}end({won:e,hunted:t,driver:n,vehicle:r,met:i,score:a,best:o,stopped:s,next:c,issued:l}){this.$(`#end h1`).textContent=t?U.fairGame:e?U.won:U.lost,this.$(`#how`).innerHTML=t?`to ${U.hunter},<br>${t}`:e?U.reportedBy:U.runOverBy,this.$(`#who`).hidden=this.$(`#what`).hidden=!!t,this.$(`#who`).textContent=n,this.$(`#what`).textContent=(e?U.formerly:U.driving)[r];let u=a>o,d=(e,t)=>`<span>${e}</span><b>${t.toLocaleString(`en-GB`)}</b>`;this.$(`#end p`).innerHTML=d(u?U.newBest:U.score,a)+(o?d(u?U.previousBest:U.best,o):``)+(e?d(U.smashed,s):``)+l.map(e=>`<em>${U.issued(e)}</em>`).join(``),this.$(`#met`).hidden=i===null,this.$(`#met span + span`).textContent=`${i}/${C0}`,this.$(`#end`).className=e?`won`:`lost`,document.body.classList.add(`ended`),this.$(`#onward`).hidden=this.$(`#replay`).hidden=!c,this.$(`#again`).hidden=!!c,this.$(`#onward b`).textContent=c,this.$(`#end`).hidden=!1}hideEnd(){this.$(`#end`).hidden=!0,document.body.classList.remove(`ended`)}get gap(){return{top:this.$(`#verdict`).getBoundingClientRect().bottom,bottom:this.$(`#ways`).getBoundingClientRect().top}}},wT=class{save;root=document.createElement(`div`);constructor(e){this.save=e,this.root.id=`drivers`,this.root.hidden=!0,this.root.setAttribute(`role`,`dialog`),this.root.setAttribute(`aria-label`,U.driversMet),document.body.append(this.root),this.root.addEventListener(`click`,e=>{e.target.closest(`.round`)&&(this.root.hidden=!0)})}hide(){this.root.hidden=!0}show(){let e=[...this.save.drivers].reverse(),t=C0-e.length;this.root.innerHTML=`<div><header>${U.driversMet}<button class="round" aria-label="${U.close}"><img src="${mT}" alt=""></button></header>
      <section><b>${e.length}/${C0}</b><span>${U.stillOut(t)}</span><i><u style="width:${e.length/C0*100}%"></u></i></section>
      <ol>${e.map(e=>`<li><span>${e.name}</span>${(e=>`<svg viewBox="0 0 40 21" role="img" aria-label="${U.vehicles[e]}">${xT[e]}</svg>`)(e.vehicle)}</li>`).join(``)}${`<li class="not">${U.notMet}</li>`.repeat(t)}</ol></div>
      <footer><div>${U.meetAll(C0)}<b>?</b></div></footer>`,this.root.hidden=!1,this.root.scrollTop=0}},TT=`/apps/ducks-crossing/assets/road-arrow-left-DIpHH-0p.svg`,ET=`/apps/ducks-crossing/assets/road-arrow-right-DXFlgNwt.svg`,eE=class{root=document.createElement(`div`);constructor(e){this.root.id=`howto`,this.root.hidden=!0,this.root.setAttribute(`role`,`dialog`),this.root.setAttribute(`aria-label`,U.howTo),this.root.innerHTML=`<header><span>${U.howTo}<small>${U.walksItself}</small></span><button>${U.understood}</button></header>
      <b data-at="bread">${U.breadDoes}</b><b data-at="slow">${U.slowDoes}</b><img data-at="left" src="${TT}" alt=""><img data-at="right" src="${ET}" alt="">
      <b data-at="stand">${U.standInFront}</b><b data-at="big">${U.tooBig}</b>
      <b data-at="swipeLeft">${U.swipeLeft}</b><b data-at="swipeRight">${U.swipeRight}</b><b data-at="word">${U.whenFull}</b>`,document.body.append(this.root),this.root.querySelector(`button`).addEventListener(`click`,()=>{this.hide(),e()})}get isOpen(){return!this.root.hidden}show(){this.root.hidden=!1}hide(){this.root.hidden=!0}place(e){let t=(e,t,n)=>{let r=this.root.querySelector(`[data-at="${e}"]`),i=r.offsetWidth/2;r.style.left=`${Math.max(12+i,Math.min(innerWidth-12-i,t))}px`,r.style.top=`${n}px`};t(`bread`,e.bread.x,e.bread.y),t(`slow`,e.slow.x,e.slow.y),t(`stand`,e.stand.x,e.stand.y),t(`big`,e.big.x,e.big.y);let n=Math.min(126,innerWidth*.32),r=Math.min(e.duck.y,e.word.top-36);t(`left`,e.duck.x-n,r-66),t(`right`,e.duck.x+n,r-66),t(`swipeLeft`,e.duck.x-n,r+2),t(`swipeRight`,e.duck.x+n,r+2),t(`word`,e.word.x,Math.min(e.word.y,innerHeight-40))}},tE=2.8,nE=2,rE=2.4,iE=class{learnt;keep;warned=null;praised=-1/0;constructor(e,t){this.learnt=e,this.keep=t}stopped(e){this.learnt.stop||(this.learnt.stop=!0,this.praised=e.clock,this.keep())}dodged(e){!this.learnt.shot&&e.plan.tutorial&&(this.learnt.shot=!0,this.keep())}ready(e){let t=this.learnt;return!t.told&&t.stop&&(t.dodge||!e.plan.tutorial||e.clock>30)&&(t.told=!0,this.keep()),t.stop&&t.told}now(e){let{learnt:t}=this;if(e.over||!e.plan.tutorial)return null;let n=t.shot||!e.hunted?null:e.hunting?.now;if(this.warned){let n=e.vehicles.find(e=>e.id===this.warned.id);(!n||n.d<-1)&&(!t.dodge&&n&&n.lane!==e.lane&&e.hits===this.warned.hits&&(t.dodge=!0,this.keep()),this.warned=null)}let r=t=>e.vehicles.find(n=>!n.done&&n.lane===t&&n.d>0&&n.d<tE*e.speed&&ny[n.type].size>e.strength),i=!t.dodge&&r(e.lane);if(i){this.warned={id:i.id,hits:e.hits},t.told||(t.told=!0,this.keep());let n=[1,-1].filter(t=>Math.abs(e.lane+t)<=1&&!r(e.lane+t));return{say:U.lessons.dodge,way:n[0]??0}}if(n?.state===`locked`){let t=[1,-1].filter(t=>Math.abs(e.lane+t)<=1&&!r(e.lane+t));return{say:U.lessons.shot,way:e.lane===n.lane?t[0]??0:0}}return e.clock-this.praised<rE?{say:U.lessons.again,way:0}:!t.stop&&e.clock>nE?{say:U.lessons.stay,way:0}:null}},aE=class{root=document.createElement(`div`);shown=``;constructor(){this.root.id=`lesson`,this.root.setAttribute(`role`,`status`),this.root.innerHTML=`<b></b><img alt="">`,document.body.append(this.root)}show(e,t={x:0,y:0}){let n=this.root.firstElementChild,r=this.root.lastElementChild,i=e?`${e.say}${e.way}`:``;i!==this.shown&&(this.shown=i,this.root.classList.toggle(`on`,!!e),e&&(n.textContent=e.say,r.hidden=!e.way,e.way&&(r.src=e.way<0?TT:ET))),e?.way&&(r.style.left=`${t.x+e.way*Math.min(110,innerWidth*.28)}px`,r.style.top=`${t.y-70}px`)}},oE=(e,t,n)=>Math.min(1,Math.max(0,(e-t)/(n-t))),sE=class{root=document.createElement(`div`);spares=-1;constructor(){this.root.id=`lost`,this.root.setAttribute(`role`,`status`),this.root.hidden=!0,document.body.append(this.root)}hide(){this.root.hidden||(this.root.hidden=!0)}pose(e,t,n,r){let i=n?0:l5.stop;if(e<i||e>=l5.sign){this.hide();return}(this.root.hidden||t!==this.spares)&&(this.spares=t,this.root.hidden=!1,this.root.className=t?``:`last`,this.root.innerHTML=`<p>${ST.repeat(t||1)}${t?ST:``}</p><b>${U.sparesLeft(t)}</b>`);let a=n?1:oE(e,i,i+.18),o=n?0:Math.sin(oE(e,i+.18,i+.36)*Math.PI)*-7,s=this.root,c={w:s.offsetWidth,h:s.offsetHeight,x:s.offsetLeft-s.offsetWidth/2,y:s.offsetTop},l=t||n||!r?.width?0:oE(e,l5.sign-.3,l5.sign)**1.5,u=r?.width?r.width/c.w:1,d=r?(r.x+r.width/2-c.x-c.w/2)*l:0,f=r?(r.y+r.height/2-c.y-c.h/2)*l:0;if(s.style.transform=`translate(calc(-50% + ${d.toFixed(1)}px), ${((a*a-1)*(c.y+c.h+10)+o+f).toFixed(1)}px) scale(${(1+(u-1)*l).toFixed(3)})`,s.style.opacity=String(t&&!n?1-oE(e,l5.sign-.15,l5.sign):1),!t)return;let p=s.querySelector(`svg:last-child`),m=n?1:oE(e,.4,.75),h=n?0:oE(e,1,1.45);p.style.transform=`translateY(${(10*m+46*h*h).toFixed(1)}px) rotate(${(180*m+25*h).toFixed(0)}deg)`,p.style.fill=m>.4?`#98a2a4`:``,p.style.opacity=String(1-h)}},cE=`/apps/ducks-crossing/assets/sign-go-hkHOuY3_.svg`,lE=`/apps/ducks-crossing/assets/sign-stop-DeHLC5Ck.svg`,uE=class{root=document.createElement(`div`);constructor(e){this.root.id=`paused`,this.root.hidden=!0,this.root.setAttribute(`role`,`dialog`),this.root.setAttribute(`aria-label`,U.paused),this.root.innerHTML=`<img src="${lE}" alt="${U.paused}"><button data-act="go" aria-label="${U.carryOn}"><img src="${cE}" alt=""></button>
      <button data-act="again">${U.startAgain}</button><button data-act="settings">${U.settings}</button><button data-act="leave">${U.leave}</button>`,document.body.append(this.root),this.root.addEventListener(`click`,t=>{let n=t.target.closest(`[data-act]`)?.dataset.act;n&&e[n]()})}get isOpen(){return!this.root.hidden}show(e){this.root.hidden=!e,e&&this.root.querySelector(`[data-act="go"]`).focus({preventScroll:!0})}},dE=[[`sound`,`/apps/ducks-crossing/assets/button-sound-CkrXgG9W.svg`,`/apps/ducks-crossing/assets/button-sound-off-C7s_VwfM.svg`],[`vibration`,`/apps/ducks-crossing/assets/button-vibration-BABdtTm9.svg`,`/apps/ducks-crossing/assets/button-vibration-off-B7lYGd3-.svg`],[`zoom`,`/apps/ducks-crossing/assets/button-camera-DcAsjmKd.svg`,`/apps/ducks-crossing/assets/button-camera-off-BErzz4eC.svg`]],fE=class{save;root=document.createElement(`div`);sure=null;doubt=0;onRoad=!1;constructor(e,t){this.save=e,this.root.id=`settings`,this.root.hidden=!0,this.root.setAttribute(`role`,`dialog`),this.root.setAttribute(`aria-label`,U.settings),document.body.append(this.root),this.root.addEventListener(`click`,e=>{let n=e.target.closest(`button`),r=n?.dataset.act;if(!n||!r)return;let{settings:i}=this.save;r===`close`?(this.hide(),t.closed()):r===`how`?t.howTo():r===`drivers`?t.drivers():(r===`clear`||r===`forget`?this.sure===r?(this.sure=null,r===`clear`?t.clearBest():t.forget()):(this.sure=r,clearTimeout(this.doubt),this.doubt=window.setTimeout(()=>{this.sure=null,this.draw()},4e3)):(iw.includes(r)?i.traffic=r:i[r]=!i[r],t.changed()),this.draw(),this.root.querySelector(`[data-act="${r}"]`)?.focus({preventScroll:!0}))})}get isOpen(){return!this.root.hidden}hide(){this.root.hidden=!0,this.sure=null,clearTimeout(this.doubt)}show(e){this.onRoad=e,this.sure=null,this.draw(),this.root.hidden=!1,this.root.scrollTop=0}draw(){let{settings:e,drivers:t,best:n}=this.save,{sure:r}=this,i=dE.filter(([e])=>e!==`vibration`||`vibrate`in navigator);this.root.innerHTML=`<div><header>${U.settings}<button class="round" data-act="close" aria-label="${U.close}"><img src="${mT}" alt=""></button></header>
      ${i.map(([t,n,r])=>`<button class="switch" data-act="${t}" role="switch" aria-checked="${e[t]}"><img src="${e[t]?n:r}" alt=""><span>${U.switches[t]}</span><b>${e[t]?U.on:U.off}</b></button>`).join(``)}
      <section><h2>${U.difficulty}${this.onRoad?`<small>${U.fromNextRoad}</small>`:``}</h2><p>${iw.map(t=>`<button data-act="${t}" aria-pressed="${t===e.traffic}">${U.hard[t]}<small>${U.traffic[t]}</small></button>`).join(``)}</p><div>${U.means[e.traffic]}, ${U.spareDucks(aw[e.traffic].spare)}</div></section>
      <p><button data-act="how">${U.howTo}</button><button data-act="clear" class="${r===`clear`?`sure`:``}" ${Object.keys(n).length?``:`disabled`}>${r===`clear`?U.sureClear:U.clearBest}</button></p>
      <button class="switch" data-act="drivers"><span>${U.driversMet}</span><b>${t.length}/${C0}</b></button>
      <button data-act="forget" class="${r===`forget`?`sure`:``}">${r===`forget`?U.sureForget:U.forget}</button></div>`}},pE=`ducks.tuning.3`,mE=[`ducks.tuning.smash`,`ducks.tuning.2`],hE=[{key:`speed`,label:`Overall speed`,min:.4,max:2.5,step:.05,show:e=>`${e.toFixed(2)}x`},{key:`beatSpacing`,label:`Beat spacing`,min:.1,max:.5,step:.01,show:e=>`${e.toFixed(2)}s`},{key:`pause`,label:`Pause length`,min:0,max:1,step:.01,show:e=>`${e.toFixed(2)}s`},{key:`pushIn`,label:`Push-in`,min:0,max:.3,step:.01,show:e=>`${Math.round(e*100)}%`},{key:`gap`,label:`Traffic gap`,min:1.2,max:5,step:.05,show:e=>`${e.toFixed(2)}s`}],gE=e=>e===`gap`?W.traffic.gap:W.smash[e],_E=(e,t)=>{e===`gap`?W.traffic.gap=t:W.smash[e]=t},vE=()=>Object.fromEntries(hE.map(e=>[e.key,gE(e.key)])),yE=vE();function bE(){try{localStorage.setItem(pE,JSON.stringify(vE()))}catch{}}function xE(e){let t=document.createElement(`div`);t.id=`panel`,t.innerHTML=`
    <div id="panel-body" hidden>
      ${hE.map(e=>`<label><span>${e.label}</span><input type="range" data-key="${e.key}" min="${e.min}" max="${e.max}" step="${e.step}"><output></output></label>`).join(``)}
      <div class="row" data-group="version"><span>Version</span><button data-v="both">Both</button><button data-v="A">First</button><button data-v="B">Second</button><button data-v="C">Third (bus)</button></div>
      <div class="row" data-group="only"><span>Traffic</span><button data-v="">Mixed</button>${ty.map((e,t)=>`<button data-v="${e}">${[`Car`,`Pizza`,`4x4`,`Van`,`Bus`,`Lorry`,`Police`,`Ambulance`,`Fire`][t]}</button>`).join(``)}</div>
      <div class="row" data-group="size"><span>Duck size</span>${[1,2,3,4,5].map(e=>`<button data-v="${e}">${e}</button>`).join(``)}</div>
      <div class="row" id="panel-street"><span>Street</span><button data-v="cleaner A">Cleaner 1</button><button data-v="cleaner B">Cleaner 2</button><button data-v="postie A">Postie 1</button><button data-v="postie B">Postie 2</button><button data-v="builders A">Builders 1</button><button data-v="builders B">Builders 2</button><button data-v="queue A">Bus queue 1</button><button data-v="queue B">Bus queue 2</button><button data-v="passer A">Shopping</button><button data-v="passer B">Passer-by</button></div>
      <div class="row" id="panel-hunter"><span>Hunter</span><button data-v="shot -1">Shot, left</button><button data-v="shot 1">Shot, right</button><button data-v="trap -1">Trap, left</button><button data-v="trap 1">Trap, right</button><button id="panel-away" aria-pressed="false">Stays away</button></div>
      <div class="row" id="panel-lose"><span>Lose duck</span><button data-v="hunter">To him</button><button data-v="vehicle">To a vehicle</button><button data-v="spares">Go to last duck</button></div>
      <div class="row"><button id="panel-replay">Restart</button><button id="panel-beginner">As a beginner</button><button id="panel-swarm">Fill swarm</button><button id="panel-finish">End of road</button><button id="panel-roads">Open roads</button><button id="panel-costumes">Earn everything</button><button id="panel-drivers">Meet drivers</button><button id="panel-forget">Start again</button><button id="panel-push">Push on/off</button><button id="panel-reset">Reset</button><button id="panel-copy">Copy</button></div>
      <textarea id="panel-text" readonly hidden rows="2"></textarea>
    </div>
    <button id="panel-toggle" aria-expanded="false">Test</button>`,document.body.append(t);let n=e=>t.querySelector(e),r=()=>{for(let e of hE){let t=n(`input[data-key="${e.key}"]`);t.value=String(gE(e.key)),t.nextElementSibling.value=e.show(gE(e.key))}};r(),n(`#panel-toggle`).onclick=()=>{let e=n(`#panel-body`);e.hidden=!e.hidden,n(`#panel-toggle`).setAttribute(`aria-expanded`,String(!e.hidden))},t.addEventListener(`input`,e=>{let t=e.target.dataset.key;t&&(_E(t,Number(e.target.value)),r(),bE())});let i=(e,t,r)=>{let i=n(`[data-group="${e}"]`),a=e=>i.querySelectorAll(`button`).forEach(t=>t.setAttribute(`aria-pressed`,String(t.dataset.v===e)));a(t),i.addEventListener(`click`,e=>{let t=e.target.dataset.v;t!==void 0&&(a(t),r(t))})};i(`version`,`both`,t=>e.version(t)),i(`only`,``,t=>{e.only(t||null),e.replay()}),i(`size`,`1`,t=>e.size(Number(t))),n(`#panel-replay`).onclick=e.replay,n(`#panel-swarm`).onclick=e.fillSwarm,n(`#panel-roads`).onclick=e.openRoads,n(`#panel-costumes`).onclick=e.costumes,n(`#panel-street`).onclick=t=>{let n=t.target.dataset.v?.split(` `);n&&e.street(n[0],n[1])},n(`#panel-hunter`).onclick=t=>{let n=t.target.dataset.v?.split(` `);n&&(a(!1),e.hunter(n[0],Number(n[1])))};let a=t=>{n(`#panel-away`).setAttribute(`aria-pressed`,String(t)),e.away(t)};n(`#panel-away`).onclick=()=>a(n(`#panel-away`).getAttribute(`aria-pressed`)!==`true`),n(`#panel-lose`).onclick=t=>{let n=t.target.dataset.v;n&&e.lose(n)},n(`#panel-drivers`).onclick=e.drivers,n(`#panel-beginner`).onclick=e.beginner,n(`#panel-forget`).onclick=()=>{let t=n(`#panel-forget`);t.dataset.sure?e.forget():(t.dataset.sure=`1`,t.textContent=`Forget everything?`,setTimeout(()=>{delete t.dataset.sure,t.textContent=`Start again`},3e3))},n(`#panel-finish`).onclick=e.finish;let o=W.smash.pushIn||yE.pushIn;n(`#panel-push`).onclick=()=>{W.smash.pushIn>0?(o=W.smash.pushIn,W.smash.pushIn=0):W.smash.pushIn=o,r(),bE()},n(`#panel-reset`).onclick=()=>{for(let e of hE)_E(e.key,yE[e.key]);r(),bE()},n(`#panel-copy`).onclick=async()=>{let e=hE.map(e=>`${e.label}: ${e.show(gE(e.key))}`).join(`, `),t=n(`#panel-text`);t.value=e,t.hidden=!1,t.focus(),t.select(),await navigator.clipboard?.writeText(e).catch(()=>{})}}var SE=`/apps/ducks-crossing/assets/button-controls-C9uhV_FZ.svg`,CE=`/apps/ducks-crossing/assets/button-settings-DvcfbMaZ.svg`,wE=`/apps/ducks-crossing/assets/logo-sign-DEBK2pwX.svg`,TE=(e,t,n,r=``)=>`<g stroke="#1d1f20" stroke-width="1"><path fill="${n}" d="M19 8l6 2-6 2z"/><path fill="${e}" d="M1 14q6 3 10 0V9h7v6q0 8-8 8T1 14z"/><circle fill="${t}" cx="15" cy="8" r="5.300"/></g>${r}<circle cx="16.500" cy="7.300" r="1"/>`,EE={romanHelmet:`<path d="M5 13q0-8 8-8t8 8v1H11v7H7zM4 7q3-6 11-5 7 1 8 9-3-7-10-7-5 0-9 3z"/>`,romanArmour:`<path d="M5 4h4q4 3 8 0h4l2 5H3zM4 10h18v4H4zM4 15h18v4H4zM5 20h16v3H5z"/>`,romanShield:`<path d="M6 2h14v21H6zM8 4v7h4V4zM14 4v7h4V4zM8 14v7h4v-7zM14 14v7h4v-7z" fill-rule="evenodd"/>`,fireHelmet:`<path d="M5 15Q5 5 13 5t8 10zM3 16h20v3H3zM11.500 2h3v4h-3zM5 20h4v3H5z"/>`,fireJacket:`<path d="M8 3h10l5 4-2 5-2-1v2H7v-2l-2 1-2-5zM7 15h12v2H7zM7 19h12v4H7z"/>`,fireHose:`<path d="M11 3a9.500 9.500 0 1 0 9 12h4v-4h-4a9.500 9.500 0 0 0-9-8zm0 4a5.500 5.500 0 1 1 0 11 5.500 5.500 0 0 1 0-11zm0 3a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5z" fill-rule="evenodd"/>`,santaHat:`<path d="M5 16q1-13 11-12 6 1 6 9-3-4-5-4 3 3 3 7zM3 17.500h19V22H3z"/><circle cx="22" cy="14.500" r="2.500"/>`,santaCoat:`<path d="M8 3h10l5 4-2 5-2-1v3H7v-3l-2 1-2-5zM7 18h12v5H7zM7 15h4.500v2H7zM14.500 15H19v2h-4.500z"/>`,santaSack:`<path d="M9 2h8l-2 5h-4zM10 8h6q7 5 7 11 0 4-5 4H8q-5 0-5-4 0-6 7-11z"/>`,vikingHelmet:`<path d="M6 16q0-9 7-9t7 9zM5 17h16v3H5zM6 11Q0 10 1 2q2 5 7 6zM20 11q6-1 5-9-2 5-7 6z"/>`,vikingCloak:`<path d="M7 3q6 4 12 0l5 18-3-1-2 3-3-2-3 2-3-2-3 2-2-3-3 1zM12 8v8h2V8z" fill-rule="evenodd"/>`,vikingBoat:`<path d="M2 5q4 0 4 7h14q0-7 4-7-1 2-1 5 0 9-6 9H9q-6 0-6-9 0-3-1-5zM12 1h2v10h-2zM14.500 2h6l-2 3 2 3h-6z"/>`,victorianHat:`<path d="M7 3h12l-1 11H8zM7.800 15h10.400v3H7.800zM2 19h22v3H2z"/>`,victorianWaistcoat:`<path d="M6 3l7 9 7-9 2 3-1 15-6 2-2-4-2 4-6-2L4 6zM12 14h2v2h-2z" fill-rule="evenodd"/>`,victorianMonocle:`<path d="M10 2a8 8 0 1 0 .1 0zm0 3a5 5 0 1 1-.1 0zM17 13q5 4 1 10l-2-1q3-5-1-7z" fill-rule="evenodd"/>`,lollipopCap:`<path d="M4 11q0-6 9-6t9 6l-2 4H6zM6 16h14l4 4q-11-4-22 0z"/>`,lollipopCoat:`<path d="M8 2h10l5 4-2 6-2-1v3H7v-3l-2 1-2-6zM7 15.500h12v2H7zM7 19h12v5H7z"/>`,lollipop:`<path d="M13 1a7.500 7.500 0 1 0 .1 0zM8 7h10v3H8zM12 17h2v8h-2z" fill-rule="evenodd"/>`,wardenCap:`<path d="M3 9q1-5 10-5t10 5l-3 4H6zM6 14h3v3H6zM11.500 14h3v3h-3zM17 14h3v3h-3zM5 18h16l2 3H3z"/>`,wardenTabard:`<path d="M7 3h3l3 4 3-4h3v9H7zM7 13.500h12v3H7zM7 18h12v5H7z"/>`,wardenBook:`<path d="M5 2h16v21H5zM8 5v3h10V5zM8 10v2h10v-2zM8 14v2h7v-2z" fill-rule="evenodd"/>`,witchHat:`<path d="M8 17Q10 6 19 2l-2 5 2 10zM1 21q12-5 24 0-12 4-24 0z"/>`,witchCape:`<path d="M8 2l5 3 5-3 1 3 5 17-4-2-3 3-4-3-4 3-3-3-4 2L7 5z"/>`,witchBroom:`<path d="M22 1l2 2L13 14l-2-2zM10 12l4 4-2 7-3-2-1 3-3-3-3 1 1-3-2-3z"/>`,sunHat:`<path d="M7 14q0-9 6-9t6 9zM1 18q3-3 12-3t12 3-12 4-12-4z"/>`,rubberRing:`<path d="M13 2a11 11 0 1 0 .1 0zm0 6.500a4.500 4.500 0 1 1-.1 0z" fill-rule="evenodd"/>`,sunglasses:`<path d="M2 8h9l1 1h2l1-1h9v4q-1 6-5 6-4 0-5-6h-2q-1 6-5 6-4 0-5-6z"/>`,mallard:TE(`#8a6544`,`#97714d`,`#d8932f`),tufted:TE(`#e9e8e0`,`#2f2b3c`,`#8fa3b3`,`<path d="M11 4q-5 1-5 6 3-3 6-3z" fill="#2f2b3c"/><circle cx="16.500" cy="7.300" r="1.800" fill="#e9b93a"/>`),runner:`<g stroke="#1d1f20" stroke-width="1"><path fill="#c9a23a" d="M17 4l6 1.500-6 2z"/><path fill="#d9c7a2" d="M12 5h4v7q3 11-4 11-7-1-7-5 5 0 7-8z"/><circle fill="#e2d2ae" cx="14" cy="5" r="4"/></g><circle cx="15" cy="4.500" r="1"/>`,eider:TE(`#f0eee6`,`#f0eee6`,`#9aa886`,`<path d="M10 7q1-5 5-5t5 5z" fill="#2b2d31"/>`),mandarin:TE(`#dd8a35`,`#f0e8d6`,`#d9704a`,`<path d="M8 9q-1-7 8-6.500-5 1-5 5z" fill="#2f6d58"/>`)},eD=e=>`<svg class="piece" viewBox="0 0 26 25" role="img" aria-label="${U.items[e]}">${EE[e]}</svg>`,tD=e=>e.toLocaleString(`en-GB`),nD={ducks:`mallard`,roman:`romanHelmet`,viking:`vikingHelmet`,victorian:`victorianHat`,fire:`fireHelmet`,lollipop:`lollipopCap`,warden:`wardenCap`,christmas:`santaHat`,halloween:`witchHat`,summer:`sunHat`},rD=class{save;changed;root=document.createElement(`div`);tab=`ducks`;looking;constructor(e,t){this.save=e,this.changed=t,this.looking=e.duck,this.root.id=`wardrobe`,this.root.innerHTML=`
      <button class="round" id="dress" aria-label="${U.wardrobe}"><img src="${vT}" alt=""></button><p id="effects"></p>
      <div id="rail" role="dialog" aria-label="${U.wardrobe}" hidden><div class="plate"><div id="tabs"></div><button class="round" aria-label="${U.close}"><img src="${mT}" alt=""></button><div id="pieces"></div><p></p></div></div>`,document.body.append(this.root),this.$(`#dress`).addEventListener(`click`,()=>this.show(!0)),this.$(`.plate .round`).addEventListener(`click`,()=>this.show(!1)),this.$(`#rail`).addEventListener(`click`,e=>{e.target===this.$(`#rail`)&&this.show(!1)}),this.$(`.plate`).addEventListener(`click`,t=>{let n=t.target.closest(`button[data-pick]`),r=n?.dataset.pick;n&&r&&(n.dataset.tab?this.tab=r:r in av?(this.looking=r,e.ducks.includes(this.looking)&&(e.duck=this.looking)):ww(e,r,!e.wearing.includes(r)),this.draw(),this.changed(),this.$(`[data-pick="${r}"]`).focus({preventScroll:!0}))}),this.draw()}$(e){return this.root.querySelector(e)}get isOpen(){return!this.$(`#rail`).hidden}get top(){return this.$(`.plate`).getBoundingClientRect().top}show(e){this.looking=this.save.duck,this.$(`#rail`).hidden=!e,this.$(`#dress`).hidden=this.$(`#effects`).hidden=e,this.draw(),this.changed()}openAt(e){e&&(this.tab=e in av?`ducks`:nv[e].costume),this.show(!0),e&&e in av&&(this.looking=e,this.draw())}draw(){let{save:e,tab:t}=this,n=new Date;this.$(`#effects`).textContent=U.perks(lv(e.wearing,e.duck));let r=[`ducks`,...tv.filter(t=>sv(t,n)||iv(t).some(t=>e.pieces.includes(t)))];this.$(`#tabs`).innerHTML=r.map(e=>`<button data-tab="1" data-pick="${e}" aria-pressed="${e===t}" aria-label="${e===`ducks`?U.ducksTab:U.costumes[e]}">${eD(nD[e])}</button>`).join(``),t===`ducks`?this.drawDucks():this.drawCostume(t)}drawDucks(){let{save:e,looking:t}=this,n=av[t],r=e.ducks.includes(t),i=n?U.perks({...w0,[n.effect]:n.amount}):U.noEffect;this.$(`#pieces`).innerHTML=`<div id="flock">${ov.map(n=>`<button data-pick="${n}" aria-pressed="${n===t}" class="${e.ducks.includes(n)?``:`locked`}">${eD(n)}</button>`).join(``)}</div>
      <div id="about"><span>${U.items[t]}<small>${i}</small>${r?``:`<small>${U.toEarn(n.needs)}</small>`}</span>${r?``:`<b>${tD(Sw(e,n.needs))}/${tD(n.needs.count)}</b>`}</div>`,this.$(`.plate p`).textContent=``}drawCostume(e){let{pieces:t,wearing:n}=this.save,r=cv(n)&&nv[n[0]].costume===e;this.$(`.plate p`).textContent=`${U.costumes[e]}: ${r?U.allDoubled:U.oneOfEach}`,this.$(`#pieces`).innerHTML=iv(e).map(e=>{let{needs:i,effect:a,amount:o}=nv[e],s=t.includes(e),c=U.perks({...w0,[a]:o*(r?2:1)});return`<button ${s?`data-pick="${e}" aria-pressed="${n.includes(e)}"`:`disabled`}>${eD(e)}<span>${U.items[e]}<small>${s?c:U.toEarn(i)}</small></span>${s?`<i></i>`:`<b>${tD(Sw(this.save,i))}/${tD(i.count)}</b>`}</button>`}).join(``)}},iD=class{save;start;root=document.createElement(`div`);hiding=0;constructor(e,t,n){this.save=e,this.start=t,this.root.id=`screens`,this.root.innerHTML=`
      <div id="title"><img id="logo" src="${wE}" alt="${U.name}">
      <button id="here"><span></span><b></b></button>
      <button class="round" id="controls" aria-label="${U.howTo}"><img src="${SE}" alt=""></button><button class="round" id="adjust" aria-label="${U.settings}"><img src="${CE}" alt=""></button></div>
      <div id="choose" role="dialog" aria-label="${U.choose}" hidden><div class="plate"><h1>${U.choose}</h1><button class="round" aria-label="${U.close}"><img src="${mT}" alt=""></button><div id="roads"></div></div></div>
      <div id="arrive" role="status"><b></b><span></span></div>`,document.body.append(this.root),this.$(`#here`).addEventListener(`click`,()=>this.open()),this.$(`#controls`).addEventListener(`click`,n.howTo),this.$(`#adjust`).addEventListener(`click`,n.settings),this.$(`#choose .round`).addEventListener(`click`,()=>this.close()),this.$(`#roads`).addEventListener(`click`,e=>{let t=e.target.closest(`button[data-road]`)?.dataset.road;t&&(this.close(),this.start(t))})}$(e){return this.root.querySelector(e)}best(e){let t=this.save.best[bw(e,this.save.settings.traffic)];return t?t.score.toLocaleString(`en-GB`):``}worn(e){let t=this.save.best[bw(e,this.save.settings.traffic)]?.worn??[];return[...ov,...rv].filter(e=>t.includes(e)).map(eD).join(``)}get choosing(){return!this.$(`#choose`).hidden}home(e){this.$(`#title`).hidden=!e;let{traffic:t}=this.save.settings;this.$(`#here span`).innerHTML=`${U.roads[this.save.road].name}${t===`weekday`?``:`<small>${U.hard[t]}</small>`}`,this.$(`#here b`).textContent=this.best(this.save.road),e&&this.$(`#arrive`).classList.remove(`on`)}open(){let e=(e,t,n,r)=>`<button ${r?`data-road="${r}"`:`disabled`} ${r===this.save.road?`aria-current="true"`:``}><span>${e}<small>${t}</small></span>${n}</button>`,t=`<i class="shut" role="img" aria-label="${U.shut}"></i>`;this.$(`#roads`).innerHTML=dv.map(n=>this.save.open.includes(n)?e(U.roads[n].name,U.roads[n].traffic,`<b>${this.best(n)}<i>${this.worn(n)}</i></b>`,n):e(U.roads[n].name,U.roads[n].traffic,t)).join(``)+U.planned.map(n=>e(n.name,n.traffic,t)).join(``),this.$(`#choose`).hidden=!1}sign(e){let t=this.$(`#logo`),n=Math.max(0,Math.min(innerHeight*.3,270,e-30));t.style.height=`${n}px`,t.style.top=`${Math.max(12,e/2-n/2)}px`}close(){this.$(`#choose`).hidden=!0}arrive(e,t=U.fresh(U.roads[e].fresh)){let n=this.$(`#arrive`);this.$(`#arrive b`).textContent=U.roads[e].name,this.$(`#arrive span`).textContent=t,n.classList.add(`on`),clearTimeout(this.hiding),this.hiding=window.setTimeout(()=>n.classList.remove(`on`),2e3)}onward(e){let t=fv(e);return t&&this.save.open.includes(t)?t:null}};function aD(e,t,n,r){return Array.from({length:60},(i,a)=>{let[o,s,c,l]=[1,2,3,4].map(e=>{let t=Math.sin(a*127.1+e*311.7)*43758.5453;return(t-Math.floor(t))*(e===4?Math.PI*2:1)}),u=(.55+.95*o)*t,d=r?0:1.2+2.6*o;return{x:e+u*Math.cos(l),y:(.25+1.3*s)*t,z:u*.8*Math.sin(l),vx:Math.cos(l)*d,vy:r?0:1.5+2.7*c,vz:Math.sin(l)*d*.8,age:0,size:1.25+.6*t,colour:n[a%n.length],turn:l+s*5,steady:r}})}function oD(e,t){let n=e.filter(e=>(e.age+=t)<(e.size?1.5:1.1));for(let e of n)e.vy-=(e.size?3.4:5)*t,e.vx*=1-t,e.vz*=1-t,e.x+=e.vx*t,e.y=Math.max(.03,e.y+e.vy*t),e.z+=e.vz*t;return n}function sD(e,t){let n=+!t.steady;t.size?e.put(t.x,t.y,t.z,t.size*Math.min(1,(1.5-t.age)*2.5),n*(t.turn+t.age*4),t.turn,n*t.age*3,t.colour):e.put(t.x,t.y,t.z,1.1-t.age*.7,t.age*5+t.vx,t.vz,t.age*3)}var cD={hatchback:1.7,rider:1.7,fourByFour:2.5,van:2.5,bus:3.6,lorry:2.9,policeCar:2.2,ambulance:2.7,fireEngine:3.1};(async function(){(function(){try{for(let e of mE)localStorage.removeItem(e);let e=JSON.parse(localStorage.getItem(pE)??`{}`);for(let t of hE){let n=e[t.key];typeof n==`number`&&n>=t.min&&n<=t.max&&_E(t.key,n)}}catch{}})(),await document.fonts.load(`700 80px Overpass`);let e=document.querySelector(`#game`),t=new h0({canvas:e,antialias:!0}),n=new Ci;n.background=new bi(ax),n.fog=new Si(ax,24,86),n.add(ox(new hf(0xdfe9f2,9142897,1.75)));let r=ox(new rp(0xfff1dc,1.75));r.position.set(-5,9,6),n.add(r);let i=new ep(56,1,.1,200),a=new URLSearchParams(location.search),o=a.get(`view`),s=a.get(`wear`)?.split(`,`),c=rv.filter(e=>s?.includes(`all`)&&nv[e].costume===`roman`||s?.includes(nv[e].costume)||s?.includes(e)),l=ov.find(e=>e===a.get(`duck`)),u=1,d=()=>{u=innerWidth/innerHeight,t.setPixelRatio(Math.min(devicePixelRatio,2)),t.setSize(innerWidth,innerHeight,!1)},f=new Ty,p=function(e){let{width:t,lift:n}=px,r=new B,i=function(){let e=document.createElement(`canvas`);e.width=768,e.height=904;let t=e.getContext(`2d`),n=(e,n)=>{let r=22+e*2,i=680-e,a=366-e*1.74;t.beginPath(),t.moveTo(384,i),t.arcTo(384+a,i,384,r,n),t.arcTo(384,r,384-a,i,n),t.arcTo(384-a,i,384,i,n),t.closePath()};t.fillStyle=l2.signWhite,n(0,58),t.fill(),t.fillStyle=l2.signRed,n(9,50),t.fill(),t.fillStyle=l2.signWhite,n(66,18),t.fill(),t.fillStyle=l2.signBlack;let r=(e,n,r,i)=>{t.save(),t.translate(n,r),t.scale(i,i);for(let n of e)t.fill(new Path2D(n));t.restore()};return r([`M1 24C5 20 9 19 13 18C14 11 19 7 25 8C32 9 35 15 34 22C33 28 35 32 41 32C54 30 67 33 79 29C86 27 92 23 98 20C98 29 93 38 85 43C76 52 62 56 49 55C35 55 25 48 23 39C22 34 22 31 20 28C14 29 6 28 1 26Z`,`M46 53L44 62L35 64L36 66L48 66L51 54ZM60 53L63 60L57 65L59 67L69 63L66 52Z`],290,425,2.5),t.save(),t.translate(290,425),t.scale(2.5,2.5),t.strokeStyle=l2.signWhite,t.lineWidth=1.5,t.lineCap=`round`,t.stroke(new Path2D(`M42 38C52 35 64 38 78 35C72 44 58 48 46 45`)),t.restore(),r([t8],176,537.56,1.38),r([t8],236,537.56,1.38),r([t8],528,537.56,1.38),t.fillStyle=l2.signBlack,t.beginPath(),t.roundRect(40,716,688,172,26),t.fill(),t.fillStyle=l2.signWhite,t.beginPath(),t.roundRect(54,730,660,144,16),t.fill(),t.fillStyle=l2.signBlack,t.textAlign=`center`,t.textBaseline=`alphabetic`,t.font=`700 90px Overpass`,t.fillText(U.sign,384,833,620),e}(),a=t*i.height/i.width,o=new gc(i);o.colorSpace=mt,o.anisotropy=16;let s=new cc(new nd(t,a).translate(0,n+a/2,.08),new os({map:o,transparent:!0,fog:!1}),e),c=Y(new V(.06,.06,1+n+a*.8,20).translate(0,(n+a*.8-1)/2,0),l2.signPole),l=new cc(c.geometry,c.material,e);s.renderOrder=2,s.frustumCulled=l.frustumCulled=!1;let u=Array.from({length:e},()=>{let e=new pi,t=wy(.8,.8);return t.position.y=.1,e.add(t)});r.add(s,l,...u);let d=e=>{let{x:t,y:n,scale:r}=e===`lane`?px.lane:px.town;for(let e of u)e.position.set(t,n,e.position.z),e.scale.setScalar(r),e.rotation.y=px.turn,e.children[0].position.y=(.1-n)/r};return d(`lane`),{root:r,posts:u,stand:d,place:()=>{let e=u.filter(e=>e.visible).sort((e,t)=>e.position.z-t.position.z);e.forEach((e,t)=>{e.updateMatrix(),s.setMatrixAt(t,e.matrix),l.setMatrixAt(t,e.matrix)}),s.count=l.count=e.length,s.visible=l.visible=e.length>0,s.instanceMatrix.needsUpdate=l.instanceMatrix.needsUpdate=!0}}}(4),m=p.posts;n.add(f.mesh);let h,g=()=>{p.place(),f.gather(n),h?.reflect(t,n,i),t.render(n,i),document.body.dataset.ready=`true`},_=e=>{let t=()=>{d(),e(),g()};addEventListener(`resize`,t),t()},v=ty.find(e=>e===a.get(`vehicle`))??`hatchback`,y=()=>{let e=h2(l);return c2(e,c),e.root};if(o===`duck`||o===`car`){let e=o===`car`?ny[v].length+.6:1.6,t=a.get(`turn`);(t===null?[.5,1.6,2.7,0]:[mn.degToRad(Number(t))]).forEach((t,r,i)=>{let a=o===`car`?_4(rw[v]()):y();i.length>1&&a.position.set((r%2?.5:-.5)*e,r<2?e*.65:-e*.65,0),a.rotation.set(i.length>1?.25:.1,t,0),n.add(a)}),_(()=>{i.aspect=u,i.position.set(0,.6,(o===`car`?5+ny[v].length*3:7)*(a.has(`turn`)?.55:1)),i.lookAt(0,.6,0),i.updateProjectionMatrix()});return}let b=function(){try{return yw(localStorage.getItem(gw))}catch{return vw()}}(),x=c.length?c:o?[]:b.wearing,S={},C={},w=(...e)=>{let t=h2(...e);return ox(t.root),t},T=l??(o?`mallard`:b.duck),E=T,D=S[T]=w(T),O=e=>{for(let e of[S,C])e[E]?.root.removeFromParent();E=e,D=S[e]??=w(e),C[e]??=w(e,_b),n.add(D.root,C[e].root),ee(!1)},ee=e=>{D=(e?C:S)[E],S[E].root.visible=!e,C[E].root.visible=e},k=()=>{c2(S[E],x),c2(C[E],x)};O(T);let te=function(){let e=new B,t=new ux(-90,12),n={},r=[];e.add(function(){let e=new ws(new ad(150,24,14),new hd({side:1,depthWrite:!1,uniforms:{grain:uy,mist:{value:new bi(ax)}},vertexShader:`varying vec3 at; void main(){ at = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`varying vec3 at; uniform vec3 mist; ${dy}
      void main(){ vec3 d = normalize(at); vec2 p = d.xz / max(.09, d.y + .14);
        float cloud = fb(p * 1.9) + .25 * fb(p * 6.);
        vec3 c = mix(mist, vec3(.36, .46, .56), smoothstep(.02, .62, d.y));
        c = mix(c, vec3(.86, .85, .80), smoothstep(-.25, .75, cloud) * .55 * smoothstep(.0, .16, d.y));
        gl_FragColor = vec4(c, 1.);
        #include <colorspace_fragment>
      }`}));return e.renderOrder=-10,e.frustumCulled=!1,ox(e)}(),t.mesh);for(let t of[`lane`,`shops`,`civic`]){let i=n[t]=new B;e.add(i),i.add(ox(ix(t)));for(let e of[-1,1]){let{shape:n,material:a,length:o}=fx[t](e<0),s=Math.ceil(102/o)+1,c=new cc(n,a,s),l=new dr().makeRotationY(e<0?0:Math.PI);for(let t=0;t<s;t++)c.setMatrixAt(t,l.setPosition(e*(dx+s3),.09,12-(t+(e<0?0:1))*o));c.frustumCulled=!1,c.userData.row=!0,r.push({node:c,length:o}),i.add(ox(c))}}let i=e=>{t.walk(e);for(let{node:t,length:n}of r)t.position.z=e%n},a=e=>{for(let[t,r]of Object.entries(n))r.visible=t===e;t.town(e!==`lane`)};return i(0),a(`lane`),{root:e,wet:t,scroll:i,dress:a}}(),A=W.lane.width;h=te.wet;let j={...te,dress:e=>{te.dress(e),p.stand(e),ge.dress(e)}};n.add(j.root);let M={},ne={};for(let e of ty){for(ne[e]=[rw[e]()],M[e]=[_4(ne[e][0])];M[e].length<4;)M[e].push(M[e][0].clone());for(;ne[e].length<2;)ne[e].push(p4(ne[e][0]))}let re=new Map,ie=e=>{let t=new B().add(e.root);return re.set(e,t),n.add(t),t},N=e=>!!e.material?.isMeshToonMaterial;for(let e of ty){for(let t of ne[e])ie(t);for(let t of M[e])ox(t,N).userData.traffic=!0;n.add(...M[e])}n.add(p.root);let ae=(e,t,n=[])=>{let r=W.signs*m.length;m.forEach((i,a)=>{let o=((12-t+a*W.signs-e)%r+r)%r-12,s=n.find(t=>t.side<0&&t.at-e>o&&t.at-e<o+W.street.hides);i.position.z=-(s?s.at-e+W.street.past:o)})},oe=new wb(K(.09,.07,.13,12),_y(0xd9a441),90),se=new wb(K(.05,.012,.15,10),_y(0xffffff),90,0xc9a77c),ce=new wb(function(){let e=new B;e.add(Y(K(.23,.2,.3,20).translate(0,.32,0),0xe9c04f),Y(K(.15,.15,.15,20).translate(0,.6,-.2),0xe9c04f)),e.add(Y(K(.1,.07,.12,14).translate(0,.7,-.17),0xb98a35),Y(K(.055,.025,.09,12).translate(0,.57,-.36),u2.bill));for(let t of[-1,1])e.add(Y(K(.02,.026,.02,10).translate(t*.12,.63,-.28),u2.eye),Y(K(.05,.1,.17,12).translate(t*.21,.34,.03),0xb98a35)),e.add(Y(K(.06,.025,.09,10).translate(t*.1,.03,-.04),u2.leg),Y(q(f2(t*.1,.03,0),f2(t*.1,.2,0),.02),u2.leg));return by(e).children[0].geometry}(),yy(),W.power.swarm.ducklings+3);ce.mesh.name=`duckling`;let le=[Eb(),Eb()],ue=[e8(),e8()],de=new a7,fe=new cC,pe=new S2,me=new C2,he=new fS,ge=new c5(m);n.add(he.root,ge.root,fe.root,pe.root,me.root,de.root,oe.mesh,se.mesh,...le,...ue,ce.mesh),k(),C[E].root.visible=!0,n.traverse(e=>{e.userData.cull=e.frustumCulled,e.frustumCulled=!1}),h.reflect(t,n,i),t.render(n,i),j.dress(`lane`),n.traverse(e=>{e.frustumCulled=e.userData.cull});let _e=()=>{for(let e of ty){for(let t of M[e])t.visible=!1;for(let t of ne[e])t.root.visible=!1}for(let e of[...le,...ue])e.visible=!1;for(let e of[oe,se,ce])e.begin(),e.end();de.hide(),he.hide(),ge.hide(),ee(!1),D.body.visible=!0,fe.root.visible=pe.root.visible=me.root.visible=!1;for(let e of m)e.visible=!0};_e();let ve=e=>e*W.camera.play.follow,ye=mn.clamp(Math.round(Number(a.get(`size`)??1))||1,1,5);v2(D,ye);let be=(e,t,n,r)=>{Tv(i,u,n,W.smash.pushIn,ve(r*A));let a=(e=>.47*W.duck.scale[e-1])(n)+ne[e][0].wheel.radius+.09,o=function(e,t,n){let r={x:n,z:0};for(let i=-.72;i<.2;i+=.02){let a=Math.max(n,ey(e,.42,i).x-t),o=ey(e,0,i).z;if(r={x:a,z:o},new z(t+a+.32,0,o+.3).project(e).x<1)break}return r}(i,r*A,a);return{carZ:-t-ny[e].front,duckClear:a,wheelEnd:o,laneX:r*A}},xe=new CS,Se=new eC,Ce=new sE,we=matchMedia(`(prefers-reduced-motion: reduce)`),Te=(e,t,n)=>{i.updateMatrixWorld();let r=new z(e,t,n).project(i);return{x:(r.x+1)/2,y:(1-r.y)/2}},Ee=(e,t)=>({left:Te(e-.47*t,.4*t,0).x,right:Te(e+.47*t,.4*t,0).x,top:Te(e,(D.top+(x.some(e=>nv[e].slot===`head`)?.12:0))*t,-.6*t).y});if(o===`play`){j.dress(uv[dv.find(e=>e===a.get(`road`))??`duckLane`].scenery);let e=[`B`,`C`].find(e=>e===a.get(`smash`)&&nT[v][e])??`A`,t=Math.sign(Number(a.get(`lane`)??0)),n=[`cleaner`,`postie`,`builders`,`queue`,`passer`].find(e=>e===a.get(`street`));if(n){let e=Number(a.get(`t`)??-5),r=new Sv(1,[]);r.put(n,0,a.get(`ending`)===`B`?`B`:`A`,t===-1?-1:1);let o=r.people[0],s=Number(a.get(`d`)??12);o.time=e,o.state=e<-W.street.wheel?`waiting`:e<0?`aimed`:`going`,o.wheel=n===`queue`||n===`passer`&&o.version===`B`?null:{lane:t,from:b2(ye)+1.4,bin:v===`lorry`},o.who=Number(a.get(`who`)??0),o.look=Number(a.get(`look`)??0);let c=o.at-s+W.speed.waddle*Math.max(e,0);_(()=>{ae(c,-13,[o]),j.scroll(c),y2(D,.2),D.root.position.x=t*A,Tv(i,u,ye,0,ve(t*A)),he.draw([o],c,0,!1,!0),a.has(`letters`)&&Se.pose(Number(a.get(`letters`)),t===-1?1:-1,Ee(t*A,W.duck.scale[ye-1]))});return}let r=a.get(`hunter`);if(r){let e=(e,t)=>Number(a.get(e)??t),n=e(`side`,1)<0?-1:1,o=t*A,s=W.duck.scale[ye-1],c={hiding:[16,0],out:[15,.6],locked:[14,.4],bang:[14,.12],floored:[12,1.3],trap:[22,0],box:[2,.3],plucked:[13,.18]},[l,d]=c[r]??c.hiding,f=e(`d`,l),p=e(`t`,d),m=r===`trap`||r===`box`,h=e(`at`,r===`bang`?t===0?-1:0:t),g={id:1,side:n,here:9,trick:m?`trap`:`shot`,at:f,state:r===`out`?`aiming`:r===`locked`?`locked`:r===`floored`?`floored`:r===`bang`||r===`plucked`?`done`:r===`trap`&&f<W.hunter.peeks?`aiming`:`hiding`,time:r===`trap`?1:p,lane:m?n:h,barrels:1,result:r===`bang`?`miss`:r===`plucked`?`hit`:null,wheel:null,set:m},v={hunters:[g],items:r===`trap`?[{id:1,kind:`trap`,lane:n,d:f-W.hunter.string}]:[],lock:W.hunter.lock.weekday,walked:0,clock:0,x:o,lane:t,scale:s,size:ye};_(()=>{if(ge.reset(),ae(0,-13,[g]),v2(D,ye),D.root.position.x=o,y2(D,.2),Tv(i,u,ye,0,ve(o)),r===`floored`&&ge.launch(g,3,0),(r===`bang`||r===`plucked`)&&ge.bang(g,v),r===`box`&&(ge.trapped({...v}),g.at=1),ge.draw({...v,clock:r===`locked`||r===`out`?0:p},9,we.matches,!0),D.body.visible=!ge.covers(p),r===`plucked`||r===`box`&&p>=.6){ee(!0),v2(D,ye),y2(D,.2),D.root.position.x=o;let t=aD(o,s,m2(E),we.matches);for(let e=0;e<(r===`box`?p-wx:p);e+=1/60)t=oD(t,1/60);se.begin();for(let e of t)sD(se,e);se.end(),a.has(`left`)&&Ce.pose(e(`signed`,.75),e(`left`,2),we.matches)}});return}_(()=>{ae(0,-13),y2(D,.2),D.root.position.x=t*A;let n=ve(t*A);if(a.has(`smash`)){let r=Number(a.get(`t`)??0),o=e===`C`,s=ow().lastLands,c=W.passengers.lands,l=o?r<c?r/c*s:s+(r-c)*W.smash.speed:r,d=ne[v][0];re.get(d).position.x=t*A,new pT(d,v,e,be(v,b2(ye),ye,t)).pose(l),u4(d.root,e===`A`&&v===`policeCar`?Math.floor(l*2.4)%2:null),Tv(i,u,ye,cw(l),n),o&&de.pose(r,i,t,b2(ye),Ee(t*A,W.duck.scale[ye-1])),a.has(`pizza`)&&xe.pose(Number(a.get(`pizza`)),t===1?-1:1,Te(t*A+.42,.6,-b2(ye)-1.5),Ee(t*A,W.duck.scale[ye-1]))}else{let e=M[v][0];e.visible=!0,u4(e,0),e.position.set(t*A,0,Number(a.get(`car`)??-5.4)),Tv(i,u,ye,0,n)}});return}let et=!1,tt=!1,nt=new eE(()=>vt()),rt=new fE(b,{changed:()=>{eT(b),bt?.setMuted(!b.settings.sound)},howTo:()=>{nt.show(),vt()},drivers:()=>st.show(),clearBest:()=>{b.best={},eT(b)},forget:()=>it(),closed:()=>vt()}),it=()=>{Object.assign(b,yw(null)),eT(b),location.reload()},at=()=>{rt.show(tt),vt()},ot=new iD(b,e=>ei(e),{howTo:()=>{nt.show(),vt()},settings:at}),st=new wT(b),ct=new rD(b,()=>{eT(b),x=b.wearing,E!==b.duck&&O(b.duck),k(),tt?(I.perks=lv(x,b.duck),document.body.classList.toggle(`home`,ct.isOpen),vt()):(P&&!ct.isOpen&&document.body.classList.remove(`home`),ut.hidden=P||ct.isOpen,ot.home(!ut.hidden),F())}),lt=()=>{document.body.classList.add(`home`),ot.home(!0),ct.draw()},ut=document.querySelector(`#start`);ut.textContent=U.start,ut.hidden=!1;let P=!1,dt=null,ft=()=>{if(!dt||!xt)return;let{won:e,hunted:t,vehicle:n,size:r,t:a}=dt,o=W.duck.scale[r-1];_e(),xe.hide(),Se.hide();for(let e of m)e.visible=!1;if(j.dress(uv[I.plan.id].scenery),j.scroll(0),ee(t),v2(D,r),y2(D,.2),D.root.position.set(0,0,0),D.root.rotation.y=Math.PI+(e?0:.12),D.head.rotation.y=0,pe.root.visible=e,pe.root.position.z=b2(r)+S2.ahead,t){let e=m2(E);se.begin();for(let t=0;t<16;t++){let n=t*2.4,r=(.7+t%4*.28)*o,i=Math.max(.03,(.4+t%5*.4)*o-.35*a),s=i>.03?a:9;se.put(r*Math.cos(n),i,r*.8*Math.sin(n),1.3*o,we.matches?0:.5*Math.sin(s*2+t),n,we.matches?0:.6*Math.cos(s*2+t),e[t%e.length])}se.end()}else if(!e){let e=M[n][0],t=-b2(r)-ny[n].front-2.5-2.2*a;e.visible=t>-75,e.position.set(.5,0,t),e.rotation.y=Math.PI,e.getObjectByName(`flash`).visible=!1}let{top:s,bottom:c}=xt.gap;(function(e,t,n,r,i,a){e.clearViewOffset(),e.aspect=t/n,e.zoom=1,e.fov=mn.radToDeg(2*Math.atan(.3/Math.min(e.aspect,.75)));let o=new z,s=(r,i,a)=>(o.set(r,i,a).project(e),{x:(o.x+1)/2*t,y:(1-o.y)/2*n}),c=0;for(let n=1.5;n<40&&(e.position.set(0,.7+n*.21,a.ahead+n),e.lookAt(0,.8,-2),e.updateProjectionMatrix(),e.updateMatrixWorld(),!((c=s(0,0,a.ahead+.35).y)-s(0,a.tall,0).y<=Math.max(60,i-r-24)&&s(a.half,0,a.ahead).x<=t-10));n+=.1);e.setViewOffset(t,n,0,c+12-i,t,n)})(i,innerWidth,innerHeight,s,c,e?{tall:D.top*o,ahead:b2(r)+S2.ahead,half:S2.half+.3}:{tall:D.top*o,ahead:0,half:1.05*o}),g()},pt=e=>{let t=M[uv[b.road].vehicles[0][0]][0];t.visible=!0,t.position.set(0,0,e),t.rotation.y=0,t.getObjectByName(`flash`).visible=!1},F=()=>{if(P&&!ct.isOpen)ft();else{if(_e(),j.dress(uv[b.road].scenery),j.scroll(0),ae(0,-9.2),y2(D,.2),ct.isOpen){let e=ct.top>260?2:1;pt(-5.4),v2(D,e),D.root.position.set(0,0,0),D.root.rotation.y=0,D.head.rotation.y=-mn.degToRad(W.duck.titleHeadTurn),Cv(i,innerWidth,innerHeight,ct.top,e)}else{let{x:e,z:t,turn:n,scale:r}=C2.duck;pt(C2.waiting),me.reset(),me.pose();for(let e of m)e.visible=!1;D.root.scale.setScalar(r),D.root.position.set(e,0,t),D.root.rotation.y=n,D.head.rotation.y=0,ot.sign(wv(i,innerWidth,innerHeight,ut.getBoundingClientRect().top))}g()}},ht=(e,t,n)=>{let r=new z(e,t,n).project(i);return{x:(r.x+1)/2*innerWidth,y:(1-r.y)/2*innerHeight}},gt=()=>{_e(),j.scroll(0),ae(0,-40),v2(D,1),y2(D,.2),D.root.position.set(0,0,0),D.root.rotation.y=0,D.head.rotation.y=0;let e=M.hatchback[0];e.visible=!0,e.position.set(0,0,-13),e.rotation.y=0,e.getObjectByName(`flash`).visible=!1;let t=M.fourByFour[0];t.visible=!0,t.position.set(A,0,-17),t.rotation.y=0,t.getObjectByName(`flash`).visible=!0,le[0].visible=ue[0].visible=!0,le[0].position.set(-A,0,-5),ue[0].position.set(A,0,-5);let n=le[0].getObjectByName(`spin`);n&&(n.rotation.y=0,n.position.y=.6),Tv(i,u,1),i.updateMatrixWorld(),fe.place(i,innerHeight,1,!0,0,0,!0);let r=(e,t)=>{let n=ht(e,0,t);return{x:n.x,y:n.y+6}};nt.place({bread:r(-A,-5),slow:r(A,-5),duck:ht(0,0,.4),stand:r(0,-11.3),big:{x:ht(A,0,-17).x,y:ht(A,2.6,-17).y-38},word:{...r(i.position.x,fe.ends.near),top:ht(i.position.x,0,fe.ends.far).y}}),g()},_t=()=>{_e();for(let e of m)e.visible=!1;let e=uv[et?I.plan.id:b.road].scenery!==`lane`,t=e?-3.75:-4.35;j.scroll(e?2.6:0),v2(D,1),y2(D,.2),D.root.position.set(t+.05,.09,2.1),D.root.rotation.y=.85,D.head.rotation.y=.35,me.poseBeside(t-.62,.09,2.5),function(e,t,n,r){e.clearViewOffset(),e.aspect=t/n,e.zoom=1,e.fov=mn.radToDeg(2*Math.atan(.25/Math.min(e.aspect,.75))),e.position.set(r-.2,2,6.2),e.lookAt(r,1.9,0),e.updateProjectionMatrix()}(i,innerWidth,innerHeight,t),g()},vt=()=>{let e=nt.isOpen||rt.isOpen;document.body.classList.toggle(`board`,e),document.body.classList.toggle(`halted`,tt),xr.show(tt&&!e&&!ct.isOpen),nt.isOpen?gt():rt.isOpen?_t():tt&&ct.isOpen?F():tt?(D.head.rotation.y=0,_e(),j.dress(I.plan.scenery),pr(0)):et||(ot.home(!ut.hidden),F())};d(),lt(),F(),addEventListener(`resize`,()=>{d(),vt()});let yt,bt,xt,I=new hw(1),St=new iE(b.learnt,()=>eT(b)),Ct=new aE,L=new f5,wt=!1,Tt=-9,Et=2,en=null,tn=()=>({hunters:wn?[]:I.hunting?.all??[],items:I.items,lock:I.hunting?.lock??1,walked:I.walked,clock:I.clock,x:I.x,lane:I.lane,scale:an,size:I.size}),nn=new Map,rn,an=W.duck.scale[0],on=0,sn=1,cn=0,ln=0,un=0,dn=0,fn=[],pn=new Ev,R=-9,hn={x:.5,y:.5},gn=[],_n,vn=`hatchback`,yn=null,bn=`hatchback`,xn=e=>{let t=Cw(b,e);t.length&&(gn.push(...t),_n=t[0],xt?.fresh(!0),bt?.play(`lid`,.9),xt?.toast(`${U.issued(U.items[t[0]])} ${U.seeWardrobe}`))},Sn=[],Cn={only:null,pick:`both`},wn=!1,Tn=()=>{bt?.cut(),I=new hw(1+Math.floor(Math.random()*2147483e3),uv[b.road],lv(x,b.duck),!0,b.settings.traffic),gn=[],_n=void 0,dt=null,yn=null,bn=I.plan.vehicles[0][0],Object.assign(I,Cn,{calm:we.matches,beginner:!b.learnt.stop,hunted:!1}),L.reset(),bt?.slow(!1),ge.reset(),wt=!1,Tt=-9,en=null,he.hide(),pn.reset(),R=-9,nn=new Map,fn=[],Sn=[],an=W.duck.scale[0],on=0,sn=1,un=0,dn=0,_e(),j.dress(I.plan.scenery),xt?.road(I.plan.vehicles),xt?.hideEnd(),xt?.fresh(!1),ot.arrive(b.road,I.plan.tutorial&&I.beginner?U.lessons.stay:void 0)},En=e=>{let t=ne[e.type],n=t.find(e=>![...nn.values()].some(t=>t.body===e));n||(n=p4(t[0]),t.push(n),ie(n));let r=e.swarm?0:.87*an,i=e.swarm?{carZ:-ny[e.type].front,duckClear:.6,wheelEnd:{x:1.1,z:1.6},laneX:e.lane*A,far:!0}:be(e.type,r,I.strength,e.lane),a=new pT(n,e.type,e.version,{...i,busy:e.busy,side:e.side});nn.set(e,{smash:a,body:n,holder:re.get(n),nextCue:0,front:r})},er=(e,t,n,r)=>{for(let i=0;i<r;i++){let r=i*2.4;fn.push({x:e,y:t,z:n,vx:Math.cos(r)*(1+i%3),vy:2.5+i%4,vz:Math.sin(r)*(1+i%3),age:0})}},tr=e=>{let t=I.x/5,n=yt?.currentTime??0,r=e===`hunter`;L.start(we.matches)&&bt?.slow(!0),en=null,wt=r,Tt=I.clock,Et=r?1:2,un=r?we.matches?0:.2:Math.max(1.2,cD[e]),nr([50,40,90]),bt?.play(`squawk`,.9,t),r||bt?.play(`contact`,.5,t),I.over||bt?.play(I.spares?`lost`:`lostLast`,.8,0,n+(we.matches?.05:l5.stop+.18)),r?fn.push(...aD(I.x,an,m2(E),we.matches)):er(I.x,.8,0,14)},nr=e=>{b.settings.vibration&&navigator.vibrate?.(e)},rr=e=>{let t=I.x/5;switch(e.type){case`smash`:rn&&rn.type===e.wreck.type&&rn.lane===e.wreck.lane&&(bt?.droop(),rn=void 0),bn=e.wreck.type,e.wreck.swarm||(St.stopped(I),yn=e.wreck.type,nr(20)),En(e.wreck),xn(e.wreck.type);break;case`horn`:bt?.horn(e.vehicle.type,e.vehicle.lane*.5);break;case`hit`:vn=e.by===`hunter`?null:e.by.type,en===null&&tr(e.by===`hunter`?e.by:e.by.type);break;case`trapped`:en=I.clock+wx,ge.trapped(tn()),bt?.play(`flop`,.8,t),bt?.play(`scurry`,.45,t,(yt?.currentTime??0)+.17);break;case`hunter`:{let{type:t,hunter:n}=e.deed,r=n.side*.6;if(t===`pops`){let e=I.plan.scenery===`lane`;bt?.play(e?`zip`:`lid`,e?1.6:.5,r)}else t===`locks`?bt?.play(`clicks`,.6,r):t===`fires`?(bt?.play(`bang`,.85,r),ge.bang(n,tn(),e.deed.lane)!==null&&bt?.play(`ting`,.4,-.6,(yt?.currentTime??0)+.06),n.result===`miss`&&St.dodged(I)):t===`floored`&&(nr(20),bt?.play(`bonk`,.9,r),bt?.play(`pop`,.6,r,(yt?.currentTime??0)+.15),I.clock-R>=1.8&&xt?.toast(U.floored[I.plan.scenery]));break}case`eat`:if(e.from===`wreck`){let e=[...nn.keys()].at(-1);Sn.push({x:(e?.lane??0)*A,z:-(e?.at??2)-1,age:0})}I.clock-ln>.05&&(ln=I.clock,bt?.play(`peck`,.5,t)),e.from===`road`&&xn(`seed`);break;case`street`:{let{person:t}=e;I.clock-R<1.8||t.kind===`passer`||t.kind===`cleaner`&&t.version!==`A`||xt?.toast(U.notices[t.kind]);break}case`grow`:R=I.clock,bt?.play(`bigQuack`,1,t),on+=2.2,xt?.toast(U.grown(U.vehicles[I.plan.vehicles[e.size-1][0]]));break;case`steer`:bt?.play(`swish`,.35,t);break;case`swarm`:for(let e=0;e<4;e++)bt?.play(`squawk`,.4,(e-1.5)/3,(yt?.currentTime??0)+e*.07);xn(`swarm`);break;case`ready`:bt?.play(`squawk`,.3,0),xt?.toast(U.swarmReady);break;case`pickup`:bt?.play(e.kind===`bread`?`plastic`:`lid`,.9,t),xn(e.kind),xn(`pickup`);break;case`end`:{let t=xw(b,I.plan.id,I.setting,I.score,b.duck===`mallard`?x:[b.duck,...x]),n=fv(I.plan.id);e.won&&n&&Ew(b,n);let r=!e.won&&!vn,i=e.won?yn??bn:vn??yn,a=i&&Tw(b,i);eT(b);let o=e.won?ot.onward(I.plan.id):null;e.won&&bt?.play(`finish`,.9);let s=I;setTimeout(()=>{I===s&&et&&(bt?.drive(null),bt?.siren(null),bt?.setAir(1),xt?.end({won:e.won,hunted:r?U.dressedAs[I.plan.scenery]:null,driver:a?.name??``,vehicle:i??bn,met:a?.fresh?b.drivers.length:null,score:s.score,best:t,stopped:s.smashes,next:o&&U.roads[o].name,issued:gn.map(e=>U.items[e])}),dt={won:e.won,hunted:r,vehicle:i??bn,size:s.size,t:0})},e.won?500:1300+(en===null?0:wx*1e3)+(we.matches?0:d5*1e3))}}},ir=()=>we.matches?`both`:Math.floor(I.clock*2.4)%2,ar=()=>{let e=!1,t=0;for(let[n,r]of nn){if(!I.wrecks.includes(n)){r.body.root.visible=!1,nn.delete(n);continue}let{cues:i,line:a}=r.smash,o=n.swarm?.55/(1+n.at/25):1;for(;r.nextCue<i.length&&i[r.nextCue].at<=n.time;){let e=i[r.nextCue++];bt?.play(e.sound,e.gain*o,e.pan)}r.smash.pose(n.time),u4(r.body.root,r.smash.flashing?ir():null),r.holder.position.set(n.lane*A,0,n.swarm?-n.at:-Math.max(0,.87*an-r.front)),n.swarm||(b.settings.zoom&&(t=Math.max(t,cw(n.time,a))),n.time<a.lastLands&&(e=!0))}return dn=t,e},or=()=>{let e=Object.fromEntries(ty.map(e=>[e,0])),t=I.clock*2.4%1<.5;for(let r of I.vehicles){if(r.d>72)continue;let i=M[r.type],a=e[r.type]++;if(a===i.length){let e=i[0].clone();i.push(e),n.add(e)}let o=i[a];o.visible=!0,o.rotation.y=0,o.position.set(r.lane*A,0,-r.d-ny[r.type].front),u4(o,ir()),o.getObjectByName(`flash`).visible=t&&ny[r.type].size>I.strength&&r.d>0}for(let t of ty)M[t].forEach((n,r)=>{r>=e[t]&&(n.visible=!1)})},sr=e=>{oe.begin(),se.begin();let t={bread:0,slow:0};for(let e of[...le,...ue])e.visible=!1;for(let e of I.items){let n=e.lane*A;if(e.kind===`seed`){oe.put(n+(e.id*7%5-2)*.05,.08,-e.d,1.15,0,e.id*1.7);continue}if(e.kind===`trap`)continue;let r=(e.kind===`bread`?le:ue)[t[e.kind]++];if(!r)continue;r.visible=!0,r.position.set(n,0,-e.d);let i=r.getObjectByName(`spin`);i&&(i.rotation.y=I.clock*2,i.position.y=.6+Math.sin(I.clock*4)*.06)}Sn=Sn.filter(t=>(t.age+=e/.28)<1);let n=-.8*an;for(let e of Sn)oe.put(mn.lerp(e.x,I.x,e.age),.2+.5*an*e.age+Math.sin(e.age*Math.PI)*1.1,mn.lerp(e.z,n,e.age),1.5,e.age*6,0,e.age*4);fn=oD(fn,e);for(let e of fn)sD(se,e);oe.end(),se.end()},cr=e=>{let t=W.duck.scale[I.strength-1]*(1+W.grow.swell*(I.size<5?I.progress:0));on+=((t-an)*170-on*15)*e,an+=on*e,wt&&I.safe===0&&I.over!==`lost`&&(wt=!1),ee(wt),D.body.visible=!ge.covers(I.clock),D.root.scale.setScalar(an);let n=I.lane*A,r=Math.min(1,I.clock-Tt),i=un&&r<1?Math.sin(Math.PI*Math.sqrt(r)):0;r>=1&&(un=0),D.root.position.set(I.x,i*(un+.5),0),D.root.rotation.y=(i?r*Math.PI*2*Et:0)-mn.clamp((n-I.x)*.35,-.5,.5);let a=.2+I.walked*1.2,o=Math.floor(a*2);if(y2(D,a),o!==cn&&(cn=o,!I.frozen&&!i&&bt?.play(`step`,.12)),ce.begin(),I.swarm!==null)for(let e=0,t=I.ducklings;e<t;e++){let n=Math.min(1,(I.swarm+3)/5),r=I.clock*7+e*.37;ce.put(mn.lerp(I.x,(e/(t-1)-.5)*5.3,n),Math.abs(Math.sin(r*Math.PI))*.22,-I.swarm+e*3%4*.35,1.25,0,0,Math.sin(r*Math.PI)*.16)}ce.end()},lr=1,ur=new ep(56,1,.1,200),fr=e=>{lr=Math.min(1,lr+e/.8);let t=1-lr*lr*(3-2*lr),{x:n,z:r,turn:a,scale:o}=C2.duck,s=D.root.position;s.set(mn.lerp(s.x,n,t),0,mn.lerp(s.z,r,t)),D.root.rotation.y+=a*t,D.root.scale.setScalar(mn.lerp(an,o,t)),me.pose(lr);let c=I.vehicles[0],l=c&&M[c.type][0];l&&(l.position.z=mn.lerp(l.position.z,C2.waiting,t)),function(e,t,n,r,i){e.position.lerp(t.position,n),e.quaternion.slerp(t.quaternion,n),e.fov=mn.lerp(e.fov,t.fov,n),e.setViewOffset(r,i,0,(t.view?.offsetY??0)*n,r,i)}(i,ur,t,innerWidth,innerHeight),i.updateMatrixWorld()},pr=(e,t=e)=>{for(let e of I.events.splice(0))rr(e);en!==null&&I.clock>=en&&tr(`hunter`),L.slowed||bt?.slow(!1);let n=ar();or(),sr(e),cr(e);let r=I.vehicles.filter(e=>e.d>0).sort((e,t)=>e.d-t.d)[0];bt?.drive(n||!r?null:r.d,r?1.25-.12*ny[r.type].size:1),bt?.setAir(+!n),rn=n||I.over?void 0:I.vehicles.filter(e=>!e.done&&e.d>0&&e.d<=72&&_0[e.type]).sort((e,t)=>e.d-t.d)[0],bt?.siren(rn?.type??null,rn?.d,(rn?.lane??0)*.6),sn+=(I.strength-sn)*Math.min(1,e*4),Tv(i,u,sn,dn,pn.follow(I.x,I.street?.people??[],e)),lr<1&&fr(e);let a=(e,t,n,r)=>bt?.play(e,t,n,void 0,r),o=I.screen;if(o?.kind===`passengers`?de.pose(o.time,i,o.from.lane,o.from.at,Ee(I.x,an),a):de.hide(),o?.kind===`pizza`){let{side:e,time:t}=o,n=o.from;t<W.pizza.leaves&&(hn=Te(n.lane*A+.42,.6,-n.at-1.5)),xe.pose(t,e,hn,Ee(I.x,an),a)}else xe.hide();o?.kind===`letters`?Se.pose(o.time,o.side,Ee(I.x,an),a):Se.hide(),he.draw(I.street?.people??[],I.walked,I.clock,we.matches,I.swarm===null,a,I.stage),fe.place(i,innerHeight,I.meter,I.ready,t,I.clock,we.matches),I.hunted=!wn&&(I.hunted||St.ready(I));let s=St.now(I),c=L.telling&&!I.over;Ct.show(c?null:s,ht(I.x,0,.4)),xt?.hush(c),j.scroll(I.walked);let l=tn();ae(I.walked,-13,[...I.street?.people??[],...l.hunters]),ge.draw(l,e,we.matches,I.swarm===null,a),xt?.update({score:I.score,size:I.size,progress:I.progress,crossed:Math.min(1,I.clock/I.plan.length),spare:I.spares+(en===null?0:1),last:!c||we.matches,power:I.bread>0?{label:U.bread,left:I.bread/I.breadFor}:I.slow>0?{label:U.slow,left:I.slow/I.slowFor}:null}),c?Ce.pose(L.time,I.spares,we.matches,xt?.plate):Ce.hide(),g()},mr=0,hr=e=>{if(!et||tt)return;let t=Math.min(e-mr,50)/1e3;if(mr=e,dt)dt.t+=t,ft();else{let e=L.advance(t);I.advance(e),pr(e,t)}requestAnimationFrame(hr)},gr=e=>{et&&!tt&&I.steer(e)},_r=()=>{et&&!tt&&I.release()},vr=()=>requestAnimationFrame(e=>{mr=e,hr(e)}),yr=()=>{!et||tt||I.over||(tt=!0,yt?.suspend(),vt())},br=()=>{tt&&(tt=!1,yt?.resume(),vt(),vr())},xr=new uE({go:br,again:()=>{br(),ei()},settings:at,leave:()=>{tt=!1,yt?.resume(),Tr()}}),Sr=()=>{!et||tt||I.over||(yr(),xt?.fresh(!1),ct.openAt(_n))},Cr=e=>{e&&(b.road=e,eT(b))},wr=()=>{et=!1,bt?.cut(),bt?.drive(null),bt?.siren(null),bt?.slow(!1),bt?.setAir(0),lt()},Tr=()=>{wr(),P=!1,dt=null,ut.hidden=!1,vt()},Er=()=>{wr(),P=!0,ct.openAt(_n)},ei=(e=null)=>{Cr(e);let t=et,n=!t&&!P&&!we.matches;n&&wv(ur,innerWidth,innerHeight,ut.getBoundingClientRect().top),et=!0,P=!1,document.body.classList.remove(`home`),ot.home(!1),ut.hidden=!0,D.head.rotation.y=0,yt||ti(),Tn(),lr=+!n,t||vr()},ti=()=>{(function(){let e=navigator.audioSession;e&&(e.type=`playback`)})(),yt=new AudioContext({latencyHint:`interactive`}),yt.resume(),bt=new y0(yt),bt.setMuted(!b.settings.sound),xt=new CT({drivers:()=>st.show(),again:()=>ei(),onward:()=>ei(ot.onward(b.road)),home:Tr,wardrobe:Er,pause:yr,dress:Sr}),a.has(`panel`)&&xE({replay:Tn,size:e=>I.setSize(e),version:e=>{Cn.pick=e,I.pick=e},only:e=>{Cn.only=e},fillSwarm:()=>{I.meter=1},openRoads:()=>{for(let e of dv)Ew(b,e);eT(b),xt?.toast(U.allOpen)},costumes:()=>{b.pieces=[...rv],b.ducks=[...ov],eT(b),xt?.toast(`${U.issued(U.everything)} ${U.seeWardrobe}`)},street:(e,t)=>I.street?.put(e,I.walked,t),hunter:(e,t)=>{wn=!1,I.hunted=!0,I.hunting?.put(e,t,I.walked)},away:e=>{wn=e},lose:e=>{e===`spares`?I.lastDuck():I.lose(e)},drivers:()=>{for(;b.drivers.length<S0.length;)Tw(b,ty[Math.floor(Math.random()*ty.length)]);eT(b),st.show()},forget:it,beginner:()=>{Object.assign(b.learnt,{stop:!1,dodge:!1,shot:!1,told:!1}),b.road=dv[0],eT(b),Tn()},finish:()=>{I.clock=I.plan.length}})},ni=null,ri=!1;e.addEventListener(`pointerdown`,t=>{ni=t.clientX,ri=!1,e.setPointerCapture(t.pointerId)}),e.addEventListener(`pointermove`,e=>{if(ni===null)return;let t=e.clientX-ni;Math.abs(t)<(ri?70:26)||(gr(t>0?1:-1),ni=e.clientX,ri=!0)}),e.addEventListener(`pointercancel`,()=>{ni=null}),e.addEventListener(`pointerup`,e=>{let t=ni===null?0:e.clientX-ni;if(ni=null,yt?.resume(),P||dt)return;if(!et){ei();return}if(ri)return;let n=function(e,t,n,r,i,a){return Math.abs(n)>=14?n>0?1:-1:a&&t>i.top-16&&t<i.bottom+16&&e>i.left-16&&e<i.right+16?`ducklings`:e<r/2?-1:1}(e.clientX,e.clientY,t,innerWidth,function(e,t,n){let{near:r,far:i,half:a}=sC(e,n),o=(r,i)=>{let a=new z(r,0,i).project(e);return{x:(a.x+1)/2*t,y:(1-a.y)/2*n}};return{left:o(-a,r).x,right:o(a,r).x,top:o(0,i).y,bottom:o(0,r).y}}(i,innerWidth,innerHeight),I.ready);n===`ducklings`?_r():gr(n)}),addEventListener(`keydown`,e=>{e.repeat||nt.isOpen||rt.isOpen||(e.key===`Escape`?ct.isOpen?ct.show(!1):tt?br():yr():tt||(e.key===`ArrowLeft`?gr(-1):e.key===`ArrowRight`?gr(1):e.key===` `&&(e.preventDefault(),et?_r():P||ot.choosing||ct.isOpen||ei())))}),document.addEventListener(`visibilitychange`,()=>{document.hidden&&(eT(b),yr()),document.hidden||tt?yt?.suspend():yt?.resume()})})();
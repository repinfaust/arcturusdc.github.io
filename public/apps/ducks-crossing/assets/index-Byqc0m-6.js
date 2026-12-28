(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var lr=1e3,is=1001,Tc=1002,Ec=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,k=1030,A=1031,ee=1033,te=33776,j=33777,M=33778,ne=33779,re=35840,ie=35841,N=35842,ae=35843,oe=36196,se=37492,ce=37496,le=37488,ue=37489,de=37490,fe=37491,pe=37808,me=37809,he=37810,ge=37811,_e=37812,ve=37813,ye=37814,be=37815,xe=37816,Se=37817,Ce=37818,we=37819,Te=37820,Ee=37821,et=36492,tt=36494,nt=36495,rt=36283,it=36284,at=36285,ot=36286,st=2300,ct=2301,lt=2302,ut=2303,P=2400,dt=2401,F=2402,ft=3200,pt=`srgb`,I=`srgb-linear`,mt=`linear`,L=`srgb`,ht=7680,gt=35044,_t=35048,vt=2e3;function yt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var bt={};function xt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function St(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function Ct(...e){e=St(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function R(...e){e=St(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function wt(...e){let t=e.join(` `);t in bt||(bt[t]=!0,Ct(...e))}var Tt={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},Et=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},en=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),tn=1234567,nn=Math.PI/180,rn=180/Math.PI;function an(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(en[e&255]+en[e>>8&255]+en[e>>16&255]+en[e>>24&255]+`-`+en[t&255]+en[t>>8&255]+`-`+en[t>>16&15|64]+en[t>>24&255]+`-`+en[n&63|128]+en[n>>8&255]+`-`+en[n>>16&255]+en[n>>24&255]+en[r&255]+en[r>>8&255]+en[r>>16&255]+en[r>>24&255]).toLowerCase()}function on(e,t,n){return Math.max(t,Math.min(n,e))}function sn(e,t){return(e%t+t)%t}function cn(e,t,n){return(1-n)*e+n*t}function ln(e){return 2**Math.floor(Math.log2(e))}function un(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function dn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=un(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function fn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=un(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var pn={DEG2RAD:nn,RAD2DEG:rn,generateUUID:an,clamp:on,euclideanModulo:sn,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:cn,damp:function(e,t,n,r){return cn(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(sn(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(tn=e);let t=tn+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*nn},radToDeg:function(e){return e*rn},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:ln,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:Ct(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:fn,denormalize:dn},z=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=on(this.x,e.x,t.x),this.y=on(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=on(this.x,e,t),this.y=on(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(on(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(on(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},mn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:Ct(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(on(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=on(this.x,e.x,t.x),this.y=on(this.y,e.y,t.y),this.z=on(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=on(this.x,e,t),this.y=on(this.y,e,t),this.z=on(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(on(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return hn.copy(this).projectOnVector(e),this.sub(hn)}reflect(e){return this.sub(hn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(on(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},hn=new B,gn=new mn,_n=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return wt(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(vn.makeScale(e,t)),this}rotate(e){return wt(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(vn.makeRotation(-e)),this}translate(e,t){return wt(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(vn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},vn=new _n,yn=new _n().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bn=new _n().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),xn=function(){let e={enabled:!0,workingColorSpace:I,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Sn(e.r),e.g=Sn(e.g),e.b=Sn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Cn(e.r),e.g=Cn(e.g),e.b=Cn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?mt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[I]:{primaries:t,whitePoint:r,transfer:mt,toXYZ:yn,fromXYZ:bn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:pt},outputColorSpaceConfig:{drawingBufferColorSpace:pt}},[pt]:{primaries:t,whitePoint:r,transfer:L,toXYZ:yn,fromXYZ:bn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:pt}}}),e}();function Sn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Cn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var wn,Tn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{wn===void 0&&(wn=yt(`canvas`)),wn.width=e.width,wn.height=e.height;let t=wn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=wn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=yt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Sn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Sn(t[e]/255)*255):t[e]=Sn(t[e]);return{data:t,width:e.width,height:e.height}}return Ct(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},En=0,er=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:En++}),this.uuid=an(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(tr(r[t].image)):e.push(tr(r[t]))}else e=tr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function tr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Tn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Ct(`Texture: Unable to serialize Texture.`),{})}var nr=0,rr=new B,ir=class e extends Et{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=is,i=is,a=o,s=c,u=w,d=l,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nr++}),this.uuid=an(),this.name=``,this.source=new er(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=s,this.anisotropy=f,this.format=u,this.internalFormat=null,this.type=d,this.offset=new z(0,0),this.repeat=new z(1,1),this.center=new z(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _n,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(rr).x}get height(){return this.source.getSize(rr).y}get depth(){return this.source.getSize(rr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ct(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?Ct(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case lr:e.x-=Math.floor(e.x);break;case is:e.x=e.x<0?0:1;break;case Tc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case lr:e.y-=Math.floor(e.y);break;case is:e.y=e.y<0?0:1;break;case Tc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ir.DEFAULT_IMAGE=null,ir.DEFAULT_MAPPING=300,ir.DEFAULT_ANISOTROPY=1;var ar=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=on(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=on(this.x,e.x,t.x),this.y=on(this.y,e.y,t.y),this.z=on(this.z,e.z,t.z),this.w=on(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=on(this.x,e,t),this.y=on(this.y,e,t),this.z=on(this.z,e,t),this.w=on(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(on(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},or=class extends Et{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ar(0,0,e,t),this.scissorTest=!1,this.viewport=new ar(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new ir({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new er(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},sr=class extends or{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},cr=class extends ir{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Ec,this.minFilter=Ec,this.wrapR=is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends ir{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Ec,this.minFilter=Ec,this.wrapR=is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ur=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/dr.setFromMatrixColumn(e,0).length(),i=1/dr.setFromMatrixColumn(e,1).length(),a=1/dr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(pr,e,mr)}lookAt(e,t,n){let r=this.elements;return _r.subVectors(e,t),_r.lengthSq()===0&&(_r.z=1),_r.normalize(),hr.crossVectors(n,_r),hr.lengthSq()===0&&(Math.abs(n.z)===1?_r.x+=1e-4:_r.z+=1e-4,_r.normalize(),hr.crossVectors(n,_r)),hr.normalize(),gr.crossVectors(_r,hr),r[0]=hr.x,r[4]=gr.x,r[8]=_r.x,r[1]=hr.y,r[5]=gr.y,r[9]=_r.y,r[2]=hr.z,r[6]=gr.z,r[10]=_r.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],ee=r[10],te=r[14],j=r[3],M=r[7],ne=r[11],re=r[15];return i[0]=a*x+o*T+s*k+c*j,i[4]=a*S+o*E+s*A+c*M,i[8]=a*C+o*D+s*ee+c*ne,i[12]=a*w+o*O+s*te+c*re,i[1]=l*x+u*T+d*k+f*j,i[5]=l*S+u*E+d*A+f*M,i[9]=l*C+u*D+d*ee+f*ne,i[13]=l*w+u*O+d*te+f*re,i[2]=p*x+m*T+h*k+g*j,i[6]=p*S+m*E+h*A+g*M,i[10]=p*C+m*D+h*ee+g*ne,i[14]=p*w+m*O+h*te+g*re,i[3]=_*x+v*T+y*k+b*j,i[7]=_*S+v*E+y*A+b*M,i[11]=_*C+v*D+y*ee+b*ne,i[15]=_*w+v*O+y*te+b*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=dr.set(r[0],r[1],r[2]).length(),o=dr.set(r[4],r[5],r[6]).length(),s=dr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),fr.copy(this);let c=1/a,l=1/o,u=1/s;return fr.elements[0]*=c,fr.elements[1]*=c,fr.elements[2]*=c,fr.elements[4]*=l,fr.elements[5]*=l,fr.elements[6]*=l,fr.elements[8]*=u,fr.elements[9]*=u,fr.elements[10]*=u,t.setFromRotationMatrix(fr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=vt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=vt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},dr=new B,fr=new ur,pr=new B(0,0,0),mr=new B(1,1,1),hr=new B,gr=new B,_r=new B,vr=new ur,yr=new mn,br=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(on(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-on(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(on(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-on(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(on(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-on(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:Ct(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return vr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(vr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return yr.setFromEuler(this),this.setFromQuaternion(yr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};br.DEFAULT_ORDER=`XYZ`;var xr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Sr=0,Cr=new B,wr=new mn,Tr=new ur,Er=new B,ei=new B,ti=new B,ni=new mn,ri=new B(1,0,0),ii=new B(0,1,0),ai=new B(0,0,1),oi={type:`added`},si={type:`removed`},ci={type:`childadded`,child:null},li={type:`childremoved`,child:null},ui=!0,di=!0,fi=class e extends Et{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sr++}),this.uuid=an(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new B,n=new br,r=new mn,i=new B(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ur},normalMatrix:{value:new _n}}),this.matrix=new ur,this.matrixWorld=new ur,this.matrixAutoUpdate=ui,this.matrixWorldAutoUpdate=di,this.matrixWorldNeedsUpdate=!1,this.layers=new xr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return wr.setFromAxisAngle(e,t),this.quaternion.multiply(wr),this}rotateOnWorldAxis(e,t){return wr.setFromAxisAngle(e,t),this.quaternion.premultiply(wr),this}rotateX(e){return this.rotateOnAxis(ri,e)}rotateY(e){return this.rotateOnAxis(ii,e)}rotateZ(e){return this.rotateOnAxis(ai,e)}translateOnAxis(e,t){return Cr.copy(e).applyQuaternion(this.quaternion),this.position.add(Cr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ri,e)}translateY(e){return this.translateOnAxis(ii,e)}translateZ(e){return this.translateOnAxis(ai,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Tr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Er.copy(e):Er.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ei.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Tr.lookAt(ei,Er,this.up):Tr.lookAt(Er,ei,this.up),this.quaternion.setFromRotationMatrix(Tr),r&&(Tr.extractRotation(r.matrixWorld),wr.setFromRotationMatrix(Tr),this.quaternion.premultiply(wr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?R(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(oi),ci.child=e,this.dispatchEvent(ci),ci.child=null):R(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(si),li.child=e,this.dispatchEvent(li),li.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Tr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Tr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Tr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(oi),ci.child=e,this.dispatchEvent(ci),ci.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ei,e,ti),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ei,ni,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return wt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ui}static set DEFAULT_MATRIX_AUTO_UPDATE(e){wt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ui=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return wt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),di}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){wt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),di=e}};fi.DEFAULT_UP=new B(0,1,0);var V=class extends fi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},pi={type:`move`},mi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new V,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new V,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new V,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(pi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new V;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},hi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},gi={h:0,s:0,l:0},_i={h:0,s:0,l:0};function vi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var yi=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=xn.workingColorSpace){return this.r=e,this.g=t,this.b=n,xn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=xn.workingColorSpace){if(e=sn(e,1),t=on(t,0,1),n=on(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=vi(i,r,e+1/3),this.g=vi(i,r,e),this.b=vi(i,r,e-1/3)}return xn.colorSpaceToWorking(this,r),this}setStyle(e,t=pt){function n(t){t!==void 0&&parseFloat(t)<1&&Ct(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:Ct(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);Ct(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pt){let n=hi[e.toLowerCase()];return n===void 0?Ct(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Sn(e.r),this.g=Sn(e.g),this.b=Sn(e.b),this}copyLinearToSRGB(e){return this.r=Cn(e.r),this.g=Cn(e.g),this.b=Cn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pt){return xn.workingToColorSpace(bi.copy(this),e),Math.round(on(bi.r*255,0,255))*65536+Math.round(on(bi.g*255,0,255))*256+Math.round(on(bi.b*255,0,255))}getHexString(e=pt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xn.workingColorSpace){xn.workingToColorSpace(bi.copy(this),t);let n=bi.r,r=bi.g,i=bi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=xn.workingColorSpace){return xn.workingToColorSpace(bi.copy(this),t),e.r=bi.r,e.g=bi.g,e.b=bi.b,e}getStyle(e=pt){xn.workingToColorSpace(bi.copy(this),e);let t=bi.r,n=bi.g,r=bi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(gi),this.setHSL(gi.h+e,gi.s+t,gi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(gi),e.getHSL(_i),gi.s===0&&(gi.h=_i.h),_i.s===0&&(_i.h=gi.h);let n=cn(gi.h,_i.h,t),r=cn(gi.s,_i.s,t),i=cn(gi.l,_i.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bi=new yi;yi.NAMES=hi;var xi=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new yi(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Si=class extends fi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new br,this.environmentIntensity=1,this.environmentRotation=new br,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ci=new B,wi=new B,Ti=new B,Ei=new B,ea=new B,ta=new B,na=new B,ra=new B,ia=new B,aa=new B,oa=new ar,sa=new ar,ca=new ar,la=class e{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Ci.subVectors(e,t),r.cross(Ci);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Ci.subVectors(r,t),wi.subVectors(n,t),Ti.subVectors(e,t);let a=Ci.dot(Ci),o=Ci.dot(wi),s=Ci.dot(Ti),c=wi.dot(wi),l=wi.dot(Ti),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ei)!==null&&Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Ei)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Ei.x),s.addScaledVector(a,Ei.y),s.addScaledVector(o,Ei.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return oa.setScalar(0),sa.setScalar(0),ca.setScalar(0),oa.fromBufferAttribute(e,t),sa.fromBufferAttribute(e,n),ca.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(oa,i.x),a.addScaledVector(sa,i.y),a.addScaledVector(ca,i.z),a}static isFrontFacing(e,t,n,r){return Ci.subVectors(n,t),wi.subVectors(e,t),Ci.cross(wi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ci.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),Ci.cross(wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ea.subVectors(r,n),ta.subVectors(i,n),ra.subVectors(e,n);let s=ea.dot(ra),c=ta.dot(ra);if(s<=0&&c<=0)return t.copy(n);ia.subVectors(e,r);let l=ea.dot(ia),u=ta.dot(ia);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(ea,a);aa.subVectors(e,i);let f=ea.dot(aa),p=ta.dot(aa);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ta,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return na.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(na,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ea,a).addScaledVector(ta,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ua=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(fa.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(fa.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=fa.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,fa):fa.fromBufferAttribute(r,t),fa.applyMatrix4(e.matrixWorld),this.expandByPoint(fa);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),pa.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),pa.copy(e.boundingBox)),pa.applyMatrix4(e.matrixWorld),this.union(pa)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,fa),fa.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ba),xa.subVectors(this.max,ba),ma.subVectors(e.a,ba),ha.subVectors(e.b,ba),ga.subVectors(e.c,ba),!Ta(wa,ma,ha,ga,xa)))return!1;_a.subVectors(ha,ma),va.subVectors(ga,ha),ya.subVectors(ma,ga);let t=[0,-_a.z,_a.y,0,-va.z,va.y,0,-ya.z,ya.y,_a.z,0,-_a.x,va.z,0,-va.x,ya.z,0,-ya.x,-_a.y,_a.x,0,-va.y,va.x,0,-ya.y,ya.x,0];return Ta(t,ma,ha,ga,xa)?(Sa.crossVectors(_a,va),t=[Sa.x,Sa.y,Sa.z],Ta(t,ma,ha,ga,xa)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fa).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fa).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(da[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),da[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),da[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),da[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),da[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),da[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),da[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),da[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(da)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},da=[new B,new B,new B,new B,new B,new B,new B,new B],fa=new B,pa=new ua,ma=new B,ha=new B,ga=new B,_a=new B,va=new B,ya=new B,ba=new B,xa=new B,Sa=new B,Ca=new B,wa=[1,0,0,0,1,0,0,0,1];function Ta(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Ca.fromArray(e,a);let o=i.x*Math.abs(Ca.x)+i.y*Math.abs(Ca.y)+i.z*Math.abs(Ca.z),s=t.dot(Ca),c=n.dot(Ca),l=r.dot(Ca);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Ea=new B,eo=new z,to=0,no=class extends Et{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:to++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=gt,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:un(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)eo.fromBufferAttribute(this,t),eo.applyMatrix3(e),this.setXY(t,eo.x,eo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ea.fromBufferAttribute(this,t),Ea.applyMatrix3(e),this.setXYZ(t,Ea.x,Ea.y,Ea.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ea.fromBufferAttribute(this,t),Ea.applyMatrix4(e),this.setXYZ(t,Ea.x,Ea.y,Ea.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ea.fromBufferAttribute(this,t),Ea.applyNormalMatrix(e),this.setXYZ(t,Ea.x,Ea.y,Ea.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ea.fromBufferAttribute(this,t),Ea.transformDirection(e),this.setXYZ(t,Ea.x,Ea.y,Ea.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?dn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?fn(e,this.array):Math.round(e*t)}},ro=class extends no{constructor(e,t,n){super(new Uint16Array(e),t,n)}},io=class extends no{constructor(e,t,n){super(new Uint32Array(e),t,n)}},ao=class extends no{constructor(e,t,n){super(new Float32Array(e),t,n)}},oo=new ua,so=new B,co=new B,lo=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?oo.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;so.subVectors(e,this.center);let t=so.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(so,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(co.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(so.copy(e.center).add(co)),this.expandByPoint(so.copy(e.center).sub(co)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},uo=0,fo=new ur,po=new fi,mo=new B,ho=new ua,go=new ua,_o=new B,vo=new B,yo=new B,bo=class e extends Et{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:uo++}),this.uuid=an(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?io:ro)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new _n().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return fo.makeRotationFromQuaternion(e),this.applyMatrix4(fo),this}rotateX(e){return fo.makeRotationX(e),this.applyMatrix4(fo),this}rotateY(e){return fo.makeRotationY(e),this.applyMatrix4(fo),this}rotateZ(e){return fo.makeRotationZ(e),this.applyMatrix4(fo),this}translate(e,t,n){return fo.makeTranslation(e,t,n),this.applyMatrix4(fo),this}scale(e,t,n){return fo.makeScale(e,t,n),this.applyMatrix4(fo),this}lookAt(e){return po.lookAt(e),po.updateMatrix(),this.applyMatrix4(po.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mo).negate(),this.translate(mo.x,mo.y,mo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new ao(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&Ct(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ua);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ho.setFromBufferAttribute(n),this.morphTargetsRelative?(vo.addVectors(this.boundingBox.min,ho.min),yo.addVectors(this.boundingBox.max,ho.max),this.boundingBox.expandByPoint(vo),this.boundingBox.expandByPoint(yo)):(this.boundingBox.expandByPoint(ho.min),this.boundingBox.expandByPoint(ho.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&R(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new lo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new B,1/0);else if(e){let n=this.boundingSphere.center;if(ho.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];go.setFromBufferAttribute(n),this.morphTargetsRelative?(vo.addVectors(ho.min,go.min),yo.addVectors(ho.max,go.max),ho.expandByPoint(vo),ho.expandByPoint(yo)):(ho.expandByPoint(go.min),ho.expandByPoint(go.max))}ho.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)_o.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(_o));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)_o.fromBufferAttribute(a,t),o&&(mo.fromBufferAttribute(e,t),_o.add(mo)),r=Math.max(r,n.distanceToSquared(_o))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&R(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){R(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new no(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new B,s[e]=new B;let l=new B,u=new B,d=new B,f=new z,p=new z,m=new z,h=new B,g=new B;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new B,b=new B,x=new B,S=new B;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new no(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new B,i=new B,a=new B,o=new B,s=new B,c=new B,l=new B,u=new B;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)_o.fromBufferAttribute(e,t),_o.normalize(),e.setXYZ(t,_o.x,_o.y,_o.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new no(a,r,i)}if(this.index===null)return Ct(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},xo=new B,So=new B,Co=new _n,wo=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=xo.subVectors(n,t).cross(So.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(xo),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Co.getNormalMatrix(e),r=this.coplanarPoint(xo).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},To=0,Eo=class extends Et{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:To++}),this.uuid=an(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new yi(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ht,this.stencilZFail=ht,this.stencilZPass=ht,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ct(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?Ct(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new yi().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new wo().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new z().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new z().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},es=new B,ts=new B,ns=new B,rs=new B,t=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,es)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=es.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(es.copy(this.origin).addScaledVector(this.direction,t),es.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ts.copy(e).add(t).multiplyScalar(.5),ns.copy(t).sub(e).normalize(),rs.copy(this.origin).sub(ts);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ns),o=rs.dot(this.direction),s=-rs.dot(ns),c=rs.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ts).addScaledVector(ns,d),f}intersectSphere(e,t){if(e.radius<0)return null;es.subVectors(e.center,this.origin);let n=es.dot(this.direction),r=es.dot(es)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,es)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,ee,te,j;if(y>=b&&y>=x?(w=s,D=u,A=p,j=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,ee=_,te=v):(S=l,C=c,T=f,E=d,O=h,k=m,ee=v,te=_)):b>=x?(w=c,D=d,A=m,j=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,ee=v,te=g):(S=s,C=l,T=u,E=f,O=p,k=h,ee=g,te=v)):(w=l,D=f,A=h,j=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,ee=g,te=_):(S=c,C=s,T=d,E=u,O=m,k=p,ee=_,te=g)),w===0)return null;let M=S/w,ne=C/w,re=1/w,ie=T-M*D,N=E-ne*D,ae=O-M*A,oe=k-ne*A,se=ee-M*j,ce=te-ne*j,le=se*oe-ce*ae,ue=ie*ce-N*se,de=ae*N-oe*ie;if(r){if(le<0||ue<0||de<0)return null}else if((le<0||ue<0||de<0)&&(le>0||ue>0||de>0))return null;let fe=le+ue+de;if(fe===0)return null;let pe=re*(le*D+ue*A+de*j);return(fe>0?pe<0:pe>0)?null:this.at(pe/fe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},as=class extends Eo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new yi(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new br,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},os=new ur,ss=new t,cs=new lo,ls=new B,us=new B,ds=new B,fs=new B,ps=new B,ms=new B,hs=new B,gs=new z,_s=new z,vs=new z,ys=new ar,bs=new ar,xs=new B,Ss=new B,Cs=class extends fi{constructor(e=new bo,t=new as){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){bs.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(ys.fromBufferAttribute(a[e],t),o?bs.addScaledVector(ys,r):bs.addScaledVector(ys.sub(n),r))}n.add(bs)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),cs.copy(n.boundingSphere),cs.applyMatrix4(i),ss.copy(e.ray).recast(e.near),cs.containsPoint(ss.origin)===!1&&(ss.intersectSphere(cs,ls)===null||ss.origin.distanceToSquared(ls)>(e.far-e.near)**2)||(os.copy(i).invert(),ss.copy(e.ray).applyMatrix4(os),(n.boundingBox===null||ss.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ss)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=ws(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=ws(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=ws(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=ws(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ws(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,us),e.getVertexAttribute(`position`,c,ds),e.getVertexAttribute(`position`,l,fs);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;Ss.copy(s),Ss.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Ss);return c<n.near||c>n.far?null:{distance:c,point:Ss.clone(),object:e}}(e,t,n,r,us,ds,fs,xs);if(u){let t=new B;la.getBarycoord(xs,us,ds,fs,t),i&&(e.getVertexAttribute(`uv`,s,gs),e.getVertexAttribute(`uv`,c,_s),e.getVertexAttribute(`uv`,l,vs),u.uv=new z().addScaledVector(gs,t.x).addScaledVector(_s,t.y).addScaledVector(vs,t.z)),a&&(e.getVertexAttribute(`uv1`,s,gs),e.getVertexAttribute(`uv1`,c,_s),e.getVertexAttribute(`uv1`,l,vs),u.uv1=new z().addScaledVector(gs,t.x).addScaledVector(_s,t.y).addScaledVector(vs,t.z)),o&&(e.getVertexAttribute(`normal`,s,ps),e.getVertexAttribute(`normal`,c,ms),e.getVertexAttribute(`normal`,l,hs),u.normal=new B().addScaledVector(ps,t.x).addScaledVector(ms,t.y).addScaledVector(hs,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new B,materialIndex:0};la.getNormal(us,ds,fs,n.normal),u.face=n,u.barycoord=t}return u}var Ts=class extends ir{constructor(e=null,t=1,n=1,r,i,a,o,s,c=Ec,l=Ec,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Es=class extends no{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ec=new ur,tc=new ur,nc=[],rc=new ua,ic=new ur,ac=new Cs,oc=new lo,sc=class extends Cs{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Es(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,ic)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ua),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ec),rc.copy(e.boundingBox).applyMatrix4(ec),this.boundingBox.union(rc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new lo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ec),oc.copy(e.boundingSphere).applyMatrix4(ec),this.boundingSphere.union(oc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(ac.geometry=this.geometry,ac.material=this.material,ac.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oc.copy(this.boundingSphere),oc.applyMatrix4(n),e.ray.intersectsSphere(oc)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,ec),tc.multiplyMatrices(n,ec),ac.matrixWorld=tc,ac.raycast(e,nc);for(let e=0,n=nc.length;e<n;e++){let n=nc[e];n.instanceId=i,n.object=this,t.push(n)}nc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Es(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ts(new Float32Array(r*this.count),r,this.count,D,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},cc=new lo,lc=new z(.5,.5),uc=new B,dc=class{constructor(e=new wo,t=new wo,n=new wo,r=new wo,i=new wo,a=new wo){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=vt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),cc.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),cc.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(cc)}intersectsSprite(e){return cc.center.set(0,0,0),cc.radius=.7071067811865476+lc.distanceTo(e.center),cc.applyMatrix4(e.matrixWorld),this.intersectsSphere(cc)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(uc.x=r.normal.x>0?e.max.x:e.min.x,uc.y=r.normal.y>0?e.max.y:e.min.y,uc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(uc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},fc=new ur,pc=class e{constructor(){this.coordinateSystem=vt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];fc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new dc),n[e].setFromProjectionMatrix(fc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new dc),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},mc=class extends ir{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},hc=class extends ir{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},gc=class extends ir{constructor(e,t,n=m,r,i,a,o=Ec,s=Ec,c,l=T,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new er(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},_c=class extends gc{constructor(e,t=m,n=301,r,i,a=Ec,o=Ec,s,c=T){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},vc=class extends ir{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},yc=class e extends bo{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new ao(c,3)),this.setAttribute(`normal`,new ao(l,3)),this.setAttribute(`uv`,new ao(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new B;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},bc=class e extends bo{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new B,g=new B;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=-.5/r:_===p&&(C=.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new ao(o,3)),this.setAttribute(`normal`,new ao(s,3)),this.setAttribute(`uv`,new ao(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},xc=class e extends bo{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new B,l=new z;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new ao(a,3)),this.setAttribute(`normal`,new ao(o,3)),this.setAttribute(`uv`,new ao(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},H=class e extends bo{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new B,_=new B,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new ao(u,3)),this.setAttribute(`normal`,new ao(d,3)),this.setAttribute(`uv`,new ao(f,2));function _(n){let i=p,a=new z,m=new B,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Sc=class e extends H{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Cc=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ct(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new z:new B);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new B,r=[],i=[],a=[],o=new B,s=new ur;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new B)}i[0]=new B,a[0]=new B;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(on(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(on(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},wc=class extends Cc{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new z){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},n=class extends wc{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function r(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var el=new B,tl=new B,nl=new r,rl=new r,il=new r,al=class extends Cc{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new B){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(tl.subVectors(n[0],n[1]).add(n[0]),s=tl);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(el.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=el),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),nl.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),rl.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),il.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(nl.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),rl.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),il.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(nl.calc(o),rl.calc(o),il.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new B().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ol(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function sl(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function cl(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var ll=class extends Cc{constructor(e=new z,t=new z,n=new z,r=new z){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new z){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(cl(e,n.x,r.x,i.x,a.x),cl(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ul=class extends Cc{constructor(e=new B,t=new B,n=new B,r=new B){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new B){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(cl(e,n.x,r.x,i.x,a.x),cl(e,n.y,r.y,i.y,a.y),cl(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},dl=class extends Cc{constructor(e=new z,t=new z){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new z){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fl=class extends Cc{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new B){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pl=class extends Cc{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=this.v0,r=this.v1,i=this.v2;return t.set(sl(e,n.x,r.x,i.x),sl(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ml=class extends Cc{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=this.v0,r=this.v1,i=this.v2;return t.set(sl(e,n.x,r.x,i.x),sl(e,n.y,r.y,i.y),sl(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hl=class extends Cc{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new z){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(ol(a,o.x,s.x,c.x,l.x),ol(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new z().fromArray(n))}return this}},gl=Object.freeze({__proto__:null,ArcCurve:n,CatmullRomCurve3:al,CubicBezierCurve:ll,CubicBezierCurve3:ul,EllipseCurve:wc,LineCurve:dl,LineCurve3:fl,QuadraticBezierCurve:pl,QuadraticBezierCurve3:ml,SplineCurve:hl}),_l=class extends Cc{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new gl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new gl[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},vl=class extends _l{constructor(e){super(),this.type=`Path`,this.currentPoint=new z,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new dl(this.currentPoint.clone(),new z(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new pl(this.currentPoint.clone(),new z(e,t),new z(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new ll(this.currentPoint.clone(),new z(e,t),new z(n,r),new z(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new hl([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new wc(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},yl=class extends vl{constructor(e){super(e),this.uuid=an(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new vl().fromJSON(n))}return this}};function bl(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=xl(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=xl(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(au(o))}i.sort(tu);for(let e=0;e<i.length;e++)n=nu(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return Cl(a,o,n,s,c,l,0),o}function xl(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=gu(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=gu(i/r|0,e[i],e[i+1],a);return a&&uu(a,a.next)&&(_u(a),a=a.next),a}function Sl(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(uu(n,n.next)||lu(n.prev,n,n.next)===0)){if(_u(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function Cl(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=iu(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?Tl(e,r,i,a):wl(e))t.push(c.i,e.i,l.i),_u(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=El(Sl(e),t),Cl(e,t,n,r,i,a,2)):o===2&&eu(e,t,n,r,i,a):Cl(Sl(e),t,n,r,i,a,1);break}}}function wl(e){let t=e.prev,n=e.next;if(lu(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&su(r,o,i,s,a,c,p.x,p.y)&&lu(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Tl(e,t,n,r){let i=e.prev,a=e.next;if(lu(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=iu(f,p,t,n,r),_=iu(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&su(o,l,s,u,c,d,v.x,v.y)&&lu(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&su(o,l,s,u,c,d,y.x,y.y)&&lu(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&su(o,l,s,u,c,d,v.x,v.y)&&lu(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&su(o,l,s,u,c,d,y.x,y.y)&&lu(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function El(e,t){let n=e;do{let r=n.prev,i=n.next.next;!uu(r,i)&&du(r,n,n.next,i)&&mu(r,i)&&mu(i,r)&&(t.push(r.i,n.i,i.i),_u(n),_u(n.next),n=e=i),n=n.next}while(n!==e);return Sl(n)}function eu(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&cu(o,e)){let s=hu(o,e);o=Sl(o,o.next),s=Sl(s,s.next),Cl(o,t,n,r,i,a,0),Cl(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function tu(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function nu(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(uu(e,n))return n;do{if(uu(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&ou(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);mu(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&ru(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=hu(n,e);return Sl(r,r.next),Sl(n,n.next)}function ru(e,t){return lu(e.prev,e,t.prev)<0&&lu(t.next,e,e.next)<0}function iu(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function au(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function ou(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function su(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&ou(e,t,n,r,i,a,o,s)}function cu(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&du(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(mu(e,t)&&mu(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(lu(e.prev,e,t.prev)||lu(e,t.prev,t))||uu(e,t)&&lu(e.prev,e,e.next)>0&&lu(t.prev,t,t.next)>0)}function lu(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function uu(e,t){return e.x===t.x&&e.y===t.y}function du(e,t,n,r){let i=pu(lu(e,t,n)),a=pu(lu(e,t,r)),o=pu(lu(n,r,e)),s=pu(lu(n,r,t));return!!(i!==a&&o!==s||i===0&&fu(e,n,t)||a===0&&fu(e,r,t)||o===0&&fu(n,e,r)||s===0&&fu(n,t,r))}function fu(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function pu(e){return e>0?1:e<0?-1:0}function mu(e,t){return lu(e.prev,e,e.next)<0?lu(e,t,e.next)>=0&&lu(e,e.prev,t)>=0:lu(e,t,e.prev)<0||lu(e,e.next,t)<0}function hu(e,t){let n=vu(e.i,e.x,e.y),r=vu(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function gu(e,t,n,r){let i=vu(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function _u(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function vu(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var yu=class{static triangulate(e,t,n=2){return bl(e,t,n)}},bu=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];xu(e),Su(n,e);let a=e.length;t.forEach(xu);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,Su(n,t[e]);let o=yu.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function xu(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Su(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var Cu=class e extends bo{constructor(e=new yl([new z(.5,.5),new z(-.5,.5),new z(-.5,-.5),new z(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new ao(r,3)),this.setAttribute(`uv`,new ao(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?wu:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new B,b=new B,x=new B}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;bu.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];bu.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||R(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new z(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new z(r/a,i/a)}let ee=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),ee[e]=A(D[e],D[n],D[r]);let te=[],j,M=ee.concat();for(let e=0,t=E;e<t;e++){let t=w[e];j=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),j[e]=A(t[e],t[r],t[i]);te.push(j),M=M.concat(j)}let ne;if(p===0)ne=bu.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],ee[t],a);ae(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];j=te[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],j[e],a);ae(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}ne=bu.triangulateShape(e,t)}let re=ne.length,ie=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],M[e],ie):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),ae(x.x,x.y,x.z)):ae(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],M[t],ie):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),ae(x.x,x.y,x.z)):ae(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],ee[e],r);ae(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];j=te[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],j[e],r);_?ae(i.x,i.y+g[s-1].y,g[s-1].x+n):ae(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<re;e++){let n=ne[e];oe(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<re;e++){let n=ne[e];oe(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<re;e++){let t=ne[e];oe(t[2],t[1],t[0])}for(let e=0;e<re;e++){let t=ne[e];oe(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;N(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];N(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function N(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);se(t+r+n,t+i+n,t+i+a,t+r+a)}}}function ae(e,t,n){a.push(e),a.push(t),a.push(n)}function oe(e,t,i){ce(e),ce(t),ce(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);le(o[0]),le(o[1]),le(o[2])}function se(e,t,i,a){ce(e),ce(t),ce(a),ce(t),ce(i),ce(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);le(s[0]),le(s[1]),le(s[3]),le(s[1]),le(s[2]),le(s[3])}function ce(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function le(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new gl[i.type]().fromJSON(i)),new e(r,t.options)}},wu={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new z(a,o),new z(s,c),new z(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new z(o,1-c),new z(l,1-d),new z(f,1-m),new z(h,1-_)]:[new z(s,1-c),new z(u,1-d),new z(p,1-m),new z(g,1-_)]}},Tu=class e extends bo{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new ao(p,3)),this.setAttribute(`normal`,new ao(m,3)),this.setAttribute(`uv`,new ao(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Eu=class e extends bo{constructor(e=new yl([new z(0,.5),new z(-.5,-.5),new z(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new ao(r,3)),this.setAttribute(`normal`,new ao(i,3)),this.setAttribute(`uv`,new ao(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;bu.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];bu.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=bu.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}},ed=class e extends bo{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new B,d=new B,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new ao(p,3)),this.setAttribute(`normal`,new ao(m,3)),this.setAttribute(`uv`,new ao(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},td=class e extends bo{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new B,f=new B,p=new B;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new ao(c,3)),this.setAttribute(`normal`,new ao(l,3)),this.setAttribute(`uv`,new ao(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function nd(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(id(i))i.isRenderTargetTexture?(Ct(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(id(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function rd(e){let t={};for(let n=0;n<e.length;n++){let r=nd(e[n]);for(let e in r)t[e]=r[e]}return t}function id(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function ad(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xn.workingColorSpace}var od={clone:nd,merge:rd},sd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ld=class extends Eo{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sd,this.fragmentShader=cd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=nd(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new yi().setHex(r.value);break;case`v2`:this.uniforms[n].value=new z().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new ar().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new _n().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new ur().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ud=class extends ld{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},dd=class extends Eo{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:``},this.type=`MeshToonMaterial`,this.color=new yi(0xffffff),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new yi(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new z(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},fd=class extends Eo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=ft,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},pd=class extends Eo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function md(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function hd(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var gd=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},_d=class extends gd{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:P,endingEnd:P}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case dt:i=e,o=2*t-n;break;case F:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case dt:a=e,s=2*n-t;break;case F:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},vd=class extends gd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},yd=class extends gd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},bd=class extends gd{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Cd(n,t,g,y,r);i[p]=xd(x,o,_,b,m)}return i}};function xd(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Sd(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Cd(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=xd(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Sd(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var wd=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=md(t,this.TimeBufferType),this.values=md(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:md(e.times,Array),values:md(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),hd(e.settings)&&(n.settings={inTangents:md(e.settings.inTangents,Array),outTangents:md(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new yd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new vd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _d(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new bd(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case st:t=this.InterpolantFactoryMethodDiscrete;break;case ct:t=this.InterpolantFactoryMethodLinear;break;case lt:t=this.InterpolantFactoryMethodSmooth;break;case ut:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return Ct(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return st;case this.InterpolantFactoryMethodLinear:return ct;case this.InterpolantFactoryMethodSmooth:return lt;case this.InterpolantFactoryMethodBezier:return ut}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;hd(this.settings)&&(Td(this.settings.inTangents,e),Td(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;hd(this.settings)&&(Ed(this.settings.inTangents,e),Ed(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(R(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(R(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){R(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){R(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){R(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===lt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,hd(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Td(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Ed(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}wd.prototype.ValueTypeName=``,wd.prototype.TimeBufferType=Float32Array,wd.prototype.ValueBufferType=Float32Array,wd.prototype.DefaultInterpolation=ct;var ef=class extends wd{constructor(e,t,n){super(e,t,n)}};ef.prototype.ValueTypeName=`bool`,ef.prototype.ValueBufferType=Array,ef.prototype.DefaultInterpolation=st,ef.prototype.InterpolantFactoryMethodLinear=void 0,ef.prototype.InterpolantFactoryMethodSmooth=void 0;var tf=class extends wd{constructor(e,t,n,r){super(e,t,n,r)}};tf.prototype.ValueTypeName=`color`;var nf=class extends wd{constructor(e,t,n,r){super(e,t,n,r)}};nf.prototype.ValueTypeName=`number`;var rf=class extends gd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)mn.slerpFlat(i,0,a,c-o,a,c,s);return i}},af=class extends wd{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new rf(this.times,this.values,this.getValueSize(),e)}};af.prototype.ValueTypeName=`quaternion`,af.prototype.InterpolantFactoryMethodSmooth=void 0;var of=class extends wd{constructor(e,t,n){super(e,t,n)}};of.prototype.ValueTypeName=`string`,of.prototype.ValueBufferType=Array,of.prototype.DefaultInterpolation=st,of.prototype.InterpolantFactoryMethodLinear=void 0,of.prototype.InterpolantFactoryMethodSmooth=void 0;var sf=class extends wd{constructor(e,t,n,r){super(e,t,n,r)}};sf.prototype.ValueTypeName=`vector`;var cf=class extends fi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new yi(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},lf=class extends cf{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(fi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new yi(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},uf=new ur,df=new B,ff=new B,pf=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new z(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new ur,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new dc,this._frameExtents=new z(1,1),this._viewportCount=1,this._viewports=[new ar(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;df.setFromMatrixPosition(e.matrixWorld),t.position.copy(df),ff.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ff),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){uf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(uf,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(uf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},mf=new B,hf=new mn,gf=new B,_f=class extends fi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new ur,this.projectionMatrix=new ur,this.projectionMatrixInverse=new ur,this.coordinateSystem=vt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(mf,hf,gf),gf.x===1&&gf.y===1&&gf.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mf,hf,gf.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(mf,hf,gf),gf.x===1&&gf.y===1&&gf.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mf,hf,gf.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},vf=new B,yf=new z,bf=new z,xf=class extends _f{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=rn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(nn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return rn*2*Math.atan(Math.tan(nn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){vf.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(vf.x,vf.y).multiplyScalar(-e/vf.z),vf.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vf.x,vf.y).multiplyScalar(-e/vf.z)}getViewSize(e,t){return this.getViewBounds(e,yf,bf),t.subVectors(bf,yf)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(nn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Sf=class extends _f{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Cf=class extends pf{constructor(){super(new Sf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},wf=class extends cf{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(fi.DEFAULT_UP),this.updateMatrix(),this.target=new fi,this.shadow=new Cf}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Tf=-90,Ef=1,ep=class extends fi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new xf(Tf,Ef,e,t);r.layers=this.layers,this.add(r);let i=new xf(Tf,Ef,e,t);i.layers=this.layers,this.add(i);let a=new xf(Tf,Ef,e,t);a.layers=this.layers,this.add(a);let o=new xf(Tf,Ef,e,t);o.layers=this.layers,this.add(o);let s=new xf(Tf,Ef,e,t);s.layers=this.layers,this.add(s);let c=new xf(Tf,Ef,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},tp=class extends xf{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},np=RegExp(`[\\[\\]\\.:\\/]`,`g`),rp=`[^\\[\\]\\.:\\/]`,ip=`((?:WC+[\\/:])*)`.replace(`WC`,rp),ap=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,rp),op=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,rp),sp=RegExp(`^`+ip+`([^\\[\\]:\\/]+)?`+ap+op+`$`),cp=[`material`,`materials`,`bones`,`map`],lp=[`__proto__`,`constructor`,`prototype`],up=class{constructor(e,t,n){let r=n||dp.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},dp=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(np,``)}static parseTrackName(e){let t=sp.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);cp.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ct(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(lp.includes(r)||lp.includes(n.objectIndex)||lp.includes(i)||lp.includes(a)){R(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){R(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){R(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){R(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){R(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){R(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){R(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){R(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function fp(e,t,n,r){let i=function(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case S:return e*t;case D:case O:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case ee:return e*t*4/i.components*i.byteLength;case te:case j:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case M:case ne:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ie:case ae:return Math.max(e,16)*Math.max(t,8)/4;case re:case N:return Math.max(e,8)*Math.max(t,8)/2;case oe:case se:case le:case ue:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ce:case de:case fe:case pe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case me:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case he:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case be:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Te:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Ee:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case et:case tt:case nt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case rt:case it:return Math.ceil(e/4)*Math.ceil(t/4)*8;case at:case ot:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}dp.Composite=up,dp.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},dp.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},dp.prototype.GetterByBindingType=[dp.prototype._getValue_direct,dp.prototype._getValue_array,dp.prototype._getValue_arrayElement,dp.prototype._getValue_toArray],dp.prototype.SetterByBindingTypeAndVersioning=[[dp.prototype._setValue_direct,dp.prototype._setValue_direct_setNeedsUpdate,dp.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[dp.prototype._setValue_array,dp.prototype._setValue_array_setNeedsUpdate,dp.prototype._setValue_array_setMatrixWorldNeedsUpdate],[dp.prototype._setValue_arrayElement,dp.prototype._setValue_arrayElement_setNeedsUpdate,dp.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[dp.prototype._setValue_fromArray,dp.prototype._setValue_fromArray_setNeedsUpdate,dp.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?Ct(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function pp(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function mp(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var hp={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},gp=class extends sr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new mc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new yc(5,5,5),i=new ld({name:`CubemapFromEquirect`,uniforms:nd(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Cs(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new ep(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},_p=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ep(1,10,null),this._boxMesh=new Cs(new yc(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=xp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=bp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function vp(e,t,n){return new gp(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:I,depthBuffer:n})}function yp(e,t,n){return new ld({name:e,uniforms:t,vertexShader:hp.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function bp(e){return yp(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function xp(e){return yp(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Sp=256,Cp=256,wp=512,Tp=class{constructor(e){this._cubeMapGenerator=new _p(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(ln(6/i),16),Sp),s=Math.min(2*a,Cp),c=2/s,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=vp(a,!1,!1),n.texture.minFilter=o);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=yp(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`));let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/s),f.sourceSize.value=s,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ln(n),Cp),wp);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=vp(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},U={common:{diffuse:{value:new yi(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new _n},alphaMap:{value:null},alphaMapTransform:{value:new _n},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _n}},envmap:{envMap:{value:null},envMapRotation:{value:new _n},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _n}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _n}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _n},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _n},normalScale:{value:new z(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _n},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _n}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _n}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _n}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new yi(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new yi(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _n},alphaTest:{value:0},uvTransform:{value:new _n}},sprite:{diffuse:{value:new yi(0xffffff)},opacity:{value:1},center:{value:new z(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _n},alphaMap:{value:null},alphaMapTransform:{value:new _n},alphaTest:{value:0}}},Ep={basic:{uniforms:rd([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.fog]),vertexShader:hp.meshbasic_vert,fragmentShader:hp.meshbasic_frag},lambert:{uniforms:rd([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.fog,U.lights,{emissive:{value:new yi(0)},envMapIntensity:{value:1}}]),vertexShader:hp.meshlambert_vert,fragmentShader:hp.meshlambert_frag},phong:{uniforms:rd([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.fog,U.lights,{emissive:{value:new yi(0)},specular:{value:new yi(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:hp.meshphong_vert,fragmentShader:hp.meshphong_frag},standard:{uniforms:rd([U.common,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.roughnessmap,U.metalnessmap,U.fog,U.lights,{emissive:{value:new yi(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:hp.meshphysical_vert,fragmentShader:hp.meshphysical_frag},toon:{uniforms:rd([U.common,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.gradientmap,U.fog,U.lights,{emissive:{value:new yi(0)}}]),vertexShader:hp.meshtoon_vert,fragmentShader:hp.meshtoon_frag},matcap:{uniforms:rd([U.common,U.bumpmap,U.normalmap,U.displacementmap,U.fog,{matcap:{value:null}}]),vertexShader:hp.meshmatcap_vert,fragmentShader:hp.meshmatcap_frag},points:{uniforms:rd([U.points,U.fog]),vertexShader:hp.points_vert,fragmentShader:hp.points_frag},dashed:{uniforms:rd([U.common,U.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:hp.linedashed_vert,fragmentShader:hp.linedashed_frag},depth:{uniforms:rd([U.common,U.displacementmap]),vertexShader:hp.depth_vert,fragmentShader:hp.depth_frag},normal:{uniforms:rd([U.common,U.bumpmap,U.normalmap,U.displacementmap,{opacity:{value:1}}]),vertexShader:hp.meshnormal_vert,fragmentShader:hp.meshnormal_frag},sprite:{uniforms:rd([U.sprite,U.fog]),vertexShader:hp.sprite_vert,fragmentShader:hp.sprite_frag},background:{uniforms:{uvTransform:{value:new _n},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:hp.background_vert,fragmentShader:hp.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _n}},vertexShader:hp.backgroundCube_vert,fragmentShader:hp.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:hp.cube_vert,fragmentShader:hp.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:hp.equirect_vert,fragmentShader:hp.equirect_frag},distance:{uniforms:rd([U.common,U.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:hp.distance_vert,fragmentShader:hp.distance_frag},shadow:{uniforms:rd([U.lights,U.fog,{color:{value:new yi(0)},opacity:{value:1}}]),vertexShader:hp.shadow_vert,fragmentShader:hp.shadow_frag}};Ep.physical={uniforms:rd([Ep.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _n},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _n},clearcoatNormalScale:{value:new z(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _n},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new _n},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _n},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _n},sheen:{value:0},sheenColor:{value:new yi(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _n},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _n},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _n},transmissionSamplerSize:{value:new z},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _n},attenuationDistance:{value:0},attenuationColor:{value:new yi(0)},specularColor:{value:new yi(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _n},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _n},anisotropyVector:{value:new z},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _n}}]),vertexShader:hp.meshphysical_vert,fragmentShader:hp.meshphysical_frag};var em={r:0,b:0,g:0},tm=new ur,nm=new _n;nm.set(-1,0,0,0,1,0,0,0,1);function rm(e,t,n,r,i,a){let o=new yi(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new Tp(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(em,ad(e)),n.buffers.color.setClear(em.r,em.g,em.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new Cs(new yc(1,1,1),new ld({name:`BackgroundCubeMaterial`,uniforms:nd(Ep.backgroundCube.uniforms),vertexShader:Ep.backgroundCube.vertexShader,fragmentShader:Ep.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(tm.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(nm),l.material.toneMapped=xn.getTransfer(i.colorSpace)!==L,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Cs(new Tu(2,2),new ld({name:`BackgroundMaterial`,uniforms:nd(Ep.background.uniforms),vertexShader:Ep.background.vertexShader,fragmentShader:Ep.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=xn.getTransfer(i.colorSpace)!==L,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function im(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function am(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function om(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(Ct(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&Ct(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&Ct(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function sm(e){let t=this,n=null,r=0,i=!1,a=!1,o=new wo,s=new _n,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var cm=256,lm=3,um=20,dm=256,fm=16,pm=3,mm=new B,hm=new yi,gm=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new _p(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=mm}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(hm));let h=new ep(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(cm,ln(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?cm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=vp(e,!1,!1),n=Math.log2(e)-lm;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=vp(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=yp(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${dm}u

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
	`),this._integrationMaterial=yp(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:fm}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/fm);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-pm)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(dm*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=yp(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${um}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function _m(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new gm(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new gm(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new gp(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function vm(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&wt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function ym(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?io:ro)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function bm(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function xm(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:R(`WebGLInfo: Unknown draw mode:`,r)}}}}function Sm(e,t,n){let r=new WeakMap,i=new ar;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new cr(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:_,size:new z(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function Cm(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var wm={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Tm(e,t,n,r,i,a){let o=new sr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new bo;u.setAttribute(`position`,new ao([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new ao([0,2,0,0,2,0],2));let d=new ud({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Cs(u,d),p=new Sf(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new sr(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new sr(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new gc(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,_=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},xn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=wm[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var Em=new ir,eh=new gc(1,1),th=new _c(1),nh=new cr,rh=new e,ih=new mc,ah=[],oh=[],sh=new Float32Array(16),ch=new Float32Array(9),lh=new Float32Array(4);function uh(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=ah[i];if(a===void 0&&(a=new Float32Array(i),ah[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function dh(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function fh(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function ph(e,t){let n=oh[t];n===void 0&&(n=new Int32Array(t),oh[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function mh(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function hh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(dh(n,t))return;e.uniform2fv(this.addr,t),fh(n,t)}}function gh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(dh(n,t))return;e.uniform3fv(this.addr,t),fh(n,t)}}function _h(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(dh(n,t))return;e.uniform4fv(this.addr,t),fh(n,t)}}function vh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(dh(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),fh(n,t)}else{if(dh(n,r))return;lh.set(r),e.uniformMatrix2fv(this.addr,!1,lh),fh(n,r)}}function yh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(dh(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),fh(n,t)}else{if(dh(n,r))return;ch.set(r),e.uniformMatrix3fv(this.addr,!1,ch),fh(n,r)}}function bh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(dh(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),fh(n,t)}else{if(dh(n,r))return;sh.set(r),e.uniformMatrix4fv(this.addr,!1,sh),fh(n,r)}}function xh(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Sh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(dh(n,t))return;e.uniform2iv(this.addr,t),fh(n,t)}}function Ch(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(dh(n,t))return;e.uniform3iv(this.addr,t),fh(n,t)}}function wh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(dh(n,t))return;e.uniform4iv(this.addr,t),fh(n,t)}}function Th(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Eh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(dh(n,t))return;e.uniform2uiv(this.addr,t),fh(n,t)}}function eg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(dh(n,t))return;e.uniform3uiv(this.addr,t),fh(n,t)}}function tg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(dh(n,t))return;e.uniform4uiv(this.addr,t),fh(n,t)}}function ng(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function rg(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?ng(eh):Em,n.setTexture2D(t||a,i)}function ig(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||rh,i)}function ag(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?ng(th):ih,n.setTextureCube(t||a,i)}function og(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||nh,i)}function sg(e,t){e.uniform1fv(this.addr,t)}function cg(e,t){let n=uh(t,this.size,2);e.uniform2fv(this.addr,n)}function lg(e,t){let n=uh(t,this.size,3);e.uniform3fv(this.addr,n)}function ug(e,t){let n=uh(t,this.size,4);e.uniform4fv(this.addr,n)}function dg(e,t){let n=uh(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function fg(e,t){let n=uh(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function pg(e,t){let n=uh(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function mg(e,t){e.uniform1iv(this.addr,t)}function hg(e,t){e.uniform2iv(this.addr,t)}function gg(e,t){e.uniform3iv(this.addr,t)}function _g(e,t){e.uniform4iv(this.addr,t)}function vg(e,t){e.uniform1uiv(this.addr,t)}function yg(e,t){e.uniform2uiv(this.addr,t)}function bg(e,t){e.uniform3uiv(this.addr,t)}function xg(e,t){e.uniform4uiv(this.addr,t)}function Sg(e,t,n){let r=this.cache,i=t.length,a=ph(n,i),o;dh(r,a)||(e.uniform1iv(this.addr,a),fh(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?ng(eh):Em;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Cg(e,t,n){let r=this.cache,i=t.length,a=ph(n,i);dh(r,a)||(e.uniform1iv(this.addr,a),fh(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||rh,a[e])}function wg(e,t,n){let r=this.cache,i=t.length,a=ph(n,i),o;dh(r,a)||(e.uniform1iv(this.addr,a),fh(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?ng(th):ih;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Tg(e,t,n){let r=this.cache,i=t.length,a=ph(n,i);dh(r,a)||(e.uniform1iv(this.addr,a),fh(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||nh,a[e])}var Eg=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return mh;case 35664:return hh;case 35665:return gh;case 35666:return _h;case 35674:return vh;case 35675:return yh;case 35676:return bh;case 5124:case 35670:return xh;case 35667:case 35671:return Sh;case 35668:case 35672:return Ch;case 35669:case 35673:return wh;case 5125:return Th;case 36294:return Eh;case 36295:return eg;case 36296:return tg;case 35678:case 36198:case 36298:case 36306:case 35682:return rg;case 35679:case 36299:case 36307:return ig;case 35680:case 36300:case 36308:case 36293:return ag;case 36289:case 36303:case 36311:case 36292:return og}}(t.type)}},e_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return sg;case 35664:return cg;case 35665:return lg;case 35666:return ug;case 35674:return dg;case 35675:return fg;case 35676:return pg;case 5124:case 35670:return mg;case 35667:case 35671:return hg;case 35668:case 35672:return gg;case 35669:case 35673:return _g;case 5125:return vg;case 36294:return yg;case 36295:return bg;case 36296:return xg;case 35678:case 36198:case 36298:case 36306:case 35682:return Sg;case 35679:case 36299:case 36307:return Cg;case 35680:case 36300:case 36308:case 36293:return wg;case 36289:case 36303:case 36311:case 36292:return Tg}}(t.type)}},t_=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},n_=/(\w+)(\])?(\[|\.)?/g;function r_(e,t){e.seq.push(t),e.map[t.id]=t}function i_(e,t,n){let r=e.name,i=r.length;for(n_.lastIndex=0;;){let a=n_.exec(r),o=n_.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){r_(n,l===void 0?new Eg(s,e,t):new e_(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new t_(s),r_(n,e)),n=e}}}var a_=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);i_(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function o_(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var s_=37297,c_=0,l_=new _n;function u_(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var d_={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},f_=new B;function p_(e){return e!==``}function m_(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function h_(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var g_=/^[ \t]*#include +<([\w\d./]+)>/gm;function __(e){return e.replace(g_,v_)}function v_(e,t){let n=hp[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return __(n)}var y_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function b_(e){return e.replace(y_,x_)}function x_(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function S_(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var C_={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},w_={302:`ENVMAP_MODE_REFRACTION`},T_={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function E_(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return C_[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:w_[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:T_[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(p_).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(p_).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(p_).join(`
`)).length>0&&(g+=`
`)):(h=[S_(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(p_).join(`
`),g=[S_(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:hp.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=d_[t];return n===void 0?(Ct(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,hp.colorspace_pars_fragment,function(e,t){let n=function(e){xn._getMatrix(l_,xn.workingColorSpace,e);let t=`mat3( ${l_.elements.map(e=>e.toFixed(4))} )`;switch(xn.getTransfer(e)){case mt:return[t,`LinearTransferOETF`];case L:return[t,`sRGBTransferOETF`];default:return Ct(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(xn.getLuminanceCoefficients(f_),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${f_.x.toFixed(4)}, ${f_.y.toFixed(4)}, ${f_.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(p_).join(`
`)),o=__(o),o=m_(o,n),o=h_(o,n),s=__(s),s=m_(s,n),s=h_(s,n),o=b_(o),s=b_(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=o_(i,i.VERTEX_SHADER,v),x=o_(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=u_(i,b,`vertex`),n=u_(i,x,`fragment`);R(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):Ct(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new a_(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,s_)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=c_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var e1=0,t1=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new n1(e),t.set(e,n)),n}},n1=class{constructor(e){this.id=e1++,this.code=e,this.usedTimes=0}};function r1(e,t,n,r,i,a){let o=new xr,s=new t1,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&Ct(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=Ep[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let ee=e.getRenderTarget(),te=e.state.buffers.depth.getReversed(),j=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,ne=!!i.map,re=!!i.matcap,ie=!!x,N=ie&&x.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,ce=!!i.normalMap,le=!!i.displacementMap,ue=!!i.emissiveMap,de=!!i.metalnessMap,fe=!!i.roughnessMap,pe=i.anisotropy>0,me=i.clearcoat>0,he=i.diffuseRoughness>0,ge=i.dispersion>0,_e=i.retroreflectivity>0,ve=i.iridescence>0,ye=i.sheen>0,be=i.transmission>0,xe=pe&&!!i.anisotropyMap,Se=me&&!!i.clearcoatMap,Ce=me&&!!i.clearcoatNormalMap,we=me&&!!i.clearcoatRoughnessMap,Te=he&&!!i.diffuseRoughnessMap,Ee=ve&&!!i.iridescenceMap,et=ve&&!!i.iridescenceThicknessMap,tt=ye&&!!i.sheenColorMap,nt=ye&&!!i.sheenRoughnessMap,rt=!!i.specularMap,it=!!i.specularColorMap,at=!!i.specularIntensityMap,ot=be&&!!i.transmissionMap,st=be&&!!i.thicknessMap,ct=!!i.gradientMap,lt=!!i.alphaMap,ut=i.alphaTest>0,P=!!i.alphaHash,dt=!!i.extensions,F=0;i.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(F=e.toneMapping);let ft=N?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,pt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:j,instancingColor:j&&m.instanceColor!==null,instancingMorph:j&&m.morphTexture!==null,outputColorSpace:ee===null?e.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:xn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:re,envMap:ie,envMapMode:ie&&x.mapping,envMapPMREM:N,envMapMaxLod:N?ft.length-1:null,envMapSize:N?ft[0].width:null,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:ce,displacementMap:le,emissiveMap:ue,normalMapObjectSpace:ce&&i.normalMapType===1,normalMapTangentSpace:ce&&i.normalMapType===0,packedNormalMap:ce&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:de,roughnessMap:fe,anisotropy:pe,anisotropyMap:xe,clearcoat:me,clearcoatMap:Se,clearcoatNormalMap:Ce,clearcoatRoughnessMap:we,diffuseRoughness:he,diffuseRoughnessMap:Te,dispersion:ge,retroreflection:_e,iridescence:ve,iridescenceMap:Ee,iridescenceThicknessMap:et,sheen:ye,sheenColorMap:tt,sheenRoughnessMap:nt,specularMap:rt,specularColorMap:it,specularIntensityMap:at,transmission:be,transmissionMap:ot,thicknessMap:st,gradientMap:ct,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:lt,alphaTest:ut,alphaHash:P,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:ce&&p(i.normalMap.channel),displacementMapUv:le&&p(i.displacementMap.channel),emissiveMapUv:ue&&p(i.emissiveMap.channel),metalnessMapUv:de&&p(i.metalnessMap.channel),roughnessMapUv:fe&&p(i.roughnessMap.channel),anisotropyMapUv:xe&&p(i.anisotropyMap.channel),clearcoatMapUv:Se&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Te&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ee&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:et&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:tt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:nt&&p(i.sheenRoughnessMap.channel),specularMapUv:rt&&p(i.specularMap.channel),specularColorMapUv:it&&p(i.specularColorMap.channel),specularIntensityMapUv:at&&p(i.specularIntensityMap.channel),transmissionMapUv:ot&&p(i.transmissionMap.channel),thicknessMapUv:st&&p(i.thicknessMap.channel),alphaMapUv:lt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ce||pe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ne||lt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ce===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:te,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:F,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&xn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&i.emissiveMap.isVideoTexture===!0&&xn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:dt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(dt&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return pt.vertexUv1s=c.has(1),pt.vertexUv2s=c.has(2),pt.vertexUv3s=c.has(3),c.clear(),pt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=Ep[t];n=od.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new E_(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function i1(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function a1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function o1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function s1(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||a1),r.length>1&&r.sort(t||o1),i.length>1&&i.sort(t||o1)}}}function c1(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new s1,e.set(t,[i])):n>=r.length?(i=new s1,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function l1(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new B,color:new yi};break;case`SpotLight`:n={position:new B,direction:new B,color:new yi,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new B,color:new yi,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new B,skyColor:new yi,groundColor:new yi};break;case`RectAreaLight`:n={color:new yi,position:new B,halfWidth:new B,halfHeight:new B}}return e[t.id]=n,n}}}var u1=0;function d1(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function f1(e){let t=new l1,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new B,a=new ur,o=new ur;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(d1);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=U.LTC_FLOAT_1,r.rectAreaLTC2=U.LTC_FLOAT_2):(r.rectAreaLTC1=U.LTC_HALF_1,r.rectAreaLTC2=U.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=u1++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function p1(e){let t=new f1(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function m1(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new p1(e),t.set(n,[a])):r>=i.length?(a=new p1(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var h1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,g1=`uniform sampler2D shadow_pass;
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
}`,_1=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],v1=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],y1=new ur,b1=new B,x1=new B;function S1(e,t,n){let r=new dc,i=new z,a=new z,s=new ar,c=new fd,l=new pd,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new ld({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new z},radius:{value:4}},vertexShader:h1,fragmentShader:g1}),_=p.clone();_.defines.HORIZONTAL_PASS=1;let v=new bo;v.setAttribute(`position`,new no(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Cs(v,p),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let x=this.type;this.render=function(t,n,c){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||t.length===0)return;this.type===2&&(Ct(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let l=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let _=x!==this.type;_&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let l=0,u=t.length;l<u;l++){let u=t[l],f=u.shadow;if(f===void 0){Ct(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;i.copy(f.mapSize);let v=f.getFrameExtents();i.multiply(v),a.copy(f.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/v.x),i.x=a.x*v.x,f.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/v.y),i.y=a.y*v.y,f.mapSize.y=a.y));let y=e.state.buffers.depth.getReversed();if(f.camera._reversedDepth=y,f.map===null||_===!0){if(f.map!==null&&(f.map.depthTexture!==null&&(f.map.depthTexture.dispose(),f.map.depthTexture=null),f.map.dispose()),this.type===3){if(u.isPointLight){Ct(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}f.map=new sr(i.x,i.y,{format:k,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),f.map.texture.name=u.name+`.shadowMap`,f.map.depthTexture=new gc(i.x,i.y,h),f.map.depthTexture.name=u.name+`.shadowMapDepth`,f.map.depthTexture.format=T,f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=Ec,f.map.depthTexture.magFilter=Ec}else u.isPointLight?(f.map=new gp(i.x),f.map.depthTexture=new _c(i.x,m)):(f.map=new sr(i.x,i.y),f.map.depthTexture=new gc(i.x,i.y,m)),f.map.depthTexture.name=u.name+`.shadowMap`,f.map.depthTexture.format=T,this.type===1?(f.map.depthTexture.compareFunction=y?518:515,f.map.depthTexture.minFilter=o,f.map.depthTexture.magFilter=o):(f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=Ec,f.map.depthTexture.magFilter=Ec);f.camera.updateProjectionMatrix()}f.map.isWebGLCubeRenderTarget!==!0&&(f.map.width!==i.x||f.map.height!==i.y)&&f.map.setSize(i.x,i.y);let b=f.map.isWebGLCubeRenderTarget?6:f.getViewportCount();u.isPointLight!==!0&&f.updateMatrices(u,c);let x=f.camera.layers.mask&0xfffffffe?f.camera.layers:c.layers;for(let t=0;t<b;t++){let i=f.getCamera(t);if(u.isPointLight){let e=f.camera,n=f.matrix,r=u.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),b1.setFromMatrixPosition(u.matrixWorld),e.position.copy(b1),x1.copy(e.position),x1.add(_1[t]),e.up.copy(v1[t]),e.lookAt(x1),e.updateMatrixWorld(),n.makeTranslation(-b1.x,-b1.y,-b1.z),y1.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),f._frustum.setFromProjectionMatrix(y1,e.coordinateSystem,e.reversedDepth)}if(f.map.isWebGLCubeRenderTarget)e.setRenderTarget(f.map,t),e.clear();else{t===0&&(e.setRenderTarget(f.map),e.clear());let n=f.getViewport(t);s.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),p.viewport(s)}r=f.getFrustum(t),w(n,c,i,u,x,this.type)}f.isPointLightShadow!==!0&&this.type===3&&S(f,c),f.needsUpdate=!1}x=this.type,b.needsUpdate=!1,e.setRenderTarget(l,u,f)};function S(n,r){let a=t.update(y);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,_.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,_.needsUpdate=!0),n.mapPass===null?n.mapPass=new sr(i.x,i.y,{format:k,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,y,null),_.uniforms.shadow_pass.value=n.mapPass.texture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,_,y,null)}function C(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function w(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=C(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=C(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)w(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function C1(e,t){let n=new function(){let t=!1,n=new ar,r=null,i=new ar(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?se(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Tt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new yi(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,ee=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),A=ee>=2):(ee=parseFloat(/^WebGL (\d)/.exec(te)[1]),A=ee>=1);let j=null,M={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ie=new ar().fromArray(ne),N=new ar().fromArray(re);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),se(e.DEPTH_TEST),r.setFunc(3),fe(!1),pe(1),se(e.CULL_FACE),de(0);function se(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ce(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};le[103]=e.MIN,le[104]=e.MAX;let ue={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function de(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ce(e.BLEND),p=!1);else if(p===!1&&(se(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:R(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:R(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:R(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:R(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(le[n],le[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ue[r],ue[i],ue[o],ue[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function fe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function pe(t){t===0?ce(e.CULL_FACE):(se(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function me(t,n,i){t?(se(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ce(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:se,disable:ce,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:de,setMaterial:function(t,a){t.side===2?ce(e.CULL_FACE):se(e.CULL_FACE);let o=t.side===1;a&&(o=!o),fe(o),t.blending===1&&t.transparent===!1?de(0):de(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),me(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:fe,setCullFace:pe,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:me,setScissorTest:function(t){t?se(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),j!==t&&(e.activeTexture(t),j=t)},bindTexture:function(t,n,r){r===void 0&&(r=j===null?e.TEXTURE0+k-1:j);let i=M[r];i===void 0&&(i={type:void 0,texture:void 0},M[r]=i),(i.type!==t||i.texture!==n)&&(j!==r&&(e.activeTexture(r),j=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=M[j];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},scissor:function(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))},viewport:function(t){N.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),N.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},j=null,M={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new yi(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ie.set(0,0,e.canvas.width,e.canvas.height),N.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function w1(e,t,n,r,l,u,d){let f=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,p=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),m=new z,h=new WeakMap,g=new Set,_,v=new WeakMap,y=new Set,b=new FinalizationRegistry(e=>y.delete(e)),x=!1;try{x=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function S(e,t){return x?new OffscreenCanvas(e,t):yt(`canvas`)}function C(e,t,n){let r=1,i=Se(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);_===void 0&&(_=S(n,a));let o=t?S(n,a):_;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),Ct(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&Ct(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function w(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function T(t){e.generateMipmap(t)}function D(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function O(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];Ct(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||Ct(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?mt:xn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function k(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,Ct(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function A(e,t){return w(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ee(e){let t=new WeakRef(e);r.get(e).__ref=t,y.add(t),b.register(e,t,t)}function te(e){let t=r.get(e).__ref;t!==void 0&&(y.delete(t),b.unregister(t))}function j(e){ne(e.target)}function M(e){re(e.target)}function ne(e){e.removeEventListener(`dispose`,j),te(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=v.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ie(e),Object.keys(i).length===0&&v.delete(n)}r.remove(e)}(e),e.isVideoTexture&&h.delete(e),e.isHTMLTexture&&g.delete(e)}function re(t){t.removeEventListener(`dispose`,M),te(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ne(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),d.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function ie(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=v.get(i);delete a[n.__cacheKey],d.memory.textures--}let N=0;function ae(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=d.render.frame;h.get(e)!==t&&(h.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)Ct(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)Ct(`WebGLRenderer: Texture marked for update but image is incomplete`);else{pe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function oe(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=de(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=xn.getPrimaries(xn.workingColorSpace),r=i.colorSpace===``?null:xn.getPrimaries(i.colorSpace),d=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=C(i.image[e],!0,l.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=xe(i,m[e]);let h=m[0],g=u.convert(i.format,i.colorSpace),_=u.convert(i.type),v=O(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=A(i,h),D;if(ue(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=k(i.format===E,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){D=m[t].mipmaps;for(let r=0;r<D.length;r++){let a=D[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?Ct(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(D=i.mipmaps,y&&b){D.length>0&&S++;let t=Se(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<D.length;r++){let i=D[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<D.length;r++){let i=D[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}w(i)&&i.mipmapsAutoUpdate===!0&&T(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let se={[lr]:e.REPEAT,[is]:e.CLAMP_TO_EDGE,[Tc]:e.MIRRORED_REPEAT},ce={[Ec]:e.NEAREST,[i]:e.NEAREST_MIPMAP_NEAREST,[a]:e.NEAREST_MIPMAP_LINEAR,[o]:e.LINEAR,[s]:e.LINEAR_MIPMAP_NEAREST,[c]:e.LINEAR_MIPMAP_LINEAR},le={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ue(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&wt(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=Ec,s=s!==1003&&s!==1006&&a.mipmaps.length>0?i:Ec),e.texParameteri(n,e.TEXTURE_WRAP_S,se[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,se[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,se[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ce[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ce[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,le[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,l.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function de(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,j),ee(n));let i=n.source,a=v.get(i);a===void 0&&(a={},v.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},d.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ie(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function fe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function pe(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=de(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let d=r.get(c);if(c.version!==d.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=xn.getPrimaries(xn.workingColorSpace),r=i.colorSpace===``?null:xn.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=C(i.image,!1,l.maxTextureSize);r=xe(i,r);let f=u.convert(i.format,i.colorSpace),p=u.convert(i.type),m=O(i.internalFormat,f,p,i.normalized,i.colorSpace,i.isVideoTexture);ue(o,i);let h,_=i.mipmaps,v=i.isVideoTexture!==!0,y=d.__version===void 0||s===!0,b=c.dataReady,x=A(i,r);if(i.isDepthTexture)m=k(i.format===E,i.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(i.isDataTexture){if(_.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)h=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);i.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),b&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=fe(n.start,r.width,4),c=fe(t.start,r.width,4);n.start<=i+1&&a===c&&fe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,_[0].width,_[0].height,r.depth);for(let t=0,a=_.length;t<a;t++)if(h=_[t],i.format!==1023){if(f!==null){if(v){if(b){if(i.layerUpdates.size>0){let r=fp(h.width,h.height,i.format,i.type);for(let a of i.layerUpdates){let i=h.data.subarray(a*r/h.data.BYTES_PER_ELEMENT,(a+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,f,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else Ct(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)h=_[t],i.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?Ct(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(i.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),b){if(i.layerUpdates.size>0){let t=fp(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,f,p,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(i.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(i.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),g.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of g)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&y){let t=Se(_[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)h=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);i.generateMipmaps=!1}else if(v){if(y){let t=Se(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);w(i)&&i.mipmapsAutoUpdate===!0&&T(o),d.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function me(t,i,a,o,s,c){let l=u.convert(a.format,a.colorSpace),d=u.convert(a.type),p=O(a.internalFormat,l,d,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,p,t,r,i.depth,0,l,d,null):n.texImage2D(s,c,p,t,r,0,l,d,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),be(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,ye(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function he(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=k(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;be(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ye(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=u.convert(a.format,a.colorSpace),s=u.convert(a.type),c=O(a.internalFormat,o,s,a.normalized,a.colorSpace);be(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ye(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ge(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?oe(i.depthTexture,0):ae(i.depthTexture,0);let l=s.__webglTexture,u=ye(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)be(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,p,d,l,0);else if(i.depthTexture.format===1027)be(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,p,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function _e(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ge(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ge(i.__webglFramebuffer[0],t,0):ge(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),he(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),he(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ve=[];function ye(e){return Math.min(l.maxSamples,e.samples)}function be(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function xe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(xn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&Ct(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):R(`WebGLTextures: Unsupported texture color space:`,n)),t}function Se(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(m.width=e.naturalWidth||e.width,m.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(m.width=e.displayWidth,m.height=e.displayHeight):(m.width=e.width,m.height=e.height),m}this.allocateTextureUnit=function(){let e=N;return e>=l.maxTextures&&Ct(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+l.maxTextures),N+=1,e},this.resetTextureUnits=function(){N=0},this.getTextureUnits=function(){return N},this.setTextureUnits=function(e){N=e},this.setTexture2D=ae,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?pe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?pe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=oe,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&me(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&_e(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,M),ee(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,d.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),d.memory.textures++)}if(t.samples>0&&be(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=u.convert(r.format,r.colorSpace),o=u.convert(r.type),c=O(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=ye(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),he(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),ue(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)me(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else me(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);w(i)?T(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),ue(l,o),me(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),w(o)&&T(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),ue(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)me(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else me(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);w(i)?T(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&_e(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(w(a)&&a.mipmapsAutoUpdate===!0){let t=D(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),T(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(be(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),p===!0&&(ve.length=0,ve.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ve.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ve))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&p){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=me,this.useMultisampledRTT=be,this.dispose=function(){for(let e of y){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?re(t):ne(t))}y.clear(),g.clear()}}function T1(e,t){return{convert:function(n,r=``){let i,a=xn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var E1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,e0=`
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

}`,t0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new vc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ld({vertexShader:E1,fragmentShader:e0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Cs(new Tu(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},n0=class extends Et{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new t0,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new z,k=null,A=null,ee=new xf;ee.viewport=new ar;let te=new xf;te.viewport=new ar;let j=[ee,te],M=new tp,ne=null,re=null;function ie(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function N(){r.removeEventListener(`select`,ie),r.removeEventListener(`selectstart`,ie),r.removeEventListener(`selectend`,ie),r.removeEventListener(`squeeze`,ie),r.removeEventListener(`squeezestart`,ie),r.removeEventListener(`squeezeend`,ie),r.removeEventListener(`end`,N),r.removeEventListener(`inputsourceschange`,ae);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}ne=null,re=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,ce.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}function ae(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function oe(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new mi,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new mi,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new mi,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&Ct(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&Ct(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if((r=u)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,ie),r.addEventListener(`selectstart`,ie),r.addEventListener(`selectend`,ie),r.addEventListener(`squeeze`,ie),r.addEventListener(`squeezestart`,ie),r.addEventListener(`squeezeend`,ie),r.addEventListener(`end`,N),r.addEventListener(`inputsourceschange`,ae),b.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new sr(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new gc(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new sr(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ce.setContext(r),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),M.near=te.near=ee.near=t,M.far=te.far=ee.far=n,(ne!==M.near||re!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),ne=M.near,re=M.far),M.layers.mask=e.layers.mask|6,ee.layers.mask=M.layers.mask&-5,te.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;oe(M,i);for(let e=0;e<a.length;e++)oe(a[e],i);M.projectionMatrix.copy(ee.projectionMatrix),M.projectionMatrixInverse.copy(ee.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=rn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,M,i)},this.getCamera=function(){return M},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)},this.getCameraTexture=function(e){return v[e]};let se=null,ce=new pp;ce.setAnimationLoop(function(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=j[n];o===void 0&&(o=new xf,o.layers.enable(n),o.viewport=new ar,j[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new vc,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}se&&se(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}),this.setAnimationLoop=function(e){se=e},this.dispose=function(){}}},r0=new ur,i0=new _n;i0.set(-1,0,0,0,1,0,0,0,1);function a0(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(r0.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(i0),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,ad(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function o0(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?Ct(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):Ct(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var s0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),c0=null,l0=class{constructor(e={}){let{canvas:t=function(){let e=yt(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:d=!1,powerPreference:p=`default`,failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:b=!1,outputBufferType:x=l}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=x,w=new Set([ee,A,O]),T=new Set([l,m,f,y,_,v]),E=new Uint32Array(4),D=new Int32Array(4),te={textures:[],min:[],max:[],resolution:[],intensity:[]},j=null,M=null,ne=[],re=[],ie=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,ae=!1,oe=null,se=null,ce=null,le=null;this._outputColorSpace=pt;let ue=0,de=0,fe=null,pe=-1,me=null,he=new ar,ge=new ar,_e=null,ve=new yi(0),ye=0,be=t.width,xe=t.height,Se=1,Ce=null,we=null,Te=new ar(0,0,be,xe),Ee=new ar(0,0,be,xe),et=!1,tt=new dc,nt=new pc,rt=!1,it=!1,at=new ur,ot=new B,st=new ar,ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},lt=!1;function ut(){return fe===null?Se:1}let P=n;function dt(e,n){return t.getContext(e,n)}let F,ft,I,mt,L,ht,gt,_t,bt,St,wt,Tt,Et,en,tn,nn,rn,an,on,sn,cn,ln,un;try{let e={alpha:!0,depth:r,stencil:i,antialias:s,premultipliedAlpha:u,preserveDrawingBuffer:d,powerPreference:p,failIfMajorPerformanceCaveat:h};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,pn,!1),t.addEventListener(`webglcontextrestored`,z,!1),t.addEventListener(`webglcontextcreationerror`,mn,!1),P===null){let t=`webgl2`;if((P=dt(t,e))===null)throw dt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}dn()}catch(e){throw t.removeEventListener(`webglcontextlost`,pn,!1),t.removeEventListener(`webglcontextrestored`,z,!1),t.removeEventListener(`webglcontextcreationerror`,mn,!1),R(`WebGLRenderer: `+e.message),e}function dn(){F=new vm(P),F.init(),cn=new T1(P,F),ft=new om(P,F,e,cn),I=new C1(P,F),ft.reversedDepthBuffer&&b&&I.buffers.depth.setReversed(!0),se=P.createFramebuffer(),ce=P.createFramebuffer(),le=P.createFramebuffer(),mt=new xm(P),L=new i1,ht=new w1(P,F,I,L,ft,cn,mt),gt=new _m(N),_t=new mp(P),ln=new im(P,_t),bt=new ym(P,_t,mt,ln),St=new Cm(P,bt,_t,ln,mt),an=new Sm(P,ft,ht),tn=new sm(L),wt=new r1(N,gt,F,ft,ln,tn),Tt=new a0(N,L),Et=new c1,en=new m1(F),rn=new rm(N,gt,I,St,S,u),nn=new S1(N,St,ft),un=new o0(P,mt,ft,I),on=new am(P,F,mt),sn=new bm(P,F,mt),mt.programs=wt.programs,N.capabilities=ft,N.extensions=F,N.properties=L,N.renderLists=Et,N.shadowMap=nn,N.state=I,N.info=mt}C!==1009&&(ie=new Tm(C,t.width,t.height,s,r,i));let fn=new n0(N,P);function pn(e){e.preventDefault(),xt(`WebGLRenderer: Context Lost.`),ae=!0}function z(){xt(`WebGLRenderer: Context Restored.`),ae=!1;let e=mt.autoReset,t=nn.enabled,n=nn.autoUpdate,r=nn.needsUpdate,i=nn.type;dn(),mt.autoReset=e,nn.enabled=t,nn.autoUpdate=n,nn.needsUpdate=r,nn.type=i}function mn(e){R(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function hn(e){let t=e.target;t.removeEventListener(`dispose`,hn),function(e){(function(e){let t=L.get(e).programs;t!==void 0&&(t.forEach(function(e){wt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&wt.releaseShaderCache(e)})(e),L.remove(e)}(t)}function gn(e,t,n,r){oe!==null&&e.isNodeMaterial&&oe.setObject(r,e),rt===!0&&tn.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,tr(e,t,r),e.side=0,e.needsUpdate=!0,tr(e,t,r),e.side=2):tr(e,t,r)}this.xr=fn,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let e=F.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=F.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(e){e!==void 0&&e!==Se&&(Se=e,this.setSize(be,xe,!1))},this.getSize=function(e){return e.set(be,xe)},this.setSize=function(e,n,r=!0){fn.isPresenting?Ct(`WebGLRenderer: Can't change size while VR device is presenting.`):(be=e,xe=n,t.width=Math.floor(e*Se),t.height=Math.floor(n*Se),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ie!==null&&ie.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(be*Se,xe*Se).floor()},this.setDrawingBufferSize=function(e,n,r){be=e,xe=n,Se=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),ie!==null&&ie.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)R(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){Ct(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ie.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(he)},this.getViewport=function(e){return e.copy(Te)},this.setViewport=function(e,t,n,r){e.isVector4?Te.set(e.x,e.y,e.z,e.w):Te.set(e,t,n,r),I.viewport(he.copy(Te).multiplyScalar(ut()).round())},this.getScissor=function(e){return e.copy(Ee)},this.setScissor=function(e,t,n,r){e.isVector4?Ee.set(e.x,e.y,e.z,e.w):Ee.set(e,t,n,r),I.scissor(ge.copy(Ee).multiplyScalar(ut()).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(e){I.setScissorTest(et=e)},this.setOpaqueSort=function(e){Ce=e},this.setTransparentSort=function(e){we=e},this.getClearColor=function(e){return e.copy(rn.getClearColor())},this.setClearColor=function(){rn.setClearColor(...arguments)},this.getClearAlpha=function(){return rn.getClearAlpha()},this.setClearAlpha=function(){rn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(fe!==null){let t=fe.texture.format;e=w.has(t)}if(e){let e=fe.texture.type,t=T.has(e),n=rn.getClearColor(),r=rn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,P.clearBufferuiv(P.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,P.clearBufferiv(P.COLOR,0,D))}else r|=P.COLOR_BUFFER_BIT}t&&(r|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&P.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),oe=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,pn,!1),t.removeEventListener(`webglcontextrestored`,z,!1),t.removeEventListener(`webglcontextcreationerror`,mn,!1),ie!==null&&ie.dispose(),rn.dispose(),Et.dispose(),en.dispose(),ht.dispose(),L.dispose(),gt.dispose(),St.dispose(),bt.dispose(),ln.dispose(),un.dispose(),wt.dispose(),fn.dispose(),fn.removeEventListener(`sessionstart`,vn),fn.removeEventListener(`sessionend`,yn),bn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ct);let s=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=ct),ht.resetTextureUnits();let a=t.fog,s=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=fe===null?N.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:xn.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=gt.get(r.envMap||s,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,_=0;r.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(_=N.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=L.get(r),x=M.state.lights;if(rt===!0&&(it===!0||e!==me)){let t=e===me&&r.id===pe;tn.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==tn.numPlanes||b.numIntersection!==tn.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===er(M.state.lightProbeGridArray)?(b.outputColorSpace!==c||b.toneMapping!==_)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=L.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=tr(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,_):tr(r,t,i),oe&&r.isNodeMaterial&&oe.onUpdateProgram(r,w,b));let T=!1,E=!1,D=!1,O=w.getUniforms(),A=b.uniforms;if(I.useProgram(w.program)&&(D=E=T=!0),r.id!==pe&&(pe=r.id,E=!0),T||me!==e){I.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(P,`projectionMatrix`,e.projectionMatrix),O.setValue(P,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(P,ot.setFromMatrixPosition(e.matrixWorld)),ft.logarithmicDepthBuffer&&O.setValue(P,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(P,`isOrthographic`,e.isOrthographicCamera===!0),me!==e&&(me=e,D=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&O.setValue(P,`sunShadowMap`,x.state.sunShadowMap,ht),x.state.directionalShadowMap.length>0&&O.setValue(P,`directionalShadowMap`,x.state.directionalShadowMap,ht),x.state.spotShadowMap.length>0&&O.setValue(P,`spotShadowMap`,x.state.spotShadowMap,ht),x.state.pointShadowMap.length>0&&O.setValue(P,`pointShadowMap`,x.state.pointShadowMap,ht)),i.isSkinnedMesh){O.setOptional(P,i,`bindMatrix`),O.setOptional(P,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(P,`boneTexture`,e.boneTexture,ht))}i.isBatchedMesh&&(O.setOptional(P,i,`batchingTexture`),O.setValue(P,`batchingTexture`,i._matricesTexture,ht),O.setOptional(P,i,`batchingIdTexture`),O.setValue(P,`batchingIdTexture`,i._indirectTexture,ht),O.setOptional(P,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(P,`batchingColorTexture`,i._colorsTexture,ht));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&an.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,O.setValue(P,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),A.dfgLUT!==void 0&&(A.dfgLUT.value=(c0===null&&(c0=new Ts(s0,16,16,k,g),c0.name=`DFG_LUT`,c0.minFilter=o,c0.magFilter=o,c0.wrapS=is,c0.wrapT=is,c0.generateMipmaps=!1,c0.needsUpdate=!0),c0)),E){if(O.setValue(P,`toneMappingExposure`,N.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(A,D),a&&r.fog===!0&&Tt.refreshFogUniforms(A,a),Tt.refreshMaterialUniforms(A,r,Se,xe,M.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=te,t=0;for(let n of M.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;A.probesSH.value=e.textures,A.probesMin.value=e.min,A.probesMax.value=e.max,A.probesResolution.value=e.resolution,A.probesIntensity.value=e.intensity}a_.upload(P,nr(b),A,ht)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(a_.upload(P,nr(b),A,ht),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(P,`center`,i.center),O.setValue(P,`modelViewMatrix`,i.modelViewMatrix),O.setValue(P,`normalMatrix`,i.normalMatrix),O.setValue(P,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];un.update(n,w),un.bind(n,w)}}return w}(e,t,n,r,i);I.setMaterial(r,s);let l=n.index,u=1;if(r.wireframe===!0){if((l=bt.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;ln.setup(i,r,c,n,l);let _,v=on;if(l!==null&&(_=_t.get(l),(v=sn).setIndex(_)),i.isMesh)r.wireframe===!0?(I.setLineWidth(r.wireframeLinewidth*ut()),v.setMode(P.LINES)):v.setMode(P.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),I.setLineWidth(e*ut()),i.isLineSegments?v.setMode(P.LINES):i.isLineLoop?v.setMode(P.LINE_LOOP):v.setMode(P.LINE_STRIP)}else i.isPoints?v.setMode(P.POINTS):i.isSprite&&v.setMode(P.TRIANGLES);if(i.isBatchedMesh){if(F.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?_t.get(l).bytesPerElement:1,o=L.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(P,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,h,t)}else v.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),oe!==null&&oe.renderStart(e,t,n),M=en.get(n),M.init(t),re.push(M),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),M.setupLights(),oe!==null&&oe.updateLights(M.state.lightsArray),it=this.localClippingEnabled,(rt=tn.init(this.clippingPlanes,it))===!0&&tn.setGlobalState(this.clippingPlanes,t),oe!==null&&nn.render(M.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];gn(o,n,t,e),r.add(o)}else gn(i,n,t,e),r.add(i)}}),M=re.pop(),oe!==null&&oe.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=L.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}F.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let _n=null;function vn(){bn.stop()}function yn(){bn.start()}let bn=new pp;function Sn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)M.pushLight(e),e.castShadow&&M.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?nt:tt;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&st.setFromMatrixPosition(e.matrixWorld).applyMatrix4(at);let i=St.update(e),a=e.material;a.visible&&j.push(e,i,a,n,st.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?nt:tt;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=St.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),st.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),st.copy(e.boundingSphere.center)),st.applyMatrix4(e.matrixWorld).applyMatrix4(at)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&j.push(e,i,c,n,st.z,s,t)}}else a.visible&&j.push(e,i,a,n,st.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Sn(i[e],t,n,r)}function Cn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;M.setupLightsView(n),rt===!0&&tn.setGlobalState(N.clippingPlanes,n),r&&I.viewport(he.copy(r)),i.length>0&&Tn(i,t,n),a.length>0&&Tn(a,t,n),o.length>0&&Tn(o,t,n),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function wn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[r.id]===void 0){let e=F.has(`EXT_color_buffer_half_float`)||F.has(`EXT_color_buffer_float`);M.state.transmissionRenderTarget[r.id]=new sr(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,ft.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xn.workingColorSpace})}let a=M.state.transmissionRenderTarget[r.id],o=r.viewport||he;a.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),u=N.getActiveCubeFace(),d=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(ve),(ye=N.getClearAlpha())<1&&N.setClearColor(0xffffff,.5),N.clear(),lt&&rn.render(n);let f=N.toneMapping;N.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),M.setupLightsView(r),rt===!0&&tn.setGlobalState(N.clippingPlanes,r),Tn(e,n,r),ht.updateMultisampleRenderTarget(a),ht.updateRenderTargetMipmap(a),F.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,En(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(ht.updateMultisampleRenderTarget(a),ht.updateRenderTargetMipmap(a))}N.setRenderTarget(s,u,d),N.setClearColor(ve,ye),p!==void 0&&(r.viewport=p),N.toneMapping=f}function Tn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&En(o,t,n,s,l,c)}}function En(e,t,n,r,i,a){oe!==null&&i.isNodeMaterial&&oe.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function er(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function tr(e,t,n){t.isScene!==!0&&(t=ct);let r=L.get(e),i=M.state.lights,a=M.state.shadowsArray,o=i.state.version,s=wt.getParameters(e,i.state,a,t,n,M.state.lightProbeGridArray),c=wt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=gt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,hn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return rr(e,s),d}else s.uniforms=wt.getUniforms(e),oe!==null&&e.isNodeMaterial&&oe.build(e,n,s),e.onBeforeCompile(s,N),d=wt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=tn.uniform),rr(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=er(M.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function nr(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=a_.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function rr(e,t){let n=L.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function ir(e){let t=L.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ft.textureFormatReadable(e.format),t.__typeReadable=ft.textureTypeReadable(e.type)),t}bn.setAnimationLoop(function(e){_n&&_n(e)}),typeof self<`u`&&bn.setContext(self),this.setAnimationLoop=function(e){_n=e,fn.setAnimationLoop(e),e===null?bn.stop():bn.start()},fn.addEventListener(`sessionstart`,vn),fn.addEventListener(`sessionend`,yn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){R(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ae===!0)return;oe!==null&&oe.renderStart(e,t);let n=fn.enabled===!0&&fn.isPresenting===!0,r=ie!==null&&(fe===null||n)&&ie.begin(N,fe);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),fn.enabled===!0&&fn.isPresenting===!0&&(ie===null||ie.isCompositing()===!1)&&(fn.cameraAutoUpdate===!0&&fn.updateCamera(t),t=fn.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,fe),M=en.get(e,re.length),M.init(t),M.state.textureUnits=ht.getTextureUnits(),re.push(M),at.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?nt.setFromArrayCamera(t):tt.setFromProjectionMatrix(at,vt,t.reversedDepth),it=this.localClippingEnabled,rt=tn.init(this.clippingPlanes,it),j=Et.get(e,ne.length),j.init(),ne.push(j),this.info.render.frame++,fn.enabled===!0&&fn.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&Sn(e,t,-1/0,N.sortObjects)}Sn(e,t,0,N.sortObjects),j.finish(),oe!==null&&oe.updateLights(M.state.lightsArray),N.sortObjects===!0&&j.sort(Ce,we),(lt=fn.enabled===!1||fn.isPresenting===!1||fn.hasDepthSensing()===!1)&&rn.addToRenderList(j,e),this.info.autoReset===!0&&this.info.reset(),rt===!0&&tn.beginShadows();let i=M.state.shadowsArray;if(nn.render(i,e,t),rt===!0&&tn.endShadows(),(r&&ie.hasRenderPass())===!1){let n=j.opaque,r=j.transmissive;if(M.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)wn(n,r,e,i[t]);lt&&rn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Cn(j,e,n,n.viewport)}}else r.length>0&&wn(n,r,e,t),lt&&rn.render(e),Cn(j,e,t)}fe!==null&&de===0&&(ht.updateMultisampleRenderTarget(fe),ht.updateRenderTargetMipmap(fe)),r&&ie.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),ln.resetDefaultState(),pe=-1,me=null,re.pop(),re.length>0?(M=re[re.length-1],ht.setTextureUnits(M.state.textureUnits),rt===!0&&tn.setGlobalState(N.clippingPlanes,M.state.camera)):M=null,ne.pop(),j=ne.length>0?ne[ne.length-1]:null,oe!==null&&oe.renderEnd()},this.getActiveCubeFace=function(){return ue},this.getActiveMipmapLevel=function(){return de},this.getRenderTarget=function(){return fe},this.setRenderTargetTextures=function(e,t,n){let r=L.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),L.get(e.texture).__webglTexture=t,L.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=L.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){fe=e,ue=t,de=n;let r=null,i=!1,a=!1;if(e){let o=L.get(e);if(o.__useDefaultFramebuffer!==void 0){I.bindFramebuffer(P.FRAMEBUFFER,o.__webglFramebuffer),he.copy(e.viewport),ge.copy(e.scissor),_e=e.scissorTest,I.viewport(he),I.scissor(ge),I.setScissorTest(_e),pe=-1;return}if(o.__webglFramebuffer===void 0)ht.setupRenderTarget(e);else if(o.__hasExternalTextures)ht.rebindTextures(e,L.get(e.texture).__webglTexture,L.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&L.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);ht.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=L.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&ht.useMultisampledRTT(e)===!1?L.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,he.copy(e.viewport),ge.copy(e.scissor),_e=e.scissorTest}else he.copy(Te).multiplyScalar(Se).round(),ge.copy(Ee).multiplyScalar(Se).round(),_e=et;if(n!==0&&(r=se),I.bindFramebuffer(P.FRAMEBUFFER,r)&&I.drawBuffers(e,r),I.viewport(he),I.scissor(ge),I.setScissorTest(_e),i){let r=L.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=L.get(e.textures[r]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=L.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,t.__webglTexture,n)}pe=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=I.getBoundFramebuffer(P.READ_FRAMEBUFFER);I.bindFramebuffer(P.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let u=ir(o);if(u.__formatReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&P.readPixels(t,n,r,i,cn.convert(c),cn.convert(l),a)}finally{I.bindFramebuffer(P.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=I.getBoundFramebuffer(P.READ_FRAMEBUFFER);I.bindFramebuffer(P.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let f=ir(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.bufferData(P.PIXEL_PACK_BUFFER,a.byteLength,P.STREAM_READ),P.readPixels(t,n,r,i,cn.convert(u),cn.convert(d),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),I.bindFramebuffer(P.READ_FRAMEBUFFER,o);let m=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(P,m,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,a),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(p),P.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;ht.setTexture2D(e,0),I.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,n,0,0,o,s,i,a),I.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=cn.convert(t.format),_=cn.convert(t.type),v;t.isData3DTexture?(ht.setTexture3D(t,0),v=P.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(ht.setTexture2DArray(t,0),v=P.TEXTURE_2D_ARRAY):(ht.setTexture2D(t,0),v=P.TEXTURE_2D),I.activeTexture(P.TEXTURE0),I.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,t.flipY),I.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),I.pixelStorei(P.UNPACK_ALIGNMENT,t.unpackAlignment);let y=I.getParameter(P.UNPACK_ROW_LENGTH),b=I.getParameter(P.UNPACK_IMAGE_HEIGHT),x=I.getParameter(P.UNPACK_SKIP_PIXELS),S=I.getParameter(P.UNPACK_SKIP_ROWS),C=I.getParameter(P.UNPACK_SKIP_IMAGES);I.pixelStorei(P.UNPACK_ROW_LENGTH,h.width),I.pixelStorei(P.UNPACK_IMAGE_HEIGHT,h.height),I.pixelStorei(P.UNPACK_SKIP_PIXELS,l),I.pixelStorei(P.UNPACK_SKIP_ROWS,u),I.pixelStorei(P.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=L.get(e),r=L.get(t),h=L.get(n.__renderTarget),g=L.get(r.__renderTarget);I.bindFramebuffer(P.READ_FRAMEBUFFER,h.__webglFramebuffer),I.bindFramebuffer(P.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,L.get(e).__webglTexture,i,d+n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,L.get(t).__webglTexture,a,m+n)),P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.DEPTH_BUFFER_BIT,P.NEAREST);I.bindFramebuffer(P.READ_FRAMEBUFFER,null),I.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||L.has(e)){let n=L.get(e),r=L.get(t);I.bindFramebuffer(P.READ_FRAMEBUFFER,ce),I.bindFramebuffer(P.DRAW_FRAMEBUFFER,le);for(let e=0;e<c;e++)w?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,n.__webglTexture,i),T?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r.__webglTexture,a),i===0?T?P.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):P.copyTexSubImage2D(v,a,f,p,l,u,o,s):P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.COLOR_BUFFER_BIT,P.NEAREST);I.bindFramebuffer(P.READ_FRAMEBUFFER,null),I.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?P.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h);I.pixelStorei(P.UNPACK_ROW_LENGTH,y),I.pixelStorei(P.UNPACK_IMAGE_HEIGHT,b),I.pixelStorei(P.UNPACK_SKIP_PIXELS,x),I.pixelStorei(P.UNPACK_SKIP_ROWS,S),I.pixelStorei(P.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&P.generateMipmap(v),I.unbindTexture()},this.initRenderTarget=function(e){L.get(e).__webglFramebuffer===void 0&&ht.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?ht.setTextureCube(e,0):e.isData3DTexture?ht.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?ht.setTexture2DArray(e,0):ht.setTexture2D(e,0),I.unbindTexture()},this.resetState=function(){ue=0,de=0,fe=null,I.reset(),ln.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return vt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=xn._getDrawingBufferColorSpace(e),t.unpackColorSpace=xn._getUnpackColorSpace()}},W={sky:0xc3cbcc,cloud:0xd3d9d9,hill:0x9fae9f,hillFar:0xb0bbb4,road:7173239,damp:6844531,line:0xe4e4dc,kerb:0xa9aca6,pavement:0xb4b5ae,grass:8230240,grassDark:7177555,hedge:5204806,hedgeLight:6126160,trunk:7035464,signRed:`#c8202b`,signWhite:`#f6f5ef`,signBlack:`#1d1f20`,signPole:9410198,duck:{body:9069892,breast:0xa47c55,wing:7689016,wingTip:5585705,edge:0xc9a77c,head:9924941,cap:7163706,rump:0xd9c29c,flash:3894456,flashEdge:0xf3f0e6,bill:0xd8932f,leg:0xdf8a2c,eye:1512207},car:{paint:6267827,paintDark:5016217,trim:3422524,glass:0xbfd6da,tyre:2500907,hub:0xc9cecd,lamp:0xf5efd8,seat:4869973},person:{skin:0xe0b08e,jumper:0xb8a04a,hair:7033922,trousers:5069419}},u0={hatchback:[494,622],rider:[587,740],fourByFour:[392,494],van:[349,440],bus:[262,330],lorry:[185,233,277],policeCar:[523,659],ambulance:[370,466],fireEngine:[208,262,311]},d0={policeCar:{notes:[880,1175],each:.17},ambulance:{notes:[659,494],each:.5},fireEngine:{notes:[330,247],each:.95}},f0=.78,p0=class{ctx;master;smashBus;engine;wail;drooping=0;air;noise;muted=!1;constructor(e){this.ctx=e;let t=e.createDynamicsCompressor();t.threshold.value=-10,t.ratio.value=5,t.attack.value=.002,t.release.value=.12,this.master=e.createGain(),this.master.gain.value=f0,this.master.connect(t).connect(e.destination),this.noise=e.createBuffer(1,e.sampleRate,e.sampleRate);let n=this.noise.getChannelData(0),r=1;for(let e=0;e<n.length;e++)r=r*16807%0x7fffffff,n[e]=r/0x7fffffff*2-1;this.smashBus=this.newBus(),this.air=e.createGain(),this.air.gain.value=0;let i=e.createBufferSource(),a=e.createBiquadFilter();i.buffer=this.noise,i.loop=!0,a.type=`lowpass`,a.frequency.value=480,i.connect(a).connect(this.air).connect(this.master),i.start(),this.startEngine(),this.startSiren()}newBus(){let e=this.ctx.createGain();return e.connect(this.master),e}setMuted(e){this.muted=e,this.master.gain.setTargetAtTime(e?0:f0,this.ctx.currentTime,.01)}cut(){let e=this.smashBus;e.gain.setTargetAtTime(0,this.ctx.currentTime,.02),setTimeout(()=>e.disconnect(),200),this.smashBus=this.newBus()}drive(e,t=1){let n=this.ctx.currentTime,{gain:r,a:i,b:a}=this.engine;if(e===null){r.gain.setTargetAtTime(0,n,.025);for(let e of[i,a])e.frequency.setTargetAtTime(60,n,.05)}else r.gain.setTargetAtTime(.2/(1+e/5),n,.04),i.frequency.setTargetAtTime(118*t,n,.03),a.frequency.setTargetAtTime(177*t,n,.03)}siren(e,t=0,n=0){let r=this.ctx.currentTime,{gain:i,o:a}=this.wail,o=e&&d0[e];r<this.drooping||(i.gain.setTargetAtTime(o?.055/(1+t/16):0,r,.06),o&&(this.wail.pan.pan.setTargetAtTime(n,r,.05),a.frequency.setTargetAtTime(o.notes[Math.floor(r/o.each)%2],r,.012)))}droop(){let e=this.ctx.currentTime,{gain:t,o:n}=this.wail,r=n.frequency.value;this.drooping=e+.46,t.gain.cancelScheduledValues(e),t.gain.setValueAtTime(.05,e),t.gain.setValueAtTime(.05,e+.2),t.gain.linearRampToValueAtTime(0,e+.44),n.frequency.cancelScheduledValues(e),n.frequency.setValueAtTime(r,e),n.frequency.exponentialRampToValueAtTime(r*.3,e+.44)}startSiren(){let e=this.ctx,t=e.createGain(),n=e.createStereoPanner(),r=e.createBiquadFilter(),i=e.createOscillator();t.gain.value=0,r.type=`lowpass`,r.frequency.value=1700,i.type=`square`,i.frequency.value=600,i.connect(r).connect(t).connect(n).connect(this.master),i.start(),this.wail={gain:t,pan:n,o:i}}setAir(e){this.air.gain.setTargetAtTime(.05*e,this.ctx.currentTime,.06)}startEngine(){let e=this.ctx,t=e.createGain(),n=e.createGain(),r=e.createOscillator(),i=e.createGain(),a=e.createBiquadFilter();t.gain.value=0,n.gain.value=.7,i.gain.value=.3,r.frequency.value=23,a.type=`lowpass`,a.frequency.value=900,r.connect(i).connect(n.gain),r.start();let[o,s]=[118,177].map((t,n)=>{let r=e.createOscillator();return r.type=n?`square`:`sawtooth`,r.frequency.value=t,r.connect(a),r.start(),r});a.connect(n).connect(t).connect(this.master),this.engine={gain:t,a:o,b:s}}play(e,t=1,n=0,r=this.ctx.currentTime,i=1){let a=this.ctx,o=a.createGain(),s=a.createStereoPanner();o.gain.value=t,s.pan.value=Math.max(-.7,Math.min(.7,n)),o.connect(s).connect(this.smashBus);let c=Math.max(r,a.currentTime);switch(e){case`contact`:this.thump(o,c,230,80,.16,.9),this.hiss(o,c,900,.7,.05,.5),this.ring(o,c,240,.09,.4);break;case`door`:this.ring(o,c,330,.2,.55),this.hiss(o,c,2e3,.8,.04,.45),this.thump(o,c,260,150,.07,.5),this.ring(o,c+.15,350,.09,.2);break;case`bonnet`:this.sheet(o,c,210,.5,.5),this.hiss(o,c,1500,.8,.04,.35);break;case`panel`:this.ring(o,c,250,.24,.5),this.hiss(o,c,1300,.7,.06,.45);break;case`nose`:this.thump(o,c,240,100,.12,.8),this.ring(o,c,185,.18,.45),this.hiss(o,c,800,.7,.07,.5);break;case`bumper`:for(let[e,t]of[[0,.6],[.09,.3],[.15,.15]])this.hiss(o,c+e,1e3,3,.05,t),this.thump(o,c+e,460,380,.05,t*.6);break;case`glass`:[2350,3120,4180,2790,5200].forEach((e,t)=>this.tone(o,c+t*.032,e,.14,.14));break;case`tyre`:for(let[e,t]of[[0,.7],[.14,.35]])this.thump(o,c+e,210,330,.09,t);break;case`roof`:this.sheet(o,c,160,.55,.6),this.thump(o,c,230,95,.16,.8),this.hiss(o,c,1100,.7,.06,.45);break;case`chassis`:this.thump(o,c,200,85,.16,.9),this.hiss(o,c,600,.8,.08,.4),this.ring(o,c+.05,420,.06,.15);break;case`skid`:this.sweep(o,c,1500,600,.38,.3,4);break;case`roll`:for(let e=0;e<9;e++)this.hiss(o,c+.68*(e/9)**.85,480,1.5,.05,.2);break;case`wobble`:for(let e=0;e<7;e++)this.ring(o,c+.4*(1-(1-e/7)**1.7),540+e*18,.03,.13+e*.02);break;case`lastWheel`:this.thump(o,c,330,170,.1,.9),this.tone(o,c,742,.75,.4),this.tone(o,c,1187,.5,.2),this.tone(o,c,2010,.22,.1),this.thump(o,c+.16,300,220,.05,.25),this.tone(o,c+.16,742,.3,.1);break;case`creak`:{let e=a.createOscillator(),t=a.createBiquadFilter(),n=a.createGain();e.type=`sawtooth`,t.type=`bandpass`,t.frequency.value=1150,t.Q.value=5,e.frequency.setValueAtTime(95,c),e.frequency.linearRampToValueAtTime(150,c+.2),e.frequency.linearRampToValueAtTime(80,c+.38),n.gain.setValueAtTime(0,c),n.gain.linearRampToValueAtTime(.7,c+.05),n.gain.linearRampToValueAtTime(0,c+.38),e.connect(t).connect(n).connect(o),e.start(c),e.stop(c+.4);break}case`lastRoof`:this.thump(o,c,280,120,.2,1),this.tone(o,c,196,.8,.5),this.tone(o,c,311,.55,.28),this.tone(o,c,523,.3,.12),this.thump(o,c+.15,260,200,.05,.25),this.thump(o,c+.28,260,210,.04,.13);break;case`sweep`:this.sweep(o,c,500,1300,.6,.25,1);break;case`contactClang`:this.thump(o,c,220,80,.16,.9),this.tone(o,c,523,.3,.3),this.tone(o,c,1319,.2,.15),this.hiss(o,c,700,.7,.05,.5);break;case`contactSlab`:this.thump(o,c,200,70,.2,1),this.sheet(o,c,150,.3,.5),this.hiss(o,c,700,.7,.06,.5);break;case`contactCoach`:this.thump(o,c,190,65,.22,1),this.hiss(o,c,500,.6,.1,.7),this.tone(o,c+.03,2637,.12,.08),this.tone(o,c+.05,3520,.12,.06);break;case`contactLorry`:this.thump(o,c,180,55,.28,1),this.ring(o,c,155,.2,.6),this.hiss(o,c,420,.6,.12,.8);break;case`contactPolice`:this.thump(o,c,235,85,.15,.9),this.hiss(o,c,1e3,.7,.05,.5),this.ring(o,c,300,.1,.4),this.ring(o,c+.05,720,.05,.2);break;case`contactAmbulance`:this.thump(o,c,205,72,.19,1),this.sheet(o,c,165,.25,.4);for(let[e,t]of[[.03,2093],[.06,2637],[.1,2349]])this.tone(o,c+e,t,.09,.09);break;case`contactFire`:this.thump(o,c,180,55,.27,1),this.hiss(o,c,420,.6,.12,.7);for(let e=0;e<4;e++)this.ring(o,c+.03+e*.03,700+e%2*130,.06,.25-e*.04);break;case`tired`:{let e=a.createOscillator(),t=a.createGain(),n=a.createBiquadFilter();e.type=`square`,n.type=`lowpass`,n.frequency.value=900,e.frequency.setValueAtTime(247,c),e.frequency.exponentialRampToValueAtTime(165,c+.24),t.gain.setValueAtTime(0,c),t.gain.linearRampToValueAtTime(.4,c+.03),t.gain.linearRampToValueAtTime(0,c+.25),e.connect(n).connect(t).connect(o),e.start(c),e.stop(c+.27);break}case`lastCat`:this.thump(o,c,230,110,.13,.8),this.hiss(o,c,420,.6,.08,.3),this.tone(o,c+.2,3136,.5,.22),this.tone(o,c+.2,6272,.2,.05);break;case`tube`:this.tone(o,c,587,.45,.35),this.tone(o,c,1480,.3,.18),this.tone(o,c,2793,.15,.1),this.thump(o,c,260,150,.06,.5),this.tone(o,c+.11,587,.2,.15);break;case`can`:this.ring(o,c,610,.12,.5),this.ring(o,c+.1,660,.08,.25),this.sweep(o,c+.02,500,900,.16,.25,6);break;case`plastic`:this.thump(o,c,340,210,.13,.9),this.thump(o,c+.02,510,330,.09,.4),this.thump(o,c+.15,380,260,.07,.3);break;case`pop`:this.thump(o,c,260,720,.07,.8),this.hiss(o,c+.05,1600,2,.03,.25);break;case`heavy`:this.thump(o,c,210,75,.2,1),this.sheet(o,c,128,.4,.55),this.hiss(o,c,700,.7,.08,.5);break;case`thunk`:this.thump(o,c,230,130,.09,.9),this.hiss(o,c,900,.8,.04,.4),this.thump(o,c+.14,230,160,.05,.3);break;case`bigTyre`:for(let[e,t]of[[0,.8],[.15,.4],[.25,.2]])this.thump(o,c+e,160,235,.11,t);break;case`lastTyre`:this.thump(o,c,250,105,.18,1),this.thump(o,c+.02,180,320,.2,.5),this.tone(o,c,440,.4,.22),this.tone(o,c,698,.25,.1),this.thump(o,c+.19,170,260,.1,.4),this.thump(o,c+.32,180,240,.07,.2);break;case`lastKayak`:this.thump(o,c,330,185,.22,1),this.tone(o,c,233,.35,.4),this.tone(o,c,466,.2,.18),this.hiss(o,c,900,1,.05,.4),this.thump(o,c+.17,390,250,.12,.45),this.thump(o,c+.29,420,290,.08,.22);break;case`slab`:this.hiss(o,c,380,.5,.14,.55),this.sheet(o,c,105,.5,.6),this.thump(o,c,190,80,.14,.55);break;case`ladder`:for(let e=0;e<7;e++)this.ring(o,c+e*.034,820+e*5%7*70,.07,.4-e*.03);this.sheet(o,c,120,.4,.5);break;case`lastLadder`:this.thump(o,c,230,90,.2,1),this.sheet(o,c,110,.5,.6);for(let e=0;e<9;e++)this.ring(o,c+.05+.4*(e/9)**1.4,940-e*40,.06,.4-e*.03);break;case`lastDoor`:this.hiss(o,c,420,.5,.12,.6),this.thump(o,c,240,100,.16,.85),this.sheet(o,c,165,.7,.7),this.tone(o,c+.12,1568,.12,.12);break;case`coach`:this.thump(o,c,180,80,.16,.7),this.ring(o,c,175,.32,.55),this.hiss(o,c,1e3,.6,.08,.45);for(let e=0;e<4;e++)this.tone(o,c+.03+e*.028,2300+e*330,.07,.06);break;case`bell`:this.thump(o,c,190,80,.18,.8),this.ding(o,c+.04,.3);break;case`slideOff`:this.sweep(o,c,700,340,.24,.5,2),this.sweep(o,c,1500,900,.22,.3,9);break;case`lastBell`:this.thump(o,c,210,70,.24,1),this.ring(o,c,150,.3,.5),this.hiss(o,c,500,.6,.1,.6),this.ding(o,c+.13,.5),this.ding(o,c+.3,.4);break;case`thud`:this.thump(o,c,250*i,110*i,.13,1),this.hiss(o,c,620*i,.6,.07,.7),this.tone(o,c,310*i,.12,.2);break;case`squeak`:this.sweep(o,c,1500,1050,.34,2.2,20),this.sweep(o,c+.42,1350,1e3,.2,1.6,20);break;case`bonk`:this.tone(o,c,415,.32,.5),this.tone(o,c,668,.18,.25),this.thump(o,c,420,240,.09,1);break;case`splash`:this.hiss(o,c,1300,.5,.3,.8);for(let[e,t]of[[.14,900],[.24,1250],[.33,1050]])this.thump(o,c+e,t,t*1.5,.03,.2);break;case`flutter`:for(let e=0;e<16;e++)this.hiss(o,c+.9*(e/16)**1.3,1900+e%4*350,1.2,.045,.55-e*.025);break;case`crunch`:for(let[e,t,n]of[[0,2600,1],[.035,1700,.8],[.07,3100,.6],[.12,1500,.45],[.15,2300,.3]])this.hiss(o,c+e,t,1.6,.028,n);this.thump(o,c,520,300,.05,.5);break;case`tick`:this.tone(o,c,2350*i,.035,.5),this.tone(o,c,3500*i,.02,.3),this.hiss(o,c,4200,3,.012,.4);break;case`paper`:this.hiss(o,c,1500*i,.7,.05,1),this.thump(o,c,380*i,190*i,.06,.7);break;case`ding`:this.ding(o,c,.6);break;case`lastWall`:this.hiss(o,c,330,.4,.22,1),this.thump(o,c,200,65,.26,1),this.sheet(o,c,98,.6,.7),this.ding(o,c+.24,.3);break;case`bin`:this.thump(o,c,280,160,.16,.95),this.thump(o,c+.01,420,300,.1,.4);for(let e=1;e<5;e++)this.thump(o,c+e*.065,270-e*8,190,.05,.34-e*.06),this.hiss(o,c+e*.065,600,1.5,.04,.2-e*.03);break;case`lid`:this.thump(o,c,420,300,.09,.7),this.hiss(o,c,1100,1,.04,.4),this.thump(o,c+.1,440,340,.06,.3);break;case`hydraulic`:this.sweep(o,c,3800,1200,.22,.5,.8),this.thump(o,c,170,75,.18,.8);break;case`beacon`:this.heavyPlastic(o,c),this.tone(o,c+.06,880,.12,.18),this.tone(o,c+.18,660,.16,.18);break;case`lastLid`:this.thump(o,c,400,260,.1,1),this.hiss(o,c,1e3,1,.05,.5);for(let e=0;e<11;e++){let t=c+.12+.42*(1-(1-e/11)**1.9);this.thump(o,t,430+e*14,350+e*12,.035,.5-e*.035)}this.thump(o,c+.56,330,220,.08,.6);break;case`contactMoped`:this.thump(o,c,280,110,.12,.85),this.ring(o,c,420,.12,.45),this.hiss(o,c,1200,.8,.04,.4),this.tone(o,c+.02,1975,.35,.12);break;case`tinny`:this.ring(o,c,540,.13,.55),this.hiss(o,c,2300,.9,.03,.35),this.ring(o,c+.1,580,.06,.2);break;case`twang`:for(let[e,t]of[[0,.5],[.12,.25],[.2,.12]])this.tone(o,c+e,880,.3,t),this.tone(o,c+e,2217,.15,t*.4);this.thump(o,c,300,200,.05,.4);break;case`smallTyre`:for(let[e,t]of[[0,.7],[.11,.35],[.19,.18]])this.thump(o,c+e,290,440,.07,t);break;case`cardboard`:this.hiss(o,c,520,.7,.08,.9),this.thump(o,c,210,150,.09,.8),this.hiss(o,c+.09,700,.9,.05,.35);break;case`splat`:this.hiss(o,c,700,.5,.13,1),this.thump(o,c,250,90,.14,1),this.sweep(o,c+.02,1700,420,.24,.7,2.5);for(let[e,t]of[[.15,520],[.21,640],[.3,480]])this.thump(o,c+e,t,t*1.6,.035,.22);break;case`squeal`:{let e=a.createOscillator(),t=a.createGain(),n=a.createOscillator(),r=a.createGain(),i=a.createBiquadFilter();e.type=`triangle`,e.frequency.setValueAtTime(980,c),e.frequency.linearRampToValueAtTime(1180,c+.5),e.frequency.exponentialRampToValueAtTime(430,c+1.7),n.frequency.setValueAtTime(9,c),n.frequency.linearRampToValueAtTime(26,c+1.7),r.gain.value=55,n.connect(r).connect(e.frequency),i.type=`bandpass`,i.frequency.value=1e3,i.Q.value=1.2,t.gain.setValueAtTime(5e-4,c),t.gain.linearRampToValueAtTime(.32,c+.12),t.gain.setValueAtTime(.32,c+1.4),t.gain.linearRampToValueAtTime(5e-4,c+1.72),e.connect(i).connect(t).connect(o),e.start(c),e.stop(c+1.75),n.start(c),n.stop(c+1.75);break}case`flop`:this.thump(o,c,220,110,.12,.7),this.hiss(o,c,450,.6,.09,.5);break;case`wipe`:this.sweep(o,c,600,1500,.7,.9,2),this.sweep(o,c+.1,1250,2100,.55,3,18),this.thump(o,c+.72,260,190,.06,.4);break;case`slap`:this.hiss(o,c,900,.6,.07,1),this.thump(o,c,330,140,.11,1),this.sweep(o,c+.03,1300,500,.14,.4,2.5),this.thump(o,c+.16,420,620,.04,.2);break;case`launch`:this.sweep(o,c,500,2400,.22,.5,3);break;case`whistle`:{let e=a.createOscillator(),t=a.createGain();e.frequency.setValueAtTime(1500,c),e.frequency.exponentialRampToValueAtTime(700,c+.16),t.gain.setValueAtTime(5e-4,c),t.gain.linearRampToValueAtTime(.35,c+.05),t.gain.linearRampToValueAtTime(5e-4,c+.16),e.connect(t).connect(o),e.start(c),e.stop(c+.18);break}case`quack`:this.quack(o,c,1,.13);break;case`bigQuack`:this.quack(o,c,.85,.34);break;case`squawk`:this.quack(o,c,1.5,.09),this.quack(o,c+.1,1.75,.09),this.quack(o,c+.2,1.35,.16);break;case`peck`:this.thump(o,c,760,980,.04,.5),this.hiss(o,c,2600,2,.02,.2);break;case`swish`:this.sweep(o,c,500,1100,.13,.35,1.2);break;case`finish`:[392,523,659,784].forEach((e,t)=>{this.tone(o,c+t*.12,e,.5,.3),this.tone(o,c+t*.12,e*2,.3,.1)}),this.quack(o,c+.62,1,.3);break;case`step`:this.hiss(o,c,750,1,.03,.5)}}horn(e,t){let n=this.ctx,r=n.currentTime,i=n.createGain(),a=n.createBiquadFilter(),o=n.createStereoPanner(),s=e===`lorry`||e===`fireEngine`?.75:e===`bus`?.6:.4;a.type=`lowpass`,a.frequency.value=1500,o.pan.value=t,i.gain.setValueAtTime(0,r),i.gain.linearRampToValueAtTime(.11,r+.03),i.gain.setValueAtTime(.11,r+s-.08),i.gain.linearRampToValueAtTime(0,r+s);for(let t of u0[e]){let e=n.createOscillator();e.type=`sawtooth`,e.frequency.value=t,e.connect(a),e.start(r),e.stop(r+s)}a.connect(i).connect(o).connect(this.master)}ding(e,t,n){this.tone(e,t,1760,.55,n),this.tone(e,t,4752,.25,n*.35),this.tone(e,t,3520,.3,n*.2)}heavyPlastic(e,t){this.thump(e,t,210,85,.18,.9),this.sheet(e,t,140,.3,.4),this.hiss(e,t,800,.7,.07,.4)}quack(e,t,n,r){let i=this.ctx,a=i.createOscillator(),o=i.createGain();a.type=`sawtooth`,a.frequency.setValueAtTime(250*n,t),a.frequency.linearRampToValueAtTime(290*n,t+r*.25),a.frequency.linearRampToValueAtTime(185*n,t+r),o.gain.setValueAtTime(0,t),o.gain.linearRampToValueAtTime(1,t+.012),o.gain.setValueAtTime(1,t+r*.55),o.gain.linearRampToValueAtTime(0,t+r);for(let[e,t,r]of[[1050,6,2.6],[2250,7,1.3]]){let s=i.createBiquadFilter(),c=i.createGain();s.type=`bandpass`,s.frequency.value=e*(.9+n*.1),s.Q.value=t,c.gain.value=r,a.connect(s).connect(c).connect(o)}o.connect(e),a.start(t),a.stop(t+r+.02)}tone(e,t,n,r,i){let a=this.ctx.createOscillator(),o=this.ctx.createGain();a.frequency.value=n,o.gain.setValueAtTime(i,t),o.gain.exponentialRampToValueAtTime(5e-4,t+r),a.connect(o).connect(e),a.start(t),a.stop(t+r+.02)}ring(e,t,n,r,i){[1,1.47,2.09,2.76,4.07].forEach((a,o)=>this.tone(e,t,n*a,r/(1+o*.35),i*.6/(1+o*.6)))}sheet(e,t,n,r,i){let a=this.ctx.createGain(),o=this.ctx.createOscillator(),s=this.ctx.createGain();a.gain.value=.65,s.gain.value=.35,o.frequency.setValueAtTime(17,t),o.frequency.linearRampToValueAtTime(9,t+r),o.connect(s).connect(a.gain),a.connect(e),o.start(t),o.stop(t+r+.05),this.ring(a,t,n,r,i)}thump(e,t,n,r,i,a){let o=this.ctx.createOscillator(),s=this.ctx.createGain();o.type=`triangle`,o.frequency.setValueAtTime(n,t),o.frequency.exponentialRampToValueAtTime(r,t+i),s.gain.setValueAtTime(a,t),s.gain.exponentialRampToValueAtTime(5e-4,t+i),o.connect(s).connect(e),o.start(t),o.stop(t+i+.02)}hiss(e,t,n,r,i,a){let o=this.ctx.createBufferSource(),s=this.ctx.createBiquadFilter(),c=this.ctx.createGain();o.buffer=this.noise,s.type=`bandpass`,s.frequency.value=n,s.Q.value=r,c.gain.setValueAtTime(a,t),c.gain.exponentialRampToValueAtTime(5e-4,t+i),o.connect(s).connect(c).connect(e),o.start(t,n%700/1e3),o.stop(t+i+.02)}sweep(e,t,n,r,i,a,o){let s=this.ctx.createBufferSource(),c=this.ctx.createBiquadFilter(),l=this.ctx.createGain();s.buffer=this.noise,c.type=`bandpass`,c.Q.value=o,c.frequency.setValueAtTime(n,t),c.frequency.exponentialRampToValueAtTime(r,t+i),l.gain.setValueAtTime(5e-4,t),l.gain.linearRampToValueAtTime(a,t+i*.2),l.gain.exponentialRampToValueAtTime(5e-4,t+i),s.connect(c).connect(l).connect(e),s.start(t),s.stop(t+i+.02)}},G={name:`Ducks Crossing`,start:`Tap to cross`,sign:`Ducks crossing`,numberPlate:`HA7 CH`,vehicles:{hatchback:`cars`,rider:`delivery riders`,fourByFour:`4x4s`,van:`vans`,bus:`buses`,lorry:`bin lorries`,policeCar:`police cars`,ambulance:`ambulances`,fireEngine:`fire engines`},driving:{hatchback:`in a hatchback`,rider:`on a delivery moped`,fourByFour:`in a 4x4`,van:`in a van`,bus:`in a double-decker`,lorry:`in a bin lorry`,policeCar:`in a police car`,ambulance:`in an ambulance`,fireEngine:`in a fire engine`},formerly:{hatchback:`formerly of a hatchback`,rider:`formerly of a delivery moped`,fourByFour:`formerly of a 4x4`,van:`formerly of a van`,bus:`formerly of a double-decker`,lorry:`formerly of a bin lorry`,policeCar:`formerly of a police car`,ambulance:`formerly of an ambulance`,fireEngine:`formerly of a fire engine`},runOverBy:`by`,reportedBy:`Crossed safely. Reported by`,newDriver:`New driver`,driversMet:`Drivers met`,notMet:`Not met yet`,stillOut:e=>`${e} still out there`,meetAll:e=>`Meet all ${e}`,roads:{duckLane:{name:`Duck Lane`,traffic:`4x4s, vans, double-deckers`,fresh:`4x4s, vans, double-deckers`},highStreet:{name:`High Street`,traffic:`Delivery riders, bin lorries`,fresh:`delivery riders`},townHall:{name:`Town Hall`,traffic:`Police cars, fire engines`,fresh:`the emergency services`}},planned:[{name:`Coast Road`,traffic:`Caravans, ice cream vans`},{name:`The Roadworks`,traffic:`Cement mixers, diggers`},{name:`The Bypass`,traffic:`Car transporters`}],notices:{cleaner:`Window cleaning suspended`,postie:`Post delayed`,builders:`Tea break extended`,queue:`No service`},settings:`Settings`,on:`On`,off:`Off`,switches:{sound:`Sound`,vibration:`Vibration`,zoom:`Camera zoom`},difficulty:`Difficulty`,fromNextRoad:`From the next road`,hard:{sunday:`Easy`,weekday:`Normal`,rushHour:`Hard`},traffic:{sunday:`Sunday`,weekday:`Weekday`,rushHour:`Rush hour`},means:{sunday:`Slower traffic`,weekday:`Normal traffic`,rushHour:`Faster traffic, and more of it`},spareDucks:e=>`${e} spare ducks`,clearBest:`Clear best score`,sureClear:`Clear them all?`,forget:`Start from scratch`,sureForget:`Forget everything?`,lessons:{stay:`Stay in its way. It will stop.`,again:`Vehicle stopped. Do that again.`,dodge:`Lights flashing: too big. Move over.`},standInFront:`Stand in front`,tooBig:`Too big: move over`,howTo:`How to cross`,walksItself:`The duck walks by itself.`,understood:`Understood`,breadDoes:`One size bigger`,slowDoes:`Slows traffic`,swipeLeft:`Tap or swipe`,swipeRight:`Tap or swipe`,whenFull:`Tap here when yellow`,paused:`Stop`,pause:`Pause`,carryOn:`Go`,startAgain:`Start again`,leave:`Leave the road`,choose:`Choose a road`,close:`Close`,shut:`Not open yet`,home:`Home`,fresh:e=>`New: ${e}`,diversion:`Diversion to the next road`,allOpen:`All roads open`,grown:e=>`Weight limit raised: ${e}`,painted:`DUCKLINGS`,swarmReady:`Tap DUCKLINGS to release them`,bread:`Bread: one size bigger`,slow:`Traffic slowed`,busStop:[`BUS`,`STOP`],slowSign:`SLOW`,pizza:`PIZZA`,busBack:`How's my driving?`,wardrobe:`Wardrobe`,ducksTab:`Ducks`,costumes:{roman:`Roman soldier`,viking:`Viking`,victorian:`Victorian`,fire:`Firefighter`,lollipop:`Lollipop person`,warden:`Traffic warden`,christmas:`Christmas`,halloween:`Halloween`,summer:`Summer`},items:{romanHelmet:`Roman helmet`,romanArmour:`Roman armour`,romanShield:`Roman shield`,fireHelmet:`Fire helmet`,fireJacket:`Fire jacket`,fireHose:`Fire hose`,santaHat:`Santa hat`,santaCoat:`Red coat`,santaSack:`Sack`,lollipopCap:`Peaked cap`,lollipopCoat:`Hi-vis coat`,lollipop:`Lollipop`,wardenCap:`Warden's cap`,wardenTabard:`Tabard`,wardenBook:`Ticket book`,victorianHat:`Top hat`,victorianWaistcoat:`Waistcoat`,victorianMonocle:`Monocle`,vikingHelmet:`Viking helmet`,vikingCloak:`Fur cloak`,vikingBoat:`Longboat`,witchHat:`Witch hat`,witchCape:`Cape`,witchBroom:`Broom`,sunHat:`Sun hat`,rubberRing:`Rubber ring`,sunglasses:`Sunglasses`,mallard:`Mallard`,tufted:`Tufted duck`,runner:`Runner duck`,eider:`Eider`,mandarin:`Mandarin`},issued:e=>`${e} issued.`,seeWardrobe:`See wardrobe.`,everything:`Everything`,toEarn:({count:e,what:t,during:n})=>(t===`seed`?`Eat ${e} seeds off the road`:t===`bread`?`Eat ${e} loaves`:t===`pickup`?`Take ${e} loaves or signs`:t===`swarm`?`Release ducklings ${e} times`:t===`slow`?`Take ${e} SLOW signs`:`Stop ${e.toLocaleString(`en-GB`)} ${t===`any`?`vehicles`:G.vehicles[t]}`)+(n?G.during[n]:``),during:{halloween:` in October`,summer:` in summer`},noEffect:`The original`,allDoubled:`full set, doubled.`,oneOfEach:`all three count double.`,perks:e=>{let t=e=>`${Math.round(e*100)}%`;return[e.lives&&`${e.lives} extra ${e.lives===1?`life`:`lives`}`,e.meter&&`ducklings fill ${t(e.meter)} faster`,e.ducklings&&`${e.ducklings} more ${e.ducklings===1?`duckling`:`ducklings`}`,e.safe&&`${e.safe}s more safety`,e.lane&&`lane changes ${t(e.lane)} faster`,e.points&&`${t(e.points)} more points`,e.seed&&`seed worth ${t(e.seed)} more`,e.roadSeed&&`road seed worth ${t(e.roadSeed)} more`,e.bread&&`bread ${t(e.bread)} sooner`,e.pickup&&`pickups last ${e.pickup}s longer`,e.bigPoints&&`${t(e.bigPoints)} more for vans and up`,e.carPoints&&`${t(e.carPoints)} more for cars`,e.wreckSeed&&`seed from wrecks worth ${t(e.wreckSeed)} more`,e.carSeed&&`seed from cars worth ${t(e.carSeed)} more`,e.breadTime&&`bread lasts ${e.breadTime}s longer`,e.slowTime&&`SLOW lasts ${e.slowTime}s longer`,e.slowOften&&`SLOW ${t(e.slowOften)} sooner`,e.horn&&`horns sound ${e.horn}s earlier`,e.ticket&&`every ${e.ticket>1?`fifth`:`tenth`} vehicle scores double`].filter(Boolean).join(`, `)},won:`Road closed.`,lost:`Run over.`,score:`Score`,best:`Best`,newBest:`New best`,previousBest:`Previous best`,smashed:`Vehicles stopped`,again:`Cross again`},m0={about:`Driver names for the end screens. All invented. The last one is always met last.`,drivers:`Ted Gantry.Phillipa Ironworks.Colin Bypass.Maureen Trellis.Keith Bollard.Sandra Contraflow.Nigel Dishcloth.Priya Roundabout.Barry Skirting.Glenda Forklift.Winston Layby.Doreen Gravel.Clive Underlay.Fatima Turnstile.Gordon Spatula.Beryl Hardshoulder.Derek Lampshade.Yvonne Tarmac.Trevor Cutlery.Imogen Scaffold.Malcolm Drainpipe.Mei Carpark.Rodney Casserole.Patricia Girder.Desmond Teacosy.Lorraine Viaduct.Howard Grouting.Agnes Loudly.Stuart Cardigan.Olwen Pipework.Graham Biscuit.Nadia Crossbeam.Bernard Custard.Tina Multistorey.Alan Wetwipe.Rosalind Plinth.Kwame Floorboard.Hilary Dustpan.Geoffrey Kneecap.Brenda Catflap.Ian Guttering.Constance Wheelbarrow.Raj Lawnmower.Norma Skip.Leonard Marmalade.Joyce Hinge.Terry Driftwood.Siobhan Cupboard.Roland Gearstick.Deborah Pantry.Kevin Obelisk.Marjorie Flange.Victor Handrail.Edna Turbine.Omar Stepladder.Pauline Kettle.Dennis Doorstop.Zainab Weatherproof.Frank Topsoil.Sheila Bunker.Hugo Paperclip.Wendy Concrete.Morris Handbrake.Abigail Trowel.Reginald Soup.Carol Crankshaft.Dev Parsnip.Mavis Allotment.Gary Windsock.Prudence Tarpaulin.Lionel Shed.Bronwen Aggregate.Eric Thermostat.Chidi Doorbell.Vera Loudhailer.Simon Halfpipe.Gwendoline Magnet.Russell Hatstand.Anita Coathanger.Percy Cement.Judith Overpass.Hamish Radiator.Noreen Flatpack.Bartholomew Van.Susan Colander.Alfie Toolbox.Dolores Cone.Tobias Gravy.Linda Junction.Cedric Plywood.Helga Umbrella.Martin Sandwichboard.Olive Ratchet.Quentin Mudflap.Ruth Escalator.Stanley Bucket.Ursula Breadbin.Walter Feature.Yusuf Greenhouse.Hugh Mann`.split(`.`)},h0=m0.drivers.at(-1),g0=m0.drivers.filter(e=>e!==h0),_0=m0.drivers.length,v0={lives:0,meter:0,safe:0,lane:0,seed:0,roadSeed:0,points:0,ducklings:0,bread:0,pickup:0,bigPoints:0,carPoints:0,wreckSeed:0,carSeed:0,breadTime:0,slowTime:0,slowOften:0,horn:0,ticket:0},y0={lives:3,meter:.3,safe:1.5,lane:.5,seed:.3,roadSeed:.3,points:.3,ducklings:3,bread:.5,pickup:3,bigPoints:.3,carPoints:.3,wreckSeed:.3,carSeed:.3,breadTime:4,slowTime:3,slowOften:.5,horn:1,ticket:2},b0=.3,x0=[`halloween`,`summer`],S0=[`roman`,`viking`,`victorian`,`fire`,`lollipop`,`warden`,`christmas`,`halloween`,`summer`],C0={romanHelmet:{costume:`roman`,slot:`head`,effect:`lives`,amount:1,needs:{what:`hatchback`,count:25}},romanArmour:{costume:`roman`,slot:`body`,effect:`meter`,amount:.1,needs:{what:`van`,count:25}},romanShield:{costume:`roman`,slot:`extra`,effect:`safe`,amount:.75,needs:{what:`any`,count:100}},fireHelmet:{costume:`fire`,slot:`head`,effect:`lives`,amount:1,needs:{what:`fourByFour`,count:80}},fireJacket:{costume:`fire`,slot:`body`,effect:`meter`,amount:.1,needs:{what:`rider`,count:48}},fireHose:{costume:`fire`,slot:`extra`,effect:`ducklings`,amount:1,needs:{what:`swarm`,count:20}},santaHat:{costume:`christmas`,slot:`head`,effect:`roadSeed`,amount:.1,needs:{what:`seed`,count:120}},santaCoat:{costume:`christmas`,slot:`body`,effect:`bread`,amount:.25,needs:{what:`bread`,count:2}},santaSack:{costume:`christmas`,slot:`extra`,effect:`pickup`,amount:1,needs:{what:`pickup`,count:10}},lollipopCap:{costume:`lollipop`,slot:`head`,effect:`slowTime`,amount:1,needs:{what:`slow`,count:11}},lollipopCoat:{costume:`lollipop`,slot:`body`,effect:`lives`,amount:1,needs:{what:`fourByFour`,count:160}},lollipop:{costume:`lollipop`,slot:`extra`,effect:`slowOften`,amount:.25,needs:{what:`slow`,count:22}},wardenCap:{costume:`warden`,slot:`head`,effect:`carPoints`,amount:.1,needs:{what:`hatchback`,count:230}},wardenTabard:{costume:`warden`,slot:`body`,effect:`carSeed`,amount:.1,needs:{what:`van`,count:240}},wardenBook:{costume:`warden`,slot:`extra`,effect:`ticket`,amount:1,needs:{what:`any`,count:1450}},victorianHat:{costume:`victorian`,slot:`head`,effect:`points`,amount:.1,needs:{what:`bus`,count:160}},victorianWaistcoat:{costume:`victorian`,slot:`body`,effect:`wreckSeed`,amount:.1,needs:{what:`lorry`,count:80}},victorianMonocle:{costume:`victorian`,slot:`extra`,effect:`horn`,amount:.5,needs:{what:`any`,count:1750}},vikingHelmet:{costume:`viking`,slot:`head`,effect:`bigPoints`,amount:.1,needs:{what:`van`,count:295}},vikingCloak:{costume:`viking`,slot:`body`,effect:`breadTime`,amount:2,needs:{what:`bread`,count:32}},vikingBoat:{costume:`viking`,slot:`extra`,effect:`ducklings`,amount:1,needs:{what:`swarm`,count:110}},witchHat:{costume:`halloween`,slot:`head`,effect:`slowTime`,amount:1,needs:{what:`slow`,count:6,during:`halloween`}},witchCape:{costume:`halloween`,slot:`body`,effect:`safe`,amount:.75,needs:{what:`van`,count:95,during:`halloween`}},witchBroom:{costume:`halloween`,slot:`extra`,effect:`lane`,amount:.1,needs:{what:`swarm`,count:32,during:`halloween`}},sunHat:{costume:`summer`,slot:`head`,effect:`roadSeed`,amount:.1,needs:{what:`hatchback`,count:120,during:`summer`}},rubberRing:{costume:`summer`,slot:`body`,effect:`lives`,amount:1,needs:{what:`bus`,count:95,during:`summer`}},sunglasses:{costume:`summer`,slot:`extra`,effect:`points`,amount:.1,needs:{what:`any`,count:920,during:`summer`}}},w0=Object.keys(C0),T0=e=>w0.filter(t=>C0[t].costume===e),E0={mallard:null,tufted:{effect:`seed`,amount:.1,needs:{what:`fourByFour`,count:32}},runner:{effect:`lane`,amount:.25,needs:{what:`rider`,count:24}},eider:{effect:`lives`,amount:1,needs:{what:`bus`,count:40}},mandarin:{effect:`points`,amount:.1,needs:{what:`lorry`,count:36}}},ev=Object.keys(E0);function tv(e,t){let n=t.getMonth()+1;return e===`christmas`?n===12||n===1&&t.getDate()<=5:e===`halloween`?n===10:e!==`summer`||n>=6&&n<=8}var nv=e=>e.length===3&&new Set(e.map(e=>C0[e].costume)).size===1;function rv(e,t=`mallard`){let n={...v0},r=nv(e)?2:1,i=({effect:e,amount:t},r)=>{n[e]=Math.min(y0[e],n[e]+t*r)};for(let t of e)i(C0[t],r);let a=E0[t];return a&&i(a,1),n}var iv={duckLane:{id:`duckLane`,length:102,scenery:`lane`,tutorial:!0,people:[],vehicles:[[`hatchback`],[`fourByFour`],[`van`],[`bus`]],from:[0,17,43,72],seed:[0,26,85,187],company:[[0,0],[10,.35],[43,.55]]},highStreet:{id:`highStreet`,length:130,scenery:`shops`,tutorial:!1,people:[`cleaner`,`postie`,`builders`,`queue`],vehicles:[[`rider`,`hatchback`],[`fourByFour`],[`van`],[`bus`],[`lorry`]],from:[0,13,34,65,96],seed:[0,27,88,189,319],company:[[0,0],[10,.35],[34,.55],[96,.7]]},townHall:{id:`townHall`,length:135,scenery:`civic`,tutorial:!1,people:[],vehicles:[[`hatchback`,`rider`],[`policeCar`,`policeCar`,`fourByFour`],[`ambulance`,`ambulance`,`van`],[`bus`],[`fireEngine`]],from:[0,12,32,62,92],seed:[0,26,87,190,326],company:[[0,0],[8,.45],[32,.6],[92,.75]]}},av=[`duckLane`,`highStreet`,`townHall`],ov=e=>av[av.indexOf(e)+1]??null,K={lane:{width:2},duck:{scale:[.72,1,1.35,1.72,2.1],titleHeadTurn:58},speed:{waddle:1.4,vehicle:11},steer:.15,grow:{swell:.07},hits:{spare:3,safe:1.5},power:{perSmash:.08,swarm:{ducklings:7,speed:17,reach:60,hurry:3.5,until:2.2},bread:{seconds:8,laneChange:2,hold:14},slow:{seconds:3,traffic:.3},every:17},screen:{every:20,clear:1.2},pizza:{leaves:.4,splat:.85,slides:1.25,drops:3,wiped:6,clean:6.8,lastFalls:7.8,over:8.4},passengers:{kicks:.58,leaves:.65,lands:.85,apart:.08,squeaks:1.3,peels:2.2,peelApart:.25,drifts:1.5,bell:4.4,off:4.7,over:5.3,most:2},letters:{after:25,until:.6,lands:[.8,.92,1.04],peels:[2.6,2.75,2.9],falls:.5,card:3.4,drops:5,over:5.5},street:{points:50,wheel:1.1,busy:2.5,reach:{near:9,far:15,middle:11.5},watch:2,ease:.3,first:16,apart:16,seen:66,behind:14.6,passer:7,plank:1.4,queue:{near:9,far:22,clears:1.1,after:10},stares:{near:5,far:22},hides:9,past:2.5},signs:26,traffic:{gap:1.8},smash:{speed:1.75,freeze:.06,beatSpacing:.19,settle:.16,driver:.25,pause:.17,lastPart:.28,linger:.05,clear:.3,fall:.625,pushIn:.04},camera:{title:{fov:56,position:[1.1,2.6,3.9],target:[-.3,.75,-3.2]},play:{halfWidth:.3,follow:.55,small:{height:4.6,back:7.4,targetHeight:.6,targetAhead:3.6},large:{height:7.4,back:9.2,targetHeight:.6,targetAhead:3.6}}}};function sv(e){let t=0;return{shops:Array.from({length:8},(n,r)=>{let i=r+e,a=3.1+i*5%8/7*1.1,o=3.5+i*3%8/7*1.4,s=t-a/2;return t-=a,{k:i,wide:a,tall:o,awning:r%2==0,mid:s,windows:[s-a*.23,s+a*.23],door:s-a/2+.52}}),length:-t}}var cv={[-1]:sv(0),1:sv(3)},lv=(e,t,n)=>-12+(e<0?-t:t)+n*cv[e].length,uv=[`shopper`,`umbrella`,`jogger`,`pushchair`,`wheelchair`,`phone`],dv=2,fv=e=>(e.state===`aimed`||e.state===`going`)&&(e.version===`A`||e.kind!==`passer`&&e.kind!==`queue`),pv=K.street,mv=class{cast;buses;people=[];dice;ids=0;nextAt=pv.first;side;turn=[];last=null;ending={cleaner:`A`,builders:`A`};passing;constructor(e,t,n=0){this.cast=t,this.buses=n,this.dice=e*69621%0x7ffffffe+1,this.side=this.roll()<.5?-1:1,this.passing=Math.floor(this.roll()*uv.length)}roll(){return this.dice=this.dice*48271%0x7fffffff,this.dice/0x7fffffff}place(e,t,n){let{shops:r}=cv[t],i=[],a=e=>t<0?e.windows[0]:e.windows[1],o=Math.floor((n+12)/cv[t].length);for(let s of[o-1,o,o+1,o+2])r.forEach((r,o)=>{if(r.awning||e===`cleaner`&&(r.tall<3.85||r.tall>4.55))return;let c=lv(t,e===`cleaner`?a(r):e===`builders`?r.mid:r.door,s)-(e===`builders`?pv.plank:0);c>=n&&i.push({at:c,shop:r,i:o})});let{at:s,shop:c,i:l}=i.sort((e,t)=>e.at-t.at)[0],u=r.length,d=r[(l+(t<0?1:u-1))%u],f=Math.abs(a(c)-c.mid),p=c.wide/2-f+d.wide/2-Math.abs((t<0?d.windows[1]:d.windows[0])-d.mid);return{at:s,tall:c.tall,next:{on:p,tall:d.tall}}}add(e,t,n){this.people.push({id:++this.ids,kind:e,side:t,version:`A`,who:0,look:0,asked:!1,...this.place(e,t,n),state:`waiting`,time:0,wheel:null})}pick(e){let t=e/K.speed.waddle>this.buses+pv.queue.after,n=e=>e!==`queue`||t;this.turn.some(n)||(()=>{let e=this.cast.filter(e=>!this.turn.includes(e)),t=[];for(;e.length;)t.push(...e.splice(Math.floor(this.roll()*e.length),1));t.length>1&&t[0]===this.last&&t.push(t.shift()),this.turn.push(...t)})();let r=Math.max(0,this.turn.findIndex(n));return this.last=this.turn.splice(r,1)[0]}put(e,t,n,r=1){this.people=this.people.filter(e=>e.at<t+8),this.add(e,r,t+14),Object.assign(this.people.at(-1),{version:n,asked:!0,who:n===`A`?0:this.passing}),this.passing=(this.passing+1)%uv.length,this.nextAt=this.people.at(-1).at+pv.apart}smashed(e,t){let n=!this.people.some(e=>fv(e)&&e.time<pv.busy),r=n&&this.people.find(n=>n.kind===`queue`&&n.state!==`missed`&&!fv(n)&&(e.bus||n.asked)&&this.near(n,t,pv.queue));r?(r.asked||(r.version=`A`),r.state=`aimed`,r.time=-pv.queue.clears):n&&this.aim(e.lane,e.bin,t);for(let e of this.people)e.kind===`passer`&&e.state===`waiting`&&(e.version===`B`||!e.asked)&&this.near(e,t,pv.stares)&&(e.version=`B`,e.state=`going`,e.time=0)}near(e,t,{near:n,far:r}){let i=e.at-t.walked;return i>=n&&i<=r}aim(e,t,n){let r=this.people.filter(t=>{let r=t.at-n.walked-K.speed.waddle*pv.wheel;return!(t.state===`waiting`?!(t.asked&&t.kind===`passer`&&t.version===`B`):t.kind===`passer`&&t.state===`going`&&t.version===`B`&&!t.asked&&t.time>.8)||t.kind===`queue`||t.kind===`passer`&&t.who>=dv||r>pv.reach.far||e!==t.side&&e!==0?!1:e===t.side?r>=pv.reach.near:r>=pv.reach.middle&&n.clear(t.side,r)}).sort((e,t)=>Number(e.kind===`passer`)-Number(t.kind===`passer`)||e.at-t.at)[0];r&&(r.kind===`passer`&&(r.version=`A`),r.state=`aimed`,r.time=-pv.wheel,r.wheel={lane:e,from:n.front+1.4,bin:t})}step(e,t){let n=null;for(;this.nextAt<t.walked+pv.seen;){this.add(this.pick(this.nextAt),this.side,this.nextAt);let{at:e}=this.people.at(-1);this.add(`passer`,this.side,e+pv.passer),this.people.at(-1).who=this.passing,this.passing=(this.passing+1)%uv.length,this.side=this.side===1?-1:1,this.nextAt=e+pv.apart}for(let r of this.people)r.state!==`waiting`&&(r.time+=e),r.kind===`queue`&&this.watch(r,t,e),r.state===`waiting`&&r.kind!==`passer`&&r.at-t.walked<pv.reach.near-1&&(r.state=`missed`,r.time=0),r.state!==`aimed`||r.time<0||(r.state=`going`,n=r,r.kind!==`cleaner`&&r.kind!==`builders`||r.asked||(r.version=this.ending[r.kind],this.ending[r.kind]=r.version===`A`?`B`:`A`),r.kind===`postie`&&r.version===`A`&&!t.post(this.roll())&&(r.version=`B`));return this.people=this.people.filter(e=>e.at-t.walked>-pv.behind),n}watch(e,{walked:t,buses:n},r){let i=e.at-t,a=n.some(e=>e>i-6&&e<i+14);e.look=Math.min(1,Math.max(0,e.look+(a?r:-r)/.35)),e.state===`waiting`&&i>pv.queue.near&&i<pv.queue.far&&n.some(e=>e<0&&e>-2)&&(e.version=`B`,e.state=`going`,e.time=0),e.state===`going`&&e.version===`B`&&e.time>2.4&&!e.asked&&(e.version=`A`,e.state=`waiting`)}};function hv(e,t,n,r,i=1){let a=K.camera.title;e.clearViewOffset(),e.aspect=t/n,e.fov=a.fov,e.zoom=1,e.position.fromArray(a.position),e.lookAt(new B().fromArray(a.target)),e.updateProjectionMatrix(),e.updateMatrixWorld();let o=K.duck.scale[i-1],s=Math.max(...[-.4,.4].map(t=>(1-new B(t*o,0,.5*o).project(e).y)/2*n)),c=Math.max(0,s+12-r);c&&e.setViewOffset(t,n,0,c,t,n)}function gv(e,t,n,r){e.clearViewOffset(),e.aspect=t/n,e.zoom=1,e.fov=pn.radToDeg(2*Math.atan(Math.max(Math.tan(pn.degToRad(25)),.212/e.aspect))),e.position.set(0,2.1,9.4),e.lookAt(0,1.75,0),e.updateProjectionMatrix(),e.updateMatrixWorld();let i=(t,r)=>(1-new B(0,t,r).project(e).y)/2*n,a=Math.max(0,i(0,1.6)+12-r);return e.setViewOffset(t,n,0,a,t,n),i(1.62,-2.3)-a}function _v(e,t,n,r=0,i=0){let{small:a,large:o,halfWidth:s}=K.camera.play,c=(n-1)/4,l=e=>pn.lerp(a[e],o[e],c);e.clearViewOffset(),e.aspect=t,e.fov=pn.radToDeg(2*Math.atan(s/Math.min(t,.75))),e.zoom=1+r,e.position.set(i,l(`height`),l(`back`)),e.lookAt(i,l(`targetHeight`),-l(`targetAhead`)),e.updateProjectionMatrix()}var vv=class{side=0;held=0;follow(e,t,n){let{watch:r,ease:i}=K.street,a=e*K.camera.play.follow,o=t.find(e=>fv(e)&&e.time>-i&&e.time<r),s=o&&(this.held===0||o.side===this.side);return s&&(this.side=o.side),this.held=pn.clamp(this.held+(s?n:-n)/i,0,1),pn.lerp(a,a*this.side<0?0:a,pn.smoothstep(this.held,0,1))}reset(){this.held=0}};function yv(e,t,n){e.updateMatrixWorld();let r=new B(t,n,.5).unproject(e).sub(e.position);return e.position.clone().addScaledVector(r,-e.position.y/r.y)}var bv=[`hatchback`,`rider`,`fourByFour`,`van`,`bus`,`lorry`,`policeCar`,`ambulance`,`fireEngine`],xv={hatchback:{size:1,points:10,seed:2,front:1.5,length:3,depth:5},rider:{size:1,points:15,seed:2,front:.95,length:1.9,depth:4},fourByFour:{size:2,points:25,seed:4,front:1.75,length:3.6,depth:5.6},van:{size:3,points:50,seed:6,front:2.1,length:4.2,depth:7.4},bus:{size:4,points:100,seed:8,front:2.6,length:5.2,depth:8.3},policeCar:{size:2,points:30,seed:4,front:1.72,length:3.5,depth:5.6},ambulance:{size:3,points:60,seed:6,front:2.1,length:4.2,depth:7.4},fireEngine:{size:5,points:300,seed:10,front:2.6,length:5.2,depth:7.6},lorry:{size:5,points:250,seed:10,front:2.6,length:5.2,depth:7.6}};function Sv(e,t=40,n=32){let r=new al(e.map(e=>new B(e[0],e[1],e[2])),!1,`centripetal`),i=new al(e.map((e,t)=>new B(e[3],e[4],t*.001)),!1,`catmullrom`,.5),a=[],o=[],s=new B(1,0,0);for(let e=0;e<=t;e++){let o=e/t,c=r.getPoint(o),l=i.getPoint(o),u=new B().crossVectors(s,r.getTangent(o)).normalize(),d=new B().crossVectors(r.getTangent(o),u).normalize();for(let e=0;e<n;e++){let t=e/n*Math.PI*2,r=c.clone().addScaledVector(d,Math.cos(t)*Math.max(l.x,.002)).addScaledVector(u,Math.sin(t)*Math.max(l.y,.002));a.push(r.x,r.y,r.z)}}for(let e=0;e<t;e++)for(let t=0;t<n;t++){let r=e*n+t,i=e*n+(t+1)%n;o.push(r,i,r+n,i,i+n,r+n)}let c=a.length/3,l=r.getPoint(0),u=r.getPoint(1);a.push(l.x,l.y,l.z,u.x,u.y,u.z);for(let e=0;e<n;e++){let r=(e+1)%n,i=t*n;o.push(c,r,e,c+1,i+e,i+r)}let d=0,f=e=>new B(a[e*3],a[e*3+1],a[e*3+2]);for(let e=0;e<o.length;e+=3)d+=f(o[e]).dot(f(o[e+1]).cross(f(o[e+2])));d<0&&o.reverse();let p=new bo;return p.setAttribute(`position`,new ao(a,3)),p.setIndex(o),p.computeVertexNormals(),p}function Cv(e,t,n=48){let r=Sv(e,100,n),i=Array.from(r.getIndex().array),a=t.map(()=>[]);for(let e=0;e<i.length;e+=3){let r=i.slice(e,e+3),o=Math.min(...r.map(e=>e>=101*n?(e-101*n)*100:Math.floor(e/n))),s=t.findIndex(e=>o<Math.round(e.until*100));a[s<0?t.length-1:s].push(...r)}r.setIndex(a.flat());let o=0;return a.forEach((e,t)=>{r.addGroup(o,e.length,t),o+=e.length}),new Cs(r,t.map(e=>e.material))}function q(e,t,n,r=.05){let i=e/2-r,a=t/2-r,o=Math.min(r*1.5,i,a),s=new yl;return s.moveTo(-i+o,-a),s.lineTo(i-o,-a),s.quadraticCurveTo(i,-a,i,-a+o),s.lineTo(i,a-o),s.quadraticCurveTo(i,a,i-o,a),s.lineTo(-i+o,a),s.quadraticCurveTo(-i,a,-i,a-o),s.lineTo(-i,-a+o),s.quadraticCurveTo(-i,-a,-i+o,-a),wv(s,n,r)}function wv(e,t,n=.04){let r=Math.max(t-n*2,.001),i=new Cu(e,{depth:r,bevelEnabled:!0,bevelSize:n,bevelThickness:n,bevelSegments:4,curveSegments:14});return i.translate(0,0,-r/2),i}function J(e,t,n,r=32){return new ed(1,r,Math.round(r*.7)).scale(e,t,n)}function Y(e,t,n){let r=new bc(n,e.distanceTo(t),4,12);return r.applyQuaternion(new mn().setFromUnitVectors(new B(0,1,0),t.clone().sub(e).normalize())),r.translate((e.x+t.x)/2,(e.y+t.y)/2,(e.z+t.z)/2),r}function Tv(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new bo;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=Ev(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=Ev(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function Ev(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?h:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new no(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);var ey=new Uint8Array(64);for(let e=0;e<64;e++){let t=pn.smoothstep(e/63,.47,.6);ey[e]=Math.round(255*(.42+.58*t))}var ty=new Ts(ey,64,1,D);ty.minFilter=ty.magFilter=o,ty.needsUpdate=!0;var ny=new Map;function ry(e){let t=ny.get(e);return t||ny.set(e,t=new dd({color:e,gradientMap:ty})),t}var iy;function ay(){return iy??=new dd({vertexColors:!0,gradientMap:ty})}function oy(e){let t=e.children.filter(e=>e.isMesh&&[e.material].flat().every(e=>e.isMeshToonMaterial));if(!t.length)return e;let n=t.map(e=>{e.updateMatrix();let t=(e.geometry.index?e.geometry.toNonIndexed():e.geometry.clone()).applyMatrix4(e.matrix);t.deleteAttribute(`uv`);let n=[e.material].flat();if(n[0].vertexColors)return t;let r=t.getAttribute(`position`).count,i=new Float32Array(r*3),a=n.length>1?e.geometry.groups:[{start:0,count:r,materialIndex:0}];for(let e of a)for(let t=e.start;t<e.start+e.count;t++)n[e.materialIndex].color.toArray(i,t*3);return t.clearGroups(),t.setAttribute(`color`,new no(i,3))});return e.remove(...t),e.add(new Cs(Tv(n),ay())),e}function X(e,t,n=``){let r=new Cs(e,ry(t));return r.name=n,r}function sy(e,t){let n=e.getAttribute(`position`).count,r=new Float32Array(n*3),i=new yi(t);for(let e=0;e<n;e++)i.toArray(r,e*3);return e.setAttribute(`color`,new no(r,3))}var cy,ly=class extends fi{opacity;constructor(e=.42){super(),this.opacity=e}copy(e,t){return super.copy(e,t),this.opacity=e.opacity,this}};function uy(e,t,n=.42){let r=new ly(n);return r.scale.set(e,1,t),r.position.y=.012,r}var dy=class{room=0;at;shade;mesh=new Cs(new bo,new as({map:function(){if(cy)return cy;let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`),n=t.createRadialGradient(64,64,18,64,64,64);return n.addColorStop(0,`rgba(24,30,34,1)`),n.addColorStop(.55,`rgba(24,30,34,0.75)`),n.addColorStop(1,`rgba(24,30,34,0)`),t.fillStyle=n,t.fillRect(0,0,128,128),cy=new hc(e)}(),vertexColors:!0,transparent:!0,depthWrite:!1}));constructor(){this.mesh.frustumCulled=!1,this.mesh.renderOrder=1,this.make(64)}make(e){this.room=e;let t=new bo,n=new Float32Array(e*8),r=new Float32Array(e*12),i=[];for(let t=0;t<e;t++){n.set([0,1,1,1,0,0,1,0],t*8),i.push(...[0,2,1,2,3,1].map(e=>e+t*4));for(let e=0;e<4;e++)r[t*12+e*3+1]=1}this.at=new no(new Float32Array(e*12),3),this.shade=new no(new Float32Array(e*16).fill(1),4),this.at.setUsage(_t),this.shade.setUsage(_t),t.setAttribute(`position`,this.at),t.setAttribute(`color`,this.shade),t.setAttribute(`uv`,new no(n,2)),t.setAttribute(`normal`,new no(r,3)),t.setIndex(i),this.mesh.geometry.dispose(),this.mesh.geometry=t}gather(e){e.updateMatrixWorld();let t=[];e.traverseVisible(e=>{e instanceof ly&&e.opacity>.01&&t.push(e)}),t.length>this.room&&this.make(t.length*2),t.forEach((e,t)=>{let n=e.matrixWorld.elements;for(let r=0;r<4;r++){let i=r&1?.5:-.5,a=r&2?.5:-.5,o=t*4+r;this.at.setXYZ(o,n[0]*i+n[8]*a+n[12],n[1]*i+n[9]*a+n[13],n[2]*i+n[10]*a+n[14]),this.shade.setW(o,e.opacity)}}),this.at.needsUpdate=this.shade.needsUpdate=!0,this.mesh.geometry.setDrawRange(0,t.length*6),this.mesh.visible=t.length>0}},fy=new Map;function py(e,t=0xffffff){let n=fy.get(t);if(!n){let e=document.createElement(`canvas`);e.width=e.height=64;let r=e.getContext(`2d`),i=r.createRadialGradient(32,32,2,32,32,32);i.addColorStop(0,`rgba(255,255,255,1)`),i.addColorStop(.3,`rgba(255,252,235,0.85)`),i.addColorStop(1,`rgba(255,250,225,0)`),r.fillStyle=i,r.fillRect(0,0,64,64),fy.set(t,n=new as({color:t,map:new hc(e),transparent:!0,depthWrite:!1,fog:!1}))}let r=new Cs(new Tu(e,e),n);return r.renderOrder=5,r}var Z={cream:0xf3f0e6,red:0xb23a3a,sack:0xcdb587,charcoal:3817542,hiVis:0xd8dc4a,silver:0xd5d9d8,yellow:0xe8bf3c,hose:0xd9cfae,steel:0xaab2b5,dark:8226441,brass:0xc79a45,blue:3498143,navy:2832981,plum:6110039,night:3354698,orange:0xd9822f,straw:0xd9bf7c,leather:7031346};function my(e){return Cv([[0,.4,.2,.41,.25],[0,.4,.1,.432,.264],[0,.4,-.18,.422,.275],[0,.43,-.42,.345,.25],[0,.43,-.55,.265,.195],[0,.425,-.62,.175,.13],[0,.42,-.65,.05,.04]],e.map(([e,t])=>({until:e,material:ry(t)})))}var hy=()=>X(Sv([[0,.4,.03,.4,.25],[0,.4,.025,.44,.278],[0,.4,-.045,.44,.28],[0,.4,-.05,.4,.25]],12,48),Z.leather),gy=(e,t)=>Array.from({length:e},(n,r)=>t(r/e*Math.PI*2,r)),_y=(e,t,n)=>new ed(1,36,14,0,Math.PI*2,0,Math.PI*.5).scale(e,t,n);function vy(e,t,n){let r=new V;return r.add(X(Sv([[0,.1,.012,.16,.19],[0,.15,.012,.205,.235],[0,.185,.012,.195,.225],[0,.2,.012,.1,.12]],20,36),e)),r.add(X(new H(1,1,.06,40).scale(.163,1,.198).translate(0,.085,.012),t)),r.add(X(J(.135,.016,.1,28).rotateX(.2).translate(0,.066,-.2),Z.charcoal),X(J(.026,.026,.014,16).translate(0,.095,-.186),n)),r}var yy={romanHelmet:function(){let e=new V,t=new ed(1,36,14,0,Math.PI*2,0,Math.PI*.5).scale(.165,.142,.2);e.add(X(t.translate(0,.055,.012),Z.steel));let n=new td(1,.075,8,40).rotateX(Math.PI/2).scale(.166,.2,.2);e.add(X(n.translate(0,.06,.012),Z.brass)),e.add(X(J(.15,.022,.085,24).rotateX(.35).translate(0,.02,.185),Z.steel));for(let t of[-1,1])e.add(X(q(.022,.16,.085,.01).rotateX(-.18).rotateZ(t*-.08).translate(t*.146,-.035,.035),Z.steel));let r=new yl;return r.moveTo(-.17,.05),r.quadraticCurveTo(-.2,.2,-.02,.215),r.quadraticCurveTo(.2,.21,.235,0),r.lineTo(.185,0),r.quadraticCurveTo(.14,.13,0,.135),r.quadraticCurveTo(-.11,.13,-.13,.05),e.add(X(wv(r,.062,.014).rotateY(-Math.PI/2).translate(0,.075,.012),Z.blue)),e.add(X(q(.036,.045,.2,.012).translate(0,.198,.012),Z.brass)),e},romanArmour:function(){let e=new V;e.add(my([.17,.2,.37,.4,.57,.6,.77,.8,1].map((e,t)=>[e,t%2?Z.dark:Z.steel])));for(let t of[-1,1])for(let n of[-.3,-.12])e.add(X(J(.022,.014,.022,12).translate(t*.13,n<-.2?.688:.672,n),Z.brass));return e},romanShield:function(){let e=new V,t=(e,t,n,r)=>{let i=new yl;return i.absarc(0,0,t,Math.PI/2-n,Math.PI/2+n,!1),i.absarc(0,0,e,Math.PI/2+n,Math.PI/2-n,!0),wv(i,r,.008)},n=new V;n.add(X(t(.448,.47400000000000003,.685,.74),Z.brass),X(t(.46,.49,.64,.68),Z.blue)),n.add(X(J(.085,.05,.085,24).translate(0,.495,0),Z.brass));let r=(e,t)=>new B(Math.sin(e)*.49,Math.cos(e)*.49,t);for(let e of[-1,1])for(let t of[-1,1])n.add(X(Y(r(e*.25,t*.12),r(e*.47,t*.24),.017),Z.brass));n.position.set(0,.262,.13),n.rotation.x=.07;for(let e of n.children)e.geometry.applyMatrix4(new ur().compose(n.position,n.quaternion,n.scale));return e.add(...n.children),e.add(hy()),e},fireHelmet:function(){let e=new V;e.add(X(new ed(1,36,14,0,Math.PI*2,0,Math.PI*.5).scale(.176,.165,.212).translate(0,.05,.012),Z.yellow)),e.add(X(new td(1,.08,8,40).rotateX(Math.PI/2).scale(.18,.18,.216).translate(0,.056,.012),Z.charcoal));let t=new yl;return t.absarc(0,0,.2,.35,Math.PI-.35,!1),t.absarc(0,0,.14,Math.PI-.35,.35,!0),e.add(X(wv(t,.05,.012).rotateY(-Math.PI/2).scale(1,.92,1.05).translate(0,.045,.012),Z.yellow)),e.add(X(new ed(1,28,8,Math.PI*1.12,Math.PI*.76,Math.PI*.26,Math.PI*.16).scale(.196,.196,.235).translate(0,.05,.01),Z.charcoal)),e.add(X(q(.2,.15,.03,.012).rotateX(-.25).translate(0,-.02,.2),Z.charcoal)),e.add(X(q(.09,.055,.02,.008).rotateX(-.35).translate(0,.115,.206),Z.silver)),e},fireJacket:function(){return new V().add(my([[.1,Z.hiVis],[.15,Z.silver],[.21,Z.hiVis],[.46,Z.charcoal],[.52,Z.hiVis],[.57,Z.silver],[.63,Z.hiVis],[1,Z.charcoal]]))},fireHose:function(){let e=new V,t=new V;for(let[e,n]of[[.235,0],[.165,.004],[.21,.066],[.14,.066]])t.add(X(new td(e,.036,10,40).rotateX(Math.PI/2).translate(0,n,0),Z.hose));t.add(X(new H(.075,.075,.11,24).translate(0,.035,0),Z.charcoal)),t.add(X(Y(new B(.12,.09,.19),new B(.3,.1,.24),.034),Z.hose),X(Y(new B(.31,.1,.243),new B(.43,.11,.276),.03),Z.brass),X(J(.045,.045,.045,16).translate(.44,.112,.28),Z.brass));let n=new ur().makeRotationX(.07).setPosition(0,.7,.12);for(let e of t.children)e.geometry.applyMatrix4(n);return e.add(...t.children,hy()),e},santaHat:function(){let e=new V;return e.add(X(Sv([[0,.045,0,.158,.19],[0,.13,.02,.142,.165],[0,.215,.075,.095,.1],[0,.235,.17,.062,.062],[0,.17,.25,.036,.036],[0,.1,.285,.02,.02]],36,30),Z.red)),e.add(X(new td(1,.19,12,44).rotateX(Math.PI/2).scale(.158,.2,.192).translate(0,.065,.012),Z.cream)),e.add(X(J(.05,.05,.05,20).translate(0,.075,.292),Z.cream)),e},santaCoat:function(){let e=new V;return e.add(my([[.13,Z.cream],[.3,Z.red],[.4,Z.charcoal],[1,Z.red]])),e},santaSack:function(){let e=new V;return e.add(X(Sv([[0,.72,.5,.05,.03],[0,.755,.42,.22,.1],[0,.78,.2,.265,.145],[0,.765,0,.2,.115],[0,.755,-.11,.07,.055],[0,.775,-.19,.11,.075],[0,.78,-.2,.09,.055]],44,32),Z.sack)),e.add(X(new td(.066,.02,10,24).scale(1.1,.95,1).translate(0,.756,-.11),Z.cream),hy()),e.add(X(q(.12,.02,.12,.008).rotateX(.05).rotateZ(-.3).translate(.1,.905,.24),11111e3)),e.add(X(q(.11,.11,.1,.012).rotateZ(.3).translate(-.05,.845,-.2),4161414),X(q(.026,.116,.106,.006).rotateZ(.3).translate(-.05,.845,-.2),Z.cream)),e},vikingHelmet:function(){let e=new V;e.add(X(_y(.168,.155,.202).translate(0,.055,.012),Z.steel)),e.add(X(new td(1,.1,8,40).rotateX(Math.PI/2).scale(.168,.2,.2).translate(0,.062,.012),Z.brass)),e.add(X(q(.034,.03,.37,.01).translate(0,.2,.012).scale(1,1,.72),Z.brass));for(let t of[-1,1])e.add(X(Sv([[0,0,0,.05,.05],[0,.01,.07,.044,.044],[0,.075,.135,.03,.03],[0,.19,.15,.004,.004]],22,16).rotateY(t*Math.PI/2).translate(t*.14,.125,.01),Z.cream)),e.add(X(new td(.047,.014,8,20).rotateY(Math.PI/2).translate(t*.166,.127,.01),Z.brass));return e},vikingCloak:function(){let e=new V().add(my([[.08,9139029],[.55,6244662],[.6,Z.brass],[1,6244662]]));for(let[t,n,r,i,a]of[[-.3,.37,.245,.43,.072],[-.4,.325,.225,.435,.066]])e.add(...gy(17,(e,o)=>X(J(a,a*.85,a*1.1,10).translate(Math.cos(e)*n,i+Math.sin(e)*r,t+o%2*.02),o%2?0xa58d6c:9665113)));return e},vikingBoat:function(){let e=new V;[[.2,.36,.6,7031346],[.27,.41,.67,8214585],[.34,.435,.72,7031346],[.4,.44,.745,Z.brass]].forEach(([t,n,r,i],a)=>{let o=new td(1,.1,8,48).rotateX(Math.PI/2).scale(n,a===3?.24:.46,r),s=o.getAttribute(`position`);for(let e=0;e<s.count;e++)s.setY(e,s.getY(e)+t+.15*Math.min(1,Math.abs(s.getZ(e)/r))**4);o.computeVertexNormals(),e.add(X(o,i))}),e.add(X(Sv([[0,.3,-.68,.04,.05],[0,.45,-.77,.038,.05],[0,.57,-.8,.034,.045],[0,.64,-.785,.03,.03]],24,14),7031346)),e.add(X(J(.045,.045,.07,16).translate(0,.645,-.805),7031346),...[-1,1].map(e=>X(J(.012,.016,.016,8).translate(e*.04,.66,-.82),Z.cream))),e.add(X(Sv([[0,.3,.7,.04,.05],[0,.5,.86,.036,.045],[0,.72,.93,.03,.036],[0,.84,.86,.024,.026],[0,.8,.79,.02,.02]],28,14),7031346));for(let t of[-1,1])[-.34,-.06,.22].forEach((n,r)=>{let i=t*(.468-Math.abs(n)*.1),a=t*n*-.3;e.add(X(new H(.115,.115,.026,26).rotateZ(Math.PI/2).rotateY(a).translate(i,.37,n),r===1?Z.yellow:Z.blue)),e.add(X(J(.026,.036,.036,14).translate(i+t*.007,.37,n),Z.steel))});return e},victorianHat:function(){let e=new V;return e.add(X(new H(.158,.138,.245,40).translate(0,.2,.012),Z.charcoal),X(new H(.144,.142,.055,40).translate(0,.112,.012),Z.plum)),e.add(X(new H(1,1,.022,44).scale(.225,1,.255).translate(0,.078,.012),Z.charcoal)),e},victorianWaistcoat:function(){let e=new V().add(my([[.05,Z.brass],[.88,Z.plum],[.9,Z.brass],[1,Z.cream]]));for(let[t,n]of[[.35,-.625],[.29,-.575],[.235,-.51]])e.add(X(J(.024,.024,.02,12).translate(0,t,n),Z.brass));let t=e=>new B(-.27+e*.54,.41-Math.sin(e*Math.PI)*.12,-.53-Math.sin(e*Math.PI)*.08);for(let n=0;n<12;n++)e.add(X(J(.017,.017,.017,8).translate(...t(n/11).toArray()),Z.brass));return e},victorianMonocle:function(){let e=new V;e.add(X(new td(.052,.011,10,30).rotateY(Math.PI/2-.12).translate(.151,.024,-.068),Z.brass));for(let t=0;t<8;t++)e.add(X(J(.008,.008,.008,6).translate(.15-t*.002,-.032-Math.sin(t/7*Math.PI)*.045-t*.008,-.05+t*.021),Z.brass));return e},lollipopCap:()=>vy(Z.charcoal,Z.hiVis,Z.silver),lollipopCoat:()=>new V().add(my([[.1,Z.hiVis],[.17,Z.silver],[.4,Z.hiVis],[.47,Z.silver],[.7,Z.hiVis],[.76,Z.silver],[1,Z.hiVis]])),lollipop:function(){let e=new V,t=new V;t.add(X(new H(.215,.215,.03,44),Z.charcoal),X(new H(.185,.185,.04,44),Z.yellow),X(q(.27,.05,.075,.012),Z.charcoal));let n=new ur().makeRotationX(.75).setPosition(0,.86,.36);for(let e of t.children)e.geometry.applyMatrix4(n);return e.add(...t.children,X(Y(new B(0,.715,-.3),new B(0,.8,.3),.024),Z.cream),hy()),e},wardenCap:()=>vy(Z.navy,Z.cream,Z.yellow),wardenTabard:()=>new V().add(my([[.07,Z.silver],[.3,Z.navy],[.36,Z.yellow],[.42,Z.navy],[.48,Z.yellow],[1,Z.navy]])),wardenBook:function(){let e=new V,t=new V;t.add(X(q(.34,.05,.42,.014),Z.navy),X(q(.3,.05,.38,.008).translate(0,.03,0),Z.cream),X(q(.26,.012,.075,.004).translate(0,.06,-.12),Z.yellow));for(let e of[-.02,.05,.12])t.add(X(q(e>.1?.15:.24,.012,.022,.004).translate(e>.1?-.045:0,.058,e),Z.dark));t.add(X(Y(new B(.205,.05,-.14),new B(.205,.05,.12),.016),Z.yellow));let n=new ur().makeRotationX(.12).setPosition(0,.715,.12);for(let e of t.children)e.geometry.applyMatrix4(n);return e.add(...t.children,hy())},witchHat:function(){let e=new V;return e.add(X(Sv([[0,.07,.012,.165,.195],[0,.16,.02,.12,.135],[0,.255,.05,.072,.075],[0,.31,.12,.04,.04],[0,.285,.2,.006,.006]],36,30),Z.night)),e.add(X(new H(1,1,.02,44).scale(.275,1,.31).translate(0,.07,.012),Z.night),X(new H(.88,1,.045,40).scale(.166,1,.198).translate(0,.102,.012),Z.orange)),e.add(X(q(.06,.055,.02,.006).translate(0,.105,-.183),Z.brass)),e},witchCape:function(){let e=new V;return e.add(((e,t,n,r)=>{let i=new ed(1,52,18,0,Math.PI*2,0,Math.PI*.47),a=i.getAttribute(`position`);for(let e=0;e<a.count;e++)a.setY(e,Math.max(0,a.getY(e))**.62);return i.scale(e,t,n).translate(0,.42,.12).computeVertexNormals(),X(i,r)})(.49,.292,.6,Z.night),X(new td(1,.03,8,52).rotateX(Math.PI/2).scale(.476,.5,.59).translate(0,.44,.12),Z.orange)),e.add(my([[.6,Z.night],[.66,Z.orange],[1,Z.night]])),e},witchBroom:function(){let e=new V,t=(e,t,n)=>new B(e,t,n);e.add(X(Y(t(-.16,.74,-.36),t(.07,.75,.44),.024),Z.leather));let n=Sv([[0,0,0,.035,.035],[0,0,.09,.075,.06],[0,0,.26,.125,.07],[0,0,.42,.14,.05]],24,18).rotateY(.28).translate(.065,.755,.42);e.add(X(n,Z.straw));for(let n of[-.07,0,.07])e.add(X(Y(t(.09+n*.6,.818,.56),t(.17+n*1.5,.808,.82),.009),0xa98a4a));return e.add(X(new td(.062,.018,8,20).rotateY(.28).translate(.085,.755,.49),Z.orange),hy()),e},sunHat:function(){let e=new V;return e.add(X(_y(.17,.165,.2).translate(0,.075,.012),Z.straw),X(new H(.97,1,.05,40).scale(.174,1,.205).translate(0,.105,.012),Z.blue)),e.add(X(Sv([[0,.058,.012,.3,.33],[0,.072,.012,.29,.32],[0,.09,.012,.16,.19]],12,44),Z.straw)),e},rubberRing:function(){let e=new V,t=Math.PI/4;for(let n=0;n<8;n++)e.add(X(new td(1,.19,14,10,t).rotateZ(n*t).rotateX(Math.PI/2).scale(.413,.42,.64).translate(0,.36,.02),n%2?Z.cream:4890549));return e},sunglasses:function(){let e=new V,t=(e,t,n)=>new B(e,t,n);for(let n of[-1,1])e.add(X(q(.115,.082,.024,.01).rotateY(n*-1.2).translate(n*.139,.026,-.078),1908512)),e.add(X(Y(t(n*.158,.056,-.02),t(n*.15,.056,.09),.01),Z.yellow),X(Y(t(n*.122,.052,-.13),t(n*.05,.058,-.184),.011),Z.yellow));return e.add(X(Y(t(-.05,.058,-.184),t(.05,.058,-.184),.011),Z.yellow)),e}},by={victorianMonocle:`head`,sunglasses:`head`,vikingBoat:`body`,rubberRing:`body`};function xy(e,t){for(let n of Object.keys(yy)){let r=e[by[n]??(C0[n].slot===`head`?`head`:`torso`)],i=r.getObjectByName(n);!i&&t.includes(n)&&(i=oy(yy[n]()),i.name=n,r.add(i)),i&&(i.visible=t.includes(n))}let n=e.head.getObjectByName(`crest`);n&&(n.visible=!t.some(e=>C0[e].slot===`head`))}var Sy=W.duck,Cy=.23,wy=(e,t,n)=>new B(e,t,n),Ty={mallard:{},tufted:{size:.9,colours:{body:3356221,breast:2500654,wing:0xe9e8e0,wingTip:2500654,flash:3356221,head:3091260,cap:2499377,bill:9413555,leg:8227475,rump:2500654,eye:0xe9b93a}},runner:{size:.95,upright:.62,wide:.78,head:[1.23,-.42],neck:[[0,.62,-.13,.19,.15],[0,.8,-.27,.125,.12],[0,.98,-.35,.088,.092],[0,1.19,-.41,.088,.098]],colours:{body:0xd9c7a2,breast:0xe6d8b8,wing:0xc4ab7d,wingTip:0xa88f63,flash:0xb59a6c,flashEdge:0xe6d8b8,head:0xe2d2ae,cap:0xb99f70,rump:0xe9dec4,bill:0xc9a23a}},eider:{size:1.05,wide:1.02,colours:{body:0xf0eee6,breast:0xe8cdb9,wing:0xf3f1ea,wingTip:2829617,flash:2829617,flashEdge:0xf3f1ea,head:0xf0eee6,cap:2829617,rump:2829617,bill:0x9aa886,leg:0x9a9a62}},mandarin:{colours:{body:9071948,breast:6111086,wing:0xb98c55,wingTip:4995632,flash:3111535,flashEdge:0xf3f0e6,head:0xf0e8d6,cap:3108184,rump:0xf0e8d6,bill:0xd9704a,leg:0xdf9a3c}}};function Ey(e=`mallard`,t={}){let{colours:n,size:r=1,upright:i=0,wide:a=1,neck:o,head:[s,c]=[.84,-.5]}=Ty[e],l={...W.duck,...n,...t},u=new V,d=new V,f=new V,p=new V,m=new V;f.add(X(Sv([[0,.53,.68,.06,.04],[0,.48,.56,.2,.11],[0,.43,.38,.33,.2],[0,.4,.1,.42,.25],[0,.4,-.18,.41,.26],[0,.43,-.4,.32,.23],[0,.46,-.55,.18,.15],[0,.46,-.58,.04,.04]],60,48),l.body,`body`)),f.add(X(J(.29,.2,.19).translate(0,.42,-.44),l.breast,`breast`)),f.add(X(Sv([[0,.53,.71,.05,.02],[0,.45,.6,.17,.08],[0,.36,.43,.25,.12],[0,.29,.22,.1,.06]],30,32),l.rump,`rump`)),f.add(X(Sv([[0,.54,.46,.16,.05],[0,.55,.6,.125,.036],[0,.575,.73,.07,.024],[0,.64,.84,.005,.005]],36,24),l.wingTip,`tail`));for(let e of[-1,1]){let t=Cv([[-.01,.14,-.4,.03,.05],[.015,.13,-.18,.075,.18],[.015,.135,.1,.085,.195],[-.06,.165,.38,.07,.14],[-.2,.22,.72,.015,.02]].map(([t,n,r,i,a])=>[e*t,n,r,i,a]),[{until:.58,material:ry(l.wing)},{until:.61,material:ry(l.flashEdge)},{until:.72,material:ry(l.flash)},{until:.75,material:ry(l.flashEdge)},{until:1,material:ry(l.wingTip)}]);t.name=`wing`,t.position.set(e*.39,.34,0),t.rotation.z=e*.5,f.add(t)}p.add(X(Sv(o??[[0,.45,-.3,.17,.12],[0,.58,-.44,.115,.115],[0,.69,-.48,.09,.095],[0,.8,-.49,.09,.1]],30,32),l.head,`neck`)),m.position.set(0,s,c),m.add(X(J(.145,.142,.18,40),l.head,`skull`)),m.add(X(J(.113,.112,.17,40).translate(0,.037,.014),l.cap,`crown`)),m.add(X(Sv([[0,-.01,-.13,.072,.058],[0,-.035,-.22,.068,.038],[0,-.052,-.31,.086,.025],[0,-.055,-.37,.05,.015]],28,24),l.bill,`bill`));for(let e of[-1,1]){m.add(X(J(.02,.028,.028,16).translate(e*.128,.026,-.065),l.eye,`eye`));let t=new ed(1,20,10,0,Math.PI*2,0,Math.PI*.5).scale(.026,.034,.036);m.add(X(t.translate(e*.127,.029,-.065),l.cap,`lid`))}if(p.add(m),(e===`tufted`||e===`mandarin`)&&m.add(function(e){let t=new V;if(e===`tufted`)for(let e of[-.035,0,.035])t.add(X(Sv([[e,.11,.08,.03,.03],[e*1.4,.1,.19,.028,.03],[e*2,0,.26,.02,.022],[e*2.6,-.12,.27,.004,.004]],18,12),2499377));else t.add(X(Sv([[0,.13,-.09,.05,.02],[0,.165,.03,.085,.045],[0,.11,.2,.08,.06],[0,-.02,.32,.01,.01]],24,20),3108184),X(Sv([[0,.08,.1,.06,.05],[0,.03,.2,.07,.06],[0,-.1,.31,.01,.01]],18,16),0xb9693a));return t.name=`crest`,oy(t)}(e)),e===`mandarin`)for(let e of[-1,1]){m.add(X(J(.03,.036,.12,16).rotateX(.12).translate(e*.118,.045,.04),0xf6f3ea)),m.add(X(J(.03,.075,.1,16).rotateX(.5).translate(e*.122,-.075,.03),0xd98338));let t=new yl;t.moveTo(-.17,0),t.quadraticCurveTo(-.08,.3,.2,.33),t.quadraticCurveTo(.13,.14,.17,-.02),f.add(X(wv(t,.045,.014).rotateY(-Math.PI/2).rotateZ(e*-.18).translate(e*.29,.55,.32),0xdd8a35))}let h=new yl;h.moveTo(-.03,-.05),h.lineTo(-.13,.2),h.quadraticCurveTo(-.06,.16,0,.24),h.quadraticCurveTo(.06,.16,.13,.2),h.lineTo(.03,-.05);let g=[-1,1].map(e=>{let t=new V;t.position.set(e*.18,Cy,.06),t.add(X(Y(wy(0,0,0),wy(0,-.19,0),.032),l.leg,`shin`));let n=X(wv(h,.03,.012),l.leg,`foot`);return n.rotation.set(-Math.PI/2,0,-e*.2),n.position.y=-.23+.02,t.add(n),u.add(t),t});f.position.set(0,.4-.4*Math.cos(i),-.4*Math.sin(i)),f.rotation.x=i,f.scale.x=a;for(let e of[f,p,m,...g])oy(e);return d.add(f,p),d.scale.setScalar(r),u.add(d,uy(1.35,1.6)),{root:u,body:d,torso:f,neck:p,head:m,legs:g,top:(s+.21)*r}}var e2={body:0xd8b04c,breast:0xe6c668,wing:8217144,wingTip:7296562,flash:8217144,head:0xe2bf5c,cap:8217144,rump:0xe6c668,bill:0xc98a35,leg:0xd08a35};function t2(){let e=Ey(`mallard`,{...e2,flashEdge:e2.wing});return e.torso.scale.set(1.12,1.1,.8),e.neck.scale.set(.9,.95,1.22),e.neck.position.z=.06,e.head.scale.setScalar(1.5),e.head.position.y+=.04,e}function n2(e,t){e.root.scale.setScalar(K.duck.scale[t-1])}function r2(e,t){let n=Math.sin(t*Math.PI*2);e.body.rotation.z=n*.09,e.body.position.x=-n*.03,e.neck.rotation.z=-n*.09,e.legs.forEach((e,t)=>{let r=Math.max(0,t?n:-n);e.position.y=Cy+r*.06,e.rotation.x=-r*.75})}var i2=e=>.87*K.duck.scale[e-1],a2=7,o2=class e{root=new V;static half=1.75;static ahead=.62;constructor(){for(let t=0;t<a2;t++){let n=t2(),r=(t/6-.5)*2*e.half;r2(n,t*.37),n.root.scale.setScalar(.4),n.root.position.set(r,0,.25*(1-(r/e.half)**2)),n.root.rotation.y=Math.PI-.32*(r/e.half),this.root.add(n.root)}}},s2=class e{root=new V;static duck={x:.05,z:1.2,turn:Math.PI/2,scale:.95};static waiting=-2.3;down;static at=[[-.86,1.25,.6],[-1.28,1.18,.1],[1.16,1.25,.4]];constructor(){this.down=e.at.map(()=>{let t=t2();return t.root.scale.setScalar(.36),t.root.rotation.y=e.duck.turn,this.root.add(t.root),t})}pose(t=0){this.root.visible=t<1,e.at.forEach(([e,n,r],i)=>{let a=this.down[i];a.root.position.set(e-t*4.5,0,n),r2(a,r+t*4)})}poseBeside(e,t,n){this.root.visible=!0,this.down.forEach((e,t)=>{e.root.visible=t===0});let r=this.down[0];r.root.position.set(e,t,n),r.root.rotation.y=.15,r.root.scale.setScalar(.34),r2(r,.6)}reset(){this.down.forEach(t=>{t.root.visible=!0,t.root.scale.setScalar(.36),t.root.rotation.y=e.duck.turn})}},c2=new ur,l2=new mn,u2=new br,d2=new B,f2=new B,p2=class{max;mesh;n=0;constructor(e,t,n){this.max=n,this.mesh=new sc(e,t,n),this.mesh.frustumCulled=!1}begin(){this.n=0}put(e,t,n,r=1,i=0,a=0,o=0){this.n>=this.max||this.mesh.setMatrixAt(this.n++,c2.compose(d2.set(e,t,n),l2.setFromEuler(u2.set(i,a,o)),f2.setScalar(r)))}end(){this.mesh.count=this.n,this.mesh.visible=this.n>0,this.mesh.instanceMatrix.needsUpdate=!0}};function m2(){let e=new yl;e.moveTo(-.3,-.34),e.lineTo(.3,-.34),e.lineTo(.3,.1),e.bezierCurveTo(.46,.2,.36,.42,.16,.4),e.lineTo(-.16,.4),e.bezierCurveTo(-.36,.42,-.46,.2,-.3,.1),e.closePath();let t=oy(new V().add(X(wv(e,.16,.03),0xb97a3c),X(wv(e,.18,.02).scale(.84,.84,1),0xf0dcae)));return t.position.y=.6,t.name=`spin`,new V().add(t,uy(.8,.5))}function h2(){let e=document.createElement(`canvas`);e.width=256,e.height=256;let t=e.getContext(`2d`);t.fillStyle=W.signRed,t.beginPath(),t.arc(128,128,126,0,7),t.fill(),t.fillStyle=W.signWhite,t.beginPath(),t.arc(128,128,100,0,7),t.fill(),t.fillStyle=W.signBlack,t.font=`700 66px Overpass`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillText(G.slowSign,128,136);let n=new hc(e);n.colorSpace=pt,n.anisotropy=8;let r=new Cs(new xc(.42,36),new as({map:n}));r.position.set(0,.85,.05);let i=oy(new V().add(X(new H(.42,.42,.05,36).rotateX(Math.PI/2).translate(0,.85,.01),W.signPole),X(Y(new B(0,0,0),new B(0,.6,0),.04),W.signPole),X(q(.5,.06,.3,.02).translate(0,.04,0),W.car.trim)));return new V().add(i,r,uy(.8,.5))}var g2=W.car,Q=(e,t,n)=>new B(e,t,n);function _2(e,t,n){return wv(e,t,n).rotateY(-Math.PI/2)}function v2(e,t,n,r){let i=new bo;return i.setAttribute(`position`,new ao([e,t,n,r].flatMap(e=>e.toArray()),3)),i.setIndex([0,1,2,0,2,3]),i.computeVertexNormals(),i}function y2(e){let t=new Map;for(let n of e){let e=n.material;t.set(e,[...t.get(e)??[],n])}return[...t].map(([e,t])=>{t.sort((e,t)=>e.renderOrder-t.renderOrder);let n=new Cs(Tv(t.map(t=>{t.updateMatrix();let n=(t.geometry.index?t.geometry.toNonIndexed():t.geometry.clone()).applyMatrix4(t.matrix);return e.map||n.deleteAttribute(`uv`),n})),e);return n.renderOrder=t[0].renderOrder,n})}function b2(e){let t=new V,n=y2(e),r=new ua;for(let e of n)r.union(new ua().setFromBufferAttribute(e.geometry.getAttribute(`position`)));let i=r.getCenter(new B),a=r.getSize(new B).multiplyScalar(.5);for(let e of n)e.geometry.translate(-i.x,-i.y,-i.z),t.add(e);return oy(t),t.position.copy(i),{node:t,home:i,half:a,shadow:uy(1,1,0)}}var x2={red:0xb8433a,amber:0xdf9422,plate:0xe9c04f,glass:5662821},S2=new as({vertexColors:!0,transparent:!0,side:2,depthWrite:!1});function C2(e,t,n){let r=e.getAttribute(`position`).count,i=new Float32Array(r*4),a=new yi(t);for(let e=0;e<r;e++)a.toArray(i,e*4),i[e*4+3]=n;return new Cs(e.setAttribute(`color`,new no(i,4)),S2)}var w2=new as({color:g2.lamp}),T2=new as({color:5214176}),E2=()=>py(1.5,6069503);function e4(e,t){for(let n of[0,1]){let r=e.getObjectByName(`blue${n}`);r&&(r.visible=t===n||t===`both`)}}var t4=class{bins={};lamps=[];blues=[];later=[];rolling={x:.7,z:.9,radius:.27,width:.24};put(e,t){return(this.bins[e]??=[]).push(t),t}add(e,t,n){return this.put(e,X(t,n))}box(e,t,n,r,i,a,o,s,c=.04){this.add(e,q(t,n,r,Math.min(c,t/2.2,n/2.2,r/2.2)).translate(i,a,o),s)}pane(e,t){this.put(e,C2(t,g2.glass,.34)).renderOrder=3}glint(e,t){this.put(e,C2(t,0xffffff,.22)).renderOrder=4}back(e,t,n,r,i,a=.2){for(let i of[-1,1])this.box(e,.11,a,.05,i*t,n,r,x2.red,.02),this.box(e,.11,.09,.05,i*t,n+a/2+.07,r,x2.amber,.02);i!==null&&this.box(e,.44,.11,.03,0,i,r-.005,x2.plate,.01)}endings(...e){return this.later=e,this}lampPair(e,t,n,r,i){for(let a of[-1,1])this.add(e,new H(i*1.25,i*1.25,.1,28).rotateX(Math.PI/2).translate(a*t,n,r-.05),g2.hub),this.put(e,new Cs(J(i,i,.05,20).translate(a*t,n,r),w2)),this.lamps.push(Q(a*t,n,r+.08))}bluePair(e,t,n,r,i,a,o){for(let s of[-1,1])this.put(e,new Cs(J(i,a,o,20).translate(s*t,n,r),T2)),this.blues.push({part:e,at:Q(s*t,n+.03,r+o+.06)})}wheels(e,t,n,r,i,a=!1){this.rolling={x:e,z:t,radius:r,width:i};for(let[o,s]of[[`F`,t],[`R`,n]])for(let t of[-1,1]){let n=a&&o===`R`?`wheelsR`:`wheel${o}${t<0?`L`:`R`}`,c=n=>n.rotateZ(Math.PI/2).translate(t*e,r,s);this.add(n,c(new H(r,r,i,32)),g2.tyre),this.add(n,c(new H(r*.61,r*.61,i+.03,26)),g2.hub);for(let a=0;a<4;a++){let o=a/4*Math.PI*2;this.add(n,new H(r*.08,r*.08,i+.045,8).rotateZ(Math.PI/2).translate(t*e,r+Math.sin(o)*r*.35,s+Math.cos(o)*r*.35),g2.trim)}}}finish(e,t,n){let r=Object.fromEntries(Object.entries(this.bins).map(([e,t])=>[e,b2(t)]));return this.blues.forEach(({part:e,at:t},n)=>{let i=r[e],a=E2();a.name=`blue${n}`,a.visible=!1,a.geometry.translate(t.x-i.home.x,t.y-i.home.y,t.z-i.home.z),i.node.add(a)}),n4({parts:r,driver:b2(e),shadow:uy(t*1.4,n*1.2,.5),wheel:this.rolling,lamps:this.lamps,blues:this.blues.map(e=>e.at),endings:this.later})}};function n4(e){let t=new V,n=[...Object.values(e.parts),e.driver];for(let e of n)t.add(e.node,e.shadow);t.add(e.shadow);let r=new Map;for(let e of n)for(let t of e.node.children){let e=t.material,n=r.get(e);n||r.set(e,n={material:e.clone(),full:e.opacity}),n.material.transparent=!0,t.material=n.material}let i=e=>{for(let t of r.values())t.material.opacity=t.full*e};return{...e,root:t,fade:i}}function r4(e){e.fade(1);let t=e=>{let t=new V;for(let n of e.node.children){let e=new Cs(n.geometry,n.material);e.renderOrder=n.renderOrder,e.name=n.name,e.visible=!n.name,t.add(e)}return t.position.copy(e.home),{node:t,home:e.home,half:e.half,shadow:uy(1,1,0)}},n=e.shadow.clone();return n.opacity=.5,n4({parts:Object.fromEntries(Object.entries(e.parts).map(([e,n])=>[e,t(n)])),driver:t(e.driver),shadow:n,wheel:e.wheel,lamps:e.lamps,blues:e.blues,endings:e.endings})}function i4(e,t,n,r,i,a=`#f6f5ef`){let o=document.createElement(`canvas`);o.height=96,o.width=Math.round(96*t/n);let s=o.getContext(`2d`);s.fillStyle=a,s.fillRect(0,0,o.width,96),s.fillStyle=`#1d1f20`,s.font=`700 58px Overpass`,s.textAlign=`center`,s.textBaseline=`middle`,s.fillText(e,o.width/2,53);let c=new hc(o);c.colorSpace=pt,c.anisotropy=8;let l=new Cs(new Tu(t,n),new as({map:c}));return l.position.set(0,r,i),l.rotation.y=Math.PI,l}function a4(e,t,n,r,i,a,o,s=!1){let c=document.createElement(`canvas`);c.height=128,c.width=Math.round(128*t/n);let l=c.getContext(`2d`);l.fillStyle=a,l.fillRect(0,0,c.width,128),s&&(l.translate(c.width,0),l.scale(-1,1));let u=116;for(l.fillStyle=o,l.textAlign=`center`,l.textBaseline=`middle`,l.font=`700 ${u}px Overpass`;u>40&&l.measureText(e)?.width>c.width*.92;)l.font=`700 ${u-=4}px Overpass`;l.fillText(e,c.width/2,72);let d=new hc(c);d.colorSpace=pt,d.anisotropy=8;let f=new Cs(new Tu(t,n),new as({map:d}));return f.position.set(...r),f.rotation.x=i,f}function o4(e,t,n,r,i,a=[]){let o=new yl;o.moveTo(e,r-.06),o.lineTo(e,n);for(let[e,t]of i)o.lineTo(e-t,n),o.absarc(e,n,t,Math.PI,0,!0);o.lineTo(t,n),o.lineTo(t,r-.06),o.lineTo(t-.06,r);for(let[e,t,n]of[...a].reverse())o.lineTo(t,r),o.lineTo(t,n),o.lineTo(e,n),o.lineTo(e,r);return o.lineTo(e+.06,r),o.closePath(),o}function s4(e){let t=new V,n=[],r=Object.entries(e.parts).filter(([t])=>!e.endings.includes(t)).map(([,e])=>e);for(let i of[...r,e.driver])for(let e of i.node.children){if(e.name)continue;let r=new Cs(e.geometry.clone().translate(i.home.x,i.home.y,i.home.z),e.material);r.renderOrder=e.renderOrder,e.material.isMeshToonMaterial?t.add(r):n.push(r)}oy(t);let i=e.shadow.clone(),a=new V;a.name=`flash`;for(let t of e.lamps){let e=py(1.5);e.position.copy(t),a.add(e)}return a.visible=!1,e.blues.forEach((e,n)=>{let r=E2();r.name=`blue${n}`,r.visible=!1,r.position.copy(e),t.add(r)}),t.add(...y2(n),i,a),t}function c4(e,t,n,r){return[q(.44,.6,.14,.05).translate(e,.92+t,n-.42),q(.44,.14,.5,.05).translate(e,.6+t,n-.18)].map(e=>X(e,r))}function l4(e,t,n,r){let i=[],a=(r,a)=>{i.push(X(r.translate(e,t,n),a))},{skin:o,top:s,hair:c}=r,l=r.seat??g2.seat,u=r.trousers??W.person.trousers;if(r.loose||i.push(...c4(e,t,n,l)),a(J(.23,.3,.16,18).translate(0,.94,-.22),s),r.hiVis)for(let e of[.88,1])a(new H(.236,.24,.035,20).scale(1,1,.71).translate(0,e,-.22),0xe9eadf);a(J(.15,.17,.15,20).translate(0,1.31,-.18),o);let d=(e,t)=>new ed(1,22,12,0,Math.PI*2,0,Math.PI*.46).scale(e,t,e*1.03);a(d(.162,.18).rotateX(-.3).translate(0,1.32,-.185),c),r.bun&&a(J(.085,.085,.085,14).translate(0,1.52,-.24),c);let f=r.hatColor??c;r.hat===`flat`&&(a(J(.19,.055,.2,18).translate(0,1.44,-.17),f),a(J(.12,.02,.08,14).translate(0,1.42,.02),f)),r.hat===`hard`&&(a(d(.185,.17).translate(0,1.39,-.18),f),a(new H(.21,.21,.02,22).translate(0,1.39,-.16),f)),r.hat===`peaked`&&(a(new H(.2,.155,.1,22).translate(0,1.45,-.18),f),a(new H(.157,.157,.035,22).translate(0,1.4,-.18),2304044),a(J(.12,.012,.07,14).translate(0,1.39,-.01),2304044)),r.hat===`beanie`&&(a(d(.172,.2).translate(0,1.35,-.19),f),a(new H(.175,.175,.055,22).translate(0,1.37,-.185),f)),r.hat===`helmet`&&(a(d(.205,.22).translate(0,1.345,-.19),f),a(J(.13,.016,.07,14).translate(0,1.4,0),f)),r.shades&&a(q(.2,.055,.03,.012).translate(0,1.325,-.035),1776927),r.beard&&a(J(.125,.1,.09,16).translate(0,1.235,-.11),c);for(let e of[-1,1]){if(r.shades||a(J(.016,.022,.012,10).translate(e*.055,1.32,-.035),W.duck.eye),r.loose)continue;let t=r.holds===`sausageRoll`?Q(e*.07,1.12,.06):r.holds===`wheel`?Q(e*.13,1.02,.16):Q(e*.13,.8,.02);a(Y(Q(e*.2,1.02,-.18),t,.045),s),a(Y(Q(e*.1,.73,-.15),Q(e*.12,.75,.16),.07),u),a(Y(Q(e*.12,.75,.16),Q(e*.12,.6,.4),.055),u),a(J(.055,.06,.1,12).translate(e*.12,.59,.46),g2.tyre)}return r.holds===`wheel`&&a(new td(.17,.02,8,26).rotateX(-.45).translate(0,1,.19),g2.tyre),r.holds===`sausageRoll`&&(a(Y(Q(-.12,1.17,.09),Q(.12,1.17,.09),.06),0xd39a4e),a(J(.045,.045,.045,10).translate(.165,1.17,.09),0xb0705a)),i}var u4=W.car,d4={paint:6970019,dark:5523338,cream:0xefe6cf,floor:9146258,seat:4161414},f4=[{skin:0xf0c9ad,top:0xb7d3c8,hair:0xd9d6cf,bun:!0},{skin:9067068,top:0xe0a33a,hair:2366488},{skin:0xc98f66,top:5999536,hair:2892060,hat:`beanie`,hatColor:0xd98a4a},{skin:0xe8bd9c,top:8034908,hair:9067062,beard:!0},{skin:7226670,top:0xe6d9b8,hair:1906453,shades:!0},{skin:0xf0c9ad,top:0xc77d9a,hair:0xb5652e,bun:!0},{skin:0xd8a27e,top:5595243,hair:0x9a9a96,hat:`flat`,hatColor:7170652},{skin:0xc08a60,top:5217674,hair:3352095}],p4=e=>[e%2?.42:-.42,1.52,1.45-Math.floor(e/2)*1.08],m4=K.passengers,h4=3,g4=.36,_4=.42,v4=.012,y4=[5595243,5069419,9272170,5919560,4608095,4015700],b4=[9,-7,13,-11,5,-6],x4=4,S4=5,C4={[-1]:[[.36,.19,`above`],[.8,.2,`above`],[.17,.35,`above`],[.82,.48,`beside`],[.55,.36,`above`],[.78,.76,`beside`]],0:[[.23,.22,`above`],[.75,.2,`above`],[.2,.49,`beside`],[.8,.46,`beside`],[.49,.35,`above`],[.8,.75,`beside`]],1:[[.2,.2,`above`],[.64,.19,`above`],[.18,.48,`beside`],[.83,.35,`above`],[.45,.36,`above`],[.22,.76,`beside`]]},w4=(e,t,n)=>Math.min(1,Math.max(0,(e-t)/(n-t))),T4=pn.lerp,E4=e=>e*e*(3-2*e);function e3(e,t,n,r=0,i=0){let a=new V,o=(e,t)=>a.add(X(e,t));for(let t of l4(0,.03,.2,{...e,loose:!0}))a.add(t);o(J(.2,.14,.15,14).translate(0,.74,0),t),o(J(.042,.05,.02,12).translate(0,1.255,.165),5910314),o(J(.036,.026,.03,10).translate(0,1.31,.17),new yi(e.skin).multiplyScalar(.72).getHex());for(let n of[-1,1]){let a=n<0?r:0,s=Q(n*.6,1.44-a,.04-i),c=Q(n*(.42+a*.2),1.16-a*.3,.02-i*.4),l=Q(n*.27,.46,.03),u=Q(n*.4,.12,.02);o(Y(Q(n*.2,1.09,0),c,.055),e.top),o(Y(c,s,.05),e.top),o(J(.075,.08,.03,12).translate(s.x,s.y+.03,s.z+.06),e.skin);for(let t=0;t<5;t++){let r=(t-2)*.36*(t===(n>0?0:4)?1.35:1)-n*.2;o(Y(Q(s.x,s.y+.05,s.z+.06),Q(s.x+Math.sin(r)*.15,s.y+.05+Math.cos(r)*.15,s.z+.06),.019),e.skin)}o(Y(Q(n*.1,.72,0),l,.088),t),o(Y(l,u,.07),t),o(J(.075,.13,.06,12).rotateZ(n*.9).translate(u.x+n*.06,u.y-.02,.05),2830131)}return n&&o(Y(Q(.63,0,.06-i),Q(.61,1.9,.06-i),.032),0xe8c24a),oy(a).children[0].geometry.translate(0,-.85,0)}function t3(e){let t=e.getAttribute(`position`),n=e.morphAttributes.position[1],r=new Set,i=new B,a=new B;for(let e=0;e<24;e++)for(let o of[-1.5,-.4,.4,1.5])for(let s of[t,n]){i.set(Math.cos(e*Math.PI/12),Math.sin(e*Math.PI/12),o);let n=-1/0,c=0;for(let e=0;e<t.count;e++){let t=a.fromBufferAttribute(s,e).dot(i);t>n&&(n=t,c=e)}r.add(c)}return[...r].map(e=>({held:new B().fromBufferAttribute(t,e),lifted:new B().fromBufferAttribute(n,e)}))}var n3=class{root=new V;people;edges;last=0;constructor(){this.root.matrixAutoUpdate=!1;let e=f4.slice(0,6).map((e,t)=>{let n=(n=0,r=0)=>e3(e,y4[t],t===S4,n,r),r=n();return r.morphAttributes.position=[n(.3).getAttribute(`position`),n(0,.45).getAttribute(`position`)],r});this.edges=e.map(t3),this.people=e.map(e=>{let t=new Cs(e,ay());return t.frustumCulled=!1,this.root.add(t),t})}hide(){this.root.visible=!1,this.last=0}pose(e,t,n,r,i,a=()=>{}){this.root.visible=e>=m4.leaves&&e<m4.over;let o=t=>this.last<t&&e>=t&&e-t<.3,s=C4[n];for(let e=1;e<6;e++)o(m4.lands+e*m4.apart)&&a(`thud`,.8,(s[e][0]-.5)*1.2,1+e*.09);for(let e=0;e<6;e++)o(this.leaves(e))&&a(`pop`,.22,(s[e][0]-.5)*1.2);if(o(m4.squeaks)&&a(`squeak`,.5,0),o(m4.bell)&&a(`ding`,1,(s[S4][0]-.5)*1.2),this.last=e,!this.root.visible)return;t.updateMatrixWorld(),this.root.matrix.copy(t.matrixWorld),this.root.matrixWorldNeedsUpdate=!0;let[c,,,,,l]=t.projectionMatrix.elements,u=1/c,d=1/l,f=g4*2*Math.min(u,d*.7)*h4/1.5;this.people.forEach((a,o)=>this.one(a,o,e,t,n,r,i,u,d,f))}leaves(e){return e===S4?m4.off:m4.peels+e*m4.peelApart}one(e,t,n,r,i,a,o,s,c,l){let[u,d,f]=C4[i][t],p=u<.5?-1:1,m=t%2?1:-1,h=m4.lands+t*m4.apart,g=w4(n,m4.leaves+t*.03,h),_=this.leaves(t),v=w4(n,_,t===S4?m4.over:_+m4.drifts);if(e.visible=v<1,!e.visible)return;let[y,b,x]=p4(t),S=Q(i*K.lane.width+y,b+1,-a-2.6+x),C=-S.clone().applyMatrix4(r.matrixWorldInverse).z;S.project(r);let w=E4(g),T=g**1.7,E=Math.sin(v*Math.PI/2)**1.1,D=T4(T4((S.x+1)/2,u,w),p<0?.16:.84,E4(v))+.07*Math.sin(v*9+t)*v*(1-v*.6),O=T4(T4((1-S.y)/2,d,T),.17,E4(v)),k=1/T4(T4(1/(C*l),1/h4,T),1/34,E),A=w4(n,h,h+.14),ee=g<1?0:.14*(1-A);e.rotation.set(-.95*E4(w4(v,0,.7)),0,pn.degToRad(b4[t])+m*(1-g)*1.5+.45*Math.sin(v*8)*v),e.scale.set(l*(1+ee),l*(1-ee*.6),l*T4(T4(1,_4,w4(g,.8,1)),1,w4(v,0,.3))),e.morphTargetInfluences[0]=t===x4?E4(w4(n,m4.squeaks,m4.squeaks+.7))*(1-w4(n,_,_+.2)):0,e.morphTargetInfluences[1]=w4(n,_-.12,_+.1);let te=0,j=0;for(let n of this.edges[t]){let t=n.held.clone().lerp(n.lifted,e.morphTargetInfluences[1]).multiply(e.scale).applyEuler(e.rotation),r=1/Math.max(.5,k-t.z);te=Math.max(te,-p*(t.x*r/(2*s)+(D-.5)*(k*r-1))),j=Math.max(j,-t.y*r/(2*c)+(O-.5)*(k*r-1))}if(f===`above`)O=Math.min(O,o.top-j-v4);else{let e=E4(w4(O+j,o.top-.1,o.top-v4)),t=(p>0?o.right:1-o.left)+te+v4,n=p>0?D:1-D,r=Math.max(n,T4(0,t,e));D=p>0?r:1-r}e.position.set((D-.5)*2*s*k,(.5-O)*2*c*k,-k)}},r3=`M1 14L8 11C8 5 13 1 19 2C25 3 27 9 25 14C29 17 35 15 40 11C41 20 36 28 27 29C17 30 11 25 12 18C9 17 5 16 1 16ZM18 28L17 35L11 37L20 38L22 29ZM26 28L29 34L25 37L33 36L30 27Z`,i3=(e,t,n)=>new B(e,t,n),a3=7304824,o3=0x9a7350,s3=e=>{let t=new yl;return e.forEach(([e,n],r)=>r?t.lineTo(e,n):t.moveTo(e,n)),t.closePath(),t},c3=(e,t,n,r=0)=>{let i=new yl;if(i.absarc(e,t,n,0,Math.PI*2),r){let n=new vl;n.absarc(e,t,r,0,Math.PI*2),i.holes.push(n)}return i},l3=[{color:0xb97a3c,shapes:()=>{let e=new yl;return e.moveTo(-.27,-.24),e.lineTo(.27,-.24),e.lineTo(.27,.05),e.bezierCurveTo(.42,.14,.34,.32,.14,.3),e.lineTo(-.14,.3),e.bezierCurveTo(-.34,.32,-.42,.14,-.27,.05),[e]}},{color:5210005,shapes:()=>{let e=new yl;return e.moveTo(-.32,0),e.quadraticCurveTo(-.08,.26,.17,.03),e.lineTo(.35,.2),e.lineTo(.35,-.2),e.lineTo(.17,-.03),e.quadraticCurveTo(-.08,-.26,-.32,0),[e]}},{color:3818054,shapes:()=>[c3(-.16,-.2,.13,.065),c3(.16,-.2,.13,.065),s3([[-.14,-.1],[-.06,-.13],[.2,.32],[.12,.34]]),s3([[.14,-.1],[.06,-.13],[-.2,.32],[-.12,.34]])]},{color:0xc79a34,shapes:()=>[c3(-.19,0,.16,.075),s3([[-.05,-.05],[.35,-.05],[.35,-.2],[.27,-.2],[.27,-.09],[.2,-.09],[.2,-.17],[.13,-.17],[.13,-.05],[.13,.05],[.35,.05],[-.05,.05]].slice(0,9).concat([[.35,.05],[-.05,.05]]))]},{color:6127466,shapes:()=>{let e=new yl;return e.absellipse(0,-.04,.2,.19,0,Math.PI*2,!1,0),[e,c3(.24,-.02,.12,.065),s3([[-.16,-.12],[-.36,.12],[-.28,.14],[-.12,.04]]),c3(0,.2,.05),s3([[-.13,.12],[.13,.12],[.1,.18],[-.1,.18]])]}},{color:7031352,shapes:()=>[s3([[-.17,.32],[.09,.32],[.09,-.02],[.3,-.1],[.32,-.27],[-.17,-.27]])]}],u3=[0xb9715a,0xe0d3b4,9413530,0xc98f6b,0xd9d6cc,0x9d6a5c,0xb8b08c],d3=[3429995,5208668,6965870,3095104,0xa8763a,4157304];function f3(e){let t=new V,n=(e,n,r,i,a,o,s)=>{let c=X(new yc(e,n,r),s);return c.position.set(i,a,o),t.add(c),c},{shops:r,length:i}=sv(e);for(let{k:e,wide:t,tall:i,mid:a,awning:o,windows:s,door:c}of r){let r=u3[e%u3.length],l=d3[e%d3.length];n(3,i,t,-1.5,i/2,a,r),n(3.24,.16,t+.02,-1.44,i+.06,a,5593178),n(.12,1.78,t-.2,.04,.89,a,l),n(.06,.95,t-1.3,.1,.98,a+.42,0xb7cbcb),n(.06,1.38,.6,.1,.74,c,0xb7cbcb),n(.2,.3,t-.1,.08,1.88,a,l);for(let e of s)n(.08,.98,.66,.02,i-.85,e,0xe9e4d4),n(.08,.84,.52,.05,i-.85,e,8361884);if(o){let e=(t-.3)/8;for(let t=0;t<8;t++){let r=n(.95,.05,e,.54,1.72,a+(t-3.5)*e,t%2?l:0xf0ead8);r.rotation.z=-.42,n(.03,.14,e,.97,1.47,a+(t-3.5)*e,t%2?l:0xf0ead8)}}}{let n=t,i=r,a=e?-1:1,o=(e,t,r,i,a)=>{let o=X(e,t);o.position.set(r,i,a),n.add(o)},s=(e,t,n,r,i,a,s)=>o(new yc(e,t,n),r,i,a,s);i.filter(e=>e.awning).forEach(({mid:e,wide:t},n)=>{let r=n=>e+a*(t/2-n),i=l3[(n+(a<0?3:0))%l3.length],c=r(.6);o(Y(i3(0,0,0),i3(1.25,0,0),.025),a3,.03,3.12,c),o(new H(.44,.44,.06,28).rotateX(Math.PI/2),0xf0ead8,.8,2.62,c),o(new td(.44,.035,6,28),a3,.8,2.62,c);for(let e of i.shapes())o(wv(e,.12,.008).scale(.92,.92,1),i.color,.8,2.62,c);if(n===0)for(let e=0;e<3;e++){let t=r(.45+e*.62),n=[0xd98a3a,8364108,0xe0c04f][e];o(new yc(.62,.2,.54).rotateZ(-.35),o3,.62,.5,t),s(.4,.4,.5,o3,.5,.2,t);for(let e=0;e<3;e++)for(let r=0;r<3;r++)o(J(.085,.085,.085,7),n,.44+e*.18,.67-e*.066,t-.17+r*.17)}if(n===1){let e=r(.95);o(new H(.34,.34,.05,16),0xf0ead8,.7,.72,e),o(Y(i3(0,0,0),i3(0,.7,0),.035),a3,.7,0,e);for(let t of[-1,1]){s(.34,.05,.34,6127498,.7,.44,e+t*.52),s(.34,.42,.05,6127498,.7,.68,e+t*.69);for(let n of[-.14,.14])o(Y(i3(0,0,0),i3(0,.42,0),.02),a3,.7+n,0,e+t*.52)}}if(n===2){let e=r(1.35);for(let[t,n]of[[.42,.44],[.58,.44],[.74,.44],[.32,.68],[.3,.84]])s(n>.5?.04:.13,n>.5?.12:.04,1.4,o3,t,n,e);for(let t of[-.55,.55])s(.5,.05,.06,a3,.56,.4,e+t),s(.06,.4,.06,a3,.34,.2,e+t),s(.06,.4,.06,a3,.78,.2,e+t);o(new H(.22,.19,.72,16),4147788,.6,.36,r(.3)),o(new H(.24,.24,.07,16),3094072,.6,.75,r(.3))}if(n===3){let e=r(.5);o(new H(.25,.25,1.25,20),0x9c3a34,.5,.68,e),o(J(.29,.13,.29,18),0x9c3a34,.5,1.34,e),o(new H(.27,.27,.12,20),2830131,.5,.06,e),s(.03,.05,.24,2830131,.75,1.1,e),s(.3,.05,.03,2830131,.5,1.1,e+a*.255)}if(n%2==0){let e=r(0);o(new H(.035,.06,4,10),a3,.3,2,e),o(Y(i3(0,0,0),i3(.62,0,0),.025),a3,.3,3.8,e),o(new H(.17,.1,.32,12),0xf3ecd2,.3,4.1,e),o(new Sc(.23,.16,12),a3,.3,4.34,e),o(J(.24,.2,.24,12),6258508,.8200000000000001,3.48,e);for(let t=0;t<7;t++)o(J(.065,.065,.065,7),[0xc77d9a,0xe6c94f,0xf0ead8][t%3],.8200000000000001+.2*Math.cos(t*.9),3.54+.07*Math.sin(t*2.3),e+.2*Math.sin(t*.9))}})}let a=oy(t).children[0];return{shape:a.geometry,material:a.material,length:i}}var p3=(e,t,n)=>new B(e,t,n),m3=[0xd8cba8,0xb07f64,0xb9bdb8,0xd6d2c4],h3=0xece5d2,g3=0xb3a98f,_3=3818566,v3=7307120;function y3(e,t,n,r,i,a,o){e(new H(t*1.14,t*1.14,.08,28).rotateZ(Math.PI/2),1908512,n,r,i),e(new H(t,t,.1,28).rotateZ(Math.PI/2),0xf6f5ef,n+.01,r,i);for(let[s,c,l]of[[(a+o/60)/12,.52,.09],[o/60,.8,.06]]){let a=s*Math.PI*2;e(new yc(.03,t*c,t*l).translate(0,t*c/2,0).rotateX(a),1908512,n+.075,r,i)}}function b3(e){let t=new V,n=(e,n,r,i,a,o=0)=>{let s=X(e,n);return s.position.set(r,i,a),s.rotation.y=o,t.add(s),s},r=(e,t,r,i,a,o,s)=>n(new yc(e,t,r),s,i,a,o),i=(e,t,n,i=1.15,a=.62)=>{r(.1,i+.2,a+.2,e+.02,t,n,h3),r(.12,i,a,e+.05,t,n,8361884)},a=(e,t,i,a)=>{for(let n=0;n<4;n++)r(.95-n*.2,.13,t+.5-n*.12,(.95-n*.2)/2,.065+n*.13,e,n%2?g3:h3);for(let o=0;o<a;o++){let s=e+(o/(a-1)-.5)*(t-.4);n(new H(.15,.18,i,16),h3,.3,.52+i/2,s),r(.46,.12,.46,.3,.56,s,h3),r(.46,.12,.46,.3,.5+i,s,h3)}r(.8,.34,t+.2,.16,.74+i,e,h3);let o=new yl;o.moveTo(-t/2-.2,0),o.lineTo(t/2+.2,0),o.lineTo(0,t*.24),o.closePath(),n(new Cu(o,{depth:.6,bevelEnabled:!1}).rotateY(Math.PI/2),m3[1],-.08,.91+i,e),r(.12,1.75,.95,.06,1.4,e,4151888)},o=0,s=[0,1,2,3].map(t=>(t+e)%4);for(let e of s){let t=[6.4,4.6,5.4,4.2][e],s=[5.6,4.5,4.9,4.3][e],c=o-t/2,l=m3[e];if(e===3){r(5,.1,t,-2.6,.05,c,8230240);for(let e=0;e<5;e++)n(J(.62,.62,.55,12),5599306,-1.5-e%2*.3,.5,o-.5-e*.8);r(1.1,1.05,1.1,-.62,.52,c,m3[0]),r(1.25,.12,1.25,-.62,1.08,c,h3),n(new H(.2,.34,.95,16),v3,-.62,1.6,c),n(J(.27,.36,.22,16),v3,-.62,2.2,c),n(J(.17,.19,.17,16),v3,-.62,2.7,c);for(let e of[-1,1])n(Y(p3(0,2.34,e*.23),p3(.1,1.98,e*.31),.07),v3,-.62,0,c),n(Y(p3(.1,1.98,e*.31),p3(.36,2.06,e*.13),.065),v3,-.62,0,c),n(new yc(.26,.04,.2).rotateX(e*.2).rotateZ(.5),v3,-.24,2.13,c+e*.1);n(J(.09,.09,.15,12),9278875,-.62,2.97,c),n(J(.055,.06,.055,10),8029066,-.62,3.08,c+.11)}else{if(r(3,s,t,-1.5,s/2,c,l),r(3.2,.22,t+.06,-1.5,s+.08,c,h3),r(.14,.4,t,.02,.2,c,g3),r(.12,.1,t,.03,s*.56,c,h3),e===0){for(let e of[-1,1])for(let t of[1.5,4.1])i(0,t,c+e*2.5);for(let e of[-.9,0,.9])i(0,4.1,c+e*1.1,.9);a(c,3.4,2.1,4),r(1.5,1.5,1.5,-1.1,s+.85,c,l),r(1.7,.16,1.7,-1.1,s+1.65,c,h3),n(new Sc(1.05,1.1,4).rotateY(Math.PI/4),8365459,-1.1,s+2.25,c),y3(n,.52,-.34,s+.85,c,4,10);for(let e of[1,-1]){let t=new V;y3((e,n,r,i,a)=>{let o=X(e,n);return o.position.set(r,i,a),t.add(o),o},.52,0,0,0,e>0?9:2,e>0?35:50);for(let r of t.children)n(r.geometry.clone().translate(r.position.x,r.position.y,r.position.z).rotateY(-e*Math.PI/2),r.material.color.getHex(),-1.1,s+.85,c+e*.77)}}if(e===1){for(let e of[-1,0,1])e&&i(0,1.45,c+e*1.45,1.3),i(0,3.4,c+e*1.45,.95);r(.12,1.75,.9,.06,1.1,c,5914422);for(let e=0;e<2;e++)r(.5-e*.2,.13,1.4,.25-e*.1,.065+e*.13,c,h3);for(let e of[-1,1])n(J(.32,.36,.32,14),5599306,.42,.86,c+e*.86),n(new H(.24,.17,.5,14),g3,.42,.25,c+e*.86)}if(e===2){a(c,4.2,1.9,5);for(let e of[-1.6,-.55,.55,1.6])i(0,4.15,c+e,.7,.5)}}let u=o-.05;n(new H(.04,.07,3.6,10),_3,.36,1.8,u),n(J(.2,.22,.2,14),0xf3ecd2,.36,3.75,u),n(new H(.05,.16,.12,12),_3,.36,3.98,u),n(Y(p3(0,0,0),p3(.64,0,0),.025),_3,.36,3.32,u),n(q(.5,.72,.03,.01),e%2?4156326:0xf0ead8,.72,2.95,u),o-=t}let c=oy(t).children[0];return{shape:c.geometry,material:c.material,length:-o}}var x3=K.lane.width,S3=x3*1.5;function C3(e,t,n,r,i,a){let o=X(new Tu(e,t).rotateX(-Math.PI/2),n);return o.position.set(r,a,i),o}function w3(){let e=new V,t=new V,n=new V,r=new V,i=new V,a=new V,o=[];e.add(t,r,i,a),a.add(function(){let e=[],t=(t,n,r,i,a=0)=>{e.push(sy(t.translate(r,i,a),n))},n=0xd8d4c5;for(let e of[-1,1]){t(new Tu(13,8.4),0xb9b6a7,e*10.6,4.2),t(new Tu(13.4,.6),n,e*10.6,8.5,.05);for(let n=0;n<4;n++)for(let r of[2.7,6])t(new Tu(1.2,1.8),0x9aa6a4,e*(6.1+n*3),r,.1);for(let r of[4.35,5.35])t(new Tu(.62,8.2),n,e*r,4.1,.3)}let r=new yl;r.moveTo(-6,0),r.lineTo(-6,9.6),r.lineTo(6,9.6),r.lineTo(6,0),r.lineTo(3.7,0),r.lineTo(3.7,3.6),r.absarc(0,3.6,3.7,0,Math.PI,!1),r.lineTo(-3.7,0),r.closePath(),t(new Tu(8,8),0x9ea39c,0,3.6,-.3),t(new Eu(r,30),0xc9c5b4,0,0,.15);let i=new yl;i.moveTo(-6.7,0),i.lineTo(6.7,0),i.lineTo(0,3),t(new Eu(i),n,0,9.5,.35),t(new Tu(4.6,8.4),0xb9b6a7,0,14.4,-.1),t(new Tu(5.3,.6),n,0,18.7);let a=new yl;a.moveTo(-2.7,0),a.lineTo(2.7,0),a.lineTo(0,5.4),t(new Eu(a),9415582,0,19),t(new xc(1.8,40),4870740,0,15.9,.05),t(new xc(1.58,40),0xf0eee4,0,15.9,.1),t(new Tu(.26,.9).translate(0,.45,0).rotateZ(-1.9),3422524,0,15.9,.15),t(new Tu(.18,1.3).translate(0,.65,0).rotateZ(1.2),3422524,0,15.9,.16);let o=new Cs(Tv(e),new as({vertexColors:!0,fog:!1}));return o.position.z=-72,o.scale.y=.78,o}()),r.add(n);let s=[],c=[],l=(e,t,n)=>{let r=new sc(e.geometry,e.material,t.length);r.frustumCulled=!1,s.push({node:r,spots:t}),n.add(r)},u=function(e){return()=>(e=e*1664525+0x3c6ef35f>>>0)/4294967296}(7),d=new V;d.add(C3(S3*2,102,W.road,0,-39,0));for(let e of[-1,1]){let s=X(q(.22,.16,102,.03),W.kerb,`kerb`);s.position.set(e*(S3+.11),.05,-39),d.add(s),r.add(C3(40,102,W.grass,e*(S3+20.2),-39,.09));for(let t of[i,a])t.add(C3(40,102,W.pavement,e*(S3+20.2),-39,.09));d.add(C3(.1,102,W.line,e*(S3-.17),-39,.006));let l=[];for(let t=10;t>-93.6;t-=3.6)l.push(new Tu(.12,1.7).rotateX(-Math.PI/2).translate(e*x3/2,.006,t));t.add(X(Tv(l),W.line));for(let[t,r]of[[W.hedge,0],[W.hedgeLight,.35]]){let i=new sc(J(1,1,1,14),X(new bo,t).material,80),a=new ur,o=Array.from({length:10},()=>[u(),u(),u()]);for(let t=0;t<80;t++){let[n,s,c]=o[t%10],l=.8+n*.35;a.makeScale(l,r?l*.7:l*1.05,l*1.15),a.setPosition(e*(S3+3.1+s*.3),r?1:.6,12-t*1.4-c*.5),i.setMatrixAt(t,a)}i.frustumCulled=!1,n.add(i)}for(let t=0;t<5;t++){let n=1+u()*.5,r=e*(S3+5+u()*3);c.push({x:r,y:0,z:-14-t*12-u()*6,size:new B(n,n,n)})}for(let[t,{shape:n,material:r,length:s}]of[[i,f3(e<0?0:3)],[a,b3(e<0?0:2)]]){let i=Math.ceil(102/s)+1,a=new sc(n,r,i),c=new ur().makeRotationY(e<0?0:Math.PI);for(let t=0;t<i;t++)a.setMatrixAt(t,c.setPosition(e*(S3+2.3),.09,12-(t+(e<0?0:1))*s));a.frustumCulled=!1,o.push({node:a,length:s}),t.add(a)}}l(X(new xc(1,32).rotateX(-Math.PI/2),W.damp),[[1,-4,1.6],[-1,-11,2.2],[1,-24,2.6],[-1,-38,1.8],[1,-55,2.4]].map(([e,t,n])=>({x:e*(S3-.42),y:.004,z:t,size:new B(.13,1,n)})),e),l(oy(new V().add(X(new H(.16,.22,2.4,14).translate(0,1.2,0),W.trunk),X(J(1.3,1.4,1.3).translate(0,3.2,0),W.hedge),X(J(.9,.85,.9).translate(.55,3.9,.3),W.hedgeLight))).children[0],c,r);let f=[],p=(e,t,n,r,i)=>{f.push(sy(e.translate(n,r,i),t))};for(let[e,t,n]of[[-14,27,9],[-7,29,7],[13,36,11],[21,34,8],[2,46,10]])p(J(n,n*.2,1,40),W.cloud,e,t,-88);for(let[e,t,n,r,i]of[[-24,-84,34,9,W.hillFar],[26,-86,38,11,W.hillFar],[4,-80,30,5.5,W.hill]])p(J(n,r,6,48),i,e,0,t);e.add(new Cs(Tv(f),new as({vertexColors:!0,fog:!1})),oy(d),oy(t));let m=new ur,h=new B,g=new mn,_=e=>{t.position.z=e%3.6,n.position.z=e%14;for(let{node:t,length:n}of o)t.position.z=e%n;for(let{node:t,spots:n}of s)n.forEach(({x:n,y:r,z:i,size:a},o)=>t.setMatrixAt(o,m.compose(h.set(n,r,12-((12-i-e)%86+86)%86),g,a))),t.instanceMatrix.needsUpdate=!0};return _(0),{root:e,scroll:_,dress:e=>{r.visible=e===`lane`,i.visible=e===`shops`,a.visible=e===`civic`}}}var T3={width:2,lift:1.2,turn:.2,lane:{x:-3.75,y:0,scale:1},town:{x:-3.69,y:.6,scale:.625}},E3=1.3,e6={bucket:0xd8762f,rim:0xb85f22,ladder:0xc9cecd,rung:0xaeb4b3,bag:0x9c3a34,lid:8794155,letter:0xf6f1e2,stamp:4165492,navy:3095632,water:0xa9cdd8,dark:2500907,metal:9146771};function t6(e){let t=e.legs??`stand`,n=t===`sit`?-.56:.03,r=e.trousers??5069419,i=[],a=(e,t)=>{i.push(X(e,t))};l4(0,n,.2,{...e,loose:!0}).forEach((t,r)=>{r&&(e.nod||e.turn)&&t.geometry.translate(0,-1.16-n,0).rotateX(e.nod??0).rotateY(e.turn??0).translate(0,1.16+n,0),i.push(t)}),a(J(.19,.13,.15,14).translate(0,.72+n,-.02),r),e.apron&&a(q(.3,.5,.05,.02).translate(0,.8+n,.13),e.apron);for(let i of[-1,1]){let o=Q(i*.1,.7+n,-.02),s=t===`hang`?i>0==!!e.kick?.24:-.02:0,c=t===`perch`?Q(i*.12,.68,.36):t===`sit`?Q(i*.17,.16,.36):Q(i*.11,.4+s*.3,s),l=t===`perch`?Q(i*.12,.3,.38):t===`sit`?Q(i*.22,.08,.72):Q(i*.11,.07+s*.4,t===`hang`?s*.3-.08:0);a(Y(o,c,.085),r),a(Y(c,l,e.shorts?.052:.07),e.shorts?e.skin:r),a(J(.07,t===`sit`?.12:.06,t===`sit`?.07:.12,10).translate(l.x,l.y,l.z+.04),2830131);let u=(i<0?e.handL:e.handR)??Q(i*.3,.68+n,.05);a(Y(Q(i*.2,1.08+n,0),u,.05),e.top),a(J(.055,.055,.055,10).translate(u.x,u.y,u.z),e.skin)}return i}function n6(...e){let[t,...n]=e.map(e=>oy(new V().add(...e)).children[0]);return n.length&&(t.geometry.morphAttributes.position=n.map(e=>{let n=e.geometry.getAttribute(`position`);if(n.count!==t.geometry.getAttribute(`position`).count)throw Error(`shapes differ`);return n})),t.updateMorphTargets(),t.frustumCulled=!1,t}function r6(e,t){let n=[];for(let r of[-1,1])n.push(X(Y(Q(r*.26,-t,0),Q(r*.26,e,0),.035),e6.ladder));for(let r=.3-Math.floor(t/.3)*.3;r<e-.1;r+=.3)n.push(X(Y(Q(-.26,r,0),Q(.26,r,0),.026),e6.rung));return n}function i6(e=.27){return[X(new H(e,e*.76,e*1.75,24).translate(0,e*.87,0),e6.bucket),X(new td(e,.03,8,26).rotateX(Math.PI/2).translate(0,e*1.75,0),e6.rim),X(new H(e*.9,e*.9,.02,24).translate(0,e*1.76,0),5917242),X(new td(e*1.02,.018,6,22,Math.PI).translate(0,e*1.6,0),e6.metal)]}function a6(e){let t=[],n=(e,n)=>{t.push(X(e,n))};n(q(.56,e?.5:.72,.44,.09).translate(0,e?.42:.56,0),e6.bag),n(q(.6,.09,.48,.04).rotateX(e?-1.25:0).translate(0,e?.74:.95,e?-.3:0),e6.lid),n(e?q(.44,.03,.32,.01).translate(0,.67,0):q(.34,.2,.02,.01).translate(.02,.98,.02),e?3810595:e6.letter),n(q(.3,.2,.02,.01).translate(0,e?.45:.6,.23),e6.letter),n(Y(Q(-.22,1.1,-.3),Q(.22,1.1,-.3),.03),e6.dark);for(let e of[-1,1])n(new H(.15,.15,.07,20).rotateZ(Math.PI/2).translate(e*.32,.15,-.06),e6.dark),n(Y(Q(e*.22,.5,-.22),Q(e*.22,1.1,-.3),.024),e6.metal);return t}function o6(e){return[X(new yc(e,e*.66,.012),e6.letter),X(new yc(e*.17,e*.2,.018).translate(e*.36,e*.18,0),e6.stamp),...[[0,.4],[-.09,.3],[-.18,.36]].map(([t,n])=>X(new yc(e*n,e*.035,.018).translate(-e*.05,e*t,0),5593178))]}var s6=()=>[X(new H(.36,.36,.26,26).rotateZ(Math.PI/2),e6.dark),X(new H(.22,.22,.29,22).rotateZ(Math.PI/2),e6.ladder),...[0,1,2,3].map(e=>X(new H(.03,.03,.305,8).rotateZ(Math.PI/2).translate(0,.13*Math.sin(e*Math.PI/2),.13*Math.cos(e*Math.PI/2)),3422524))],c6=()=>[X(q(.5,.74,.52,.05),5205848),X(q(.56,.08,.6,.03).translate(0,.4,0),4151879),...[-1,1].map(e=>X(new H(.1,.1,.06,16).rotateZ(Math.PI/2).translate(e*.24,-.32,-.26),e6.dark))],$=(e,t,n)=>Math.min(1,Math.max(0,(e-t)/(n-t))),l6=e=>e*e*(3-2*e),u6=pn.lerp;function d6(e,t,n,r,i=1,a=0,o=0){let s=new ur().compose(Q(t,n,r),new mn().setFromEuler(new br(0,o,a,`YXZ`)),Q(i,i,i));for(let t of e)t.geometry.applyMatrix4(s);return e}var f6=0xb98d57,p6=0xd9742c,m6=0xf0ead8,h6=0xc98f4a,g6=.84,_6=.98,v6=1.62,y6=-1.4,b6=-.75,x6=-2.5,S6=[-.28,-1.03,-1.78,-2.53],C6=.36,w6=-.95,T6=[{skin:1578e4,top:0x9a9c8a,hair:7029286,beard:!0,hat:`hard`,hatColor:0xf3ecd2,trousers:599e4},{skin:5913128,top:0xd9742c,hair:2038295,hat:`hard`,hatColor:0xe6c94f,trousers:4608095},{skin:0xc58a62,top:6258570,hair:2760731,bun:!0,hat:`hard`,hatColor:0xf3ecd2,trousers:5919560},{skin:0xe8b894,top:8228698,hair:0xb9b4aa,beard:!0,hat:`hard`,hatColor:0xe6c94f,trousers:5595243}],E6=(e,t,n)=>[X(new H(.085,.075,.17,14).translate(e,t,n),m6),X(new td(.05,.016,6,12).translate(e+.1,t,n),m6),X(new H(.07,.07,.01,14).translate(e,t+.085,n),8014634)];function eb(e,t,n){let r=t===`sit`?-.56:.03,[i,a,o]={rest:[.2,.92,.3],sip:[.1,1.2,.24],cheers:[.3,1.62,.2],catch:[.2,.96,.32],dunk:[.14,.98,.34]}[n],s=n===`catch`?Q(-.24,1.42+r,.42):n===`dunk`?Q(.02,1.2+r,.34):Q(-.26,.76+r,.24);return[...t6({...T6[e],legs:t,handR:Q(i,a+r,o),handL:s,nod:n===`sip`?-.12:n===`dunk`?.25:0}),...E6(i,a+r+.1,o+.05)]}var tb=e=>[-1,1].flatMap(t=>[X(Y(Q(_6+t*.12,.78,e),Q(_6+t*.36,0,e+.2),.04),p6),X(Y(Q(_6+t*.12,.78,e),Q(_6+t*.36,0,e-.2),.04),p6),X(Y(Q(_6+t*.27,.36,e-.12),Q(_6+t*.27,.36,e+.12),.026),p6)]).concat(X(q(.42,.08,.12,.02).translate(_6,.78,e),p6)),nb=()=>[X(q(.46,.09,v6*2,.02).translate(0,.02,0),f6),...[-1,1].map(e=>X(new yc(.47,.095,.05).translate(0,.02,e*1.5),9398846))],rb=e=>e+.06-.6*E3;function ib(){let e=e=>{for(let t of e)t.geometry.translate(-.98,0,1.4).rotateY(C6).translate(_6,0,y6);return e},t=(...t)=>e([...tb(b6),...tb(x6),...d6(nb(),_6,g6,y6),...S6.flatMap((e,n)=>d6(eb(n,`perch`,t[n]),_6,rb(g6),e,E3,0,w6))]);return n6(t(`rest`,`rest`,`rest`,`rest`),t(`sip`,`rest`,`sip`,`rest`),t(`rest`,`sip`,`rest`,`sip`),t(`cheers`,`cheers`,`cheers`,`cheers`))}var ab=[{skin:1578e4,top:6965870,hair:0xd9d5cb,bun:!0,trousers:9272170},{skin:5913128,top:4015700,hair:2038295,trousers:4015700},{skin:0xe8b894,top:4165492,hair:0xb06a34,hat:`beanie`,hatColor:0xe0a83a,trousers:4608095}],ob=[[.42,.42],[.92,.06],[1.42,-.3]];function sb(){let e=e=>[X(Y(Q(.3,0,-.655),Q(.3,2.75,-.655),.045),9146771),X(new yc(.86,.68,.05).translate(.3,2.75,-.58),0xe9eadf),...ab.flatMap((t,n)=>{let r=e===`sit`&&n===0,i={...t,legs:r?`sit`:`stand`},a=r?-.56:0;e===`look`&&(i.turn=-1.2),e===`watch`&&(i.handL=Q(.03,1.1,.34),i.nod=.3,i.turn=-.1),e===`droop`&&(i.nod=.42),r&&(i.handR=Q(.13,1+a,.42),i.handL=Q(-.13,1+a,.42),i.nod=.3);let o=i.handL??Q(-.3,.68+a,.05);return d6([...t6(i),X(J(.075,.06,.075,12).translate(o.x,o.y+.045,o.z),0xe6b83a),...n?[]:[X(q(.18,.3,.3,.05).translate(-.34,.66+a,-.04),4157304)]],ob[n][0],0,ob[n][1],E3)})];return n6(e(`wait`),e(`look`),e(`watch`),e(`sit`),e(`droop`))}function cb(){let e=document.createElement(`canvas`);e.width=256,e.height=196;let t=e.getContext(`2d`);t.fillStyle=`#1f57a4`,t.fillRect(0,0,256,196),t.fillStyle=`#ffffff`,t.font=`700 82px Overpass`,t.textAlign=`center`,t.textBaseline=`middle`,G.busStop.forEach((e,n)=>t.fillText(e,128,62+n*82));let n=new hc(e);n.colorSpace=pt,n.anisotropy=8;let r=new Cs(new Tu(.78,.6),new as({map:n}));return r.position.set(.3,2.75,-.548),r}function lb(e,t,n,r){let i=e.morphTargetInfluences;if(i.fill(0),n===null){i[0]=l6(t.look);return}if(t.version===`B`){let e=l6($(n,.35,.7))*(1-l6($(n,2,2.4)));i[0]=l6(t.look)*(1-e),i[3]=e;return}let a=l6($(n,-.95,-.65)),o=l6($(n,.1,.35)),s=l6($(n,1.05,1.35)),c=r?$(n,1.2,1.21):l6($(n,1.35,1.75));i[0]=a*(1-o),i[1]=o*(1-s),i[2]=c,i[3]=0}var ub={A:[[.35,`tick`,.9],[.6,`tick`,.9,.9],[.85,`tick`,.9],[1.72,`flop`,.3]],B:[]},db=.28,fb=-1.15,pb=(e,t,n,r)=>[X(q(.24,.27,.16,.04).translate(e,t-.2,n),r),X(new td(.07,.014,6,14,Math.PI).translate(e,t-.07,n),r)],mb=(e,t,n,r,i=.05)=>[X(new td(r,i/2,8,24).rotateY(Math.PI/2).translate(e,t,n),e6.dark),...[0,1,2].map(i=>X(Y(Q(e,t+r*Math.cos(i*1.047),n+r*Math.sin(i*1.047)),Q(e,t-r*Math.cos(i*1.047),n-r*Math.sin(i*1.047)),.01),e6.metal))],hb={skin:9067068,top:0xe0a53f,hair:2760731,bun:!0,trousers:5069419},gb={skin:1578e4,top:5925722,hair:0xd9d5cb,hat:`flat`,hatColor:7301724,trousers:7300698},_b=[e=>{let t=e===`react`;return d6([...t6({...hb,turn:t?fb:.1,handR:t?Q(.16,1.18,.24):void 0}),...pb(-.32,.68,.05,0xdcd3bd),...t?pb(.2,1.12,.24,4157304):pb(.32,.68,.05,4157304),X(Y(Q(t?.2:.32,t?.98:.6,t?.24:.02),Q(t?.28:.42,t?1.4:1.02,t?.2:-.04),.045),0xd39a4e)],t?db:0,0,0,E3)},e=>{let t=e===`react`,n=t?Q(.24,1.14,.26):Q(.32,.72,.1),r=t?2.02:.1,i=new Sc(t?.62:.075,t?.3:.52,8,1,!1).translate(n.x,t?1.95:.4,n.z);return d6([...t6({...gb,turn:t?fb:-.1,nod:t?-.1:0,handR:n}),...pb(-.32,.68,.05,0xa8763a),X(i,3495531),X(Y(n,Q(n.x,r,n.z),.02),e6.dark)],0,0,0,E3)},e=>{let t=e===`react`;return d6(t6({skin:0xc58a62,top:0xd98a4e,hair:2760731,bun:!0,trousers:4015700,shorts:!0,legs:t?`stand`:`hang`,kick:e===`busy`,turn:t?fb:0,handL:t?Q(-.24,.84,.06):Q(-.25,e===`busy`?1.12:.92,e===`busy`?.3:.06),handR:t?Q(.24,.84,.06):Q(.25,e===`busy`?.92:1.12,e===`busy`?.06:.3)}),t?db:0,0,0,E3)},e=>{let t=e===`react`,n=t?.38:.52;return d6([...t6({skin:0xe0b08e,top:7309978,hair:9067052,trousers:4608095,turn:t?fb:0,nod:t?0:e===`busy`?.35:.1,handL:Q(-.19,.94,n-.18),handR:Q(.19,.94,n-.18)}),X(Y(Q(-.2,.94,n-.18),Q(.2,.94,n-.18),.025),e6.dark),...[-1,1].flatMap(e=>[X(Y(Q(e*.19,.94,n-.18),Q(e*.19,.18,n+.4),.022),e6.metal),X(new H(.11,.11,.05,16).rotateZ(Math.PI/2).translate(e*.22,.11,n+.42),e6.dark),X(new H(.11,.11,.05,16).rotateZ(Math.PI/2).translate(e*.22,.11,n-.02),e6.dark)]),X(q(.36,.26,.42,.08).translate(0,.42,n+.2),8014679),X(J(.2,.2,.2,14).translate(0,.62,n+.06),8014679),X(J(.1,.11,.1,14).translate(0,.62,n+.26),0xe8b894),X(q(.32,.1,.3,.04).translate(0,.5,n+.3),0xe6c94f)],t?db:0,0,0,E3)},e=>{let t=e===`react`||e===`clap`;return d6([...d6(t6({skin:5913128,top:0xa8505e,hair:2038295,trousers:5595243,legs:`sit`,turn:t?fb:0,...t?Object.fromEntries(Object.entries(e===`clap`?{handL:Q(-.03,1.06,.36),handR:Q(.03,1.06,.36)}:{handL:Q(-.27,1.08,.32),handR:Q(.27,1.08,.32)}).map(([e,t])=>[e,t.setY(t.y-.56)])):{handL:Q(-.32,.36,.14),handR:Q(.32,.36,.14)}}),0,.34,0),...[-1,1].flatMap(e=>mb(e*.33,.34,-.02,.32)),X(q(.46,.08,.46,.03).translate(0,.42,.06),e6.navy),X(q(.46,.5,.07,.03).translate(0,.72,-.24),e6.navy),...[-1,1].flatMap(e=>[X(Y(Q(e*.24,.42,.26),Q(e*.2,.26,.74),.024),e6.metal),X(new H(.08,.08,.04,14).rotateZ(Math.PI/2).translate(e*.24,.08,.5),e6.dark),X(Y(Q(e*.24,.42,.26),Q(e*.24,.1,.5),.02),e6.metal)]),X(q(.42,.03,.2,.01).translate(0,.34,.74),e6.dark)],0,0,0,E3)},e=>{let t=e===`react`,n=t?Q(-.24,1.32,.42):Q(.2,1.3,.02),r=t6({skin:0xe8b894,top:5208668,hair:7029286,beard:!0,trousers:4015700,turn:t?fb:e===`busy`?.35:-.05,handR:n,handL:t?Q(-.36,1.26,.34):void 0}),i=new yc(t?.22:.05,t?.13:.2,t?.03:.1);return t&&i.rotateY(fb),d6([...r,X(i.translate(n.x+(t?-.03:.02),n.y+.06,n.z),1776927)],0,0,0,E3)}];function vb(e,t,n,r){let i=e.morphTargetInfluences,a=t.state===`going`?l6($(t.time,.3,.55))*(1-l6($(t.time,2.6,3))):0,o=t.who===4?Math.sin($(t.time,1,1.5)*Math.PI)**3*a:0,s=t.who===2?11:1.3;i[0]=r?0:(.5-.5*Math.cos(n*s+t.id))*(1-a),i[1]=a-o,i[2]=o,e.position.y=t.who===2&&!r?.05*Math.abs(Math.sin(n*s/2))*(1-a):0}var yb=K.lane.width*1.5,bb=.09,xb=3.9,Sb=1.1,Cb=.35,wb=.95,Tb=3.05,Eb=2.5599999999999996,e8=25,t8=4,n8=Q(0,0,0),r8=Q(1.3,1.3,1.3),i8=new mn,a8=new br,o8=new ur,s8=.82,c8=1,l8=1.3,u8=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)},d8={skin:0xe0b08e,top:0xe9dfc4,hair:7031354,hat:`beanie`,hatColor:6965870,trousers:5008006,apron:5008006},f8={skin:9067068,top:e6.bag,hair:2366488,trousers:e6.navy,shorts:!0},p8=()=>[X(Y(Q(0,0,0),Q(.07,.17,0),.02),e6.metal),X(q(.05,.05,.36,.015).translate(.09,.19,0),e6.dark)];function m8(){let e=(e,t=0)=>[...d6(r6(3.55,Sb),0,0,0,1,-.35),...d6(i6(),.12,1.25,.34),...d6([...t6({...d8,nod:t,handL:Q(-.26,1.02,.12),handR:Q(.42,e,.08)}),...d6(p8(),.42,e,.08,.77)],.6,1.4,.2,E3)];return n6(e(1.52),e(1),e(1.25,.5))}function h8(){let e=(e,t=0)=>[...d6([...t6({...f8,nod:t,hat:`peaked`,hatColor:e6.navy,handL:Q(-.33,1.08,-.06),handR:Q(.36+e,.78,.1-e*.3)}),...d6(o6(.3),.46+e,.76,.12-e*.3)],1.35,0,0,E3),...d6(a6(!1),.62,0,.12,E3)];return n6(e(0),e(.24,.35))}var g8=(e,t)=>({A:{x:e,z:t},B:{x:e,z:t}}),_8=class{root=new V;waiting;sets;wheels=new Map;heard=new Map;pigeons;constructor(){let e=n6([X(J(.1,.1,.17,14).rotateX(-.25).translate(0,.17,0),9279388),X(J(.055,.06,.06,12).translate(0,.32,.13),6714746),X(J(.06,.09,.06,12).translate(0,.25,.1),7309952),X(q(.1,.03,.16,.01).rotateX(.15).translate(0,.14,-.2),5002585),X(new Sc(.018,.05,8).rotateX(Math.PI/2).translate(0,.315,.205),3817282),...[-1,1].map(e=>X(Y(Q(e*.04,0,.01),Q(e*.04,.1,0),.012),0xb56a5a))]);this.pigeons=new sc(e.geometry,e.material,8),this.pigeons.frustumCulled=!1,this.root.add(this.pigeons);let t=(e,t,[n,r,i,a])=>{let o=new V,s=uy(n,r,.35);return e.position.x=t,s.position.set(i,.012,a),o.add(e,s),this.root.add(o),o},n=(e,n,r)=>{let i=e();return[0,1].map(e=>{let a=e?new Cs(i.geometry,i.material):i;return a.frustumCulled=!1,a.updateMorphTargets(),t(a,n,r)})};this.waiting={cleaner:n(m8,wb,[1.2,1.1,1.25,.1]),postie:n(h8,0,[1.9,1.1,1.25,.1]),builders:n(ib,0,[1.4,4,1.05,-1.4]),queue:n(sb,0,[1.9,1.7,.92,.06]),passer:_b.map(e=>n6(e(`idle`),e(`busy`),e(`react`),e(`clap`))).map(e=>t(e,1.2,[1.1,1.1,1.2,.05]))};for(let e of this.waiting.queue)e.add(cb());this.sets={cleaner:function(){let e=new V,t=m8(),n=n6(r6(3.55,Sb)),r=n6(i6()),i={...d8,legs:`hang`,handL:Q(-.2,1.62,0),handR:Q(.2,1.62,0)},a=n6(d6(t6(i),0,0,0,E3),d6(t6({...i,kick:!0}),0,0,0,E3)),o=n6(d6(t6({...d8,legs:`sit`,handL:Q(-.36,.12,.1),handR:Q(.36,.12,.1)}),0,0,0,E3)),s=n6(p8()),c=new Cs(new xc(1,36).rotateX(-Math.PI/2),new as({color:e6.water,transparent:!0,opacity:.7,depthWrite:!1})),l=n6(Array.from({length:9},(e,t)=>X(J(.035,.075,.035,8).translate(.42*Math.cos(t*.7),t%3*.05,.42*Math.sin(t*.7)),e6.water))),u=uy(1.1,1.1,.35);return e.add(t,n,r,a,o,s,c,l,u),{root:e,show:({version:e,tall:i,next:d},f)=>{let p=i-xb,m=e===`A`;for(let e of[n,r,a,o,s,c,l])e.visible=m;if(t.visible=!m,!m){let e=l6($(f,.05,.8)),n=Math.sin(e*Math.PI);t.position.set(wb,u6(p,d.tall-xb,e),-d.on*e),t.rotation.set(.1*Math.sin($(f,.8,1.2)*Math.PI*2)*(1-$(f,.8,1.2)),0,Cb*n+.06*Math.sin($(f,0,.8)*20)*n),t.morphTargetInfluences[0]=f<1.5?0:.5-.5*Math.cos((f-1.5)*5),t.morphTargetInfluences[1]=.4*Math.sin($(f,.9,1.4)*Math.PI),u.position.set(1.4,.012,-d.on*e+.1);return}let h=$(f,0,.5)**1.8;n.position.set(wb,u6(p,.05,h),0),n.rotation.set(-Math.PI/2*h,0,-.35*(1-h),`YXZ`);let g=$(f,.15,l8),_=$(f,l8,1.55);r.position.set(u6(1.07,1.5,g),u6(1.25+p,1.27,g)+11.6*g*(1-g)+.09*Math.sin(_*Math.PI),u6(.34,.1,g)),r.rotation.set(.12*Math.sin(_*Math.PI),0,Math.PI*3*g+.1*_);let v=Eb+p-1.62*E3,y=l6($(f,0,.25)),b=$(f,s8,c8)**2;a.visible=f<s8,o.visible=!a.visible,a.position.set(u6(1.55,1.95,y),u6(1.4+p,v,y),.2),a.rotation.z=.07*Math.sin(f*11),a.morphTargetInfluences[0]=.5+.5*Math.sin(f*22),o.position.set(u6(1.95,1.5,b),u6(v+.7,0,b)+.05*Math.sin($(f,c8,1.15)*Math.PI),.1);let x=$(f,2,2.55);s.visible=f>.2,s.position.set(2.1399999999999997,Tb+p+.25-.72*x**1.6,0),s.rotation.z=-.15;let S=l6($(f,1.32,1.9));c.visible=S>0,c.position.set(1.35,.014,.25),c.scale.set(.95*S,1,1.15*S);let C=$(f,l8,1.7000000000000002);l.visible=C>0&&C<1,l.position.set(1.5,.85-.8*C*C,.1),l.scale.setScalar(.7+C*.9),u.position.set(1.5,.013,.2)},hits:g8(.6499999999999999,.25),cues:{A:[[0,`ladder`,.45],[c8,`flop`,.4],[l8,`bonk`,1],[1.35,`splash`,.5],[2,`squeak`,.4]],B:[[0,`ladder`,.45],[.8,`thunk`,.6],[1.6,`squeak`,.5]]}}}(),postie:function(){let e=new V,t=h8(),n=n6(a6(!0)),r=(e,t)=>({...f8,legs:`sit`,handL:Q(-.44,e,.12),handR:Q(.44,t,.12)}),i=n6(d6(t6(r(.98,1.02)),0,0,0,E3),d6(t6(r(.14,.14)),0,0,0,E3)),a=n6([X(new H(.2,.155,.1,20),e6.navy),X(new H(.157,.157,.035,20).translate(0,-.05,0),2304044),X(J(.12,.012,.07,12).translate(0,-.06,.17),2304044)]);a.scale.setScalar(E3);let o=n6(o6(.34)),s=new sc(o.geometry,o.material,e8),c=uy(1.7,1.2,.35);s.frustumCulled=!1,c.position.set(.95,.012,.15),e.add(t,n,i,a,s,c);let l=new ur,u=new mn,d=new br,f=Q(0,0,0),p=Q(1,1,1),m=Q(2.34,.95,0);return{root:e,show:({version:e},r)=>{let o=r>=.15;if(t.visible=!o,n.visible=i.visible=a.visible=s.visible=o,t.position.y=.05*Math.sin($(r,0,.15)*Math.PI),t.morphTargetInfluences.fill(0),!o)return;let c=$(r,.15,.6);n.position.set(.62,.22*Math.sin(Math.min(1,c*1.6)*Math.PI),.12),n.rotation.set(-.18*Math.sin(c*Math.PI),0,0),n.scale.setScalar(E3);let h=$(r,.15,.4)**2;i.position.set(1.45,.7*(1-h),.05),i.morphTargetInfluences[0]=l6($(r,1.1,1.6));let g=$(r,.15,.9),_=$(r,.9,1.05);a.position.set(1.47,u6(1.95,1.16,g)+4.4*g*(1-g)+.05*Math.sin(_*Math.PI),.07),a.rotation.set(0,Math.PI*4*g,.1);for(let t=0;t<e8;t++){let[n,i,a,o]=[u8(t,1),u8(t,2),u8(t,3),u8(t,4)],c=1.7+n*2.1,h=.15+i*1.95,g=-1.2+a*2.5,_=.15+o*.12,v=$(r,_,_+.4);if(p.setScalar(1),e===`A`){let e=$(r,_+.4,_+1.3+c*.35),o=Math.sin(e*9+t)*.25*(1-e);f.set(u6(.62,h,.6*v+.4*e)+o*.6,e?u6(c,.02+t*.002,e):u6(.9,c,1-(1-v)**2.2),u6(.12,g,.6*v+.4*e));let s=1-l6($(e,.75,1));d.set(-Math.PI/2+s*(n*5+r*(2+i*3)),s*(i*5+r*2),a*6+s*r*2)}else{let e=t===24,o=$(r,.75+t*.065,.97+t*.065),s=.08*Math.sin(r*6+t);f.set(u6(.62,h*.7,v),u6(.9,c*.75+.4,1-(1-v)**2.2)+s,u6(.12,g*.8,v)).lerp(m,l6(o));let l=l6(o);d.set(u6(n*5+r*2,Math.PI/2,l),u6(i*5,0,l),u6(a*6+r,0,l)),o>=1&&(p.setScalar(+!!e),e&&(f.x=2.28,d.z=.16*Math.sin($(r,2.55,3)*25)*(1-$(r,2.55,3))-.12))}s.setMatrixAt(t,l.compose(f,u.setFromEuler(d),p))}s.instanceMatrix.needsUpdate=!0},hits:g8(.5,.55),cues:{A:[[0,`flop`,.5],[.15,`flutter`,.6]],B:[[0,`flop`,.5],[.15,`flutter`,.5],...Array.from({length:12},(e,t)=>[.97+t*.13,`paper`,.22,1.2+t%3*.1]),[2.56,`lid`,.5]]}}}(),builders:function(){let e=new V,t=n6(tb(0)),n=n6(tb(0)),r=n6(nb()),i=T6.map((e,t)=>n6(...[eb(t,`perch`,`rest`),eb(t,`sit`,`rest`),eb(t,`sit`,`catch`),eb(t,`sit`,`dunk`),eb(t,`perch`,`sip`)].map(e=>d6(e,0,0,0,E3)))),a=n6([X(new H(.15,.15,.05,20),h6),...[0,1,2,3,4].map(e=>X(new H(.014,.014,.056,6).translate(.08*Math.cos(e*1.257),0,.08*Math.sin(e*1.257)),9067052))]),o=new V,s=new V().add(t,n,r,a,...i);o.position.set(_6,0,y6),o.rotation.y=C6,s.position.set(-.98,0,1.4),e.add(o.add(s));let c=Q(0,0,0),l=Q(0,0,0);return{root:e,show:({version:e},o)=>{let s=e===`A`,u=s?x6:b6,d=s?.2200000000000002:-3.02,f=Math.abs(d-u),p=Math.asin(.8099999999999999/f)*l6($(o,0,.24))*(1+.05*Math.sin($(o,.24,.5)*9)*(1-$(o,.24,.5))),m=Math.sign(d-u),h=(e,t)=>t.set(_6,g6-e*Math.sin(p),u+m*e*Math.cos(p));h(m*(y6-u),c),r.position.copy(c),r.rotation.x=m*p;let g=s?t:n,_=s?n:t,v=$(o,0,.35);_.position.set(0,0,u),_.rotation.set(0,0,0),g.position.set(.1*v,.1*v,(s?b6:x6)-.2*v),g.rotation.set(0,0,0),g.rotation.x=1.35*v**1.6;let y=s?[0,1,2,3]:[3,2,1],b=d+m*.32,x=s?.36:_6;i.forEach((e,t)=>{let n=y.indexOf(t),r=m*(S6[t]-u),i=e.morphTargetInfluences;if(i.fill(0),n<0){let t=l6($(o,.05,.3)),n=.12*Math.sin($(o,.3,.7)*Math.PI);h(r,e.position),e.position.y+=rb(0)+n,e.rotation.set(0,w6,.05*t),i[3]=.5-.5*Math.cos(Math.max(0,o-1.2)*4);return}let a=.18+n*.14,s=$(o,a,a+.22)**1.5,d=$(o,a+.22,a+.34);if(h(u6(r,f-.25,s),c),c.y+=rb(0),e.position.set(u6(c.x,x,d),u6(c.y,n*.46*E3,d)+.35*Math.sin(d*Math.PI),u6(c.z,b,d)),e.rotation.set(0,u6(w6,-.36+.06*(n%2?1:-1),d),0),i[0]=d,n===y.length-1){let t=l6($(o,1.7,1.95))*(1-$(o,2.1,2.3)),n=l6($(o,2.1,2.3));i[0]=d*(1-t-n),i[1]=t,i[2]=n,l.copy(e.position)}});let S=$(o,1.5,1.86)**1.4,C=$(o,1.86,2.02),w=l6($(o,2.1,2.3));a.visible=s&&o>.2,h(u6(.15,f,S),c),c.y+=.09,a.position.set(u6(c.x,l.x+u6(-.24,.05,w)*E3,C),u6(c.y,l.y+u6(.92,.7,w)*E3,C)+.3*Math.sin(C*Math.PI),u6(c.z,l.z+u6(.46,.4,w)*E3,C)),a.rotation.set(u6(p,Math.PI/2,C),S*9*(1-C),0)},hits:{A:{x:.45,z:-.55},B:{x:.35,z:-1.9}},cues:{A:[[0,`thunk`,.6],[.24,`ladder`,.25],...[0,1,2,3].map(e=>[.52+e*.14,`flop`,.35]),[1.5,`slideOff`,.2],[2.3,`crunch`,1]],B:[[0,`thunk`,.6],[.24,`ladder`,.25],...[0,1,2].map(e=>[.52+e*.14,`flop`,.35])]}}}(),passer:function(){let e=new V,t=[hb,gb].map(e=>n6(...[{handL:Q(-.3,.66,.06),handR:Q(.3,.66,.06),turn:0},{handL:Q(-.36,1,.24),handR:Q(.36,1,.24),nod:.3}].map(t=>d6(t6({...e,...t}),0,0,0,E3)))),n=n6([...pb(0,.2,0,0xdcd3bd),...pb(.3,.16,.1,4157304)]),r=n6([X(J(.13,.13,.13,12),0xd98a3a),X(new H(.016,.016,.03,6).translate(0,.13,0),5205820)]),i=new sc(r.geometry,r.material,6),a=new ur,o=new ur;return i.frustumCulled=!1,e.add(...t,n,i),{root:e,show:(e,r)=>{t.forEach((t,n)=>{t.visible=n===e.who,t.position.x=1.2,t.morphTargetInfluences[0]=l6($(r,.1,.35))*(1-.6*l6($(r,1.8,2.3)))});let s=$(r,0,.5);n.position.set(u6(.9,.95,s),.35*Math.sin(s*Math.PI)+.02,u6(.2,-.5,s)),n.rotation.set(-1.3*s,.6*s,0);for(let e=0;e<6;e++){let t=Math.max(0,r-.35-e*.2),n=2.1*t,s=Math.min(1,t/.18);a.makeTranslation(u6(.7,.34,s),.13+.45*(1-s*s),-.1+n).multiply(o.makeRotationX(n/.13)),t<=0&&a.scale(Q(0,0,0)),i.setMatrixAt(e,a)}i.instanceMatrix.needsUpdate=!0},hits:{A:{x:.8,z:.4},B:{x:.8,z:.4}},cues:{A:[[0,`flop`,.5],...[0,1,2,3,4,5].map(e=>[.52+e*.2,`pop`,.22,1.2-e*.05])],B:[]}}}()};for(let e of Object.values(this.sets)){let t={wheel:n6(s6()),bin:n6(c6()),shadow:uy(.8,.8,.3)};this.wheels.set(e,t),e.root.add(t.wheel,t.bin,t.shadow),this.root.add(e.root)}}hide(){this.root.visible=!1,this.heard.clear()}draw(e,t,n,r,i,a=()=>{}){this.root.visible=e.length>0,this.root.visible&&this.flock(t,n,r);let o={cleaner:0,postie:0,builders:0,queue:0,passer:0};for(let e of Object.values(this.sets))e.root.visible=!1;for(let e of Object.values(this.waiting))for(let t of e)t.visible=!1;for(let s of e){let e=s.at-t,c=this.sets[s.kind],l=t=>{t.visible=!0,t.position.set(s.side*yb,bb,-e),t.scale.x=s.side};if(e>56||e<-8)continue;let u=s.kind===`queue`||s.kind===`passer`&&s.version===`B`,d=s.state===`going`&&!u,f=r?s.time<.4?Math.min(s.time,0):4:s.time;if(!d){let t=this.waiting[s.kind][s.kind===`passer`?s.who:o[s.kind]++];t&&(l(t),t.children[1].visible=i&&e<32,this.idle(t,s,n,r))}if(s.kind===`queue`)for(let t of this.waiting.queue)t.visible&&t.position.z===-e&&(t.children[2].scale.x=s.side);let p=s.kind===`queue`?ub:c.cues,m=this.heard.get(s.id)??-1/0,h=s.state===`going`&&(s.kind!==`passer`||s.version===`A`);for(let[e,t,n,r]of p[s.version])h&&m<e&&s.time>=e&&s.time-e<.3&&a(t,n,s.side*.6,r);if(s.wheel)for(let e of[-.53,-.27])m<e&&s.time>=e&&s.time-e<.2&&a(s.wheel.bin?`bin`:`tyre`,.3,s.side*.4);if((s.state===`going`||s.state===`aimed`)&&this.heard.set(s.id,s.time),c&&s.wheel&&(s.state===`going`||s.state===`aimed`)){l(c.root);for(let e of c.root.children)e.visible=d;if(d&&c.show(s,f),this.roll(s,f,t,r,c),!i)for(let e of c.root.children)e instanceof ly&&(e.visible=!1)}}}idle(e,t,n,r){let i=e.children[0],a=i.morphTargetInfluences,o=t.state===`missed`?t.time:0;switch(t.kind){case`cleaner`:{let e=1-$(o,0,.2);i.position.y=t.tall-xb,a[0]=r?.4:(.5-.5*Math.cos(n*5+t.id))*e,a[1]=Math.sin($(o,.3,1)*Math.PI);break}case`postie`:a[0]=l6($(o,.1,.5));break;case`builders`:{let e=l6($(o,.1,.4))*(1-l6($(o,1.8,2.2))),i=i=>r?0:Math.max(0,Math.sin(n*1.4+t.id+i))**2*(1-e);a[0]=i(0),a[1]=i(Math.PI),a[2]=e;break}case`queue`:lb(i,t,t.state===`going`||t.state===`aimed`?t.time:null,r);break;case`passer`:vb(i,t,n,r)}}flock(e,t,n){let r=0;for(let i of[-1,1]){let{shops:a,length:o}=cv[i],s=lv(i,a[2].mid,0),c=s+Math.ceil((e-6-s)/o)*o;for(let a=0;a<t8;a++,r++){let[o,s,l]=[u8(r,5),u8(r,6),u8(r,7)],u=c+(o-.5)*2.4,d=Math.max(0,e+9+s*2-u),f=d*.4,p=d>0,m=t*9+a*2,h=p||n?0:Math.max(0,Math.sin(t*2+a*2.1)-.6)*2;n8.set(i*(yb+Math.min(1.25,.3+s*.6+f*.12)),bb+(p&&!n?.015*Math.abs(Math.sin(m)):0),e-u-f),i8.setFromEuler(a8.set(h+(p&&!n?.07*Math.sin(m):0),p?Math.PI-i*.25:l*6,0,`YXZ`)),this.pigeons.setMatrixAt(r,o8.compose(n8,i8,r8))}}this.pigeons.instanceMatrix.needsUpdate=!0}roll(e,t,n,r,i){let{wheel:a,bin:o,shadow:s}=this.wheels.get(i),c=i.hits[e.version],l=e.wheel,u=l.bin?o:a,d=$(t,-.8,0),f=$(t,0,.45);if(a.visible=o.visible=!1,u.visible=s.visible=t>-.8&&!(r&&t<=0),!u.visible)return;let p=e.side*l.lane*K.lane.width-yb,m=e.at-(n-K.speed.waddle*(e.time+K.street.wheel)+l.from),h=l.bin?.42:.36,g=d*3,_=Math.min(2,Math.floor(g)),v=[1.2,.8,.55][_]*4*(g-_)*(1-(g-_)),y=u6(p,c.x,d**1.25),b=u6(m,c.z,d),x=y<0?-.09:0,S=l6(f),C=Math.atan2(c.x-p,m-c.z);u.position.set(y-.1*S,u6(x+h+v,l.bin?.29:.15,S)+.12*Math.sin(f*Math.PI),b+.45*S),l.bin?u.rotation.set(-d*Math.PI*4+S*Math.PI/2,C*(1-S)+.4*S,0,`YXZ`):u.rotation.set(-d*14,-C,Math.PI/2*S,`YZX`),s.position.set(u.position.x,x+.012,u.position.z)}},v8=`/apps/ducks-crossing/assets/card-missed-you-BECKcMzi.svg`,y8=`/apps/ducks-crossing/assets/pizza-pepperoni-9Eu0tVhS.svg`,b8=`/apps/ducks-crossing/assets/pizza-trail-Dq5hMO_T.svg`,x8=`/apps/ducks-crossing/assets/pizza-whole-CUz2m7oO.svg`,S8=`/apps/ducks-crossing/assets/wiper-BmG3QXJh.svg`,C8=K.pizza,w8=(e,t,n)=>Math.min(1,Math.max(0,(e-t)/(n-t))),T8=(e,t,n)=>e+(t-e)*n,E8=e=>e*e*(3-2*e),ex={x:.74,y:.38,width:.44},tx=class{root=document.createElement(`div`);img;mess=document.createElement(`div`);arm=document.createElement(`i`);still=matchMedia(`(prefers-reduced-motion: reduce)`);last=0;reach=.55;constructor(){this.root.id=`pizza`,this.root.hidden=!0;let e=(e,t)=>{let n=new Image;return n.src=e,n.alt=``,t.append(n),n};this.root.append(this.mess,this.arm),this.img={trail:e(b8,this.mess),one:e(y8,this.mess),two:e(y8,this.root),pizza:e(x8,this.root),wiper:e(S8,this.root)},document.body.append(this.root)}hide(){this.root.hidden=!0,this.last=0}pose(e,t,n,r,i=()=>{}){this.root.hidden=e<C8.leaves;let a=innerWidth,o=innerHeight,s=ex.width*a,{trail:c,one:l,two:u,pizza:d,wiper:f}=this.img,p=this.still.matches,m=p?[]:[[C8.slides,`squeal`,.55],[C8.drops,`flop`,.7],[C8.wiped,`wipe`,.7],[C8.lastFalls,`peck`,.4]];for(let[n,r,a]of m)this.last<n&&e>=n&&e-n<.3&&i(r,a,t*.5);this.last=e,e<=C8.splat&&(this.reach=Math.min(.56,r.top-.03));let h=(e,t,n,r,i=``)=>{e.style.width=`${r}px`,e.style.transform=`translate(${t*a-r/2}px, ${n}px) ${i}`},g=function(e,t,n,r,i){let a=t>0?n.x:1-n.x,o=t>0?r.right:1-r.left,s=w8(e,C8.leaves,C8.splat),c=w8(e,C8.slides,C8.drops),l=T8(T8(n.y,ex.y,s),1+i,c**2.3),u=E8(s)*E8(w8(l+i/2,r.top-.1,r.top-.01)),d=Math.max(T8(a,ex.x,E8(s)),T8(0,o+ex.width/2+.015,u));return{x:t>0?d:1-d,y:l}}(p?C8.splat:e,t,n,r,s/o*1.1),_=w8(e,C8.leaves,C8.splat),v=w8(e,C8.splat,C8.splat+.16),y=T8(.12,1,_**2.2),b=1-v,x=_<1?``:`scale(${1+.22*b}, ${1-.16*b})`;h(d,g.x,g.y*o-s*.47,s,p?``:`rotate(${(1-_)*t*-540}deg) scale(${y}) ${x}`),d.style.transformOrigin=`50% ${s*.47}px`,d.style.display=e<C8.drops&&(!p||e>=C8.splat)?``:`none`,this.root.style.opacity=p?String(1-w8(e,C8.slides+.5,C8.drops)):`1`;let S=ex.y*o-s*.52,C=Math.min(this.reach*o,g.y*o+s*.1),w=t>0?ex.x:1-ex.x,T=!p&&e>=C8.slides;this.mess.style.display=T&&e<C8.clean?``:`none`,h(c,w,S,s*.94,`scaleY(${Math.max(.01,(C-S)/(s*.94*(235/256)))})`),c.style.transformOrigin=`50% 0`,h(l,w-t*.11,S+s*.3,s*.17);let E=w8(e,C8.wiped,C8.clean),D=t>0?1.1-1.3*E:-.1+1.3*E,O=Math.max(this.reach*o-S+30,200);this.mess.style.clipPath=E>0?t>0?`inset(0 ${Math.max(0,1-D)*100}% 0 0)`:`inset(0 0 0 ${Math.max(0,D)*100}%)`:``,f.style.display=!p&&E>0&&E<1?``:`none`;let k=O/.86;f.style.width=`${k}px`,f.style.transform=`translate(${D*a-k/2}px, ${S+O/2-k*.390625}px) rotate(${t>0?-81:99}deg)`,f.style.transformOrigin=`50% ${100/300*100}%`,f.style.clipPath=`inset(0 0 55% 0)`,this.arm.style.display=f.style.display,this.arm.style.top=`${S+O/2-k*.022}px`,this.arm.style.height=`${k*.044}px`,this.arm.style.left=t>0?`${D*100}%`:`-2%`,this.arm.style.right=t>0?`-2%`:`${(1-D)*100}%`;let A=w8(e,C8.lastFalls,C8.over);u.style.display=T?``:`none`,h(u,t>0?.9:.1,S+s*.52+A**2*o,s*.17,`rotate(${A*80*t}deg)`)}},nx=K.letters,rx=(e,t,n)=>Math.min(1,Math.max(0,(e-t)/(n-t))),ix=[[`/apps/ducks-crossing/assets/letter-reminder-pt1n0xUW.svg`,.1,-.44,8,.8],[`/apps/ducks-crossing/assets/letter-plain-BTn2FXrK.svg`,-.05,-.06,-8,.82],[`/apps/ducks-crossing/assets/letter-do-not-bend-JBJk2mLH.svg`,.06,.38,4,.8]],ax=class{root=document.createElement(`div`);all;still=matchMedia(`(prefers-reduced-motion: reduce)`);last=0;constructor(){this.root.id=`letters`,this.root.hidden=!0,this.all=[...ix.map(([e])=>e),v8].map(e=>{let t=new Image;return t.src=e,t.alt=``,this.root.append(t),t}),document.body.append(this.root)}hide(){this.root.hidden=!0,this.last=0}pose(e,t,n,r=()=>{}){this.root.hidden=e<nx.lands[0]-.1;let i=innerWidth,a=innerHeight,o=ex.width*Math.min(i,a*.62),s=this.still.matches,c=t=>this.last<t&&e>=t&&e-t<.3;nx.lands.forEach((e,n)=>{c(e)&&r(`paper`,.75,t*.5,1+n*.12)}),nx.peels.forEach(e=>{c(e)&&r(`swish`,.25,t*.5)}),c(nx.card)&&r(`paper`,1,t*.5,.85),this.last=e;let l=n.top*a-10,u=l-84,d=Math.min(o,u/1.42),f=Math.min(a*.4,l-d*.72),p=t>0?ex.x:1-ex.x,m=(r,o,c,l,u,d,m,h)=>{let g=this.all[r],_=rx(e,m-.1,m),v=rx(e,h,h+nx.falls);if(g.style.display=_>0&&v<1?``:`none`,g.style.display)return;let y=(f+c)/a+(s?0:v*v*1.15),b=function(e,t,n,r,i,a){let o=a>0?e:1-e,s=a>0?i.right:1-i.left,c=E8(w8(t+r/2,i.top-.1,i.top-.01)),l=Math.max(o,T8(0,s+n/2+.015,c));return a>0?l:1-l}((p*i+o)/i,y,l/i,u*1.25/a,n,t),x=s?0:Math.sin(v*7)*14*t,S=s?1:1.9-.9*_*_;g.style.width=`${l}px`,g.style.opacity=String(s?Math.min(_,1-v):Math.min(1,_*2)),g.style.transform=`translate(${b*i-l/2}px, ${y*a-u/2}px) rotate(${d+x}deg) scale(${S})`};ix.forEach(([,e,n,r,i],a)=>m(a,e*d*t,n*d,d*i,d*i*.66,r,nx.lands[a],nx.peels[a])),m(3,0,0,d*.98,d*.7,0,nx.card,nx.drops)}},ox=0xf7d046,sx=.09,cx=.9,lx=.04,ux=e=>e-Math.min(96,e*.115);function dx(e,t){let n=e=>1-2*e,r=ux(t)/t,i=yv(e,1,n(r)),a=i.x-e.position.x;return{near:i.z,far:yv(e,0,n(r-sx)).z,half:Math.min(cx,a-K.lane.width*K.camera.play.follow-lx)}}var fx=class{root=new V;mesh;canvas=document.createElement(`canvas`);drawn=-1;filled=0;constructor(){this.canvas.width=1024,this.canvas.height=220;let e=new hc(this.canvas);e.colorSpace=pt,e.anisotropy=16,this.mesh=new Cs(new Tu(1,1).rotateX(-Math.PI/2),new as({map:e,transparent:!0,depthWrite:!1,fog:!1})),this.mesh.frustumCulled=!1,this.root.add(this.mesh),this.paint(0)}paint(e){if(e===this.drawn)return;this.drawn=e;let t=this.canvas.getContext(`2d`),{width:n,height:r}=this.canvas;t.clearRect(0,0,n,r),t.font=`700 200px Overpass`,t.textAlign=`center`,t.textBaseline=`alphabetic`,t.fillStyle=t.strokeStyle=`#fff`,t.lineWidth=7,t.lineJoin=`round`,t.save(),t.translate(n/2,r-22),t.scale((n-24)/Math.max(1,t.measureText(G.painted).width),1.24),t.strokeText(G.painted,0,0),t.restore(),t.save(),t.beginPath(),t.rect(0,0,12+(n-24)*e,r),t.clip(),t.translate(n/2,r-22),t.scale((n-24)/Math.max(1,t.measureText(G.painted).width),1.24),t.fillText(G.painted,0,0),t.restore(),this.mesh.material.map.needsUpdate=!0}get ends(){let{position:e,scale:t}=this.mesh;return{near:e.z+t.z/2,far:e.z-t.z/2}}place(e,t,n,r,i,a,o){this.root.visible=!0,this.filled=n<this.filled?n:Math.min(n,this.filled+i*.5),this.paint(r?1:Math.round(this.filled*100)/100),this.mesh.material.color.set(r?ox:W.line);let s=r&&!o?1+.045*Math.sin(a*7):1,{near:c,far:l,half:u}=dx(e,t);this.mesh.scale.set(u*2*s,1,(c-l)*s),this.mesh.position.set(0,.009,(c+l)/2)}},px=W.car,mx={paint:0xe3cb42,dark:0xc2ab30,green:4161372,bed:0xf0ede2,frame:0xb9bdbb,plaster:0xdba887},hx=[{skin:9067068,top:4090700,hair:2366488,bun:!0,hiVis:!0,trousers:4090700,seat:0xf0ede2},{skin:0xe8bd9c,top:4090700,hair:0x9a9a96,beard:!0,hiVis:!0,trousers:4090700,seat:0xf0ede2}],gx=W.car,_x={paint:0x9a372e,dark:8203816,shutter:0xc3c7c5,line:0xa9aeac,yellow:0xe0c545,cream:0xf0e6c8,ladder:0xcdd1cf,hose:0xd9c89a,cat:0xd58a48,catPale:0xf1dfc2},vx={top:0xb8955a,trousers:0xb8955a,hat:`helmet`,hatColor:0xe0b23a,hiVis:!0,seat:4869973},yx=[{skin:9067068,hair:2366488,...vx},{skin:0xf0c9ad,hair:0xb5652e,...vx},{skin:0xd8a27e,hair:3813160,beard:!0,...vx}],bx=W.car,xx={paint:0xe8e8e0,dark:0xc4c7c4,blue:3826856,yellow:0xd9cc4a,cone:0xe0702c},Sx=W.car,Cx={paint:0xd2a03a,dark:0xb58727,kayak:0xe8743b,can:6126160},wx=W.car,Tx=W.car,Ex={paint:9678922,dark:8033337,body:0xdfe0d6,bins:[4157272,8018492,5140380],beacon:0xf2a62e,lid:0xe8b93a},e5=W.car,t5={green:4165492,dark:3372897,cream:0xf3ead2,inside:4866100,plum:6965880,jeans:4608095,crust:0xc98d3a,sauce:0xd9642e,cheese:0xf2c65a,pepperoni:0xb5472f},n5=Q(.34,1.86,.02),r5=Math.PI/3;function i5(e){let t=document.createElement(`canvas`);t.width=t.height=256;let n=t.getContext(`2d`);n.fillStyle=`#f3ead2`,n.fillRect(0,0,256,256);let r=(e,t,r,i)=>{n.fillStyle=i,n.beginPath(),n.arc(e,t,r,0,7),n.fill()};r(128,96,70,`#c98d3a`),r(128,96,57,`#f2c65a`);for(let[e,t]of[[105,76],[152,84],[120,122],[156,122]])r(e,t,13,`#b5472f`);n.fillStyle=`#1d1f20`,n.font=`700 58px Overpass`,n.textAlign=`center`,n.fillText(G.pizza,128,232);let i=new hc(t);i.colorSpace=pt,i.anisotropy=8;let a=new Cs(new Tu(.44,.44),new as({map:i}));return a.position.set(0,1.12,-.66+e*.293),a.rotation.y=e>0?0:Math.PI,a}var a5=W.car,o5={paint:0xe9e9e1,dark:0xc6c8c2,crate:0x9a7550,ladder:0xb9bdbb},s5={hatchback:function(){let e=new t4,t=new yl;t.moveTo(-1.28,.36),t.lineTo(-1.14,.3),t.absarc(-.82,.3,.32,Math.PI,0,!0),t.lineTo(.56,.3),t.absarc(.88,.3,.32,Math.PI,0,!0),t.lineTo(1.32,.34),t.quadraticCurveTo(1.38,.62,1.3,.8),t.quadraticCurveTo(1,.93,.6,.94),t.lineTo(.47,.94),t.lineTo(.47,.45),t.lineTo(-.35,.45),t.lineTo(-.35,.95),t.lineTo(-1.24,.96),t.quadraticCurveTo(-1.36,.7,-1.28,.36);let n=new yl;n.moveTo(.64,.6),n.lineTo(.64,.94),n.quadraticCurveTo(1,.93,1.3,.8),n.quadraticCurveTo(1.38,.62,1.32,.34),n.lineTo(1.22,.34),n.lineTo(1.2,.6),n.closePath(),e.add(`nose`,_2(n,1.42,.05),wx.paint),e.add(`nose`,q(1.34,.1,.5,.03).translate(0,.9,.42),wx.paint);let r=new yl;r.moveTo(-1.28,.36),r.quadraticCurveTo(-1.36,.7,-1.24,.95),r.lineTo(-1.08,.95),r.lineTo(-1.08,.36),r.closePath(),e.add(`tail`,_2(r,1.42,.05),wx.paint),e.add(`tail`,q(1.66,.17,.2,.06).translate(0,.42,-1.34),wx.trim),e.box(`tail`,1,.34,.04,0,.72,-1.37,wx.paintDark,.02),e.box(`tail`,.95,.29,.05,0,.72,-1.375,wx.paint,.02),e.box(`tail`,.26,.04,.05,0,.83,-1.4,wx.trim,.015);for(let t of[-1,1])e.box(`tail`,.13,.17,.06,t*.61,.68,-1.37,x2.red,.02),e.box(`tail`,.13,.08,.06,t*.61,.82,-1.35,x2.amber,.02);e.put(`tail`,i4(G.numberPlate,.52,.13,.7,-1.406,`#e9c04f`)),e.add(`chassis`,q(1.3,.2,2.3,.04).translate(0,.4,-.02),wx.trim),e.add(`chassis`,q(.44,.6,.14,.05).translate(.33,.86,-.42),wx.seat),e.add(`chassis`,q(.44,.14,.46,.05).translate(.33,.56,-.2),wx.seat);let i=e.add(`bonnet`,q(1.34,.06,.72,.025),wx.paint);i.position.set(0,.965,.92),i.rotation.x=.17;for(let n of[-1,1]){let r=n<0?`sideL`:`sideR`,i=n<0?`doorL`:`doorR`;e.add(r,_2(t,.14,.05).translate(n*.74,0,0),wx.paint),e.add(i,q(.05,.5,.86,.02).translate(n*.805,.68,.06),wx.paintDark),e.add(i,q(.055,.46,.82,.02).translate(n*.812,.68,.06),wx.paint),e.add(i,q(.05,.035,.14,.012).translate(n*.845,.82,-.2),wx.trim),e.add(i,q(.15,.13,.1,.035).translate(n*.89,1.05,.5),wx.paint)}e.add(`roof`,q(1.24,.12,1.3,.05),wx.paint).position.set(0,1.6,-.42);for(let t of[-1,1])e.add(`roof`,Y(Q(t*.7,.96,.66),Q(t*.55,1.57,.2),.045),wx.paint),e.add(`roof`,Y(Q(t*.7,.96,-1.2),Q(t*.55,1.57,-1.02),.08),wx.paint),e.add(`roof`,Y(Q(t*.7,.96,-.36),Q(t*.56,1.57,-.36),.035),wx.trim),e.add(`roof`,Y(Q(t*.64,.5,.6),Q(t*.69,.94,.64),.035),wx.trim),e.add(`roof`,Y(Q(t*.62,.5,-1.06),Q(t*.68,.94,-1.14),.035),wx.trim);return e.pane(`windscreen`,v2(Q(-.7,.97,.66),Q(.7,.97,.66),Q(.55,1.56,.2),Q(-.55,1.56,.2))),e.pane(`tail`,v2(Q(-.7,.97,-1.2),Q(.7,.97,-1.2),Q(.55,1.56,-1.02),Q(-.55,1.56,-1.02))),e.glint(`windscreen`,v2(Q(-.5,1,.655),Q(-.3,1,.655),Q(-.12,1.53,.243),Q(-.28,1.53,.243))),e.lampPair(`nose`,.54,.7,1.44,.14),e.add(`nose`,q(.56,.14,.08,.03).translate(0,.7,1.37),wx.trim),e.add(`bumper`,q(1.66,.17,.2,.06).translate(0,.42,1.4),wx.trim),e.put(`bumper`,function(){let e=document.createElement(`canvas`);e.width=384,e.height=96;let t=e.getContext(`2d`);t.fillStyle=`#f6f5ef`,t.fillRect(0,0,384,96),t.fillStyle=`#1d1f20`,t.font=`700 80px Overpass`,t.textAlign=`center`,t.fillText(G.numberPlate,192,77);let n=new hc(e);n.colorSpace=pt,n.anisotropy=8;let r=new Cs(new Tu(.52,.13),new as({map:n}));return r.position.set(0,.43,1.515),r}()),e.wheels(.7,.88,-.82,.27,.24),e.finish(l4(-.33,0,0,{...W.person,top:W.person.jumper,holds:`wheel`}),1.65,3.1)},rider:function(){let e=new t4;for(let[t,n]of[[`wheelF`,.64],[`wheelB`,-.6]]){let r=e=>e.rotateZ(Math.PI/2).translate(0,.25,n);e.add(t,r(new H(.25,.25,.14,28)),e5.tyre),e.add(t,r(new H(.13,.13,.17,22)),e5.hub)}e.box(`chassis`,.36,.09,.62,0,.36,.16,t5.dark),e.box(`chassis`,.38,.36,.78,0,.56,-.44,t5.green,.12),e.box(`chassis`,.18,.1,.06,0,.66,-.84,x2.red,.02);for(let t of[-1,1])e.box(`chassis`,.07,.07,.06,t*.16,.65,-.84,x2.amber,.02);e.box(`chassis`,.24,.16,.03,0,.5,-.85,x2.plate,.01),e.box(`seat`,.34,.12,.6,0,.8,-.28,e5.trim,.05);let t=e.add(`shield`,q(.54,.62,.09,.04),t5.green);t.position.set(0,.68,.42),t.rotation.x=-.16,e.add(`shield`,new H(.13,.13,.12,26).rotateX(Math.PI/2).translate(0,.94,.45),t5.green),e.add(`shield`,J(.105,.105,.05,18).translate(0,.94,.51),e5.lamp),e.box(`mudguard`,.2,.07,.46,0,.55,.66,t5.green,.03),e.box(`mudguard`,.24,.13,.03,0,.6,.89,t5.cream,.012),e.box(`box`,.64,.5,.58,0,1.13,-.66,t5.cream,.05),e.box(`box`,.54,.03,.48,0,1.375,-.66,t5.inside,.01);for(let t of[1,-1])e.put(`box`,i5(t));e.box(`lid`,.68,.08,.62,0,1.42,-.66,t5.cream,.035),e.add(`bars`,Y(Q(-.33,1.1,.34),Q(.33,1.1,.34),.025),e5.trim);for(let t of[-1,1])e.add(`bars`,Y(Q(t*.24,1.1,.34),Q(t*.36,1.1,.34),.038),e5.tyre);let n=(t,n,r)=>{e.add(t,Y(n,r,.055),t5.plum),e.add(t,J(.055,.055,.055,12).translate(r.x,r.y,r.z),W.person.skin)};for(let e of[-1,1])n(`arms`,Q(e*.2,1.14,-.16),Q(e*.28,1.12,.3));n(`armUp`,Q(.2,1.14,-.16),Q(n5.x,n5.y-.09,n5.z)),n(`armUp`,Q(-.2,1.14,-.16),Q(-.17,.86,.14));let r=(t,n,r,i,a,o)=>{e.add(t,new H(n,n,r,o?10:40,1,!1,o?-r5/2:r5/2,o?r5:Math.PI*2-r5).translate(n5.x,n5.y+i,n5.z),a)};for(let[e,t]of[[`pizza`,!1],[`slice`,!0]])r(e,.58,.05,0,t5.crust,t),r(e,.52,.056,.004,t5.sauce,t),r(e,.48,.062,.006,t5.cheese,t);let i=(t,n,r)=>e.add(t,new H(.075,.075,.02,16).translate(n5.x+Math.sin(n)*r,n5.y+.045,n5.z+Math.cos(n)*r),t5.pepperoni);i(`slice`,.08,.36);for(let[e,t]of[[1.1,.35],[2.1,.33],[3.1,.36],[4.2,.34],[5.2,.35],[2.7,.08]])i(`pizza`,e,t);let a=l4(0,.12,.02,{skin:W.person.skin,top:t5.plum,hair:t5.cream,hat:`helmet`,loose:!0});for(let e of[-1,1])a.push(X(Y(Q(e*.11,.86,-.12),Q(e*.19,.76,.2),.075),t5.jeans),X(Y(Q(e*.19,.76,.2),Q(e*.2,.47,.32),.06),t5.jeans)),a.push(X(J(.06,.06,.11,12).translate(e*.2,.44,.38),e5.tyre));return e.endings(`armUp`,`pizza`,`slice`).finish(a,.8,1.9)},fourByFour:function(){let e=new t4;e.box(`chassis`,1.36,.22,3,0,.56,0,Sx.trim),e.box(`chassis`,.44,.6,.14,.34,1.16,-.42,Sx.seat),e.box(`chassis`,.44,.14,.5,.34,.86,-.2,Sx.seat);let t=o4(-1.5,1.5,.5,1.26,[[-1,.44],[1,.44]],[[-.46,.5,.64]]);for(let n of[-1,1]){let r=n<0?`L`:`R`;e.add(`side${r}`,_2(t,.14,.04).translate(n*.79,0,0),Cx.paint);for(let t of[-1,1])e.box(`side${r}`,.12,.09,1.04,n*.9,.98,t,Sx.trim);e.box(`door${r}`,.06,.62,.98,n*.85,.94,.02,Cx.dark),e.box(`door${r}`,.066,.56,.92,n*.86,.94,.02,Cx.paint),e.box(`door${r}`,.05,.04,.16,n*.9,1.12,-.26,Sx.trim),e.box(`door${r}`,.18,.2,.1,n*.97,1.4,.5,Sx.trim)}e.box(`nose`,1.44,.7,.98,0,.92,1.02,Cx.paint,.07),e.box(`nose`,.8,.22,.06,0,.98,1.52,Sx.trim);for(let t of[-.24,0,.24])e.box(`nose`,.05,.2,.05,t,.98,1.55,Sx.hub);e.lampPair(`nose`,.55,.98,1.56,.13),e.box(`nose`,.2,.05,.5,0,1.29,1.05,Cx.dark),e.box(`tail`,1.44,.72,.16,0,.92,-1.44,Cx.paint),e.box(`tail`,1,.6,.03,0,.95,-1.525,Cx.dark,.012),e.box(`tail`,.95,.55,.04,0,.95,-1.53,Cx.paint,.015),e.box(`tail`,.05,.16,.05,.38,1.02,-1.56,Sx.trim,.015),e.box(`tail`,1.5,.14,.12,0,.6,-1.54,Sx.trim),e.back(`tail`,.73,.88,-1.53,null,.18),e.box(`tail`,.44,.11,.03,0,.6,-1.61,x2.plate,.01),e.pane(`cabin`,v2(Q(-.68,1.27,-1.4),Q(.68,1.27,-1.4),Q(.66,1.94,-1.36),Q(-.66,1.94,-1.36))),e.box(`cabin`,1.5,.1,1.9,0,2,-.45,Cx.paint,.045);for(let t of[-1,1]){e.add(`cabin`,Y(Q(t*.7,1.24,.56),Q(t*.66,1.98,.36),.05),Cx.paint),e.add(`cabin`,Y(Q(t*.7,1.24,-.5),Q(t*.68,1.98,-.5),.045),Sx.trim),e.add(`cabin`,Y(Q(t*.7,1.24,-1.38),Q(t*.68,1.98,-1.34),.08),Cx.paint);for(let n of[.52,-1.34])e.add(`cabin`,Y(Q(t*.64,.68,n),Q(t*.69,1.24,n),.035),Sx.trim);e.add(`cabin`,Y(Q(t*.62,2.12,.4),Q(t*.62,2.12,-1.3),.025),Sx.trim)}for(let t of[.3,-.45,-1.2])e.add(`cabin`,Y(Q(-.62,2.12,t),Q(.62,2.12,t),.025),Sx.trim);e.pane(`cabin`,v2(Q(-.68,1.26,.57),Q(.68,1.26,.57),Q(.62,1.95,.38),Q(-.62,1.95,.38))),e.glint(`cabin`,v2(Q(-.5,1.28,.575),Q(-.28,1.28,.575),Q(-.08,1.93,.395),Q(-.26,1.93,.395))),e.add(`kayak`,Sv([[.1,2.34,1.35,.02,.02],[.1,2.3,.8,.2,.13],[.1,2.28,-.4,.28,.16],[.1,2.3,-1.5,.2,.13],[.1,2.36,-2,.02,.02]],30,18),Cx.kayak),e.box(`kayak`,.3,.06,.6,.1,2.43,-.35,Sx.trim),e.box(`bullBar`,1.7,.2,.16,0,.56,1.62,Sx.trim);for(let t of[-.42,.42])e.add(`bullBar`,Y(Q(t,.6,1.68),Q(t,1.2,1.66),.035),Sx.hub);return e.add(`bullBar`,Y(Q(-.42,1.2,1.66),Q(.42,1.2,1.66),.035),Sx.hub),e.add(`snorkel`,Y(Q(.9,1.26,.76),Q(.86,2.1,.5),.045),Sx.trim),e.box(`snorkel`,.12,.16,.16,.86,2.18,.52,Sx.trim),e.box(`can`,.34,.46,.2,-.45,1.05,-1.64,Cx.can),e.box(`can`,.12,.08,.12,-.52,1.31,-1.64,Sx.trim),e.wheels(.76,1,-1,.38,.28),e.finish(l4(-.34,.3,0,{skin:0xf0c9ad,top:4152139,hair:0xe2c37a,bun:!0,shades:!0,holds:`wheel`,trousers:0xe3dccb}),1.85,3.6)},van:function(){let e=new t4;e.box(`chassis`,1.4,.2,3.9,0,.5,-.05,a5.trim),e.box(`chassis`,1.3,.05,2.4,0,.62,-.85,o5.dark),e.box(`chassis`,.46,.5,.5,.05,.88,-1,o5.crate);for(let t of l4(.05,.5,-.8,{skin:0xd8a27e,top:8226964,hair:3813160,beard:!0,holds:`sausageRoll`,seat:o5.crate,trousers:5595243}))e.put(`chassis`,t);e.box(`chassis`,.3,.24,.42,-.48,.76,-.4,5077416);let t=o4(-2.05,.42,.45,2.2,[[-1.3,.4]]),n=o4(.46,2,.45,1.16,[[1.35,.4]]);for(let r of[-1,1]){let i=r<0?`L`:`R`;e.add(`side${i}`,_2(t,.1,.035).translate(r*.83,0,0),o5.paint),e.box(`side${i}`,.03,.06,2.3,r*.885,1.2,-.82,o5.dark),e.add(`nose`,_2(n,.1,.035).translate(r*.82,0,0),o5.paint),e.box(`door${i}`,.05,.72,.5,r*.87,.98,.72,o5.dark),e.box(`door${i}`,.056,.66,.45,r*.877,.98,.72,o5.paint),e.box(`door${i}`,.16,.3,.1,r*.98,1.44,.98,a5.trim)}e.box(`nose`,1.56,.56,.72,0,.9,1.6,o5.paint,.07),e.box(`nose`,.86,.16,.06,0,.98,1.97,a5.trim),e.lampPair(`nose`,.6,.92,2,.13),e.box(`bumper`,1.76,.22,.2,0,.5,1.98,a5.trim),e.box(`cab`,1.5,.1,.62,0,2.02,.7,o5.paint);for(let t of[-1,1])e.add(`cab`,Y(Q(t*.76,1.16,1.3),Q(t*.68,2,.92),.05),o5.paint),e.add(`cab`,Y(Q(t*.76,.66,.5),Q(t*.7,2,.5),.045),o5.paint);e.pane(`cab`,v2(Q(-.74,1.18,1.31),Q(.74,1.18,1.31),Q(.66,1.98,.95),Q(-.66,1.98,.95))),e.glint(`cab`,v2(Q(-.5,1.2,1.315),Q(-.26,1.2,1.315),Q(-.06,1.96,.965),Q(-.26,1.96,.965))),e.box(`roof`,1.66,.1,2.5,0,2.27,-.82,o5.paint,.045);for(let t of[-1,1])for(let n of[-1.95,.3])e.add(`roof`,Y(Q(t*.7,.68,n),Q(t*.7,2.24,n),.035),o5.dark);for(let t of[-.5,-.1])e.add(`roof`,Y(Q(t,2.42,.6),Q(t,2.42,-2.1),.03),o5.ladder);for(let t=0;t<7;t++)e.add(`roof`,Y(Q(-.5,2.42,.4-t*.38),Q(-.1,2.42,.4-t*.38),.022),o5.ladder);for(let t of[-1,1]){let n=t<0?`rearL`:`rearR`;e.box(n,.76,1.68,.08,t*.4,1.32,-2.08,o5.paint),e.box(n,.46,.44,.03,t*.4,1.76,-2.115,x2.glass,.012);for(let r of[.8,1.86])e.box(n,.05,.14,.04,t*.75,r,-2.12,a5.trim,.012);e.box(n,.1,.26,.04,t*.68,1.12,-2.12,x2.red,.015),e.box(n,.1,.1,.04,t*.68,1.32,-2.12,x2.amber,.015)}return e.box(`rearR`,.05,.3,.04,.1,1.2,-2.125,a5.trim,.012),e.box(`rearL`,.44,.11,.03,-.36,.72,-2.12,x2.plate,.01),e.box(`chassis`,1.66,.16,.14,0,.42,-2.08,a5.trim),e.wheels(.74,1.35,-1.3,.33,.26),e.finish(l4(-.36,.12,.62,{skin:0xe0b08e,top:0xe9a93a,hair:7227955,hat:`hard`,hatColor:0xf3efe2,hiVis:!0,beard:!0,holds:`wheel`}),1.8,4.2)},bus:function(){let e=new t4;e.box(`chassis`,1.5,.2,4.9,0,.5,0,u4.trim),e.box(`chassis`,1.6,.05,4.8,0,.62,0,d4.floor);for(let t of[-1,1])for(let n of[-2.2,1.35])e.add(`chassis`,Y(Q(t*.68,.6,n),Q(t*.68,1.92,n),.035),0xe8c24a);let t=o4(-2.5,2.35,.42,1.2,[[-1.6,.42],[1.55,.42]]);for(let n of[-1,1]){let r=n<0?`sideL`:`sideR`,i=n<0?`upperL`:`upperR`;e.add(r,_2(t,.1,.035).translate(n*.88,0,0),d4.paint),e.box(r,.09,.14,4.8,n*.88,1.95,-.08,d4.cream),e.box(i,.09,.5,4.8,n*.88,2.28,-.08,d4.paint),e.box(i,.09,.1,4.8,n*.88,3.4,-.08,d4.paint);for(let t of[-2.44,-1.25,-.05,1.15,2.28])e.box(r,.08,.72,.08,n*.88,1.56,t,d4.paint),e.box(i,.08,.9,.08,n*.88,2.95,t,d4.paint);e.pane(r,v2(Q(n*.88,1.2,-2.4),Q(n*.88,1.2,2.24),Q(n*.88,1.88,2.24),Q(n*.88,1.88,-2.4))),e.pane(i,v2(Q(n*.88,2.53,-2.4),Q(n*.88,2.53,2.24),Q(n*.88,3.36,2.24),Q(n*.88,3.36,-2.4)))}e.box(`nose`,1.84,.74,.16,0,.84,2.44,d4.paint,.06),e.box(`nose`,1.86,.18,.18,0,.46,2.48,u4.trim),e.box(`nose`,.7,.14,.05,0,.8,2.54,u4.trim),e.lampPair(`nose`,.68,.8,2.56,.12),e.pane(`nose`,v2(Q(-.84,1.22,2.44),Q(.84,1.22,2.44),Q(.84,1.92,2.4),Q(-.84,1.92,2.4))),e.box(`frontTop`,1.84,.46,.14,0,2.2,2.4,d4.paint,.05),e.box(`frontTop`,1.2,.26,.04,0,2.2,2.49,2304044);for(let t=0;t<6;t++)e.box(`frontTop`,t%2?.07:.12,.12,.02,-.42+t*.17,2.2,2.515,0xf2b533,.005);for(let t of[-.86,.86])e.box(`frontTop`,.1,.9,.12,t,2.92,2.38,d4.paint);e.pane(`frontTop`,v2(Q(-.82,2.46,2.4),Q(.82,2.46,2.4),Q(.82,3.36,2.36),Q(-.82,3.36,2.36))),e.glint(`frontTop`,v2(Q(-.6,2.48,2.41),Q(-.3,2.48,2.41),Q(-.02,3.34,2.37),Q(-.28,3.34,2.37))),e.box(`rear`,1.84,2.9,.1,0,1.9,-2.52,d4.paint),e.box(`rear`,1.4,.72,.04,0,2.92,-2.57,x2.glass,.015),e.box(`rear`,1.4,.54,.04,0,1.58,-2.57,x2.glass,.015),e.box(`rear`,1.72,.09,.05,0,2.14,-2.575,d4.cream,.02),e.put(`rear`,i4(G.busBack,1.4,.24,2.36,-2.58)),e.box(`rear`,1.1,.34,.04,0,.9,-2.57,d4.dark,.015),e.box(`rear`,1.86,.15,.1,0,.53,-2.57,u4.trim),e.back(`rear`,.76,.92,-2.575,.68,.28),e.box(`roof`,1.84,.12,4.95,0,3.52,-.05,d4.cream,.055);for(let t of[`deck`,`emptied`])e.box(t,1.62,.1,4.5,0,2.02,-.1,d4.floor),f4.forEach((n,r)=>{for(let i of t===`emptied`&&r<6?c4(...p4(r),d4.seat):l4(...p4(r),{...n,seat:d4.seat}))e.put(t,i)});return e.endings(`emptied`),e.wheels(.8,1.55,-1.6,.36,.26),e.finish(l4(-.42,.12,1.75,{skin:9067068,top:3494010,hair:2760989,hat:`peaked`,hatColor:3494010,holds:`wheel`,trousers:2831168}),1.95,5.2)},lorry:function(){let e=new t4;e.box(`chassis`,1.4,.24,4.9,0,.62,-.05,Tx.trim),e.box(`nose`,1.84,.95,.2,0,1,2.44,Ex.paint,.06),e.box(`nose`,1.1,.24,.06,0,1.12,2.55,Tx.trim),e.box(`nose`,1.88,.24,.22,0,.52,2.48,0xf0e6c8);for(let t=0;t<5;t++)e.box(`nose`,.16,.2,.03,-.72+t*.36,.52,2.585,Tx.trim,.01);e.lampPair(`nose`,.7,.84,2.56,.13);let t=o4(1.28,2.4,.5,1.46,[[1.75,.4]]);for(let n of[-1,1]){let r=n<0?`doorL`:`doorR`;e.add(r,_2(t,.1,.03).translate(n*.87,0,0),Ex.paint),e.box(r,.05,.05,.18,n*.94,1.3,1.5,Tx.trim),e.box(r,.14,.42,.1,+n,1.85,2.3,Tx.trim)}e.box(`cab`,1.8,.14,1.3,0,2.4,1.82,Ex.paint,.06);for(let t of[-1,1])e.add(`cab`,Y(Q(t*.84,1.46,2.42),Q(t*.82,2.38,2.34),.05),Ex.paint),e.add(`cab`,Y(Q(t*.84,.78,1.26),Q(t*.82,2.38,1.26),.05),Ex.paint),e.add(`cab`,new H(.1,.12,.16,18).translate(t*.6,2.54,1.9),Ex.beacon);e.pane(`cab`,v2(Q(-.82,1.48,2.45),Q(.82,1.48,2.45),Q(.8,2.34,2.37),Q(-.8,2.34,2.37))),e.glint(`cab`,v2(Q(-.6,1.5,2.455),Q(-.32,1.5,2.455),Q(-.06,2.32,2.38),Q(-.3,2.32,2.38)));let n=o4(-1.95,1.12,.6,2.72,[[-1.35,.42]]);for(let t of[-1,1]){let r=t<0?`sideL`:`sideR`;e.add(r,_2(n,.1,.035).translate(t*.88,0,0),Ex.body);for(let n of[-.8,0,.8])e.box(r,.05,1.9,.1,t*.95,1.72,n,Ex.paint)}e.box(`top`,1.84,.12,3.1,0,2.8,-.42,Ex.body,.05),e.box(`hopper`,1.84,1.5,.5,0,1.95,-2.28,Ex.paint,.1),e.box(`hopper`,1.7,.5,.5,0,.98,-2.24,Ex.dark,.08),e.box(`hopper`,1.3,.62,.04,0,1.72,-2.53,Tx.trim,.015),e.box(`hopper`,1.3,.1,.1,0,1.38,-2.54,Ex.dark,.03);for(let t of[-1,1])e.add(`hopper`,Y(Q(t*.78,1.36,-2.54),Q(t*.78,2.5,-2.54),.04),Tx.hub);e.back(`hopper`,.74,1.02,-2.5,1,.2),e.box(`chassis`,1.8,.2,.12,0,.56,-2.48,0xf0e6c8);for(let t=0;t<5;t++)e.box(`chassis`,.16,.17,.03,-.72+t*.36,.56,-2.55,Tx.trim,.01);return[[-.5,.55],[.45,.1],[-.3,-.85]].forEach(([t,n],r)=>{e.box(`bin${r+1}`,.6,.95,.62,t,1.28,n,Ex.bins[r],.06),e.box(`bin${r+1}`,.68,.09,.72,t,1.79,n,Ex.bins[r],.03),e.box(`bin${r+1}`,.5,.06,.08,t,1.72,n-.38,Tx.trim)}),e.box(`lid`,1,.12,.95,.35,2.35,-.5,Ex.lid,.045),e.box(`lid`,.5,.08,.1,.35,2.43,-.95,Tx.trim),e.wheels(.78,1.75,-1.35,.4,.28,!0),e.finish(l4(-.4,.42,1.72,{skin:0xc98f66,top:0xe8743b,hair:2892060,hat:`beanie`,hatColor:3494010,hiVis:!0,holds:`wheel`,trousers:0xd9692f}),1.95,5.2)},policeCar:function(){let e=new t4;e.box(`chassis`,1.36,.22,3,0,.5,0,bx.trim),e.box(`chassis`,.44,.6,.14,.34,1.06,-.42,bx.seat),e.box(`chassis`,.44,.14,.5,.34,.78,-.2,bx.seat);let t=o4(-1.55,1.5,.44,1.2,[[-1,.42],[1.02,.42]],[[-.46,.52,.6]]);for(let n of[-1,1]){let r=n<0?`L`:`R`;e.add(`side${r}`,_2(t,.14,.04).translate(n*.79,0,0),xx.paint),e.box(`door${r}`,.06,.62,1,n*.85,.88,.03,xx.dark),e.box(`door${r}`,.066,.56,.94,n*.86,.88,.03,xx.paint),e.box(`door${r}`,.18,.18,.1,n*.97,1.3,.5,bx.trim);for(let t=0;t<3;t++)for(let i of[0,1])e.box(`door${r}`,.03,.15,.3,n*.9,.86+i*.15,-.28+t*.31,(t+i)%2?xx.blue:xx.yellow,.005);for(let[t,i]of[[-1.38,2],[.68,2]])for(let a=0;a<i;a++)for(let i of[0,1])e.box(`side${r}`,.03,.15,.3,n*.875,.96+i*.15,t+.15+a*.31,(a+i)%2?xx.blue:xx.yellow,.005)}e.box(`nose`,1.44,.62,1,0,.86,1.02,xx.paint,.07),e.box(`nose`,.84,.18,.06,0,.9,1.53,bx.trim),e.lampPair(`nose`,.57,.9,1.56,.12);for(let t=0;t<8;t++)e.box(`nose`,.17,.1,.03,-.6+t*.171,1.1,1.53,t%2?xx.blue:xx.yellow,.005);e.put(`nose`,a4(`POLICE`,1.16,.4,[0,1.185,1.06],-Math.PI/2,`#e8e8e0`,`#27477f`)),e.box(`bumper`,1.72,.2,.18,0,.5,1.62,bx.trim),e.box(`bumper`,.46,.12,.03,0,.52,1.72,0xf6f5ef,.01),e.box(`tail`,1.44,.7,.16,0,.86,-1.48,xx.paint);for(let t=0;t<8;t++)e.box(`tail`,.17,.12,.03,-.6+t*.171,1.08,-1.57,t%2?xx.blue:xx.yellow,.005);e.back(`tail`,.73,.86,-1.56,.7,.2),e.box(`cabin`,1.46,.1,1.85,0,1.9,-.46,xx.paint,.045);for(let t of[-1,1])e.add(`cabin`,Y(Q(t*.7,1.18,.62),Q(t*.64,1.88,.36),.05),xx.paint),e.add(`cabin`,Y(Q(t*.7,1.18,-.5),Q(t*.67,1.88,-.5),.045),bx.trim),e.add(`cabin`,Y(Q(t*.7,1.18,-1.42),Q(t*.67,1.88,-1.32),.08),xx.paint);e.pane(`cabin`,v2(Q(-.68,1.2,.63),Q(.68,1.2,.63),Q(.6,1.86,.38),Q(-.6,1.86,.38))),e.glint(`cabin`,v2(Q(-.5,1.22,.635),Q(-.28,1.22,.635),Q(-.08,1.84,.395),Q(-.26,1.84,.395))),e.box(`cabin`,1.24,.52,.04,0,1.54,-1.4,x2.glass,.015),e.box(`lights`,1.3,.07,.34,0,1.99,-.28,bx.trim,.03),e.bluePair(`lights`,.35,2.06,-.28,.29,.13,.17),e.box(`lights`,.14,.13,.3,0,2.07,-.28,0xf0f0ea,.03),e.box(`cone`,.86,.08,.86,0,.72,-1,xx.cone,.03),e.add(`cone`,new H(.07,.31,.92,26).translate(0,1.2,-1),xx.cone);for(let[t,n]of[[1.12,.222],[1.36,.16]])e.add(`cone`,new H(n-.02,n+.028,.15,26).translate(0,t,-1),0xf3f1e8);return e.wheels(.76,1.02,-1,.36,.26),e.endings(`cone`).finish(l4(-.34,.24,.02,{skin:0xc98f66,top:0xd6cb45,hair:2892060,hat:`peaked`,hatColor:2568508,hiVis:!0,holds:`wheel`,trousers:2568508}),1.85,3.5)},ambulance:function(){let e=new t4;e.box(`chassis`,1.4,.2,3.9,0,.5,-.05,px.trim),e.box(`chassis`,1.4,.05,2.4,0,.62,-.85,0xc6c8c2);let t=o4(-2.05,.42,.45,2.5,[[-1.3,.4]]),n=o4(.46,2,.45,1.16,[[1.35,.4]]);for(let r of[-1,1]){let i=r<0?`L`:`R`;e.add(`side${i}`,_2(t,.1,.035).translate(r*.86,0,0),mx.paint);for(let t=0;t<6;t++)for(let n of[0,1])(t+n)%2&&e.box(`side${i}`,.03,.26,.4,r*.92,1.1+n*.26,-1.84+t*.4,mx.green,.005);e.add(`nose`,_2(n,.1,.035).translate(r*.82,0,0),mx.paint),e.box(`door${i}`,.05,.72,.5,r*.87,.98,.72,mx.dark),e.box(`door${i}`,.056,.66,.45,r*.877,.98,.72,mx.paint),e.box(`door${i}`,.16,.34,.1,r*.99,1.46,.98,px.trim)}e.box(`nose`,1.56,.56,.72,0,.9,1.6,mx.paint,.07),e.box(`nose`,.86,.13,.06,0,.82,1.97,px.trim),e.lampPair(`nose`,.62,.86,2,.12);for(let t=0;t<8;t++)t%2&&e.box(`nose`,.19,.12,.03,-.66+t*.19,1.1,1.965,mx.green,.005);e.put(`nose`,a4(`AMBULANCE`,1.42,.32,[0,1.19,1.63],-Math.PI/2,`#e3cb42`,`#2c5d43`,!0)),e.box(`bumper`,1.76,.22,.2,0,.5,1.98,px.trim),e.box(`cab`,1.5,.1,.62,0,2.02,.7,mx.paint);for(let t of[-1,1])e.add(`cab`,Y(Q(t*.76,1.16,1.3),Q(t*.68,2,.92),.05),mx.paint),e.add(`cab`,Y(Q(t*.76,.66,.5),Q(t*.7,2,.5),.045),mx.paint);e.bluePair(`cab`,.44,2.13,.72,.24,.11,.15),e.box(`cab`,1.4,.06,.3,0,2.07,.72,px.trim,.02),e.pane(`cab`,v2(Q(-.74,1.18,1.31),Q(.74,1.18,1.31),Q(.66,1.98,.95),Q(-.66,1.98,.95))),e.glint(`cab`,v2(Q(-.5,1.2,1.315),Q(-.26,1.2,1.315),Q(-.06,1.96,.965),Q(-.26,1.96,.965))),e.box(`roof`,1.76,.12,2.56,0,2.56,-.8,mx.paint,.05),e.box(`roof`,1.62,.42,.08,0,2.32,.42,mx.paint,.03);for(let t=0;t<8;t++)t%2&&e.box(`roof`,.2,.14,.03,-.7+t*.2,2.3,.47,mx.green,.005);for(let t of[-1,1]){let n=t<0?`rearL`:`rearR`;e.box(n,.8,1.9,.08,t*.42,1.44,-2.08,mx.paint),e.box(n,.5,.46,.03,t*.42,1.95,-2.115,x2.glass,.012);for(let r=0;r<4;r++)for(let i of[0,1])(r+i)%2&&e.box(n,.18,.2,.02,t*.42-.28+r*.19,1.16+i*.2,-2.125,mx.green,.004);e.box(n,.1,.24,.04,t*.74,.84,-2.12,x2.red,.015),e.box(n,.1,.1,.04,t*.74,1.04,-2.12,x2.amber,.015)}e.box(`chassis`,1.66,.16,.14,0,.42,-2.08,px.trim),e.box(`stretcher`,1.46,.13,.6,0,1.04,-.92,mx.bed,.05),e.box(`stretcher`,1.5,.05,.64,0,.95,-.92,mx.frame,.02);for(let t of[-1,1])for(let n of[-1.16,-.68])e.add(`stretcher`,Y(Q(t*.62,.94,n),Q(t*.62,.74,n),.025),mx.frame),e.add(`stretcher`,new H(.07,.07,.05,16).rotateX(Math.PI/2).translate(t*.62,.72,n),px.tyre);hx.forEach((t,n)=>{let r=n?.36:-.36;for(let n of l4(r,.44,-.72,t))e.put(`stretcher`,n);e.add(`stretcher`,new H(.105,.09,.19,18).translate(r,1.34,-.56),n?6262704:0xc77d9a),e.add(`stretcher`,new H(.088,.088,.01,18).translate(r,1.44,-.56),9067066)}),e.wheels(.74,1.35,-1.3,.33,.26);for(let t of[.6,.6+Math.PI/2])e.add(`wheelFR`,new yc(.02,.13,.5).rotateX(t).translate(.594,.33,1.35),mx.plaster);return e.finish(l4(-.36,.12,.62,{skin:0xf0c9ad,top:4090700,hair:0xb5652e,hiVis:!0,holds:`wheel`,trousers:4090700}),1.85,4.2)},fireEngine:function(){let e=new t4;e.box(`chassis`,1.4,.24,4.9,0,.62,-.05,gx.trim),yx.forEach((t,n)=>{for(let r of l4((n-1)*.5,.42,.35,t))e.put(`chassis`,r)}),e.box(`nose`,1.84,.95,.2,0,1,2.44,_x.paint,.06),e.box(`nose`,1.1,.2,.06,0,.84,2.55,gx.trim),e.put(`nose`,a4(`FIRE`,1,.34,[0,1.17,2.553],0,`#9a372e`,`#f0e6c8`)),e.box(`nose`,1.88,.24,.22,0,.52,2.48,_x.cream);for(let t=0;t<5;t++)e.box(`nose`,.16,.2,.03,-.72+t*.36,.52,2.585,_x.paint,.01);e.lampPair(`nose`,.72,.88,2.56,.13);let t=o4(.72,2.4,.5,1.46,[[1.75,.4]]);for(let n of[-1,1]){let r=n<0?`doorL`:`doorR`;e.add(r,_2(t,.1,.03).translate(n*.87,0,0),_x.paint),e.box(r,.03,.14,1.6,n*.93,1.3,1.56,_x.yellow,.01),e.box(r,.14,.42,.1,+n,1.85,2.3,gx.trim)}e.box(`cab`,1.8,.14,1.75,0,2.4,1.6,_x.paint,.06),e.box(`cab`,1.5,.08,.34,0,2.5,2,gx.trim,.03);for(let t of[-1,1])e.add(`cab`,Y(Q(t*.84,1.46,2.42),Q(t*.82,2.38,2.34),.05),_x.paint),e.add(`cab`,Y(Q(t*.84,1.46,.8),Q(t*.82,2.38,.8),.05),_x.paint);e.bluePair(`cab`,.46,2.58,2,.27,.13,.17),e.pane(`cab`,v2(Q(-.82,1.48,2.45),Q(.82,1.48,2.45),Q(.8,2.34,2.37),Q(-.8,2.34,2.37))),e.glint(`cab`,v2(Q(-.6,1.5,2.455),Q(-.32,1.5,2.455),Q(-.06,2.32,2.38),Q(-.3,2.32,2.38)));let n=o4(-2.45,.66,.6,2.42,[[-1.35,.42]]);for(let t of[-1,1]){let r=t<0?`sideL`:`sideR`;e.add(r,_2(n,.1,.035).translate(t*.88,0,0),_x.paint);for(let n of[-2.02,-1.12,-.22]){e.box(r,.04,1,.76,t*.94,1.8,n,_x.shutter,.01);for(let i=0;i<4;i++)e.box(r,.05,.03,.72,t*.945,1.45+i*.22,n,_x.line,.005)}e.box(r,.03,.14,3,t*.94,1.18,-.9,_x.yellow,.01)}e.box(`top`,1.84,.12,3.15,0,2.48,-.9,_x.dark,.05),e.box(`rear`,1.84,1.7,.12,0,1.6,-2.5,_x.paint,.05);for(let t=0;t<4;t++)for(let n of[-1,1]){let r=e.add(`rear`,Y(Q(n*.1,.92+t*.4,-2.575),Q(n*.86,1.22+t*.4,-2.575),.05).scale(1,1,1),t%2?_x.yellow:_x.cream);r.renderOrder=0}e.back(`rear`,.74,1,-2.57,.84,.2),e.box(`chassis`,1.8,.2,.12,0,.56,-2.48,_x.cream),e.add(`ladder`,new H(.34,.38,.16,24).translate(0,2.63,-1.75),gx.trim);for(let t of[-.31,.31])e.add(`ladder`,Y(Q(t,2.84,-1.8),Q(t,2.84,1.95),.04),_x.ladder),e.add(`ladder`,Y(Q(t,3,-1.6),Q(t,3,1.75),.022),_x.ladder);for(let t=0;t<11;t++)e.add(`ladder`,Y(Q(-.31,2.84,-1.7+t*.35),Q(.31,2.84,-1.7+t*.35),.028),_x.ladder);e.add(`reel`,new H(.3,.3,.42,24).rotateZ(Math.PI/2).translate(.55,2.72,-2.15),_x.hose);for(let t of[.32,.78])e.add(`reel`,new H(.37,.37,.04,24).rotateZ(Math.PI/2).translate(t,2.72,-2.15),gx.trim);e.add(`cat`,Sv([[0,1.3,-.98,.3,.2],[0,1.48,-.92,.33,.3],[0,1.75,-.78,.22,.24],[0,1.92,-.7200000000000001,.14,.14]].map(([e,t,n,r,i])=>[e,t,n,r,i]),24,20),_x.cat),e.add(`cat`,J(.15,.24,.08,16).translate(0,1.58,-.6000000000000001),_x.catPale),e.add(`cat`,J(.27,.23,.22,22).translate(0,2.08,-.68),_x.cat),e.add(`cat`,J(.12,.09,.08,14).translate(0,2,-.49000000000000005),_x.catPale),e.add(`cat`,J(.028,.02,.02,10).translate(0,2.045,-.41500000000000004),9062978);for(let t of[-1,1])e.add(`cat`,new Sc(.105,.2,4).rotateY(Math.PI/4).translate(t*.17,2.3,-.7000000000000001),_x.cat),e.add(`cat`,J(.034,.045,.02,12).translate(t*.105,2.1100000000000003,-.47500000000000003),W.duck.eye),e.add(`cat`,J(.1,.07,.13,14).translate(t*.13,1.2,-.6200000000000001),_x.catPale);return e.add(`cat`,Sv([[.2,1.22,-1,.08,.08],[.46,1.24,-.92,.085,.085],[.62,1.4000000000000001,-.8,.08,.08],[.6,1.62,-.78,.055,.055]],20,12),_x.cat),e.wheels(.78,1.75,-1.35,.4,.28,!0),e.endings(`cat`).finish(l4(-.4,.42,1.72,{skin:0xe0b08e,hair:7227955,holds:`wheel`,...vx}),1.95,5.2)}},c5=[`sunday`,`weekday`,`rushHour`],l5={sunday:{speed:8,gap:2.4,spare:4,seed:.75,company:.8,tooBig:.7,oneBigger:1},weekday:{get speed(){return K.speed.vehicle},get gap(){return K.traffic.gap},get spare(){return K.hits.spare},seed:1,company:1,tooBig:.7,oneBigger:.7},rushHour:{speed:13,gap:1.5,spare:2,seed:1.25,company:1.4,tooBig:.95,oneBigger:.7}};function u5(e=K.smash){let t=[0,1,2,3].map(t=>e.freeze+t*e.beatSpacing),n=t[3]+e.settle,r=n+e.driver,i=r+e.pause,a=i+e.lastPart,o=a+e.linger;return{beats:t,collapsed:n,driverDone:r,pauseEnd:i,lastLands:a,clearFrom:o,clearBy:o+e.clear}}var d5=e=>{let t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)};function f5(e,t=u5(),n=K.smash.pushIn){let r=K.smash.fall;return n*d5(e/(.35*r))*(1-d5((e-t.lastLands-.1*r)/(.7*r)))}var p5=1/120,m5=58,h5=-14,g5=4.5,_5=class{rng;plan;perks;setting;clock=0;walked=0;score=0;smashes=0;eaten={road:0,wreck:0};hits=0;lane=0;x=0;size=1;meter=0;safe=0;bread=0;slow=0;swarm=null;screen=null;street;over=null;vehicles=[];wrecks=[];items=[];events=[];only=null;pick=`both`;beginner=!1;calm=!1;queue=[];spare=0;ids=0;wave=0;nextWave=36;lastLane=0;nextSeed=8;seedLane=1;nextPower=14;lastPower=`slow`;planned=null;nextScreen=0;taken=0;been=new Set;thrown=0;emptied=!1;turn={};flow;needed;constructor(e=1,t=iv.duckLane,n=v0,r=!0,i=`weekday`){this.rng=e,this.plan=t,this.perks=n,this.setting=i,this.flow=l5[i],this.needed=t.seed.map(e=>Math.round(e*this.flow.seed)),this.street=r&&t.people.length?new mv(e,t.people,t.from[t.vehicles.findIndex(e=>e.includes(`bus`))]):null}get spares(){return Math.max(0,this.flow.spare+this.perks.lives-this.hits)}get breadFor(){return K.power.bread.seconds+this.perks.pickup+this.perks.breadTime}get slowFor(){return K.power.slow.seconds+this.perks.pickup+this.perks.slowTime}get ducklings(){return K.power.swarm.ducklings+this.perks.ducklings}get safeFor(){return K.hits.safe+this.perks.safe}get top(){return this.plan.vehicles.length}get seed(){return this.eaten.road+this.eaten.wreck}get strength(){return Math.min(this.top,this.size+ +(this.bread>0))}get front(){return(e=>.87*K.duck.scale[e-1])(this.size)}get progress(){let e=this.needed;return this.size>=this.top?1:(this.seed-e[this.size-1])/(e[this.size]-e[this.size-1])}get frozen(){return this.wrecks.some(e=>!e.swarm&&e.time<K.smash.freeze)}get speed(){return this.flow.speed*(this.hurrying?K.power.swarm.hurry:this.slow>0?K.power.slow.traffic:1)}get hurrying(){return this.emptied&&!this.planned&&!this.over}get ready(){return this.meter>=1&&this.swarm===null&&!this.over}steer(e){!this.over&&this.queue.length<2&&this.queue.push(e)}release(){return this.ready?(this.meter=0,this.swarm=-3,this.events.push({type:`swarm`}),!0):!1}advance(e){for(this.spare+=Math.min(e,.1);this.spare>=p5;)this.spare-=p5,this.step()}setSize(e){this.size=Math.min(e,this.top),this.eaten={road:this.needed[this.size-1],wreck:0}}pace(e){let{speed:t}=K.smash,n=1/0;for(let t of this.vehicles)t.lane===e.lane&&!t.done&&t.d>e.at&&(n=Math.min(n,t.d));let r=(n-e.at-xv[e.type].depth)/this.speed-p5;return r<=0?1e6:Math.max(t,(u5().clearBy-e.time)/r)}random(){return this.rng=this.rng*16807%0x7fffffff,this.rng/0x7fffffff}step(){let e=this.frozen,t=u5();for(let e of this.wrecks)e.time+=p5*this.pace(e),this.pay(e,t.lastLands,t.clearBy);if(this.wrecks=this.wrecks.filter(e=>e.time<t.clearBy),this.runScreen(t.lastLands),e)return;this.clock+=p5,this.safe=Math.max(0,this.safe-p5);let n=this.vehicles.some(e=>!e.done&&e.lane===this.lane&&xv[e.type].size===this.size+1&&e.d>0&&e.d<K.power.bread.hold*(this.flow.speed/K.speed.vehicle));this.bread>0&&(this.bread=Math.max(n?p5:0,this.bread-p5)),this.slow=Math.max(0,this.slow-p5);let r=this.over===`lost`?0:K.speed.waddle*p5;this.walked+=r;for(let e of this.wrecks)e.swarm&&(e.at-=r);this.move(),this.traffic(),this.road(r),this.pavements(),this.runSwarm(),!this.over&&this.clock>this.plan.length&&!this.vehicles.length&&!this.wrecks.length&&this.end(!0)}end(e){this.over=e?`won`:`lost`,this.queue=[],this.events.push({type:`end`,won:e})}move(){let e=this.lane*K.lane.width,t=K.lane.width/K.steer/(this.bread>0?K.power.bread.laneChange:1)*(1+this.perks.lane)*p5;if(Math.abs(e-this.x)>t){this.x+=Math.sign(e-this.x)*t;return}if(this.x=e,!this.queue.length)return;let n=this.lane+this.queue[0];Math.abs(n)>1?this.queue.shift():this.vehicles.some(e=>e.lane===n&&!e.done&&e.d<=this.front&&e.d+xv[e.type].length>-.7)||(this.queue.shift(),this.lane=n,this.events.push({type:`steer`}))}traffic(){this.emptied&&this.vehicles.some(e=>!e.done&&e.d>0&&e.d<K.power.swarm.until*this.flow.speed)&&(this.emptied=!1);let e=this.speed*p5;for(let t of this.vehicles){let n=t.d;t.d-=e,!t.honked&&t.d<m5+this.flow.speed*this.perks.horn&&(t.honked=!0,xv[t.type].size>this.strength&&this.events.push({type:`horn`,vehicle:t})),t.done||this.over||t.lane!==this.lane||t.d>this.front||n<=this.front-1.2||(this.strength>=xv[t.type].size?this.smash(t,!1):this.safe===0&&this.hit(t))}this.vehicles=this.vehicles.filter(e=>!e.done&&e.d>h5),this.nextWave-=e,this.nextWave<80&&this.clock+this.nextWave/this.flow.speed<this.plan.length&&this.spawn()}smash(e,t){e.done=!0;let n=e.type===`rider`&&!t?this.pizzaSide(e):null,r=e.type===`bus`&&!t&&this.canThrow(),i=this.clock>=this.taken&&(!this.saving||this.pick===`C`),a=e.type===`rider`?n&&i?`A`:`B`:r&&i?`C`:this.pick===`A`||this.pick===`B`?this.pick:this.turn[e.type]??`A`;a!==`C`&&(this.turn[e.type]=a===`A`?`B`:`A`);let o=xv[e.type],s=u5().clearBy/K.smash.speed*this.speed,c=t=>this.vehicles.some(n=>n!==e&&!n.done&&n.lane===t&&n.d+xv[n.type].length>e.d&&n.d<e.d+o.length+s),l={id:++this.ids,type:e.type,version:a,lane:e.lane,at:t?e.d:this.front,time:0,swarm:t,seed:o.seed,busy:{left:c(e.lane-1),right:c(e.lane+1)}};n&&(l.side=n===1?-1:1,this.stick(`pizza`,n,l,i)),r&&(this.thrown++,this.stick(`passengers`,e.lane===1?-1:1,l,i)),t||this.street?.smashed({lane:e.lane,bus:e.type===`bus`,bin:e.type===`lorry`},this.view),this.wrecks.push(l),this.smashes++,this.score+=this.worth(e.type),!t&&this.swarm===null&&this.meter<1&&(this.meter=Math.min(1,this.meter+K.power.perSmash*(1+this.perks.meter)),this.meter>.999&&(this.meter=1,this.events.push({type:`ready`}))),this.events.push({type:`smash`,wreck:l})}hides(e,t,n){return n>this.size&&t!==-e}pizzaSide(e){if(this.pick===`B`||this.planned||this.clock<this.nextScreen)return null;let t=[1,-1].filter(t=>t!==e.lane&&!this.vehicles.some(e=>!e.done&&e.d>0&&this.hides(t,e.lane,xv[e.type].size)));return t.length>1?t[this.random()<.5?0:1]:t[0]??null}stick(e,t,n,r){this.planned={kind:e,side:t,time:0,from:n},this.nextScreen=this.clock+K.screen.every,r&&this.take(this.planned)}take(e){this.screen=e,this.taken=this.clock+K.screen.every,this.been.add(e.kind)}get saving(){let{after:e,until:t}=K.letters;return!!this.street&&this.plan.people.includes(`postie`)&&!this.been.has(`letters`)&&(this.been.has(`pizza`)||this.clock>=e)&&this.clock<t*this.plan.length}view=(e=>({get walked(){return e.walked},get front(){return e.front},get buses(){return e.vehicles.filter(e=>e.type===`bus`&&!e.done).map(e=>e.d)},clear:(t,n)=>e.swarm===null&&!e.vehicles.some(r=>!r.done&&r.lane===t&&r.d+xv[r.type].length>0&&r.d-e.speed*K.street.wheel<n+1),post:t=>e.post(t)}))(this);get letterPace(){return Math.max(1,K.letters.over/(75.5/this.flow.speed-K.screen.clear))}post(e){if(this.screen||this.over||this.emptied||this.clock<this.taken)return!1;let t=[1,-1].filter(e=>e!==this.lane&&!this.vehicles.some(t=>!t.done&&t.d>0&&this.hides(e,t.lane,xv[t.type].size)));return t.length?(this.take({kind:`letters`,side:t[+(t.length>1&&e<.5)],time:0,from:null}),!0):!1}worth(e){let{points:t,bigPoints:n,carPoints:r,ticket:i}=this.perks,{size:a}=xv[e],o=Math.min(b0,t+(a>=3?n:0)+(e===`hatchback`?r:0));return Math.round(xv[e].points*(1+o))*(i&&this.smashes%Math.round(10/i)===0?2:1)}pavements(){let e=this.street?.step(p5,this.view);e&&!this.over&&(this.score+=Math.round(K.street.points*(1+this.perks.points)),this.events.push({type:`street`,person:e}))}canThrow(){return this.calm||this.planned||this.pick===`A`||this.pick===`B`||this.pick!==`C`&&(this.clock<this.nextScreen||this.thrown>=K.passengers.most)?!1:!this.vehicles.some(e=>!e.done&&e.d>0&&xv[e.type].size>this.size)}runScreen(e){this.screen?.kind===`letters`&&(this.screen.time+=.008333333333333333*this.letterPace)>K.letters.over&&(this.screen=null);let t=this.planned;if(!t)return;let[n,r]=t.kind===`pizza`?[K.pizza.splat,K.pizza.over]:[K.passengers.lands,K.passengers.over];t.time=t.time<n?Math.min(1,t.from.time/e)*n:t.time+p5,t.time>r&&(this.screen===t&&(this.screen=null),this.planned=null)}hit(e){let t=this.spares===0;this.hits++,this.safe=this.safeFor,this.events.push({type:`hit`,by:e}),t&&this.end(!1)}pay(e,t,n){let r=xv[e.type].seed*Math.min(1,Math.max(0,(e.time-t)/(n-t)));for(;xv[e.type].seed-e.seed<Math.floor(r+1e-6);)e.seed--,this.eat(`wreck`,e.type)}eat(e,t){if(this.over)return;let{seed:n,roadSeed:r,wreckSeed:i,carSeed:a}=this.perks;this.eaten[e]+=1+(e===`road`?n+r:Math.min(b0,n+i+(t===`hatchback`?a:0))),this.events.push({type:`eat`,from:e}),this.size<this.top&&this.seed>=this.needed[this.size]&&(this.size++,this.events.push({type:`grow`,size:this.size}))}road(e){for(let t of this.items)t.d-=e;let t=this.front+.25;if(this.items=this.items.filter(e=>!this.over&&e.d<t&&e.d>-.5&&Math.abs(this.x-e.lane*K.lane.width)<.9?(e.kind===`seed`?this.eat(`road`):(e.kind===`bread`?this.bread=this.breadFor:this.slow=this.slowFor,this.events.push({type:`pickup`,kind:e.kind})),!1):e.d>-8),this.nextSeed-=e,this.nextSeed<=0){this.nextSeed+=7.5;for(let e=0;e<5;e++)this.items.push({id:++this.ids,kind:`seed`,lane:this.seedLane,d:(this.walked<9?7:24)+e*.55});this.seedLane=this.otherLane(this.seedLane)}if(this.nextPower-=p5,this.nextPower<=0){this.nextPower+=K.power.every;let e=this.lastPower===`slow`&&this.size<this.top?`bread`:`slow`;this.lastPower=e,e===`slow`&&(this.nextPower-=K.power.every*this.perks.bread),(e===`bread`||this.size>=this.top)&&(this.nextPower-=K.power.every*this.perks.slowOften),this.items.push({id:++this.ids,kind:e,lane:this.otherLane(this.seedLane),d:20})}}runSwarm(){if(this.swarm!==null){this.swarm+=K.power.swarm.speed*p5;for(let e of this.vehicles)!e.done&&e.d>-1&&e.d<=this.swarm&&this.smash(e,!0);this.swarm>K.power.swarm.reach*this.ducklings/K.power.swarm.ducklings&&(this.swarm=null,this.emptied=!0)}}otherLane(e){let[t,n]=[-1,0,1].filter(t=>t!==e);return this.random()<.5?t:n}spawn(){let e=this.nextWave,t=this.wave++;this.nextWave+=this.flow.gap*this.flow.speed;let n=(e,t,n)=>this.vehicles.push({id:++this.ids,type:this.only??e,lane:t,d:n,honked:!1,done:!1}),{from:r,company:i,tutorial:a,vehicles:o}=this.plan;if(t===0){n(o[0][0],0,e);return}if(a&&t===1){n(`hatchback`,1,e),this.lastLane=1;return}if(a&&this.beginner&&t===2){for(let t of[-1,0,1])n(`hatchback`,t,e);this.lastLane=0;return}if(a&&t===5){n(`fourByFour`,this.lane,e),this.lastLane=this.lane;return}let s=e=>{let t=o[e-1];return t.length>1?t[Math.floor(this.random()*t.length)]:t[0]},c=this.clock+e/this.flow.speed,l=r.filter(e=>c>=e).length,u=Math.min(this.size,l),d=this.random()<.3?this.lastLane:this.otherLane(this.lastLane),f=u;for(;f>1&&this.random()<.38;)f--;let p=i.filter(([e])=>c>=e).at(-1)[1]*this.flow.company;if(this.random()<p){let t=[-1,0,1].filter(e=>e!==d&&e!==this.lastLane),r=t[Math.floor(this.random()*t.length)],i=this.planned,a=i?.kind===`pizza`?i.time<K.pizza.clean&&this.hides(i.side,r,this.size+1):i?.kind===`passengers`&&(e-g5)/this.flow.speed<K.passengers.over-i.time+K.screen.clear;n(s(l>this.size&&this.random()<this.flow.tooBig&&!a?Math.min(l,this.size+(this.random()<this.flow.oneBigger?1:2)):1+Math.floor(this.random()*u)),r,e-g5)}n(s(f),d,e),this.lastLane=d}},v5=`ducks.save`,y5=[`seed`,`bread`,`slow`,`pickup`,`swarm`],b5=()=>({road:av[0],open:[av[0]],best:{},stopped:{},done:{},season:{},pieces:[],wearing:[],ducks:[`mallard`],duck:`mallard`,drivers:[],learnt:{stop:!1,dodge:!1},settings:{sound:!0,vibration:!0,zoom:!0,traffic:`weekday`}});function x5(e){let t=b5();try{let n=JSON.parse(e??`{}`);Array.isArray(n.open)&&(t.open=av.filter((e,t)=>t===0||n.open.includes(e))),n.road&&t.open.includes(n.road)&&(t.road=n.road);for(let[e,r]of Object.entries(n.best??{}))typeof r?.score==`number`&&(t.best[e]={score:r.score,worn:Array.isArray(r.worn)?r.worn:[]});for(let e of bv){let r=n.stopped?.[e];typeof r==`number`&&r>0&&(t.stopped[e]=Math.floor(r))}let r=Object.keys(t.stopped).length>0;t.learnt={stop:n.learnt?.stop??r,dodge:n.learnt?.dodge??r};for(let e of y5){let r=n.done?.[e];typeof r==`number`&&r>0&&(t.done[e]=Math.floor(r))}if(n.done&&n.done.slow===void 0){let e=(t.done.pickup??0)-(t.done.bread??0);e>0&&(t.done.slow=e)}for(let e of x0)for(let r of[...bv,...y5]){let i=n.season?.[e]?.[r];typeof i==`number`&&i>0&&((t.season[e]??={})[r]=Math.floor(i))}if(Array.isArray(n.ducks)&&(t.ducks=ev.filter(e=>e===`mallard`||n.ducks.includes(e))),n.duck&&t.ducks.includes(n.duck)&&(t.duck=n.duck),Array.isArray(n.drivers))for(let e of n.drivers)g0.includes(e?.name)&&e.vehicle in xv&&!t.drivers.some(t=>t.name===e.name)&&t.drivers.push({name:e.name,vehicle:e.vehicle});if(Array.isArray(n.pieces)&&(t.pieces=w0.filter(e=>n.pieces.includes(e))),Array.isArray(n.wearing))for(let e of t.pieces)n.wearing.includes(e)&&E5(t,e,!0);for(let e of[`sound`,`vibration`,`zoom`])typeof n.settings?.[e]==`boolean`&&(t.settings[e]=n.settings[e]);n.settings&&c5.includes(n.settings.traffic)&&(t.settings.traffic=n.settings.traffic)}catch{}return t}var S5=(e,t)=>`${e}/${t}`;function C5(e,t,n,r,i=[]){let a=S5(t,n),o=e.best[a]?.score??0;return r>o&&(e.best[a]={score:r,worn:i}),o}function w5(e,{what:t,count:n,during:r}){let i=r?e.season[r]??{}:{...e.stopped,...e.done},a=t===`any`?bv.reduce((e,t)=>e+(i[t]??0),0):i[t];return Math.min(n,a??0)}function T5(e,t,n=new Date){t in xv?e.stopped[t]=(e.stopped[t]??0)+1:e.done[t]=(e.done[t]??0)+1;for(let r of x0)if(tv(r,n)){let n=e.season[r]??={};n[t]=(n[t]??0)+1}let r=t=>w5(e,t)>=t.count,i=w0.filter(t=>!e.pieces.includes(t)&&tv(C0[t].costume,n)&&r(C0[t].needs)),a=ev.filter(t=>!e.ducks.includes(t)&&r(E0[t].needs));return e.pieces.push(...i),e.ducks.push(...a),[...i,...a]}function E5(e,t,n){(!n||e.pieces.includes(t))&&(e.wearing=e.wearing.filter(e=>e!==t&&!(n&&C0[e].slot===C0[t].slot)),n&&e.wearing.push(t))}function e7(e,t,n=Math.random()){let r=g0.filter(t=>!e.drivers.some(e=>e.name===t)),i=r.length?r:g0,a=i[Math.floor(n*i.length)];return r.length&&e.drivers.push({name:a,vehicle:t}),{name:a,fresh:r.length>0}}function t7(e,t){e.open.includes(t)||e.open.push(t)}function n7(e){try{localStorage.setItem(v5,JSON.stringify(e))}catch{}}var r7=(e,t,n,r=.03)=>n.map(([n,i,a,o],s)=>({part:n,on:e,delay:.02+s*r,flight:.25,hop:.25,to:[i,a],turn:[0,0,o],bounce:.1,sound:t,gain:.35})),i7={hatchback:{A:{driver:`slides`,last:{kind:`wheel`,part:`wheelFR`,sound:`lastWheel`},falls:[{part:`doorL`,on:0,flight:.22,to:[-2,.15],turn:[0,.12,1],bounce:.1,left:!0,sound:`door`,gain:1},{part:`bumper`,on:0,delay:.1,flight:.14,to:[0,1.36],bounce:.05,sound:`bumper`,gain:.35},{part:`doorR`,on:1,flight:.22,to:[2,.3],turn:[0,-.15,-1],bounce:.1,left:!0,sound:`door`,gain:1},{part:`windscreen`,on:1,delay:.1,flight:.24,hop:.25,to:[1.95,.7],turn:[.58,-.2,0],sound:`glass`,gain:.35},{part:`roof`,on:2,flight:.42,hop:1,to:[2.1,-1.2],turn:[0,.1,-2],bounce:.14,sound:`roof`,gain:1},{part:`tail`,on:2,delay:.1,flight:.24,to:[0,-2],turn:[-1,0,0],bounce:.05,sound:`panel`,gain:.35},{part:`sideL`,on:3,flight:.2,to:[-1.18,0],turn:[0,0,1],bounce:.05,rest:.03,sound:`panel`,gain:.9},{part:`sideR`,on:3,delay:.04,flight:.2,to:[1.22,-.1],turn:[0,0,-1],bounce:.05,rest:.03,sound:`panel`,gain:.6},{part:`nose`,on:3,delay:.02,flight:.14,to:[0,.72],turn:[0,.05,.05],bounce:.04,sound:`nose`,gain:1},{part:`bonnet`,on:3,flight:.3,hop:.9,to:[-2.3,1.1],turn:[4,.3,0],bounce:.08,left:!0,sound:`bonnet`,gain:.4},{part:`wheelFL`,on:3,delay:.05,flight:.26,hop:.2,to:[-2.7,-.5],turn:[0,0,1],bounce:.1,sound:`tyre`,gain:.35},{part:`wheelRL`,on:3,delay:.08,flight:.24,hop:.2,to:[-1.7,-1.9],turn:[0,0,1],bounce:.1,sound:`tyre`,gain:.3},{part:`wheelRR`,on:3,delay:.1,flight:.24,hop:.2,to:[1.3,-2.4],turn:[0,0,-1],bounce:.1,sound:`tyre`,gain:.3},{part:`chassis`,on:3,delay:.12,flight:.14,to:[0,-.02],bounce:.03,sound:`chassis`,gain:.6}]},B:{driver:`stays`,last:{kind:`topple`,part:`roof`,footY:.5,footZ:-1.06,slide:.55,sound:`lastRoof`},falls:[{part:`bonnet`,on:0,flight:.36,hop:1.1,to:[-2.2,1],turn:[4,.3,0],bounce:.08,left:!0,sound:`bonnet`,gain:1},{part:`bumper`,on:0,delay:.08,flight:.14,to:[0,1.36],bounce:.05,sound:`bumper`,gain:.35},{part:`doorR`,on:1,flight:.22,to:[2,.3],turn:[0,-.15,-1],bounce:.1,left:!0,sound:`door`,gain:1},{part:`doorL`,on:1,delay:.08,flight:.22,to:[-2,.1],turn:[0,.12,1],bounce:.1,left:!0,sound:`door`,gain:.7},{part:`windscreen`,on:1,delay:.1,flight:.26,hop:.25,to:[1.95,.8],turn:[.58,-.2,0],sound:`glass`,gain:.35},{part:`sideL`,on:2,flight:.2,to:[-1.18,0],turn:[0,0,1],bounce:.05,rest:.03,sound:`panel`,gain:1},{part:`sideR`,on:2,delay:.05,flight:.2,to:[1.22,0],turn:[0,0,-1],bounce:.05,rest:.03,sound:`panel`,gain:.7},{part:`nose`,on:2,delay:.1,flight:.14,to:[0,.72],turn:[0,.05,.05],bounce:.04,sound:`nose`,gain:.6},{part:`tail`,on:3,flight:.24,hop:.2,to:[2.2,-1.9],turn:[-1,.2,0],bounce:.06,sound:`nose`,gain:1},{part:`wheelFL`,on:3,delay:.02,flight:.24,hop:.2,to:[-2.4,-.7],turn:[0,0,1],bounce:.1,sound:`tyre`,gain:.4},{part:`wheelFR`,on:3,delay:.05,flight:.24,hop:.2,to:[2.5,-.6],turn:[0,0,-1],bounce:.1,sound:`tyre`,gain:.35},{part:`wheelRL`,on:3,delay:.08,flight:.24,hop:.2,to:[-1.8,-2],turn:[0,0,1],bounce:.1,sound:`tyre`,gain:.35},{part:`wheelRR`,on:3,delay:.1,flight:.24,hop:.2,to:[1.3,-2.6],turn:[0,0,-1],bounce:.1,sound:`tyre`,gain:.35},{part:`chassis`,on:`settle`,delay:.02,flight:.14,to:[0,-.02],bounce:.03,sound:`chassis`,gain:.8}]}},rider:{A:{driver:`first`,last:{kind:`screen`,part:`pizza`,sound:`splat`},carries:[`arms`,`bars`],hides:[`armUp`,`slice`],falls:[{part:`mudguard`,on:0,flight:.24,hop:.6,to:[.95,.3],turn:[0,.4,2],bounce:.08,sound:`tinny`,gain:.8},{part:`shield`,on:1,flight:.2,to:[-.15,.4],turn:[1,.1,0],bounce:.05,sound:`tinny`,gain:1},{part:`wheelF`,on:1,delay:.06,flight:.24,hop:.2,to:[-1,.1],turn:[0,0,1],bounce:.1,sound:`smallTyre`,gain:.6},{part:`box`,on:2,flight:.18,to:[.42,-.55],turn:[0,.14,0],bounce:.06,sound:`cardboard`,gain:1},{part:`seat`,on:2,delay:.04,flight:.3,hop:.7,to:[1.15,-.3],turn:[2,.5,0],bounce:.1,sound:`pop`,gain:.6},{part:`lid`,on:3,flight:.2,hop:.6,to:[.5,-1.15],turn:[-1,0,0],bounce:.04,sound:`cardboard`,gain:.5},{part:`chassis`,on:3,delay:.03,flight:.2,to:[-.35,-.5],turn:[0,.5,1],bounce:.05,sound:`tinny`,gain:.9},{part:`wheelB`,on:3,delay:.06,flight:.24,hop:.3,to:[-.9,-1.4],turn:[0,0,1],bounce:.1,sound:`smallTyre`,gain:.5}]},B:{driver:`first`,side:1,last:{kind:`slip`,part:`slice`,sound:`slap`},carries:[`armUp`],balances:[`pizza`],hides:[`arms`],falls:[{part:`bars`,on:0,flight:.28,hop:.7,to:[-1.1,.1],turn:[0,.6,2],bounce:.1,sound:`twang`,gain:1},{part:`mudguard`,on:0,delay:.1,flight:.2,hop:.2,to:[-.5,.5],turn:[0,.3,0],bounce:.05,sound:`tinny`,gain:.4},{part:`shield`,on:1,flight:.2,to:[-.2,.3],turn:[1,.1,0],bounce:.05,sound:`tinny`,gain:1},{part:`seat`,on:1,delay:.05,flight:.3,hop:.7,to:[-1.2,-.5],turn:[2,.4,0],bounce:.1,sound:`pop`,gain:.6},{part:`lid`,on:2,flight:.28,hop:.9,to:[-1,-1.5],turn:[2,.4,0],bounce:.06,sound:`cardboard`,gain:.6},{part:`box`,on:2,delay:.03,flight:.2,to:[.1,-1.2],turn:[1,.2,0],bounce:.06,sound:`cardboard`,gain:1},{part:`wheelF`,on:3,flight:.24,hop:.2,to:[-.95,.15],turn:[0,0,1],bounce:.1,sound:`smallTyre`,gain:.6},{part:`wheelB`,on:3,delay:.05,flight:.24,hop:.3,to:[.85,-1.5],turn:[0,0,-1],bounce:.1,sound:`smallTyre`,gain:.5},{part:`chassis`,on:3,delay:.02,flight:.2,to:[-.3,-.4],turn:[0,.4,1],bounce:.05,sound:`tinny`,gain:1}]}},fourByFour:{A:{driver:`spins`,last:{kind:`wheel`,part:`wheelFR`,sound:`lastTyre`},falls:[{part:`bullBar`,on:0,flight:.18,to:[0,1.6],bounce:.06,sound:`tube`,gain:1},{part:`can`,on:0,delay:.12,flight:.3,hop:.5,to:[-1.9,-1.9],turn:[1,.3,0],bounce:.1,sound:`can`,gain:.5},{part:`kayak`,on:1,flight:.34,hop:.5,to:[-2.1,-.2],turn:[0,.12,2],bounce:.12,sound:`plastic`,gain:1},{part:`snorkel`,on:1,delay:.1,flight:.26,hop:.3,to:[1.9,.7],turn:[0,0,-1],bounce:.08,sound:`pop`,gain:.6},{part:`cabin`,on:2,flight:.42,hop:.9,to:[2.4,-1.3],turn:[0,.12,-2],bounce:.12,sound:`heavy`,gain:1},{part:`doorL`,on:2,delay:.08,flight:.24,to:[-2,1],turn:[0,.15,1],bounce:.1,left:!0,sound:`thunk`,gain:.45},{part:`doorR`,on:2,delay:.14,flight:.24,to:[2.1,.9],turn:[0,-.15,-1],bounce:.1,left:!0,sound:`thunk`,gain:.4},{part:`nose`,on:3,flight:.2,to:[0,.8],turn:[0,.05,.04],bounce:.05,sound:`heavy`,gain:1},{part:`sideL`,on:3,delay:.03,flight:.24,to:[-1.3,0],turn:[0,0,1],bounce:.05,rest:.03,sound:`thunk`,gain:.6},{part:`sideR`,on:3,delay:.06,flight:.24,to:[1.3,0],turn:[0,0,-1],bounce:.05,rest:.03,sound:`thunk`,gain:.5},{part:`tail`,on:3,delay:.08,flight:.24,to:[0,-2.3],turn:[-1,0,0],bounce:.05,sound:`thunk`,gain:.35},...r7(3,`bigTyre`,[[`wheelFL`,-2.6,.3,1],[`wheelRL`,-1.9,-2,1],[`wheelRR`,1.5,-2.4,-1]]),{part:`chassis`,on:3,delay:.12,flight:.14,to:[0,-.02],bounce:.03,sound:`chassis`,gain:.6}]},B:{driver:`stays`,last:{kind:`sky`,part:`kayak`,from:0,height:7,to:[1.75,.1],turn:[0,4.12,2],sound:`lastKayak`},falls:[{part:`bullBar`,on:0,delay:.04,flight:.18,to:[0,1.6],bounce:.06,sound:`tube`,gain:1},{part:`doorL`,on:1,flight:.24,to:[-2,.6],turn:[0,.15,1],bounce:.1,left:!0,sound:`thunk`,gain:1},{part:`doorR`,on:1,delay:.08,flight:.24,to:[2.3,1],turn:[0,-.15,-1],bounce:.1,left:!0,sound:`thunk`,gain:.7},{part:`snorkel`,on:1,delay:.12,flight:.26,hop:.4,to:[2.5,-.6],turn:[0,0,-1],bounce:.08,sound:`pop`,gain:.6},{part:`cabin`,on:2,flight:.42,hop:1,to:[-2.4,-1.4],turn:[0,-.12,2],bounce:.12,sound:`heavy`,gain:1},{part:`can`,on:2,delay:.1,flight:.3,hop:.4,to:[-.6,-2.7],turn:[1,.3,0],bounce:.1,sound:`can`,gain:.5},{part:`nose`,on:3,flight:.2,to:[0,.8],turn:[0,.05,.04],bounce:.05,sound:`heavy`,gain:1},{part:`sideL`,on:3,delay:.03,flight:.24,to:[-1.3,0],turn:[0,0,1],bounce:.05,rest:.03,sound:`thunk`,gain:.6},{part:`sideR`,on:3,delay:.06,flight:.24,to:[1.3,0],turn:[0,0,-1],bounce:.05,rest:.03,sound:`thunk`,gain:.5},{part:`tail`,on:3,delay:.08,flight:.24,to:[0,-2.3],turn:[-1,0,0],bounce:.05,sound:`thunk`,gain:.35},...r7(3,`bigTyre`,[[`wheelFL`,-2.6,.2,1],[`wheelFR`,2.6,-1,-1],[`wheelRL`,-1.7,-2.3,1],[`wheelRR`,1.5,-2.4,-1]]),{part:`chassis`,on:`settle`,delay:.02,flight:.14,to:[0,-.02],bounce:.03,sound:`chassis`,gain:.8}]}},van:{A:{driver:`stays`,last:{kind:`topple`,part:`roof`,footY:.68,footZ:-1.95,slide:.3,sound:`lastLadder`},falls:[{part:`cab`,on:0,flight:.36,hop:.9,to:[2.3,.6],turn:[0,.1,-2],bounce:.1,sound:`slab`,gain:.9},{part:`bumper`,on:0,delay:.08,flight:.14,to:[0,1.92],bounce:.05,sound:`bumper`,gain:.4},{part:`sideL`,on:1,flight:.3,to:[-2,-.8],turn:[0,0,1],bounce:.05,sound:`slab`,gain:1},{part:`doorL`,on:1,delay:.08,flight:.22,to:[-2.1,1.3],turn:[0,.2,1],bounce:.1,left:!0,sound:`door`,gain:.4},{part:`sideR`,on:2,flight:.3,to:[2,-.8],turn:[0,0,-1],bounce:.05,sound:`slab`,gain:1},{part:`doorR`,on:2,delay:.08,flight:.22,to:[2.6,1.5],turn:[0,-.2,-1],bounce:.1,left:!0,sound:`door`,gain:.4},{part:`rearL`,on:3,flight:.3,to:[-.45,-3],turn:[-1,0,.03],bounce:.05,sound:`slab`,gain:.8},{part:`rearR`,on:3,delay:.06,flight:.3,to:[.45,-3.05],turn:[-1,0,-.03],bounce:.05,sound:`slab`,gain:.5},{part:`nose`,on:3,delay:.02,flight:.16,to:[0,1.2],bounce:.04,sound:`nose`,gain:.9},...r7(3,`tyre`,[[`wheelFL`,-2.7,.4,1],[`wheelFR`,2.8,.2,-1],[`wheelRL`,-1.4,-2.6,1],[`wheelRR`,1.5,-2.7,-1]]),{part:`chassis`,on:`settle`,delay:.02,flight:.14,to:[0,-.05],bounce:.03,sound:`chassis`,gain:.8}]},B:{driver:`slides`,last:{kind:`slide`,part:`sideL`,to:[-2,-.6],turn:[0,0,1],sound:`lastDoor`},falls:[{part:`roof`,on:0,flight:.44,hop:1.5,to:[2.5,-1.4],turn:[0,.1,-2],bounce:.12,sound:`ladder`,gain:1},{part:`cab`,on:1,flight:.34,hop:.8,to:[-2.4,.6],turn:[0,-.1,2],bounce:.1,sound:`slab`,gain:.9},{part:`bumper`,on:1,delay:.08,flight:.14,to:[0,1.92],bounce:.05,sound:`bumper`,gain:.4},{part:`sideR`,on:2,flight:.3,to:[2,-.7],turn:[0,0,-1],bounce:.05,rest:.06,sound:`slab`,gain:1},{part:`doorL`,on:3,flight:.22,to:[-2.9,1.4],turn:[0,.2,1],bounce:.1,left:!0,sound:`door`,gain:.6},{part:`doorR`,on:3,delay:.05,flight:.22,to:[2.4,1.5],turn:[0,-.2,-1],bounce:.1,left:!0,sound:`door`,gain:.5},{part:`rearL`,on:3,delay:.04,flight:.3,to:[-.5,-3],turn:[-1,0,.03],bounce:.05,sound:`slab`,gain:.6},{part:`rearR`,on:3,delay:.08,flight:.3,to:[.5,-3.05],turn:[-1,0,-.03],bounce:.05,sound:`slab`,gain:.5},{part:`nose`,on:3,delay:.02,flight:.16,to:[0,1.2],bounce:.04,sound:`nose`,gain:1},...r7(3,`tyre`,[[`wheelFL`,-2.8,-.2,1],[`wheelFR`,2.9,.4,-1],[`wheelRL`,-1.4,-2.6,1],[`wheelRR`,1.6,-2.7,-1]]),{part:`chassis`,on:3,delay:.12,flight:.14,to:[0,-.05],bounce:.03,sound:`chassis`,gain:.6}]}},bus:{A:{driver:`stays`,hides:[`emptied`],last:{kind:`slide`,part:`deck`,to:[-1.95,-.3],turn:[0,.1,0],sound:`lastBell`},falls:[{part:`roof`,on:0,flight:.44,hop:1,to:[2.7,-.9],turn:[0,.06,-2],bounce:.1,sound:`coach`,gain:1},{part:`frontTop`,on:1,flight:.4,hop:.4,to:[1.9,1.7],turn:[1,0,-.1],bounce:.08,sound:`glass`,gain:.9},{part:`upperL`,on:1,delay:.04,flight:.4,to:[-2.7,-.1],turn:[0,0,1],bounce:.05,sound:`coach`,gain:1},{part:`upperR`,on:2,flight:.4,to:[2.7,-.1],turn:[0,0,-1],bounce:.05,rest:.14,sound:`coach`,gain:1},{part:`rear`,on:2,delay:.1,flight:.36,to:[0,-4.1],turn:[-1,0,0],bounce:.05,sound:`coach`,gain:.6},{part:`sideL`,on:3,flight:.24,to:[-1.8,0],turn:[0,0,1],bounce:.04,rest:.03,sound:`coach`,gain:.9},{part:`sideR`,on:3,delay:.05,flight:.24,to:[1.8,0],turn:[0,0,-1],bounce:.04,rest:.03,sound:`coach`,gain:.7},{part:`nose`,on:3,delay:.02,flight:.16,to:[0,2.35],bounce:.04,sound:`nose`,gain:1},...r7(3,`bigTyre`,[[`wheelFL`,-3,1.2,1],[`wheelFR`,3,.8,-1],[`wheelRL`,-1.6,-3.2,1],[`wheelRR`,1.7,-3.3,-1]]),{part:`chassis`,on:`settle`,delay:.02,flight:.14,to:[0,0],bounce:.03,sound:`chassis`,gain:.8}]},B:{driver:`slides`,hides:[`emptied`],last:{kind:`topple`,part:`rear`,footY:.45,footZ:-2.52,sound:`lastWall`},falls:[{part:`nose`,on:0,flight:.18,to:[0,2.35],bounce:.04,sound:`nose`,gain:1},{part:`frontTop`,on:0,delay:.08,flight:.4,hop:.4,to:[-2,1.7],turn:[1,0,.1],bounce:.08,sound:`glass`,gain:.8},{part:`sideL`,on:1,flight:.24,to:[-1.8,0],turn:[0,0,1],bounce:.04,sound:`coach`,gain:1},{part:`sideR`,on:1,delay:.08,flight:.24,to:[1.8,0],turn:[0,0,-1],bounce:.04,sound:`coach`,gain:.8},{part:`roof`,on:2,flight:.44,hop:1,to:[2.8,-.9],turn:[0,.06,-2],bounce:.1,rest:.12,sound:`coach`,gain:1},{part:`upperL`,on:2,delay:.06,flight:.34,to:[-2.7,-.1],turn:[0,0,1],bounce:.05,rest:.12,sound:`coach`,gain:.6},{part:`upperR`,on:2,delay:.1,flight:.34,to:[2.4,-.1],turn:[0,0,-1],bounce:.05,rest:.26,sound:`coach`,gain:.5},{part:`deck`,on:3,flight:.3,to:[0,-.15],bounce:.1,rest:.2,sound:`bell`,gain:1},...r7(3,`bigTyre`,[[`wheelFL`,-3,1.2,1],[`wheelFR`,3.1,.8,-1],[`wheelRL`,-2.2,-3.2,1],[`wheelRR`,2.3,-3.3,-1]]),{part:`chassis`,on:3,flight:.14,to:[0,0],bounce:.03,sound:`chassis`,gain:.6}]},C:{driver:`stays`,last:{kind:`throw`,part:`emptied`,full:`deck`,sound:`thud`},falls:[{part:`roof`,on:0,flight:.44,hop:1,to:[2.7,-.9],turn:[0,.06,-2],bounce:.1,sound:`coach`,gain:1},{part:`frontTop`,on:1,flight:.4,hop:.4,to:[-1.9,1.7],turn:[1,0,.1],bounce:.08,sound:`glass`,gain:.9},{part:`upperL`,on:1,delay:.04,flight:.4,to:[-2.7,-.1],turn:[0,0,1],bounce:.05,sound:`coach`,gain:1},{part:`upperR`,on:2,flight:.4,to:[2.7,-.1],turn:[0,0,-1],bounce:.05,rest:.14,sound:`coach`,gain:1},{part:`rear`,on:2,delay:.1,flight:.36,to:[0,-4.1],turn:[-1,0,0],bounce:.05,sound:`coach`,gain:.6},{part:`sideL`,on:3,flight:.24,to:[-1.8,0],turn:[0,0,1],bounce:.04,rest:.03,sound:`coach`,gain:.9},{part:`sideR`,on:3,delay:.05,flight:.24,to:[1.8,0],turn:[0,0,-1],bounce:.04,rest:.03,sound:`coach`,gain:.7},{part:`nose`,on:3,delay:.02,flight:.16,to:[0,2.35],bounce:.04,sound:`nose`,gain:1},...r7(3,`bigTyre`,[[`wheelFL`,-3,1.2,1],[`wheelFR`,3,.8,-1],[`wheelRL`,-1.6,-3.2,1],[`wheelRR`,1.7,-3.3,-1]]),{part:`chassis`,on:`settle`,delay:.02,flight:.14,to:[0,0],bounce:.03,sound:`chassis`,gain:.8}]}},lorry:{A:{driver:`spins`,last:{kind:`sky`,part:`lid`,from:0,height:8,to:[1.75,1],turn:[0,5.2,4],sound:`lastLid`},falls:[{part:`top`,on:0,flight:.4,hop:1,to:[2.7,-1.6],turn:[0,.08,-2],bounce:.1,sound:`heavy`,gain:1},{part:`sideL`,on:1,flight:.32,to:[-2.2,-.4],turn:[0,0,1],bounce:.05,sound:`heavy`,gain:1},{part:`bin1`,on:1,delay:.1,flight:.34,hop:.7,to:[-2.4,1.1],turn:[0,.3,3],bounce:.14,left:!0,sound:`bin`,gain:.7},{part:`sideR`,on:2,flight:.32,to:[2.2,-.4],turn:[0,0,-1],bounce:.05,sound:`heavy`,gain:.9},{part:`bin2`,on:2,delay:.1,flight:.34,hop:.7,to:[2.7,-1.6],turn:[0,-.4,-3],bounce:.14,left:!0,sound:`bin`,gain:.8},{part:`cab`,on:3,flight:.36,hop:.6,to:[-2.6,.9],turn:[0,.1,2],bounce:.1,rest:.1,sound:`beacon`,gain:1},{part:`bin3`,on:3,delay:.04,flight:.34,hop:.7,to:[-.4,-3.4],turn:[-3,.2,0],bounce:.14,sound:`bin`,gain:.8},{part:`hopper`,on:3,delay:.02,flight:.24,to:[0,-2.7],turn:[-.15,0,0],bounce:.05,sound:`hydraulic`,gain:.8},{part:`doorL`,on:3,delay:.02,flight:.22,to:[-1.6,1.8],turn:[0,0,1],bounce:.06,sound:`thunk`,gain:.4},{part:`doorR`,on:3,delay:.05,flight:.22,to:[1.7,1.8],turn:[0,0,-1],bounce:.06,sound:`thunk`,gain:.4},{part:`nose`,on:3,flight:.16,to:[0,2.3],bounce:.04,sound:`nose`,gain:.8},...r7(3,`bigTyre`,[[`wheelFL`,-3,-.6,1],[`wheelFR`,3.1,-.6,-1]]),{part:`wheelsR`,on:3,delay:.1,flight:.2,to:[0,-1.4],sound:`bigTyre`,gain:.3},{part:`chassis`,on:3,delay:.1,flight:.14,to:[0,0],bounce:.03,sound:`chassis`,gain:.7}]},B:{driver:`stays`,last:{kind:`wheel`,part:`wheelFR`,sound:`lastTyre`},falls:[{part:`top`,on:0,flight:.4,hop:1.2,to:[-2.8,-1.6],turn:[0,-.08,2],bounce:.1,sound:`heavy`,gain:.8},{part:`bin1`,on:0,delay:.06,flight:.4,hop:2.2,to:[-2.4,1.2],turn:[0,.3,4],bounce:.14,left:!0,sound:`bin`,gain:1},{part:`bin2`,on:1,delay:.06,flight:.4,hop:2.2,to:[2.7,.4],turn:[0,-.3,-4],bounce:.14,left:!0,sound:`bin`,gain:1},{part:`lid`,on:1,delay:.1,flight:.4,hop:1.4,to:[2.7,-1.2],turn:[0,.4,-2],bounce:.08,rest:.1,sound:`lid`,gain:.6},{part:`bin3`,on:2,delay:.06,flight:.4,hop:2.2,to:[-.4,-3.5],turn:[-4,.2,0],bounce:.14,sound:`bin`,gain:1},{part:`hopper`,on:2,flight:.24,to:[0,-2.7],turn:[-.15,0,0],bounce:.05,sound:`hydraulic`,gain:.7},{part:`sideL`,on:3,flight:.3,to:[-2.2,-.4],turn:[0,0,1],bounce:.05,sound:`heavy`,gain:1},{part:`sideR`,on:3,delay:.05,flight:.3,to:[2.2,-.4],turn:[0,0,-1],bounce:.05,sound:`heavy`,gain:.8},{part:`cab`,on:3,flight:.34,hop:.7,to:[-2.7,1],turn:[0,.1,2],bounce:.1,rest:.1,sound:`beacon`,gain:.9},{part:`doorL`,on:3,delay:.02,flight:.22,to:[-1.6,1.8],turn:[0,0,1],bounce:.06,sound:`thunk`,gain:.4},{part:`doorR`,on:3,delay:.05,flight:.22,to:[1.7,1.8],turn:[0,0,-1],bounce:.06,sound:`thunk`,gain:.4},{part:`nose`,on:3,flight:.16,to:[0,2.3],bounce:.04,sound:`nose`,gain:.8},...r7(3,`bigTyre`,[[`wheelFL`,-3,-.6,1]]),{part:`wheelsR`,on:3,delay:.1,flight:.2,to:[0,-1.4],sound:`bigTyre`,gain:.3},{part:`chassis`,on:`settle`,delay:.02,flight:.14,to:[0,0],bounce:.03,sound:`chassis`,gain:.8}]}},policeCar:{A:{driver:`stays`,hides:[`cone`],last:{kind:`hover`,part:`lights`,sound:`thunk`},falls:[{part:`bumper`,on:0,flight:.16,to:[0,1.56],bounce:.06,sound:`bumper`,gain:1},{part:`doorL`,on:0,delay:.08,flight:.24,to:[-2,.5],turn:[0,.15,1],bounce:.1,left:!0,sound:`door`,gain:.6},{part:`doorR`,on:1,flight:.24,to:[2,.6],turn:[0,-.15,-1],bounce:.1,left:!0,sound:`door`,gain:1},{part:`tail`,on:1,delay:.1,flight:.24,to:[0,-2.3],turn:[-1,0,0],bounce:.05,sound:`panel`,gain:.5},{part:`cabin`,on:2,flight:.42,hop:.7,to:[2.4,-1.4],turn:[0,.12,-2],bounce:.12,sound:`roof`,gain:1},{part:`sideL`,on:3,flight:.22,to:[-1.28,0],turn:[0,0,1],bounce:.05,rest:.03,sound:`panel`,gain:.8},{part:`sideR`,on:3,delay:.05,flight:.22,to:[1.28,0],turn:[0,0,-1],bounce:.05,rest:.03,sound:`panel`,gain:.6},{part:`nose`,on:3,delay:.02,flight:.16,to:[0,.8],turn:[0,.05,.04],bounce:.05,sound:`nose`,gain:1},...r7(3,`tyre`,[[`wheelFL`,-2.6,.2,1],[`wheelFR`,2.6,-.4,-1],[`wheelRL`,-1.8,-2.1,1],[`wheelRR`,1.5,-2.4,-1]]),{part:`chassis`,on:`settle`,delay:.02,flight:.14,to:[0,-.02],bounce:.03,sound:`chassis`,gain:.8}]},B:{driver:`slides`,last:{kind:`sky`,part:`cone`,from:0,height:7,to:[1.5,.6],turn:[0,.3,4],sound:`pop`},falls:[{part:`tail`,on:0,flight:.26,hop:.3,to:[-.4,-2.3],turn:[-1,.1,0],bounce:.05,sound:`panel`,gain:1},{part:`bumper`,on:0,delay:.08,flight:.16,to:[0,1.56],bounce:.06,sound:`bumper`,gain:.4},{part:`cabin`,on:1,flight:.42,hop:1,to:[-2.4,-1.3],turn:[0,-.12,2],bounce:.12,sound:`roof`,gain:1},{part:`lights`,on:1,delay:.06,flight:.36,hop:1.4,to:[-2,1],turn:[0,.4,0],bounce:.12,left:!0,sound:`beacon`,gain:.6},{part:`doorL`,on:2,flight:.24,to:[-2.4,.2],turn:[0,.15,1],bounce:.1,sound:`door`,gain:1},{part:`doorR`,on:2,delay:.08,flight:.24,to:[2.5,-.5],turn:[0,-.15,-1],bounce:.1,sound:`door`,gain:.7},{part:`sideL`,on:3,flight:.22,to:[-1.28,0],turn:[0,0,1],bounce:.05,rest:.03,sound:`panel`,gain:.8},{part:`sideR`,on:3,delay:.05,flight:.22,to:[1.28,-.4],turn:[0,0,-1],bounce:.05,rest:.03,sound:`panel`,gain:.6},{part:`nose`,on:3,delay:.02,flight:.16,to:[0,.8],turn:[0,.05,.04],bounce:.05,sound:`nose`,gain:1},...r7(3,`tyre`,[[`wheelFL`,-2.7,-.4,1],[`wheelFR`,2.7,-1.2,-1],[`wheelRL`,-1.8,-2.2,1],[`wheelRR`,1.5,-2.5,-1]]),{part:`chassis`,on:3,delay:.12,flight:.14,to:[0,-.02],bounce:.03,sound:`chassis`,gain:.6}]}},ambulance:{A:{driver:`stays`,last:{kind:`slide`,part:`stretcher`,to:[-1.95,-.6],turn:[0,.1,0],sound:`lastBell`},falls:[{part:`cab`,on:0,flight:.36,hop:.9,to:[2.3,.6],turn:[0,.1,-2],bounce:.1,sound:`beacon`,gain:1},{part:`bumper`,on:0,delay:.08,flight:.14,to:[0,1.92],bounce:.05,sound:`bumper`,gain:.4},{part:`roof`,on:1,flight:.44,hop:1.2,to:[2.6,-1.5],turn:[0,.1,-2],bounce:.12,sound:`slab`,gain:1},{part:`sideL`,on:2,flight:.3,to:[-2.15,-.8],turn:[0,0,1],bounce:.05,sound:`slab`,gain:1},{part:`sideR`,on:2,delay:.07,flight:.3,to:[2.15,-.8],turn:[0,0,-1],bounce:.05,rest:.06,sound:`slab`,gain:.7},{part:`doorL`,on:3,flight:.22,to:[-2.1,1.3],turn:[0,.2,1],bounce:.1,left:!0,sound:`door`,gain:.5},{part:`doorR`,on:3,delay:.05,flight:.22,to:[2.6,1.5],turn:[0,-.2,-1],bounce:.1,left:!0,sound:`door`,gain:.4},{part:`rearL`,on:3,delay:.03,flight:.3,to:[-.45,-3.1],turn:[-1,0,.03],bounce:.05,sound:`slab`,gain:.6},{part:`rearR`,on:3,delay:.07,flight:.3,to:[.45,-3.15],turn:[-1,0,-.03],bounce:.05,sound:`slab`,gain:.5},{part:`nose`,on:3,delay:.02,flight:.16,to:[0,1.2],bounce:.04,sound:`nose`,gain:1},...r7(3,`tyre`,[[`wheelFL`,-2.7,.4,1],[`wheelFR`,2.8,.2,-1],[`wheelRL`,-1.4,-2.6,1],[`wheelRR`,1.5,-2.7,-1]]),{part:`chassis`,on:`settle`,delay:.02,flight:.14,to:[0,-.05],bounce:.03,sound:`chassis`,gain:.8}]},B:{driver:`slides`,last:{kind:`wheel`,part:`wheelFR`,sound:`lastTyre`},falls:[{part:`roof`,on:0,flight:.44,hop:1.5,to:[2.6,-1.5],turn:[0,.1,-2],bounce:.12,sound:`slab`,gain:1},{part:`cab`,on:1,flight:.34,hop:.8,to:[-2.4,.6],turn:[0,-.1,2],bounce:.1,sound:`beacon`,gain:1},{part:`bumper`,on:1,delay:.08,flight:.14,to:[0,1.92],bounce:.05,sound:`bumper`,gain:.4},{part:`sideL`,on:2,flight:.3,to:[-2.15,-.8],turn:[0,0,1],bounce:.05,sound:`slab`,gain:.9},{part:`sideR`,on:2,delay:.06,flight:.3,to:[2.15,-.8],turn:[0,0,-1],bounce:.05,rest:.06,sound:`slab`,gain:.8},{part:`doorL`,on:3,flight:.22,to:[-2.9,1.4],turn:[0,.2,1],bounce:.1,left:!0,sound:`door`,gain:.5},{part:`doorR`,on:3,delay:.05,flight:.22,to:[2.9,-.2],turn:[0,-.2,-1],bounce:.1,sound:`door`,gain:.4},{part:`rearL`,on:3,delay:.04,flight:.3,to:[-.5,-3.1],turn:[-1,0,.03],bounce:.05,sound:`slab`,gain:.6},{part:`rearR`,on:3,delay:.08,flight:.3,to:[.5,-3.15],turn:[-1,0,-.03],bounce:.05,sound:`slab`,gain:.5},{part:`nose`,on:3,delay:.02,flight:.16,to:[0,1.2],bounce:.04,sound:`nose`,gain:1},...r7(3,`tyre`,[[`wheelFL`,-2.8,-.2,1],[`wheelRL`,-1.4,-2.6,1],[`wheelRR`,1.6,-2.7,-1]]),{part:`chassis`,on:3,delay:.1,flight:.14,to:[0,-.05],bounce:.03,sound:`chassis`,gain:.6},{part:`stretcher`,on:3,delay:.1,flight:.14,to:[0,-.95],bounce:.04,rest:.3,sound:`thunk`,gain:.3}]}},fireEngine:{A:{driver:`stays`,last:{kind:`sky`,part:`cat`,from:1,height:8,to:[-.4,1.7],turn:[0,8,0],onto:`driver`,sound:`lastCat`},falls:[{part:`cab`,on:0,flight:.36,hop:.9,to:[2.7,.7],turn:[0,.1,-2],bounce:.1,sound:`beacon`,gain:1},{part:`ladder`,on:1,flight:.44,hop:2.4,to:[-2.8,-.6],turn:[0,.06,4],bounce:.12,sound:`ladder`,gain:1},{part:`reel`,on:1,delay:.08,flight:.34,hop:.8,to:[1.2,-3.6],turn:[2,.2,0],bounce:.14,sound:`bin`,gain:.5},{part:`top`,on:2,flight:.4,hop:.9,to:[2.7,-1.8],turn:[0,.08,-2],bounce:.1,rest:.1,sound:`heavy`,gain:1},{part:`sideL`,on:2,delay:.06,flight:.3,to:[-2.1,-.7],turn:[0,0,1],bounce:.05,sound:`heavy`,gain:.8},{part:`sideR`,on:3,flight:.3,to:[2.1,-.7],turn:[0,0,-1],bounce:.05,sound:`heavy`,gain:.9},{part:`rear`,on:3,delay:.05,flight:.3,to:[0,-3.9],turn:[-1,0,0],bounce:.05,sound:`heavy`,gain:.6},{part:`doorL`,on:3,delay:.02,flight:.22,to:[-1.7,1.7],turn:[0,0,1],bounce:.06,sound:`thunk`,gain:.4},{part:`doorR`,on:3,delay:.05,flight:.22,to:[1.7,1.7],turn:[0,0,-1],bounce:.06,sound:`thunk`,gain:.4},{part:`nose`,on:3,flight:.16,to:[0,2.3],bounce:.04,sound:`nose`,gain:.8},...r7(3,`bigTyre`,[[`wheelFL`,-3,.9,1],[`wheelFR`,3.1,-.4,-1]]),{part:`wheelsR`,on:3,delay:.1,flight:.2,to:[0,-1.4],sound:`bigTyre`,gain:.3},{part:`chassis`,on:`settle`,delay:.02,flight:.14,to:[0,0],bounce:.03,sound:`chassis`,gain:.8}]},B:{driver:`stays`,hides:[`cat`],last:{kind:`raise`,part:`ladder`,footY:2.6,footZ:-1.75,yaw:.95,sound:`lastLadder`},falls:[{part:`cab`,on:0,flight:.36,hop:.9,to:[-2.7,.7],turn:[0,.1,2],bounce:.1,sound:`beacon`,gain:1},{part:`sideL`,on:1,flight:.3,to:[-2.1,-.7],turn:[0,0,1],bounce:.05,sound:`heavy`,gain:1},{part:`reel`,on:1,delay:.08,flight:.34,hop:.8,to:[-1.2,-3.6],turn:[2,.2,0],bounce:.14,sound:`bin`,gain:.5},{part:`sideR`,on:2,flight:.3,to:[2.1,-.7],turn:[0,0,-1],bounce:.05,sound:`heavy`,gain:1},{part:`rear`,on:2,delay:.08,flight:.3,to:[0,-3.9],turn:[-1,0,0],bounce:.05,sound:`heavy`,gain:.6},{part:`doorL`,on:3,delay:.02,flight:.22,to:[-1.7,1.7],turn:[0,0,1],bounce:.06,sound:`thunk`,gain:.4},{part:`doorR`,on:3,delay:.05,flight:.22,to:[1.7,1.7],turn:[0,0,-1],bounce:.06,sound:`thunk`,gain:.4},{part:`nose`,on:3,flight:.16,to:[0,2.3],bounce:.04,sound:`nose`,gain:1},...r7(3,`bigTyre`,[[`wheelFL`,-3,.9,1],[`wheelFR`,3.1,-.4,-1]]),{part:`wheelsR`,on:3,delay:.1,flight:.2,to:[0,-1.4],sound:`bigTyre`,gain:.3},{part:`top`,on:3,flight:.24,to:[0,-1.1],bounce:.05,rest:.55,sound:`heavy`,gain:.8},{part:`chassis`,on:`settle`,delay:.02,flight:.14,to:[0,0],bounce:.03,sound:`chassis`,gain:.8}]}}},a7=Math.PI/2,o7=e=>Math.min(1,Math.max(0,e)),s7=e=>{let t=o7(e);return t*t*(3-2*t)},c7={hatchback:`contact`,rider:`contactMoped`,fourByFour:`contactClang`,van:`contactSlab`,bus:`contactCoach`,lorry:`contactLorry`,policeCar:`contactPolice`,ambulance:`contactAmbulance`,fireEngine:`contactFire`},l7=()=>K.smash.fall,u7=new br,d7=new mn,f7=new B;function p7(e,t){let n=0;for(let r=0;r<4;r++)f7.set(r&1?e.x:-e.x,e.y,r&2?e.z:-e.z).applyQuaternion(t),n=Math.min(n,f7.y,-f7.y);return n}function m7(e,t){let n=0;for(let r=0;r<4;r++)n=Math.max(n,Math.abs(f7.set(r&1?e.x:-e.x,e.y,r&2?e.z:-e.z).applyQuaternion(t).z));return n}var h7=class{car;vehicle;name;stage;line;cues;rollFrom;path;flashing;script;front;brow=0;side;constructor(e,t,n,r,i=u5()){this.car=e,this.vehicle=t,this.name=n,this.stage=r,this.line=i;let a=this.script=i7[t][n]??i7[t].A,o=e.wheel;this.front=xv[t].front,this.flashing=a.last.kind===`hover`,this.side=r.side??a.side??-1;for(let[t,n]of Object.entries(e.parts))!e.endings.includes(t)&&n.home.z+n.half.z>this.front-.5&&(this.brow=Math.max(this.brow,n.home.y+n.half.y-1.2));let s=e=>((r.laneX??0)+e)/5;this.cues=[{at:0,sound:c7[t],gain:1,pan:s(0),kind:`contact`}];for(let e of a.falls)this.cues.push({at:this.starts(e)+e.flight*l7(),sound:e.sound,gain:e.gain,pan:s(this.landing(e.to[0])),kind:`fall`});let c=r.carZ+o.z;this.path=new al([new B(o.x,0,c),new B(Math.max(o.x+.1,r.duckClear),0,c+.65),new B(Math.max(o.x+.15,r.duckClear),0,(c+.65+r.wheelEnd.z)/2),new B(r.wheelEnd.x,0,r.wheelEnd.z)],!1,`centripetal`),this.rollFrom=Math.max(i.collapsed,i.pauseEnd-.65*l7());let l=(e,t,n,r=0)=>this.cues.push({at:e,sound:t,gain:n,pan:s(r),kind:`extra`});a.driver!==`stays`&&l(a.driver===`first`?i.beats[0]:i.collapsed,`skid`,.5,1.2*this.side);let{last:u}=a;u.kind===`wheel`&&(l(this.rollFrom,`roll`,.3,1),l(i.pauseEnd,`wobble`,.45,1.2)),u.kind===`topple`&&l(i.pauseEnd,`creak`,.45),u.kind===`slide`&&l(i.pauseEnd,u.part===`deck`?`slideOff`:`creak`,.45,u.to[0]),u.kind===`sky`&&(l(i.beats[u.from],`launch`,.4),l(i.pauseEnd,`whistle`,.4,u.to[0])),u.kind===`hover`&&l(i.pauseEnd,`tired`,.5),u.kind===`raise`&&l(i.pauseEnd,`creak`,.45),u.kind===`slip`&&l(i.pauseEnd,`slideOff`,.35,1.2),u.kind===`screen`&&l(i.pauseEnd-.12,`launch`,.4),u.kind===`throw`&&l(this.real(K.passengers.leaves),`launch`,.5),this.cues.push({at:i.lastLands,sound:u.sound,gain:1,pan:s(u.kind===`wheel`||u.kind===`slip`?1.2:u.kind===`screen`?-1.5*this.side:`to`in u?u.to[0]:0),kind:`last`}),l(i.clearFrom,`sweep`,.35),this.cues.sort((e,t)=>e.at-t.at)}landing(e){let{busy:t}=this.stage;return(e<0?t?.left:t?.right)?pn.clamp(e,-.4,.4):e}ground(e){return .12*s7((Math.abs((this.stage.laneX??0)+e)-2.7)/.4)}starts(e){return(e.on===`settle`?this.line.collapsed:this.line.beats[e.on])+(e.delay??0)*l7()}pose(e){let{car:t,line:n,stage:r}=this,i=this.script,a=n.beats[0];t.root.visible=e<n.clearBy;let o=o7((e-a)/(.22*l7()));t.root.rotation.x=.07*Math.sin(o*Math.PI),t.root.position.set(0,1.4*Math.sin(t.root.rotation.x),r.carZ-this.brow*Math.sin(t.root.rotation.x)),t.shadow.opacity=.5*(1-s7((e-n.beats[2])/(.3*l7())));for(let n of i.falls)this.fall(t.parts[n.part],n,e);let s=t.parts.chassis.node.position.y-t.parts.chassis.home.y,{last:c}=i,l=t.parts[c.part];for(let[e,n]of Object.entries(t.parts))n.node.visible=!i.hides?.includes(e)&&(c.kind!==`screen`||e!==c.part);c.kind===`wheel`?this.wheel(l,e):c.kind===`topple`?this.topple(l,c,e,s):c.kind===`slide`?this.slide(l,c,e,s):c.kind===`sky`?this.sky(l,c,e):c.kind===`hover`?this.hover(l,e):c.kind===`raise`?this.raise(l,c,e,s):c.kind===`throw`&&this.throwOff(l,t.parts[c.full],e,s),this.driver(e,s,i.driver);for(let n of i.carries??[])this.carry(t.parts[n],!1,e);for(let n of i.balances??[])this.carry(t.parts[n],!0,e);c.kind===`slip`&&this.slip(l,e);for(let n of i.hides??[])this.carry(t.parts[n],!1,e);c.kind===`screen`&&this.carry(l,!1,e),this.clear(e);for(let e of[...Object.values(t.parts),t.driver])e.shadow.visible=!r.far&&e.shadow.opacity>.01}fall(e,t,n){let r=o7((n-this.starts(t))/(t.flight*l7())),[i,a,o]=t.turn??[0,0,0],s=e.node;d7.setFromEuler(u7.set(i*a7,a*a7,o*a7));let c=this.landing(t.to[0]),l=-p7(e.half,d7)+(t.rest??.01)+this.ground(c);s.quaternion.setFromEuler(u7.set(i*r*a7,a*r*a7,o*r*a7));let u=4*(t.hop??0);s.position.set(pn.lerp(e.home.x,c,r),e.home.y+(l-e.home.y)*r*r+u*r*(1-r),pn.lerp(e.home.z,t.to[1],r));let d=n-this.starts(t)-t.flight*l7();if(d>0&&t.bounce){let e=d/l7(),n=o7(e/.16),r=o7((e-.16)/.1),i=Math.sin(n*Math.PI)+.35*Math.sin(r*Math.PI);s.position.y+=t.bounce*i,s.rotateX(.5*t.bounce*i)}r>0&&(s.position.y=Math.max(s.position.y,-p7(e.half,s.quaternion)+.01+this.ground(s.position.x))),c!==t.to[0]&&(s.position.z=Math.min(s.position.z,this.front-.1-m7(e.half,s.quaternion))),t.left&&c===t.to[0]&&d>0&&(s.position.z+=d*K.speed.waddle),this.shade(e,r)}shade(e,t){let n=e.node,r=Math.max(0,n.position.y-.4);f7.copy(e.half).applyQuaternion(n.quaternion);let i=Math.max(Math.abs(f7.x),.2),a=Math.max(Math.abs(f7.z),.2);e.shadow.position.set(n.position.x,.013,n.position.z),e.shadow.scale.set(i*2.7,1,a*2.7),e.shadow.opacity=.34*t/(1+r*2)}wheel(e,t){let n=e.node,{line:r,stage:i}=this,a=this.car.wheel,o=o7((t-this.rollFrom)/(r.pauseEnd-this.rollFrom)),s=o*(1.35-.35*o),c=this.path.getPointAt(s),l=this.path.getTangentAt(s),u=Math.atan2(l.x,l.z)*s7(o*4),d=s*this.path.getLength()/a.radius,f=o7((t-r.pauseEnd)/(r.lastLands-r.pauseEnd)),p=f===0?.06*Math.sin(o*14)*o:a7*f**2.4+.3*Math.sin(f*Math.PI*3)*(1-f),m=o7((t-r.lastLands)/(.16*l7())),h=p-(m>0&&m<1?.12*Math.sin(m*Math.PI):0);n.quaternion.setFromEuler(u7.set(0,u+f*2.2,0)).multiply(d7.setFromAxisAngle(f7.set(0,0,1),-h)).multiply(d7.setFromAxisAngle(f7.set(1,0,0),d)),n.position.set(c.x,a.radius*Math.abs(Math.cos(h))+(a.width/2+.015)*Math.abs(Math.sin(h)),c.z-i.carZ),t>r.lastLands&&(n.position.z+=(t-r.lastLands)*K.speed.waddle),e.shadow.position.set(n.position.x,.014,n.position.z),e.shadow.scale.set(a.radius*2.8,1,a.radius*3),e.shadow.opacity=.4*s7((t-r.beats[3])/(.2*l7()))}topple(e,t,n,r){let i=e.node,{line:a}=this,o=o7((n-a.pauseEnd)/(a.lastLands-a.pauseEnd)),s=(n-a.lastLands)/l7(),c=t.part===`rear`?a7:Math.PI,l=s>0?(c===Math.PI?.16:.05)*Math.exp(-s*7)*Math.sin(s*24):0,u=(n-a.collapsed)/l7()-.16,d=u>0&&o===0?.035*Math.exp(-u*9)*Math.sin(u*40):0,f=-c*o**1.9+l+d;i.quaternion.setFromAxisAngle(f7.set(1,0,0),f);let p=t.footY+r,m=t.footZ-(t.slide??0)*o,h=e.home.y-t.footY,g=e.home.z-t.footZ,_=p+h*Math.cos(f)-g*Math.sin(f),v=m+h*Math.sin(f)+g*Math.cos(f);i.position.set(e.home.x,Math.max(_,o>.3?-p7(e.half,i.quaternion)+.01:0),v),this.shade(e,o)}slide(e,t,n,r){let i=e.node,{line:a}=this,o=o7((n-a.pauseEnd)/(a.lastLands-a.pauseEnd)),s=this.landing(t.to[0]),c=(n-a.lastLands)/l7(),[l,u,d]=t.turn??[0,0,0];i.quaternion.setFromEuler(u7.set(l*a7,u*a7,d*a7));let f=-p7(e.half,i.quaternion)+.01+(s===t.to[0]?this.ground(s):.2),p=e.home.y+r,m=c>0?.1*Math.exp(-c*9)*Math.abs(Math.sin(c*16)):0,h=o**1.9;i.rotation.set(l*h*a7,u*o*a7,d*h*a7+(d?0:.13*Math.sin(o*Math.PI))),i.position.set(pn.lerp(e.home.x,s,o**1.3),pn.lerp(p,f,o**3)+m+.12*Math.sin(o*Math.PI),pn.lerp(e.home.z,t.to[1],o)),i.position.y=Math.max(i.position.y,-p7(e.half,i.quaternion)+.01),this.shade(e,o)}sky(e,t,n){let r=e.node,{line:i}=this,a=i.beats[t.from],o=o7((n-a)/(i.lastLands-a)),s=(n-i.lastLands)/l7(),c=this.landing(t.to[0]),[l,u,d]=t.turn;r.quaternion.setFromEuler(u7.set(l*o*a7,u*o*a7,d*o*a7));let f=s>0?.22*Math.exp(-s*6)*Math.abs(Math.sin(s*20)):0;f&&r.quaternion.premultiply(d7.setFromAxisAngle(f7.set(Math.cos(s*22),0,Math.sin(s*22)),f));let p=t.onto?this.crown()+e.half.y-.03:-p7(e.half,r.quaternion)+.01+this.ground(c);r.position.set(pn.lerp(e.home.x,c,o),o<1?Math.max(pn.lerp(e.home.y,p,o)+t.height*4*o*(1-o),p):p,pn.lerp(e.home.z,t.to[1],o)),this.shade(e,o)}crown(){let e=this.car.parts.chassis;return this.car.driver.home.y+this.car.driver.half.y+(e.half.y+.01-e.home.y)}hover(e,t){let n=e.node,{line:r}=this,i=this.car.driver,a=o7((t-r.pauseEnd)/(r.lastLands-r.pauseEnd)),o=(t-r.lastLands)/l7(),s=this.crown()+e.half.y-.02,c=.05*Math.sin(t*7)*s7(t*3)*(1-a),l=o>0?.09*Math.exp(-o*9)*Math.abs(Math.sin(o*18)):0;n.rotation.set(0,0,.05*Math.sin(t*5)*(1-a)+.1*a),n.position.set(pn.lerp(e.home.x,i.home.x,s7(a)),pn.lerp(e.home.y+c,s,a*a)+l,pn.lerp(e.home.z,i.home.z,a)),this.shade(e,0)}raise(e,t,n,r){let i=e.node,{line:a,stage:o}=this,s=s7((n-a.beats[0])/(a.collapsed-a.beats[0])),c=o7((n-a.pauseEnd)/(a.lastLands-a.pauseEnd)),l=(n-a.lastLands)/l7(),u=c**2.2,d=o.busy?.left?+!o.busy.right:-1,f=(1-u)*s*.03*Math.sin(n*9),p=l>0?.03*Math.exp(-l*8)*Math.abs(Math.sin(l*26)):0,m=-(a7*s+a7*.99*u)+f+p,h=s7((n-a.beats[3])/(.3*l7())),g=pn.lerp(t.footY+r,1.02,h);i.quaternion.setFromAxisAngle(f7.set(0,1,0),d*t.yaw*u).multiply(d7.setFromAxisAngle(new B(1,0,0),m));let _=new B(e.home.x,e.home.y-t.footY,e.home.z-t.footZ).applyQuaternion(i.quaternion),v=pn.lerp(g,.32,u);i.position.set(_.x,v+_.y,t.footZ+_.z),c>.2&&(i.position.y=Math.max(i.position.y,-p7(e.half,i.quaternion)+.01)),this.shade(e,c)}real(e){return e/K.passengers.lands*this.line.lastLands}throwOff(e,t,n,r){let{kicks:i,leaves:a}=K.passengers,o=this.real(i),s=this.real(a),c=.34*o7((n-o)/(s-o))*(1-o7((n-s)/(this.line.lastLands-s))**2);for(let n of[e,t]){let e=n.home.y-1.97,t=n.home.z-2.15;n.node.rotation.set(c,0,0),n.node.position.set(n.home.x,1.97+r+e*Math.cos(c)-t*Math.sin(c),2.15+e*Math.sin(c)+t*Math.cos(c)),this.shade(n,0)}t.node.visible=n<s,e.node.visible=!t.node.visible}driver(e,t,n){let r=this.car.driver,i=r.node,{line:a}=this;if(n===`stays`){i.quaternion.identity(),i.position.set(r.home.x,r.home.y+t,r.home.z),this.shade(r,0);return}let o=n===`first`?a.beats[0]:a.collapsed,s=o7((e-o)/(n===`first`?.9*l7():a.driverDone-o)),c=1-(1-s)**2.6,{side:l}=this,u=l*((l<0?this.stage.busy?.left:this.stage.busy?.right)?.62:1.32),d=r.half.y+.12+this.ground(u)*c;i.position.set(pn.lerp(r.home.x,u,c),pn.lerp(r.home.y+t,d,s7(s*2.2)),pn.lerp(r.home.z,this.front-.75,c));let f=n===`spins`?Math.PI*2*c:0;i.rotation.set(.1*Math.sin(s*Math.PI),f-l*.3*c,.07*Math.sin(s*Math.PI*2)*(1-s)),this.shade(r,s)}carry(e,t,n){let r=this.car.driver,i=e.node;f7.copy(e.home).sub(r.home).applyQuaternion(r.node.quaternion),i.position.copy(r.node.position).add(f7),t?i.quaternion.setFromEuler(u7.set(0,r.node.rotation.y,0)):i.quaternion.copy(r.node.quaternion),i.scale.setScalar(t?.3+.7*s7(n/(.35*l7())):1),e.shadow.opacity=0}slip(e,t){this.carry(e,!0,t);let n=e.node,{line:r,stage:i}=this,a=o7((t-r.pauseEnd)/(r.lastLands-r.pauseEnd));if(a===0)return;let o=s7(a*3),s=i.wheelEnd.z-i.carZ,c=e.half.y+.012,l=i.duckClear>i.wheelEnd.x?i.duckClear:pn.lerp(i.duckClear,i.wheelEnd.x,a);n.position.set(pn.lerp(n.position.x,l,o),pn.lerp(n.position.y,c,a*a)+.5*a*(1-a),pn.lerp(n.position.z,s,a**2.4)+(t>r.lastLands?(t-r.lastLands)*K.speed.waddle:0)),n.rotation.set(.9*Math.sin(a*Math.PI),n.rotation.y*(1-a)+1.2*a,0),n.position.y=Math.max(n.position.y,-p7(e.half,n.quaternion)+.012),this.shade(e,a)}clear(e){let{line:t,car:n}=this,r=o7((e-t.clearFrom)/(t.clearBy-t.clearFrom));if(n.fade(1-s7(r)),r!==0)for(let e of[...Object.values(n.parts),n.driver]){let t=e.node.position.x,n=this.stage.laneX??0,i=e.node.position.z+m7(e.half,e.node.quaternion)<this.front,a=(n&&i?Math.sign(n):t>.15?1:-1)*8*r*r*(1.6-.6*r);e.node.position.x+=a,e.shadow.position.x+=a,e.shadow.opacity*=1-s7(r)}}},g7=`/apps/ducks-crossing/assets/button-close-DZOY08yM.svg`,_7=`/apps/ducks-crossing/assets/button-home-DGDW5FW-.svg`,v7=`/apps/ducks-crossing/assets/button-pause-BUPDLHOX.svg`,y7=`/apps/ducks-crossing/assets/button-restart-Bb-vGKat.svg`,b7=`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20100%20100'%3e%3ccircle%20cx='50'%20cy='50'%20r='50'%20fill='%23f6f5ef'/%3e%3ccircle%20cx='50'%20cy='50'%20r='44'%20fill='%231f5ba6'/%3e%3cpath%20d='M42%2036a8.500%208.500%200%201%201%2011.500%208q-3.500%201.500-3.500%205.500v1.500L25%2066q-2.500%205%203%205h44q5.500%200%203-5L50%2051'%20fill='none'%20stroke='%23f6f5ef'%20stroke-width='6'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/svg%3e`,x7=`<circle cx="C" cy="17" r="3.4"/>`,S7=(...e)=>e.map(e=>x7.replace(`C`,String(e))).join(``),C7={hatchback:`<path d="M9 16v-4l3-1 3-4h9l4 4 4 1v4z"/>${S7(14,27)}`,rider:`<path d="M4 3h9v7H4zM16 1a2.6 2.6 0 1 1 .1 0zM13 6l5-1 4 4 4-1v2l-5 1-3-2v3l3 3h5l2-6-2-2h4l3 8-3 2H16l-3-2H5l1-4h7z"/>${S7(9,30)}`,fourByFour:`<path d="M7 15V8l1-4h16l2 4 7 1v6zM9 1h13v2H9z"/>${S7(13,28)}`,van:`<path d="M5 16V3h20l5 6 6 2v5z"/>${S7(12,30)}`,bus:`<path d="M3 16V0h34v16zM6 3v3h28V3zM6 8v3h28V8z" fill-rule="evenodd"/>${S7(11,30)}`,lorry:`<path d="M1 16V1h25v15zM28 16V3h7l4 6v7zM5 4v8h2V4zM11 4v8h2V4zM17 4v8h2V4z" fill-rule="evenodd"/>${S7(9,32)}`,policeCar:`<path d="M7 15.5V8.5l1.5-4.5H12V1.5h8V4h4.5L27 8.5l7 1.5v5.5zM10.5 5.8 9.8 8.5H15V5.8zM17 5.8v2.7h7.3L23 5.8z" fill-rule="evenodd"/>${S7(13,28)}`,ambulance:`<path d="M3 16V2.5h22V.5h5v3l5.5 6 2.5 1.5v5zM6 6v3h4V6zM14 6v3h4V6zM10 9v3h4V9zM18 9v3h4V9zM27.5 5.5v4h5l-3.5-4z" fill-rule="evenodd"/>${S7(12,30)}`,fireEngine:`<path d="M1 16.5V6h23V4h10l4.5 5v7.5zM28 6.2V10h7.2L32 6.2zM4 8.5v4h5v-4zM11 8.5v4h5v-4zM18 8.5v4h4v-4z" fill-rule="evenodd"/><path d="M1 0h25v1.3H1zM1 3h25v1.3H1zM4 1h1.3v2.5H4zM9 1h1.3v2.5H9zM14 1h1.3v2.5H14zM19 1h1.3v2.5H19z"/>${S7(9,31)}`},w7=`<svg viewBox="0 0 24 20"><path d="M2 10q5 4 9 0 1-1 1-4a4 4 0 0 1 8-1l4 2-4 1q0 3-1 5 0 5-7 5-8 0-10-8z"/></svg>`,T7=class{root=document.createElement(`div`);shown={};note=0;sizes=5;constructor(e){this.root.id=`hud`,this.root.innerHTML=`
      <div id="crossed"><i></i></div>
      <div id="top"><button class="round" id="halt" aria-label="${G.pause}"><img src="${v7}" alt=""></button><div id="score">0</div>
      <div id="grow"><div id="icons"></div><div id="bar"><i></i></div></div></div>
      <button class="round" id="swap" aria-label="${G.wardrobe}"><img src="${b7}" alt=""></button>
      <div id="spare" role="img"></div>
      <div id="toast" role="status"></div>
      <div id="power" hidden><span></span><b><i></i></b></div>
      <div id="end" hidden><div id="verdict"><h1></h1><small id="how"></small><b id="who"></b><small id="what"></small><p></p><button id="met"><span>${G.newDriver}</span><span></span></button></div><div id="ways">
        <button id="onward"><small>${G.diversion}</small><b></b><svg viewBox="0 0 34 30"><path d="M0 9h17V0l17 15-17 15v-9H0z"/></svg></button>
        <button id="again">${G.again}</button>
        <button class="round" id="replay" aria-label="${G.again}"><img src="${y7}" alt=""></button>
        <button class="round" id="fitting" aria-label="${G.wardrobe}"><img src="${b7}" alt=""></button>
        <button class="round" id="leave" aria-label="${G.home}"><img src="${_7}" alt=""></button></div></div>`,document.body.append(this.root),this.$(`#met`).addEventListener(`click`,e.drivers),this.$(`#halt`).addEventListener(`click`,e.pause),this.$(`#swap`).addEventListener(`click`,e.dress);let t=(e,t)=>this.$(e).addEventListener(`click`,()=>{this.hideEnd(),t()});t(`#onward`,e.onward),t(`#again`,e.again),t(`#replay`,e.again),t(`#leave`,e.home),this.$(`#fitting`).addEventListener(`click`,e.wardrobe)}road(e){this.sizes=e.length,this.shown={},this.$(`#icons`).innerHTML=e.map(([e])=>`<svg viewBox="0 0 40 21" data-v="${e}">${C7[e]}</svg>`).join(``)}$(e){return this.root.querySelector(e)}set(e,t,n){this.shown[e]!==t&&(this.shown[e]=t,n(t))}update(e){this.set(`score`,e.score.toLocaleString(`en-GB`),e=>{this.$(`#score`).textContent=e}),this.set(`crossed`,e.crossed.toFixed(3),e=>{this.$(`#crossed i`).style.transform=`scaleX(${e})`}),this.set(`size`,String(e.size),()=>this.root.querySelectorAll(`#icons svg`).forEach((t,n)=>t.classList.toggle(`beaten`,n<e.size))),this.set(`grow`,((e.size-.5+(e.size<this.sizes?e.progress:.5))/this.sizes).toFixed(3),e=>{this.$(`#bar i`).style.transform=`scaleX(${e})`}),this.set(`spare`,String(e.spare),()=>{let t=this.$(`#spare`);t.innerHTML=w7.repeat(e.spare),t.hidden=!e.spare,t.setAttribute(`aria-label`,`${e.spare} spare`),t.classList.remove(`lost`),t.offsetWidth,t.classList.add(`lost`)}),this.set(`power`,e.power?.label??``,e=>{this.$(`#power`).hidden=!e,this.$(`#power span`).textContent=e}),e.power&&this.set(`left`,e.power.left.toFixed(2),e=>{this.$(`#power b i`).style.transform=`scaleX(${Math.min(1,Number(e))})`})}fresh(e){this.$(`#swap`).classList.toggle(`fresh`,e)}toast(e){let t=this.$(`#toast`);t.textContent=e,t.classList.add(`on`),clearTimeout(this.note),this.note=window.setTimeout(()=>t.classList.remove(`on`),1800)}end({won:e,driver:t,vehicle:n,met:r,score:i,best:a,stopped:o,next:s,issued:c}){this.$(`#end h1`).textContent=e?G.won:G.lost,this.$(`#how`).textContent=e?G.reportedBy:G.runOverBy,this.$(`#who`).textContent=t,this.$(`#what`).textContent=(e?G.formerly:G.driving)[n];let l=i>a,u=(e,t)=>`<span>${e}</span><b>${t.toLocaleString(`en-GB`)}</b>`;this.$(`#end p`).innerHTML=u(l?G.newBest:G.score,i)+(a?u(l?G.previousBest:G.best,a):``)+(e?u(G.smashed,o):``)+c.map(e=>`<em>${G.issued(e)}</em>`).join(``),this.$(`#met`).hidden=r===null,this.$(`#met span + span`).textContent=`${r}/${_0}`,this.$(`#end`).className=e?`won`:`lost`,document.body.classList.add(`ended`),this.$(`#onward`).hidden=this.$(`#replay`).hidden=!s,this.$(`#again`).hidden=!!s,this.$(`#onward b`).textContent=s,this.$(`#end`).hidden=!1}hideEnd(){this.$(`#end`).hidden=!0,document.body.classList.remove(`ended`)}get gap(){return{top:this.$(`#verdict`).getBoundingClientRect().bottom,bottom:this.$(`#ways`).getBoundingClientRect().top}}},E7=class{save;root=document.createElement(`div`);constructor(e){this.save=e,this.root.id=`drivers`,this.root.hidden=!0,this.root.setAttribute(`role`,`dialog`),this.root.setAttribute(`aria-label`,G.driversMet),document.body.append(this.root),this.root.addEventListener(`click`,e=>{e.target.closest(`.round`)&&(this.root.hidden=!0)})}hide(){this.root.hidden=!0}show(){let e=[...this.save.drivers].reverse(),t=_0-e.length;this.root.innerHTML=`<div><header>${G.driversMet}<button class="round" aria-label="${G.close}"><img src="${g7}" alt=""></button></header>
      <section><b>${e.length}/${_0}</b><span>${G.stillOut(t)}</span><i><u style="width:${e.length/_0*100}%"></u></i></section>
      <ol>${e.map(e=>`<li><span>${e.name}</span>${(e=>`<svg viewBox="0 0 40 21" role="img" aria-label="${G.vehicles[e]}">${C7[e]}</svg>`)(e.vehicle)}</li>`).join(``)}${`<li class="not">${G.notMet}</li>`.repeat(t)}</ol></div>
      <footer><div>${G.meetAll(_0)}<b>?</b></div></footer>`,this.root.hidden=!1,this.root.scrollTop=0}},e9=`/apps/ducks-crossing/assets/road-arrow-left-DIpHH-0p.svg`,t9=`/apps/ducks-crossing/assets/road-arrow-right-DXFlgNwt.svg`,n9=class{root=document.createElement(`div`);constructor(e){this.root.id=`howto`,this.root.hidden=!0,this.root.setAttribute(`role`,`dialog`),this.root.setAttribute(`aria-label`,G.howTo),this.root.innerHTML=`<header><span>${G.howTo}<small>${G.walksItself}</small></span><button>${G.understood}</button></header>
      <b data-at="bread">${G.breadDoes}</b><b data-at="slow">${G.slowDoes}</b><img data-at="left" src="${e9}" alt=""><img data-at="right" src="${t9}" alt="">
      <b data-at="stand">${G.standInFront}</b><b data-at="big">${G.tooBig}</b>
      <b data-at="swipeLeft">${G.swipeLeft}</b><b data-at="swipeRight">${G.swipeRight}</b><b data-at="word">${G.whenFull}</b>`,document.body.append(this.root),this.root.querySelector(`button`).addEventListener(`click`,()=>{this.hide(),e()})}get isOpen(){return!this.root.hidden}show(){this.root.hidden=!1}hide(){this.root.hidden=!0}place(e){let t=(e,t,n)=>{let r=this.root.querySelector(`[data-at="${e}"]`),i=r.offsetWidth/2;r.style.left=`${Math.max(12+i,Math.min(innerWidth-12-i,t))}px`,r.style.top=`${n}px`};t(`bread`,e.bread.x,e.bread.y),t(`slow`,e.slow.x,e.slow.y),t(`stand`,e.stand.x,e.stand.y),t(`big`,e.big.x,e.big.y);let n=Math.min(126,innerWidth*.32),r=Math.min(e.duck.y,e.word.top-36);t(`left`,e.duck.x-n,r-66),t(`right`,e.duck.x+n,r-66),t(`swipeLeft`,e.duck.x-n,r+2),t(`swipeRight`,e.duck.x+n,r+2),t(`word`,e.word.x,Math.min(e.word.y,innerHeight-40))}},r9=2.8,i9=2,a9=2.4,o9=class{learnt;keep;warned=null;praised=-1/0;constructor(e,t){this.learnt=e,this.keep=t}stopped(e){this.learnt.stop||(this.learnt.stop=!0,this.praised=e.clock,this.keep())}now(e){let{learnt:t}=this;if(e.over||!e.plan.tutorial)return null;if(this.warned){let n=e.vehicles.find(e=>e.id===this.warned.id);(!n||n.d<-1)&&(!t.dodge&&n&&n.lane!==e.lane&&e.hits===this.warned.hits&&(t.dodge=!0,this.keep()),this.warned=null)}let n=t=>e.vehicles.find(n=>!n.done&&n.lane===t&&n.d>0&&n.d<r9*e.speed&&xv[n.type].size>e.strength),r=!t.dodge&&n(e.lane);if(r){this.warned={id:r.id,hits:e.hits};let t=[1,-1].filter(t=>Math.abs(e.lane+t)<=1&&!n(e.lane+t));return{say:G.lessons.dodge,way:t[0]??0}}return e.clock-this.praised<a9?{say:G.lessons.again,way:0}:!t.stop&&e.clock>i9?{say:G.lessons.stay,way:0}:null}},s9=class{root=document.createElement(`div`);shown=``;constructor(){this.root.id=`lesson`,this.root.setAttribute(`role`,`status`),this.root.innerHTML=`<b></b><img alt="">`,document.body.append(this.root)}show(e,t={x:0,y:0}){let n=this.root.firstElementChild,r=this.root.lastElementChild,i=e?`${e.say}${e.way}`:``;i!==this.shown&&(this.shown=i,this.root.classList.toggle(`on`,!!e),e&&(n.textContent=e.say,r.hidden=!e.way,e.way&&(r.src=e.way<0?e9:t9))),e?.way&&(r.style.left=`${t.x+e.way*Math.min(110,innerWidth*.28)}px`,r.style.top=`${t.y-70}px`)}},c9=`/apps/ducks-crossing/assets/sign-go-hkHOuY3_.svg`,l9=`/apps/ducks-crossing/assets/sign-stop-DeHLC5Ck.svg`,u9=class{root=document.createElement(`div`);constructor(e){this.root.id=`paused`,this.root.hidden=!0,this.root.setAttribute(`role`,`dialog`),this.root.setAttribute(`aria-label`,G.paused),this.root.innerHTML=`<img src="${l9}" alt="${G.paused}"><button data-act="go" aria-label="${G.carryOn}"><img src="${c9}" alt=""></button>
      <button data-act="again">${G.startAgain}</button><button data-act="settings">${G.settings}</button><button data-act="leave">${G.leave}</button>`,document.body.append(this.root),this.root.addEventListener(`click`,t=>{let n=t.target.closest(`[data-act]`)?.dataset.act;n&&e[n]()})}get isOpen(){return!this.root.hidden}show(e){this.root.hidden=!e,e&&this.root.querySelector(`[data-act="go"]`).focus({preventScroll:!0})}},d9=[[`sound`,`/apps/ducks-crossing/assets/button-sound-CkrXgG9W.svg`,`/apps/ducks-crossing/assets/button-sound-off-C7s_VwfM.svg`],[`vibration`,`/apps/ducks-crossing/assets/button-vibration-BABdtTm9.svg`,`/apps/ducks-crossing/assets/button-vibration-off-B7lYGd3-.svg`],[`zoom`,`/apps/ducks-crossing/assets/button-camera-DcAsjmKd.svg`,`/apps/ducks-crossing/assets/button-camera-off-BErzz4eC.svg`]],f9=class{save;root=document.createElement(`div`);sure=null;doubt=0;onRoad=!1;constructor(e,t){this.save=e,this.root.id=`settings`,this.root.hidden=!0,this.root.setAttribute(`role`,`dialog`),this.root.setAttribute(`aria-label`,G.settings),document.body.append(this.root),this.root.addEventListener(`click`,e=>{let n=e.target.closest(`button`),r=n?.dataset.act;if(!n||!r)return;let{settings:i}=this.save;r===`close`?(this.hide(),t.closed()):r===`how`?t.howTo():r===`drivers`?t.drivers():(r===`clear`||r===`forget`?this.sure===r?(this.sure=null,r===`clear`?t.clearBest():t.forget()):(this.sure=r,clearTimeout(this.doubt),this.doubt=window.setTimeout(()=>{this.sure=null,this.draw()},4e3)):(c5.includes(r)?i.traffic=r:i[r]=!i[r],t.changed()),this.draw(),this.root.querySelector(`[data-act="${r}"]`)?.focus({preventScroll:!0}))})}get isOpen(){return!this.root.hidden}hide(){this.root.hidden=!0,this.sure=null,clearTimeout(this.doubt)}show(e){this.onRoad=e,this.sure=null,this.draw(),this.root.hidden=!1,this.root.scrollTop=0}draw(){let{settings:e,drivers:t,best:n}=this.save,{sure:r}=this,i=d9.filter(([e])=>e!==`vibration`||`vibrate`in navigator);this.root.innerHTML=`<div><header>${G.settings}<button class="round" data-act="close" aria-label="${G.close}"><img src="${g7}" alt=""></button></header>
      ${i.map(([t,n,r])=>`<button class="switch" data-act="${t}" role="switch" aria-checked="${e[t]}"><img src="${e[t]?n:r}" alt=""><span>${G.switches[t]}</span><b>${e[t]?G.on:G.off}</b></button>`).join(``)}
      <section><h2>${G.difficulty}${this.onRoad?`<small>${G.fromNextRoad}</small>`:``}</h2><p>${c5.map(t=>`<button data-act="${t}" aria-pressed="${t===e.traffic}">${G.hard[t]}<small>${G.traffic[t]}</small></button>`).join(``)}</p><div>${G.means[e.traffic]}, ${G.spareDucks(l5[e.traffic].spare)}</div></section>
      <p><button data-act="how">${G.howTo}</button><button data-act="clear" class="${r===`clear`?`sure`:``}" ${Object.keys(n).length?``:`disabled`}>${r===`clear`?G.sureClear:G.clearBest}</button></p>
      <button class="switch" data-act="drivers"><span>${G.driversMet}</span><b>${t.length}/${_0}</b></button>
      <button data-act="forget" class="${r===`forget`?`sure`:``}">${r===`forget`?G.sureForget:G.forget}</button></div>`}},p9=`ducks.tuning.3`,m9=[`ducks.tuning.smash`,`ducks.tuning.2`],h9=[{key:`speed`,label:`Overall speed`,min:.4,max:2.5,step:.05,show:e=>`${e.toFixed(2)}x`},{key:`beatSpacing`,label:`Beat spacing`,min:.1,max:.5,step:.01,show:e=>`${e.toFixed(2)}s`},{key:`pause`,label:`Pause length`,min:0,max:1,step:.01,show:e=>`${e.toFixed(2)}s`},{key:`pushIn`,label:`Push-in`,min:0,max:.3,step:.01,show:e=>`${Math.round(e*100)}%`},{key:`gap`,label:`Traffic gap`,min:1.2,max:5,step:.05,show:e=>`${e.toFixed(2)}s`}],g9=e=>e===`gap`?K.traffic.gap:K.smash[e],_9=(e,t)=>{e===`gap`?K.traffic.gap=t:K.smash[e]=t},v9=()=>Object.fromEntries(h9.map(e=>[e.key,g9(e.key)])),y9=v9();function b9(){try{localStorage.setItem(p9,JSON.stringify(v9()))}catch{}}function x9(e){let t=document.createElement(`div`);t.id=`panel`,t.innerHTML=`
    <div id="panel-body" hidden>
      ${h9.map(e=>`<label><span>${e.label}</span><input type="range" data-key="${e.key}" min="${e.min}" max="${e.max}" step="${e.step}"><output></output></label>`).join(``)}
      <div class="row" data-group="version"><span>Version</span><button data-v="both">Both</button><button data-v="A">First</button><button data-v="B">Second</button><button data-v="C">Third (bus)</button></div>
      <div class="row" data-group="only"><span>Traffic</span><button data-v="">Mixed</button>${bv.map((e,t)=>`<button data-v="${e}">${[`Car`,`Pizza`,`4x4`,`Van`,`Bus`,`Lorry`,`Police`,`Ambulance`,`Fire`][t]}</button>`).join(``)}</div>
      <div class="row" data-group="size"><span>Duck size</span>${[1,2,3,4,5].map(e=>`<button data-v="${e}">${e}</button>`).join(``)}</div>
      <div class="row" id="panel-street"><span>Street</span><button data-v="cleaner A">Cleaner 1</button><button data-v="cleaner B">Cleaner 2</button><button data-v="postie A">Postie 1</button><button data-v="postie B">Postie 2</button><button data-v="builders A">Builders 1</button><button data-v="builders B">Builders 2</button><button data-v="queue A">Bus queue 1</button><button data-v="queue B">Bus queue 2</button><button data-v="passer A">Shopping</button><button data-v="passer B">Passer-by</button></div>
      <div class="row"><button id="panel-replay">Restart</button><button id="panel-beginner">As a beginner</button><button id="panel-swarm">Fill swarm</button><button id="panel-finish">End of road</button><button id="panel-roads">Open roads</button><button id="panel-costumes">Earn everything</button><button id="panel-drivers">Meet drivers</button><button id="panel-forget">Start again</button><button id="panel-push">Push on/off</button><button id="panel-reset">Reset</button><button id="panel-copy">Copy</button></div>
      <textarea id="panel-text" readonly hidden rows="2"></textarea>
    </div>
    <button id="panel-toggle" aria-expanded="false">Test</button>`,document.body.append(t);let n=e=>t.querySelector(e),r=()=>{for(let e of h9){let t=n(`input[data-key="${e.key}"]`);t.value=String(g9(e.key)),t.nextElementSibling.value=e.show(g9(e.key))}};r(),n(`#panel-toggle`).onclick=()=>{let e=n(`#panel-body`);e.hidden=!e.hidden,n(`#panel-toggle`).setAttribute(`aria-expanded`,String(!e.hidden))},t.addEventListener(`input`,e=>{let t=e.target.dataset.key;t&&(_9(t,Number(e.target.value)),r(),b9())});let i=(e,t,r)=>{let i=n(`[data-group="${e}"]`),a=e=>i.querySelectorAll(`button`).forEach(t=>t.setAttribute(`aria-pressed`,String(t.dataset.v===e)));a(t),i.addEventListener(`click`,e=>{let t=e.target.dataset.v;t!==void 0&&(a(t),r(t))})};i(`version`,`both`,t=>e.version(t)),i(`only`,``,t=>{e.only(t||null),e.replay()}),i(`size`,`1`,t=>e.size(Number(t))),n(`#panel-replay`).onclick=e.replay,n(`#panel-swarm`).onclick=e.fillSwarm,n(`#panel-roads`).onclick=e.openRoads,n(`#panel-costumes`).onclick=e.costumes,n(`#panel-street`).onclick=t=>{let n=t.target.dataset.v?.split(` `);n&&e.street(n[0],n[1])},n(`#panel-drivers`).onclick=e.drivers,n(`#panel-beginner`).onclick=e.beginner,n(`#panel-forget`).onclick=()=>{let t=n(`#panel-forget`);t.dataset.sure?e.forget():(t.dataset.sure=`1`,t.textContent=`Forget everything?`,setTimeout(()=>{delete t.dataset.sure,t.textContent=`Start again`},3e3))},n(`#panel-finish`).onclick=e.finish;let a=K.smash.pushIn||y9.pushIn;n(`#panel-push`).onclick=()=>{K.smash.pushIn>0?(a=K.smash.pushIn,K.smash.pushIn=0):K.smash.pushIn=a,r(),b9()},n(`#panel-reset`).onclick=()=>{for(let e of h9)_9(e.key,y9[e.key]);r(),b9()},n(`#panel-copy`).onclick=async()=>{let e=h9.map(e=>`${e.label}: ${e.show(g9(e.key))}`).join(`, `),t=n(`#panel-text`);t.value=e,t.hidden=!1,t.focus(),t.select(),await navigator.clipboard?.writeText(e).catch(()=>{})}}var S9=`/apps/ducks-crossing/assets/button-controls-C9uhV_FZ.svg`,C9=`/apps/ducks-crossing/assets/button-settings-DvcfbMaZ.svg`,w9=`/apps/ducks-crossing/assets/logo-sign-DEBK2pwX.svg`,T9=(e,t,n,r=``)=>`<g stroke="#1d1f20" stroke-width="1"><path fill="${n}" d="M19 8l6 2-6 2z"/><path fill="${e}" d="M1 14q6 3 10 0V9h7v6q0 8-8 8T1 14z"/><circle fill="${t}" cx="15" cy="8" r="5.300"/></g>${r}<circle cx="16.500" cy="7.300" r="1"/>`,E9={romanHelmet:`<path d="M5 13q0-8 8-8t8 8v1H11v7H7zM4 7q3-6 11-5 7 1 8 9-3-7-10-7-5 0-9 3z"/>`,romanArmour:`<path d="M5 4h4q4 3 8 0h4l2 5H3zM4 10h18v4H4zM4 15h18v4H4zM5 20h16v3H5z"/>`,romanShield:`<path d="M6 2h14v21H6zM8 4v7h4V4zM14 4v7h4V4zM8 14v7h4v-7zM14 14v7h4v-7z" fill-rule="evenodd"/>`,fireHelmet:`<path d="M5 15Q5 5 13 5t8 10zM3 16h20v3H3zM11.500 2h3v4h-3zM5 20h4v3H5z"/>`,fireJacket:`<path d="M8 3h10l5 4-2 5-2-1v2H7v-2l-2 1-2-5zM7 15h12v2H7zM7 19h12v4H7z"/>`,fireHose:`<path d="M11 3a9.500 9.500 0 1 0 9 12h4v-4h-4a9.500 9.500 0 0 0-9-8zm0 4a5.500 5.500 0 1 1 0 11 5.500 5.500 0 0 1 0-11zm0 3a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5z" fill-rule="evenodd"/>`,santaHat:`<path d="M5 16q1-13 11-12 6 1 6 9-3-4-5-4 3 3 3 7zM3 17.500h19V22H3z"/><circle cx="22" cy="14.500" r="2.500"/>`,santaCoat:`<path d="M8 3h10l5 4-2 5-2-1v3H7v-3l-2 1-2-5zM7 18h12v5H7zM7 15h4.500v2H7zM14.500 15H19v2h-4.500z"/>`,santaSack:`<path d="M9 2h8l-2 5h-4zM10 8h6q7 5 7 11 0 4-5 4H8q-5 0-5-4 0-6 7-11z"/>`,vikingHelmet:`<path d="M6 16q0-9 7-9t7 9zM5 17h16v3H5zM6 11Q0 10 1 2q2 5 7 6zM20 11q6-1 5-9-2 5-7 6z"/>`,vikingCloak:`<path d="M7 3q6 4 12 0l5 18-3-1-2 3-3-2-3 2-3-2-3 2-2-3-3 1zM12 8v8h2V8z" fill-rule="evenodd"/>`,vikingBoat:`<path d="M2 5q4 0 4 7h14q0-7 4-7-1 2-1 5 0 9-6 9H9q-6 0-6-9 0-3-1-5zM12 1h2v10h-2zM14.500 2h6l-2 3 2 3h-6z"/>`,victorianHat:`<path d="M7 3h12l-1 11H8zM7.800 15h10.400v3H7.800zM2 19h22v3H2z"/>`,victorianWaistcoat:`<path d="M6 3l7 9 7-9 2 3-1 15-6 2-2-4-2 4-6-2L4 6zM12 14h2v2h-2z" fill-rule="evenodd"/>`,victorianMonocle:`<path d="M10 2a8 8 0 1 0 .1 0zm0 3a5 5 0 1 1-.1 0zM17 13q5 4 1 10l-2-1q3-5-1-7z" fill-rule="evenodd"/>`,lollipopCap:`<path d="M4 11q0-6 9-6t9 6l-2 4H6zM6 16h14l4 4q-11-4-22 0z"/>`,lollipopCoat:`<path d="M8 2h10l5 4-2 6-2-1v3H7v-3l-2 1-2-6zM7 15.500h12v2H7zM7 19h12v5H7z"/>`,lollipop:`<path d="M13 1a7.500 7.500 0 1 0 .1 0zM8 7h10v3H8zM12 17h2v8h-2z" fill-rule="evenodd"/>`,wardenCap:`<path d="M3 9q1-5 10-5t10 5l-3 4H6zM6 14h3v3H6zM11.500 14h3v3h-3zM17 14h3v3h-3zM5 18h16l2 3H3z"/>`,wardenTabard:`<path d="M7 3h3l3 4 3-4h3v9H7zM7 13.500h12v3H7zM7 18h12v5H7z"/>`,wardenBook:`<path d="M5 2h16v21H5zM8 5v3h10V5zM8 10v2h10v-2zM8 14v2h7v-2z" fill-rule="evenodd"/>`,witchHat:`<path d="M8 17Q10 6 19 2l-2 5 2 10zM1 21q12-5 24 0-12 4-24 0z"/>`,witchCape:`<path d="M8 2l5 3 5-3 1 3 5 17-4-2-3 3-4-3-4 3-3-3-4 2L7 5z"/>`,witchBroom:`<path d="M22 1l2 2L13 14l-2-2zM10 12l4 4-2 7-3-2-1 3-3-3-3 1 1-3-2-3z"/>`,sunHat:`<path d="M7 14q0-9 6-9t6 9zM1 18q3-3 12-3t12 3-12 4-12-4z"/>`,rubberRing:`<path d="M13 2a11 11 0 1 0 .1 0zm0 6.500a4.500 4.500 0 1 1-.1 0z" fill-rule="evenodd"/>`,sunglasses:`<path d="M2 8h9l1 1h2l1-1h9v4q-1 6-5 6-4 0-5-6h-2q-1 6-5 6-4 0-5-6z"/>`,mallard:T9(`#8a6544`,`#97714d`,`#d8932f`),tufted:T9(`#e9e8e0`,`#2f2b3c`,`#8fa3b3`,`<path d="M11 4q-5 1-5 6 3-3 6-3z" fill="#2f2b3c"/><circle cx="16.500" cy="7.300" r="1.800" fill="#e9b93a"/>`),runner:`<g stroke="#1d1f20" stroke-width="1"><path fill="#c9a23a" d="M17 4l6 1.500-6 2z"/><path fill="#d9c7a2" d="M12 5h4v7q3 11-4 11-7-1-7-5 5 0 7-8z"/><circle fill="#e2d2ae" cx="14" cy="5" r="4"/></g><circle cx="15" cy="4.500" r="1"/>`,eider:T9(`#f0eee6`,`#f0eee6`,`#9aa886`,`<path d="M10 7q1-5 5-5t5 5z" fill="#2b2d31"/>`),mandarin:T9(`#dd8a35`,`#f0e8d6`,`#d9704a`,`<path d="M8 9q-1-7 8-6.500-5 1-5 5z" fill="#2f6d58"/>`)},eS=e=>`<svg class="piece" viewBox="0 0 26 25" role="img" aria-label="${G.items[e]}">${E9[e]}</svg>`,tS=e=>e.toLocaleString(`en-GB`),nS={ducks:`mallard`,roman:`romanHelmet`,viking:`vikingHelmet`,victorian:`victorianHat`,fire:`fireHelmet`,lollipop:`lollipopCap`,warden:`wardenCap`,christmas:`santaHat`,halloween:`witchHat`,summer:`sunHat`},rS=class{save;changed;root=document.createElement(`div`);tab=`ducks`;looking;constructor(e,t){this.save=e,this.changed=t,this.looking=e.duck,this.root.id=`wardrobe`,this.root.innerHTML=`
      <button class="round" id="dress" aria-label="${G.wardrobe}"><img src="${b7}" alt=""></button><p id="effects"></p>
      <div id="rail" role="dialog" aria-label="${G.wardrobe}" hidden><div class="plate"><div id="tabs"></div><button class="round" aria-label="${G.close}"><img src="${g7}" alt=""></button><div id="pieces"></div><p></p></div></div>`,document.body.append(this.root),this.$(`#dress`).addEventListener(`click`,()=>this.show(!0)),this.$(`.plate .round`).addEventListener(`click`,()=>this.show(!1)),this.$(`#rail`).addEventListener(`click`,e=>{e.target===this.$(`#rail`)&&this.show(!1)}),this.$(`.plate`).addEventListener(`click`,t=>{let n=t.target.closest(`button[data-pick]`),r=n?.dataset.pick;n&&r&&(n.dataset.tab?this.tab=r:r in E0?(this.looking=r,e.ducks.includes(this.looking)&&(e.duck=this.looking)):E5(e,r,!e.wearing.includes(r)),this.draw(),this.changed(),this.$(`[data-pick="${r}"]`).focus({preventScroll:!0}))}),this.draw()}$(e){return this.root.querySelector(e)}get isOpen(){return!this.$(`#rail`).hidden}get top(){return this.$(`.plate`).getBoundingClientRect().top}show(e){this.looking=this.save.duck,this.$(`#rail`).hidden=!e,this.$(`#dress`).hidden=this.$(`#effects`).hidden=e,this.draw(),this.changed()}openAt(e){e&&(this.tab=e in E0?`ducks`:C0[e].costume),this.show(!0),e&&e in E0&&(this.looking=e,this.draw())}draw(){let{save:e,tab:t}=this,n=new Date;this.$(`#effects`).textContent=G.perks(rv(e.wearing,e.duck));let r=[`ducks`,...S0.filter(t=>tv(t,n)||T0(t).some(t=>e.pieces.includes(t)))];this.$(`#tabs`).innerHTML=r.map(e=>`<button data-tab="1" data-pick="${e}" aria-pressed="${e===t}" aria-label="${e===`ducks`?G.ducksTab:G.costumes[e]}">${eS(nS[e])}</button>`).join(``),t===`ducks`?this.drawDucks():this.drawCostume(t)}drawDucks(){let{save:e,looking:t}=this,n=E0[t],r=e.ducks.includes(t),i=n?G.perks({...v0,[n.effect]:n.amount}):G.noEffect;this.$(`#pieces`).innerHTML=`<div id="flock">${ev.map(n=>`<button data-pick="${n}" aria-pressed="${n===t}" class="${e.ducks.includes(n)?``:`locked`}">${eS(n)}</button>`).join(``)}</div>
      <div id="about"><span>${G.items[t]}<small>${i}</small>${r?``:`<small>${G.toEarn(n.needs)}</small>`}</span>${r?``:`<b>${tS(w5(e,n.needs))}/${tS(n.needs.count)}</b>`}</div>`,this.$(`.plate p`).textContent=``}drawCostume(e){let{pieces:t,wearing:n}=this.save,r=nv(n)&&C0[n[0]].costume===e;this.$(`.plate p`).textContent=`${G.costumes[e]}: ${r?G.allDoubled:G.oneOfEach}`,this.$(`#pieces`).innerHTML=T0(e).map(e=>{let{needs:i,effect:a,amount:o}=C0[e],s=t.includes(e),c=G.perks({...v0,[a]:o*(r?2:1)});return`<button ${s?`data-pick="${e}" aria-pressed="${n.includes(e)}"`:`disabled`}>${eS(e)}<span>${G.items[e]}<small>${s?c:G.toEarn(i)}</small></span>${s?`<i></i>`:`<b>${tS(w5(this.save,i))}/${tS(i.count)}</b>`}</button>`}).join(``)}},iS=class{save;start;root=document.createElement(`div`);hiding=0;constructor(e,t,n){this.save=e,this.start=t,this.root.id=`screens`,this.root.innerHTML=`
      <div id="title"><img id="logo" src="${w9}" alt="${G.name}">
      <button id="here"><span></span><b></b></button>
      <button class="round" id="controls" aria-label="${G.howTo}"><img src="${S9}" alt=""></button><button class="round" id="adjust" aria-label="${G.settings}"><img src="${C9}" alt=""></button></div>
      <div id="choose" role="dialog" aria-label="${G.choose}" hidden><div class="plate"><h1>${G.choose}</h1><button class="round" aria-label="${G.close}"><img src="${g7}" alt=""></button><div id="roads"></div></div></div>
      <div id="arrive" role="status"><b></b><span></span></div>`,document.body.append(this.root),this.$(`#here`).addEventListener(`click`,()=>this.open()),this.$(`#controls`).addEventListener(`click`,n.howTo),this.$(`#adjust`).addEventListener(`click`,n.settings),this.$(`#choose .round`).addEventListener(`click`,()=>this.close()),this.$(`#roads`).addEventListener(`click`,e=>{let t=e.target.closest(`button[data-road]`)?.dataset.road;t&&(this.close(),this.start(t))})}$(e){return this.root.querySelector(e)}best(e){let t=this.save.best[S5(e,this.save.settings.traffic)];return t?t.score.toLocaleString(`en-GB`):``}worn(e){let t=this.save.best[S5(e,this.save.settings.traffic)]?.worn??[];return[...ev,...w0].filter(e=>t.includes(e)).map(eS).join(``)}get choosing(){return!this.$(`#choose`).hidden}home(e){this.$(`#title`).hidden=!e;let{traffic:t}=this.save.settings;this.$(`#here span`).innerHTML=`${G.roads[this.save.road].name}${t===`weekday`?``:`<small>${G.hard[t]}</small>`}`,this.$(`#here b`).textContent=this.best(this.save.road),e&&this.$(`#arrive`).classList.remove(`on`)}open(){let e=(e,t,n,r)=>`<button ${r?`data-road="${r}"`:`disabled`} ${r===this.save.road?`aria-current="true"`:``}><span>${e}<small>${t}</small></span>${n}</button>`,t=`<i class="shut" role="img" aria-label="${G.shut}"></i>`;this.$(`#roads`).innerHTML=av.map(n=>this.save.open.includes(n)?e(G.roads[n].name,G.roads[n].traffic,`<b>${this.best(n)}<i>${this.worn(n)}</i></b>`,n):e(G.roads[n].name,G.roads[n].traffic,t)).join(``)+G.planned.map(n=>e(n.name,n.traffic,t)).join(``),this.$(`#choose`).hidden=!1}sign(e){let t=this.$(`#logo`),n=Math.max(0,Math.min(innerHeight*.3,270,e-30));t.style.height=`${n}px`,t.style.top=`${Math.max(12,e/2-n/2)}px`}close(){this.$(`#choose`).hidden=!0}arrive(e,t=G.fresh(G.roads[e].fresh)){let n=this.$(`#arrive`);this.$(`#arrive b`).textContent=G.roads[e].name,this.$(`#arrive span`).textContent=t,n.classList.add(`on`),clearTimeout(this.hiding),this.hiding=window.setTimeout(()=>n.classList.remove(`on`),2e3)}onward(e){let t=ov(e);return t&&this.save.open.includes(t)?t:null}},aS={hatchback:1.7,rider:1.7,fourByFour:2.5,van:2.5,bus:3.6,lorry:2.9,policeCar:2.2,ambulance:2.7,fireEngine:3.1};(async function(){(function(){try{for(let e of m9)localStorage.removeItem(e);let e=JSON.parse(localStorage.getItem(p9)??`{}`);for(let t of h9){let n=e[t.key];typeof n==`number`&&n>=t.min&&n<=t.max&&_9(t.key,n)}}catch{}})(),await document.fonts.load(`700 80px Overpass`);let e=document.querySelector(`#game`),t=new l0({canvas:e,antialias:!0}),n=new Si;n.background=new yi(W.sky),n.fog=new xi(W.sky,22,85),n.add(new lf(0xe9f1f4,9411200,1.5));let r=new wf(0xfff6e6,2.3);r.position.set(-5,9,6),n.add(r);let i=new xf(56,1,.1,200),a=new URLSearchParams(location.search),o=a.get(`view`),s=a.get(`wear`)?.split(`,`),c=w0.filter(e=>s?.includes(`all`)&&C0[e].costume===`roman`||s?.includes(C0[e].costume)||s?.includes(e)),l=ev.find(e=>e===a.get(`duck`)),u=1,d=()=>{u=innerWidth/innerHeight,t.setPixelRatio(Math.min(devicePixelRatio,2)),t.setSize(innerWidth,innerHeight,!1)},f=new dy,p=function(e){let{width:t,lift:n}=T3,r=new V,i=function(){let e=document.createElement(`canvas`);e.width=768,e.height=904;let t=e.getContext(`2d`),n=(e,n)=>{let r=22+e*2,i=680-e,a=366-e*1.74;t.beginPath(),t.moveTo(384,i),t.arcTo(384+a,i,384,r,n),t.arcTo(384,r,384-a,i,n),t.arcTo(384-a,i,384,i,n),t.closePath()};t.fillStyle=W.signWhite,n(0,58),t.fill(),t.fillStyle=W.signRed,n(9,50),t.fill(),t.fillStyle=W.signWhite,n(66,18),t.fill(),t.fillStyle=W.signBlack;let r=(e,n,r,i)=>{t.save(),t.translate(n,r),t.scale(i,i);for(let n of e)t.fill(new Path2D(n));t.restore()};return r([`M1 24C5 20 9 19 13 18C14 11 19 7 25 8C32 9 35 15 34 22C33 28 35 32 41 32C54 30 67 33 79 29C86 27 92 23 98 20C98 29 93 38 85 43C76 52 62 56 49 55C35 55 25 48 23 39C22 34 22 31 20 28C14 29 6 28 1 26Z`,`M46 53L44 62L35 64L36 66L48 66L51 54ZM60 53L63 60L57 65L59 67L69 63L66 52Z`],290,425,2.5),t.save(),t.translate(290,425),t.scale(2.5,2.5),t.strokeStyle=W.signWhite,t.lineWidth=1.5,t.lineCap=`round`,t.stroke(new Path2D(`M42 38C52 35 64 38 78 35C72 44 58 48 46 45`)),t.restore(),r([r3],176,537.56,1.38),r([r3],236,537.56,1.38),r([r3],528,537.56,1.38),t.fillStyle=W.signBlack,t.beginPath(),t.roundRect(40,716,688,172,26),t.fill(),t.fillStyle=W.signWhite,t.beginPath(),t.roundRect(54,730,660,144,16),t.fill(),t.fillStyle=W.signBlack,t.textAlign=`center`,t.textBaseline=`alphabetic`,t.font=`700 90px Overpass`,t.fillText(G.sign,384,833,620),e}(),a=t*i.height/i.width,o=new hc(i);o.colorSpace=pt,o.anisotropy=16;let s=new sc(new Tu(t,a).translate(0,n+a/2,.08),new as({map:o,transparent:!0,fog:!1}),e),c=X(new H(.06,.06,1+n+a*.8,20).translate(0,(n+a*.8-1)/2,0),W.signPole),l=new sc(c.geometry,c.material,e);s.renderOrder=2,s.frustumCulled=l.frustumCulled=!1;let u=Array.from({length:e},()=>{let e=new fi,t=uy(.8,.8);return t.position.y=.1,e.add(t)});r.add(s,l,...u);let d=e=>{let{x:t,y:n,scale:r}=e===`lane`?T3.lane:T3.town;for(let e of u)e.position.set(t,n,e.position.z),e.scale.setScalar(r),e.rotation.y=T3.turn,e.children[0].position.y=(.1-n)/r};return d(`lane`),{root:r,posts:u,stand:d,place:()=>{let e=u.filter(e=>e.visible).sort((e,t)=>e.position.z-t.position.z);e.forEach((e,t)=>{e.updateMatrix(),s.setMatrixAt(t,e.matrix),l.setMatrixAt(t,e.matrix)}),s.count=l.count=e.length,s.visible=l.visible=e.length>0,s.instanceMatrix.needsUpdate=l.instanceMatrix.needsUpdate=!0}}}(4),m=p.posts;n.add(f.mesh);let h=()=>{p.place(),f.gather(n),t.render(n,i),document.body.dataset.ready=`true`},g=e=>{let t=()=>{d(),e(),h()};addEventListener(`resize`,t),t()},_=bv.find(e=>e===a.get(`vehicle`))??`hatchback`,v=()=>{let e=Ey(l);return xy(e,c),e.root};if(o===`duck`||o===`car`){let e=o===`car`?xv[_].length+.6:1.6,t=a.get(`turn`);(t===null?[.5,1.6,2.7,0]:[pn.degToRad(Number(t))]).forEach((t,r,i)=>{let a=o===`car`?s4(s5[_]()):v();i.length>1&&a.position.set((r%2?.5:-.5)*e,r<2?e*.65:-e*.65,0),a.rotation.set(i.length>1?.25:.1,t,0),n.add(a)}),g(()=>{i.aspect=u,i.position.set(0,.6,(o===`car`?5+xv[_].length*3:7)*(a.has(`turn`)?.55:1)),i.lookAt(0,.6,0),i.updateProjectionMatrix()});return}let y=function(){try{return x5(localStorage.getItem(v5))}catch{return b5()}}(),b=c.length?c:o?[]:y.wearing,x={},S=l??(o?`mallard`:y.duck),C=x[S]=Ey(S),w=e=>{C.root.removeFromParent(),C=x[e]??=Ey(e),n.add(C.root)};w(S);let T=w3(),E=K.lane.width,D={...T,dress:e=>{T.dress(e),p.stand(e)}};n.add(D.root);let O={},k={};for(let e of bv){for(k[e]=[s5[e]()],O[e]=[s4(k[e][0])];O[e].length<4;)O[e].push(O[e][0].clone());for(;k[e].length<2;)k[e].push(r4(k[e][0]))}let A=new Map,ee=e=>{let t=new V().add(e.root);return A.set(e,t),n.add(t),t};for(let e of bv){for(let t of k[e])ee(t);n.add(...O[e])}n.add(p.root);let te=(e,t,n=[])=>{let r=K.signs*m.length;m.forEach((i,a)=>{let o=((12-t+a*K.signs-e)%r+r)%r-12,s=n.find(t=>t.side<0&&t.at-e>o&&t.at-e<o+K.street.hides);i.position.z=-(s?s.at-e+K.street.past:o)})},j=new p2(J(.09,.07,.13,12),ry(0xd9a441),90),M=new p2(J(.05,.012,.15,10),ry(0xc9a77c),40),ne=new p2(function(){let e=new V;e.add(X(J(.23,.2,.3,20).translate(0,.32,0),0xe9c04f),X(J(.15,.15,.15,20).translate(0,.6,-.2),0xe9c04f)),e.add(X(J(.1,.07,.12,14).translate(0,.7,-.17),0xb98a35),X(J(.055,.025,.09,12).translate(0,.57,-.36),Sy.bill));for(let t of[-1,1])e.add(X(J(.02,.026,.02,10).translate(t*.12,.63,-.28),Sy.eye),X(J(.05,.1,.17,12).translate(t*.21,.34,.03),0xb98a35)),e.add(X(J(.06,.025,.09,10).translate(t*.1,.03,-.04),Sy.leg),X(Y(wy(t*.1,.03,0),wy(t*.1,.2,0),.02),Sy.leg));return oy(e).children[0].geometry}(),ay(),K.power.swarm.ducklings+3);ne.mesh.name=`duckling`;let re=[m2(),m2()],ie=[h2(),h2()],N=new n3,ae=new fx,oe=new o2,se=new s2,ce=new _8;n.add(ce.root,ae.root,oe.root,se.root,N.root,j.mesh,M.mesh,...re,...ie,ne.mesh),xy(C,b),n.traverse(e=>{e.userData.cull=e.frustumCulled,e.frustumCulled=!1}),t.render(n,i),D.dress(`lane`),n.traverse(e=>{e.frustumCulled=e.userData.cull});let le=()=>{for(let e of bv){for(let t of O[e])t.visible=!1;for(let t of k[e])t.root.visible=!1}for(let e of[...re,...ie])e.visible=!1;for(let e of[j,M,ne])e.begin(),e.end();N.hide(),ce.hide(),ae.root.visible=oe.root.visible=se.root.visible=!1;for(let e of m)e.visible=!0};le();let ue=e=>e*K.camera.play.follow,de=pn.clamp(Math.round(Number(a.get(`size`)??1))||1,1,5);n2(C,de);let fe=(e,t,n,r)=>{_v(i,u,n,K.smash.pushIn,ue(r*E));let a=(e=>.47*K.duck.scale[e-1])(n)+k[e][0].wheel.radius+.09,o=function(e,t,n){let r={x:n,z:0};for(let i=-.72;i<.2;i+=.02){let a=Math.max(n,yv(e,.42,i).x-t),o=yv(e,0,i).z;if(r={x:a,z:o},new B(t+a+.32,0,o+.3).project(e).x<1)break}return r}(i,r*E,a);return{carZ:-t-xv[e].front,duckClear:a,wheelEnd:o,laneX:r*E}},pe=new tx,me=new ax,he=(e,t,n)=>{i.updateMatrixWorld();let r=new B(e,t,n).project(i);return{x:(r.x+1)/2,y:(1-r.y)/2}},ge=(e,t)=>({left:he(e-.47*t,.4*t,0).x,right:he(e+.47*t,.4*t,0).x,top:he(e,(C.top+(b.some(e=>C0[e].slot===`head`)?.12:0))*t,-.6*t).y});if(o===`play`){D.dress(iv[av.find(e=>e===a.get(`road`))??`duckLane`].scenery);let e=[`B`,`C`].find(e=>e===a.get(`smash`)&&i7[_][e])??`A`,t=Math.sign(Number(a.get(`lane`)??0)),n=[`cleaner`,`postie`,`builders`,`queue`,`passer`].find(e=>e===a.get(`street`));if(n){let e=Number(a.get(`t`)??-5),r=new mv(1,[]);r.put(n,0,a.get(`ending`)===`B`?`B`:`A`,t===-1?-1:1);let o=r.people[0],s=Number(a.get(`d`)??12);o.time=e,o.state=e<-K.street.wheel?`waiting`:e<0?`aimed`:`going`,o.wheel=n===`queue`||n===`passer`&&o.version===`B`?null:{lane:t,from:i2(de)+1.4,bin:_===`lorry`},o.who=Number(a.get(`who`)??0),o.look=Number(a.get(`look`)??0);let c=o.at-s+K.speed.waddle*Math.max(e,0);g(()=>{te(c,-13,[o]),D.scroll(c),r2(C,.2),C.root.position.x=t*E,_v(i,u,de,0,ue(t*E)),ce.draw([o],c,0,!1,!0),a.has(`letters`)&&me.pose(Number(a.get(`letters`)),t===-1?1:-1,ge(t*E,K.duck.scale[de-1]))});return}g(()=>{te(0,-13),r2(C,.2),C.root.position.x=t*E;let n=ue(t*E);if(a.has(`smash`)){let r=Number(a.get(`t`)??0),o=e===`C`,s=u5().lastLands,c=K.passengers.lands,l=o?r<c?r/c*s:s+(r-c)*K.smash.speed:r,d=k[_][0];A.get(d).position.x=t*E,new h7(d,_,e,fe(_,i2(de),de,t)).pose(l),e4(d.root,e===`A`&&_===`policeCar`?Math.floor(l*2.4)%2:null),_v(i,u,de,f5(l),n),o&&N.pose(r,i,t,i2(de),ge(t*E,K.duck.scale[de-1])),a.has(`pizza`)&&pe.pose(Number(a.get(`pizza`)),t===1?-1:1,he(t*E+.42,.6,-i2(de)-1.5),ge(t*E,K.duck.scale[de-1]))}else{let e=O[_][0];e.visible=!0,e4(e,0),e.position.set(t*E,0,Number(a.get(`car`)??-5.4)),_v(i,u,de,0,n)}});return}let _e=!1,ve=!1,ye=new n9(()=>lt()),be=new f9(y,{changed:()=>{n7(y),P?.setMuted(!y.settings.sound)},howTo:()=>{ye.show(),lt()},drivers:()=>we.show(),clearBest:()=>{y.best={},n7(y)},forget:()=>xe(),closed:()=>lt()}),xe=()=>{Object.assign(y,x5(null)),n7(y),location.reload()},Se=()=>{be.show(ve),lt()},Ce=new iS(y,e=>cr(e),{howTo:()=>{ye.show(),lt()},settings:Se}),we=new E7(y),Te=new rS(y,()=>{n7(y),b=y.wearing,C!==x[y.duck]&&w(y.duck),xy(C,b),ve?(F.perks=rv(b,y.duck),document.body.classList.toggle(`home`,Te.isOpen),lt()):(tt&&!Te.isOpen&&document.body.classList.remove(`home`),et.hidden=tt||Te.isOpen,Ce.home(!et.hidden),at())}),Ee=()=>{document.body.classList.add(`home`),Ce.home(!0),Te.draw()},et=document.querySelector(`#start`);et.textContent=G.start,et.hidden=!1;let tt=!1,nt=null,rt=()=>{if(!nt||!dt)return;let{won:e,vehicle:t,size:n,t:r}=nt,a=K.duck.scale[n-1];le(),pe.hide(),me.hide();for(let e of m)e.visible=!1;if(D.dress(iv[F.plan.id].scenery),D.scroll(0),n2(C,n),r2(C,.2),C.root.position.set(0,0,0),C.root.rotation.y=Math.PI+(e?0:.12),C.head.rotation.y=0,oe.root.visible=e,oe.root.position.z=i2(n)+o2.ahead,!e){let e=O[t][0],i=-i2(n)-xv[t].front-2.5-2.2*r;e.visible=i>-75,e.position.set(.5,0,i),e.rotation.y=Math.PI,e.getObjectByName(`flash`).visible=!1}let{top:o,bottom:s}=dt.gap;(function(e,t,n,r,i,a){e.clearViewOffset(),e.aspect=t/n,e.zoom=1,e.fov=pn.radToDeg(2*Math.atan(.3/Math.min(e.aspect,.75)));let o=new B,s=(r,i,a)=>(o.set(r,i,a).project(e),{x:(o.x+1)/2*t,y:(1-o.y)/2*n}),c=0;for(let n=1.5;n<40&&(e.position.set(0,.7+n*.21,a.ahead+n),e.lookAt(0,.8,-2),e.updateProjectionMatrix(),e.updateMatrixWorld(),!((c=s(0,0,a.ahead+.35).y)-s(0,a.tall,0).y<=Math.max(60,i-r-24)&&s(a.half,0,a.ahead).x<=t-10));n+=.1);e.setViewOffset(t,n,0,c+12-i,t,n)})(i,innerWidth,innerHeight,o,s,e?{tall:C.top*a,ahead:i2(n)+o2.ahead,half:o2.half+.3}:{tall:C.top*a,ahead:0,half:1.05*a}),h()},it=e=>{let t=O[iv[y.road].vehicles[0][0]][0];t.visible=!0,t.position.set(0,0,e),t.rotation.y=0,t.getObjectByName(`flash`).visible=!1},at=()=>{if(tt&&!Te.isOpen)rt();else{if(le(),D.dress(iv[y.road].scenery),D.scroll(0),te(0,-9.2),r2(C,.2),Te.isOpen){let e=Te.top>260?2:1;it(-5.4),n2(C,e),C.root.position.set(0,0,0),C.root.rotation.y=0,C.head.rotation.y=-pn.degToRad(K.duck.titleHeadTurn),hv(i,innerWidth,innerHeight,Te.top,e)}else{let{x:e,z:t,turn:n,scale:r}=s2.duck;it(s2.waiting),se.reset(),se.pose();for(let e of m)e.visible=!1;C.root.scale.setScalar(r),C.root.position.set(e,0,t),C.root.rotation.y=n,C.head.rotation.y=0,Ce.sign(gv(i,innerWidth,innerHeight,et.getBoundingClientRect().top))}h()}},ot=(e,t,n)=>{let r=new B(e,t,n).project(i);return{x:(r.x+1)/2*innerWidth,y:(1-r.y)/2*innerHeight}},st=()=>{le(),D.scroll(0),te(0,-40),n2(C,1),r2(C,.2),C.root.position.set(0,0,0),C.root.rotation.y=0,C.head.rotation.y=0;let e=O.hatchback[0];e.visible=!0,e.position.set(0,0,-13),e.rotation.y=0,e.getObjectByName(`flash`).visible=!1;let t=O.fourByFour[0];t.visible=!0,t.position.set(E,0,-17),t.rotation.y=0,t.getObjectByName(`flash`).visible=!0,re[0].visible=ie[0].visible=!0,re[0].position.set(-E,0,-5),ie[0].position.set(E,0,-5);let n=re[0].getObjectByName(`spin`);n&&(n.rotation.y=0,n.position.y=.6),_v(i,u,1),i.updateMatrixWorld(),ae.place(i,innerHeight,1,!0,0,0,!0);let r=(e,t)=>{let n=ot(e,0,t);return{x:n.x,y:n.y+6}};ye.place({bread:r(-E,-5),slow:r(E,-5),duck:ot(0,0,.4),stand:r(0,-11.3),big:{x:ot(E,0,-17).x,y:ot(E,2.6,-17).y-38},word:{...r(i.position.x,ae.ends.near),top:ot(i.position.x,0,ae.ends.far).y}}),h()},ct=()=>{le();for(let e of m)e.visible=!1;let e=iv[_e?F.plan.id:y.road].scenery!==`lane`,t=e?-3.75:-4.35;D.scroll(e?2.6:0),n2(C,1),r2(C,.2),C.root.position.set(t+.05,.09,2.1),C.root.rotation.y=.85,C.head.rotation.y=.35,se.poseBeside(t-.62,.09,2.5),function(e,t,n,r){e.clearViewOffset(),e.aspect=t/n,e.zoom=1,e.fov=pn.radToDeg(2*Math.atan(.25/Math.min(e.aspect,.75))),e.position.set(r-.2,2,6.2),e.lookAt(r,1.9,0),e.updateProjectionMatrix()}(i,innerWidth,innerHeight,t),h()},lt=()=>{let e=ye.isOpen||be.isOpen;document.body.classList.toggle(`board`,e),document.body.classList.toggle(`halted`,ve),nr.show(ve&&!e&&!Te.isOpen),ye.isOpen?st():be.isOpen?ct():ve&&Te.isOpen?at():ve?(C.head.rotation.y=0,le(),D.dress(F.plan.scenery),xn(0)):_e||(Ce.home(!et.hidden),at())};d(),Ee(),at(),addEventListener(`resize`,()=>{d(),lt()});let ut,P,dt,F=new _5(1),ft=new o9(y.learnt,()=>n7(y)),I=new s9,mt=new Map,L,ht=K.duck.scale[0],gt=0,_t=1,vt=0,yt=0,bt=0,xt=0,St=[],Ct=new vv,R=-9,wt={x:.5,y:.5},Tt=[],Et,en=`hatchback`,tn=null,nn=`hatchback`,rn=e=>{let t=T5(y,e);t.length&&(Tt.push(...t),Et=t[0],dt?.fresh(!0),P?.play(`lid`,.9),dt?.toast(`${G.issued(G.items[t[0]])} ${G.seeWardrobe}`))},an=[],on={only:null,pick:`both`},sn=matchMedia(`(prefers-reduced-motion: reduce)`),cn=()=>{P?.cut(),F=new _5(1+Math.floor(Math.random()*2147483e3),iv[y.road],rv(b,y.duck),!0,y.settings.traffic),Tt=[],Et=void 0,nt=null,tn=null,nn=F.plan.vehicles[0][0],Object.assign(F,on,{calm:sn.matches,beginner:!y.learnt.stop}),ce.hide(),Ct.reset(),R=-9,mt=new Map,St=[],an=[],ht=K.duck.scale[0],gt=0,_t=1,bt=0,xt=0,le(),D.dress(F.plan.scenery),dt?.road(F.plan.vehicles),dt?.hideEnd(),dt?.fresh(!1),Ce.arrive(y.road,F.plan.tutorial&&F.beginner?G.lessons.stay:void 0)},ln=e=>{let t=k[e.type],n=t.find(e=>![...mt.values()].some(t=>t.body===e));n||(n=r4(t[0]),t.push(n),ee(n));let r=e.swarm?0:.87*ht,i=e.swarm?{carZ:-xv[e.type].front,duckClear:.6,wheelEnd:{x:1.1,z:1.6},laneX:e.lane*E,far:!0}:fe(e.type,r,F.strength,e.lane),a=new h7(n,e.type,e.version,{...i,busy:e.busy,side:e.side});mt.set(e,{smash:a,body:n,holder:A.get(n),nextCue:0,front:r})},un=(e,t,n,r)=>{for(let i=0;i<r;i++){let r=i*2.4;St.push({x:e,y:t,z:n,vx:Math.cos(r)*(1+i%3),vy:2.5+i%4,vz:Math.sin(r)*(1+i%3),age:0})}},dn=e=>{y.settings.vibration&&navigator.vibrate?.(e)},fn=e=>{let t=F.x/5;switch(e.type){case`smash`:L&&L.type===e.wreck.type&&L.lane===e.wreck.lane&&(P?.droop(),L=void 0),nn=e.wreck.type,e.wreck.swarm||(ft.stopped(F),tn=e.wreck.type,dn(20)),ln(e.wreck),rn(e.wreck.type);break;case`horn`:P?.horn(e.vehicle.type,e.vehicle.lane*.5);break;case`hit`:dn([50,40,90]),en=e.by.type,bt=Math.max(1.2,aS[e.by.type]),P?.play(`squawk`,.9,t),P?.play(`contact`,.5,t),un(F.x,.8,0,14);break;case`eat`:if(e.from===`wreck`){let e=[...mt.keys()].at(-1);an.push({x:(e?.lane??0)*E,z:-(e?.at??2)-1,age:0})}F.clock-yt>.05&&(yt=F.clock,P?.play(`peck`,.5,t)),e.from===`road`&&rn(`seed`);break;case`street`:{let{person:t}=e;F.clock-R<1.8||t.kind===`passer`||t.kind===`cleaner`&&t.version!==`A`||dt?.toast(G.notices[t.kind]);break}case`grow`:R=F.clock,P?.play(`bigQuack`,1,t),gt+=2.2,dt?.toast(G.grown(G.vehicles[F.plan.vehicles[e.size-1][0]]));break;case`steer`:P?.play(`swish`,.35,t);break;case`swarm`:for(let e=0;e<4;e++)P?.play(`squawk`,.4,(e-1.5)/3,(ut?.currentTime??0)+e*.07);rn(`swarm`);break;case`ready`:P?.play(`squawk`,.3,0),dt?.toast(G.swarmReady);break;case`pickup`:P?.play(e.kind===`bread`?`plastic`:`lid`,.9,t),rn(e.kind),rn(`pickup`);break;case`end`:{let t=C5(y,F.plan.id,F.setting,F.score,y.duck===`mallard`?b:[y.duck,...b]),n=ov(F.plan.id);e.won&&n&&t7(y,n);let r=e.won?tn??nn:en,i=e7(y,r);n7(y);let a=e.won?Ce.onward(F.plan.id):null;e.won&&P?.play(`finish`,.9);let o=F;setTimeout(()=>{F===o&&_e&&(P?.drive(null),P?.siren(null),P?.setAir(1),dt?.end({won:e.won,driver:i.name,vehicle:r,met:i.fresh?y.drivers.length:null,score:o.score,best:t,stopped:o.smashes,next:a&&G.roads[a].name,issued:Tt.map(e=>G.items[e])}),nt={won:e.won,vehicle:r,size:o.size,t:0})},e.won?500:1300)}}},z=()=>sn.matches?`both`:Math.floor(F.clock*2.4)%2,mn=()=>{let e=!1,t=0;for(let[n,r]of mt){if(!F.wrecks.includes(n)){r.body.root.visible=!1,mt.delete(n);continue}let{cues:i,line:a}=r.smash,o=n.swarm?.55/(1+n.at/25):1;for(;r.nextCue<i.length&&i[r.nextCue].at<=n.time;){let e=i[r.nextCue++];P?.play(e.sound,e.gain*o,e.pan)}r.smash.pose(n.time),e4(r.body.root,r.smash.flashing?z():null),r.holder.position.set(n.lane*E,0,n.swarm?-n.at:-Math.max(0,.87*ht-r.front)),n.swarm||(y.settings.zoom&&(t=Math.max(t,f5(n.time,a))),n.time<a.lastLands&&(e=!0))}return xt=t,e},hn=()=>{let e=Object.fromEntries(bv.map(e=>[e,0])),t=F.clock*2.4%1<.5;for(let r of F.vehicles){if(r.d>72)continue;let i=O[r.type],a=e[r.type]++;if(a===i.length){let e=i[0].clone();i.push(e),n.add(e)}let o=i[a];o.visible=!0,o.rotation.y=0,o.position.set(r.lane*E,0,-r.d-xv[r.type].front),e4(o,z()),o.getObjectByName(`flash`).visible=t&&xv[r.type].size>F.strength&&r.d>0}for(let t of bv)O[t].forEach((n,r)=>{r>=e[t]&&(n.visible=!1)})},gn=e=>{j.begin(),M.begin();let t={bread:0,slow:0};for(let e of[...re,...ie])e.visible=!1;for(let e of F.items){let n=e.lane*E;if(e.kind===`seed`){j.put(n+(e.id*7%5-2)*.05,.08,-e.d,1.15,0,e.id*1.7);continue}let r=(e.kind===`bread`?re:ie)[t[e.kind]++];if(!r)continue;r.visible=!0,r.position.set(n,0,-e.d);let i=r.getObjectByName(`spin`);i&&(i.rotation.y=F.clock*2,i.position.y=.6+Math.sin(F.clock*4)*.06)}an=an.filter(t=>(t.age+=e/.28)<1);let n=-.8*ht;for(let e of an)j.put(pn.lerp(e.x,F.x,e.age),.2+.5*ht*e.age+Math.sin(e.age*Math.PI)*1.1,pn.lerp(e.z,n,e.age),1.5,e.age*6,0,e.age*4);St=St.filter(t=>(t.age+=e)<1.1);for(let t of St)t.vy-=5*e,t.vx*=1-e,t.vz*=1-e,t.x+=t.vx*e,t.y=Math.max(.03,t.y+t.vy*e),t.z+=t.vz*e,M.put(t.x,t.y,t.z,1.1-t.age*.7,t.age*5+t.vx,t.vz,t.age*3);j.end(),M.end()},_n=e=>{let t=K.duck.scale[F.strength-1]*(1+K.grow.swell*(F.size<5?F.progress:0));gt+=((t-ht)*170-gt*15)*e,ht+=gt*e,C.root.scale.setScalar(ht);let n=F.lane*E,r=Math.min(1,(F.safeFor-F.safe)/1),i=bt&&F.safe>0&&r<1?Math.sin(Math.PI*Math.sqrt(r)):0;F.safe===0&&(bt=0),C.root.position.set(F.x,i*(bt+.5),0),C.root.rotation.y=(i?r*Math.PI*4:0)-pn.clamp((n-F.x)*.35,-.5,.5);let a=.2+F.walked*1.2,o=Math.floor(a*2);if(r2(C,a),o!==vt&&(vt=o,!F.frozen&&!i&&P?.play(`step`,.12)),ne.begin(),F.swarm!==null)for(let e=0,t=F.ducklings;e<t;e++){let n=Math.min(1,(F.swarm+3)/5),r=F.clock*7+e*.37;ne.put(pn.lerp(F.x,(e/(t-1)-.5)*5.3,n),Math.abs(Math.sin(r*Math.PI))*.22,-F.swarm+e*3%4*.35,1.25,0,0,Math.sin(r*Math.PI)*.16)}ne.end()},vn=1,yn=new xf(56,1,.1,200),bn=e=>{vn=Math.min(1,vn+e/.8);let t=1-vn*vn*(3-2*vn),{x:n,z:r,turn:a,scale:o}=s2.duck,s=C.root.position;s.set(pn.lerp(s.x,n,t),0,pn.lerp(s.z,r,t)),C.root.rotation.y+=a*t,C.root.scale.setScalar(pn.lerp(ht,o,t)),se.pose(vn);let c=F.vehicles[0],l=c&&O[c.type][0];l&&(l.position.z=pn.lerp(l.position.z,s2.waiting,t)),function(e,t,n,r,i){e.position.lerp(t.position,n),e.quaternion.slerp(t.quaternion,n),e.fov=pn.lerp(e.fov,t.fov,n),e.setViewOffset(r,i,0,(t.view?.offsetY??0)*n,r,i)}(i,yn,t,innerWidth,innerHeight),i.updateMatrixWorld()},xn=e=>{for(let e of F.events.splice(0))fn(e);let t=mn();hn(),gn(e),_n(e);let n=F.vehicles.filter(e=>e.d>0).sort((e,t)=>e.d-t.d)[0];P?.drive(t||!n?null:n.d,n?1.25-.12*xv[n.type].size:1),P?.setAir(+!t),L=t||F.over?void 0:F.vehicles.filter(e=>!e.done&&e.d>0&&e.d<=72&&d0[e.type]).sort((e,t)=>e.d-t.d)[0],P?.siren(L?.type??null,L?.d,(L?.lane??0)*.6),_t+=(F.strength-_t)*Math.min(1,e*4),_v(i,u,_t,xt,Ct.follow(F.x,F.street?.people??[],e)),vn<1&&bn(e);let r=(e,t,n,r)=>P?.play(e,t,n,void 0,r),a=F.screen;if(a?.kind===`passengers`?N.pose(a.time,i,a.from.lane,a.from.at,ge(F.x,ht),r):N.hide(),a?.kind===`pizza`){let{side:e,time:t}=a,n=a.from;t<K.pizza.leaves&&(wt=he(n.lane*E+.42,.6,-n.at-1.5)),pe.pose(t,e,wt,ge(F.x,ht),r)}else pe.hide();a?.kind===`letters`?me.pose(a.time,a.side,ge(F.x,ht),r):me.hide(),ce.draw(F.street?.people??[],F.walked,F.clock,sn.matches,F.swarm===null,r),ae.place(i,innerHeight,F.meter,F.ready,e,F.clock,sn.matches),I.show(ft.now(F),ot(F.x,0,.4)),D.scroll(F.walked),te(F.walked,-13,F.street?.people),dt?.update({score:F.score,size:F.size,progress:F.progress,crossed:Math.min(1,F.clock/F.plan.length),spare:F.spares,power:F.bread>0?{label:G.bread,left:F.bread/F.breadFor}:F.slow>0?{label:G.slow,left:F.slow/F.slowFor}:null}),h()},Sn=0,Cn=e=>{if(!_e||ve)return;let t=Math.min(e-Sn,50)/1e3;Sn=e,nt?(nt.t+=t,rt()):(F.advance(t),xn(t)),requestAnimationFrame(Cn)},wn=e=>{_e&&!ve&&F.steer(e)},Tn=()=>{_e&&!ve&&F.release()},En=()=>requestAnimationFrame(e=>{Sn=e,Cn(e)}),er=()=>{!_e||ve||F.over||(ve=!0,ut?.suspend(),lt())},tr=()=>{ve&&(ve=!1,ut?.resume(),lt(),En())},nr=new u9({go:tr,again:()=>{tr(),cr()},settings:Se,leave:()=>{ve=!1,ut?.resume(),or()}}),rr=()=>{!_e||ve||F.over||(er(),dt?.fresh(!1),Te.openAt(Et))},ir=e=>{e&&(y.road=e,n7(y))},ar=()=>{_e=!1,P?.cut(),P?.drive(null),P?.siren(null),P?.setAir(0),Ee()},or=()=>{ar(),tt=!1,nt=null,et.hidden=!1,lt()},sr=()=>{ar(),tt=!0,Te.openAt(Et)},cr=(e=null)=>{ir(e);let t=_e,n=!t&&!tt&&!sn.matches;n&&gv(yn,innerWidth,innerHeight,et.getBoundingClientRect().top),_e=!0,tt=!1,document.body.classList.remove(`home`),Ce.home(!1),et.hidden=!0,C.head.rotation.y=0,ut||lr(),cn(),vn=+!n,t||En()},lr=()=>{(function(){let e=navigator.audioSession;e&&(e.type=`playback`)})(),ut=new AudioContext({latencyHint:`interactive`}),ut.resume(),P=new p0(ut),P.setMuted(!y.settings.sound),dt=new T7({drivers:()=>we.show(),again:()=>cr(),onward:()=>cr(Ce.onward(y.road)),home:or,wardrobe:sr,pause:er,dress:rr}),a.has(`panel`)&&x9({replay:cn,size:e=>F.setSize(e),version:e=>{on.pick=e,F.pick=e},only:e=>{on.only=e},fillSwarm:()=>{F.meter=1},openRoads:()=>{for(let e of av)t7(y,e);n7(y),dt?.toast(G.allOpen)},costumes:()=>{y.pieces=[...w0],y.ducks=[...ev],n7(y),dt?.toast(`${G.issued(G.everything)} ${G.seeWardrobe}`)},street:(e,t)=>F.street?.put(e,F.walked,t),drivers:()=>{for(;y.drivers.length<g0.length;)e7(y,bv[Math.floor(Math.random()*bv.length)]);n7(y),we.show()},forget:xe,beginner:()=>{Object.assign(y.learnt,{stop:!1,dodge:!1}),y.road=av[0],n7(y),cn()},finish:()=>{F.clock=F.plan.length}})},ur=null,dr=!1;e.addEventListener(`pointerdown`,t=>{ur=t.clientX,dr=!1,e.setPointerCapture(t.pointerId)}),e.addEventListener(`pointermove`,e=>{if(ur===null)return;let t=e.clientX-ur;Math.abs(t)<(dr?70:26)||(wn(t>0?1:-1),ur=e.clientX,dr=!0)}),e.addEventListener(`pointercancel`,()=>{ur=null}),e.addEventListener(`pointerup`,e=>{let t=ur===null?0:e.clientX-ur;if(ur=null,ut?.resume(),tt||nt)return;if(!_e){cr();return}if(dr)return;let n=function(e,t,n,r,i,a){return Math.abs(n)>=14?n>0?1:-1:a&&t>i.top-16&&t<i.bottom+16&&e>i.left-16&&e<i.right+16?`ducklings`:e<r/2?-1:1}(e.clientX,e.clientY,t,innerWidth,function(e,t,n){let{near:r,far:i,half:a}=dx(e,n),o=(r,i)=>{let a=new B(r,0,i).project(e);return{x:(a.x+1)/2*t,y:(1-a.y)/2*n}};return{left:o(-a,r).x,right:o(a,r).x,top:o(0,i).y,bottom:o(0,r).y}}(i,innerWidth,innerHeight),F.ready);n===`ducklings`?Tn():wn(n)}),addEventListener(`keydown`,e=>{e.repeat||ye.isOpen||be.isOpen||(e.key===`Escape`?Te.isOpen?Te.show(!1):ve?tr():er():ve||(e.key===`ArrowLeft`?wn(-1):e.key===`ArrowRight`?wn(1):e.key===` `&&(e.preventDefault(),_e?Tn():tt||Ce.choosing||Te.isOpen||cr())))}),document.addEventListener(`visibilitychange`,()=>{document.hidden&&(n7(y),er()),document.hidden||ve?ut?.suspend():ut?.resume()})})();
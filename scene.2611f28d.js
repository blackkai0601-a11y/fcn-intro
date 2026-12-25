var DoorGate=(()=>{var Ya=Object.defineProperty;var Ou=Object.getOwnPropertyDescriptor;var Hu=Object.getOwnPropertyNames;var Gu=Object.prototype.hasOwnProperty;var zu=(i,t)=>{for(var e in t)Ya(i,e,{get:t[e],enumerable:!0})},ku=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Hu(t))!Gu.call(i,s)&&s!==e&&Ya(i,s,{get:()=>t[s],enumerable:!(n=Ou(t,s))||n.enumerable});return i};var Vu=i=>ku(Ya({},"__esModule",{value:!0}),i);var lx={};zu(lx,{create:()=>ax});var nh=0,Fl=1,ih=2;var Nl=1,Vo=2,Gn=3,Qn=0,Ge=1,Ne=2,Nn=0,Ri=1,Qe=2,Ul=3,Ol=4,sh=5,pi=100,rh=101,oh=102,ah=103,lh=104,ch=200,hh=201,uh=202,fh=203,uo=204,fo=205,dh=206,ph=207,mh=208,gh=209,xh=210,_h=211,yh=212,vh=213,Mh=214,Wo=0,Yo=1,Xo=2,Di=3,qo=4,Jo=5,Ko=6,Zo=7,Qo=0,Sh=1,Ah=2,ei=0,bh=1,wh=2,Eh=3,jo=4,Ch=5,Th=6,Ih=7,vl="attached",Rh="detached",Hl=300,Gi=301,zi=302,bs=303,$o=304,wr=306,mi=1e3,di=1001,po=1002,Ze=1003,Dh=1004;var Er=1005;var on=1006,ta=1007;var zn=1008;var Un=1009,Gl=1010,zl=1011,ws=1012,ea=1013,Mi=1014,je=1015,Es=1016,na=1017,ia=1018,Cs=1020,kl=35902,Vl=35899,Wl=1021,Yl=1022,un=1023,us=1026,Ts=1027,sa=1028,ra=1029,Xl=1030,oa=1031;var aa=1033,Cr=33776,Tr=33777,Ir=33778,Rr=33779,la=35840,ca=35841,ha=35842,ua=35843,fa=36196,da=37492,pa=37496,ma=37808,ga=37809,xa=37810,_a=37811,ya=37812,va=37813,Ma=37814,Sa=37815,Aa=37816,ba=37817,wa=37818,Ea=37819,Ca=37820,Ta=37821,Ia=36492,Ra=36494,Da=36495,Ba=36283,Pa=36284,La=36285,Fa=36286;var Ks=2300,mo=2301,co=2302,Ml=2400,Sl=2401,Al=2402;var Bh=3200,Ph=3201;var Na=0,Lh=1,ni="",Ie="srgb",Bi="srgb-linear",Zs="linear",ge="srgb";var Ti=7680;var bl=519,Fh=512,Nh=513,Uh=514,ql=515,Oh=516,Hh=517,Gh=518,zh=519,wl=35044;var Jl="300 es",Rn=2e3,Qs=2001;var jn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],yc=1234567,Ys=Math.PI/180,fs=180/Math.PI;function Si(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ke[i&255]+ke[i>>8&255]+ke[i>>16&255]+ke[i>>24&255]+"-"+ke[t&255]+ke[t>>8&255]+"-"+ke[t>>16&15|64]+ke[t>>24&255]+"-"+ke[e&63|128]+ke[e>>8&255]+"-"+ke[e>>16&255]+ke[e>>24&255]+ke[n&255]+ke[n>>8&255]+ke[n>>16&255]+ke[n>>24&255]).toLowerCase()}function oe(i,t,e){return Math.max(t,Math.min(e,i))}function Kl(i,t){return(i%t+t)%t}function Wu(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Yu(i,t,e){return i!==t?(e-i)/(t-i):0}function Xs(i,t,e){return(1-e)*i+e*t}function Xu(i,t,e,n){return Xs(i,t,1-Math.exp(-e*n))}function qu(i,t=1){return t-Math.abs(Kl(i,t*2)-t)}function Ju(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Ku(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Zu(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Qu(i,t){return i+Math.random()*(t-i)}function ju(i){return i*(.5-Math.random())}function $u(i){i!==void 0&&(yc=i);let t=yc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function tf(i){return i*Ys}function ef(i){return i*fs}function nf(i){return(i&i-1)===0&&i!==0}function sf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function rf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function of(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*u,c*d,a*l);break;case"YZY":i.set(c*d,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*d,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*f,a*l);break;case"YXY":i.set(c*f,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function cs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Je(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Dr={DEG2RAD:Ys,RAD2DEG:fs,generateUUID:Si,clamp:oe,euclideanModulo:Kl,mapLinear:Wu,inverseLerp:Yu,lerp:Xs,damp:Xu,pingpong:qu,smoothstep:Ju,smootherstep:Ku,randInt:Zu,randFloat:Qu,randFloatSpread:ju,seededRandom:$u,degToRad:tf,radToDeg:ef,isPowerOfTwo:nf,ceilPowerOfTwo:sf,floorPowerOfTwo:rf,setQuaternionFromProperEuler:of,normalize:Je,denormalize:cs},St=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$n=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(u!==x||c!==d||l!==f||h!==g){let m=1-a,p=c*d+l*f+h*g+u*x,S=p>=0?1:-1,A=1-p*p;if(A>Number.EPSILON){let T=Math.sqrt(A),C=Math.atan2(T,p*S);m=Math.sin(m*C)/T,a=Math.sin(a*C)/T}let _=a*S;if(c=c*m+d*_,l=l*m+f*_,h=h*m+g*_,u=u*m+x*_,m===1-a){let T=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=T,l*=T,h*=T,u*=T}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*f-l*d,t[e+1]=c*g+h*d+l*u-a*f,t[e+2]=l*g+h*f+a*d-c*u,t[e+3]=h*g-a*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(oe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(vc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(vc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Xa.copy(this).projectOnVector(t),this.sub(Xa)}reflect(t){return this.sub(Xa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Xa=new P,vc=new $n,ie=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],x=s[0],m=s[3],p=s[6],S=s[1],A=s[4],_=s[7],T=s[2],C=s[5],B=s[8];return r[0]=o*x+a*S+c*T,r[3]=o*m+a*A+c*C,r[6]=o*p+a*_+c*B,r[1]=l*x+h*S+u*T,r[4]=l*m+h*A+u*C,r[7]=l*p+h*_+u*B,r[2]=d*x+f*S+g*T,r[5]=d*m+f*A+g*C,r[8]=d*p+f*_+g*B,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*l-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=d*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(qa.makeScale(t,e)),this}rotate(t){return this.premultiply(qa.makeRotation(-t)),this}translate(t,e){return this.premultiply(qa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},qa=new ie;function Zl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ds(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function kh(){let i=ds("canvas");return i.style.display="block",i}var Mc={};function ps(i){i in Mc||(Mc[i]=!0,console.warn(i))}function Vh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Sc=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ac=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function af(){let i={enabled:!0,workingColorSpace:Bi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ge&&(s.r=Zn(s.r),s.g=Zn(s.g),s.b=Zn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ge&&(s.r=hs(s.r),s.g=hs(s.g),s.b=hs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ni?Zs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ps("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ps("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Bi]:{primaries:t,whitePoint:n,transfer:Zs,toXYZ:Sc,fromXYZ:Ac,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ie},outputColorSpaceConfig:{drawingBufferColorSpace:Ie}},[Ie]:{primaries:t,whitePoint:n,transfer:ge,toXYZ:Sc,fromXYZ:Ac,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ie}}}),i}var ue=af();function Zn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function hs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ki,go=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ki===void 0&&(Ki=ds("canvas")),Ki.width=t.width,Ki.height=t.height;let s=Ki.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ki}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ds("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Zn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Zn(e[n]/255)*255):e[n]=Zn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},lf=0,ms=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:lf++}),this.uuid=Si(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ja(s[o].image)):r.push(Ja(s[o]))}else r=Ja(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ja(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?go.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var cf=0,Ka=new P,We=class i extends jn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=di,s=di,r=on,o=zn,a=un,c=Un,l=i.DEFAULT_ANISOTROPY,h=ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cf++}),this.uuid=Si(),this.name="",this.source=new ms(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new St(0,0),this.repeat=new St(1,1),this.center=new St(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ka).x}get height(){return this.source.getSize(Ka).y}get depth(){return this.source.getSize(Ka).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Hl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case mi:t.x=t.x-Math.floor(t.x);break;case di:t.x=t.x<0?0:1;break;case po:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case mi:t.y=t.y-Math.floor(t.y);break;case di:t.y=t.y<0?0:1;break;case po:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};We.DEFAULT_IMAGE=null;We.DEFAULT_MAPPING=Hl;We.DEFAULT_ANISOTROPY=1;var ce=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(l+1)/2,_=(f+1)/2,T=(p+1)/2,C=(h+d)/4,B=(u+x)/4,E=(g+m)/4;return A>_&&A>T?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=C/n,r=B/n):_>T?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=C/s,r=E/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=B/r,s=E/r),this.set(n,s,r,e),this}let S=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(u-x)/S,this.z=(d-h)/S,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this.w=oe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this.w=oe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},xo=class extends jn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ce(0,0,t,e),this.scissorTest=!1,this.viewport=new ce(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new We(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:on,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ms(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},On=class extends xo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},js=class extends We{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var _o=class extends We{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Dn=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Cn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Cn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Cn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Cn):Cn.fromBufferAttribute(r,o),Cn.applyMatrix4(t.matrixWorld),this.expandByPoint(Cn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Or.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Or.copy(n.boundingBox)),Or.applyMatrix4(t.matrixWorld),this.union(Or)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Cn),Cn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Us),Hr.subVectors(this.max,Us),Zi.subVectors(t.a,Us),Qi.subVectors(t.b,Us),ji.subVectors(t.c,Us),oi.subVectors(Qi,Zi),ai.subVectors(ji,Qi),bi.subVectors(Zi,ji);let e=[0,-oi.z,oi.y,0,-ai.z,ai.y,0,-bi.z,bi.y,oi.z,0,-oi.x,ai.z,0,-ai.x,bi.z,0,-bi.x,-oi.y,oi.x,0,-ai.y,ai.x,0,-bi.y,bi.x,0];return!Za(e,Zi,Qi,ji,Hr)||(e=[1,0,0,0,1,0,0,0,1],!Za(e,Zi,Qi,ji,Hr))?!1:(Gr.crossVectors(oi,ai),e=[Gr.x,Gr.y,Gr.z],Za(e,Zi,Qi,ji,Hr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Cn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Cn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Yn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Yn=[new P,new P,new P,new P,new P,new P,new P,new P],Cn=new P,Or=new Dn,Zi=new P,Qi=new P,ji=new P,oi=new P,ai=new P,bi=new P,Us=new P,Hr=new P,Gr=new P,wi=new P;function Za(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){wi.fromArray(i,r);let a=s.x*Math.abs(wi.x)+s.y*Math.abs(wi.y)+s.z*Math.abs(wi.z),c=t.dot(wi),l=e.dot(wi),h=n.dot(wi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var hf=new Dn,Os=new P,Qa=new P,Bn=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):hf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Os.subVectors(t,this.center);let e=Os.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Os,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Qa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Os.copy(t.center).add(Qa)),this.expandByPoint(Os.copy(t.center).sub(Qa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Xn=new P,ja=new P,zr=new P,li=new P,$a=new P,kr=new P,tl=new P,Pi=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Xn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Xn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Xn.copy(this.origin).addScaledVector(this.direction,e),Xn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ja.copy(t).add(e).multiplyScalar(.5),zr.copy(e).sub(t).normalize(),li.copy(this.origin).sub(ja);let r=t.distanceTo(e)*.5,o=-this.direction.dot(zr),a=li.dot(this.direction),c=-li.dot(zr),l=li.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*c-a,d=o*a-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ja).addScaledVector(zr,d),f}intersectSphere(t,e){Xn.subVectors(t.center,this.origin);let n=Xn.dot(this.direction),s=Xn.dot(Xn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Xn)!==null}intersectTriangle(t,e,n,s,r){$a.subVectors(e,t),kr.subVectors(n,t),tl.crossVectors($a,kr);let o=this.direction.dot(tl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;li.subVectors(this.origin,t);let c=a*this.direction.dot(kr.crossVectors(li,kr));if(c<0)return null;let l=a*this.direction.dot($a.cross(li));if(l<0||c+l>o)return null;let h=-a*li.dot(tl);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ae=class i{constructor(t,e,n,s,r,o,a,c,l,h,u,d,f,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,d,f,g,x,m)}set(t,e,n,s,r,o,a,c,l,h,u,d,f,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/$i.setFromMatrixColumn(t,0).length(),r=1/$i.setFromMatrixColumn(t,1).length(),o=1/$i.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,g=a*h,x=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+g*l,e[5]=d-x*l,e[9]=-a*c,e[2]=x-d*l,e[6]=g+f*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,f=c*u,g=l*h,x=l*u;e[0]=d+x*a,e[4]=g*a-f,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=x+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,f=c*u,g=l*h,x=l*u;e[0]=d-x*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,f=o*u,g=a*h,x=a*u;e[0]=c*h,e[4]=g*l-f,e[8]=d*l+x,e[1]=c*u,e[5]=x*l+d,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,f=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=x-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+g,e[10]=d-x*u}else if(t.order==="XZY"){let d=o*c,f=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+x,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(uf,t,ff)}lookAt(t,e,n){let s=this.elements;return sn.subVectors(t,e),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),ci.crossVectors(n,sn),ci.lengthSq()===0&&(Math.abs(n.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),ci.crossVectors(n,sn)),ci.normalize(),Vr.crossVectors(sn,ci),s[0]=ci.x,s[4]=Vr.x,s[8]=sn.x,s[1]=ci.y,s[5]=Vr.y,s[9]=sn.y,s[2]=ci.z,s[6]=Vr.z,s[10]=sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],S=n[3],A=n[7],_=n[11],T=n[15],C=s[0],B=s[4],E=s[8],M=s[12],y=s[1],R=s[5],L=s[9],k=s[13],X=s[2],Y=s[6],q=s[10],ot=s[14],J=s[3],ut=s[7],mt=s[11],yt=s[15];return r[0]=o*C+a*y+c*X+l*J,r[4]=o*B+a*R+c*Y+l*ut,r[8]=o*E+a*L+c*q+l*mt,r[12]=o*M+a*k+c*ot+l*yt,r[1]=h*C+u*y+d*X+f*J,r[5]=h*B+u*R+d*Y+f*ut,r[9]=h*E+u*L+d*q+f*mt,r[13]=h*M+u*k+d*ot+f*yt,r[2]=g*C+x*y+m*X+p*J,r[6]=g*B+x*R+m*Y+p*ut,r[10]=g*E+x*L+m*q+p*mt,r[14]=g*M+x*k+m*ot+p*yt,r[3]=S*C+A*y+_*X+T*J,r[7]=S*B+A*R+_*Y+T*ut,r[11]=S*E+A*L+_*q+T*mt,r[15]=S*M+A*k+_*ot+T*yt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*c*u-s*l*u-r*a*d+n*l*d+s*a*f-n*c*f)+x*(+e*c*f-e*l*d+r*o*d-s*o*f+s*l*h-r*c*h)+m*(+e*l*u-e*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+p*(-s*a*h-e*c*u+e*a*d+s*o*u-n*o*d+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],x=t[13],m=t[14],p=t[15],S=u*m*l-x*d*l+x*c*f-a*m*f-u*c*p+a*d*p,A=g*d*l-h*m*l-g*c*f+o*m*f+h*c*p-o*d*p,_=h*x*l-g*u*l+g*a*f-o*x*f-h*a*p+o*u*p,T=g*u*c-h*x*c-g*a*d+o*x*d+h*a*m-o*u*m,C=e*S+n*A+s*_+r*T;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/C;return t[0]=S*B,t[1]=(x*d*r-u*m*r-x*s*f+n*m*f+u*s*p-n*d*p)*B,t[2]=(a*m*r-x*c*r+x*s*l-n*m*l-a*s*p+n*c*p)*B,t[3]=(u*c*r-a*d*r-u*s*l+n*d*l+a*s*f-n*c*f)*B,t[4]=A*B,t[5]=(h*m*r-g*d*r+g*s*f-e*m*f-h*s*p+e*d*p)*B,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*p-e*c*p)*B,t[7]=(o*d*r-h*c*r+h*s*l-e*d*l-o*s*f+e*c*f)*B,t[8]=_*B,t[9]=(g*u*r-h*x*r-g*n*f+e*x*f+h*n*p-e*u*p)*B,t[10]=(o*x*r-g*a*r+g*n*l-e*x*l-o*n*p+e*a*p)*B,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*f-e*a*f)*B,t[12]=T*B,t[13]=(h*x*s-g*u*s+g*n*d-e*x*d-h*n*m+e*u*m)*B,t[14]=(g*a*s-o*x*s-g*n*c+e*x*c+o*n*m-e*a*m)*B,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*d+e*a*d)*B,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,g=r*u,x=o*h,m=o*u,p=a*u,S=c*l,A=c*h,_=c*u,T=n.x,C=n.y,B=n.z;return s[0]=(1-(x+p))*T,s[1]=(f+_)*T,s[2]=(g-A)*T,s[3]=0,s[4]=(f-_)*C,s[5]=(1-(d+p))*C,s[6]=(m+S)*C,s[7]=0,s[8]=(g+A)*B,s[9]=(m-S)*B,s[10]=(1-(d+x))*B,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=$i.set(s[0],s[1],s[2]).length(),o=$i.set(s[4],s[5],s[6]).length(),a=$i.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Tn.copy(this);let l=1/r,h=1/o,u=1/a;return Tn.elements[0]*=l,Tn.elements[1]*=l,Tn.elements[2]*=l,Tn.elements[4]*=h,Tn.elements[5]*=h,Tn.elements[6]*=h,Tn.elements[8]*=u,Tn.elements[9]*=u,Tn.elements[10]*=u,e.setFromRotationMatrix(Tn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Rn,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===Rn)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Qs)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Rn,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===Rn)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===Qs)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},$i=new P,Tn=new ae,uf=new P(0,0,0),ff=new P(1,1,1),ci=new P,Vr=new P,sn=new P,bc=new ae,wc=new $n,Mn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-oe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(oe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-oe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(oe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return bc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(bc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return wc.setFromEuler(this),this.setFromQuaternion(wc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mn.DEFAULT_ORDER="XYZ";var gs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},df=0,Ec=new P,ts=new $n,qn=new ae,Wr=new P,Hs=new P,pf=new P,mf=new $n,Cc=new P(1,0,0),Tc=new P(0,1,0),Ic=new P(0,0,1),Rc={type:"added"},gf={type:"removed"},es={type:"childadded",child:null},el={type:"childremoved",child:null},Ee=class i extends jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:df++}),this.uuid=Si(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new P,e=new Mn,n=new $n,s=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ae},normalMatrix:{value:new ie}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ts.setFromAxisAngle(t,e),this.quaternion.multiply(ts),this}rotateOnWorldAxis(t,e){return ts.setFromAxisAngle(t,e),this.quaternion.premultiply(ts),this}rotateX(t){return this.rotateOnAxis(Cc,t)}rotateY(t){return this.rotateOnAxis(Tc,t)}rotateZ(t){return this.rotateOnAxis(Ic,t)}translateOnAxis(t,e){return Ec.copy(t).applyQuaternion(this.quaternion),this.position.add(Ec.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Cc,t)}translateY(t){return this.translateOnAxis(Tc,t)}translateZ(t){return this.translateOnAxis(Ic,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(qn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Wr.copy(t):Wr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Hs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qn.lookAt(Hs,Wr,this.up):qn.lookAt(Wr,Hs,this.up),this.quaternion.setFromRotationMatrix(qn),s&&(qn.extractRotation(s.matrixWorld),ts.setFromRotationMatrix(qn),this.quaternion.premultiply(ts.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Rc),es.child=t,this.dispatchEvent(es),es.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(gf),el.child=t,this.dispatchEvent(el),el.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),qn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),qn.multiply(t.parent.matrixWorld)),t.applyMatrix4(qn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Rc),es.child=t,this.dispatchEvent(es),es.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hs,t,pf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hs,mf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ee.DEFAULT_UP=new P(0,1,0);Ee.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ee.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var In=new P,Jn=new P,nl=new P,Kn=new P,ns=new P,is=new P,Dc=new P,il=new P,sl=new P,rl=new P,ol=new ce,al=new ce,ll=new ce,fi=class i{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),In.subVectors(t,e),s.cross(In);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){In.subVectors(s,e),Jn.subVectors(n,e),nl.subVectors(t,e);let o=In.dot(In),a=In.dot(Jn),c=In.dot(nl),l=Jn.dot(Jn),h=Jn.dot(nl),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Kn)===null?!1:Kn.x>=0&&Kn.y>=0&&Kn.x+Kn.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Kn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Kn.x),c.addScaledVector(o,Kn.y),c.addScaledVector(a,Kn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return ol.setScalar(0),al.setScalar(0),ll.setScalar(0),ol.fromBufferAttribute(t,e),al.fromBufferAttribute(t,n),ll.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ol,r.x),o.addScaledVector(al,r.y),o.addScaledVector(ll,r.z),o}static isFrontFacing(t,e,n,s){return In.subVectors(n,e),Jn.subVectors(t,e),In.cross(Jn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return In.subVectors(this.c,this.b),Jn.subVectors(this.a,this.b),In.cross(Jn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;ns.subVectors(s,n),is.subVectors(r,n),il.subVectors(t,n);let c=ns.dot(il),l=is.dot(il);if(c<=0&&l<=0)return e.copy(n);sl.subVectors(t,s);let h=ns.dot(sl),u=is.dot(sl);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(ns,o);rl.subVectors(t,r);let f=ns.dot(rl),g=is.dot(rl);if(g>=0&&f<=g)return e.copy(r);let x=f*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(is,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Dc.subVectors(r,s),a=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(Dc,a);let p=1/(m+x+d);return o=x*p,a=d*p,e.copy(n).addScaledVector(ns,o).addScaledVector(is,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Wh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hi={h:0,s:0,l:0},Yr={h:0,s:0,l:0};function cl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Xt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ie){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,ue.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ue.workingColorSpace){if(t=Kl(t,1),e=oe(e,0,1),n=oe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=cl(o,r,t+1/3),this.g=cl(o,r,t),this.b=cl(o,r,t-1/3)}return ue.colorSpaceToWorking(this,s),this}setStyle(t,e=Ie){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ie){let n=Wh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Zn(t.r),this.g=Zn(t.g),this.b=Zn(t.b),this}copyLinearToSRGB(t){return this.r=hs(t.r),this.g=hs(t.g),this.b=hs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ie){return ue.workingToColorSpace(Ve.copy(this),t),Math.round(oe(Ve.r*255,0,255))*65536+Math.round(oe(Ve.g*255,0,255))*256+Math.round(oe(Ve.b*255,0,255))}getHexString(t=Ie){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.workingToColorSpace(Ve.copy(this),e);let n=Ve.r,s=Ve.g,r=Ve.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ue.workingColorSpace){return ue.workingToColorSpace(Ve.copy(this),e),t.r=Ve.r,t.g=Ve.g,t.b=Ve.b,t}getStyle(t=Ie){ue.workingToColorSpace(Ve.copy(this),t);let e=Ve.r,n=Ve.g,s=Ve.b;return t!==Ie?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(hi),this.setHSL(hi.h+t,hi.s+e,hi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(hi),t.getHSL(Yr);let n=Xs(hi.h,Yr.h,e),s=Xs(hi.s,Yr.s,e),r=Xs(hi.l,Yr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ve=new Xt;Xt.NAMES=Wh;var xf=0,Pn=class extends jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xf++}),this.uuid=Si(),this.name="",this.type="Material",this.blending=Ri,this.side=Qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=uo,this.blendDst=fo,this.blendEquation=pi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=Di,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ti,this.stencilZFail=Ti,this.stencilZPass=Ti,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ri&&(n.blending=this.blending),this.side!==Qn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==uo&&(n.blendSrc=this.blendSrc),this.blendDst!==fo&&(n.blendDst=this.blendDst),this.blendEquation!==pi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Di&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==bl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ti&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ti&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ti&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},He=class extends Pn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=Qo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ce=new P,Xr=new St,_f=0,he=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_f++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=wl,this.updateRanges=[],this.gpuType=je,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Xr.fromBufferAttribute(this,e),Xr.applyMatrix3(t),this.setXY(e,Xr.x,Xr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix3(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix4(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyNormalMatrix(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.transformDirection(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=cs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Je(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=cs(e,this.array)),e}setX(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=cs(e,this.array)),e}setY(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=cs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=cs(e,this.array)),e}setW(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Je(e,this.array),n=Je(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Je(e,this.array),n=Je(n,this.array),s=Je(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Je(e,this.array),n=Je(n,this.array),s=Je(s,this.array),r=Je(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==wl&&(t.usage=this.usage),t}};var $s=class extends he{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var tr=class extends he{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var pe=class extends he{constructor(t,e,n){super(new Float32Array(t),e,n)}},yf=0,yn=new ae,hl=new Ee,ss=new P,rn=new Dn,Gs=new Dn,Le=new P,Me=class i extends jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=Si(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Zl(t)?tr:$s)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ie().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return yn.makeRotationFromQuaternion(t),this.applyMatrix4(yn),this}rotateX(t){return yn.makeRotationX(t),this.applyMatrix4(yn),this}rotateY(t){return yn.makeRotationY(t),this.applyMatrix4(yn),this}rotateZ(t){return yn.makeRotationZ(t),this.applyMatrix4(yn),this}translate(t,e,n){return yn.makeTranslation(t,e,n),this.applyMatrix4(yn),this}scale(t,e,n){return yn.makeScale(t,e,n),this.applyMatrix4(yn),this}lookAt(t){return hl.lookAt(t),hl.updateMatrix(),this.applyMatrix4(hl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ss).negate(),this.translate(ss.x,ss.y,ss.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new pe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];rn.setFromBufferAttribute(r),this.morphTargetsRelative?(Le.addVectors(this.boundingBox.min,rn.min),this.boundingBox.expandByPoint(Le),Le.addVectors(this.boundingBox.max,rn.max),this.boundingBox.expandByPoint(Le)):(this.boundingBox.expandByPoint(rn.min),this.boundingBox.expandByPoint(rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let n=this.boundingSphere.center;if(rn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Gs.setFromBufferAttribute(a),this.morphTargetsRelative?(Le.addVectors(rn.min,Gs.min),rn.expandByPoint(Le),Le.addVectors(rn.max,Gs.max),rn.expandByPoint(Le)):(rn.expandByPoint(Gs.min),rn.expandByPoint(Gs.max))}rn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Le.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Le));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Le.fromBufferAttribute(a,l),c&&(ss.fromBufferAttribute(t,l),Le.add(ss)),s=Math.max(s,n.distanceToSquared(Le))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new he(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let E=0;E<n.count;E++)a[E]=new P,c[E]=new P;let l=new P,h=new P,u=new P,d=new St,f=new St,g=new St,x=new P,m=new P;function p(E,M,y){l.fromBufferAttribute(n,E),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,y),d.fromBufferAttribute(r,E),f.fromBufferAttribute(r,M),g.fromBufferAttribute(r,y),h.sub(l),u.sub(l),f.sub(d),g.sub(d);let R=1/(f.x*g.y-g.x*f.y);isFinite(R)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(R),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(R),a[E].add(x),a[M].add(x),a[y].add(x),c[E].add(m),c[M].add(m),c[y].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let E=0,M=S.length;E<M;++E){let y=S[E],R=y.start,L=y.count;for(let k=R,X=R+L;k<X;k+=3)p(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let A=new P,_=new P,T=new P,C=new P;function B(E){T.fromBufferAttribute(s,E),C.copy(T);let M=a[E];A.copy(M),A.sub(T.multiplyScalar(T.dot(M))).normalize(),_.crossVectors(C,M);let R=_.dot(c[E])<0?-1:1;o.setXYZW(E,A.x,A.y,A.z,R)}for(let E=0,M=S.length;E<M;++E){let y=S[E],R=y.start,L=y.count;for(let k=R,X=R+L;k<X;k+=3)B(t.getX(k+0)),B(t.getX(k+1)),B(t.getX(k+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new he(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new P,r=new P,o=new P,a=new P,c=new P,l=new P,h=new P,u=new P;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Le.fromBufferAttribute(t,e),Le.normalize(),t.setXYZ(e,Le.x,Le.y,Le.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new he(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bc=new ae,Ei=new Pi,qr=new Bn,Pc=new P,Jr=new P,Kr=new P,Zr=new P,ul=new P,Qr=new P,Lc=new P,jr=new P,le=class extends Ee{constructor(t=new Me,e=new He){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Qr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(ul.fromBufferAttribute(u,t),o?Qr.addScaledVector(ul,h):Qr.addScaledVector(ul.sub(e),h))}e.add(Qr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qr.copy(n.boundingSphere),qr.applyMatrix4(r),Ei.copy(t.ray).recast(t.near),!(qr.containsPoint(Ei.origin)===!1&&(Ei.intersectSphere(qr,Pc)===null||Ei.origin.distanceToSquared(Pc)>(t.far-t.near)**2))&&(Bc.copy(r).invert(),Ei.copy(t.ray).applyMatrix4(Bc),!(n.boundingBox!==null&&Ei.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ei)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],S=Math.max(m.start,f.start),A=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=S,T=A;_<T;_+=3){let C=a.getX(_),B=a.getX(_+1),E=a.getX(_+2);s=$r(this,p,t,n,l,h,u,C,B,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let S=a.getX(m),A=a.getX(m+1),_=a.getX(m+2);s=$r(this,o,t,n,l,h,u,S,A,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],S=Math.max(m.start,f.start),A=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let _=S,T=A;_<T;_+=3){let C=_,B=_+1,E=_+2;s=$r(this,p,t,n,l,h,u,C,B,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let S=m,A=m+1,_=m+2;s=$r(this,o,t,n,l,h,u,S,A,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function vf(i,t,e,n,s,r,o,a){let c;if(t.side===Ge?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Qn,a),c===null)return null;jr.copy(a),jr.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(jr);return l<e.near||l>e.far?null:{distance:l,point:jr.clone(),object:i}}function $r(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Jr),i.getVertexPosition(c,Kr),i.getVertexPosition(l,Zr);let h=vf(i,t,e,n,Jr,Kr,Zr,Lc);if(h){let u=new P;fi.getBarycoord(Lc,Jr,Kr,Zr,u),s&&(h.uv=fi.getInterpolatedAttribute(s,a,c,l,u,new St)),r&&(h.uv1=fi.getInterpolatedAttribute(r,a,c,l,u,new St)),o&&(h.normal=fi.getInterpolatedAttribute(o,a,c,l,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new P,materialIndex:0};fi.getNormal(Jr,Kr,Zr,d.normal),h.face=d,h.barycoord=u}return h}var an=class i extends Me{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new pe(l,3)),this.setAttribute("normal",new pe(h,3)),this.setAttribute("uv",new pe(u,2));function g(x,m,p,S,A,_,T,C,B,E,M){let y=_/B,R=T/E,L=_/2,k=T/2,X=C/2,Y=B+1,q=E+1,ot=0,J=0,ut=new P;for(let mt=0;mt<q;mt++){let yt=mt*R-k;for(let zt=0;zt<Y;zt++){let qt=zt*y-L;ut[x]=qt*S,ut[m]=yt*A,ut[p]=X,l.push(ut.x,ut.y,ut.z),ut[x]=0,ut[m]=0,ut[p]=C>0?1:-1,h.push(ut.x,ut.y,ut.z),u.push(zt/B),u.push(1-mt/E),ot+=1}}for(let mt=0;mt<E;mt++)for(let yt=0;yt<B;yt++){let zt=d+yt+Y*mt,qt=d+yt+Y*(mt+1),$t=d+(yt+1)+Y*(mt+1),Qt=d+(yt+1)+Y*mt;c.push(zt,qt,Qt),c.push(qt,$t,Qt),J+=6}a.addGroup(f,J,M),f+=J,d+=ot}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ki(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ye(i){let t={};for(let e=0;e<i.length;e++){let n=ki(i[e]);for(let s in n)t[s]=n[s]}return t}function Mf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ql(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}var Yh={clone:ki,merge:Ye},Sf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Af=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,we=class extends Pn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sf,this.fragmentShader=Af,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ki(t.uniforms),this.uniformsGroups=Mf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},er=class extends Ee{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=Rn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ui=new P,Fc=new St,Nc=new St,Oe=class extends er{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=fs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ys*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return fs*2*Math.atan(Math.tan(Ys*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ui.x,ui.y).multiplyScalar(-t/ui.z),ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ui.x,ui.y).multiplyScalar(-t/ui.z)}getViewSize(t,e){return this.getViewBounds(t,Fc,Nc),e.subVectors(Nc,Fc)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ys*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},rs=-90,os=1,yo=class extends Ee{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Oe(rs,os,t,e);s.layers=this.layers,this.add(s);let r=new Oe(rs,os,t,e);r.layers=this.layers,this.add(r);let o=new Oe(rs,os,t,e);o.layers=this.layers,this.add(o);let a=new Oe(rs,os,t,e);a.layers=this.layers,this.add(a);let c=new Oe(rs,os,t,e);c.layers=this.layers,this.add(c);let l=new Oe(rs,os,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Rn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Qs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},nr=class extends We{constructor(t=[],e=Gi,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},vo=class extends On{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new nr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new an(5,5,5),r=new we({name:"CubemapFromEquirect",uniforms:ki(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ge,blending:Nn});r.uniforms.tEquirect.value=e;let o=new le(s,r),a=e.minFilter;return e.minFilter===zn&&(e.minFilter=on),new yo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Re=class extends Ee{constructor(){super(),this.isGroup=!0,this.type="Group"}},bf={type:"move"},xs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Re,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Re,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Re,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(bf)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Re;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var ir=class extends Ee{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentIntensity=1,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Uc=new P,Oc=new ce,Hc=new ce,wf=new P,Gc=new ae,to=new P,fl=new Bn,zc=new ae,dl=new Pi,Li=class extends le{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=vl,this.bindMatrix=new ae,this.bindMatrixInverse=new ae,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Dn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,to),this.boundingBox.expandByPoint(to)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Bn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,to),this.boundingSphere.expandByPoint(to)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fl.copy(this.boundingSphere),fl.applyMatrix4(s),t.ray.intersectsSphere(fl)!==!1&&(zc.copy(s).invert(),dl.copy(t.ray).applyMatrix4(zc),!(this.boundingBox!==null&&dl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,dl)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ce,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===vl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Rh?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Oc.fromBufferAttribute(s.attributes.skinIndex,t),Hc.fromBufferAttribute(s.attributes.skinWeight,t),Uc.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=Hc.getComponent(r);if(o!==0){let a=Oc.getComponent(r);Gc.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(wf.copy(Uc).applyMatrix4(Gc),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},Mo=class extends Ee{constructor(){super(),this.isBone=!0,this.type="Bone"}},Fi=class extends We{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Ze,h=Ze,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},kc=new ae,Ef=new ae,sr=class i{constructor(t=[],e=[]){this.uuid=Si(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ae)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new ae;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:Ef;kc.multiplyMatrices(a,e[r]),kc.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Fi(e,t,t,un,je);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Mo),this.bones.push(o),this.boneInverses.push(new ae().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},gi=class extends he{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},as=new ae,Vc=new ae,eo=[],Wc=new Dn,Cf=new ae,zs=new le,ks=new Bn,xi=class extends le{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new gi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Cf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Dn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,as),Wc.copy(t.boundingBox).applyMatrix4(as),this.boundingBox.union(Wc)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,as),ks.copy(t.boundingSphere).applyMatrix4(as),this.boundingSphere.union(ks)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(zs.geometry=this.geometry,zs.material=this.material,zs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ks.copy(this.boundingSphere),ks.applyMatrix4(n),t.ray.intersectsSphere(ks)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,as),Vc.multiplyMatrices(n,as),zs.matrixWorld=Vc,zs.raycast(t,eo);for(let o=0,a=eo.length;o<a;o++){let c=eo[o];c.instanceId=r,c.object=this,e.push(c)}eo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new gi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Fi(new Float32Array(s*this.count),s,this.count,sa,je));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},pl=new P,Tf=new P,If=new ie,vn=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=pl.subVectors(n,e).cross(Tf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(pl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||If.getNormalMatrix(t),s=this.coplanarPoint(pl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ci=new Bn,Rf=new St(.5,.5),no=new P,_s=class{constructor(t=new vn,e=new vn,n=new vn,s=new vn,r=new vn,o=new vn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Rn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],x=r[9],m=r[10],p=r[11],S=r[12],A=r[13],_=r[14],T=r[15];if(s[0].setComponents(l-o,f-h,p-g,T-S).normalize(),s[1].setComponents(l+o,f+h,p+g,T+S).normalize(),s[2].setComponents(l+a,f+u,p+x,T+A).normalize(),s[3].setComponents(l-a,f-u,p-x,T-A).normalize(),n)s[4].setComponents(c,d,m,_).normalize(),s[5].setComponents(l-c,f-d,p-m,T-_).normalize();else if(s[4].setComponents(l-c,f-d,p-m,T-_).normalize(),e===Rn)s[5].setComponents(l+c,f+d,p+m,T+_).normalize();else if(e===Qs)s[5].setComponents(c,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ci.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ci.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ci)}intersectsSprite(t){Ci.center.set(0,0,0);let e=Rf.distanceTo(t.center);return Ci.radius=.7071067811865476+e,Ci.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ci)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(no.x=s.normal.x>0?t.max.x:t.min.x,no.y=s.normal.y>0?t.max.y:t.min.y,no.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(no)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var So=class extends Pn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Yc=new ae,El=new Pi,io=new Bn,so=new P,rr=class extends Ee{constructor(t=new Me,e=new So){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),io.copy(n.boundingSphere),io.applyMatrix4(s),io.radius+=r,t.ray.intersectsSphere(io)===!1)return;Yc.copy(s).invert(),El.copy(t.ray).applyMatrix4(Yc);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=d,x=f;g<x;g++){let m=l.getX(g);so.fromBufferAttribute(u,m),Xc(so,m,c,s,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,x=f;g<x;g++)so.fromBufferAttribute(u,g),Xc(so,g,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Xc(i,t,e,n,s,r,o){let a=El.distanceSqToPoint(i);if(a<e){let c=new P;El.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Hn=class extends We{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},or=class extends We{constructor(t,e,n=Mi,s,r,o,a=Ze,c=Ze,l,h=us,u=1){if(h!==us&&h!==Ts)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ms(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ar=class extends We{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ti=class i extends Me{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],h=e/2,u=Math.PI/2*t,d=e,f=2*u+d,g=n*2+r,x=s+1,m=new P,p=new P;for(let S=0;S<=g;S++){let A=0,_=0,T=0,C=0;if(S<=n){let M=S/n,y=M*Math.PI/2;_=-h-t*Math.cos(y),T=t*Math.sin(y),C=-t*Math.cos(y),A=M*u}else if(S<=n+r){let M=(S-n)/r;_=-h+M*e,T=t,C=0,A=u+M*d}else{let M=(S-n-r)/n,y=M*Math.PI/2;_=h+t*Math.sin(y),T=t*Math.cos(y),C=t*Math.sin(y),A=u+d+M*u}let B=Math.max(0,Math.min(1,A/f)),E=0;S===0?E=.5/s:S===g&&(E=-.5/s);for(let M=0;M<=s;M++){let y=M/s,R=y*Math.PI*2,L=Math.sin(R),k=Math.cos(R);p.x=-T*k,p.y=_,p.z=T*L,a.push(p.x,p.y,p.z),m.set(-T*k,C,T*L),m.normalize(),c.push(m.x,m.y,m.z),l.push(y+E,B)}if(S>0){let M=(S-1)*x;for(let y=0;y<s;y++){let R=M+y,L=M+y+1,k=S*x+y,X=S*x+y+1;o.push(R,L,k),o.push(L,X,k)}}}this.setIndex(o),this.setAttribute("position",new pe(a,3)),this.setAttribute("normal",new pe(c,3)),this.setAttribute("uv",new pe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},ys=class i extends Me{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new P,h=new St;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new pe(o,3)),this.setAttribute("normal",new pe(a,3)),this.setAttribute("uv",new pe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Sn=class i extends Me{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,x=[],m=n/2,p=0;S(),o===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new pe(u,3)),this.setAttribute("normal",new pe(d,3)),this.setAttribute("uv",new pe(f,2));function S(){let _=new P,T=new P,C=0,B=(e-t)/n;for(let E=0;E<=r;E++){let M=[],y=E/r,R=y*(e-t)+t;for(let L=0;L<=s;L++){let k=L/s,X=k*c+a,Y=Math.sin(X),q=Math.cos(X);T.x=R*Y,T.y=-y*n+m,T.z=R*q,u.push(T.x,T.y,T.z),_.set(Y,B,q).normalize(),d.push(_.x,_.y,_.z),f.push(k,1-y),M.push(g++)}x.push(M)}for(let E=0;E<s;E++)for(let M=0;M<r;M++){let y=x[M][E],R=x[M+1][E],L=x[M+1][E+1],k=x[M][E+1];(t>0||M!==0)&&(h.push(y,R,k),C+=3),(e>0||M!==r-1)&&(h.push(R,L,k),C+=3)}l.addGroup(p,C,0),p+=C}function A(_){let T=g,C=new St,B=new P,E=0,M=_===!0?t:e,y=_===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,m*y,0),d.push(0,y,0),f.push(.5,.5),g++;let R=g;for(let L=0;L<=s;L++){let X=L/s*c+a,Y=Math.cos(X),q=Math.sin(X);B.x=M*q,B.y=m*y,B.z=M*Y,u.push(B.x,B.y,B.z),d.push(0,y,0),C.x=Y*.5+.5,C.y=q*.5*y+.5,f.push(C.x,C.y),g++}for(let L=0;L<s;L++){let k=T+L,X=R+L;_===!0?h.push(X,X+1,k):h.push(X+1,X,k),E+=3}l.addGroup(p,E,_===!0?1:2),p+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ao=class i extends Me{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new pe(r,3)),this.setAttribute("normal",new pe(r.slice(),3)),this.setAttribute("uv",new pe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){let A=new P,_=new P,T=new P;for(let C=0;C<e.length;C+=3)f(e[C+0],A),f(e[C+1],_),f(e[C+2],T),c(A,_,T,S)}function c(S,A,_,T){let C=T+1,B=[];for(let E=0;E<=C;E++){B[E]=[];let M=S.clone().lerp(_,E/C),y=A.clone().lerp(_,E/C),R=C-E;for(let L=0;L<=R;L++)L===0&&E===C?B[E][L]=M:B[E][L]=M.clone().lerp(y,L/R)}for(let E=0;E<C;E++)for(let M=0;M<2*(C-E)-1;M++){let y=Math.floor(M/2);M%2===0?(d(B[E][y+1]),d(B[E+1][y]),d(B[E][y])):(d(B[E][y+1]),d(B[E+1][y+1]),d(B[E+1][y]))}}function l(S){let A=new P;for(let _=0;_<r.length;_+=3)A.x=r[_+0],A.y=r[_+1],A.z=r[_+2],A.normalize().multiplyScalar(S),r[_+0]=A.x,r[_+1]=A.y,r[_+2]=A.z}function h(){let S=new P;for(let A=0;A<r.length;A+=3){S.x=r[A+0],S.y=r[A+1],S.z=r[A+2];let _=m(S)/2/Math.PI+.5,T=p(S)/Math.PI+.5;o.push(_,1-T)}g(),u()}function u(){for(let S=0;S<o.length;S+=6){let A=o[S+0],_=o[S+2],T=o[S+4],C=Math.max(A,_,T),B=Math.min(A,_,T);C>.9&&B<.1&&(A<.2&&(o[S+0]+=1),_<.2&&(o[S+2]+=1),T<.2&&(o[S+4]+=1))}}function d(S){r.push(S.x,S.y,S.z)}function f(S,A){let _=S*3;A.x=t[_+0],A.y=t[_+1],A.z=t[_+2]}function g(){let S=new P,A=new P,_=new P,T=new P,C=new St,B=new St,E=new St;for(let M=0,y=0;M<r.length;M+=9,y+=6){S.set(r[M+0],r[M+1],r[M+2]),A.set(r[M+3],r[M+4],r[M+5]),_.set(r[M+6],r[M+7],r[M+8]),C.set(o[y+0],o[y+1]),B.set(o[y+2],o[y+3]),E.set(o[y+4],o[y+5]),T.copy(S).add(A).add(_).divideScalar(3);let R=m(T);x(C,y+0,S,R),x(B,y+2,A,R),x(E,y+4,_,R)}}function x(S,A,_,T){T<0&&S.x===1&&(o[A]=S.x-1),_.x===0&&_.z===0&&(o[A]=T/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var ln=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new St:new P);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new P,s=[],r=[],o=[],a=new P,c=new ae;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new P)}r[0]=new P,o[0]=new P;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(oe(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(oe(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},vs=class extends ln{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new St){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},bo=class extends vs{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function jl(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var ro=new P,ml=new jl,gl=new jl,xl=new jl,wo=class extends ln{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new P){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(ro.subVectors(s[0],s[1]).add(s[0]),l=ro);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ro.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ro),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),ml.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,x,m),gl.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,x,m),xl.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(ml.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),gl.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),xl.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(ml.calc(c),gl.calc(c),xl.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function qc(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function Df(i,t){let e=1-i;return e*e*t}function Bf(i,t){return 2*(1-i)*i*t}function Pf(i,t){return i*i*t}function qs(i,t,e,n){return Df(i,t)+Bf(i,e)+Pf(i,n)}function Lf(i,t){let e=1-i;return e*e*e*t}function Ff(i,t){let e=1-i;return 3*e*e*i*t}function Nf(i,t){return 3*(1-i)*i*i*t}function Uf(i,t){return i*i*i*t}function Js(i,t,e,n,s){return Lf(i,t)+Ff(i,e)+Nf(i,n)+Uf(i,s)}var lr=class extends ln{constructor(t=new St,e=new St,n=new St,s=new St){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new St){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Js(t,s.x,r.x,o.x,a.x),Js(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Eo=class extends ln{constructor(t=new P,e=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new P){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Js(t,s.x,r.x,o.x,a.x),Js(t,s.y,r.y,o.y,a.y),Js(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},cr=class extends ln{constructor(t=new St,e=new St){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new St){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new St){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Co=class extends ln{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},hr=class extends ln{constructor(t=new St,e=new St,n=new St){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new St){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(qs(t,s.x,r.x,o.x),qs(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},To=class extends ln{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(qs(t,s.x,r.x,o.x),qs(t,s.y,r.y,o.y),qs(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ur=class extends ln{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new St){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(qc(a,c.x,l.x,h.x,u.x),qc(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new St().fromArray(s))}return this}},Cl=Object.freeze({__proto__:null,ArcCurve:bo,CatmullRomCurve3:wo,CubicBezierCurve:lr,CubicBezierCurve3:Eo,EllipseCurve:vs,LineCurve:cr,LineCurve3:Co,QuadraticBezierCurve:hr,QuadraticBezierCurve3:To,SplineCurve:ur}),Io=class extends ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Cl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Cl[s.type]().fromJSON(s))}return this}},fr=class extends Io{constructor(t){super(),this.type="Path",this.currentPoint=new St,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new cr(this.currentPoint.clone(),new St(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new hr(this.currentPoint.clone(),new St(t,e),new St(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new lr(this.currentPoint.clone(),new St(t,e),new St(n,s),new St(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ur(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new vs(t,e,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ms=class extends fr{constructor(t){super(t),this.uuid=Si(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new fr().fromJSON(s))}return this}};function Of(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Xh(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Vf(i,t,r,e)),i.length>80*e){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let d=e;d<s;d+=e){let f=i[d],g=i[d+1];f<a&&(a=f),g<c&&(c=g),f>h&&(h=f),g>u&&(u=g)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return dr(r,o,e,a,c,l,0),o}function Xh(i,t,e,n,s){let r;if(s===td(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Jc(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Jc(o/n|0,i[o],i[o+1],r);return r&&Ss(r,r.next)&&(mr(r),r=r.next),r}function Ni(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ss(e,e.next)||be(e.prev,e,e.next)===0)){if(mr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function dr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Jf(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Gf(i,n,s,r):Hf(i)){t.push(c.i,i.i,l.i),mr(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=zf(Ni(i),t),dr(i,t,e,n,s,r,2)):o===2&&kf(i,t,e,n,s,r):dr(Ni(i),t,e,n,s,r,1);break}}}function Hf(i){let t=i.prev,e=i,n=i.next;if(be(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(s,r,o),u=Math.min(a,c,l),d=Math.max(s,r,o),f=Math.max(a,c,l),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Ws(s,a,r,c,o,l,g.x,g.y)&&be(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Gf(i,t,e,n){let s=i.prev,r=i,o=i.next;if(be(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,c,l),g=Math.min(h,u,d),x=Math.max(a,c,l),m=Math.max(h,u,d),p=Tl(f,g,t,e,n),S=Tl(x,m,t,e,n),A=i.prevZ,_=i.nextZ;for(;A&&A.z>=p&&_&&_.z<=S;){if(A.x>=f&&A.x<=x&&A.y>=g&&A.y<=m&&A!==s&&A!==o&&Ws(a,h,c,u,l,d,A.x,A.y)&&be(A.prev,A,A.next)>=0||(A=A.prevZ,_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Ws(a,h,c,u,l,d,_.x,_.y)&&be(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;A&&A.z>=p;){if(A.x>=f&&A.x<=x&&A.y>=g&&A.y<=m&&A!==s&&A!==o&&Ws(a,h,c,u,l,d,A.x,A.y)&&be(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;_&&_.z<=S;){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Ws(a,h,c,u,l,d,_.x,_.y)&&be(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function zf(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Ss(n,s)&&Jh(n,e,e.next,s)&&pr(n,s)&&pr(s,n)&&(t.push(n.i,e.i,s.i),mr(e),mr(e.next),e=i=s),e=e.next}while(e!==i);return Ni(e)}function kf(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Qf(o,a)){let c=Kh(o,a);o=Ni(o,o.next),c=Ni(c,c.next),dr(o,t,e,n,s,r,0),dr(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Vf(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=Xh(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Zf(l))}s.sort(Wf);for(let r=0;r<s.length;r++)e=Yf(s[r],e);return e}function Wf(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Yf(i,t){let e=Xf(i,t);if(!e)return t;let n=Kh(e,i);return Ni(n,n.next),Ni(e,e.next)}function Xf(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Ss(i,e))return e;do{if(Ss(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&qh(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);pr(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&qf(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function qf(i,t){return be(i.prev,i,t.prev)<0&&be(t.next,i,i.next)<0}function Jf(i,t,e,n){let s=i;do s.z===0&&(s.z=Tl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Kf(s)}function Kf(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Tl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Zf(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function qh(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Ws(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&qh(i,t,e,n,s,r,o,a)}function Qf(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!jf(i,t)&&(pr(i,t)&&pr(t,i)&&$f(i,t)&&(be(i.prev,i,t.prev)||be(i,t.prev,t))||Ss(i,t)&&be(i.prev,i,i.next)>0&&be(t.prev,t,t.next)>0)}function be(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ss(i,t){return i.x===t.x&&i.y===t.y}function Jh(i,t,e,n){let s=ao(be(i,t,e)),r=ao(be(i,t,n)),o=ao(be(e,n,i)),a=ao(be(e,n,t));return!!(s!==r&&o!==a||s===0&&oo(i,e,t)||r===0&&oo(i,n,t)||o===0&&oo(e,i,n)||a===0&&oo(e,t,n))}function oo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ao(i){return i>0?1:i<0?-1:0}function jf(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Jh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function pr(i,t){return be(i.prev,i,i.next)<0?be(i,t,i.next)>=0&&be(i,i.prev,t)>=0:be(i,t,i.prev)<0||be(i,i.next,t)<0}function $f(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Kh(i,t){let e=Il(i.i,i.x,i.y),n=Il(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Jc(i,t,e,n){let s=Il(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function mr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Il(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function td(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Rl=class{static triangulate(t,e,n=2){return Of(t,e,n)}},Ii=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Kc(t),Zc(n,t);let o=t.length;e.forEach(Kc);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Zc(n,e[c]);let a=Rl.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Kc(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Zc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var gr=class i extends Me{constructor(t=new Ms([new St(.5,.5),new St(-.5,.5),new St(-.5,-.5),new St(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new pe(s,3)),this.setAttribute("uv",new pe(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:ed,A,_=!1,T,C,B,E;p&&(A=p.getSpacedPoints(h),_=!0,d=!1,T=p.computeFrenetFrames(h,!1),C=new P,B=new P,E=new P),d||(m=0,f=0,g=0,x=0);let M=a.extractPoints(l),y=M.shape,R=M.holes;if(!Ii.isClockWise(y)){y=y.reverse();for(let st=0,$=R.length;st<$;st++){let j=R[st];Ii.isClockWise(j)&&(R[st]=j.reverse())}}function k(st){let j=10000000000000001e-36,Q=st[0];for(let ht=1;ht<=st.length;ht++){let at=ht%st.length,gt=st[at],Wt=gt.x-Q.x,kt=gt.y-Q.y,w=Wt*Wt+kt*kt,v=Math.max(Math.abs(gt.x),Math.abs(gt.y),Math.abs(Q.x),Math.abs(Q.y)),D=j*v*v;if(w<=D){st.splice(at,1),ht--;continue}Q=gt}}k(y),R.forEach(k);let X=R.length,Y=y;for(let st=0;st<X;st++){let $=R[st];y=y.concat($)}function q(st,$,j){return $||console.error("THREE.ExtrudeGeometry: vec does not exist"),st.clone().addScaledVector($,j)}let ot=y.length;function J(st,$,j){let Q,ht,at,gt=st.x-$.x,Wt=st.y-$.y,kt=j.x-st.x,w=j.y-st.y,v=gt*gt+Wt*Wt,D=gt*w-Wt*kt;if(Math.abs(D)>Number.EPSILON){let F=Math.sqrt(v),G=Math.sqrt(kt*kt+w*w),H=$.x-Wt/F,wt=$.y+gt/F,rt=j.x-w/G,Et=j.y+kt/G,Bt=((rt-H)*w-(Et-wt)*kt)/(gt*w-Wt*kt);Q=H+gt*Bt-st.x,ht=wt+Wt*Bt-st.y;let lt=Q*Q+ht*ht;if(lt<=2)return new St(Q,ht);at=Math.sqrt(lt/2)}else{let F=!1;gt>Number.EPSILON?kt>Number.EPSILON&&(F=!0):gt<-Number.EPSILON?kt<-Number.EPSILON&&(F=!0):Math.sign(Wt)===Math.sign(w)&&(F=!0),F?(Q=-Wt,ht=gt,at=Math.sqrt(v)):(Q=gt,ht=Wt,at=Math.sqrt(v/2))}return new St(Q/at,ht/at)}let ut=[];for(let st=0,$=Y.length,j=$-1,Q=st+1;st<$;st++,j++,Q++)j===$&&(j=0),Q===$&&(Q=0),ut[st]=J(Y[st],Y[j],Y[Q]);let mt=[],yt,zt=ut.concat();for(let st=0,$=X;st<$;st++){let j=R[st];yt=[];for(let Q=0,ht=j.length,at=ht-1,gt=Q+1;Q<ht;Q++,at++,gt++)at===ht&&(at=0),gt===ht&&(gt=0),yt[Q]=J(j[Q],j[at],j[gt]);mt.push(yt),zt=zt.concat(yt)}let qt;if(m===0)qt=Ii.triangulateShape(Y,R);else{let st=[],$=[];for(let j=0;j<m;j++){let Q=j/m,ht=f*Math.cos(Q*Math.PI/2),at=g*Math.sin(Q*Math.PI/2)+x;for(let gt=0,Wt=Y.length;gt<Wt;gt++){let kt=q(Y[gt],ut[gt],at);xt(kt.x,kt.y,-ht),Q===0&&st.push(kt)}for(let gt=0,Wt=X;gt<Wt;gt++){let kt=R[gt];yt=mt[gt];let w=[];for(let v=0,D=kt.length;v<D;v++){let F=q(kt[v],yt[v],at);xt(F.x,F.y,-ht),Q===0&&w.push(F)}Q===0&&$.push(w)}}qt=Ii.triangulateShape(st,$)}let $t=qt.length,Qt=g+x;for(let st=0;st<ot;st++){let $=d?q(y[st],zt[st],Qt):y[st];_?(B.copy(T.normals[0]).multiplyScalar($.x),C.copy(T.binormals[0]).multiplyScalar($.y),E.copy(A[0]).add(B).add(C),xt(E.x,E.y,E.z)):xt($.x,$.y,0)}for(let st=1;st<=h;st++)for(let $=0;$<ot;$++){let j=d?q(y[$],zt[$],Qt):y[$];_?(B.copy(T.normals[st]).multiplyScalar(j.x),C.copy(T.binormals[st]).multiplyScalar(j.y),E.copy(A[st]).add(B).add(C),xt(E.x,E.y,E.z)):xt(j.x,j.y,u/h*st)}for(let st=m-1;st>=0;st--){let $=st/m,j=f*Math.cos($*Math.PI/2),Q=g*Math.sin($*Math.PI/2)+x;for(let ht=0,at=Y.length;ht<at;ht++){let gt=q(Y[ht],ut[ht],Q);xt(gt.x,gt.y,u+j)}for(let ht=0,at=R.length;ht<at;ht++){let gt=R[ht];yt=mt[ht];for(let Wt=0,kt=gt.length;Wt<kt;Wt++){let w=q(gt[Wt],yt[Wt],Q);_?xt(w.x,w.y+A[h-1].y,A[h-1].x+j):xt(w.x,w.y,u+j)}}}z(),K();function z(){let st=s.length/3;if(d){let $=0,j=ot*$;for(let Q=0;Q<$t;Q++){let ht=qt[Q];pt(ht[2]+j,ht[1]+j,ht[0]+j)}$=h+m*2,j=ot*$;for(let Q=0;Q<$t;Q++){let ht=qt[Q];pt(ht[0]+j,ht[1]+j,ht[2]+j)}}else{for(let $=0;$<$t;$++){let j=qt[$];pt(j[2],j[1],j[0])}for(let $=0;$<$t;$++){let j=qt[$];pt(j[0]+ot*h,j[1]+ot*h,j[2]+ot*h)}}n.addGroup(st,s.length/3-st,0)}function K(){let st=s.length/3,$=0;tt(Y,$),$+=Y.length;for(let j=0,Q=R.length;j<Q;j++){let ht=R[j];tt(ht,$),$+=ht.length}n.addGroup(st,s.length/3-st,1)}function tt(st,$){let j=st.length;for(;--j>=0;){let Q=j,ht=j-1;ht<0&&(ht=st.length-1);for(let at=0,gt=h+m*2;at<gt;at++){let Wt=ot*at,kt=ot*(at+1),w=$+Q+Wt,v=$+ht+Wt,D=$+ht+kt,F=$+Q+kt;Dt(w,v,D,F)}}}function xt(st,$,j){c.push(st),c.push($),c.push(j)}function pt(st,$,j){Jt(st),Jt($),Jt(j);let Q=s.length/3,ht=S.generateTopUV(n,s,Q-3,Q-2,Q-1);I(ht[0]),I(ht[1]),I(ht[2])}function Dt(st,$,j,Q){Jt(st),Jt($),Jt(Q),Jt($),Jt(j),Jt(Q);let ht=s.length/3,at=S.generateSideWallUV(n,s,ht-6,ht-3,ht-2,ht-1);I(at[0]),I(at[1]),I(at[3]),I(at[1]),I(at[2]),I(at[3])}function Jt(st){s.push(c[st*3+0]),s.push(c[st*3+1]),s.push(c[st*3+2])}function I(st){r.push(st.x),r.push(st.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return nd(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Cl[s.type]().fromJSON(s)),new i(n,t.options)}},ed={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new St(r,o),new St(a,c),new St(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],x=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new St(o,1-c),new St(l,1-u),new St(d,1-g),new St(x,1-p)]:[new St(a,1-c),new St(h,1-u),new St(f,1-g),new St(m,1-p)]}};function nd(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var xr=class i extends Ao{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Fe=class i extends Me{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,d=e/c,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let S=p*d-o;for(let A=0;A<l;A++){let _=A*u-r;g.push(_,-S,0),x.push(0,0,1),m.push(A/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let S=0;S<a;S++){let A=S+l*p,_=S+l*(p+1),T=S+1+l*(p+1),C=S+1+l*p;f.push(A,_,C),f.push(_,T,C)}this.setIndex(f),this.setAttribute("position",new pe(g,3)),this.setAttribute("normal",new pe(x,3)),this.setAttribute("uv",new pe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ln=class i extends Me{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new P,d=new P,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let S=[],A=p/n,_=0;p===0&&o===0?_=.5/e:p===n&&c===Math.PI&&(_=-.5/e);for(let T=0;T<=e;T++){let C=T/e;u.x=-t*Math.cos(s+C*r)*Math.sin(o+A*a),u.y=t*Math.cos(o+A*a),u.z=t*Math.sin(s+C*r)*Math.sin(o+A*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(C+_,1-A),S.push(l++)}h.push(S)}for(let p=0;p<n;p++)for(let S=0;S<e;S++){let A=h[p][S+1],_=h[p][S],T=h[p+1][S],C=h[p+1][S+1];(p!==0||o>0)&&f.push(A,_,C),(p!==n-1||c<Math.PI)&&f.push(_,T,C)}this.setIndex(f),this.setAttribute("position",new pe(g,3)),this.setAttribute("normal",new pe(x,3)),this.setAttribute("uv",new pe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var cn=class i extends Me{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new P,u=new P,d=new P;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){let x=g/s*r,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){let x=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,S=(s+1)*f+g;o.push(x,m,S),o.push(m,p,S)}this.setIndex(o),this.setAttribute("position",new pe(a,3)),this.setAttribute("normal",new pe(c,3)),this.setAttribute("uv",new pe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var _r=class extends Pn{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Xt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};var An=class extends Pn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Na,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Fn=class extends An{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new St(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return oe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Xt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Xt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Xt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var _i=class extends Pn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Na,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=Qo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ro=class extends Pn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Do=class extends Pn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function lo(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function id(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ui=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Bo=class extends Ui{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ml,endingEnd:Ml}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Sl:r=t,a=2*e-n;break;case Al:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Sl:o=t,c=2*n-e;break;case Al:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,S=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,A=(-1-f)*m+(1.5+f)*x+.5*g,_=f*m-f*x;for(let T=0;T!==a;++T)r[T]=p*o[h+T]+S*o[l+T]+A*o[c+T]+_*o[u+T];return r}},Po=class extends Ui{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},Lo=class extends Ui{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},hn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=lo(e,this.TimeBufferType),this.values=lo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:lo(t.times,Array),values:lo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Lo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Po(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Bo(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ks:e=this.InterpolantFactoryMethodDiscrete;break;case mo:e=this.InterpolantFactoryMethodLinear;break;case co:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ks;case this.InterpolantFactoryMethodLinear:return mo;case this.InterpolantFactoryMethodSmooth:return co}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&id(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===co,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[d+g]||x!==e[f+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};hn.prototype.ValueTypeName="";hn.prototype.TimeBufferType=Float32Array;hn.prototype.ValueBufferType=Float32Array;hn.prototype.DefaultInterpolation=mo;var yi=class extends hn{constructor(t,e,n){super(t,e,n)}};yi.prototype.ValueTypeName="bool";yi.prototype.ValueBufferType=Array;yi.prototype.DefaultInterpolation=Ks;yi.prototype.InterpolantFactoryMethodLinear=void 0;yi.prototype.InterpolantFactoryMethodSmooth=void 0;var Fo=class extends hn{constructor(t,e,n,s){super(t,e,n,s)}};Fo.prototype.ValueTypeName="color";var No=class extends hn{constructor(t,e,n,s){super(t,e,n,s)}};No.prototype.ValueTypeName="number";var Uo=class extends Ui{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)$n.slerpFlat(r,0,o,l-a,o,l,c);return r}},yr=class extends hn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Uo(this.times,this.values,this.getValueSize(),t)}};yr.prototype.ValueTypeName="quaternion";yr.prototype.InterpolantFactoryMethodSmooth=void 0;var vi=class extends hn{constructor(t,e,n){super(t,e,n)}};vi.prototype.ValueTypeName="string";vi.prototype.ValueBufferType=Array;vi.prototype.DefaultInterpolation=Ks;vi.prototype.InterpolantFactoryMethodLinear=void 0;vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Oo=class extends hn{constructor(t,e,n,s){super(t,e,n,s)}};Oo.prototype.ValueTypeName="vector";var ho={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Ho=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Zh=new Ho,As=class{constructor(t){this.manager=t!==void 0?t:Zh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};As.DEFAULT_MATERIAL_NAME="__DEFAULT";var ls=new WeakMap,Go=class extends As{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=ho.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=ls.get(o);u===void 0&&(u=[],ls.set(o,u)),u.push({onLoad:e,onError:s})}return o}let a=ds("img");function c(){h(),e&&e(this);let u=ls.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}ls.delete(this),r.manager.itemEnd(t)}function l(u){h(),s&&s(u),ho.remove(`image:${t}`);let d=ls.get(this)||[];for(let f=0;f<d.length;f++){let g=d[f];g.onError&&g.onError(u)}ls.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ho.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}};var vr=class extends As{constructor(t){super(t)}load(t,e,n,s){let r=new We,o=new Go(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Mr=class extends Ee{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Xt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var _l=new ae,Qc=new P,jc=new P,zo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new St(512,512),this.mapType=Un,this.map=null,this.mapPass=null,this.matrix=new ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _s,this._frameExtents=new St(1,1),this._viewportCount=1,this._viewports=[new ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Qc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Qc),jc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(jc),e.updateMatrixWorld(),_l.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_l,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(_l)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var $c=new ae,Vs=new P,yl=new P,Dl=class extends zo{constructor(){super(new Oe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new St(4,2),this._viewportCount=6,this._viewports=[new ce(2,1,1,1),new ce(0,1,1,1),new ce(3,1,1,1),new ce(1,1,1,1),new ce(3,0,1,1),new ce(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Vs.setFromMatrixPosition(t.matrixWorld),n.position.copy(Vs),yl.copy(n.position),yl.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(yl),n.updateMatrixWorld(),s.makeTranslation(-Vs.x,-Vs.y,-Vs.z),$c.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix($c,n.coordinateSystem,n.reversedDepth)}},Oi=class extends Mr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Dl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Sr=class extends er{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Bl=class extends zo{constructor(){super(new Sr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ar=class extends Mr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.target=new Ee,this.shadow=new Bl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Hi=class extends Me{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var ko=class extends Oe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var $l="\\[\\]\\.:\\/",sd=new RegExp("["+$l+"]","g"),tc="[^"+$l+"]",rd="[^"+$l.replace("\\.","")+"]",od=/((?:WC+[\/:])*)/.source.replace("WC",tc),ad=/(WCOD+)?/.source.replace("WCOD",rd),ld=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",tc),cd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",tc),hd=new RegExp("^"+od+ad+ld+cd+"$"),ud=["material","materials","bones","map"],Pl=class{constructor(t,e,n){let s=n||ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ye=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(sd,"")}static parseTrackName(t){let e=hd.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ud.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ye.Composite=Pl;ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ye.prototype.GetterByBindingType=[ye.prototype._getValue_direct,ye.prototype._getValue_array,ye.prototype._getValue_arrayElement,ye.prototype._getValue_toArray];ye.prototype.SetterByBindingTypeAndVersioning=[[ye.prototype._setValue_direct,ye.prototype._setValue_direct_setNeedsUpdate,ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_array,ye.prototype._setValue_array_setNeedsUpdate,ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_arrayElement,ye.prototype._setValue_arrayElement_setNeedsUpdate,ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_fromArray,ye.prototype._setValue_fromArray_setNeedsUpdate,ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var hx=new Float32Array(1);var th=new ae,br=class{constructor(t,e,n=0,s=1/0){this.ray=new Pi(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new gs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return th.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(th),this}intersectObject(t,e=!0,n=[]){return Ll(t,this,n,e),n.sort(eh),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Ll(t[s],this,n,e);return n.sort(eh),n}};function eh(i,t){return i.distance-t.distance}function Ll(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Ll(r[o],t,e,!0)}}function ec(i,t,e,n){let s=fd(n);switch(e){case Wl:return i*t;case sa:return i*t/s.components*s.byteLength;case ra:return i*t/s.components*s.byteLength;case Xl:return i*t*2/s.components*s.byteLength;case oa:return i*t*2/s.components*s.byteLength;case Yl:return i*t*3/s.components*s.byteLength;case un:return i*t*4/s.components*s.byteLength;case aa:return i*t*4/s.components*s.byteLength;case Cr:case Tr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ir:case Rr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ca:case ua:return Math.max(i,16)*Math.max(t,8)/4;case la:case ha:return Math.max(i,8)*Math.max(t,8)/2;case fa:case da:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ga:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case xa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case _a:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ya:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case va:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ma:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Sa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Aa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ba:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case wa:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ea:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ca:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ta:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ia:case Ra:case Da:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ba:case Pa:return Math.ceil(i/4)*Math.ceil(t/4)*8;case La:case Fa:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function fd(i){switch(i){case Un:case Gl:return{byteLength:1,components:1};case ws:case zl:case Es:return{byteLength:2,components:1};case na:case ia:return{byteLength:2,components:4};case Mi:case ea:case je:return{byteLength:4,components:1};case kl:case Vl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function vu(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function yd(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let x=u[f];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var vd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Md=`#ifdef USE_ALPHAHASH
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
#endif`,Sd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ad=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ed=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Cd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Td=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Id=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Pd=`#ifdef USE_IRIDESCENCE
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
#endif`,Ld=`#ifdef USE_BUMPMAP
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
#endif`,Fd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Nd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ud=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Od=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Gd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,zd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,kd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Vd=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Wd=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Yd=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Xd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,$d=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,tp=`#ifdef USE_ENVMAP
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
#endif`,ep=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,np=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,ip=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,op=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ap=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,up=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif`,fp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,dp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,_p=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,yp=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,vp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Mp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ap=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ep=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ip=`#if defined( USE_POINTS_UV )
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
#endif`,Rp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Pp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Lp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fp=`#ifdef USE_MORPHTARGETS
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
#endif`,Np=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Up=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Op=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Hp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,kp=`#ifdef USE_NORMALMAP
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
#endif`,Vp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Yp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Kp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Qp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$p=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,em=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,nm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,im=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,sm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,rm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,om=`#ifdef USE_SKINNING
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
#endif`,am=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lm=`#ifdef USE_SKINNING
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
#endif`,cm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,um=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,dm=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,pm=`#ifdef USE_TRANSMISSION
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
#endif`,mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_m=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ym=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vm=`uniform sampler2D t2D;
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
}`,Mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wm=`#include <common>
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
}`,Em=`#if DEPTH_PACKING == 3200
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
}`,Cm=`#define DISTANCE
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
}`,Tm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Rm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dm=`uniform float scale;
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
}`,Bm=`uniform vec3 diffuse;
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
}`,Pm=`#include <common>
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
}`,Lm=`uniform vec3 diffuse;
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
}`,Fm=`#define LAMBERT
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
}`,Nm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Um=`#define MATCAP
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
}`,Om=`#define MATCAP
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
}`,Hm=`#define NORMAL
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
}`,Gm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,zm=`#define PHONG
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
}`,km=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Vm=`#define STANDARD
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
}`,Wm=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Ym=`#define TOON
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
}`,Xm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,qm=`uniform float size;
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
}`,Jm=`uniform vec3 diffuse;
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
}`,Km=`#include <common>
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
}`,Zm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Qm=`uniform float rotation;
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
}`,jm=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:vd,alphahash_pars_fragment:Md,alphamap_fragment:Sd,alphamap_pars_fragment:Ad,alphatest_fragment:bd,alphatest_pars_fragment:wd,aomap_fragment:Ed,aomap_pars_fragment:Cd,batching_pars_vertex:Td,batching_vertex:Id,begin_vertex:Rd,beginnormal_vertex:Dd,bsdfs:Bd,iridescence_fragment:Pd,bumpmap_pars_fragment:Ld,clipping_planes_fragment:Fd,clipping_planes_pars_fragment:Nd,clipping_planes_pars_vertex:Ud,clipping_planes_vertex:Od,color_fragment:Hd,color_pars_fragment:Gd,color_pars_vertex:zd,color_vertex:kd,common:Vd,cube_uv_reflection_fragment:Wd,defaultnormal_vertex:Yd,displacementmap_pars_vertex:Xd,displacementmap_vertex:qd,emissivemap_fragment:Jd,emissivemap_pars_fragment:Kd,colorspace_fragment:Zd,colorspace_pars_fragment:Qd,envmap_fragment:jd,envmap_common_pars_fragment:$d,envmap_pars_fragment:tp,envmap_pars_vertex:ep,envmap_physical_pars_fragment:fp,envmap_vertex:np,fog_vertex:ip,fog_pars_vertex:sp,fog_fragment:rp,fog_pars_fragment:op,gradientmap_pars_fragment:ap,lightmap_pars_fragment:lp,lights_lambert_fragment:cp,lights_lambert_pars_fragment:hp,lights_pars_begin:up,lights_toon_fragment:dp,lights_toon_pars_fragment:pp,lights_phong_fragment:mp,lights_phong_pars_fragment:gp,lights_physical_fragment:xp,lights_physical_pars_fragment:_p,lights_fragment_begin:yp,lights_fragment_maps:vp,lights_fragment_end:Mp,logdepthbuf_fragment:Sp,logdepthbuf_pars_fragment:Ap,logdepthbuf_pars_vertex:bp,logdepthbuf_vertex:wp,map_fragment:Ep,map_pars_fragment:Cp,map_particle_fragment:Tp,map_particle_pars_fragment:Ip,metalnessmap_fragment:Rp,metalnessmap_pars_fragment:Dp,morphinstance_vertex:Bp,morphcolor_vertex:Pp,morphnormal_vertex:Lp,morphtarget_pars_vertex:Fp,morphtarget_vertex:Np,normal_fragment_begin:Up,normal_fragment_maps:Op,normal_pars_fragment:Hp,normal_pars_vertex:Gp,normal_vertex:zp,normalmap_pars_fragment:kp,clearcoat_normal_fragment_begin:Vp,clearcoat_normal_fragment_maps:Wp,clearcoat_pars_fragment:Yp,iridescence_pars_fragment:Xp,opaque_fragment:qp,packing:Jp,premultiplied_alpha_fragment:Kp,project_vertex:Zp,dithering_fragment:Qp,dithering_pars_fragment:jp,roughnessmap_fragment:$p,roughnessmap_pars_fragment:tm,shadowmap_pars_fragment:em,shadowmap_pars_vertex:nm,shadowmap_vertex:im,shadowmask_pars_fragment:sm,skinbase_vertex:rm,skinning_pars_vertex:om,skinning_vertex:am,skinnormal_vertex:lm,specularmap_fragment:cm,specularmap_pars_fragment:hm,tonemapping_fragment:um,tonemapping_pars_fragment:fm,transmission_fragment:dm,transmission_pars_fragment:pm,uv_pars_fragment:mm,uv_pars_vertex:gm,uv_vertex:xm,worldpos_vertex:_m,background_vert:ym,background_frag:vm,backgroundCube_vert:Mm,backgroundCube_frag:Sm,cube_vert:Am,cube_frag:bm,depth_vert:wm,depth_frag:Em,distanceRGBA_vert:Cm,distanceRGBA_frag:Tm,equirect_vert:Im,equirect_frag:Rm,linedashed_vert:Dm,linedashed_frag:Bm,meshbasic_vert:Pm,meshbasic_frag:Lm,meshlambert_vert:Fm,meshlambert_frag:Nm,meshmatcap_vert:Um,meshmatcap_frag:Om,meshnormal_vert:Hm,meshnormal_frag:Gm,meshphong_vert:zm,meshphong_frag:km,meshphysical_vert:Vm,meshphysical_frag:Wm,meshtoon_vert:Ym,meshtoon_frag:Xm,points_vert:qm,points_frag:Jm,shadow_vert:Km,shadow_frag:Zm,sprite_vert:Qm,sprite_frag:jm},Pt={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new St(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new St(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},kn={basic:{uniforms:Ye([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:Ye([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Xt(0)}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:Ye([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:Ye([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:Ye([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new Xt(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:Ye([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:Ye([Pt.points,Pt.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:Ye([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:Ye([Pt.common,Pt.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:Ye([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:Ye([Pt.sprite,Pt.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distanceRGBA:{uniforms:Ye([Pt.common,Pt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distanceRGBA_vert,fragmentShader:se.distanceRGBA_frag},shadow:{uniforms:Ye([Pt.lights,Pt.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};kn.physical={uniforms:Ye([kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new St(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new St},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new St},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};var Ua={r:0,b:0,g:0},Vi=new Mn,$m=new ae;function tg(i,t,e,n,s,r,o){let a=new Xt(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function g(A){let _=A.isScene===!0?A.background:null;return _&&_.isTexture&&(_=(A.backgroundBlurriness>0?e:t).get(_)),_}function x(A){let _=!1,T=g(A);T===null?p(a,c):T&&T.isColor&&(p(T,1),_=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(A,_){let T=g(_);T&&(T.isCubeTexture||T.mapping===wr)?(h===void 0&&(h=new le(new an(1,1,1),new we({name:"BackgroundCubeMaterial",uniforms:ki(kn.backgroundCube.uniforms),vertexShader:kn.backgroundCube.vertexShader,fragmentShader:kn.backgroundCube.fragmentShader,side:Ge,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,B,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Vi.copy(_.backgroundRotation),Vi.x*=-1,Vi.y*=-1,Vi.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Vi.y*=-1,Vi.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4($m.makeRotationFromEuler(Vi)),h.material.toneMapped=ue.getTransfer(T.colorSpace)!==ge,(u!==T||d!==T.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=T,d=T.version,f=i.toneMapping),h.layers.enableAll(),A.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new le(new Fe(2,2),new we({name:"BackgroundMaterial",uniforms:ki(kn.background.uniforms),vertexShader:kn.background.vertexShader,fragmentShader:kn.background.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ue.getTransfer(T.colorSpace)!==ge,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||d!==T.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=T,d=T.version,f=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function p(A,_){A.getRGB(Ua,Ql(i)),n.buffers.color.setClear(Ua.r,Ua.g,Ua.b,_,o)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(A,_=1){a.set(A),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(A){c=A,p(a,c)},render:x,addToRenderList:m,dispose:S}}function eg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(y,R,L,k,X){let Y=!1,q=u(k,L,R);r!==q&&(r=q,l(r.object)),Y=f(y,k,L,X),Y&&g(y,k,L,X),X!==null&&t.update(X,i.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,_(y,R,L,k),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function u(y,R,L){let k=L.wireframe===!0,X=n[y.id];X===void 0&&(X={},n[y.id]=X);let Y=X[R.id];Y===void 0&&(Y={},X[R.id]=Y);let q=Y[k];return q===void 0&&(q=d(c()),Y[k]=q),q}function d(y){let R=[],L=[],k=[];for(let X=0;X<e;X++)R[X]=0,L[X]=0,k[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:L,attributeDivisors:k,object:y,attributes:{},index:null}}function f(y,R,L,k){let X=r.attributes,Y=R.attributes,q=0,ot=L.getAttributes();for(let J in ot)if(ot[J].location>=0){let mt=X[J],yt=Y[J];if(yt===void 0&&(J==="instanceMatrix"&&y.instanceMatrix&&(yt=y.instanceMatrix),J==="instanceColor"&&y.instanceColor&&(yt=y.instanceColor)),mt===void 0||mt.attribute!==yt||yt&&mt.data!==yt.data)return!0;q++}return r.attributesNum!==q||r.index!==k}function g(y,R,L,k){let X={},Y=R.attributes,q=0,ot=L.getAttributes();for(let J in ot)if(ot[J].location>=0){let mt=Y[J];mt===void 0&&(J==="instanceMatrix"&&y.instanceMatrix&&(mt=y.instanceMatrix),J==="instanceColor"&&y.instanceColor&&(mt=y.instanceColor));let yt={};yt.attribute=mt,mt&&mt.data&&(yt.data=mt.data),X[J]=yt,q++}r.attributes=X,r.attributesNum=q,r.index=k}function x(){let y=r.newAttributes;for(let R=0,L=y.length;R<L;R++)y[R]=0}function m(y){p(y,0)}function p(y,R){let L=r.newAttributes,k=r.enabledAttributes,X=r.attributeDivisors;L[y]=1,k[y]===0&&(i.enableVertexAttribArray(y),k[y]=1),X[y]!==R&&(i.vertexAttribDivisor(y,R),X[y]=R)}function S(){let y=r.newAttributes,R=r.enabledAttributes;for(let L=0,k=R.length;L<k;L++)R[L]!==y[L]&&(i.disableVertexAttribArray(L),R[L]=0)}function A(y,R,L,k,X,Y,q){q===!0?i.vertexAttribIPointer(y,R,L,X,Y):i.vertexAttribPointer(y,R,L,k,X,Y)}function _(y,R,L,k){x();let X=k.attributes,Y=L.getAttributes(),q=R.defaultAttributeValues;for(let ot in Y){let J=Y[ot];if(J.location>=0){let ut=X[ot];if(ut===void 0&&(ot==="instanceMatrix"&&y.instanceMatrix&&(ut=y.instanceMatrix),ot==="instanceColor"&&y.instanceColor&&(ut=y.instanceColor)),ut!==void 0){let mt=ut.normalized,yt=ut.itemSize,zt=t.get(ut);if(zt===void 0)continue;let qt=zt.buffer,$t=zt.type,Qt=zt.bytesPerElement,z=$t===i.INT||$t===i.UNSIGNED_INT||ut.gpuType===ea;if(ut.isInterleavedBufferAttribute){let K=ut.data,tt=K.stride,xt=ut.offset;if(K.isInstancedInterleavedBuffer){for(let pt=0;pt<J.locationSize;pt++)p(J.location+pt,K.meshPerAttribute);y.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let pt=0;pt<J.locationSize;pt++)m(J.location+pt);i.bindBuffer(i.ARRAY_BUFFER,qt);for(let pt=0;pt<J.locationSize;pt++)A(J.location+pt,yt/J.locationSize,$t,mt,tt*Qt,(xt+yt/J.locationSize*pt)*Qt,z)}else{if(ut.isInstancedBufferAttribute){for(let K=0;K<J.locationSize;K++)p(J.location+K,ut.meshPerAttribute);y.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let K=0;K<J.locationSize;K++)m(J.location+K);i.bindBuffer(i.ARRAY_BUFFER,qt);for(let K=0;K<J.locationSize;K++)A(J.location+K,yt/J.locationSize,$t,mt,yt*Qt,yt/J.locationSize*K*Qt,z)}}else if(q!==void 0){let mt=q[ot];if(mt!==void 0)switch(mt.length){case 2:i.vertexAttrib2fv(J.location,mt);break;case 3:i.vertexAttrib3fv(J.location,mt);break;case 4:i.vertexAttrib4fv(J.location,mt);break;default:i.vertexAttrib1fv(J.location,mt)}}}}S()}function T(){E();for(let y in n){let R=n[y];for(let L in R){let k=R[L];for(let X in k)h(k[X].object),delete k[X];delete R[L]}delete n[y]}}function C(y){if(n[y.id]===void 0)return;let R=n[y.id];for(let L in R){let k=R[L];for(let X in k)h(k[X].object),delete k[X];delete R[L]}delete n[y.id]}function B(y){for(let R in n){let L=n[R];if(L[y.id]===void 0)continue;let k=L[y.id];for(let X in k)h(k[X].object),delete k[X];delete L[y.id]}}function E(){M(),o=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:M,dispose:T,releaseStatesOfGeometry:C,releaseStatesOfProgram:B,initAttributes:x,enableAttribute:m,disableUnusedAttributes:S}}function ng(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function c(l,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function ig(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let B=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(B.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(B){return!(B!==un&&n.convert(B)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(B){let E=B===Es&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(B!==Un&&n.convert(B)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&B!==je&&!E)}function c(B){if(B==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";B="mediump"}return B==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:A,maxFragmentUniforms:_,vertexTextures:T,maxSamples:C}}function sg(i){let t=this,e=null,n=0,s=!1,r=!1,o=new vn,a=new ie,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let S=r?0:n,A=S*4,_=p.clippingState||null;c.value=_,_=h(g,d,A,f);for(let T=0;T!==A;++T)_[T]=e[T];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=f+x*4,S=d.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let A=0,_=f;A!==x;++A,_+=4)o.copy(u[A]).applyMatrix4(S,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function rg(i){let t=new WeakMap;function e(o,a){return a===bs?o.mapping=Gi:a===$o&&(o.mapping=zi),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===bs||a===$o)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new vo(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Rs=4,Qh=[.125,.215,.35,.446,.526,.582],Xi=20,nc=new Sr,jh=new Xt,ic=null,sc=0,rc=0,oc=!1,Yi=(1+Math.sqrt(5))/2,Is=1/Yi,$h=[new P(-Yi,Is,0),new P(Yi,Is,0),new P(-Is,0,Yi),new P(Is,0,Yi),new P(0,Yi,-Is),new P(0,Yi,Is),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],og=new P,Bs=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=og}=r;ic=this._renderer.getRenderTarget(),sc=this._renderer.getActiveCubeFace(),rc=this._renderer.getActiveMipmapLevel(),oc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=eu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ic,sc,rc),this._renderer.xr.enabled=oc,t.scissorTest=!1,Oa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Gi||t.mapping===zi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ic=this._renderer.getRenderTarget(),sc=this._renderer.getActiveCubeFace(),rc=this._renderer.getActiveMipmapLevel(),oc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:on,minFilter:on,generateMipmaps:!1,type:Es,format:un,colorSpace:Bi,depthBuffer:!1},s=tu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=tu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ag(r)),this._blurMaterial=lg(r,t,e)}return s}_compileMaterial(t){let e=new le(this._lodPlanes[0],t);this._renderer.compile(e,nc)}_sceneToCubeUV(t,e,n,s,r){let c=new Oe(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(jh),u.toneMapping=ei,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new He({name:"PMREM.Background",side:Ge,depthWrite:!1,depthTest:!1}),m=new le(new an,x),p=!1,S=t.background;S?S.isColor&&(x.color.copy(S),t.background=null,p=!0):(x.color.copy(jh),p=!0);for(let A=0;A<6;A++){let _=A%3;_===0?(c.up.set(0,l[A],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[A],r.y,r.z)):_===1?(c.up.set(0,0,l[A]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[A],r.z)):(c.up.set(0,l[A],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[A]));let T=this._cubeSize;Oa(s,_*T,A>2?T:0,T,T),u.setRenderTarget(s),p&&u.render(m,c),u.render(t,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=S}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Gi||t.mapping===zi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=nu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=eu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new le(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Oa(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,nc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=$h[(s-r-1)%$h.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new le(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Xi-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Xi;m>Xi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Xi}`);let p=[],S=0;for(let B=0;B<Xi;++B){let E=B/x,M=Math.exp(-E*E/2);p.push(M),B===0?S+=M:B<m&&(S+=2*M)}for(let B=0;B<p.length;B++)p[B]=p[B]/S;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:A}=this;d.dTheta.value=g,d.mipInt.value=A-n;let _=this._sizeLods[s],T=3*_*(s>A-Rs?s-A+Rs:0),C=4*(this._cubeSize-_);Oa(e,T,C,3*_,2*_),c.setRenderTarget(e),c.render(u,nc)}};function ag(i){let t=[],e=[],n=[],s=i,r=i-Rs+1+Qh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Rs?c=Qh[o-i+Rs-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,m=2,p=1,S=new Float32Array(x*g*f),A=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let C=0;C<f;C++){let B=C%3*2/3-1,E=C>2?0:-1,M=[B,E,0,B+2/3,E,0,B+2/3,E+1,0,B,E,0,B+2/3,E+1,0,B,E+1,0];S.set(M,x*g*C),A.set(d,m*g*C);let y=[C,C,C,C,C,C];_.set(y,p*g*C)}let T=new Me;T.setAttribute("position",new he(S,x)),T.setAttribute("uv",new he(A,m)),T.setAttribute("faceIndex",new he(_,p)),t.push(T),s>Rs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function tu(i,t,e){let n=new On(i,t,e);return n.texture.mapping=wr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Oa(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function lg(i,t,e){let n=new Float32Array(Xi),s=new P(0,1,0);return new we({name:"SphericalGaussianBlur",defines:{n:Xi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:gc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function eu(){return new we({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:gc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function nu(){return new we({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:gc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function gc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function cg(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===bs||c===$o,h=c===Gi||c===zi;if(l||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Bs(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Bs(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function hg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ps("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function ug(i,t,e,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(u){let d=u.attributes;for(let f in d)t.update(d[f],i.ARRAY_BUFFER)}function l(u){let d=[],f=u.index,g=u.attributes.position,x=0;if(f!==null){let S=f.array;x=f.version;for(let A=0,_=S.length;A<_;A+=3){let T=S[A+0],C=S[A+1],B=S[A+2];d.push(T,C,C,B,B,T)}}else if(g!==void 0){let S=g.array;x=g.version;for(let A=0,_=S.length/3-1;A<_;A+=3){let T=A+0,C=A+1,B=A+2;d.push(T,C,C,B,B,T)}}else return;let m=new(Zl(d)?tr:$s)(d,1);m.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function fg(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function l(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,g);let p=0;for(let S=0;S<g;S++)p+=f[S]*x[S];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function dg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function pg(i,t,e){let n=new WeakMap,s=new ce;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let M=function(){B.dispose(),n.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],A=0;f===!0&&(A=1),g===!0&&(A=2),x===!0&&(A=3);let _=a.attributes.position.count*A,T=1;_>t.maxTextureSize&&(T=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let C=new Float32Array(_*T*4*u),B=new js(C,_,T,u);B.type=je,B.needsUpdate=!0;let E=A*4;for(let y=0;y<u;y++){let R=m[y],L=p[y],k=S[y],X=_*T*4*y;for(let Y=0;Y<R.count;Y++){let q=Y*E;f===!0&&(s.fromBufferAttribute(R,Y),C[X+q+0]=s.x,C[X+q+1]=s.y,C[X+q+2]=s.z,C[X+q+3]=0),g===!0&&(s.fromBufferAttribute(L,Y),C[X+q+4]=s.x,C[X+q+5]=s.y,C[X+q+6]=s.z,C[X+q+7]=0),x===!0&&(s.fromBufferAttribute(k,Y),C[X+q+8]=s.x,C[X+q+9]=s.y,C[X+q+10]=s.z,C[X+q+11]=k.itemSize===4?s.w:1)}}d={count:u,texture:B,size:new St(_,T)},n.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function mg(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Mu=new We,iu=new or(1,1),Su=new js,Au=new _o,bu=new nr,su=[],ru=[],ou=new Float32Array(16),au=new Float32Array(9),lu=new Float32Array(4);function Ps(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=su[s];if(r===void 0&&(r=new Float32Array(s),su[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function De(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Be(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function za(i,t){let e=ru[t];e===void 0&&(e=new Int32Array(t),ru[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function gg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function xg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2fv(this.addr,t),Be(e,t)}}function _g(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(De(e,t))return;i.uniform3fv(this.addr,t),Be(e,t)}}function yg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4fv(this.addr,t),Be(e,t)}}function vg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Be(e,t)}else{if(De(e,n))return;lu.set(n),i.uniformMatrix2fv(this.addr,!1,lu),Be(e,n)}}function Mg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Be(e,t)}else{if(De(e,n))return;au.set(n),i.uniformMatrix3fv(this.addr,!1,au),Be(e,n)}}function Sg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Be(e,t)}else{if(De(e,n))return;ou.set(n),i.uniformMatrix4fv(this.addr,!1,ou),Be(e,n)}}function Ag(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function bg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2iv(this.addr,t),Be(e,t)}}function wg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;i.uniform3iv(this.addr,t),Be(e,t)}}function Eg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4iv(this.addr,t),Be(e,t)}}function Cg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Tg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2uiv(this.addr,t),Be(e,t)}}function Ig(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;i.uniform3uiv(this.addr,t),Be(e,t)}}function Rg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4uiv(this.addr,t),Be(e,t)}}function Dg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(iu.compareFunction=ql,r=iu):r=Mu,e.setTexture2D(t||r,s)}function Bg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Au,s)}function Pg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||bu,s)}function Lg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Su,s)}function Fg(i){switch(i){case 5126:return gg;case 35664:return xg;case 35665:return _g;case 35666:return yg;case 35674:return vg;case 35675:return Mg;case 35676:return Sg;case 5124:case 35670:return Ag;case 35667:case 35671:return bg;case 35668:case 35672:return wg;case 35669:case 35673:return Eg;case 5125:return Cg;case 36294:return Tg;case 36295:return Ig;case 36296:return Rg;case 35678:case 36198:case 36298:case 36306:case 35682:return Dg;case 35679:case 36299:case 36307:return Bg;case 35680:case 36300:case 36308:case 36293:return Pg;case 36289:case 36303:case 36311:case 36292:return Lg}}function Ng(i,t){i.uniform1fv(this.addr,t)}function Ug(i,t){let e=Ps(t,this.size,2);i.uniform2fv(this.addr,e)}function Og(i,t){let e=Ps(t,this.size,3);i.uniform3fv(this.addr,e)}function Hg(i,t){let e=Ps(t,this.size,4);i.uniform4fv(this.addr,e)}function Gg(i,t){let e=Ps(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function zg(i,t){let e=Ps(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function kg(i,t){let e=Ps(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Vg(i,t){i.uniform1iv(this.addr,t)}function Wg(i,t){i.uniform2iv(this.addr,t)}function Yg(i,t){i.uniform3iv(this.addr,t)}function Xg(i,t){i.uniform4iv(this.addr,t)}function qg(i,t){i.uniform1uiv(this.addr,t)}function Jg(i,t){i.uniform2uiv(this.addr,t)}function Kg(i,t){i.uniform3uiv(this.addr,t)}function Zg(i,t){i.uniform4uiv(this.addr,t)}function Qg(i,t,e){let n=this.cache,s=t.length,r=za(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Mu,r[o])}function jg(i,t,e){let n=this.cache,s=t.length,r=za(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Au,r[o])}function $g(i,t,e){let n=this.cache,s=t.length,r=za(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||bu,r[o])}function t0(i,t,e){let n=this.cache,s=t.length,r=za(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Su,r[o])}function e0(i){switch(i){case 5126:return Ng;case 35664:return Ug;case 35665:return Og;case 35666:return Hg;case 35674:return Gg;case 35675:return zg;case 35676:return kg;case 5124:case 35670:return Vg;case 35667:case 35671:return Wg;case 35668:case 35672:return Yg;case 35669:case 35673:return Xg;case 5125:return qg;case 36294:return Jg;case 36295:return Kg;case 36296:return Zg;case 35678:case 36198:case 36298:case 36306:case 35682:return Qg;case 35679:case 36299:case 36307:return jg;case 35680:case 36300:case 36308:case 36293:return $g;case 36289:case 36303:case 36311:case 36292:return t0}}var lc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Fg(e.type)}},cc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=e0(e.type)}},hc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},ac=/(\w+)(\])?(\[|\.)?/g;function cu(i,t){i.seq.push(t),i.map[t.id]=t}function n0(i,t,e){let n=i.name,s=n.length;for(ac.lastIndex=0;;){let r=ac.exec(n),o=ac.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){cu(e,l===void 0?new lc(a,i,t):new cc(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new hc(a),cu(e,u)),e=u}}}var Ds=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);n0(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function hu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var i0=37297,s0=0;function r0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var uu=new ie;function o0(i){ue._getMatrix(uu,ue.workingColorSpace,i);let t=`mat3( ${uu.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(i)){case Zs:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function fu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+r0(i.getShaderSource(t),a)}else return r}function a0(i,t){let e=o0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function l0(i,t){let e;switch(t){case bh:e="Linear";break;case wh:e="Reinhard";break;case Eh:e="Cineon";break;case jo:e="ACESFilmic";break;case Th:e="AgX";break;case Ih:e="Neutral";break;case Ch:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ha=new P;function c0(){ue.getLuminanceCoefficients(Ha);let i=Ha.x.toFixed(4),t=Ha.y.toFixed(4),e=Ha.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function h0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Br).join(`
`)}function u0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function f0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Br(i){return i!==""}function du(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function pu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var d0=/^[ \t]*#include +<([\w\d./]+)>/gm;function uc(i){return i.replace(d0,m0)}var p0=new Map;function m0(i,t){let e=se[t];if(e===void 0){let n=p0.get(t);if(n!==void 0)e=se[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return uc(e)}var g0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mu(i){return i.replace(g0,x0)}function x0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function gu(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function _0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Nl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Vo?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Gn&&(t="SHADOWMAP_TYPE_VSM"),t}function y0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Gi:case zi:t="ENVMAP_TYPE_CUBE";break;case wr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function v0(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case zi:t="ENVMAP_MODE_REFRACTION";break}return t}function M0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Qo:t="ENVMAP_BLENDING_MULTIPLY";break;case Sh:t="ENVMAP_BLENDING_MIX";break;case Ah:t="ENVMAP_BLENDING_ADD";break}return t}function S0(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function A0(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=_0(e),l=y0(e),h=v0(e),u=M0(e),d=S0(e),f=h0(e),g=u0(r),x=s.createProgram(),m,p,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Br).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Br).join(`
`),p.length>0&&(p+=`
`)):(m=[gu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Br).join(`
`),p=[gu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ei?"#define TONE_MAPPING":"",e.toneMapping!==ei?se.tonemapping_pars_fragment:"",e.toneMapping!==ei?l0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,a0("linearToOutputTexel",e.outputColorSpace),c0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Br).join(`
`)),o=uc(o),o=du(o,e),o=pu(o,e),a=uc(a),a=du(a,e),a=pu(a,e),o=mu(o),a=mu(a),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Jl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Jl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let A=S+m+o,_=S+p+a,T=hu(s,s.VERTEX_SHADER,A),C=hu(s,s.FRAGMENT_SHADER,_);s.attachShader(x,T),s.attachShader(x,C),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function B(R){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(x)||"",k=s.getShaderInfoLog(T)||"",X=s.getShaderInfoLog(C)||"",Y=L.trim(),q=k.trim(),ot=X.trim(),J=!0,ut=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,T,C);else{let mt=fu(s,T,"vertex"),yt=fu(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+Y+`
`+mt+`
`+yt)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(q===""||ot==="")&&(ut=!1);ut&&(R.diagnostics={runnable:J,programLog:Y,vertexShader:{log:q,prefix:m},fragmentShader:{log:ot,prefix:p}})}s.deleteShader(T),s.deleteShader(C),E=new Ds(s,x),M=f0(s,x)}let E;this.getUniforms=function(){return E===void 0&&B(this),E};let M;this.getAttributes=function(){return M===void 0&&B(this),M};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(x,i0)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=s0++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=C,this}var b0=0,fc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new dc(t),e.set(t,n)),n}},dc=class{constructor(t){this.id=b0++,this.code=t,this.usedTimes=0}};function w0(i,t,e,n,s,r,o){let a=new gs,c=new fc,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,y,R,L,k){let X=L.fog,Y=k.geometry,q=M.isMeshStandardMaterial?L.environment:null,ot=(M.isMeshStandardMaterial?e:t).get(M.envMap||q),J=ot&&ot.mapping===wr?ot.image.height:null,ut=g[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let mt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,yt=mt!==void 0?mt.length:0,zt=0;Y.morphAttributes.position!==void 0&&(zt=1),Y.morphAttributes.normal!==void 0&&(zt=2),Y.morphAttributes.color!==void 0&&(zt=3);let qt,$t,Qt,z;if(ut){let ee=kn[ut];qt=ee.vertexShader,$t=ee.fragmentShader}else qt=M.vertexShader,$t=M.fragmentShader,c.update(M),Qt=c.getVertexShaderID(M),z=c.getFragmentShaderID(M);let K=i.getRenderTarget(),tt=i.state.buffers.depth.getReversed(),xt=k.isInstancedMesh===!0,pt=k.isBatchedMesh===!0,Dt=!!M.map,Jt=!!M.matcap,I=!!ot,st=!!M.aoMap,$=!!M.lightMap,j=!!M.bumpMap,Q=!!M.normalMap,ht=!!M.displacementMap,at=!!M.emissiveMap,gt=!!M.metalnessMap,Wt=!!M.roughnessMap,kt=M.anisotropy>0,w=M.clearcoat>0,v=M.dispersion>0,D=M.iridescence>0,F=M.sheen>0,G=M.transmission>0,H=kt&&!!M.anisotropyMap,wt=w&&!!M.clearcoatMap,rt=w&&!!M.clearcoatNormalMap,Et=w&&!!M.clearcoatRoughnessMap,Bt=D&&!!M.iridescenceMap,lt=D&&!!M.iridescenceThicknessMap,It=F&&!!M.sheenColorMap,Ht=F&&!!M.sheenRoughnessMap,Ft=!!M.specularMap,vt=!!M.specularColorMap,Vt=!!M.specularIntensityMap,U=G&&!!M.transmissionMap,ft=G&&!!M.thicknessMap,et=!!M.gradientMap,At=!!M.alphaMap,dt=M.alphaTest>0,nt=!!M.alphaHash,Ot=!!M.extensions,te=ei;M.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(te=i.toneMapping);let re={shaderID:ut,shaderType:M.type,shaderName:M.name,vertexShader:qt,fragmentShader:$t,defines:M.defines,customVertexShaderID:Qt,customFragmentShaderID:z,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:pt,batchingColor:pt&&k._colorsTexture!==null,instancing:xt,instancingColor:xt&&k.instanceColor!==null,instancingMorph:xt&&k.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:K===null?i.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Bi,alphaToCoverage:!!M.alphaToCoverage,map:Dt,matcap:Jt,envMap:I,envMapMode:I&&ot.mapping,envMapCubeUVHeight:J,aoMap:st,lightMap:$,bumpMap:j,normalMap:Q,displacementMap:d&&ht,emissiveMap:at,normalMapObjectSpace:Q&&M.normalMapType===Lh,normalMapTangentSpace:Q&&M.normalMapType===Na,metalnessMap:gt,roughnessMap:Wt,anisotropy:kt,anisotropyMap:H,clearcoat:w,clearcoatMap:wt,clearcoatNormalMap:rt,clearcoatRoughnessMap:Et,dispersion:v,iridescence:D,iridescenceMap:Bt,iridescenceThicknessMap:lt,sheen:F,sheenColorMap:It,sheenRoughnessMap:Ht,specularMap:Ft,specularColorMap:vt,specularIntensityMap:Vt,transmission:G,transmissionMap:U,thicknessMap:ft,gradientMap:et,opaque:M.transparent===!1&&M.blending===Ri&&M.alphaToCoverage===!1,alphaMap:At,alphaTest:dt,alphaHash:nt,combine:M.combine,mapUv:Dt&&x(M.map.channel),aoMapUv:st&&x(M.aoMap.channel),lightMapUv:$&&x(M.lightMap.channel),bumpMapUv:j&&x(M.bumpMap.channel),normalMapUv:Q&&x(M.normalMap.channel),displacementMapUv:ht&&x(M.displacementMap.channel),emissiveMapUv:at&&x(M.emissiveMap.channel),metalnessMapUv:gt&&x(M.metalnessMap.channel),roughnessMapUv:Wt&&x(M.roughnessMap.channel),anisotropyMapUv:H&&x(M.anisotropyMap.channel),clearcoatMapUv:wt&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:rt&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Et&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Bt&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:It&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:Ht&&x(M.sheenRoughnessMap.channel),specularMapUv:Ft&&x(M.specularMap.channel),specularColorMapUv:vt&&x(M.specularColorMap.channel),specularIntensityMapUv:Vt&&x(M.specularIntensityMap.channel),transmissionMapUv:U&&x(M.transmissionMap.channel),thicknessMapUv:ft&&x(M.thicknessMap.channel),alphaMapUv:At&&x(M.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(Q||kt),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!Y.attributes.uv&&(Dt||At),fog:!!X,useFog:M.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:tt,skinning:k.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:zt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:te,decodeVideoTexture:Dt&&M.map.isVideoTexture===!0&&ue.getTransfer(M.map.colorSpace)===ge,decodeVideoTextureEmissive:at&&M.emissiveMap.isVideoTexture===!0&&ue.getTransfer(M.emissiveMap.colorSpace)===ge,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Ne,flipSided:M.side===Ge,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ot&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&M.extensions.multiDraw===!0||pt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return re.vertexUv1s=l.has(1),re.vertexUv2s=l.has(2),re.vertexUv3s=l.has(3),l.clear(),re}function p(M){let y=[];if(M.shaderID?y.push(M.shaderID):(y.push(M.customVertexShaderID),y.push(M.customFragmentShaderID)),M.defines!==void 0)for(let R in M.defines)y.push(R),y.push(M.defines[R]);return M.isRawShaderMaterial===!1&&(S(y,M),A(y,M),y.push(i.outputColorSpace)),y.push(M.customProgramCacheKey),y.join()}function S(M,y){M.push(y.precision),M.push(y.outputColorSpace),M.push(y.envMapMode),M.push(y.envMapCubeUVHeight),M.push(y.mapUv),M.push(y.alphaMapUv),M.push(y.lightMapUv),M.push(y.aoMapUv),M.push(y.bumpMapUv),M.push(y.normalMapUv),M.push(y.displacementMapUv),M.push(y.emissiveMapUv),M.push(y.metalnessMapUv),M.push(y.roughnessMapUv),M.push(y.anisotropyMapUv),M.push(y.clearcoatMapUv),M.push(y.clearcoatNormalMapUv),M.push(y.clearcoatRoughnessMapUv),M.push(y.iridescenceMapUv),M.push(y.iridescenceThicknessMapUv),M.push(y.sheenColorMapUv),M.push(y.sheenRoughnessMapUv),M.push(y.specularMapUv),M.push(y.specularColorMapUv),M.push(y.specularIntensityMapUv),M.push(y.transmissionMapUv),M.push(y.thicknessMapUv),M.push(y.combine),M.push(y.fogExp2),M.push(y.sizeAttenuation),M.push(y.morphTargetsCount),M.push(y.morphAttributeCount),M.push(y.numDirLights),M.push(y.numPointLights),M.push(y.numSpotLights),M.push(y.numSpotLightMaps),M.push(y.numHemiLights),M.push(y.numRectAreaLights),M.push(y.numDirLightShadows),M.push(y.numPointLightShadows),M.push(y.numSpotLightShadows),M.push(y.numSpotLightShadowsWithMaps),M.push(y.numLightProbes),M.push(y.shadowMapType),M.push(y.toneMapping),M.push(y.numClippingPlanes),M.push(y.numClipIntersection),M.push(y.depthPacking)}function A(M,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),M.push(a.mask)}function _(M){let y=g[M.type],R;if(y){let L=kn[y];R=Yh.clone(L.uniforms)}else R=M.uniforms;return R}function T(M,y){let R;for(let L=0,k=h.length;L<k;L++){let X=h[L];if(X.cacheKey===y){R=X,++R.usedTimes;break}}return R===void 0&&(R=new A0(i,y,M,r),h.push(R)),R}function C(M){if(--M.usedTimes===0){let y=h.indexOf(M);h[y]=h[h.length-1],h.pop(),M.destroy()}}function B(M){c.remove(M)}function E(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:T,releaseProgram:C,releaseShaderCache:B,programs:h,dispose:E}}function E0(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function C0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function xu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function _u(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,f,g,x,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function a(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function c(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,d){e.length>1&&e.sort(u||C0),n.length>1&&n.sort(d||xu),s.length>1&&s.sort(d||xu)}function h(){for(let u=t,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function T0(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new _u,i.set(n,[o])):s>=r.length?(o=new _u,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function I0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new Xt};break;case"SpotLight":e={position:new P,direction:new P,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":e={color:new Xt,position:new P,halfWidth:new P,halfHeight:new P};break}return i[t.id]=e,e}}}function R0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var D0=0;function B0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function P0(i){let t=new I0,e=R0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new P);let s=new P,r=new ae,o=new ae;function a(l){let h=0,u=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,S=0,A=0,_=0,T=0,C=0,B=0;l.sort(B0);for(let M=0,y=l.length;M<y;M++){let R=l[M],L=R.color,k=R.intensity,X=R.distance,Y=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=L.r*k,u+=L.g*k,d+=L.b*k;else if(R.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(R.sh.coefficients[q],k);B++}else if(R.isDirectionalLight){let q=t.get(R);if(q.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let ot=R.shadow,J=e.get(R);J.shadowIntensity=ot.intensity,J.shadowBias=ot.bias,J.shadowNormalBias=ot.normalBias,J.shadowRadius=ot.radius,J.shadowMapSize=ot.mapSize,n.directionalShadow[f]=J,n.directionalShadowMap[f]=Y,n.directionalShadowMatrix[f]=R.shadow.matrix,S++}n.directional[f]=q,f++}else if(R.isSpotLight){let q=t.get(R);q.position.setFromMatrixPosition(R.matrixWorld),q.color.copy(L).multiplyScalar(k),q.distance=X,q.coneCos=Math.cos(R.angle),q.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),q.decay=R.decay,n.spot[x]=q;let ot=R.shadow;if(R.map&&(n.spotLightMap[T]=R.map,T++,ot.updateMatrices(R),R.castShadow&&C++),n.spotLightMatrix[x]=ot.matrix,R.castShadow){let J=e.get(R);J.shadowIntensity=ot.intensity,J.shadowBias=ot.bias,J.shadowNormalBias=ot.normalBias,J.shadowRadius=ot.radius,J.shadowMapSize=ot.mapSize,n.spotShadow[x]=J,n.spotShadowMap[x]=Y,_++}x++}else if(R.isRectAreaLight){let q=t.get(R);q.color.copy(L).multiplyScalar(k),q.halfWidth.set(R.width*.5,0,0),q.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=q,m++}else if(R.isPointLight){let q=t.get(R);if(q.color.copy(R.color).multiplyScalar(R.intensity),q.distance=R.distance,q.decay=R.decay,R.castShadow){let ot=R.shadow,J=e.get(R);J.shadowIntensity=ot.intensity,J.shadowBias=ot.bias,J.shadowNormalBias=ot.normalBias,J.shadowRadius=ot.radius,J.shadowMapSize=ot.mapSize,J.shadowCameraNear=ot.camera.near,J.shadowCameraFar=ot.camera.far,n.pointShadow[g]=J,n.pointShadowMap[g]=Y,n.pointShadowMatrix[g]=R.shadow.matrix,A++}n.point[g]=q,g++}else if(R.isHemisphereLight){let q=t.get(R);q.skyColor.copy(R.color).multiplyScalar(k),q.groundColor.copy(R.groundColor).multiplyScalar(k),n.hemi[p]=q,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pt.LTC_FLOAT_1,n.rectAreaLTC2=Pt.LTC_FLOAT_2):(n.rectAreaLTC1=Pt.LTC_HALF_1,n.rectAreaLTC2=Pt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let E=n.hash;(E.directionalLength!==f||E.pointLength!==g||E.spotLength!==x||E.rectAreaLength!==m||E.hemiLength!==p||E.numDirectionalShadows!==S||E.numPointShadows!==A||E.numSpotShadows!==_||E.numSpotMaps!==T||E.numLightProbes!==B)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=A,n.pointShadowMap.length=A,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=A,n.spotLightMatrix.length=_+T-C,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=B,E.directionalLength=f,E.pointLength=g,E.spotLength=x,E.rectAreaLength=m,E.hemiLength=p,E.numDirectionalShadows=S,E.numPointShadows=A,E.numSpotShadows=_,E.numSpotMaps=T,E.numLightProbes=B,n.version=D0++)}function c(l,h){let u=0,d=0,f=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,S=l.length;p<S;p++){let A=l[p];if(A.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(A.isSpotLight){let _=n.spot[f];_.position.setFromMatrixPosition(A.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(A.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(A.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(A.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(A.width*.5,0,0),_.halfHeight.set(0,A.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(A.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(A.matrixWorld),_.position.applyMatrix4(m),d++}else if(A.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(A.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function yu(i){let t=new P0(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function L0(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new yu(i),t.set(s,[a])):r>=o.length?(a=new yu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var F0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,N0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function U0(i,t,e){let n=new _s,s=new St,r=new St,o=new ce,a=new Ro({depthPacking:Ph}),c=new Do,l={},h=e.maxTextureSize,u={[Qn]:Ge,[Ge]:Qn,[Ne]:Ne},d=new we({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new St},radius:{value:4}},vertexShader:F0,fragmentShader:N0}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Me;g.setAttribute("position",new he(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new le(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Nl;let p=this.type;this.render=function(C,B,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;let M=i.getRenderTarget(),y=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Nn),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let k=p!==Gn&&this.type===Gn,X=p===Gn&&this.type!==Gn;for(let Y=0,q=C.length;Y<q;Y++){let ot=C[Y],J=ot.shadow;if(J===void 0){console.warn("THREE.WebGLShadowMap:",ot,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);let ut=J.getFrameExtents();if(s.multiply(ut),r.copy(J.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ut.x),s.x=r.x*ut.x,J.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ut.y),s.y=r.y*ut.y,J.mapSize.y=r.y)),J.map===null||k===!0||X===!0){let yt=this.type!==Gn?{minFilter:Ze,magFilter:Ze}:{};J.map!==null&&J.map.dispose(),J.map=new On(s.x,s.y,yt),J.map.texture.name=ot.name+".shadowMap",J.camera.updateProjectionMatrix()}i.setRenderTarget(J.map),i.clear();let mt=J.getViewportCount();for(let yt=0;yt<mt;yt++){let zt=J.getViewport(yt);o.set(r.x*zt.x,r.y*zt.y,r.x*zt.z,r.y*zt.w),L.viewport(o),J.updateMatrices(ot,yt),n=J.getFrustum(),_(B,E,J.camera,ot,this.type)}J.isPointLightShadow!==!0&&this.type===Gn&&S(J,E),J.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(M,y,R)};function S(C,B){let E=t.update(x);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,f.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new On(s.x,s.y)),d.uniforms.shadow_pass.value=C.map.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(B,null,E,d,x,null),f.uniforms.shadow_pass.value=C.mapPass.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(B,null,E,f,x,null)}function A(C,B,E,M){let y=null,R=E.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(R!==void 0)y=R;else if(y=E.isPointLight===!0?c:a,i.localClippingEnabled&&B.clipShadows===!0&&Array.isArray(B.clippingPlanes)&&B.clippingPlanes.length!==0||B.displacementMap&&B.displacementScale!==0||B.alphaMap&&B.alphaTest>0||B.map&&B.alphaTest>0||B.alphaToCoverage===!0){let L=y.uuid,k=B.uuid,X=l[L];X===void 0&&(X={},l[L]=X);let Y=X[k];Y===void 0&&(Y=y.clone(),X[k]=Y,B.addEventListener("dispose",T)),y=Y}if(y.visible=B.visible,y.wireframe=B.wireframe,M===Gn?y.side=B.shadowSide!==null?B.shadowSide:B.side:y.side=B.shadowSide!==null?B.shadowSide:u[B.side],y.alphaMap=B.alphaMap,y.alphaTest=B.alphaToCoverage===!0?.5:B.alphaTest,y.map=B.map,y.clipShadows=B.clipShadows,y.clippingPlanes=B.clippingPlanes,y.clipIntersection=B.clipIntersection,y.displacementMap=B.displacementMap,y.displacementScale=B.displacementScale,y.displacementBias=B.displacementBias,y.wireframeLinewidth=B.wireframeLinewidth,y.linewidth=B.linewidth,E.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let L=i.properties.get(y);L.light=E}return y}function _(C,B,E,M,y){if(C.visible===!1)return;if(C.layers.test(B.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&y===Gn)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,C.matrixWorld);let k=t.update(C),X=C.material;if(Array.isArray(X)){let Y=k.groups;for(let q=0,ot=Y.length;q<ot;q++){let J=Y[q],ut=X[J.materialIndex];if(ut&&ut.visible){let mt=A(C,ut,M,y);C.onBeforeShadow(i,C,B,E,k,mt,J),i.renderBufferDirect(E,null,k,mt,C,J),C.onAfterShadow(i,C,B,E,k,mt,J)}}}else if(X.visible){let Y=A(C,X,M,y);C.onBeforeShadow(i,C,B,E,k,Y,null),i.renderBufferDirect(E,null,k,Y,C,null),C.onAfterShadow(i,C,B,E,k,Y,null)}}let L=C.children;for(let k=0,X=L.length;k<X;k++)_(L[k],B,E,M,y)}function T(C){C.target.removeEventListener("dispose",T);for(let E in l){let M=l[E],y=C.target.uuid;y in M&&(M[y].dispose(),delete M[y])}}}var O0={[Wo]:Yo,[Xo]:Ko,[qo]:Zo,[Di]:Jo,[Yo]:Wo,[Ko]:Xo,[Zo]:qo,[Jo]:Di};function H0(i,t){function e(){let U=!1,ft=new ce,et=null,At=new ce(0,0,0,0);return{setMask:function(dt){et!==dt&&!U&&(i.colorMask(dt,dt,dt,dt),et=dt)},setLocked:function(dt){U=dt},setClear:function(dt,nt,Ot,te,re){re===!0&&(dt*=te,nt*=te,Ot*=te),ft.set(dt,nt,Ot,te),At.equals(ft)===!1&&(i.clearColor(dt,nt,Ot,te),At.copy(ft))},reset:function(){U=!1,et=null,At.set(-1,0,0,0)}}}function n(){let U=!1,ft=!1,et=null,At=null,dt=null;return{setReversed:function(nt){if(ft!==nt){let Ot=t.get("EXT_clip_control");nt?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT),ft=nt;let te=dt;dt=null,this.setClear(te)}},getReversed:function(){return ft},setTest:function(nt){nt?K(i.DEPTH_TEST):tt(i.DEPTH_TEST)},setMask:function(nt){et!==nt&&!U&&(i.depthMask(nt),et=nt)},setFunc:function(nt){if(ft&&(nt=O0[nt]),At!==nt){switch(nt){case Wo:i.depthFunc(i.NEVER);break;case Yo:i.depthFunc(i.ALWAYS);break;case Xo:i.depthFunc(i.LESS);break;case Di:i.depthFunc(i.LEQUAL);break;case qo:i.depthFunc(i.EQUAL);break;case Jo:i.depthFunc(i.GEQUAL);break;case Ko:i.depthFunc(i.GREATER);break;case Zo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}At=nt}},setLocked:function(nt){U=nt},setClear:function(nt){dt!==nt&&(ft&&(nt=1-nt),i.clearDepth(nt),dt=nt)},reset:function(){U=!1,et=null,At=null,dt=null,ft=!1}}}function s(){let U=!1,ft=null,et=null,At=null,dt=null,nt=null,Ot=null,te=null,re=null;return{setTest:function(ee){U||(ee?K(i.STENCIL_TEST):tt(i.STENCIL_TEST))},setMask:function(ee){ft!==ee&&!U&&(i.stencilMask(ee),ft=ee)},setFunc:function(ee,mn,gn){(et!==ee||At!==mn||dt!==gn)&&(i.stencilFunc(ee,mn,gn),et=ee,At=mn,dt=gn)},setOp:function(ee,mn,gn){(nt!==ee||Ot!==mn||te!==gn)&&(i.stencilOp(ee,mn,gn),nt=ee,Ot=mn,te=gn)},setLocked:function(ee){U=ee},setClear:function(ee){re!==ee&&(i.clearStencil(ee),re=ee)},reset:function(){U=!1,ft=null,et=null,At=null,dt=null,nt=null,Ot=null,te=null,re=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,S=null,A=null,_=null,T=null,C=null,B=new Xt(0,0,0),E=0,M=!1,y=null,R=null,L=null,k=null,X=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,ot=0,J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(J)[1]),q=ot>=1):J.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),q=ot>=2);let ut=null,mt={},yt=i.getParameter(i.SCISSOR_BOX),zt=i.getParameter(i.VIEWPORT),qt=new ce().fromArray(yt),$t=new ce().fromArray(zt);function Qt(U,ft,et,At){let dt=new Uint8Array(4),nt=i.createTexture();i.bindTexture(U,nt),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ot=0;Ot<et;Ot++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(ft,0,i.RGBA,1,1,At,0,i.RGBA,i.UNSIGNED_BYTE,dt):i.texImage2D(ft+Ot,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,dt);return nt}let z={};z[i.TEXTURE_2D]=Qt(i.TEXTURE_2D,i.TEXTURE_2D,1),z[i.TEXTURE_CUBE_MAP]=Qt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),z[i.TEXTURE_2D_ARRAY]=Qt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),z[i.TEXTURE_3D]=Qt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(i.DEPTH_TEST),o.setFunc(Di),j(!1),Q(Fl),K(i.CULL_FACE),st(Nn);function K(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function tt(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function xt(U,ft){return u[U]!==ft?(i.bindFramebuffer(U,ft),u[U]=ft,U===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ft),U===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ft),!0):!1}function pt(U,ft){let et=f,At=!1;if(U){et=d.get(ft),et===void 0&&(et=[],d.set(ft,et));let dt=U.textures;if(et.length!==dt.length||et[0]!==i.COLOR_ATTACHMENT0){for(let nt=0,Ot=dt.length;nt<Ot;nt++)et[nt]=i.COLOR_ATTACHMENT0+nt;et.length=dt.length,At=!0}}else et[0]!==i.BACK&&(et[0]=i.BACK,At=!0);At&&i.drawBuffers(et)}function Dt(U){return g!==U?(i.useProgram(U),g=U,!0):!1}let Jt={[pi]:i.FUNC_ADD,[rh]:i.FUNC_SUBTRACT,[oh]:i.FUNC_REVERSE_SUBTRACT};Jt[ah]=i.MIN,Jt[lh]=i.MAX;let I={[ch]:i.ZERO,[hh]:i.ONE,[uh]:i.SRC_COLOR,[uo]:i.SRC_ALPHA,[xh]:i.SRC_ALPHA_SATURATE,[mh]:i.DST_COLOR,[dh]:i.DST_ALPHA,[fh]:i.ONE_MINUS_SRC_COLOR,[fo]:i.ONE_MINUS_SRC_ALPHA,[gh]:i.ONE_MINUS_DST_COLOR,[ph]:i.ONE_MINUS_DST_ALPHA,[_h]:i.CONSTANT_COLOR,[yh]:i.ONE_MINUS_CONSTANT_COLOR,[vh]:i.CONSTANT_ALPHA,[Mh]:i.ONE_MINUS_CONSTANT_ALPHA};function st(U,ft,et,At,dt,nt,Ot,te,re,ee){if(U===Nn){x===!0&&(tt(i.BLEND),x=!1);return}if(x===!1&&(K(i.BLEND),x=!0),U!==sh){if(U!==m||ee!==M){if((p!==pi||_!==pi)&&(i.blendEquation(i.FUNC_ADD),p=pi,_=pi),ee)switch(U){case Ri:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qe:i.blendFunc(i.ONE,i.ONE);break;case Ul:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ol:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Ri:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qe:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ul:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ol:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}S=null,A=null,T=null,C=null,B.set(0,0,0),E=0,m=U,M=ee}return}dt=dt||ft,nt=nt||et,Ot=Ot||At,(ft!==p||dt!==_)&&(i.blendEquationSeparate(Jt[ft],Jt[dt]),p=ft,_=dt),(et!==S||At!==A||nt!==T||Ot!==C)&&(i.blendFuncSeparate(I[et],I[At],I[nt],I[Ot]),S=et,A=At,T=nt,C=Ot),(te.equals(B)===!1||re!==E)&&(i.blendColor(te.r,te.g,te.b,re),B.copy(te),E=re),m=U,M=!1}function $(U,ft){U.side===Ne?tt(i.CULL_FACE):K(i.CULL_FACE);let et=U.side===Ge;ft&&(et=!et),j(et),U.blending===Ri&&U.transparent===!1?st(Nn):st(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let At=U.stencilWrite;a.setTest(At),At&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),at(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?K(i.SAMPLE_ALPHA_TO_COVERAGE):tt(i.SAMPLE_ALPHA_TO_COVERAGE)}function j(U){y!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),y=U)}function Q(U){U!==nh?(K(i.CULL_FACE),U!==R&&(U===Fl?i.cullFace(i.BACK):U===ih?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):tt(i.CULL_FACE),R=U}function ht(U){U!==L&&(q&&i.lineWidth(U),L=U)}function at(U,ft,et){U?(K(i.POLYGON_OFFSET_FILL),(k!==ft||X!==et)&&(i.polygonOffset(ft,et),k=ft,X=et)):tt(i.POLYGON_OFFSET_FILL)}function gt(U){U?K(i.SCISSOR_TEST):tt(i.SCISSOR_TEST)}function Wt(U){U===void 0&&(U=i.TEXTURE0+Y-1),ut!==U&&(i.activeTexture(U),ut=U)}function kt(U,ft,et){et===void 0&&(ut===null?et=i.TEXTURE0+Y-1:et=ut);let At=mt[et];At===void 0&&(At={type:void 0,texture:void 0},mt[et]=At),(At.type!==U||At.texture!==ft)&&(ut!==et&&(i.activeTexture(et),ut=et),i.bindTexture(U,ft||z[U]),At.type=U,At.texture=ft)}function w(){let U=mt[ut];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function v(){try{i.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function D(){try{i.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function F(){try{i.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function G(){try{i.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function H(){try{i.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function wt(){try{i.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function rt(){try{i.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Et(){try{i.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Bt(){try{i.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function lt(){try{i.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function It(U){qt.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),qt.copy(U))}function Ht(U){$t.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),$t.copy(U))}function Ft(U,ft){let et=l.get(ft);et===void 0&&(et=new WeakMap,l.set(ft,et));let At=et.get(U);At===void 0&&(At=i.getUniformBlockIndex(ft,U.name),et.set(U,At))}function vt(U,ft){let At=l.get(ft).get(U);c.get(ft)!==At&&(i.uniformBlockBinding(ft,At,U.__bindingPointIndex),c.set(ft,At))}function Vt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ut=null,mt={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,S=null,A=null,_=null,T=null,C=null,B=new Xt(0,0,0),E=0,M=!1,y=null,R=null,L=null,k=null,X=null,qt.set(0,0,i.canvas.width,i.canvas.height),$t.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:K,disable:tt,bindFramebuffer:xt,drawBuffers:pt,useProgram:Dt,setBlending:st,setMaterial:$,setFlipSided:j,setCullFace:Q,setLineWidth:ht,setPolygonOffset:at,setScissorTest:gt,activeTexture:Wt,bindTexture:kt,unbindTexture:w,compressedTexImage2D:v,compressedTexImage3D:D,texImage2D:Bt,texImage3D:lt,updateUBOMapping:Ft,uniformBlockBinding:vt,texStorage2D:rt,texStorage3D:Et,texSubImage2D:F,texSubImage3D:G,compressedTexSubImage2D:H,compressedTexSubImage3D:wt,scissor:It,viewport:Ht,reset:Vt}}function G0(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new St,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,v){return f?new OffscreenCanvas(w,v):ds("canvas")}function x(w,v,D){let F=1,G=kt(w);if((G.width>D||G.height>D)&&(F=D/Math.max(G.width,G.height)),F<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let H=Math.floor(F*G.width),wt=Math.floor(F*G.height);u===void 0&&(u=g(H,wt));let rt=v?g(H,wt):u;return rt.width=H,rt.height=wt,rt.getContext("2d").drawImage(w,0,0,H,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+G.width+"x"+G.height+") to ("+H+"x"+wt+")."),rt}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+G.width+"x"+G.height+")."),w;return w}function m(w){return w.generateMipmaps}function p(w){i.generateMipmap(w)}function S(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(w,v,D,F,G=!1){if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let H=v;if(v===i.RED&&(D===i.FLOAT&&(H=i.R32F),D===i.HALF_FLOAT&&(H=i.R16F),D===i.UNSIGNED_BYTE&&(H=i.R8)),v===i.RED_INTEGER&&(D===i.UNSIGNED_BYTE&&(H=i.R8UI),D===i.UNSIGNED_SHORT&&(H=i.R16UI),D===i.UNSIGNED_INT&&(H=i.R32UI),D===i.BYTE&&(H=i.R8I),D===i.SHORT&&(H=i.R16I),D===i.INT&&(H=i.R32I)),v===i.RG&&(D===i.FLOAT&&(H=i.RG32F),D===i.HALF_FLOAT&&(H=i.RG16F),D===i.UNSIGNED_BYTE&&(H=i.RG8)),v===i.RG_INTEGER&&(D===i.UNSIGNED_BYTE&&(H=i.RG8UI),D===i.UNSIGNED_SHORT&&(H=i.RG16UI),D===i.UNSIGNED_INT&&(H=i.RG32UI),D===i.BYTE&&(H=i.RG8I),D===i.SHORT&&(H=i.RG16I),D===i.INT&&(H=i.RG32I)),v===i.RGB_INTEGER&&(D===i.UNSIGNED_BYTE&&(H=i.RGB8UI),D===i.UNSIGNED_SHORT&&(H=i.RGB16UI),D===i.UNSIGNED_INT&&(H=i.RGB32UI),D===i.BYTE&&(H=i.RGB8I),D===i.SHORT&&(H=i.RGB16I),D===i.INT&&(H=i.RGB32I)),v===i.RGBA_INTEGER&&(D===i.UNSIGNED_BYTE&&(H=i.RGBA8UI),D===i.UNSIGNED_SHORT&&(H=i.RGBA16UI),D===i.UNSIGNED_INT&&(H=i.RGBA32UI),D===i.BYTE&&(H=i.RGBA8I),D===i.SHORT&&(H=i.RGBA16I),D===i.INT&&(H=i.RGBA32I)),v===i.RGB&&(D===i.UNSIGNED_INT_5_9_9_9_REV&&(H=i.RGB9_E5),D===i.UNSIGNED_INT_10F_11F_11F_REV&&(H=i.R11F_G11F_B10F)),v===i.RGBA){let wt=G?Zs:ue.getTransfer(F);D===i.FLOAT&&(H=i.RGBA32F),D===i.HALF_FLOAT&&(H=i.RGBA16F),D===i.UNSIGNED_BYTE&&(H=wt===ge?i.SRGB8_ALPHA8:i.RGBA8),D===i.UNSIGNED_SHORT_4_4_4_4&&(H=i.RGBA4),D===i.UNSIGNED_SHORT_5_5_5_1&&(H=i.RGB5_A1)}return(H===i.R16F||H===i.R32F||H===i.RG16F||H===i.RG32F||H===i.RGBA16F||H===i.RGBA32F)&&t.get("EXT_color_buffer_float"),H}function _(w,v){let D;return w?v===null||v===Mi||v===Cs?D=i.DEPTH24_STENCIL8:v===je?D=i.DEPTH32F_STENCIL8:v===ws&&(D=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Mi||v===Cs?D=i.DEPTH_COMPONENT24:v===je?D=i.DEPTH_COMPONENT32F:v===ws&&(D=i.DEPTH_COMPONENT16),D}function T(w,v){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==Ze&&w.minFilter!==on?Math.log2(Math.max(v.width,v.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?v.mipmaps.length:1}function C(w){let v=w.target;v.removeEventListener("dispose",C),E(v),v.isVideoTexture&&h.delete(v)}function B(w){let v=w.target;v.removeEventListener("dispose",B),y(v)}function E(w){let v=n.get(w);if(v.__webglInit===void 0)return;let D=w.source,F=d.get(D);if(F){let G=F[v.__cacheKey];G.usedTimes--,G.usedTimes===0&&M(w),Object.keys(F).length===0&&d.delete(D)}n.remove(w)}function M(w){let v=n.get(w);i.deleteTexture(v.__webglTexture);let D=w.source,F=d.get(D);delete F[v.__cacheKey],o.memory.textures--}function y(w){let v=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let F=0;F<6;F++){if(Array.isArray(v.__webglFramebuffer[F]))for(let G=0;G<v.__webglFramebuffer[F].length;G++)i.deleteFramebuffer(v.__webglFramebuffer[F][G]);else i.deleteFramebuffer(v.__webglFramebuffer[F]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[F])}else{if(Array.isArray(v.__webglFramebuffer))for(let F=0;F<v.__webglFramebuffer.length;F++)i.deleteFramebuffer(v.__webglFramebuffer[F]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let F=0;F<v.__webglColorRenderbuffer.length;F++)v.__webglColorRenderbuffer[F]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[F]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let D=w.textures;for(let F=0,G=D.length;F<G;F++){let H=n.get(D[F]);H.__webglTexture&&(i.deleteTexture(H.__webglTexture),o.memory.textures--),n.remove(D[F])}n.remove(w)}let R=0;function L(){R=0}function k(){let w=R;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),R+=1,w}function X(w){let v=[];return v.push(w.wrapS),v.push(w.wrapT),v.push(w.wrapR||0),v.push(w.magFilter),v.push(w.minFilter),v.push(w.anisotropy),v.push(w.internalFormat),v.push(w.format),v.push(w.type),v.push(w.generateMipmaps),v.push(w.premultiplyAlpha),v.push(w.flipY),v.push(w.unpackAlignment),v.push(w.colorSpace),v.join()}function Y(w,v){let D=n.get(w);if(w.isVideoTexture&&gt(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&D.__version!==w.version){let F=w.image;if(F===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(F.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{z(D,w,v);return}}else w.isExternalTexture&&(D.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,D.__webglTexture,i.TEXTURE0+v)}function q(w,v){let D=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&D.__version!==w.version){z(D,w,v);return}e.bindTexture(i.TEXTURE_2D_ARRAY,D.__webglTexture,i.TEXTURE0+v)}function ot(w,v){let D=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&D.__version!==w.version){z(D,w,v);return}e.bindTexture(i.TEXTURE_3D,D.__webglTexture,i.TEXTURE0+v)}function J(w,v){let D=n.get(w);if(w.version>0&&D.__version!==w.version){K(D,w,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+v)}let ut={[mi]:i.REPEAT,[di]:i.CLAMP_TO_EDGE,[po]:i.MIRRORED_REPEAT},mt={[Ze]:i.NEAREST,[Dh]:i.NEAREST_MIPMAP_NEAREST,[Er]:i.NEAREST_MIPMAP_LINEAR,[on]:i.LINEAR,[ta]:i.LINEAR_MIPMAP_NEAREST,[zn]:i.LINEAR_MIPMAP_LINEAR},yt={[Fh]:i.NEVER,[zh]:i.ALWAYS,[Nh]:i.LESS,[ql]:i.LEQUAL,[Uh]:i.EQUAL,[Gh]:i.GEQUAL,[Oh]:i.GREATER,[Hh]:i.NOTEQUAL};function zt(w,v){if(v.type===je&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===on||v.magFilter===ta||v.magFilter===Er||v.magFilter===zn||v.minFilter===on||v.minFilter===ta||v.minFilter===Er||v.minFilter===zn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,ut[v.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,ut[v.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,ut[v.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,mt[v.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,mt[v.minFilter]),v.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,yt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Ze||v.minFilter!==Er&&v.minFilter!==zn||v.type===je&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let D=t.get("EXT_texture_filter_anisotropic");i.texParameterf(w,D.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function qt(w,v){let D=!1;w.__webglInit===void 0&&(w.__webglInit=!0,v.addEventListener("dispose",C));let F=v.source,G=d.get(F);G===void 0&&(G={},d.set(F,G));let H=X(v);if(H!==w.__cacheKey){G[H]===void 0&&(G[H]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,D=!0),G[H].usedTimes++;let wt=G[w.__cacheKey];wt!==void 0&&(G[w.__cacheKey].usedTimes--,wt.usedTimes===0&&M(v)),w.__cacheKey=H,w.__webglTexture=G[H].texture}return D}function $t(w,v,D){return Math.floor(Math.floor(w/D)/v)}function Qt(w,v,D,F){let H=w.updateRanges;if(H.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,D,F,v.data);else{H.sort((lt,It)=>lt.start-It.start);let wt=0;for(let lt=1;lt<H.length;lt++){let It=H[wt],Ht=H[lt],Ft=It.start+It.count,vt=$t(Ht.start,v.width,4),Vt=$t(It.start,v.width,4);Ht.start<=Ft+1&&vt===Vt&&$t(Ht.start+Ht.count-1,v.width,4)===vt?It.count=Math.max(It.count,Ht.start+Ht.count-It.start):(++wt,H[wt]=Ht)}H.length=wt+1;let rt=i.getParameter(i.UNPACK_ROW_LENGTH),Et=i.getParameter(i.UNPACK_SKIP_PIXELS),Bt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let lt=0,It=H.length;lt<It;lt++){let Ht=H[lt],Ft=Math.floor(Ht.start/4),vt=Math.ceil(Ht.count/4),Vt=Ft%v.width,U=Math.floor(Ft/v.width),ft=vt,et=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Vt),i.pixelStorei(i.UNPACK_SKIP_ROWS,U),e.texSubImage2D(i.TEXTURE_2D,0,Vt,U,ft,et,D,F,v.data)}w.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,rt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Et),i.pixelStorei(i.UNPACK_SKIP_ROWS,Bt)}}function z(w,v,D){let F=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(F=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(F=i.TEXTURE_3D);let G=qt(w,v),H=v.source;e.bindTexture(F,w.__webglTexture,i.TEXTURE0+D);let wt=n.get(H);if(H.version!==wt.__version||G===!0){e.activeTexture(i.TEXTURE0+D);let rt=ue.getPrimaries(ue.workingColorSpace),Et=v.colorSpace===ni?null:ue.getPrimaries(v.colorSpace),Bt=v.colorSpace===ni||rt===Et?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt);let lt=x(v.image,!1,s.maxTextureSize);lt=Wt(v,lt);let It=r.convert(v.format,v.colorSpace),Ht=r.convert(v.type),Ft=A(v.internalFormat,It,Ht,v.colorSpace,v.isVideoTexture);zt(F,v);let vt,Vt=v.mipmaps,U=v.isVideoTexture!==!0,ft=wt.__version===void 0||G===!0,et=H.dataReady,At=T(v,lt);if(v.isDepthTexture)Ft=_(v.format===Ts,v.type),ft&&(U?e.texStorage2D(i.TEXTURE_2D,1,Ft,lt.width,lt.height):e.texImage2D(i.TEXTURE_2D,0,Ft,lt.width,lt.height,0,It,Ht,null));else if(v.isDataTexture)if(Vt.length>0){U&&ft&&e.texStorage2D(i.TEXTURE_2D,At,Ft,Vt[0].width,Vt[0].height);for(let dt=0,nt=Vt.length;dt<nt;dt++)vt=Vt[dt],U?et&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,vt.width,vt.height,It,Ht,vt.data):e.texImage2D(i.TEXTURE_2D,dt,Ft,vt.width,vt.height,0,It,Ht,vt.data);v.generateMipmaps=!1}else U?(ft&&e.texStorage2D(i.TEXTURE_2D,At,Ft,lt.width,lt.height),et&&Qt(v,lt,It,Ht)):e.texImage2D(i.TEXTURE_2D,0,Ft,lt.width,lt.height,0,It,Ht,lt.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){U&&ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,Ft,Vt[0].width,Vt[0].height,lt.depth);for(let dt=0,nt=Vt.length;dt<nt;dt++)if(vt=Vt[dt],v.format!==un)if(It!==null)if(U){if(et)if(v.layerUpdates.size>0){let Ot=ec(vt.width,vt.height,v.format,v.type);for(let te of v.layerUpdates){let re=vt.data.subarray(te*Ot/vt.data.BYTES_PER_ELEMENT,(te+1)*Ot/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,te,vt.width,vt.height,1,It,re)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,vt.width,vt.height,lt.depth,It,vt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,dt,Ft,vt.width,vt.height,lt.depth,0,vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?et&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,vt.width,vt.height,lt.depth,It,Ht,vt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,dt,Ft,vt.width,vt.height,lt.depth,0,It,Ht,vt.data)}else{U&&ft&&e.texStorage2D(i.TEXTURE_2D,At,Ft,Vt[0].width,Vt[0].height);for(let dt=0,nt=Vt.length;dt<nt;dt++)vt=Vt[dt],v.format!==un?It!==null?U?et&&e.compressedTexSubImage2D(i.TEXTURE_2D,dt,0,0,vt.width,vt.height,It,vt.data):e.compressedTexImage2D(i.TEXTURE_2D,dt,Ft,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?et&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,vt.width,vt.height,It,Ht,vt.data):e.texImage2D(i.TEXTURE_2D,dt,Ft,vt.width,vt.height,0,It,Ht,vt.data)}else if(v.isDataArrayTexture)if(U){if(ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,Ft,lt.width,lt.height,lt.depth),et)if(v.layerUpdates.size>0){let dt=ec(lt.width,lt.height,v.format,v.type);for(let nt of v.layerUpdates){let Ot=lt.data.subarray(nt*dt/lt.data.BYTES_PER_ELEMENT,(nt+1)*dt/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,nt,lt.width,lt.height,1,It,Ht,Ot)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,It,Ht,lt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ft,lt.width,lt.height,lt.depth,0,It,Ht,lt.data);else if(v.isData3DTexture)U?(ft&&e.texStorage3D(i.TEXTURE_3D,At,Ft,lt.width,lt.height,lt.depth),et&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,It,Ht,lt.data)):e.texImage3D(i.TEXTURE_3D,0,Ft,lt.width,lt.height,lt.depth,0,It,Ht,lt.data);else if(v.isFramebufferTexture){if(ft)if(U)e.texStorage2D(i.TEXTURE_2D,At,Ft,lt.width,lt.height);else{let dt=lt.width,nt=lt.height;for(let Ot=0;Ot<At;Ot++)e.texImage2D(i.TEXTURE_2D,Ot,Ft,dt,nt,0,It,Ht,null),dt>>=1,nt>>=1}}else if(Vt.length>0){if(U&&ft){let dt=kt(Vt[0]);e.texStorage2D(i.TEXTURE_2D,At,Ft,dt.width,dt.height)}for(let dt=0,nt=Vt.length;dt<nt;dt++)vt=Vt[dt],U?et&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,It,Ht,vt):e.texImage2D(i.TEXTURE_2D,dt,Ft,It,Ht,vt);v.generateMipmaps=!1}else if(U){if(ft){let dt=kt(lt);e.texStorage2D(i.TEXTURE_2D,At,Ft,dt.width,dt.height)}et&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,It,Ht,lt)}else e.texImage2D(i.TEXTURE_2D,0,Ft,It,Ht,lt);m(v)&&p(F),wt.__version=H.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function K(w,v,D){if(v.image.length!==6)return;let F=qt(w,v),G=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+D);let H=n.get(G);if(G.version!==H.__version||F===!0){e.activeTexture(i.TEXTURE0+D);let wt=ue.getPrimaries(ue.workingColorSpace),rt=v.colorSpace===ni?null:ue.getPrimaries(v.colorSpace),Et=v.colorSpace===ni||wt===rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let Bt=v.isCompressedTexture||v.image[0].isCompressedTexture,lt=v.image[0]&&v.image[0].isDataTexture,It=[];for(let nt=0;nt<6;nt++)!Bt&&!lt?It[nt]=x(v.image[nt],!0,s.maxCubemapSize):It[nt]=lt?v.image[nt].image:v.image[nt],It[nt]=Wt(v,It[nt]);let Ht=It[0],Ft=r.convert(v.format,v.colorSpace),vt=r.convert(v.type),Vt=A(v.internalFormat,Ft,vt,v.colorSpace),U=v.isVideoTexture!==!0,ft=H.__version===void 0||F===!0,et=G.dataReady,At=T(v,Ht);zt(i.TEXTURE_CUBE_MAP,v);let dt;if(Bt){U&&ft&&e.texStorage2D(i.TEXTURE_CUBE_MAP,At,Vt,Ht.width,Ht.height);for(let nt=0;nt<6;nt++){dt=It[nt].mipmaps;for(let Ot=0;Ot<dt.length;Ot++){let te=dt[Ot];v.format!==un?Ft!==null?U?et&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ot,0,0,te.width,te.height,Ft,te.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ot,Vt,te.width,te.height,0,te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ot,0,0,te.width,te.height,Ft,vt,te.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ot,Vt,te.width,te.height,0,Ft,vt,te.data)}}}else{if(dt=v.mipmaps,U&&ft){dt.length>0&&At++;let nt=kt(It[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,At,Vt,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(lt){U?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,It[nt].width,It[nt].height,Ft,vt,It[nt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Vt,It[nt].width,It[nt].height,0,Ft,vt,It[nt].data);for(let Ot=0;Ot<dt.length;Ot++){let re=dt[Ot].image[nt].image;U?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ot+1,0,0,re.width,re.height,Ft,vt,re.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ot+1,Vt,re.width,re.height,0,Ft,vt,re.data)}}else{U?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Ft,vt,It[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Vt,Ft,vt,It[nt]);for(let Ot=0;Ot<dt.length;Ot++){let te=dt[Ot];U?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ot+1,0,0,Ft,vt,te.image[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ot+1,Vt,Ft,vt,te.image[nt])}}}m(v)&&p(i.TEXTURE_CUBE_MAP),H.__version=G.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function tt(w,v,D,F,G,H){let wt=r.convert(D.format,D.colorSpace),rt=r.convert(D.type),Et=A(D.internalFormat,wt,rt,D.colorSpace),Bt=n.get(v),lt=n.get(D);if(lt.__renderTarget=v,!Bt.__hasExternalTextures){let It=Math.max(1,v.width>>H),Ht=Math.max(1,v.height>>H);G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?e.texImage3D(G,H,Et,It,Ht,v.depth,0,wt,rt,null):e.texImage2D(G,H,Et,It,Ht,0,wt,rt,null)}e.bindFramebuffer(i.FRAMEBUFFER,w),at(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,F,G,lt.__webglTexture,0,ht(v)):(G===i.TEXTURE_2D||G>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&G<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,F,G,lt.__webglTexture,H),e.bindFramebuffer(i.FRAMEBUFFER,null)}function xt(w,v,D){if(i.bindRenderbuffer(i.RENDERBUFFER,w),v.depthBuffer){let F=v.depthTexture,G=F&&F.isDepthTexture?F.type:null,H=_(v.stencilBuffer,G),wt=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=ht(v);at(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,rt,H,v.width,v.height):D?i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,H,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,H,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,w)}else{let F=v.textures;for(let G=0;G<F.length;G++){let H=F[G],wt=r.convert(H.format,H.colorSpace),rt=r.convert(H.type),Et=A(H.internalFormat,wt,rt,H.colorSpace),Bt=ht(v);D&&at(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Bt,Et,v.width,v.height):at(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Bt,Et,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Et,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function pt(w,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,w),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let F=n.get(v.depthTexture);F.__renderTarget=v,(!F.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),Y(v.depthTexture,0);let G=F.__webglTexture,H=ht(v);if(v.depthTexture.format===us)at(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,G,0,H):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,G,0);else if(v.depthTexture.format===Ts)at(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,G,0,H):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,G,0);else throw new Error("Unknown depthTexture format")}function Dt(w){let v=n.get(w),D=w.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==w.depthTexture){let F=w.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),F){let G=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,F.removeEventListener("dispose",G)};F.addEventListener("dispose",G),v.__depthDisposeCallback=G}v.__boundDepthTexture=F}if(w.depthTexture&&!v.__autoAllocateDepthBuffer){if(D)throw new Error("target.depthTexture not supported in Cube render targets");let F=w.texture.mipmaps;F&&F.length>0?pt(v.__webglFramebuffer[0],w):pt(v.__webglFramebuffer,w)}else if(D){v.__webglDepthbuffer=[];for(let F=0;F<6;F++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[F]),v.__webglDepthbuffer[F]===void 0)v.__webglDepthbuffer[F]=i.createRenderbuffer(),xt(v.__webglDepthbuffer[F],w,!1);else{let G=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,H=v.__webglDepthbuffer[F];i.bindRenderbuffer(i.RENDERBUFFER,H),i.framebufferRenderbuffer(i.FRAMEBUFFER,G,i.RENDERBUFFER,H)}}else{let F=w.texture.mipmaps;if(F&&F.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),xt(v.__webglDepthbuffer,w,!1);else{let G=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,H=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,H),i.framebufferRenderbuffer(i.FRAMEBUFFER,G,i.RENDERBUFFER,H)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Jt(w,v,D){let F=n.get(w);v!==void 0&&tt(F.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),D!==void 0&&Dt(w)}function I(w){let v=w.texture,D=n.get(w),F=n.get(v);w.addEventListener("dispose",B);let G=w.textures,H=w.isWebGLCubeRenderTarget===!0,wt=G.length>1;if(wt||(F.__webglTexture===void 0&&(F.__webglTexture=i.createTexture()),F.__version=v.version,o.memory.textures++),H){D.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(v.mipmaps&&v.mipmaps.length>0){D.__webglFramebuffer[rt]=[];for(let Et=0;Et<v.mipmaps.length;Et++)D.__webglFramebuffer[rt][Et]=i.createFramebuffer()}else D.__webglFramebuffer[rt]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){D.__webglFramebuffer=[];for(let rt=0;rt<v.mipmaps.length;rt++)D.__webglFramebuffer[rt]=i.createFramebuffer()}else D.__webglFramebuffer=i.createFramebuffer();if(wt)for(let rt=0,Et=G.length;rt<Et;rt++){let Bt=n.get(G[rt]);Bt.__webglTexture===void 0&&(Bt.__webglTexture=i.createTexture(),o.memory.textures++)}if(w.samples>0&&at(w)===!1){D.__webglMultisampledFramebuffer=i.createFramebuffer(),D.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let rt=0;rt<G.length;rt++){let Et=G[rt];D.__webglColorRenderbuffer[rt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,D.__webglColorRenderbuffer[rt]);let Bt=r.convert(Et.format,Et.colorSpace),lt=r.convert(Et.type),It=A(Et.internalFormat,Bt,lt,Et.colorSpace,w.isXRRenderTarget===!0),Ht=ht(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ht,It,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,D.__webglColorRenderbuffer[rt])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(D.__webglDepthRenderbuffer=i.createRenderbuffer(),xt(D.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(H){e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture),zt(i.TEXTURE_CUBE_MAP,v);for(let rt=0;rt<6;rt++)if(v.mipmaps&&v.mipmaps.length>0)for(let Et=0;Et<v.mipmaps.length;Et++)tt(D.__webglFramebuffer[rt][Et],w,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Et);else tt(D.__webglFramebuffer[rt],w,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);m(v)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let rt=0,Et=G.length;rt<Et;rt++){let Bt=G[rt],lt=n.get(Bt),It=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(It=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(It,lt.__webglTexture),zt(It,Bt),tt(D.__webglFramebuffer,w,Bt,i.COLOR_ATTACHMENT0+rt,It,0),m(Bt)&&p(It)}e.unbindTexture()}else{let rt=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(rt=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(rt,F.__webglTexture),zt(rt,v),v.mipmaps&&v.mipmaps.length>0)for(let Et=0;Et<v.mipmaps.length;Et++)tt(D.__webglFramebuffer[Et],w,v,i.COLOR_ATTACHMENT0,rt,Et);else tt(D.__webglFramebuffer,w,v,i.COLOR_ATTACHMENT0,rt,0);m(v)&&p(rt),e.unbindTexture()}w.depthBuffer&&Dt(w)}function st(w){let v=w.textures;for(let D=0,F=v.length;D<F;D++){let G=v[D];if(m(G)){let H=S(w),wt=n.get(G).__webglTexture;e.bindTexture(H,wt),p(H),e.unbindTexture()}}}let $=[],j=[];function Q(w){if(w.samples>0){if(at(w)===!1){let v=w.textures,D=w.width,F=w.height,G=i.COLOR_BUFFER_BIT,H=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=n.get(w),rt=v.length>1;if(rt)for(let Bt=0;Bt<v.length;Bt++)e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer);let Et=w.texture.mipmaps;Et&&Et.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let Bt=0;Bt<v.length;Bt++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(G|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(G|=i.STENCIL_BUFFER_BIT)),rt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,wt.__webglColorRenderbuffer[Bt]);let lt=n.get(v[Bt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,lt,0)}i.blitFramebuffer(0,0,D,F,0,0,D,F,G,i.NEAREST),c===!0&&($.length=0,j.length=0,$.push(i.COLOR_ATTACHMENT0+Bt),w.depthBuffer&&w.resolveDepthBuffer===!1&&($.push(H),j.push(H),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,j)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,$))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),rt)for(let Bt=0;Bt<v.length;Bt++){e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.RENDERBUFFER,wt.__webglColorRenderbuffer[Bt]);let lt=n.get(v[Bt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.TEXTURE_2D,lt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&c){let v=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function ht(w){return Math.min(s.maxSamples,w.samples)}function at(w){let v=n.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function gt(w){let v=o.render.frame;h.get(w)!==v&&(h.set(w,v),w.update())}function Wt(w,v){let D=w.colorSpace,F=w.format,G=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||D!==Bi&&D!==ni&&(ue.getTransfer(D)===ge?(F!==un||G!==Un)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",D)),v}function kt(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(l.width=w.naturalWidth||w.width,l.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(l.width=w.displayWidth,l.height=w.displayHeight):(l.width=w.width,l.height=w.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=L,this.setTexture2D=Y,this.setTexture2DArray=q,this.setTexture3D=ot,this.setTextureCube=J,this.rebindTextures=Jt,this.setupRenderTarget=I,this.updateRenderTargetMipmap=st,this.updateMultisampleRenderTarget=Q,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=tt,this.useMultisampledRTT=at}function z0(i,t){function e(n,s=ni){let r,o=ue.getTransfer(s);if(n===Un)return i.UNSIGNED_BYTE;if(n===na)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ia)return i.UNSIGNED_SHORT_5_5_5_1;if(n===kl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Vl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Gl)return i.BYTE;if(n===zl)return i.SHORT;if(n===ws)return i.UNSIGNED_SHORT;if(n===ea)return i.INT;if(n===Mi)return i.UNSIGNED_INT;if(n===je)return i.FLOAT;if(n===Es)return i.HALF_FLOAT;if(n===Wl)return i.ALPHA;if(n===Yl)return i.RGB;if(n===un)return i.RGBA;if(n===us)return i.DEPTH_COMPONENT;if(n===Ts)return i.DEPTH_STENCIL;if(n===sa)return i.RED;if(n===ra)return i.RED_INTEGER;if(n===Xl)return i.RG;if(n===oa)return i.RG_INTEGER;if(n===aa)return i.RGBA_INTEGER;if(n===Cr||n===Tr||n===Ir||n===Rr)if(o===ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Cr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Cr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ir)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Rr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===la||n===ca||n===ha||n===ua)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===la)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ca)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ha)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ua)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===fa||n===da||n===pa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===fa||n===da)return o===ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===pa)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ma||n===ga||n===xa||n===_a||n===ya||n===va||n===Ma||n===Sa||n===Aa||n===ba||n===wa||n===Ea||n===Ca||n===Ta)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ma)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ga)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xa)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===_a)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ya)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===va)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ma)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Sa)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Aa)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ba)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===wa)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ea)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ca)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ta)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ia||n===Ra||n===Da)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ia)return o===ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ra)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Da)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ba||n===Pa||n===La||n===Fa)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ba)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Pa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===La)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Cs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var k0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,V0=`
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

}`,pc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ar(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new we({vertexShader:k0,fragmentShader:V0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new le(new Fe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},mc=class extends jn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null,x=typeof XRWebGLBinding<"u",m=new pc,p={},S=e.getContextAttributes(),A=null,_=null,T=[],C=[],B=new St,E=null,M=new Oe;M.viewport=new ce;let y=new Oe;y.viewport=new ce;let R=[M,y],L=new ko,k=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let K=T[z];return K===void 0&&(K=new xs,T[z]=K),K.getTargetRaySpace()},this.getControllerGrip=function(z){let K=T[z];return K===void 0&&(K=new xs,T[z]=K),K.getGripSpace()},this.getHand=function(z){let K=T[z];return K===void 0&&(K=new xs,T[z]=K),K.getHandSpace()};function Y(z){let K=C.indexOf(z.inputSource);if(K===-1)return;let tt=T[K];tt!==void 0&&(tt.update(z.inputSource,z.frame,l||o),tt.dispatchEvent({type:z.type,data:z.inputSource}))}function q(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",ot);for(let z=0;z<T.length;z++){let K=C[z];K!==null&&(C[z]=null,T[z].disconnect(K))}k=null,X=null,m.reset();for(let z in p)delete p[z];t.setRenderTarget(A),f=null,d=null,u=null,s=null,_=null,Qt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(B.width,B.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(z){l=z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",q),s.addEventListener("inputsourceschange",ot),S.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(B),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let tt=null,xt=null,pt=null;S.depth&&(pt=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=S.stencil?Ts:us,xt=S.stencil?Cs:Mi);let Dt={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Dt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new On(d.textureWidth,d.textureHeight,{format:un,type:Un,depthTexture:new or(d.textureWidth,d.textureHeight,xt,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let tt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,tt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new On(f.framebufferWidth,f.framebufferHeight,{format:un,type:Un,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Qt.setContext(s),Qt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ot(z){for(let K=0;K<z.removed.length;K++){let tt=z.removed[K],xt=C.indexOf(tt);xt>=0&&(C[xt]=null,T[xt].disconnect(tt))}for(let K=0;K<z.added.length;K++){let tt=z.added[K],xt=C.indexOf(tt);if(xt===-1){for(let Dt=0;Dt<T.length;Dt++)if(Dt>=C.length){C.push(tt),xt=Dt;break}else if(C[Dt]===null){C[Dt]=tt,xt=Dt;break}if(xt===-1)break}let pt=T[xt];pt&&pt.connect(tt)}}let J=new P,ut=new P;function mt(z,K,tt){J.setFromMatrixPosition(K.matrixWorld),ut.setFromMatrixPosition(tt.matrixWorld);let xt=J.distanceTo(ut),pt=K.projectionMatrix.elements,Dt=tt.projectionMatrix.elements,Jt=pt[14]/(pt[10]-1),I=pt[14]/(pt[10]+1),st=(pt[9]+1)/pt[5],$=(pt[9]-1)/pt[5],j=(pt[8]-1)/pt[0],Q=(Dt[8]+1)/Dt[0],ht=Jt*j,at=Jt*Q,gt=xt/(-j+Q),Wt=gt*-j;if(K.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(Wt),z.translateZ(gt),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert(),pt[10]===-1)z.projectionMatrix.copy(K.projectionMatrix),z.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let kt=Jt+gt,w=I+gt,v=ht-Wt,D=at+(xt-Wt),F=st*I/w*kt,G=$*I/w*kt;z.projectionMatrix.makePerspective(v,D,F,G,kt,w),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}}function yt(z,K){K===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(K.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let K=z.near,tt=z.far;m.texture!==null&&(m.depthNear>0&&(K=m.depthNear),m.depthFar>0&&(tt=m.depthFar)),L.near=y.near=M.near=K,L.far=y.far=M.far=tt,(k!==L.near||X!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),k=L.near,X=L.far),L.layers.mask=z.layers.mask|6,M.layers.mask=L.layers.mask&3,y.layers.mask=L.layers.mask&5;let xt=z.parent,pt=L.cameras;yt(L,xt);for(let Dt=0;Dt<pt.length;Dt++)yt(pt[Dt],xt);pt.length===2?mt(L,M,y):L.projectionMatrix.copy(M.projectionMatrix),zt(z,L,xt)};function zt(z,K,tt){tt===null?z.matrix.copy(K.matrixWorld):(z.matrix.copy(tt.matrixWorld),z.matrix.invert(),z.matrix.multiply(K.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(K.projectionMatrix),z.projectionMatrixInverse.copy(K.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=fs*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(z){c=z,d!==null&&(d.fixedFoveation=z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(z){return p[z]};let qt=null;function $t(z,K){if(h=K.getViewerPose(l||o),g=K,h!==null){let tt=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let xt=!1;tt.length!==L.cameras.length&&(L.cameras.length=0,xt=!0);for(let I=0;I<tt.length;I++){let st=tt[I],$=null;if(f!==null)$=f.getViewport(st);else{let Q=u.getViewSubImage(d,st);$=Q.viewport,I===0&&(t.setRenderTargetTextures(_,Q.colorTexture,Q.depthStencilTexture),t.setRenderTarget(_))}let j=R[I];j===void 0&&(j=new Oe,j.layers.enable(I),j.viewport=new ce,R[I]=j),j.matrix.fromArray(st.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(st.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set($.x,$.y,$.width,$.height),I===0&&(L.matrix.copy(j.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),xt===!0&&L.cameras.push(j)}let pt=s.enabledFeatures;if(pt&&pt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let I=u.getDepthInformation(tt[0]);I&&I.isValid&&I.texture&&m.init(I,s.renderState)}if(pt&&pt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let I=0;I<tt.length;I++){let st=tt[I].camera;if(st){let $=p[st];$||($=new ar,p[st]=$);let j=u.getCameraImage(st);$.sourceTexture=j}}}}for(let tt=0;tt<T.length;tt++){let xt=C[tt],pt=T[tt];xt!==null&&pt!==void 0&&pt.update(xt,K,l||o)}qt&&qt(z,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),g=null}let Qt=new vu;Qt.setAnimationLoop($t),this.setAnimationLoop=function(z){qt=z},this.dispose=function(){}}},Wi=new Mn,W0=new ae;function Y0(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Ql(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,S,A,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,S,A):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ge&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ge&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let S=t.get(p),A=S.envMap,_=S.envMapRotation;A&&(m.envMap.value=A,Wi.copy(_),Wi.x*=-1,Wi.y*=-1,Wi.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Wi.y*=-1,Wi.z*=-1),m.envMapRotation.value.setFromMatrix4(W0.makeRotationFromEuler(Wi)),m.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,S,A){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=A*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ge&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let S=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function X0(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,A){let _=A.program;n.uniformBlockBinding(S,_)}function l(S,A){let _=s[S.id];_===void 0&&(g(S),_=h(S),s[S.id]=_,S.addEventListener("dispose",m));let T=A.program;n.updateUBOMapping(S,T);let C=t.render.frame;r[S.id]!==C&&(d(S),r[S.id]=C)}function h(S){let A=u();S.__bindingPointIndex=A;let _=i.createBuffer(),T=S.__size,C=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,T,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,A,_),_}function u(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){let A=s[S.id],_=S.uniforms,T=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let C=0,B=_.length;C<B;C++){let E=Array.isArray(_[C])?_[C]:[_[C]];for(let M=0,y=E.length;M<y;M++){let R=E[M];if(f(R,C,M,T)===!0){let L=R.__offset,k=Array.isArray(R.value)?R.value:[R.value],X=0;for(let Y=0;Y<k.length;Y++){let q=k[Y],ot=x(q);typeof q=="number"||typeof q=="boolean"?(R.__data[0]=q,i.bufferSubData(i.UNIFORM_BUFFER,L+X,R.__data)):q.isMatrix3?(R.__data[0]=q.elements[0],R.__data[1]=q.elements[1],R.__data[2]=q.elements[2],R.__data[3]=0,R.__data[4]=q.elements[3],R.__data[5]=q.elements[4],R.__data[6]=q.elements[5],R.__data[7]=0,R.__data[8]=q.elements[6],R.__data[9]=q.elements[7],R.__data[10]=q.elements[8],R.__data[11]=0):(q.toArray(R.__data,X),X+=ot.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(S,A,_,T){let C=S.value,B=A+"_"+_;if(T[B]===void 0)return typeof C=="number"||typeof C=="boolean"?T[B]=C:T[B]=C.clone(),!0;{let E=T[B];if(typeof C=="number"||typeof C=="boolean"){if(E!==C)return T[B]=C,!0}else if(E.equals(C)===!1)return E.copy(C),!0}return!1}function g(S){let A=S.uniforms,_=0,T=16;for(let B=0,E=A.length;B<E;B++){let M=Array.isArray(A[B])?A[B]:[A[B]];for(let y=0,R=M.length;y<R;y++){let L=M[y],k=Array.isArray(L.value)?L.value:[L.value];for(let X=0,Y=k.length;X<Y;X++){let q=k[X],ot=x(q),J=_%T,ut=J%ot.boundary,mt=J+ut;_+=ut,mt!==0&&T-mt<ot.storage&&(_+=T-mt),L.__data=new Float32Array(ot.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=_,_+=ot.storage}}}let C=_%T;return C>0&&(_+=T-C),S.__size=_,S.__cache={},this}function x(S){let A={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(A.boundary=4,A.storage=4):S.isVector2?(A.boundary=8,A.storage=8):S.isVector3||S.isColor?(A.boundary=16,A.storage=12):S.isVector4?(A.boundary=16,A.storage=16):S.isMatrix3?(A.boundary=48,A.storage=48):S.isMatrix4?(A.boundary=64,A.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),A}function m(S){let A=S.target;A.removeEventListener("dispose",m);let _=o.indexOf(A.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function p(){for(let S in s)i.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Ga=class{constructor(t={}){let{canvas:e=kh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,S=[],A=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,T=!1;this._outputColorSpace=Ie;let C=0,B=0,E=null,M=-1,y=null,R=new ce,L=new ce,k=null,X=new Xt(0),Y=0,q=e.width,ot=e.height,J=1,ut=null,mt=null,yt=new ce(0,0,q,ot),zt=new ce(0,0,q,ot),qt=!1,$t=new _s,Qt=!1,z=!1,K=new ae,tt=new P,xt=new ce,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Dt=!1;function Jt(){return E===null?J:1}let I=n;function st(b,O){return e.getContext(b,O)}try{let b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",At,!1),e.addEventListener("webglcontextcreationerror",dt,!1),I===null){let O="webgl2";if(I=st(O,b),I===null)throw st(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let $,j,Q,ht,at,gt,Wt,kt,w,v,D,F,G,H,wt,rt,Et,Bt,lt,It,Ht,Ft,vt,Vt;function U(){$=new hg(I),$.init(),Ft=new z0(I,$),j=new ig(I,$,t,Ft),Q=new H0(I,$),j.reversedDepthBuffer&&d&&Q.buffers.depth.setReversed(!0),ht=new dg(I),at=new E0,gt=new G0(I,$,Q,at,j,Ft,ht),Wt=new rg(_),kt=new cg(_),w=new yd(I),vt=new eg(I,w),v=new ug(I,w,ht,vt),D=new mg(I,v,w,ht),lt=new pg(I,j,gt),rt=new sg(at),F=new w0(_,Wt,kt,$,j,vt,rt),G=new Y0(_,at),H=new T0,wt=new L0($),Bt=new tg(_,Wt,kt,Q,D,f,c),Et=new U0(_,D,j),Vt=new X0(I,ht,j,Q),It=new ng(I,$,ht),Ht=new fg(I,$,ht),ht.programs=F.programs,_.capabilities=j,_.extensions=$,_.properties=at,_.renderLists=H,_.shadowMap=Et,_.state=Q,_.info=ht}U();let ft=new mc(_,I);this.xr=ft,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let b=$.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=$.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(b){b!==void 0&&(J=b,this.setSize(q,ot,!1))},this.getSize=function(b){return b.set(q,ot)},this.setSize=function(b,O,W=!0){if(ft.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=b,ot=O,e.width=Math.floor(b*J),e.height=Math.floor(O*J),W===!0&&(e.style.width=b+"px",e.style.height=O+"px"),this.setViewport(0,0,b,O)},this.getDrawingBufferSize=function(b){return b.set(q*J,ot*J).floor()},this.setDrawingBufferSize=function(b,O,W){q=b,ot=O,J=W,e.width=Math.floor(b*W),e.height=Math.floor(O*W),this.setViewport(0,0,b,O)},this.getCurrentViewport=function(b){return b.copy(R)},this.getViewport=function(b){return b.copy(yt)},this.setViewport=function(b,O,W,V){b.isVector4?yt.set(b.x,b.y,b.z,b.w):yt.set(b,O,W,V),Q.viewport(R.copy(yt).multiplyScalar(J).round())},this.getScissor=function(b){return b.copy(zt)},this.setScissor=function(b,O,W,V){b.isVector4?zt.set(b.x,b.y,b.z,b.w):zt.set(b,O,W,V),Q.scissor(L.copy(zt).multiplyScalar(J).round())},this.getScissorTest=function(){return qt},this.setScissorTest=function(b){Q.setScissorTest(qt=b)},this.setOpaqueSort=function(b){ut=b},this.setTransparentSort=function(b){mt=b},this.getClearColor=function(b){return b.copy(Bt.getClearColor())},this.setClearColor=function(){Bt.setClearColor(...arguments)},this.getClearAlpha=function(){return Bt.getClearAlpha()},this.setClearAlpha=function(){Bt.setClearAlpha(...arguments)},this.clear=function(b=!0,O=!0,W=!0){let V=0;if(b){let N=!1;if(E!==null){let it=E.texture.format;N=it===aa||it===oa||it===ra}if(N){let it=E.texture.type,Mt=it===Un||it===Mi||it===ws||it===Cs||it===na||it===ia,Lt=Bt.getClearColor(),ct=Bt.getClearAlpha(),Tt=Lt.r,bt=Lt.g,Rt=Lt.b;Mt?(g[0]=Tt,g[1]=bt,g[2]=Rt,g[3]=ct,I.clearBufferuiv(I.COLOR,0,g)):(x[0]=Tt,x[1]=bt,x[2]=Rt,x[3]=ct,I.clearBufferiv(I.COLOR,0,x))}else V|=I.COLOR_BUFFER_BIT}O&&(V|=I.DEPTH_BUFFER_BIT),W&&(V|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),Bt.dispose(),H.dispose(),wt.dispose(),at.dispose(),Wt.dispose(),kt.dispose(),D.dispose(),vt.dispose(),Vt.dispose(),F.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",gn),ft.removeEventListener("sessionend",Fr),wn.stop()};function et(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function At(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let b=ht.autoReset,O=Et.enabled,W=Et.autoUpdate,V=Et.needsUpdate,N=Et.type;U(),ht.autoReset=b,Et.enabled=O,Et.autoUpdate=W,Et.needsUpdate=V,Et.type=N}function dt(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function nt(b){let O=b.target;O.removeEventListener("dispose",nt),Ot(O)}function Ot(b){te(b),at.remove(b)}function te(b){let O=at.get(b).programs;O!==void 0&&(O.forEach(function(W){F.releaseProgram(W)}),b.isShaderMaterial&&F.releaseShaderCache(b))}this.renderBufferDirect=function(b,O,W,V,N,it){O===null&&(O=pt);let Mt=N.isMesh&&N.matrixWorld.determinant()<0,Lt=Ct(b,O,W,V,N);Q.setMaterial(V,Mt);let ct=W.index,Tt=1;if(V.wireframe===!0){if(ct=v.getWireframeAttribute(W),ct===void 0)return;Tt=2}let bt=W.drawRange,Rt=W.attributes.position,jt=bt.start*Tt,fe=(bt.start+bt.count)*Tt;it!==null&&(jt=Math.max(jt,it.start*Tt),fe=Math.min(fe,(it.start+it.count)*Tt)),ct!==null?(jt=Math.max(jt,0),fe=Math.min(fe,ct.count)):Rt!=null&&(jt=Math.max(jt,0),fe=Math.min(fe,Rt.count));let ve=fe-jt;if(ve<0||ve===1/0)return;vt.setup(N,V,Lt,W,ct);let xe,_e=It;if(ct!==null&&(xe=w.get(ct),_e=Ht,_e.setIndex(xe)),N.isMesh)V.wireframe===!0?(Q.setLineWidth(V.wireframeLinewidth*Jt()),_e.setMode(I.LINES)):_e.setMode(I.TRIANGLES);else if(N.isLine){let Yt=V.linewidth;Yt===void 0&&(Yt=1),Q.setLineWidth(Yt*Jt()),N.isLineSegments?_e.setMode(I.LINES):N.isLineLoop?_e.setMode(I.LINE_LOOP):_e.setMode(I.LINE_STRIP)}else N.isPoints?_e.setMode(I.POINTS):N.isSprite&&_e.setMode(I.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)ps("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),_e.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if($.get("WEBGL_multi_draw"))_e.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let Yt=N._multiDrawStarts,Se=N._multiDrawCounts,de=N._multiDrawCount,en=ct?w.get(ct).bytesPerElement:1,Ji=at.get(V).currentProgram.getUniforms();for(let nn=0;nn<de;nn++)Ji.setValue(I,"_gl_DrawID",nn),_e.render(Yt[nn]/en,Se[nn])}else if(N.isInstancedMesh)_e.renderInstances(jt,ve,N.count);else if(W.isInstancedBufferGeometry){let Yt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Se=Math.min(W.instanceCount,Yt);_e.renderInstances(jt,ve,Se)}else _e.render(jt,ve)};function re(b,O,W){b.transparent===!0&&b.side===Ne&&b.forceSinglePass===!1?(b.side=Ge,b.needsUpdate=!0,Wn(b,O,W),b.side=Qn,b.needsUpdate=!0,Wn(b,O,W),b.side=Ne):Wn(b,O,W)}this.compile=function(b,O,W=null){W===null&&(W=b),p=wt.get(W),p.init(O),A.push(p),W.traverseVisible(function(N){N.isLight&&N.layers.test(O.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),b!==W&&b.traverseVisible(function(N){N.isLight&&N.layers.test(O.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),p.setupLights();let V=new Set;return b.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let it=N.material;if(it)if(Array.isArray(it))for(let Mt=0;Mt<it.length;Mt++){let Lt=it[Mt];re(Lt,W,N),V.add(Lt)}else re(it,W,N),V.add(it)}),p=A.pop(),V},this.compileAsync=function(b,O,W=null){let V=this.compile(b,O,W);return new Promise(N=>{function it(){if(V.forEach(function(Mt){at.get(Mt).currentProgram.isReady()&&V.delete(Mt)}),V.size===0){N(b);return}setTimeout(it,10)}$.get("KHR_parallel_shader_compile")!==null?it():setTimeout(it,10)})};let ee=null;function mn(b){ee&&ee(b)}function gn(){wn.stop()}function Fr(){wn.start()}let wn=new vu;wn.setAnimationLoop(mn),typeof self<"u"&&wn.setContext(self),this.setAnimationLoop=function(b){ee=b,ft.setAnimationLoop(b),b===null?wn.stop():wn.start()},ft.addEventListener("sessionstart",gn),ft.addEventListener("sessionend",Fr),this.render=function(b,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(O),O=ft.getCamera()),b.isScene===!0&&b.onBeforeRender(_,b,O,E),p=wt.get(b,A.length),p.init(O),A.push(p),K.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),$t.setFromProjectionMatrix(K,Rn,O.reversedDepth),z=this.localClippingEnabled,Qt=rt.init(this.clippingPlanes,z),m=H.get(b,S.length),m.init(),S.push(m),ft.enabled===!0&&ft.isPresenting===!0){let it=_.xr.getDepthSensingMesh();it!==null&&ri(it,O,-1/0,_.sortObjects)}ri(b,O,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(ut,mt),Dt=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,Dt&&Bt.addToRenderList(m,b),this.info.render.frame++,Qt===!0&&rt.beginShadows();let W=p.state.shadowsArray;Et.render(W,b,O),Qt===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();let V=m.opaque,N=m.transmissive;if(p.setupLights(),O.isArrayCamera){let it=O.cameras;if(N.length>0)for(let Mt=0,Lt=it.length;Mt<Lt;Mt++){let ct=it[Mt];Nr(V,N,b,ct)}Dt&&Bt.render(b);for(let Mt=0,Lt=it.length;Mt<Lt;Mt++){let ct=it[Mt];En(m,b,ct,ct.viewport)}}else N.length>0&&Nr(V,N,b,O),Dt&&Bt.render(b),En(m,b,O);E!==null&&B===0&&(gt.updateMultisampleRenderTarget(E),gt.updateRenderTargetMipmap(E)),b.isScene===!0&&b.onAfterRender(_,b,O),vt.resetDefaultState(),M=-1,y=null,A.pop(),A.length>0?(p=A[A.length-1],Qt===!0&&rt.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function ri(b,O,W,V){if(b.visible===!1)return;if(b.layers.test(O.layers)){if(b.isGroup)W=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(O);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||$t.intersectsSprite(b)){V&&xt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(K);let Mt=D.update(b),Lt=b.material;Lt.visible&&m.push(b,Mt,Lt,W,xt.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||$t.intersectsObject(b))){let Mt=D.update(b),Lt=b.material;if(V&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),xt.copy(b.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),xt.copy(Mt.boundingSphere.center)),xt.applyMatrix4(b.matrixWorld).applyMatrix4(K)),Array.isArray(Lt)){let ct=Mt.groups;for(let Tt=0,bt=ct.length;Tt<bt;Tt++){let Rt=ct[Tt],jt=Lt[Rt.materialIndex];jt&&jt.visible&&m.push(b,Mt,jt,W,xt.z,Rt)}}else Lt.visible&&m.push(b,Mt,Lt,W,xt.z,null)}}let it=b.children;for(let Mt=0,Lt=it.length;Mt<Lt;Mt++)ri(it[Mt],O,W,V)}function En(b,O,W,V){let N=b.opaque,it=b.transmissive,Mt=b.transparent;p.setupLightsView(W),Qt===!0&&rt.setGlobalState(_.clippingPlanes,W),V&&Q.viewport(R.copy(V)),N.length>0&&qi(N,O,W),it.length>0&&qi(it,O,W),Mt.length>0&&qi(Mt,O,W),Q.buffers.depth.setTest(!0),Q.buffers.depth.setMask(!0),Q.buffers.color.setMask(!0),Q.setPolygonOffset(!1)}function Nr(b,O,W,V){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[V.id]===void 0&&(p.state.transmissionRenderTarget[V.id]=new On(1,1,{generateMipmaps:!0,type:$.has("EXT_color_buffer_half_float")||$.has("EXT_color_buffer_float")?Es:Un,minFilter:zn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ue.workingColorSpace}));let it=p.state.transmissionRenderTarget[V.id],Mt=V.viewport||R;it.setSize(Mt.z*_.transmissionResolutionScale,Mt.w*_.transmissionResolutionScale);let Lt=_.getRenderTarget(),ct=_.getActiveCubeFace(),Tt=_.getActiveMipmapLevel();_.setRenderTarget(it),_.getClearColor(X),Y=_.getClearAlpha(),Y<1&&_.setClearColor(16777215,.5),_.clear(),Dt&&Bt.render(W);let bt=_.toneMapping;_.toneMapping=ei;let Rt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),p.setupLightsView(V),Qt===!0&&rt.setGlobalState(_.clippingPlanes,V),qi(b,W,V),gt.updateMultisampleRenderTarget(it),gt.updateRenderTargetMipmap(it),$.has("WEBGL_multisampled_render_to_texture")===!1){let jt=!1;for(let fe=0,ve=O.length;fe<ve;fe++){let xe=O[fe],_e=xe.object,Yt=xe.geometry,Se=xe.material,de=xe.group;if(Se.side===Ne&&_e.layers.test(V.layers)){let en=Se.side;Se.side=Ge,Se.needsUpdate=!0,Fs(_e,W,V,Yt,Se,de),Se.side=en,Se.needsUpdate=!0,jt=!0}}jt===!0&&(gt.updateMultisampleRenderTarget(it),gt.updateRenderTargetMipmap(it))}_.setRenderTarget(Lt,ct,Tt),_.setClearColor(X,Y),Rt!==void 0&&(V.viewport=Rt),_.toneMapping=bt}function qi(b,O,W){let V=O.isScene===!0?O.overrideMaterial:null;for(let N=0,it=b.length;N<it;N++){let Mt=b[N],Lt=Mt.object,ct=Mt.geometry,Tt=Mt.group,bt=Mt.material;bt.allowOverride===!0&&V!==null&&(bt=V),Lt.layers.test(W.layers)&&Fs(Lt,O,W,ct,bt,Tt)}}function Fs(b,O,W,V,N,it){b.onBeforeRender(_,O,W,V,N,it),b.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),N.onBeforeRender(_,O,W,V,b,it),N.transparent===!0&&N.side===Ne&&N.forceSinglePass===!1?(N.side=Ge,N.needsUpdate=!0,_.renderBufferDirect(W,O,V,N,b,it),N.side=Qn,N.needsUpdate=!0,_.renderBufferDirect(W,O,V,N,b,it),N.side=Ne):_.renderBufferDirect(W,O,V,N,b,it),b.onAfterRender(_,O,W,V,N,it)}function Wn(b,O,W){O.isScene!==!0&&(O=pt);let V=at.get(b),N=p.state.lights,it=p.state.shadowsArray,Mt=N.state.version,Lt=F.getParameters(b,N.state,it,O,W),ct=F.getProgramCacheKey(Lt),Tt=V.programs;V.environment=b.isMeshStandardMaterial?O.environment:null,V.fog=O.fog,V.envMap=(b.isMeshStandardMaterial?kt:Wt).get(b.envMap||V.environment),V.envMapRotation=V.environment!==null&&b.envMap===null?O.environmentRotation:b.envMapRotation,Tt===void 0&&(b.addEventListener("dispose",nt),Tt=new Map,V.programs=Tt);let bt=Tt.get(ct);if(bt!==void 0){if(V.currentProgram===bt&&V.lightsStateVersion===Mt)return Z(b,Lt),bt}else Lt.uniforms=F.getUniforms(b),b.onBeforeCompile(Lt,_),bt=F.acquireProgram(Lt,ct),Tt.set(ct,bt),V.uniforms=Lt.uniforms;let Rt=V.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Rt.clippingPlanes=rt.uniform),Z(b,Lt),V.needsLights=Kt(b),V.lightsStateVersion=Mt,V.needsLights&&(Rt.ambientLightColor.value=N.state.ambient,Rt.lightProbe.value=N.state.probe,Rt.directionalLights.value=N.state.directional,Rt.directionalLightShadows.value=N.state.directionalShadow,Rt.spotLights.value=N.state.spot,Rt.spotLightShadows.value=N.state.spotShadow,Rt.rectAreaLights.value=N.state.rectArea,Rt.ltc_1.value=N.state.rectAreaLTC1,Rt.ltc_2.value=N.state.rectAreaLTC2,Rt.pointLights.value=N.state.point,Rt.pointLightShadows.value=N.state.pointShadow,Rt.hemisphereLights.value=N.state.hemi,Rt.directionalShadowMap.value=N.state.directionalShadowMap,Rt.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Rt.spotShadowMap.value=N.state.spotShadowMap,Rt.spotLightMatrix.value=N.state.spotLightMatrix,Rt.spotLightMap.value=N.state.spotLightMap,Rt.pointShadowMap.value=N.state.pointShadowMap,Rt.pointShadowMatrix.value=N.state.pointShadowMatrix),V.currentProgram=bt,V.uniformsList=null,bt}function Ur(b){if(b.uniformsList===null){let O=b.currentProgram.getUniforms();b.uniformsList=Ds.seqWithValue(O.seq,b.uniforms)}return b.uniformsList}function Z(b,O){let W=at.get(b);W.outputColorSpace=O.outputColorSpace,W.batching=O.batching,W.batchingColor=O.batchingColor,W.instancing=O.instancing,W.instancingColor=O.instancingColor,W.instancingMorph=O.instancingMorph,W.skinning=O.skinning,W.morphTargets=O.morphTargets,W.morphNormals=O.morphNormals,W.morphColors=O.morphColors,W.morphTargetsCount=O.morphTargetsCount,W.numClippingPlanes=O.numClippingPlanes,W.numIntersection=O.numClipIntersection,W.vertexAlphas=O.vertexAlphas,W.vertexTangents=O.vertexTangents,W.toneMapping=O.toneMapping}function Ct(b,O,W,V,N){O.isScene!==!0&&(O=pt),gt.resetTextureUnits();let it=O.fog,Mt=V.isMeshStandardMaterial?O.environment:null,Lt=E===null?_.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Bi,ct=(V.isMeshStandardMaterial?kt:Wt).get(V.envMap||Mt),Tt=V.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,bt=!!W.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Rt=!!W.morphAttributes.position,jt=!!W.morphAttributes.normal,fe=!!W.morphAttributes.color,ve=ei;V.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(ve=_.toneMapping);let xe=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,_e=xe!==void 0?xe.length:0,Yt=at.get(V),Se=p.state.lights;if(Qt===!0&&(z===!0||b!==y)){let qe=b===y&&V.id===M;rt.setState(V,b,qe)}let de=!1;V.version===Yt.__version?(Yt.needsLights&&Yt.lightsStateVersion!==Se.state.version||Yt.outputColorSpace!==Lt||N.isBatchedMesh&&Yt.batching===!1||!N.isBatchedMesh&&Yt.batching===!0||N.isBatchedMesh&&Yt.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Yt.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Yt.instancing===!1||!N.isInstancedMesh&&Yt.instancing===!0||N.isSkinnedMesh&&Yt.skinning===!1||!N.isSkinnedMesh&&Yt.skinning===!0||N.isInstancedMesh&&Yt.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Yt.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Yt.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Yt.instancingMorph===!1&&N.morphTexture!==null||Yt.envMap!==ct||V.fog===!0&&Yt.fog!==it||Yt.numClippingPlanes!==void 0&&(Yt.numClippingPlanes!==rt.numPlanes||Yt.numIntersection!==rt.numIntersection)||Yt.vertexAlphas!==Tt||Yt.vertexTangents!==bt||Yt.morphTargets!==Rt||Yt.morphNormals!==jt||Yt.morphColors!==fe||Yt.toneMapping!==ve||Yt.morphTargetsCount!==_e)&&(de=!0):(de=!0,Yt.__version=V.version);let en=Yt.currentProgram;de===!0&&(en=Wn(V,O,N));let Ji=!1,nn=!1,Ns=!1,Ae=en.getUniforms(),xn=Yt.uniforms;if(Q.useProgram(en.program)&&(Ji=!0,nn=!0,Ns=!0),V.id!==M&&(M=V.id,nn=!0),Ji||y!==b){Q.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),Ae.setValue(I,"projectionMatrix",b.projectionMatrix),Ae.setValue(I,"viewMatrix",b.matrixWorldInverse);let Ke=Ae.map.cameraPosition;Ke!==void 0&&Ke.setValue(I,tt.setFromMatrixPosition(b.matrixWorld)),j.logarithmicDepthBuffer&&Ae.setValue(I,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Ae.setValue(I,"isOrthographic",b.isOrthographicCamera===!0),y!==b&&(y=b,nn=!0,Ns=!0)}if(N.isSkinnedMesh){Ae.setOptional(I,N,"bindMatrix"),Ae.setOptional(I,N,"bindMatrixInverse");let qe=N.skeleton;qe&&(qe.boneTexture===null&&qe.computeBoneTexture(),Ae.setValue(I,"boneTexture",qe.boneTexture,gt))}N.isBatchedMesh&&(Ae.setOptional(I,N,"batchingTexture"),Ae.setValue(I,"batchingTexture",N._matricesTexture,gt),Ae.setOptional(I,N,"batchingIdTexture"),Ae.setValue(I,"batchingIdTexture",N._indirectTexture,gt),Ae.setOptional(I,N,"batchingColorTexture"),N._colorsTexture!==null&&Ae.setValue(I,"batchingColorTexture",N._colorsTexture,gt));let _n=W.morphAttributes;if((_n.position!==void 0||_n.normal!==void 0||_n.color!==void 0)&&lt.update(N,W,en),(nn||Yt.receiveShadow!==N.receiveShadow)&&(Yt.receiveShadow=N.receiveShadow,Ae.setValue(I,"receiveShadow",N.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(xn.envMap.value=ct,xn.flipEnvMap.value=ct.isCubeTexture&&ct.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&O.environment!==null&&(xn.envMapIntensity.value=O.environmentIntensity),nn&&(Ae.setValue(I,"toneMappingExposure",_.toneMappingExposure),Yt.needsLights&&_t(xn,Ns),it&&V.fog===!0&&G.refreshFogUniforms(xn,it),G.refreshMaterialUniforms(xn,V,J,ot,p.state.transmissionRenderTarget[b.id]),Ds.upload(I,Ur(Yt),xn,gt)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Ds.upload(I,Ur(Yt),xn,gt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Ae.setValue(I,"center",N.center),Ae.setValue(I,"modelViewMatrix",N.modelViewMatrix),Ae.setValue(I,"normalMatrix",N.normalMatrix),Ae.setValue(I,"modelMatrix",N.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let qe=V.uniformsGroups;for(let Ke=0,Wa=qe.length;Ke<Wa;Ke++){let Ai=qe[Ke];Vt.update(Ai,en),Vt.bind(Ai,en)}}return en}function _t(b,O){b.ambientLightColor.needsUpdate=O,b.lightProbe.needsUpdate=O,b.directionalLights.needsUpdate=O,b.directionalLightShadows.needsUpdate=O,b.pointLights.needsUpdate=O,b.pointLightShadows.needsUpdate=O,b.spotLights.needsUpdate=O,b.spotLightShadows.needsUpdate=O,b.rectAreaLights.needsUpdate=O,b.hemisphereLights.needsUpdate=O}function Kt(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(b,O,W){let V=at.get(b);V.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),at.get(b.texture).__webglTexture=O,at.get(b.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:W,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,O){let W=at.get(b);W.__webglFramebuffer=O,W.__useDefaultFramebuffer=O===void 0};let Nt=I.createFramebuffer();this.setRenderTarget=function(b,O=0,W=0){E=b,C=O,B=W;let V=!0,N=null,it=!1,Mt=!1;if(b){let ct=at.get(b);if(ct.__useDefaultFramebuffer!==void 0)Q.bindFramebuffer(I.FRAMEBUFFER,null),V=!1;else if(ct.__webglFramebuffer===void 0)gt.setupRenderTarget(b);else if(ct.__hasExternalTextures)gt.rebindTextures(b,at.get(b.texture).__webglTexture,at.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Rt=b.depthTexture;if(ct.__boundDepthTexture!==Rt){if(Rt!==null&&at.has(Rt)&&(b.width!==Rt.image.width||b.height!==Rt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");gt.setupDepthRenderbuffer(b)}}let Tt=b.texture;(Tt.isData3DTexture||Tt.isDataArrayTexture||Tt.isCompressedArrayTexture)&&(Mt=!0);let bt=at.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(bt[O])?N=bt[O][W]:N=bt[O],it=!0):b.samples>0&&gt.useMultisampledRTT(b)===!1?N=at.get(b).__webglMultisampledFramebuffer:Array.isArray(bt)?N=bt[W]:N=bt,R.copy(b.viewport),L.copy(b.scissor),k=b.scissorTest}else R.copy(yt).multiplyScalar(J).floor(),L.copy(zt).multiplyScalar(J).floor(),k=qt;if(W!==0&&(N=Nt),Q.bindFramebuffer(I.FRAMEBUFFER,N)&&V&&Q.drawBuffers(b,N),Q.viewport(R),Q.scissor(L),Q.setScissorTest(k),it){let ct=at.get(b.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+O,ct.__webglTexture,W)}else if(Mt){let ct=O;for(let Tt=0;Tt<b.textures.length;Tt++){let bt=at.get(b.textures[Tt]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Tt,bt.__webglTexture,W,ct)}}else if(b!==null&&W!==0){let ct=at.get(b.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ct.__webglTexture,W)}M=-1},this.readRenderTargetPixels=function(b,O,W,V,N,it,Mt,Lt=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ct=at.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Mt!==void 0&&(ct=ct[Mt]),ct){Q.bindFramebuffer(I.FRAMEBUFFER,ct);try{let Tt=b.textures[Lt],bt=Tt.format,Rt=Tt.type;if(!j.textureFormatReadable(bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!j.textureTypeReadable(Rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=b.width-V&&W>=0&&W<=b.height-N&&(b.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Lt),I.readPixels(O,W,V,N,Ft.convert(bt),Ft.convert(Rt),it))}finally{let Tt=E!==null?at.get(E).__webglFramebuffer:null;Q.bindFramebuffer(I.FRAMEBUFFER,Tt)}}},this.readRenderTargetPixelsAsync=async function(b,O,W,V,N,it,Mt,Lt=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ct=at.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Mt!==void 0&&(ct=ct[Mt]),ct)if(O>=0&&O<=b.width-V&&W>=0&&W<=b.height-N){Q.bindFramebuffer(I.FRAMEBUFFER,ct);let Tt=b.textures[Lt],bt=Tt.format,Rt=Tt.type;if(!j.textureFormatReadable(bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!j.textureTypeReadable(Rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let jt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,jt),I.bufferData(I.PIXEL_PACK_BUFFER,it.byteLength,I.STREAM_READ),b.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Lt),I.readPixels(O,W,V,N,Ft.convert(bt),Ft.convert(Rt),0);let fe=E!==null?at.get(E).__webglFramebuffer:null;Q.bindFramebuffer(I.FRAMEBUFFER,fe);let ve=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Vh(I,ve,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,jt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,it),I.deleteBuffer(jt),I.deleteSync(ve),it}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,O=null,W=0){let V=Math.pow(2,-W),N=Math.floor(b.image.width*V),it=Math.floor(b.image.height*V),Mt=O!==null?O.x:0,Lt=O!==null?O.y:0;gt.setTexture2D(b,0),I.copyTexSubImage2D(I.TEXTURE_2D,W,0,0,Mt,Lt,N,it),Q.unbindTexture()};let Gt=I.createFramebuffer(),ne=I.createFramebuffer();this.copyTextureToTexture=function(b,O,W=null,V=null,N=0,it=null){it===null&&(N!==0?(ps("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),it=N,N=0):it=0);let Mt,Lt,ct,Tt,bt,Rt,jt,fe,ve,xe=b.isCompressedTexture?b.mipmaps[it]:b.image;if(W!==null)Mt=W.max.x-W.min.x,Lt=W.max.y-W.min.y,ct=W.isBox3?W.max.z-W.min.z:1,Tt=W.min.x,bt=W.min.y,Rt=W.isBox3?W.min.z:0;else{let _n=Math.pow(2,-N);Mt=Math.floor(xe.width*_n),Lt=Math.floor(xe.height*_n),b.isDataArrayTexture?ct=xe.depth:b.isData3DTexture?ct=Math.floor(xe.depth*_n):ct=1,Tt=0,bt=0,Rt=0}V!==null?(jt=V.x,fe=V.y,ve=V.z):(jt=0,fe=0,ve=0);let _e=Ft.convert(O.format),Yt=Ft.convert(O.type),Se;O.isData3DTexture?(gt.setTexture3D(O,0),Se=I.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(gt.setTexture2DArray(O,0),Se=I.TEXTURE_2D_ARRAY):(gt.setTexture2D(O,0),Se=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,O.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,O.unpackAlignment);let de=I.getParameter(I.UNPACK_ROW_LENGTH),en=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Ji=I.getParameter(I.UNPACK_SKIP_PIXELS),nn=I.getParameter(I.UNPACK_SKIP_ROWS),Ns=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,xe.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,xe.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Tt),I.pixelStorei(I.UNPACK_SKIP_ROWS,bt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Rt);let Ae=b.isDataArrayTexture||b.isData3DTexture,xn=O.isDataArrayTexture||O.isData3DTexture;if(b.isDepthTexture){let _n=at.get(b),qe=at.get(O),Ke=at.get(_n.__renderTarget),Wa=at.get(qe.__renderTarget);Q.bindFramebuffer(I.READ_FRAMEBUFFER,Ke.__webglFramebuffer),Q.bindFramebuffer(I.DRAW_FRAMEBUFFER,Wa.__webglFramebuffer);for(let Ai=0;Ai<ct;Ai++)Ae&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,at.get(b).__webglTexture,N,Rt+Ai),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,at.get(O).__webglTexture,it,ve+Ai)),I.blitFramebuffer(Tt,bt,Mt,Lt,jt,fe,Mt,Lt,I.DEPTH_BUFFER_BIT,I.NEAREST);Q.bindFramebuffer(I.READ_FRAMEBUFFER,null),Q.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(N!==0||b.isRenderTargetTexture||at.has(b)){let _n=at.get(b),qe=at.get(O);Q.bindFramebuffer(I.READ_FRAMEBUFFER,Gt),Q.bindFramebuffer(I.DRAW_FRAMEBUFFER,ne);for(let Ke=0;Ke<ct;Ke++)Ae?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,_n.__webglTexture,N,Rt+Ke):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,_n.__webglTexture,N),xn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,qe.__webglTexture,it,ve+Ke):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,qe.__webglTexture,it),N!==0?I.blitFramebuffer(Tt,bt,Mt,Lt,jt,fe,Mt,Lt,I.COLOR_BUFFER_BIT,I.NEAREST):xn?I.copyTexSubImage3D(Se,it,jt,fe,ve+Ke,Tt,bt,Mt,Lt):I.copyTexSubImage2D(Se,it,jt,fe,Tt,bt,Mt,Lt);Q.bindFramebuffer(I.READ_FRAMEBUFFER,null),Q.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else xn?b.isDataTexture||b.isData3DTexture?I.texSubImage3D(Se,it,jt,fe,ve,Mt,Lt,ct,_e,Yt,xe.data):O.isCompressedArrayTexture?I.compressedTexSubImage3D(Se,it,jt,fe,ve,Mt,Lt,ct,_e,xe.data):I.texSubImage3D(Se,it,jt,fe,ve,Mt,Lt,ct,_e,Yt,xe):b.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,it,jt,fe,Mt,Lt,_e,Yt,xe.data):b.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,it,jt,fe,xe.width,xe.height,_e,xe.data):I.texSubImage2D(I.TEXTURE_2D,it,jt,fe,Mt,Lt,_e,Yt,xe);I.pixelStorei(I.UNPACK_ROW_LENGTH,de),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,en),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ji),I.pixelStorei(I.UNPACK_SKIP_ROWS,nn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ns),it===0&&O.generateMipmaps&&I.generateMipmap(Se),Q.unbindTexture()},this.initRenderTarget=function(b){at.get(b).__webglFramebuffer===void 0&&gt.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?gt.setTextureCube(b,0):b.isData3DTexture?gt.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?gt.setTexture2DArray(b,0):gt.setTexture2D(b,0),Q.unbindTexture()},this.resetState=function(){C=0,B=0,E=null,Q.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}};function Eu(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Me,l=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(e){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=i[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=wu(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][d]);let g=wu(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function wu(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new he(o,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){let x=h.getComponent(d,g);a.setComponent(d+u,g,x)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var{clamp:Tu,lerp:$e,smoothstep:Ut}=Dr,fn=.018,Ue=(i,t,e,n=.05)=>({bone:i,k:n,lo:t.map((s,r)=>s-e[r]),hi:t.map((s,r)=>s+e[r]),d(s,r,o){let a=(s-t[0])/e[0],c=(r-t[1])/e[1],l=(o-t[2])/e[2],h=Math.hypot(a,c,l),u=Math.hypot(a/e[0],c/e[1],l/e[2]);return u<1e-6?-Math.min(...e):h*(h-1)/u}}),Vn=(i,t,e,n,s,r=.05,o=1)=>{let a=e.map((h,u)=>h-t[u]),c=a[0]**2+a[1]**2+a[2]**2,l=Math.max(n,s);return{bone:i,k:r,lo:t.map((h,u)=>Math.min(h,e[u])-l),hi:t.map((h,u)=>Math.max(h,e[u])+l),d(h,u,d){let f=h-t[0],g=u-t[1],x=d-t[2],m=Tu((f*a[0]+g*a[1]+x*a[2])/c,0,1);return Math.hypot(f-a[0]*m,g-a[1]*m,(x-a[2]*m)/o)*(o<1?.6:1)-$e(n,s,m)*(o<1?.6:1)}}},Cu=(i,t,e)=>{let n=Math.max(e-Math.abs(i-t),0)/e;return Math.min(i,t)-n*n*e*.25};function q0(i,t){return(e,n,s)=>{let r=9;for(let o of i)r=Cu(r,o.d(e,n,s),o.k);for(let o of t)r=-Cu(-r,o.d(e,n,s),o.k);return r}}function J0(i,t){let e=[0,1,2].map(p=>Math.min(...t.map(S=>S.lo[p]))-fn*3),n=[0,1,2].map(p=>Math.max(...t.map(S=>S.hi[p]))+fn*3),s=4,r=e.map((p,S)=>Math.ceil((n[S]-p)/fn/s)*s+1),[o,a,c]=r,l=new Float32Array(o*a*c).fill(9),h=(p,S,A)=>p+o*(S+a*A);for(let p=0;p<c-1;p+=s)for(let S=0;S<a-1;S+=s)for(let A=0;A<o-1;A+=s){let _=s/2;if(!(Math.abs(i(e[0]+(A+_)*fn,e[1]+(S+_)*fn,e[2]+(p+_)*fn))>fn*s*1.6))for(let T=p;T<=p+s;T++)for(let C=S;C<=S+s;C++)for(let B=A;B<=A+s;B++){let E=h(B,C,T);l[E]===9&&(l[E]=i(e[0]+B*fn,e[1]+C*fn,e[2]+T*fn))}}let u=new Int32Array(l.length).fill(-1),d=[],f=[],g=[0,1,o,o+1,o*a,o*a+1,o*a+o,o*a+o+1],x=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];for(let p=0;p<c-1;p++)for(let S=0;S<a-1;S++)for(let A=0;A<o-1;A++){let _=h(A,S,p),T=0,C=0;for(let R=0;R<8;R++){let L=l[_+g[R]];if(L===9){C=1;break}L<0&&T++}if(C||!T||T===8)continue;let B=0,E=0,M=0,y=0;for(let[R,L]of x){let k=l[_+g[R]],X=l[_+g[L]];if(k<0==X<0)continue;let Y=k/(k-X);B+=$e(R&1,L&1,Y),E+=$e(R>>1&1,L>>1&1,Y),M+=$e(R>>2,L>>2,Y),y++}u[_]=d.length/3,d.push(e[0]+(A+B/y)*fn,e[1]+(S+E/y)*fn,e[2]+(p+M/y)*fn)}let m=[1,o,o*a];for(let p=1;p<c-1;p++)for(let S=1;S<a-1;S++)for(let A=1;A<o-1;A++){let _=h(A,S,p);for(let T=0;T<3;T++){let C=l[_],B=l[_+m[T]];if(C===9||B===9||C<0==B<0)continue;let E=m[(T+1)%3],M=m[(T+2)%3],y=u[_],R=u[_-E],L=u[_-E-M],k=u[_-M];y<0||R<0||L<0||k<0||(C<0?f.push(y,R,L,y,L,k):f.push(y,L,R,y,k,L))}}return{pos:new Float32Array(d),tri:f}}function K0(i){let t=document.createElement("canvas");t.width=1024,t.height=512;let e=t.getContext("2d"),n=96,s=i?57:58;e.scale(2,2),e.fillStyle=i?"#2b1a10":"#e9ddd2",e.fillRect(0,0,512,256),e.translate(256,128);let r=e.createRadialGradient(0,14,10,0,0,n);(i?[[0,"#e9d774"],[.62,"#b9c04a"],[.86,"#6f8f35"],[1,"#1d2a12"]]:[[0,"#a8642c"],[.6,"#7a4219"],[.88,"#4a240d"],[1,"#170a04"]]).forEach(([a,c])=>r.addColorStop(a,c)),e.fillStyle=r,e.beginPath(),e.arc(0,0,n,0,7),e.fill();for(let a=0;a<420;a++){let c=a*2.399,l=n*(.8+.16*Math.sin(a*7.3));e.strokeStyle=a%3?"rgba(40,30,5,.22)":"rgba(255,240,170,.30)",e.lineWidth=.7,e.beginPath(),e.moveTo(Math.cos(c)*s*.9,Math.sin(c)*s*.9),e.lineTo(Math.cos(c+.03)*l,Math.sin(c+.03)*l),e.stroke()}e.fillStyle="#060403",e.beginPath(),e.ellipse(0,0,s*(i?.86:1),s,0,0,7),e.fill();let o=new Hn(t);return o.colorSpace=Ie,o.anisotropy=4,o}var Z0="attribute vec4 flow;varying vec3 vRest,vT;varying float vH,vLen;uniform float uN,uWind;";function Q0(i){let t=new _i({vertexColors:!0,transparent:!0});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,i),e.vertexShader=Z0+`
`+e.vertexShader.replace("#include <begin_vertex>",`float h=(float(gl_InstanceID)+1.)/uN;vH=h;vRest=position;float len=length(flow.xyz);vLen=flow.w;vT=normalMatrix*(flow.xyz+normal*.35);
      vec3 transformed=position+normal*flow.w*h*(1.-.35*len*h)+flow.xyz*flow.w*h*h*1.5+vec3(sin(uWind+position.y*9.),0.,cos(uWind*1.3+position.x*9.))*flow.w*h*h*.10;`),e.fragmentShader=`varying vec3 vRest,vT;varying float vH,vLen;float hs(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
`+e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        vec3 q=vRest*205.;q+=.55*sin(q.yzx*.83+1.3)+.3*sin(q.zxy*1.9);vec3 cl=floor(q);float r=hs(cl),d=length(fract(q)-.5),aa=clamp(length(fwidth(q))*.35,.0,.5);
        float tuft=.5+.5*sin(vRest.x*31.+sin(vRest.z*27.)*1.7)*sin(vRest.y*29.+sin(vRest.x*23.)*1.6);
        float tall=.42+.58*r*(.65+.35*tuft);float thick=.62*(1.-vH/tall*.85);
        float a=smoothstep(thick+.16+aa,thick-.16-aa,d)*step(vH,tall)*(1.-smoothstep(.6,1.,vH)*.55)*smoothstep(.002,.007,vLen);if(a<.03)discard;
        diffuseColor.a*=a;float lock=.5+.5*sin(vRest.x*83.+sin(vRest.y*61.)*2.1)*sin(vRest.z*71.+vRest.y*57.+sin(vRest.x*49.)*1.8);
        diffuseColor.rgb*=mix(.54,1.17,vH)*(.80+.32*r)*(.90+.18*lock);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.12,1.03,.88)+.02,vH*step(.72,r)*.8);float dk=1.-smoothstep(.02,.12,dot(diffuseColor.rgb,vec3(.33)));diffuseColor.rgb+=dk*vH*vH*vec3(.031,.029,.032)*(.15+1.5*r*r)*(.5+lock);`).replace("#include <opaque_fragment>",`float rim=pow(1.-abs(dot(normalize(vNormal),normalize(vViewPosition))),2.6);vec3 wn=inverseTransformDirection(normalize(vNormal),viewMatrix);outgoingLight+=diffuseColor.rgb*(mix(vec3(.30,.27,.12),vec3(.36,.40,.42),wn.y*.5+.5)*1.15+rim*vH*vec3(.95,.86,.62)*(.35+.65*smoothstep(-.2,.8,-wn.x)));
        #if NUM_DIR_LIGHTS>0
        {vec3 hv=normalize(directionalLights[0].direction+normalize(vViewPosition));float th=dot(normalize(vT),hv);float sp=pow(max(1.-th*th,0.),26.);outgoingLight+=reflectedLight.directDiffuse*sp*vH*vH*.42+reflectedLight.directDiffuse/max(diffuseColor.rgb,vec3(.03))*sp*vH*.045;}      // \u6BDB\u9AEE\u9806\u8457\u6BDB\u6D41\u7684\u5149\u6FA4
        #endif
        #include <opaque_fragment>`)},t}var ii=i=>new Xt(i),ze=(i,t,e)=>i.lerp(t,Tu(e,0,1)),dn={orange:ii("#e58a3a"),deep:ii("#b4591c"),light:ii("#f7bf7e"),white:ii("#fff6ea"),pink:ii("#f3a3a0")};function j0(i,t,e,n,s){let r=dn.orange.clone(),[o,a,c]=i,l=Math.sin(o*19+a*13)*.7,h=.034;if(e==="tail")ze(r,dn.deep,Ut(Math.sin((a-.5)*40),0,.6)*.85),h=.072;else if(e==="ear"){let u=Ut(t[2],.25,.6)*Ut(.052-Math.abs(s[0]),0,.02)*Ut(s[1],-.02,.03);ze(r,dn.pink,u),h=$e(.015,.004,u)+.018*u*Ut(.05-s[1],0,.04)}else if(e==="neck"){let[u,d,f]=n;ze(r,dn.light,Ut(-d,-.02,.12)*.5);let g=Ut(d,.07,.11)*Ut(f,-.06,.02);ze(r,dn.deep,g*Ut(Math.cos(u*78),.1,.7)*.9);let x=Ut(Math.abs(u),.15,.2)*Ut(.13-f,0,.05)*Ut(d,-.12,-.05);ze(r,dn.deep,x*Ut(Math.sin(d*62+f*14),.2,.8)*.75);let m=Ut(f,.1,.17)*Ut(-d,.025,.055)+Ut(-d,.1,.15)*Ut(f,-.02,.06);ze(r,dn.white,m),h=$e(.034,.01,Ut(f,.04,.17)),f>.18&&(h=.006),h+=.04*Ut(Math.abs(u),.13,.21)*Ut(-d,-.02,.1)+.055*Ut(-d,.14,.22)}else e==="leg"?(ze(r,dn.deep,Ut(Math.sin(a*74+l),.35,.8)*.7),ze(r,dn.white,Ut(.115-a,0,.02)),h=$e(.034,.011,Ut(.15-a,0,.08))):(ze(r,dn.light,Ut(.44-a,0,.12)*.7),ze(r,dn.deep,Ut(Math.sin(c*46+Math.abs(o)*9+l),.15,.75)*Ut(a,.36,.46)*.85),ze(r,dn.deep,Ut(.03-Math.abs(o),0,.015)*Ut(a,.5,.55)*.7),ze(r,dn.white,Math.max(Ut(c,.25,.31)*Ut(.62-a,0,.05),Ut(-t[1],.55,.85))),h=.046+.034*Ut(c,.16,.3)+.025*Ut(-t[1],.3,.8)+.025*Ut(-c,.16,.28));return[r,h]}var Ls={white:ii("#fffaf1"),black:ii("#1c1a1e"),rust:ii("#3a2a22"),pink:ii("#d9a49c")};function $0(i,t,e,n,s){let r=Ls.black.clone(),[o,a,c]=i,l=.016*Math.sin(o*40+a*31)+.012*Math.sin(c*53+a*17),h=.06;if(e==="tail")ze(r,Ls.white,Ut(a+l,.8,.84)),h=.095;else if(e==="ear"){let u=Ut(t[2],.35,.7)*Ut(.045-Math.abs(s[0]),0,.02)*Ut(.09-s[1],0,.03);ze(r,Ls.rust,u*.8),h=$e(.022,.012,u)*$e(1,.55,Ut(s[1],.06,.12))+.018*Ut(.05-s[1],0,.05)}else if(e==="neck"){let[u,d,f]=n,g=.02+.012*Math.sin(d*15+1)+.05*Ut(f,.11,.2)+.1*Ut(f,.19,.24),x=Ut(-d+l*.5,.085,.115)*Ut(f,.02,.1),m=Ut(-d+l,.15,.19);ze(r,Ls.white,Math.max(Ut(g+.01-Math.abs(u+l*.3),0,.014)*Ut(f,-.05,.02),x,m));let p=Ut(Math.abs(u),.13,.19)*Ut(-d,-.02,.1);h=$e(.036,.011,Ut(f,.02,.15)),f>.2&&(h=.006),h+=.035*p*Ut(.12-f,0,.1)+.055*Ut(-d,.14,.22)}else e==="leg"?(ze(r,Ls.white,c>0?Ut(.31-a+l,0,.03):Ut(.17-a+l,0,.03)),h=$e(.042,.012,Ut(.16-a,0,.09))+.025*Ut(-t[2],.3,.8)*Ut(a,.1,.16)):(ze(r,Ls.white,Math.max(Ut(c+l,.185,.215),Ut(-t[1],.55,.8))),h=.05+.032*Ut(c,.15,.3)+.03*Ut(-t[1],.2,.8)+.025*Ut(-c,.16,.28));return[r,h]}function tx(i,t,e,n,s,r,o,a){let c=97,l=()=>(c=c*16807%2147483647)/2147483647,h=o.length/3,u=new Float32Array(h),d=0,f=new P,g=new P,x=new P;for(let L=0;L<h;L++){let[k,X,Y]=[o[L*3],o[L*3+1],o[L*3+2]];f.fromArray(i,k*3),g.fromArray(i,X*3).sub(f),x.fromArray(i,Y*3).sub(f);let q=Math.min(n[k*4+3],n[X*4+3],n[Y*4+3]);d+=g.cross(x).length()*Ut(q,.016,.05),u[L]=d}let m=7,p=new Float32Array(a*m*3),S=new Float32Array(a*m*3),A=new Float32Array(a*m*3),_=new Uint16Array(a*m*4),T=new Float32Array(a*m*4),C=new Uint32Array(a*15),B=new P,E=new P,M=new P,y=new P;for(let L=0;L<a;L++){let k=l()*d,X=0,Y=h-1;for(;X<Y;){let K=X+Y>>1;u[K]<k?X=K+1:Y=K}let q=[o[X*3],o[X*3+1],o[X*3+2]],ot=l(),J=l();ot+J>1&&(ot=1-ot,J=1-J);let ut=[1-ot-J,ot,J],mt=(K,tt,xt,pt)=>pt.set(...[0,1,2].map(Dt=>q.reduce((Jt,I,st)=>Jt+K[I*tt+Dt+xt]*ut[st],0)));mt(i,3,0,f),mt(t,3,0,B).normalize(),mt(n,4,0,E),mt(e,3,0,x);let yt=q.reduce((K,tt,xt)=>K+n[tt*4+3]*ut[xt],0)*(.95+.55*l());E.x+=(l()-.5)*.5,E.y+=(l()-.5)*.4,E.z+=(l()-.5)*.5,M.crossVectors(B,E).normalize();let zt=.0016+.0016*l(),qt=1-Ut((x.x+x.y+x.z)/3,.02,.12),$t=.78+.5*l(),Qt=qt*(l()<.28?.058:.008),z=(l()-.5)*.35;for(let K=0;K<m;K++){let tt=K===6?1:(K>>1)/3+.02,xt=K===6?0:K%2?1:-1,pt=L*m+K;y.copy(f).addScaledVector(B,yt*tt*(.95-.5*tt)).addScaledVector(E,yt*tt*tt*1.15+yt*tt*.15).addScaledVector(M,xt*zt*(1-tt*.75)+z*yt*tt*tt),y.y-=yt*tt*tt*.16,y.toArray(p,pt*3),B.toArray(S,pt*3);let Dt=$t*$e(.62,1.14,tt);A.set([x.x*Dt+Qt*tt,x.y*Dt+Qt*tt*.92,x.z*Dt+Qt*tt*.98],pt*3);for(let Jt=0;Jt<4;Jt++)_[pt*4+Jt]=s[q[0]*4+Jt],T[pt*4+Jt]=r[q[0]*4+Jt]}C.set([0,1,2,2,1,3,2,3,4,4,3,5,4,5,6].map(K=>L*m+K),L*15)}let R=new Me;return R.setAttribute("position",new he(p,3)),R.setAttribute("normal",new he(S,3)),R.setAttribute("color",new he(A,3)),R.setAttribute("skinIndex",new he(_,4)),R.setAttribute("skinWeight",new he(T,4)),R.setIndex(new he(C,1)),R}function ex(){let i=new _i({vertexColors:!0,side:Ne});return i.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;float faceDirection=1.;").replace("#include <opaque_fragment>",`vec3 wn=inverseTransformDirection(normal,viewMatrix);float rim=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.6);outgoingLight+=diffuseColor.rgb*(mix(vec3(.30,.27,.12),vec3(.36,.40,.42),wn.y*.5+.5)*1.15+rim*vec3(.95,.86,.62)*(.35+.65*smoothstep(-.2,.8,-wn.x)));
      #include <opaque_fragment>`)},i}function Iu(i,t){let e=i==="cat",n=new Re,s=[],r=(D,F=0,G=0,H=0,wt)=>{let rt=new Re;return rt.position.set(F,G,H),D.add(rt),rt.at=new P(F,G,H).add(D.at||new P),wt&&(rt.part=wt,rt.no=s.push(rt)-1),rt},o=(D,F,G,H=0,wt=0,rt=0,Et)=>{let Bt=new le(F,G);return Bt.position.set(H,wt,rt),Et&&Bt.scale.set(...Et),Bt.castShadow=!0,D.add(Bt),Bt},a=r(n,0,.4,0,"body"),c=r(a,0,0,.04,"body"),l=r(a,0,0,-.04,"body"),h=r(c,0,.15,.23,"neck"),u=r(h,0,e?.175:.185,.075),d=u.at,f=(D,F,G,H)=>[D.at.x+F,D.at.y+G,D.at.z+H],g=(D,F,G)=>f(u,D,F,G),x=[],m=[],p=[],S=[],A=[],_=[-1,1];if(x.push(Vn(a,[0,.425,.1],[0,.425,-.15],e?.155:.172,e?.16:.176,.08),Ue(c,[0,e?.43:.425,.18],e?[.15,.172,.175]:[.172,.185,.185],.08),Ue(l,[0,.425,-.18],e?[.158,.165,.165]:[.17,.172,.165],.08)),x.push(Vn(h,[0,.5,.23],[0,.66,.31],e?.115:.13,e?.125:.135,.1)),e){x.push(Ue(h,g(0,.01,0),[.208,.192,.195],.06),Ue(h,g(0,.055,.06),[.165,.13,.13],.06));for(let D of _)x.push(Ue(h,g(D*.088,-.055,.075),[.08,.07,.092],.06),Ue(h,g(D*.034,-.066,.18),[.044,.034,.036],.025));x.push(Vn(h,g(0,.035,.165),g(0,-.045,.205),.04,.022,.05),Ue(h,g(0,-.104,.16),[.046,.032,.042],.03))}else{x.push(Ue(h,g(0,.02,-.01),[.172,.166,.196],.06),Ue(h,g(0,.075,.06),[.138,.098,.115],.06));for(let D of _)x.push(Ue(h,g(D*.1,-.05,.06),[.066,.072,.095],.06),Ue(h,g(D*.032,-.08,.236),[.044,.04,.072],.03));x.push(Vn(h,g(0,-.035,.13),g(0,-.044,.298),.076,.043,.06),Ue(h,g(0,-.12,.205),[.042,.026,.074],.03))}for(let D of _){let F=r(h,...e?[D*.112,.308,.05]:[D*.112,.325,.02],"ear");p.push([F,D]),e?(x.push(Vn(F,f(F,0,-.02,0),f(F,D*.016,.175,-.004),.096,.02,.045,.7)),m.push(Ue(null,f(F,D*.004,.055,.066),[.052,.1,.04],.02))):(x.push(Vn(F,f(F,0,-.02,0),f(F,D*.05,.125,0),.088,.022,.045,.58),Vn(F,f(F,D*.05,.122,.004),f(F,D*.066,.086,.062),.026,.006,.014)),m.push(Ue(null,f(F,D*.014,.035,.06),[.044,.074,.036],.02)))}for(let[D,F,G]of[[c,.14,1],[l,-.15,0]])for(let H of _){let wt=r(D,H*(e?.092:.105),-.08,F,"leg"),rt=r(wt,0,-.145,0,"leg"),Et=e?1:1.12;G||x.push(Ue(wt,f(wt,H*.006,.02,.012),[.074*Et,.125,.105*Et],.05)),x.push(Vn(wt,f(wt,0,.03,0),f(wt,0,-.145,0),(G?.064:.062)*Et,.046*Et,.05),Vn(rt,f(rt,0,0,0),f(rt,0,-.125,.004),.046*Et,.04*Et,.03),Ue(rt,f(rt,0,-.137,.024),[.052*Et,.036,.066*Et],.03));for(let Bt of[-1,0,1])x.push(Ue(rt,f(rt,Bt*.031*Et,-.146,.072*Et+(Bt?0:.01)),[.021*Et,.025,.028],.012));S.push({l:wt,k:rt,f:G,s:H})}let T=r(l,0,.1,e?-.27:-.28,"tail"),C=e?7:5,B=e?.088:.085;for(let D=0;D<C;D++){let F=e?.04-D*8e-4:.042-D*.003;x.push(Vn(T,f(T,0,0,0),f(T,0,B,0),F,F-(e?8e-4:.003),.02)),A.push(T),D<C-1&&(T=r(T,0,B,0,"tail"))}let E=_.map(D=>({s:D,c:e?[D*.082,.002,.142]:[D*.074,.022,.132],r:e?.053:.041}));for(let{s:D,c:F,r:G}of E)m.push(Ue(null,g(F[0]+D*.004,F[1],F[2]+.03),e?[G*.97,G*.84,G*1.1]:[G*.93,G*.86,G*1.15],.012));let M=q0(x,m),{pos:y,tri:R}=J0(M,x),L=y.length/3,k=new Float32Array(L*3),X=new Float32Array(L*3),Y=new Float32Array(L*4),q=new Uint16Array(L*4),ot=new Float32Array(L*4),J=new P,ut=new P,mt=new Float32Array(s.length);for(let D=0;D<L;D++){let F=y[D*3],G=y[D*3+1],H=y[D*3+2],wt=.006,rt=M(F,G,H);ut.set(M(F+wt,G,H)-rt,M(F,G+wt,H)-rt,M(F,G,H+wt)-rt).normalize(),ut.toArray(k,D*3);let Et=9,Bt=null,lt=x.map(et=>{let At=et.d(F,G,H);return At<Et&&(Et=At,Bt=et.bone),At});mt.fill(0),x.forEach((et,At)=>{let dt=Math.exp(-(lt[At]-Et)/.022);dt>mt[et.bone.no]&&(mt[et.bone.no]=dt)});let It=[...mt.keys()].sort((et,At)=>mt[At]-mt[et]).slice(0,4),Ht=It.reduce((et,At)=>et+mt[At],0);It.forEach((et,At)=>{q[D*4+At]=et,ot[D*4+At]=mt[et]/Ht});let Ft=[F-d.x,G-d.y,H-d.z],vt=Bt.part,[Vt,U]=(e?j0:$0)([F,G,H],ut.toArray(),vt,Ft,[F-Bt.at.x,G-Bt.at.y]),ft=U;if(vt==="neck")for(let et of E){let At=Math.hypot(Ft[0]-et.c[0],Ft[1]-et.c[1],Ft[2]-et.c[2]-.03);ft*=Ut(At,et.r*1.02,et.r*1.5),Vt.multiplyScalar($e(.38,1,Ut(At,et.r*.95,et.r*1.15)))}if(vt==="neck"&&Math.hypot(Ft[0],Ft[1]+(e?.04:.03),Ft[2]-(e?.225:.335))<(e?.03:.045)&&(ft=0),vt==="neck"||vt==="body"){let et=Math.abs((G-h.at.y+.005)*.913+(H-h.at.z+.012)*.408);ft*=$e(.22,1,Ut(et,.008,.045))}Vt.toArray(X,D*3),vt==="tail"?J.set(0,1,0):vt==="leg"?J.set(0,-1,-.15):vt==="ear"?J.set(0,1,0):vt==="neck"?J.set(Ft[0]*2.2,Ft[1]+.02,Ft[2]-.3):J.set(F*.6,-.55,-1),J.normalize().addScaledVector(ut,-J.dot(ut)),J.toArray(Y,D*4),Y[D*4+3]=ft}let yt={position:new he(y,3),normal:new he(k,3),color:new he(X,3),flow:new he(Y,4),skinIndex:new he(q,4),skinWeight:new he(ot,4)},zt=new he(L>65535?new Uint32Array(R):new Uint16Array(R),1),qt=D=>{let F=new D;for(let G in yt)F.setAttribute(G,yt[G]);return F.setIndex(zt),F};n.updateMatrixWorld(!0);let $t=new sr(s),Qt={value:t},z={value:0},K=new Li(qt(Hi),Q0({uN:Qt,uWind:z})),tt=new Li(qt(Me),new An({vertexColors:!0,color:"#d8ccc4",roughness:.85,envMapIntensity:.6})),xt=new Li(tx(y,k,X,Y,q,ot,R,Math.round((e?9e3:2e4)*(t>20?1:.7))),ex());K.geometry.instanceCount=t;for(let D of[tt,K,xt])n.add(D),D.bind($t,n.matrixWorld),D.frustumCulled=!1;tt.castShadow=!0;let pt=new Ln(1,28,20),Dt=(D,F)=>new Fn({color:D,roughness:.32,clearcoat:.7,clearcoatRoughness:.25,...F}),Jt=new He({color:"#ffffff"}),I=new An({color:e?"#8a4a3a":"#2a1a14",roughness:.8}),st=new Ln(1,36,26).rotateY(-Math.PI/2),$=new Ln(1,28,14,0,Math.PI*2,0,Math.PI/2),j=new Fn({map:K0(e),roughness:.06,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:.5}),Q=_.map(D=>new An({color:e?"#c9742f":"#1d1a1c",roughness:.9})),ht=[],at=[];for(let{s:D,c:F,r:G}of E){let H=r(u,...F);H.rotation.y=D*.09;let wt=r(H);o(wt,st,j,0,0,0,[G,G,G]).castShadow=!1,at.push(wt),o(H,pt,Jt,.3*G-D*.1*G,.38*G,.84*G,[G*.2,G*.22,G*.1]).castShadow=!1,o(H,pt,Jt,-.3*G,-.34*G,.87*G,[G*.09,G*.09,G*.05]).castShadow=!1;let rt=r(H);o(rt,$,Q[D>0?1:0],0,0,0,[G*1.05,G*1.05,G*1.05]).castShadow=!1,ht.push(rt)}if(e){let D=Dt("#ef8f92",{roughness:.45,clearcoat:.4});o(u,pt,D,0,-.034,.228,[.02,.012,.011]),o(u,pt,D,0,-.043,.227,[.01,.011,.009]);for(let F of _){o(u,new cn(.013,.003,6,14,Math.PI*.8),I,F*.0125,-.062,.229).rotation.set(.25,F*.25,Math.PI*(F>0?1.05:1.15));for(let G=0;G<5;G++){o(u,pt,I,F*(.04+G%3*.013),-.05-(G>>1)*.012,.213-G%3*.008,[.0022,.0022,.0022]).castShadow=!1;let H=o(u,new Sn(F<0?.0016:3e-4,F<0?3e-4:.0016,.21-G*.012,5),Jt,F*.165,-.058-G*.013,.175-G*.006);H.rotation.set(0,F*-.42,Math.PI/2+F*(.2-G*.15)),H.castShadow=!1}}o(u,new ti(.003,.01,3,6),I,0,-.056,.23)}else{let D=document.createElement("canvas");D.width=D.height=128;let F=D.getContext("2d");F.fillStyle="#777",F.fillRect(0,0,128,128);for(let H=0;H<900;H++)F.fillStyle=H%2?"#999":"#444",F.beginPath(),F.arc(H*47.3%128,(H*91.7+H*H*.13)%128,1.6,0,7),F.fill();let G=Dt("#1c1312",{bumpMap:new Hn(D),bumpScale:.6});o(u,pt,G,0,-.026,.34,[.034,.024,.022]);for(let H of _)o(u,pt,new He({color:"#050303"}),H*.014,-.03,.357,[.007,.006,.005]).castShadow=!1;o(u,new ti(.003,.026,3,6),I,0,-.062,.336);for(let H of _)o(u,new ti(.003,.034,3,6),I,H*.018,-.088,.32).rotation.set(.2,H*.4,H*1.05)}let gt=r(u,0,e?-.08:-.112,e?.212:.262),Wt=o(gt,pt,Dt("#7c2433"),0,0,0,e?[.017,.015,.012]:[.034,.022,.04]),kt=o(gt,pt,Dt("#f0788a",{roughness:.4}),0,e?-.006:-.03,e?.006:.038,e?[.011,.008,.01]:[.024,.04,.01]);e||(kt.rotation.x=-.35);let w=new An({color:e?"#2fa99f":"#d9466f",emissive:e?"#4ff0e0":"#ff3f7d",emissiveIntensity:.32,roughness:.55}),v=r(h,0,-.005,-.012);return v.rotation.x=Math.PI/2+.42,o(v,new cn(e?.16:.172,.013,12,44),w),o(h,pt,Dt("#ffd977",{metalness:.75,roughness:.2}),0,e?-.088:-.095,e?.142:.16,[.026,.026,.018]),Wt.castShadow=kt.castShadow=!1,{cat:e,top:n,body:a,chest:c,rump:l,neck:h,head:u,ears:p,lids:ht,balls:at,jaw:gt,mouth:Wt,tongue:kt,tongueY:kt.scale.y,legs:S,tail:A,neon:w,wind:z,coat:K,layers:t,trim(D){this.layers=Qt.value=K.geometry.instanceCount=D}}}var Ru="a3OUgHJ+n4B2hrWAepLcgHaT74A+Tn+Ba5H2gFRsr4BOZaeAR1ykgFRttIBmh9+AQlyfgTxXn4E2TYuBPFScgW+P9YBrgsWAeYylgGd7noBcbpSArMf5f5q03H+atct/mrK9f4ygsX+appV/jJd9f3WDbH9ygGV/fYZmf6yyb3+pqGx/j5Bnf4mMZH+dnmd/iY9kf4mRZn+Rmmt/ra9yf42Qa3+BjXN/4dWbf869fH/w1I5/48y6f5eo3X9TYIiAbW+FgMXCvn/22IN/jHI0gJByLYD7zFZ/0rFMf5uKQ3/m1Ht+wrR5fpmSeX6Mi35+kJWQfp6npX6xvrZ+qry9fqnAuX6pxsB+u9rQftXm4H60xN5+r7nifsHH537I0Oh+zdXrfsLO5n69ytp+tcLKfrC+uX6hsad+o7WhfrfNmH6wx5B+nLGQfpitjH6bsYh+p8CTfpehk36Vlop+nJiRfqiy2n6nrL9+qq7OfmpqhH+zq5l+k52XfpKjmH6ImpB+fo6Lfn6Ni36Fk5F+eI2ZfniOpn5+lbh+karIfp6zy36ktMR+qbC5ftTHtn7lzrZ+2cW3ftXDu37m1r9+2dTNfrK2vH6do6p+k5ukfpyooX64yLV+3vr4fneMnn99k7t/do7Df0JTgoBIXqCAVXXTgF+G8oBjh+eAYHvLgFpqoIC9lxh/rYkYf7GKEH/SpBJ/xKQif6GfSX/V41V+fYhqf46qxn9wgGN/zOiwfmJ5hH9+ocB/UGuVgIquzn+GqsZ/fZVff4GDFH+WihV/+vIvfneHW395jGl/9PiKfouAQX+jlFN/sqFjf6GOVn/Cs4d+s51LfrmSDH7Qozd+gYF8f6iutH+6qaZ/UFyNgHyKqH+xv1x+qrxcfoCQM37J2hF9dIAGfp6zS3672JF+jptOfoWGNX6khA9+rpYVfqyiMH+utQ5+5t00ftXPfX6borp/lJeCf4SUkH/J2ZR+vbIQfo2HF36Xgg59uJ0RfIB0C33y4Q99hXQDfoxyA377zAx949gOfbi9DH2/sQl9qp4Ifb/IHn3X7B59scwFfafBD33N6yR9yehEfXeKT36Rqm9+kJoffnqCC37c7yN93+kqfeDeHH17hUV+dIyFfoKq+n5JX4x/cZLDfrLcxH10mqx+UGybf01nkH85Uo+AR2jEgEBapYA8VJqAX37Bf2+Pvn+No7d/ipigf4+EHn+NiTh/y9VkftnRKX6Ypn5/aYe4f4Wafn6Pdhl+uZAofvTKNX2Kf0l+6Mg7feq/I32hhhd+4bYlfohuHX+bk3d/88Y+fsKZGn6ViBp+lZEcftvHH36ikRh/v60Xf4WIIX96ilN/iqp1f8DYaX+ptZN/pJ1ef5V8EX+UhQ9/n5MRf+DHFH/axg9/sqoKf5aMFn/QxFB+co/kgDZNkYE7WbOBQmXTgSlBj4IsR56CLUiigixGnIJOdfiBSW/mgSxEmIIyRICCLUSQgld8+IFTcuOBT2S4gVpstYFMZ8uBPF7KgTpav4FCaeiBRnD9gUNq7IE1UJ2BWYHmgHyOiH+Li1d/npwifuf2RH2Njh9+zc9YfnaIqn/t/q1+wKpFf+bqF36LpQN+yOAIfc/TIX2TiDN/8foYfoGFEn+RmUJ/4PN1f9LvZ3/T5qB/Tl2HgHB/r3+kqV1+3NUyfsCsC36EaQ5+glcMfsKjDn3vxBJ8i3EJfqKUB36dkQN+8vYCfcTXBH2frQh9k6gEfay/A32ntQR9jpkIfeH5DnzG1A99hZMOfbfewn2BqdB+V3emf2iHnH9rhoh/bId6f2OQ/oA4VKaBO1eygTpYuoFbhP6ARmSXgERr5IEsRp6CLUimgi1IpIIsR6KCLkqqgi5Lq4IrRZ6CRmvlgc/pxH6vohB+qp4LfrChDH6dkgh+iIwIfoiLC365sQ9+/fgXfvDtEH727xd+jYUMf5yVDX+Gew5/0cMSfrqoFH7cwBd+0aUVfquFEX73sxJ+jmkKf5JvCn+aihd+incQf7KhDn+eog1/kplAf/vuIX6xnBV/+9Qbf6iIDn/Dogx/q6YSf4+PE3/Y1yV+wr8dfn96FH/d4ip+6NctfoqGGn+SnCZ/8PwxfpOdHH/f5CB/qK4kf5mhJ3+doCN/Zn2Ef5SgHH6exqB+VYDtgCY8h4IvTLCCK0ScgkFn4IEuR5KBR2nEgCpAg4FSffeAMk2egShBlYIsR6iCSHP9gXughn/P7Sh+z94gfnGSnX+KmjJ+n7ggfqSuEH6ephR+tLoPfsnSEX6Yhgt/ubsOf+HzEH6jsld/UWy2gHuAP392gVh/xdAPfpSkB37Z3xp+u8FAfri7iH6CjXN+jpQqfpy4ZX66yRx+foMLf7CuC36Leg5+jnoKfYuUDn1ygAZ+1/EIfXCGdH7HyEV9lJ8qfaGpZn2wkiR8tY4RfPn6C3y8rw196tMpffzrHH3j4C595PsmfavW0H6fq6J/gpCgf0FcnoBLabSASmiogEtx04BTedSAOVezgVFyzYCw2Ld+daHuf1t4hn+Tv8N+g6CBfprKxX5ScJZ/hpVVfomADn5je49/i5g8ftHiSX6Jn0Z+hIwkfn6GDn6Qkxd+0NIlfpWXBn/cvAl+2b8SfrCPD3+plA1/yrcVf6mVD3+dhhJ/n4QOf5R9DX/dthd/pYoZgL68Pn6TiBV+g2cMf4ZvD3+RhRp+o5kXfqCrFn7E2hN+iY0Rf6GdEn+gpRR/pKYSf4N/EIC/xRx/l5kQf+DjIX6FeRB/3NsbfqSfHH+AhxN/2tIkf4mTEH+vuh9/jpsmf5+5i3+kyMl/sdS0foagI351iiV+sdacfnaaxn+8x0J+u9jqfzBIjYF2ntt/tNzpftv4iX1bdIh/VXOVf2V3jH+Em8B/MEmRgShBl4IrRqOCZJDegI6lTH+JkyB/or2hf2p/ZX98nK9/objof67I9392l75/3OJaftfkLH56iwV/9vMXfs7HDn7G4EJ+t8ISfpSdC36xtBB+vsENfoCGB36Jjgp+9MwVfaefKn6Cgwd/2MYKf4mLCn+BeQt/4dEVfrS7K37P00N97+UufYuLA37i2BN+WmqRgGV7voA9UoqAzuzbfbbCK31OZZR/0Ppifbfdw35IXYOAhaKxf1RppYBOZKGAU3frgExioYBzkrB/o8CdfoCHL36Ut7d+kKtbfkVciIA6V7yBL0aVgTNIlIFzksd/tufwfneTZH6Ms6p+T2l/f3GAHX6QnBN+oK4Ufq3VqX5gdZCArdLof7G7G36ntQ1+qrMQftnlH36dphR/69ENfoF8IX+pq49/oql3f4GBEn+lrRh+qbEeftDbHH7Izjd+1MgcfvvtEX768iJ+kZwUfqGoFn6TkhJ+/tElfbOhH37c3ht+g5AUfrzIGn6jrhN/p6oXf77KHH6ssBx+m5Unf7yrG3+npA5/+/QefuXUIH7z2R9+gHURf6+sIX+3tCJ/d4EOf8DVGn6Loxx+lbiLfmqLvH92jSB+jZ8efqy3Mn6szpZ+f4xTf4WGH3+bpjJ+gYcWfrGmE37DzGF+4PqqfjpUoIE6WsSBNVKxgUJn4IEmPIiCKUKagipFoYJHZ7eBPlyvgUty8oFIcPOBdpnpgD5Qi4FFXbCBOkyIgUdo3IFhcLeBaWqLgWdpgoF5gIyAeIlrf5SMIH+3uw5+vLVIfr7Bbn6ytix+zMhCfsrk2H6Bi1F+iIYLfszLGH6GdQZ/kIIKf6mXEX+OkkJ/n5Fcf7jE8X9bdbeAgoAkf7O5LH7O0Xd+hoA4fohiKX7ltSp9tMUJfnyTB356j0l+nKMzfoyfQX7y+ap+wNLtf2p+uYBtiN+AYXe1gD9YmICSljV+wtScfr3W0n6nu4h/WW64gFh0tYA/WraBTnP1gUdgtYEtQYqCQF29gUpmq4A7VqyBL0SMgi5ChIJbfdmAm6x8fqHC0n6aiSx/mLOXfkhkqYCpnjR/gHgYf4SBIn+Dcg1/1cMgfru9HH7I00R+pr+zf5CkhH/f+0l+6/ctfoqFDn/GyRh+kJsYfnyJTX+Oo2t/4fpnf+DnFIDL1ByA79gsfoJ5Fn/Zww5/0d8hft/pJH77+Sd+ioIWf4Z/EX+Pgw9/gIMcf7SjIX+eoBt/nYchgMy6F3/q+hN/iIoVf5SOG3+wsB5/vMcPf9/0GX6frSV+7fVHfoaOWn+PnTJ/qcQnfrrg2H56k5V/pbxafsDfhX6twDl+bJX9gD9duYEsRqKCLkyzgi5KsIItSa6CLEirgipDoIIqRqeCKkWmgipFpoIrRqeCL0qpgi5Ip4IqRaSCKkSigilDoIIoQZ2CK0KVgr+qj4HTnEeBmHE1gcXM9YCbolaA09EMfqegIX6apSF+oMBKfpOcD37CxBx+yM0QfpmfDX6TnRt+madMfnWQnX/O0Vt+e4tbf4aKP39qfqmAjJ2Hf4SQXn+Wr6B/tKoPfune7X6jm6N/9/CAftnzY321vBR9w7YdfZaea36nlxl+gJINflVnmYBhgO+AaXSQgIeS04AzR5CBWXvpgE5fj4A0T6+BPlvCgTBEioFjdLSAZHaKgEdnzIEoPIOCaXmTgUljsIEnPYqCMEqogjJNroIxTbGCVX3ugFx5jX+OsNl/lKY+fpe7m353hRp+gpsnfrfMJX5/igl/yMkMfpGJCX+1rgx+oqYQfpSiD37i+xd96PMgfamtIX7MuA1+kHcJgJ+XGH/Utwx/hIQTf4mKFYCboBiA5/QYf+LVHX/d3zx+8eUwfp6deoB3gFCAipUgf+30J36upRZ/kZkUf5iUJn/RzRd/y7gYf8W1F3+vry9/ioMOf6epDX+fpBN/ztkifrvOFX6jrkt/gJSXgFhtm4GMq+WAn7ytf8XdQn6YsSl+WYL2gDZQn4FgfaB/o8i6fq7Lmn5qhIV/K0SXgjBOuIIuTbaCLUqxgitGpIIrRqOCKkWkgihAmYIpQJSCU3fsgVZ9/YEuQ42CVnr+gV186YEoQ6GCKEOlgihBnYIqQZKCcZHpga2/y4GuxPqAcn+EgcDPV3/q9RZ+trwKfvXzaX6BfiR/sacOf4+BDX/QxAt+0tYXfsjMOH69v7x/g57Af5KKJH5qjcR/Y4CPf1Vol4Bzi55/V3vtgFl45YBVdeCARV+fgE5swICJr/5/cYS5f/HogH21xMF+pLjRfqSKRn/82Cd+0LAVfoVyFH+cknl/hGgjf/vOTH5OWYuAU2SqgDlMkoGGkNCAdpHhgE5x54FCYtSBO1m7gUNl24FJY8GBbobdgE1s0YFOY52BPkuAgnyEoIBPZZ6Ao7l1fmmHlX+WrUt+nrd7foWSF37K109+4fYkfcfQKn1/hxd+ppwJfo6PE36kpQt+lXcJgNnaW36Hgw9/tpEGgKiFCH/31Q9+kngPgLSgFH/f4x5+oqYTf6qoFX+Qgw5/mJ9Bf4BxEn+flCh+6fF0frGxH3/m7R5+/PkifqmrFX/EzRl/q6gaf8/JUYDR1il/xs4Wf5+oF3+dnRl/jo0bf9DDJn/r5B5+kJ4YfoCNWoB8hVaAoqp9gMrVXX/I3m5+1+JQfp6WFX+duEN+kLNjfouvkn6OpUt+mrRofnSEfX9af+CAM1C1gi9OuoItS7WCTXPxgTRJk4JXb9SBlpySgfHOYYCsn1OAvq9kgJywtIAuSamCK0OcgipEo4I0SYeCT3fsgaKYP4HhwiSB07gzgY6n4IHcxUSBva0XgdXMZICUj0eBsqY+gJiceIC0smF/pKInf/joJ36LhSd/490kfo2CHn+10Up+qbc+fpalK37V6Tp+jp5jf62+Nn7x+Pt+VWWPgDlQiICvtRF+3uylfmF1qn9rhMZ/hXNCfqqdP36TgTR/knQff9KkHn+ohiB/2ceAf5iYW399fYOAQFCDgUNcwIFEVaKBUG7igXeO4oBVbbqBO1OqglFksIGMnuWAbXeXgeji0YC7trKA89Zef9O2TH+AcjuA5OSmf7WeUYDTpCiB7vLkgPT7/X+Gk1x/h4stf9H0+36eso5/4P7EfpqlYn9ug25/iY4Rf7m0EX7Cmg5/mIAPf4x6Cn+KfQx/p6Iqf7CjEX+UkhF/yqoYf6WVGn6TkBF/nqNHf/noFH+TkQqAiHwLgNzJHH6Pix1+lHsMgMi/FX/70Rh/gXAOgOLEPoDx54iA6tUagJCRJn/W5EN+3tw0fpWVF3+0tiN/yd4tf5qnHX+ut2B/oKpZgOX3gn+cryl/n65df7C8fn/B0TF+m69XfpmvbH7S9ux+XXSBf0pv5IEsRJOCQ1+9gTBJoIIyUsKCNFTCgjFQv4IuTLuCMEyzgi9LroLcz5iB/c8rgcuiJ4HOtEGBaIfngWqN2oGywoqAkIl2gb6uaIGxhxuBinQLga6FD4Hq1CKA0bgjgN7AO4DGsBqAiX0OgeDgJYD+9mOAiZJXgI6OTYDr4xt/n5c4f+fuMn7q8yB+hYAKf8/BIn7Cuw5+qpwYfq2nN37bxS1+y8APftGxIH+Slgp+h38IfoqHC36CdSR/w8FdfqGhcH5ccaV/vM7Xf6CKMH/u1lR+m3gXf7SVKX/ToDp/18Wif4RlNoGxjU2AybiUf3+L2YBdeNqBR16xgj5TnIJphOaBUl+HgYCQv4GojmqBoqO9gbSYeYGIh36AoJKEgMKhXX/UtDp/tJ4NfqmDEn/Hng1/v68hfrnLkX630qd+cY2+f6SrM36FkCd/ZXyAgKrFf397jomA9fpOf5CZT3+hjxZ/wrYPfoCID36dkBV/+/UdfqGKC3/gtRF/pIcPf9O5H3+ysxB/q7QQf/vxGn7YnQ1/kHUKgLWvKH7GyxR/jY0RgOrUIn+5pBOA7M8Zf/vZEIDa3ih/ioQUgJ2YIH+rnh5/p6Ahf73KnX+buKB/0eoifuD2H37X8Vd+p7s6fm9/Pn+MoVV/jJoYf7rPcn9rfomAMUmXgjJJl4JCXryCTW7hgkNl2oJBYtaCSWnZgkNj1IIwUcWCL0/Dgi5OwIIuTb6CMk6wgoJrFoKabwSCyqAjgZyOWoHk4JuA281HgMGqJoDjxEOAin0tgd21GoCFZgiBlX8Ogcu7EYDv1hN/9vAMfpGBB3+Pigh/3+AQf7+7DX/UuBB/iocYf5+fCn+plxB/gn8Lf7e+HX/m5wx+pqAWf8XmhX6Sn4B/eot8f/j4YX7lySR+tbcZf+v6En6isQV+m5ETfqSdGH6PpsV/qpZsfzJGkIFJWpCAfY7Df/DZbX6qlmx/8LUcfo1iEn+JYhmAjmgcgIJeGoGceUiBd36wgXOM8YFbYo2BipCogKKt639yjeSA2LdngLO43ICYiFl/gnI7f6WMJ3+kmR5/3M8Sfo97Bn/IoBR/lH4/gNbV5X88T4eBX3W2gJuTRn99jYJ/nrNKfrjdz3/C5Ox/hXoZf8rOSX6CkC5/s8VQfsPYKn6fnBx+u7kefpODG3+PfCN/9scZfpJpCYHpuRx/rpoOgJ6CC4CGbguAhXoRgIR1DYCTdxCAn5E6f4+ZhX92g3eApqcmf7OzQX/o3Xh/zcEsf6CXPIDA1SF/9/ZIfpGcJH+dmyB/oaYof4CeoYC4zXl/y8eugKK0xYDt+V1+bYWugJ2vjn/DwUd/5Nc8f7S8WH+lvsh/L0eTgk1w6IJhgfKCUXLnglh46oJcfOyCR2jdgjtc04IyU8qCL1DGgi9PxIJLWoeC6t16gcm7f4GObxaClpqtgZaSaYGFfiyB5NZAgOu9FYCwlCCAuZUWgJWDDYCehgaAiocOgOTcGX+4pBJ/5esTfoR8EH+gmhV/fYMRf+PdNX+ioRJ/np45gJSGJYCOhQx/opwxf5KOKX+eniF/j51nf6uye3+Kj1N/9fppfmd6hoCttmWA6+tefrG5L36urmt+opk2fqW55n+ScCqAj4l8f5GLZ3/G0Nd/moZPgK2FLn+hiEF/jH1BgIBnH4HDqlSAxJ5ygFJfl4FweY6BnqOfgOXGb3/Blyh/gWsngPjLQn/QnTaAtZMif62JQX/WrjZ/oHwVgNygFICsfhGAwKQSgZN6EYH60jWApbHSgJeTV4Byj7WAtbRzf8fIPn/9/uKAl6V0gXWOtICisAN/nKYZf7bQXX6QufF/Z3yQgKSuhn+yvxx+5N4iftv0p3+kmi99sIotgJ58IoH56wyAnqAHgJ2TH3/HyxZ/hHAXgIxvF4CEex9/satCfmmAqICQkz9/lZpIgNvuyn/czyJ/kJqRgLfFgX+PiCR/jIg2f5GTL3+NkSp/3+A+fqOnJH+MkWSAkqCtgGx9sIFifLGArNW/f5ejL4CJmKOBi6j7gVJqv4JSbcuCVHf0gkRo6YJAZOOCRmnkgkBj34JBY92CPF/ZgjdZ1IIxU86CMFLLgjBRyIIvUMaCzsfTgfTKRYGUg1qBk5JegfTKGoGRdxOB+eNngNK8XoDhuy+AuaMXgMOtEn+wlhJ/v6cIf66TB3+gqAV/sKAMf9HfA365zBV+XnSogHqZoICTnBaAh3cQgLrAYH+poSd/xrlBf+biJn7x6DN+2+wsfv38Mn6EiTJ/mKGZf4+kyn+JikZ/QVqfgExq14BScsCAt76ffuWyK33dzJ9+q7ezf5yfin+PgEh/jGUef66NNH+mjjKAknAmgfSyJoDHnEyAPlSogUBWqYHq26J/3L1mf5p6IYDOozuAzKcJgLuPEoCyhA+AmIFEgMWYIYDywj2A/c1AgIxkD4DwxTR/27kmgMyPMICYj3WAgW8xgMO2X3+TjzV//N5Cf7ysO4BSZIyBiZ9wf4ejoX+TpEt/kJw3f5WfSH/h7qp/tcquf5abEICdkBiAj4w0fpKDKX2OkxR/p6MVf5yeCICHfBh/f4VIf8mwJH/61Cl/4rAbgMO5PH/g4Fh+gokugP3oIn+Xo0yAys4xf36JT4C5tzF/hIYvf42HKH+WnTJ/5f3uf7azZX+qtzt/jpx7gLi0KX9abpiBWG6YgeDqbn++1yF+iJcYf2Ryj4GEnvaBS1eFgzxNioM2R4WDM0WCg1R494JEaeqCP2Tkgj9j4oI9YeCCNlnZgjRW1YIyVdKCMVTPgkRWiIKIo+GBzrdPgYJjEYLQoBiB250XgaODHYGzkyaBiHg3gaCXiIHkylCAvaAqgKOJCICEdAmAlX8If46PI3+JjCx/wNoCfpqYDH+enR9/9PoRftXeCH7iyyd/2bwif7+0Ln/Gtih/wZwUf4mOK3+PlUR/tMnnf8zPcn53lt9/gKLXf+vvbH6XqWt+Znyvf6u3eX6enTp+7+umfa2vYH6qmk1+ooJIf/7YLn6CahR/rJQ8f6eTUoCiq92AqYtKgKGHNYBvdZiAgIeagLWscH/QuFt/6LIsf4ZtJID7xSl/ypwVgKWGFICujSmA3eHdf3+NzYDoy65/zK1of76MIn+KZyCAnWoUgLWVQoDkqyOA+bQzgLKhToDn5OF/2fAofa/GZH6XtMp/ip1mf5u+y3+NjBp/3OkxfrLD6IC8wH6AdIJdgL/BWoCxunx+6dVJfK7BD3+colF/5N45fri3DYCGgQ6Au8Ief9DEKn+DaBKBlJA5f7zDdn++rSCAgncagcfFTH/K1zF/laAsgImFIIB9iW2Awscyf6SkMH+gpip/j6zYgN+2J4C1xpl/srJGf3SBJX/a8Gt+5fmWf4CIF39/ihh/j5xIf2NviIFwf7SDTl+cg2NzqoNXZ5+DP1CMgzVGhINOcvOCSGzugjxh5II7X+GCNlvbgjVZ2oIzV9eClKvPgbyvY4HQpSaBzqolgauFGYGihRqBl4MZgZR5GIGHbBGBq4QKgeWsD4DqujKA7LwwgOHBGID12naA++BggMK4Pn/s9gV+5txyf+XdXn/y8wN+hHoSf7yvIn+AbB6A2sMXf+jaDH6yrQd+tJsWf4l8HX+uumF/h4o4f4SFTX9kf8yBU2ysgGyI2oBYaZeAhoEqfnKCpX+VpqZ+jJVqfpWRS37GvGJ+h31ZgJB0MX+jghN/2a8bf8/SxX+8zPt/V2/FgDtNlYFJWpeBsKltf+m7Sn/htzB/hGgkgNOtLoDlrxuAnYAWgJ53C4DztRd/lXgTgMWykoCGb0GAw4UXgLOBCYCrgRGArnkIgLB7F4GhekCB0ryKgKG17ICcp8CAPVGJgUtlo4B2hC1+2e4/fsTYeX6TtfOAeYu5ge/9+X+Xohh/4v3Ef9rgen6NgjJ9qJo+fczIRH66yDB/7Pc9f4ySFoDx5Cd/zL8pf459KH/BtjJ/0M89f4F8HYDc4YmA9PfFf6ipOn+wuyGA9/VLf4OLQIC3vzl/2uRMf6yqLn+WmxOAp6YbgJmwm4C5yox/3OZtf+X92H+Wq3aAaYPGgbzCwoGCi2mAZ3qzglJjoINqe7WDXW6pg3eHvINgcKeDVWaeg1Njm4NJWpODbozuglp3woLR57eBnL/TgXqSm4GGjFGBy7A7gbSRFoHr3mWA8NxIgJV6D4HTshOAt50WgNanDYCecweB+68OgO+3IICLaBuBhmULgZh8FYHctBOAyKITf/fBFn+IfQx/3q4Rf4eAB3+hmgl/inEZgLKoP4DfzEuAzq0Wf8SzCH6klhd/3MsMftXRFX6sunF/pLGXgENXlIE4TZWCU3HRgTpRnIGHqvF/YXGRf+rWhn7Wv25+lIkif5J3Dn/Vrxp+gGYUf+G9MH/+2iB/oIMQgJ6RMIBMYZqBYoDXgVuC+YGhr8WAu6yAf72nR3+GbieAim8NgIJoCoDjrRZ/h2kMgKB4CoDjtzSAjpm3gJaPq4CuhkeAv4UbgMmODoDvsiWAk2cTgZd4G4C+rzV/sMKRf3J/joByiayAX3rKgVhxxoJbb6CCQVqfgarMx39hfMqBXXbLgqu4WYBZbqWCt7FwftvGWn3OxDp+kowlgOS+HoDx7ix/nqEYgPnoWn6AaReBzMk6gJiZQICUjDeAh5BsgN/994CLiiyA2t5Zf56gKoCysj+A5u9Hf/P9TX+VlCGA1us2f5CVLoDl7VV/gZGNgI2OS4De1Sp/wNhwf8fUnoBPaLaCSl+agnKKxYFkftKCYXGlg46f2YNvgr6DWGupg1lrp4NQYp+DTV+bg0FTkIOOn5OCiosigqyzKIGfpByBiY8Ugfb6NoD38TOA9vI6gPfhJIDXwyWAjXoUgfbgF4D92yGAjWoMge/BKICYcgyBgF4MgYZpGoH1tSGAvp0XgM+zFH+AbguAgGsRgNvEL3/ByhB+8OkafvfTEn+qlQ5/p48QgIZyE4H4wTyAinsYf9i/HH6gkg5+yr0VfvXeW37q7j9+iplvf113toCkueSAjZNzgLm+i35jeKh/R1uNgH2LbX6Bbhd/g3Aef7+nKn753jF+tqQ0f5qEDH+Jfxl/oKV7f8rn9X+WjkGAoptCgKika4DRuT1/pooqf7SIEH/HoxB/47cjf45oD4Cweg6Am3cbgIFuK4CFjKeAlKLkgJd3SIDNolaAoXsqgNaKHYCyfDSA48KPf9rV8X/izq5/eYzHgGR/14E5S4KCiaLogYme5YJleK+CepXggdbyWX+KlFiAoZk1gLC0TX/qz3F9lIRGfot9KX/HvyZ/kJQagMO/dX/m3zx/0MA+gKGTHoHs5oGAl5ZBgOPfTH+Qlj6A+flRf7CqSn+bljuA8fVaf8nOZ4Dg6zaAn6dVgdjsmYCTpaaBe4BYgZWkdYBccKSCaIHQgkVZnIM8ToODTGCWgqO5noBqg7qBOkyJg3qQ1oOQpOKDWW+2g0NZo4NPZKqDZHi3g0ZanYNEWJqDSVmIg4uVOYLb2xeBio0Ugbi4FYHg2ReBiowPgcfOIoDw9VaAmIwzgeLNLoCvoBuAiX4agdehFIGYbw2B97AjgJ94D4GkhSmBzL5qgLylPn/btCSAs5pBgMOkUIDarBWA2Ksgf+ndRn/SsTCAl40Hf5CACn+PfySAgG0Oga6FJIDl4TF+v7k1fpybC36rpBp+ppYZfqynCH6fqhh+3NIcfoR5CH+ZiAh/pK09foiNUn+UnD1+hIxcfrm8ZH6NimJ/on4ef5ONF363qhF+nZcTfsKxVX++ztJ/7dshfoR1Gn+clCB/k30zgJKIUoC0jg1/zKMbf86SFH+ufRl/j3RPf8GIIH/MoSV/+9mEf6F4MYDtsDaAiWkygZluGIH1tjGAhYmZgJR/WICrqax/4dzef4Kc74DPvmR/jomUgKGv64CntOOAuMfzgb7L64GEikSAtr51gNTfjICRlC2Awshjf7qVTH6LeDN/k6rXgO3ieX62tFF/d4aWgZWLIYDVyCuA7+klgLStM4C3tVZ/z81Qf8LHbICKiDuAj4pDgNriq4CepoKBZXaXgqysTIHS21iAxs1QgH+NgIGDk6CBcYJ8guLtToCQq9CBaojcgkpjtYNKZb6DPVKTg1Bst4IyRYODTmGeg3iO0YNof8eDPVWlg0deqoNEW6WDPVOdgzZNl4OAmrWCgIYVgszTHIGXmRGBysYMgaWgDoHz8BaA4+QlgLvFWYCrp1iAvbotgKCQIICDdROBvq0ngPjcNoCtiQ6Bg2IPgfm4JoCdhxWA88IpgMeVFoDGtRp/pJo5f93QZn+lfhOAinYVf87AP3+IklV/qqk1f5R6G4DCri6AztBdf6u1gn/HzT1+nJYGfoeNAX6EfgZ+2eMLfZWUBX7nzhN+sKYIfriuC36ttRR+lJQNf5eud36ixLR+lIYYfol5Hn7ly2B+hoASfqObG36snxl+jIURftnKGH7Jwhh+wa8UfvLsVX6oly9/rY4Qf4hvDX+kgwt/hXIigMmbEX6Lagl/tZM8f+enFH/Ajxx/87MxgO6yWYDonRWAx4oXgM21eIBHYreBmpN6f5yPZ3+UdyF/y7+jf6Wy0YBhes2ByNfHf4yMb3+EhGuAXmqSgvn+64CzsD6Ay7YQgNnHeIB1gp2AuqFeftS/Q3+ktNqAz+n0gKutSYChsdCA0tRIgPfjVID5+F9/hoI/gIWHSYG8wk+BiZFfgsvJS4CKiViB2daAgIB+SYHC172BgIhRgubqV4DD0pqB0tRHgKPB9YK/3d6BvcJXgczHJYCDinWBVW2ngkVcnYNLX5KCQFWWg2+K3YN3keGDUWq5g0dhtYNAW6+DNlGlgzZQo4MzTZ+DMUuag32YmoLq+0CB0NwhgeftC4G0uyiBmJkfgeXsaoDp/KCApq8xgO36hH96fzGAvrQugKmsIoC6txuAtp0YgN7SHX+8syR/joMygNzDOn+/sz9/o4sPf4SHVH+JfTd/2bAtf4JxOoBPZp2AqZI9f7adJoDx5Tp/1eOrf6imhIC3kiuAh4IUf5mRB36emQN+nJsCfpGPCn6FeAp+gX0CfoqGBn7Jtwx+nI0Qf6OfEX7l4hl+pLuBfnuPhX+/xlR+nXkjf7+dc4Dh57R+q61mfrzCf365tTh+maZofo+JCH6Qhgx+vKkafoB6OH+ReAt/kXoFf9aoD3/KlQp/mHMOf9+sDH6ohRh/8KwLfoJnBn/14K5/fJj1gJp0E3+ccQ1/h2QXf6GGMX+NdyZ/f2YXf+S8Y3+Af5WAbniSgHCM5IGwxfaA0ci0f+u2K3/BoTd/sbRmf8ajIX+8mA2AppgagJqMK3+JaDB/9NVzfqqvfYHm79aAeoJ2gKORTH+WglB/mZQtgL6+jIHn7+aCmaWFgs7XnoKMnJKD2dx3gZCLXYGtpl2A0Mx2gLfP9YJ7glWCscCzgmNxi4OOkmmCY3CAg7HM3IKhoi+Bs7kjgXuBF4Ha40GAjaS0gYqVYoGHqfaCb43pg1Vz0INDYb+DQF67gz1atoM6V7GDOVWtgzZRqIMxTKKDbpbjgnqCFYK3xCKBqLUwgfL5iYHJxGSBub5ogYyNRoHL0mKAxNGvgKevRoCVlx6A6vM9f9PNMn+1vSJ+trJHfre4Qn6Dghh/rp0mf4eGS3/LznJ+la7bf+nign+pn3KA292ff5Gs1YCQp/mAqZFegGJzlYDQz5h/kKrmgK6cV3+bkBx/rq0KframBH7Dugl+z7oQfpWCD36mlwt+jH0EfqWUEX6lsUV+loQZfpOYRH6ViSh/vrsQfsO4GH7dpSZ/in9ef5mlln6xvLx+rLqhft/hLH2DfQt+oJwUfpGPWX6Un2d+rqIRfrmVEH6HcAp/v6QXfodsDX+EaAh/sZQNfodxEH69mB1+0rogfot2Q3+mrtB/hW0Uf39rE36CdDB+m44rfr2wO37BtYB/o4Y2f9vU1X+gqcqAY2qBgbWunIDk4J9/sKp/gKiYMYC7xmF/gYltgMG6H3/y8CF/08phfrmkZn6qnUJ/0NJLgaWbYIDTuHN+hndGf8S6LYCViRKCnJglgc3VfIHo7lCBjo5Ign2EMYL09WqByL1RgaKgR4GGhz+B1M+AgZ+ojYJ+kLyDWWiGhMDEeIJue4aDR1iChLG3f4J5gCiCi5MXgU9mmoNghOqDWHnTg1t/5oNVd+CDTW/Wg0ts0INHZ8qDRGPEg0Ffv4NFY76DY3/Rg2B7yINbbIqDprZ/gtvpOYGcpj+BrrZGgZWbM4F8f0+Bj5dxgYSNd4Hi876AlZ0dgOPtH3+fmxl/vcYmfsnPM356gyd+iKCCfn6QjH9XcriAvcTLf3WCh4B4gpyAa3yegJB6RoB1kMCAYnWjgeHn44DHp0CA8L1Af8nDH36yoTV/1MEZftnXMX63qhd+vbglfrmjD3720xB9u5EFfrOcDn6Sihh+gHIMfqWfHX5+giZ+krKwfnqVqH+vvZR+hHgLf66QE3+swp5+0t5gfX2IlH56kqV+kaq3fsnWa36PpJd+krXqfmZ/s3/8+kd9lYMkfqmWJX6fmkN+eYM/ftjylX2WfSF+p4gWfr2UIH6PdQp+noMMfreUH366mR99iJyFfsnJXn39/Jx9gnYafpiEHH7rySZ+q6Jvf191u4GAmeKBp7nRgIiLQH+FjDl/o6xAf4qXJ395hjZ/2dFHf4iRFIDj3Hl+sZVlfr+mbn7DqnN+0bd3fp6ZiYHHwW6BwcZAgffdKIGBgBOCsbBXgquynoNrdIOE9fSXgfrtlIGMhD2CjYRTgp2mloKSl4eDgpW9hHGCqoRtgbKEaHmfhGF4tIRVba+Ehar+g6CoZIKcpiCBn73JgWmR/IM0SYSEMEV/hFyC9INXfOuDUnfjg05x24NKbdSDRmfKgz5ZrINqe6SD4/f8gpefWYK9zVqByNZkgbTDVoGGjzCBg4tBgb/GW4B5h3KBhY5vgaqqJ3+wtRV/iI4Yf5GGGn+SmxZ+xd13fs3cUH2jup9+aoGSf6S+w3+biEB/l6ejf4SThX/++qd+s5w+f6yxh39mc5qByMB/gM+4N4CVeB6A0q0jf8qiJH+hfhp//e0lftvTXH7+/jp9kYwNfqCdG366txd9joEGfqusD36VkxJ+0qckfdHIPH18kaZ/ncPkfrC/VX2xixV+8sURfp6iFH2jlh59oaVrfcvcj314g1R+hIgyfu7+bH2mrjB9c4yVfs/99H2LpJt9gabVfnqGZ37a74l92/Z6fePOT36ylCZ9gmUQf6eHDH6tkw19jXINfty/In7AtDN+qpozftLrg33MySZ9g3offqqZH36mp0t+rr7Bf1FhhIGBoN6AmaR6f9nkOX7Czhx+z+Yefu3tI37v9A+AiYkLgbWrIICkk15+tqFrfrypbX7Y0k1/o7Kpgqy0uYHRz1+AhoU2gbS7ZYLz+caCgIBgg6+yeIKdnWOCnJZjgt7SjIKIflCDmZRLgsDJzoSyxd6Eg5a+hIef2IR8ldSEcIrMhF11s4R4ld+DdImhg5edX4K806qBUmaIgzpSkoQ2TY2EM0mGhDBFgIRbg/eDVX3vg1F35YN8neOCq7iXgdrs+IHg64mBp6wZgeTtUYDd7WuAeYcigdDePIDT32CAorIugJuoLICbqnSAtLYdf5aZHYDH0x9/dn8UgJinGoB3gRSAsbtHf1Nof4BEWpKBwNjFfn2EaX+kiT1/zd82fp6mZX/IsmN/oZI5f9W2Hn/Qsix/8+Exf7atGH/HnSCArYQbgKd9Hn/Qsw1+v7QQfuLTEX3V5Hx94uJBfVhwm3/p1y59npQRffDcJHzh6kB8v8YPfNftkHzU6b994dMxfI1jFn+khkN+6dFEfGZ5n36qqTV91do1fa64PX2Koap++fpOfY6YK37r6y19yvLbfUhqyYDD4bB93/jvfer5pX2xuTB90OFJffjCOH6mjUN+tJYMfcOuC33IsBF96dMYffnTR37Bxkt9p6k3fbXCSH3Z3DB919k/fYB8Hn6OmVJ+qrZqfnCHin+Ymkt+vMpyfur7H35+iz1/0NZOfoqVKH+NiSqAtLhzgJWBT36tlmJ+lH5Df+vtNIDM0mCBx8mpgYSIe4Lg3IGBfYJhgoGGgoOQkXmDioVRg8G3d4OYiEuDzLVpg9bMf4O+wLmE3t/fhIuPkYSutK6Cr8jzg4yl2YSBntyEcY7RhElahIR8ne2DdZDNg153soN2nf6DP1eYhD5YnIQ5U5WENk6OhDJKiYQvRYGESme1g9Ht14GQnXCBj5BjgaCkKYGNjB2B2dRfgNrjeYCRqBuA4fg8f+D9TH+OoSJ/z+YgfqK6Fn6Kmhh+hpwefqbAFn57jBR/jp4cf9DpIn7T7iZ+pbhNf3GDdoCwyDR/pKVQf+Torn/1615/x8UbgJ6gGoDw0Cp/gX4Vf7/LNX+Jgjx/x64MfoRmDn+qeR6Bs54RfreoB36Zgwh+rpwQftzRNn2kvsh+t7IlfZGNDn7v2xl9p6g5fVxtlH/d5TN8q8zEfWh+lH6dmWZ9gFwQfqOhXH1/m8x9W2+YfoqDR3yZmFl9oaY/fZ+4kX3K77R92vrYfYejin1mgUR9WYHmf4GfzH6ttXJ9fZnEfpehKn1/gQ99mIheftrUmn6cfhN/sY4PfuO0D37Jog9+0a4Zfoh9Jn54jot/trxQf8jdvH+MjlB/8/eIfnOJcn/E48R+h6TNf36Tr3+Al7l/wd61fqq6VX59km5/dYp5f7fX839thLeAi3pKfq2YYH6nkTWAkJctgODkP4Do2GeAq7e5gqezlIKBhVCCxcm3g5aUj4ScloOEoZdzhJiHU4T955uDiYNkhNra2YTd3d2E6uzkg4yOfIKHjYuChJithJSy24R3kcSEiqbkg3KMxoNOXoKDX3evg112soNUbaKDd6D3gl2G5oM+Wp+EM0qFhDxUkoRJYZ6DprWAgYGPeYG+vUKAxcwsgLOzK4DWuiSAo5MVgJGfLn90hiZ/0+0ffrzXIH6ivh5+hZQSfoeOD36guBJ9orIUfWyBFX6ElBh+eIwPf4mZMH/c80F+eokVfnGDEn6UohR+mKMlf5iGGYDq5B6A4d8ZgM2+IoD68SJ/oJAcf/POFn+/nBaAzKgWfs2RLIGLeA5/7NITf4t7EH+rsVZ+scPOfp+6zH/M0n99jYkhfcjCOH3etjl9N06CgN/LoX6SjFJ++vuQfcaoOn36oSuA7sJifurXqX6XlIZ+9+6GfI6DYH6vttJ+hJOXftbvyH2MolF9gpQ/fJ3Hp3xQa5h+fJy/foidfn6rw6Z9srksfNziIHzx7Nx+k4xAfqyobX+qljp/lnoRf6mVDX6ukxJ+k3sQf4KDMX/C5siAtciof3GU1oBohr6AcIyXf6a1an6Ss+F/UmeYgExfhICVqJV+foxvftDoe32OmDp+o6MQgK6eI3+JeER+rqBefsKuJ4DCwR6B5OMsgLWtOYDr6K6BjJJvgtrYc4Hk38uD1NPPhNfV0oS4q4SEraJthL60kITV1MyE3d3bhMbDwISAf3mEkYx2goiPloPL4u6DmLK/hGt7koSqooSC9vO6gMrf+oJreYuDXW+Jg5+kbYDs8J9/kqi/gG+HuYNqep+Dhqfug8HP54OXnoGB3+iXgJGSG4Du+EN/nJMUgI+HHYDY0T1/ttE2fsHVI3672Cl+laYcfnuDDX6UoRJ+vNkWfY6rG32YpRx+7PAwffbyMn3Y1iZ+1/YafomHE36+wht9uMYdfbfXG33l9yF+y9sggIKCFIHU6xyAlYsXgMK+Fn70yx9937EafoNlDIGKfRmA3ZsqgenCNX9/dxGA1L9Ef9jANH6ajkJ/nIE+foF0En3RqzB8s5hdf45uNX/fu2t/pHg8gNbGSn7WuHSAooRMgM6FJYCwlzx+wKRNfq2iO33Ssz59+OJ4fJmDTX6DeFN++td5fpqOVH6DdUV9obzNfJWXb313g4J+yr5ZfpSLP36Hij19o4ozfp18JX+318V+lrPpgNfANn+hgxOAqJElgP3PH3+OfReA1vDdf11zkIFYdLaBR16OgG6Mx39BVX+AmLnefmuClX5xhpx+V22Pf8Teq32yzJ59rr5WfeX5Xn2mshp/q6Y0foZ1QX6RaC9/5KY0gMKhMoCEgS2Aqpk8gMO/Z4GEhV2CtapQgdfQs4PQz8iE39/fhNva0YTe3NaE3t3ahN/f34Tf39+E29vYhI2MgoSamY6Dw8i8gpuhlYKiqJ+C7M6RgYlnH4G3ljWA0Mxqf5Oeg4Hi7m1/mqNjgJ6gh4He2auA3uLdgoaKkYKGlKuCsLCcgbC0oYCPmHGAcYIVf5GeF3/T2Bd/v8kqf8bcKH6Xsht+rNojfYSXIH7e9i59tdknfZi2H36EqRd9uNovfaSsIn5+gRl+kJYYfb+1In19ihV+v9QffniGEX5/dAt96uURfNDnHX6JmBeAs6sZgNDeF4DU1RiArsITf5urLH+YkRJ/5uApf5OHFYCAVhiC6+koftrOH32rmih9+ss8fpyUWX7MxUp8vb01e8XKRXvLu018899afLybOX2thkN/+s1GfIp0RYDUsUR9vYIifsSfIn2gmHN+iY+Qf8W/pX7t32h8pqNZfOLnfHzc25196POufHeGK3vJty976e9Re4mBOn3o0UB97NwbfY+JG32BYht/q5szftLbPX3AwFp+59kpftzMPH+nhgiAo38Jf8maDX+pjhR/9Lsvf+LGdX9UZISBWn3IgI2tyn6BkYB9prp/fH2dw36dxOt+fopHfYqVQX2co1B9t8JafcrQZX3GtWJ9jYA+frevLH+kohOBnpkxgIB2KIDOr0CAgHxUgoB+WYKfm06Cnpptg8zJw4Td3NqE39/fhN/f34Tf39+E39/fhN3d24SknIWE286rg4B6ZIOln2eBzculgunSXYCbkECAnYM1gLqmXH+UklJ/io5Jf4KLRX+Qlj1/zeyUfoqemoBhdZGDf5KuganJ6YCvx8eAho9wf+X5SX6XuSV+ucQbfnmEDX+YsBF+eZQVfm+SD31fgRN9nMonfcPwL31rihp9iLYVfISsGn2WuR19g4AXfrilI37GsSN9mJAdfsjVIn6otiR+r6kbf9W9H3yPiQ58yc8afHqBD3+5rxuAsr4agI2TEIC6yxKA0dEYf+DqMn2lmxx/hGwSgbN4I4Kxpw1/o4oofcq3T3zWsSd9u7BEfaClPHzLySl7mJtGfNnZN3u+uj58l30nfbqWK3yfgyx927tRfpFxF36LbBF+8uk5fNraVXyTokx9wqNCfbWqGHyMkCh8y8pNfPj+jXySoXB8sco7es/ARHu/xWx8v6lAfePCKn2Jcwl+370VffjNQH2Mjhh+gnkdftXMJ36Bdhp/sakXf863HH/WrwmAg3AJgIpgC3+SZgmA8MMZfrGDHoDqxVR+oa1OfLfEc3yQnFR8iJFCfKe3Vnzh6md8hYhBfYKHRX2dnU59xL9cfb2mVH2pnT9+9PUpgNDREIGmnjt/lI9Lf+rXaH/563SA1dF/gaSiY4LLw5aDk4pthLu1nITd286E39/fhN/f34Tf39+E19XOhOjbr4PGt3+DnIpNgtTAZYCThkuBpZZFgIB0OIDXuV5/pI5Qf+DSjH7S0nZ+vcZpftrOWn6jqk1+tsSWf7K0oIG6wqB/gIh+gIuPbICUoDt+kLdFfnmdMH6w3Tt9lbIhfnWOGH6i0Bx9kbcZfZrFKn2gyyN9Y38RfWmDGH17uxZ7YY4WfG2JE3y7uCJ958IwfZl9Gn6voh9+trQffu3nKn6jrxR+nKcMfdy0GXzr8Sx9ubwjfrKoHoC2rReAq8AagL/RG3/U4BV/rakVfpWbEH/Djh6Bn2ojguS+E37DnyZ9zbFCfaCAJX7AsSt9v7kqfK2kJny4vD18gHoefKqkSny6kBt9imgVfopvGH3UyXF9vIoffujOjX2knlB9hoAdfIugO3yfeh1+qakTfIeYGnuWqzJ7rriofWd1h36VmDB7zb48e9TXcXynpGp9xJkHfqGHB37kvhB9+epRfI+NHn71+y191tgifsrHJH7IriV/gX0UfqyTD4DOnxZ+w5oWfox4C3/VvQ5+lXYSfq+VIX21pSR8dYAwfJamYnx/jjR8k6Q6fL/DUHx+fzt9f4Q+fYKHOn2+uE99v6xVfYl2PH6IghKAu7UQgamlN3+Yjkx/285sf6aWSIDY02KA39xdgbKmToKjk1aDjoJchKygeITV0L2E3t7bhMvJwYT26LqDrqBagpuFNYKmjkCBybBbgK2aR4COgEGAinw+gMGmVX/dtU1/jn9Af+DRZn6lqFF+wbVGfpKNOn6IhT1+fYZIfnuJW36ftW5+fpM+fnKNMn5qiTZ+lso9fWqRIX2+8Td9tugyfajfJ3yUuzJ9ntMqfKLVHXym2A58j7ckfHimDnuR0xZ7iJ0afKqsJX2Sfht8xqstfZCBGH65oiN+m4UefpCGE37EoRp9z5Yifb+2Gn23pxp+vq4cf8O7IIDf7RyA5f4df4aTFIDv/S1+nZAgfcOLJoDOjS2AknkLf9yrGH+skCF+7MUwfYx+HH2YkUZ9hn0hfb/AJ3yzrSR83NNcfLmhSH6olEN+ubN3feXNVn2Zbht/99xIfdfVI3328HZ7fIVEfKOGInyuvyF6rcQ0equzUHv33qB+ZXeEfZqrZ3vPwjt7ta42faqoTn2OeiZ+9uEcfYJxGX3e13V95eQvffLyNX24tiB+9vInfrOkJ3/h3SZ8mIkYgLiWGn7Nsxl+xLkYfcnRHHx1hhp82N03e6CpMHu/0EF7o7g1e9v9T3uKmTh8vcZYfNvoa3zt92x8uLtEfcKzTn3GrVR9hXQ8frqqU36vki6Av71ufv7sin6Lg1B/1MFof7SwToCFhDaBnJVQgZ6KSIKxnFeC2b92gt7LkoPq0pWDt6twg5eJVILayWeBsZlJgYd2OYGjkFOAk4Q8gMm6Z3+hlFl/ybRKf8OpSH+fkzh/1M1VfoyQP36TkTZ+/fFhfYF4L37c32p9stmDfcDxd33B/m19gpMqfsj1SX1qjiJ9dZsgfWuKHH6p2i59isUUfIa/JHyEww57jc8Pe8zvK31YhQZ7l+YGeqHLHXtthRV8goQbfpqOFXy2myh9tJcgfsWgJ37+xC59pJIbfpCDFX6AdhV+jGoTfZFzFn7z1CZ+jGUTf+PjIoCAjxeAtbUcfp6PFH6zriV8tH4igYhdIIGKehJ/g3MVgI99KX/Emix+oIYhfbazUX3q9yR8rLIqff7+LHydlyN92sRxfqmsin6DeAx/mX0Yf4heGoG3nSV9oI4cfdreWHuGmmJ7uqExe8XOMnq4sFp7hqYzepmrKHt1nRp7pNVCeru1RXuTgDd9wsg8fOzpR3yjrSB9r5UyfHuLK32epx19eoQUfY6aEn7j+Bh9iIshfZ+dJnzp1TJ9qJEdfdG/F363sCB9zNIde7K6F3vI7T171fpJe9TgSnt6jC18d40sfKG9SHy6zlt8d4IwfYGJOn3Y0lp9s6VPfciuWH3+5Xx9sp5UfsqpMoDAtnF+lZFYf5aTVn/s3oJ/lY1OgOvtaICgnEyBzsNjgZOIRIKVjESCpZxTgrinWIKlmUqCgng8gpCEQIG4nUWBmoQ4gZGCRYDczWh/sKlYf+HPfX6Hezt/in86f/bkZn6lokd+6+dYfcG2Rn2gn0V9kJBDfY2aUX2Oqmt9gZpZfarSUn250zB9stMrfH6qHHx3mBh9s9kwfXWQG36ZyxZ8XYMMfHy2DXt3qRZ8qsQyfIXQBXpSgwh7hssFesbuJXyyvSJ+o5UffqR/JX6XcB5/06ArfoptG36nfiB+iWQYfq+WH33MihF9j2IZfvTKKn+CYRmAxLsegNHVH3+CXhV+z6cXfo+GFHzopyyBuYAsgebRIn7UoSSAl3wkgKeJHICppRF+ucQPfeDzEHz7/il8vrwefLKlHX3qsjB+jYQTf9fDHX+BahOAhFobgIdyHnyJgBh92dc3esCtOnq5my17jH8ge3WCNXuAshp6ndoTemWODHuPuh16k6Q3e2iPEXtyiB58rrY2fJCZH3yynTx8Z4ERe9LzHnuElxN8naMYfL2/IHyRjCh807lKfLugMH3HsTV84MdMffrcS3yMfx18lYwSe/f2OHq2ti170PNDe2yCInx4iCh8qsJJfLbVWHyoqj99srpEfZGWQH2ik0p91bNWffTTcX3YvGF+qIk0gLmwbn6Ff0x/+/SIfo6RVX/b2n5/srBZgH2ARIHBuU+BhnYwgvrab4Hy5YGB4Ml1goiBN4LDvFGBt65YgKORPoH0zWWA8+J5f7WlYX+poVR/5+CCfs/Be36npGl+pZ5jfoiCUX7Bxmt9nrFTfXmQRH3a9XZ8d49DfdX4nnxph0x9aoY8fXyMHX6bsR99psYafX2RHH54kRZ+uesqfJjIJXyEshh8ZI4NfKjqHntskQh6oOoFeYPLD3ptlAh6ZoAXfZCOH3/Doih/jmYjf6NyKH6dcyB+pmsjfp50IH6WbRx9k2ocfYVhE3yRZRd+mm8hf39eGX6nmCB/incofr2jR3yXgDZ81ahIfJRzIIKthCiBwYonff6uMX2+eSB/oXIegMR/FoChdxt+z5Eifb6AHn6haRt+gEwSf4FVF4CzbBKAomoTgIRiGIG8hil/lmgbfcmhIHyeeBl8gGUffIFmHXzRoil71acwe920M3vRqTV70rk8e9u/TXv73Vp78s1Me4BuLHyNbCN9hG8kfMWpRXyxkTl8yqZCfOC9R3yPeSt9mYcvfZJ8KXyojCl90qcxfYJfHn2VbCZ94Z80fJaLJnvL0SV6jn4fe9rAPXuIcCZ8o6kre5ylKnvW7017nKlAfMbOS3y+y118wMFufO7fcHzUslh9hnE7frSdT36SfDZ/m5ZTfqulXX6uqGF+wMl1fo6TVX/d2oB/z9JpgP7xdoHm2FyBuKlUga6iXIGckVaChXxBgd/VZYC6v1eAlpQ1gaOcKYKcliWCi4cfgp+dK4GQkSaB2OU2gHyJJ4ChtEN/eYM7f7zaWX6101N+n8ZJfpO9Rn6SwEB+nc48fp7ULX6MxCl+d6sefl+JFn55pRN+ndEifZCqIH2AjCF95/kre3uPF3t0kBJ7mqwheqvFKXyluyN9qtYofICiIH56nhp+d4MXfvOmPn7HhDB+4pw5fa2CJX2mYxJ8wW8Yfcd2E37ahBN+nlQJfvKVKX/Fcw9/q18Jf79pCH/fegt+7n8Nf9B1CoDulx2Bp3Ukg4lfHYKJXBqBjFsYgbNzIICyeB6AmGchgO6nOn+ugTJ+voowfp9sJX+Sbit+oHovftShPH30uT9+kW8ggpVxJoC8mEd96bxZfKuKPnzpxWR717ZUe9azUHvDqlZ7sqNfe7Wrbnu0qmx7ioVQe5SOV3vBtGt75M93e4t4OHy7oTR8hXQ0fdumO3yAXBt9h1wZfZJdFX2WXhJ9j1kRfYxWEX2LVhR97ZMjfNSJKXyybRt82ZMge/SzHXqYcBp73Zoye+eXLHubdSN7f3cbe6exPXt9hzR8jYM6fLWnWXzkznV8ppNLfdCxVn2HcjZ+poxCfsqiRn7DuHJ94th5fY+SUn6rvGp+jJFPf+nncn+uu0uApK83gdblOYHN1iyC3eMvgre4LIKjoT2B7vFjgIqHJoHg5EyAi5IhgYuPGYKVlxmCvsQjgaKrIYGboiCBhI0agYyZGoHq/SiA1+whgIygGIChxCZ/kbIif4KfGn91kRh/h6gVf4ipF396lhN/b4sQf22NEX9sjw1/ZYMMf7DiE36ZvxF+h54Rfn6TD357kA5+h48RftDnGn2suxl9z+Ikfai6FH2WlBJ9++kafZV7FX6EWg5/mW8Tf+ONF3/egRZ/jVYNf4hUCX/iggt/5X8MgLJgDIG0ZQyBtGALgex9C4HkdQqBhkMGgpJNB4KfUQeCqFgKgqpYCYLAZQyC0ncSgsJzFoK/dBqCs2gWgpdfFIKPWhaClmQagvCjL4GveiSAz5Evf5tsI4CedCaCimQigZxzLH7YqEZ9xZM6fa+GOH2hfDR9iWgqfZJxL32wgjZ9q4ErfZtxKn2ndyV9oW8jfaJtGX2lbBp9nWAQfalmEX2waRJ9qWYQfZhZEX2RVw99m18QfZ5hD32OWQ59kVsRfYBSD33tlBh8xHcSfJ1jD3yYXg98f1MOfOugIXuFWxJ87LQqe92tL3vl0Tl7kJIrfLq0Qnyclj18ysZYfOLjanynkUF927BMfZB4NH7er0h+lXQuf8iybH3TxG59+vCFfaesUn6irk1/2u43gJSgGYLD0CCC0tojgtnhKILS2SWC2dcqgpOPI4K1szGBoZQdguzYOYHNvy6B7Nc0gevaL4G8tCeBkY4cgX6AGoHl6TCA8P0sgIiSE4GPmxKBlJ4RgX6JE4HO7BeArcAVgKe7FIB/lA6AyeoZf6q+F3+JoRN/jKsTf521E3/c7Rx/7v4Xf8TsFH/j+xN/zekSf7fLD3+mwAt/rL4Mf6O4Cn+frgx/gYoJf/7+E36Pggp/h38Kf6WFDX+2oQx/wJkMf6ePCn/HlAl/j2IHgJlxB4DOiAuA848SgI9XCoGHUgiBu2QIgfSEC4GNTQWC84gKgYdGBoKTSAeC/oIPgZxRCIKdVAqCsFsJgrFXCIKxWAmCqloJgrxcC4LFZQuCxmELgpxTCoL1hxSA33sUf/mFEoHreA2B83IKgIlJCICnVwh/03gRfptYD36cWA1+jlAPfotMDH7ghxZ974oafX9MDH7HeRR9zXoVfatoFH2raxR9nl4PfalhFH2fZRZ9l14UfZdaEH2TXBB9954dfJJlEH2DVxB9kmINfYReEX3koxx87qgcfIBVEn2AXBJ9imUVfYJmFH3PtCN84sQjfOnOJXzi6S18foIffYOMJH2jqTF9oa85faaQM334x0p9kXcwfqR+LH+ljCx/iIw2fp+mQH69x0Z+6fBRfoqIJoDayiaBoZoggqagIoKxoyOCqZ8igr+0LIK/qyaCuqElgr+nKoKfhiKCoowfgpJ+G4KCeReCjX8bguvbKoHAvB+BmJQegYaBFoGqqiGAkJYegLGxH4CcpBmAp7AZgKarFIC4zROAnqwRgI+gEYCMnA2Ag5YOgKKyDoCRmw2AipsMgHqCDIDMzhV/kZsRf6vRF36hwxJ+t84UfqHFFH60xRR+x8kVfqe5EH6juA5+ssARfrS9EH6xwBB+9tQRftHWEn6Fjgl/2rkKf+XVC3+dfQiA3qAOgPGvDICEWQiBjGAJgZJbB4G9aQqBxXMJgbdtDYGITAaC7o0MgYRNBoLscgqBikUGgqdSBoKRSQiCpFgHgqZXC4KaSQmClkoKgqlTCoKlVwyCnVELgpFRCYLJag6AiEwKf7BkCoHneQyB6HAOgONwEH+3Xgp/23cQftBvEX6dVBR+64YYfqhcD363ahB+/I4Xfdx+FH3kiRZ924QXfbBlFH3Rixt9rWcTfbRuEX3WfRF9mF4OfZpeDn2vcA99kWIPfYpbEH2MXxN9lmsSffvMInyOaRF9mnISfaR3GX2edhh9nYAXfZuFGH2LchV9nYUefZaHHX2ZmCJ9uKswfeTMPn3Uxkd9sJMyfcWfNn2EaCV+7rU5f9LBPX6nqDh+w7s8ftbTPn6gmCh/hW0Ygdm1IYGHcxiCq5Yggox6HoKahiaCqJIjgr2cKIKtlyOCrpAkgohwFYLryCqB99cpgfPhJYHryySB7dIxgezTIIHs2CCBzsYdgcC5HIHFwCCBiIYTgYR9EYHd0R6Ay9MVgJ6oEoCPnRCAgY0LgHuLDoB1jQyAcYALgIeHDYDm9xJ/sMISf5SYEH+ToRB/h4QPf4d/Cn/R2Bh+nMERfp28EX6QqRB+sqgUfpOeEX6DoA1+pZkOfsG2F3640RN+ko4Lf7i2C3+JgwiAjWkIgYBXBoHrwxOAkHIHgZ94C4GdbAeBqnsKgZRyCIGdeQyBpHgLgf6VDIHLlguB5IcNgfGEDoGkVgeCjkkGgpBIB4KNSgaCiEgGgoFJCILIcBCB2m4PgZFEBoLvghGB924NgbZbCYGhXASB1HMRfoREB4CrVQeBiUMHgddnCYCqVQd/vmURfpNUFX6hXg9+smQPfuZzFH67aRB+l0wIf+aCEn6DSQx+wXEKfpdXDH7xkxJ9yX4Sfd16EH26dBJ9xX0Sfbd1D32WbA19pXQRfa1zD32VaRB9q3wTfZCAE327jhp9h1sQftCrGn2rjRt9uJIdfdenKH3Ijx59uqAlfYhtIX7o0D997sxFfYZxKX6mgzB9tYgofeS0PX2AYyCAiWQZgKWJFYCwihyA1q4rf6OEHYC5jhqB4rAhgfLLKIGPchmCnoAegpV+HYKUfiOClHglgpuIJYKWeBmCg24WgopvGYKNcByCybcvgcq8GYHhziKB7tAggY6HFYGolBmBtqQagbOdGoHBrheBqJkRgaSZEYGRjhOB3eoTgNvUFYDRtxKAlJsRgICJDoDQ4hp/rs0Sf8i8FH+NkBF/sKEYf5SjEH/SxBh/naISf5SXEH+Xsg1/zscPf9PhGH/Bsg1/gKMMf+rWGH+2uhJ/9vgTf7abC4CEhA6Aj30NgIZsCoHLwwuAx5ENgfvND4CKbAeBgG0KgZ52B4GXdgqB7+ERgK+CCIGMcAqBq4IMgb6FDoHjdwqBgD8GgtZ9DoGFUQaC6IsLgeZ1CoHKahCB3nwKgfqHDoHwkAuBjkwGgrJkDoHGaxGB4XgLgfOIB4GcVQiBoFIIf8hqEn6DQAp/pUQGgYtOB4H9gRKA8oQNgIpLBoDVcBN+p28QfolVDH6BSwt+xHMTfduGEn37lhR9oG8KfplaC36CUgp+6IwTfc6FEn3NjhB94ZsTfapzDH3BhhJ9z4wTfcCLEH2nfg59zpEVfaWTFH3Elxl966QffcaVGH3SnCF926Mjfey0Jn3UrCd92LArffG/Nn2ilCZ+06gxfvi1LXyZcRp93rE4fYFiHICqdhmBt3wegaB4FoGGYxOB3Z0lgdezG4HIpBqB5L0ngYluFYL4zjCB+NE7gcexI4HuwyiBiHsUgvXHI4HHphuBrJ0TgbCaJIHAlh+BpJAfgb+bHoHHqh2BooohgbWRG4G2mR+BsJ8TgcSiGIGhlBSB+/AcgI2PDYGGhgqB7OkUgIV7EIHX6BKAs8MOgPHgFoCOfhCB7e4agL7HEYCnww6Akp8NgKSxD4CQogyAzLsQgIePDIDIsgyAi5gNgJizDIDo2xeA878UgIGQC4DHnQ2A/cASgNOIFIHtpBCAsI0KgKjFEYCAaAeB7acKgfS7DICkcAiBuGYIgbpwCoGibAeB6/YTgMePDoGlfwuBlGAIguGnDIHaiAiBh1EGgqxrCoHGnAyB4ZIPgd14DIHPgg+B2HoLgcmFDYG1bA2B0YoRgYlxD4GLagyB/rQSgd2YD4GeYQmB1nIKf5hJC36ZUAl+mUAJgL5pEYDdfQyAmFMHgJ5aDoCBRwmApGMKf+yWE36FZQ1+i1gOftuQGn3tmBd9iE4MfoNOCn7ljBJ914QMfcCCE32bdw99tH8Sfat2EH3PjBF9mW4OfcOTFX2fgBN98MQcffG/JX3Bjxp9zJcbfcOXGX2niBh9xJwgfd6yJ32NaxZ+nnsdftylIn7uqiZ+v4wafJNwGH3KozN9m3oyf7GKG4HAihqBq3wZgap5F4HSjSiBvJUogfXBH4GyjxmBzqUxgaWFH4GDah6C0bMpgdvJIYHArxmB1cQggaqWG4HCoCmBvZksgbKTGIHXpiSBtIwmgayVIIGigxqBzaM1gbeZJoGEdxOBs5cogYF1D4Gkkg+BinILgfLbKIDayxOA6fQYgMDJEYDJyRGAzcgSgNDlEYC5vBCAr60QgMHIEoCytRKA/dkRgPLVDoCvhQ2Bk4QJgLCtCoDi2xWAnrsOgKO2EIDMug+AnbMOgMDGDoC5rA+Av38LgOuqDYCxuxCAlXoJgLKKDYDY2RSAyKAOgJ1xBYGWcQiBvXEHgaZnBoGUeAuBpnoJgeK0D4DIiwyBhFoGgaOGEoG2dwyBqGgKgdR4CIHznROAonILgbJzCYHMeguBw3EKgY5YBoLEcwmBllQGgqlvCIHyjgqB1nkJgchjCoG8XAeBuVsDgdtoC3+eWhJ+/ZgefeuGE3/0gwuAsGwIgM94DYDBagiAh1IGgLV0C3/xuw5+z4ARfr2BEX73sRl9/agXfZ1uEX37lhZ9iFILftykHn2jYA5+qF4NfqRyDn6heQx+x6AUfZNeDX6umhJ9jV8PfoNlDn7Wrhl93bYgfdmsGn3QpB99iGkTfuGfF37Wnh9+zokuf+2YHX2idhx8mHIafb6iM332xVd+xqYigdmeE4HzsiOB2bEwgeynKIH4qzCBjmUagoBeFIKcfR+Cx58kgeGiIoHnsCWBupQggcGXKYHAmhyBzJUrgYltIIKNdTOCn4caga+NIYGpkBOBxaQfgaWHGIGQcR2Br4AdgZx/FIGLdBeBoYASgYB5DoGCcA2B6NsSgNLVFIC9yxOAsLUNgNXOE4CJahOB9eQVgO3kJIDXzxqAvIcJgNvFGoCyshCAlqIMgK+yEICRagyBlIQMgJ2pD4CXsQ+Avs4TgJWnD4Dg4hiApsMQgL61EYDFwRGAc4MNgKybDIDs2xCAfIoOgLG0EYD9vROAnWIMgYFXB4GjaAmBpJwPgMS2D4CGbQqBh1wIgZRYBoGJYAaBi1UIgYpTBoGIVAWBmGQGgbh4BoGPXwqBjVYHgvSACoG9bAmB6mkFgaNWDIHxpRGA6JANgamHEIDMmw+AtXYLgK13CIGWYwiBp1kHgM5dD4CVUQh+vXQVfdyOGn3viBJ+6X4WgKVSCIDhcAuA8LYRf8CmD3/MdAyAtoAOf9alFH6MbxF+2p4VffewGH2ldwx+wJcQfruBC36HWwh/y3cOf8+EEX/AixN/mWgLf76PCn7hvB19+KggfoeADH7IgxB+040bfrB8Fn7LoBh+vZEdfsKDH36tfhd9p3gbfKN2J3yDWxt936c/fceYIX/WoBOBkHILgp6FHoHxtSKBkmkbgZZuL4KxfxyBi3MTgaaBIYGskBmBwJQdga2HHYHfpiKB1p8jgY59GoGohh2BxZcbgaeJHYGumRqBvaIXga2WFoHPlBOBhG8WgaiAHIGYaBOBlW4UgYRlD4HesBaA2cIZgNu8E4CSlg+A0swWgN2uEYDSthaAlGcPgdihEIDWwg+AqKoOgOT8EX+qlgyAz6sRgJSjC4CIkgmAzLERgIVbD4HjqxCAgm8KgM+XDYCRjAuAnpMPgJ5sDoGbkwuAzawTgJ6lDYCRfw2A+tYVf4SIDYCLow+A6skQgMKqD4D2xhGAwaIKgNCLDYCrqw2AnqIQgLdiCoGKPQeCl1YIgaF4CYHMjQWBu2MCgaVoC4GATQiBm2UJgZJyDIHyyRWAxaURgOaNC4GrXwmB/tkIgKp0BoGFaQ2B9a8QgJ9aBoGjXwmBnV4HgfGPEoCRZweBk2MIga5UB4GTVgl/+5UVfYNjDn3QihV9w6Eafbt/FX7viQ5+rnkQf6ZxE3+FVg2AkGYKgLd2B4CJVg2AyZkMgIZkCIDijRaAzocRf6RrCoDTfBKAkl4Pf5hkDH+UWQx/hmwOf6JzE3+JYxF/mWsMf7iOEH7ltRh+8McefqptGX6JbRt9l3ETfb+OG33KkR99zZQhfYNVIYCXWguB4ZcegN2WMH+rghWA3aQhgZlkGoH4pjaB1qYpga+CJYG/hyyBiWkWgcKOHoHKmiiByqAkgaiLHYHZpxeBvJohgbyVHoG5ixqB4JMwgZtyGoGzjxCBhHEZgcqeGYGBaxaBkmoQgcmhRIG1lSCAnXgVgfLVHoCNaQyB7MgVgPXgGoDvnhyAnZITgKGjDoDy8RR/rZsUgM7MFoDc1xWAx8MQgM/OFIC+xhCAydASf/rDGIDb/BV/nLIQgPO6E4DRng2AuJoSgIF7CYCYggyAi4MLgMOoEYCCjAyApI0LgHyOC4CAjw6AsKQPgKmGDoC4jgyAvXgJgLB+CIHtzAuA0pkOgPzUD3+NjguAoZ4OgO/QD4CTkg2A6MkMgL2QDIGFWgaBuKkQgIBbCIGgYwqBoKITgLa1E4DXrhOAhlYGgfukDYCBYwiCl00IgadRCYGzeg6A03oFgYFBA4LEdAyAuJcSgNFsDoGfVAqB92wJgOKDCoGhWQiAzHwMf41vEH3n0B18gVYRfZ94FX1/WxB9gUoLfsh0En61dAx/qXILf7d+DH/mjhh/lFkIgIVmCICgdg6Akl4NgK1nEH+BTQt/gVMEf+SMC37CcA9/1o8Uf4FXDH/Mkh19i2YNfpV3G32ldxl9gWoUfZ1vGX2SdBl9snYafcaQEH2qlA1/2ZopgPWdHoCqfxSBv4IogYdlHoGLYhGBwXwSgJptIIGAXBOBt4McgZmFFYHAlg2B4bpWgerBiYKneiiB56gzgIJoEoHxuiqBo34jgZx5HYHtpCuAiHYSgKaCEYGLbRuBpXkWgbKLHoCdbxCByacYgO/BG4D0yBWA69oZgO/EH4CqfheB17kWgN3BHYC3ohCA5K4agO7CDoCWnA2AqJ8NgJB5CYG3sg+A1rULgJajDICFgw6AjJcPgJCKD4D72BSAw5IVgZ+RDIDqmxKBno0JgOTGFX+LeAyAi4ANgLGIC4Df5xN/qJ4QgIOXC4CglgqA7b8QgO/zE3+toAuAk18GgYZjCYH+sRGAxagEgOKACoCEbAaAr4oLgKeZC4CWXASBj1YDgdtpAoGfhgmAnIIKgambEIC9jROA5oQPgM1dC4HwjwmA3agQgOWyEoCaZwuB0HAFgZtaAILUeAyAwYIKgN+bC4GNUwqAmVgQgth9CYC5eA2AnngKgJJKBoGpTQWC/oIKgINcCoCDXgp+wpgZfffHJHyOYhF9k3MTfc6/HnzmuR18x4MRfcGBFX2xixl9moIQfX9YEn7gphh92YsafeJ2EX7okh590IcYfeefGn2bdxV96YUWfZJjEH6KYA99jGAOfdyIFH2HYhJ97Ksifdy5JX3ftxt+vZgRgOWzIICPXhKB3Z8pgJxoGIGBXA+Bz5MdgaB5HoGVWRGB6qYlgPK6E4CgfCGBs3gKgZJgFYHZnC2Ak3MegJJqJ4HFnh+Bw5srgbSFIYGAUAyBmWAVga16H4GkcxSBvJYagH9kFIHKnxKBlmkMgZx7EYH6wyOA99sigIBfCIHKmBCAxZIzgZaAFIDSoxSAiW0QgZ9xBoH5tQiApZURgIRxFICXnAqAsKwRgKajFIB7jQqAvqcQgJ6XCoCDZBSB2Y0bgNm7EX/CsxCA78IOgJ18B4C95RB/tLgTgLe1DIDW7RN/i4YOgMv5F3/Y9BV/maMNgIyhCoDIpgWAuYcLgLh1DoCShQqAkn4KgJdpDoKohgqAlZYLgPGxC4CJSQOBmFAEgbWJCoGtgA2ByYcHgIxpCoCCZwaBz1oBgaZ3CYHrqg6A6YYNgIV9CoDPjguAonEMgJVdBYHVlgyAl3ALgKpVCYGIWAuBnIAOgINVDICIYQeBiUgFgfJnBoGMWAqA5LYSgJ+GCoCGVwWB1aYRgINdEICXRwaAs18OgO7CHX3XyyF86akZfPjJLHzrwhp89cASff23IXyOXA59r5khfPa/IXy/lBt9mmgTfa5uE32YcRh9vpYnfK1+H32fchp9zooTfc+WG322gxF967ocfbZ3DX7twBp/6K0cf46HC3+onxF/l2sNgI5yF4CMYRGB8rAngJx0EIC+fBeArXoYgPC3F4CNZTiCpm8hga5+HYHqozN/hVoRgZdtDYGrdxKBqn8XgYxnHIGFZSqChFMQgd7CJoDwrCGAm3QZgNWxJICSbhWB5tIugJpxJIGhiSqBg3MYgemVFICLaRKB8rgYgMOtHoCwfRiAnGoTgLh3EoCGTwqBrHEHgL57GYCTjhB/cYEJgJ+NE4CEiw+A7tgaf3qACICUoQuAmpYKgLGiC4DxoRqAgnYNgM7ZFH/imhOAk5ARgMX1FX+2uxaAg5wMgL5vCICWgg6A5dQef4yDDYDXmAiAp4sFgHyGCICekxCAipUMgJ+rDoDmvw6AdX8LgJ2cDYDVgguAfoYMgJKDD4CQUwiB6NgWf5iRDYD6jROA6nIKgdWSCoDdegyAomEKgaVPDIGWcRCA1ZQPgJRlBoDNiAqAsF8Bge+UD4CciRF/13sLf4I8BIKaTQqCsosLgJ2UDoCrcgeAlV4EgeOhEoCTdxCAoJINgLWeEYCwjQ2Av5oVgJhxC4ChXgqAj1QOgddvBoCFdwh/6m0If9x0Bn/PeQl+mlYLfplkFn6tag59lXcYfdygJHyHTw1+zIMgfbaKGX2HZhl9om0bfrOOE36+exR+imALf9yOGIHaoBqAqGcQgJFaDYGldRSA69kPf452D4CkgBqBp3YegMqKD4CKbB2BuZAYgI9oIoGrmBKA7K8hgI9dEICtfSqA6qgigPjIKoDIkROBiV4Tga53DoGWZQ6Bo30ggZR5I4GGcxKBlHoUgLODC4Hmrh6Bxpc0gYJjH4GHXwqBhlAVgYdsFIGgmA+Aj3QSgYpmCIHpmhGAsYQVgJJgDIHQeQ2BlFQEgbh4HIHXuRZ/loITgIBqDIC6xRR/kqEKgId2CoDKuhCA5OcSf6CjC4DEyxaAt7YOgL+tDIC9twyAonoMgKRoEoCXpg5/xMgOf7vkFX+blQ6Am5ULgKW7FH9uiAuAysQVgI2VC4C9hw6BmWgLgc/VGH7ZpRSAkXMHgYxRBIGFSwSB4/EUf+nYFn+ydhGBoIAKgbqmDoCycwyBnF8GgeWNEYDUeAWAk1oMgeh5DYCgTwaBsH4UgMrFGX+MYgiAwn0Gge+mB4DjmgyA7JcMgJtVDYLDYQSA/XcJgYM7BIGEZwuBeoQLgJBtCIGIcQiCtJcMgYJwDX+5YwqBrmQPga9rFIDNZwmAjFgNgPGFDIC1aguB/JQUgPaJFYCEWwyBoHcWf86cDn/qchaCg1YOgLZ/E4DYjBV/u24SgM6CGYCXZhGAkm4JgK1pFYCpih6A+sgkf5N/DIDerR2Ah14QgJ12CIC6dhaAh2QKgZZUFIGrVgiBm3EQgcmhHoCFXAuBiWkPgZ16LoL9v0GB3p4lgN6qGoDOiCWBoHEigdKRF4GQexiA2J8fgJxmFYGfehqBg20cgeC0JYDqzTSA67YngOz9In/vjC+Bg10KgeeoHYGDaQuB2bUPgMrDEYDBjRmAx58QgLmvEYDZuBqAlYUfgIt+EoCifhGAtXgHgLZ9D4CsggiAf2ETgNqgH4DbtA9/hV4Ige7CGYCJhAmA8tMhf52IE4C2zg+Av7wNf3yIDYDHyQmA0/QRf6GkEIC/2BB/eI0Hf5OqCYCuww5/bn8MgM7JE3/UzRV/gIgRgNO1CYCVdgaA1sMPf+xoCYCkawuAhnQKgIuXDIDVpgyAm2oJgPDgCn26bgt/kVAGgIlmC4CuqwqAsqkRgLR4C4DHlw+AyY0SgJBoCX+JYA2Brm4SgdpkCoHEVAqB2KAWgOrCGX+HbRF++eEaf+6pDoC5jg2A7KwXgNeUHYDgmQuBrmILgMiaC4CRdgyAn2UQgYdZBoG+lwx/o4kRgI1rCoGaWgqB/M0Zf5loB4HXlQ2AoWUMgOWDDoGiYQKA9IEagcG2HX/zyR5/p34PgOyYCH/ophB/0ZsTgdesEoCabQ2AxZkTf6FZD4CZVwqAonUNgduMDYCDTAeB+owZgYdpFIG/gwmAllsQgLWBGH/zsRN/uGIKgLtvEIC/fRSA15UhgJhwE4CvgiOAkGYfgYJXIoK/fQiA8bwdgLGKDIGmbxWBiV4KgaqFIICRaRuA/LlVgMmgJoDUmheA2qkSgJuAHoD5wy6Aw5AqgfOjE4DJeBCBxXgHgYBvKoGIbQmBp3sOgfrcFYCuiw6A8s0Yf8GYEoCDaBOAsZoNgPq5GoC3gSCC26MUf55yDYGvlxSAyaUMgNjuDn/fxg6A6LUUgNLZFX+40hN/iIINgHmFDIC7nQ+AuoUNgLWJC4H6xw1/8/AOf32MCX/50xN/1N0Rf/TJFn/83iJ/ztIYf4h4EoG4mg+AsmgQgZJaC4GbcgqAio8Of455D4B9hQuAq48LgNpmAoGzWwWBjU0NgoxZEIJ3hQyAs6UUgM6NEYC1fw2Bz34NgaNjC4D0iA6A1lwFgbeBDoHXgBaAi0gJgZJhB4HWnxOA0YYOgLtyFILCaw2Br5EPgKZRCICORweBrZQQgO+oEYDDYQd/1ZoPf9poFIHVYg2AhlIGgYdoBYDUoRKAhE8HgYx0BYGCdQaAjWwLgMCeDYD2sRGAvIkKgI5pBoCPWA+C46cTf79+C4C9fQmAh14HgemZFX+5hxKAu5IZgMN6H4D2pSd/q4QOgP7JGX+CTwiAlFMSf/uxGn+fWxCB0LITf+7CFX/svwuAtYARgLBvC4DQaRGA7p8ZgIZOBoGvmhSA1JwSgMKKD4HyuBeAsncRgMB/GICehA6Aw5YdgYpqDoDenCJ/vosngMymE4CshjmAhlAQgP2zLX+gchuAk18egYNcEYHpvyGA25sOf5heFoCNdxl+lY0KgL60EoDx7Rl/nm0LgKyPE4DBtxN/uIUVgbJ8FICkbiaB26gfgLGrEYD7jxB/mk8HgIqHGoCeiQuAzKMXgLKUE4CNfwyAt6kRf7TJD3+1qwqAt5USgIJgFoHYthSBoIwJgIN8CYC7tRGAjIsGgNSvEICXexSBgoUKgJeqCX+klAqA29ARf6zTDX+5hguAnmMIgNbKF3+ziQ2AiHYKgH6BC4DiyhGAu50RgJ2EDYCupA6AyX4RgLWBBYGJYwiBiH0LgPXJE4CyXQmBnk0GgZiCDoDY1xR/55wKgIVFBYKuYgSBgmAEgaBrBYGWZwWBw6YUf8ShDH/2vAp/+KMRgMlgBYGYeAqBqIIKgIlmCIDxigt+8mwUgtmMBYCycASB15cWgNhzGYLlbQiB150LgqhzB4CpiQmA8KQOgPidFn+0fAWB/ckNf9V8D4C4ow9/gEsGgrdoB4GZXgiA7a0XgL5tFoC3ixCAhGgFgLeeDoC/rhGAsIIPgJlYCICUUxCBlFAQgK5mEYCMYxKA0qEPf49ZB4CicBJ/i1sbgPKKIoDwjRx+fzUFgcloFoCKeQyA/KUSf5B0H4CPchuA7ascgOLEFX/3niuAnGYSgZRoIoHsgxaAgFoMgPmXI4C3aguBnWcdgY9fFYGOahCB1KYQgLaSHYCMPQOBjE8Jgfy2FoDSsS6Az68Uf7OuEn7S3xp/1s8SgPrVFH+edgqBkGoTgYV1EoGumQ+A4ccRgKCXDICdgQeAhnQRgMueBoDjhwmAg1IHgZ2HDYB8hw2A+80Qf7bHFH+9jBGA7dEVf4h7BoCKpQp/gZwKgHyODIDd4RZ/vfAOf8PdEX+lzgt/kpMPf5uNDICgdgmAqowNf5quEn/i1Q5/nqAMgJ+sDn/s1xt/99kaf9q6GH/czRx/wb0Rf4F8EIDRmRZ/tHYHgcl1CYGCSAOBjU4EgcdVAYHlqBaAo7wMgJBvA4HpnwiAqF8EgeB2BIGJQgKC8X8LgJFUBoG9VwuBknMHgLCPBH/WrQ9+0acSf7eMBX/EYAKA0mUKf6ddDIC3lg1/glcMgrtYBoDidhCApnANgMyKCoB/RQiBp2sIgLBkB4HTfQuBhjwHgeSGDYDUgQOAh2UKgLmvDX/YlwyBr38Pf4xRCX+UYAh/qU0Mgc55CYGWawOBp28IgYddCoH+wxCArm0MgcBgD4CNNAmA4X4JgOKCGIC5fRmAomcMgIVUBoGHTgyBklkYgLN5FX/Ahx1/tnINgNy4F3+pexWB5pYWgNqoHoHjsxiAhGgKgeXNDn+mjwuAo14Rgfy4JoDNnCeBhmcSgY9oFYC2egyAqGwLgIFoFYDesyN/lFQFgZ1YIYDnhgx/hmULgZaKDIDT2xN/kWwQgIhUBIHV+Q9/ub8Pf+XmG3+NdQyBupkagO3BLoCwkA5/tpwTf4tqEICWhxKAg4wOgPvWIX+1jBKAqX8WgY+PDn+ksA1/hqAKgLPTFn+AcwmA0LQPgL2kEYCqgguAq4sKgLykEH/wxhWAdowJgKuAC4CxnxF/lIEJgGuACYC12BF/2egWf9XSE35/YwqB1o8ggZR5EYDTthp+voMMgZ98BYGcbQyBsH0QgIJpCYCgkAyA5bEQf/yKBYC8ggaA1nIDgItHBYCaYgl/0I0Nf6uRCoC6dgyA4GoCgOWRCn/ooA6AokkDgZVMBoLyzBCA5a8PgL1aEYL5aQ6C2mQKge9vAYDslAmAsqwKf6iwEICOZAKChUQBgumCBYDaiAR/8aALgb1lA4GORweB3ckZft6iF4HWcQ2BpGgDgZ1lA4GGfwqAjWMEgbJ4AYL3oAqAh24Of4luCoCHXgOCpIAGgJFVCYCyfAuBmWEFgX9BDYHYfwqA5pgLgJ9YDYDUsReAwXoff7F4FICJdRB/j1sKgN6CIX+6bheAsn8WgNSRHYDMhBWBw4UcgN+uJH6EVRCA9MYcf5uJDn/yuB5/8egef92cGoCzhhR/+L0zgKF3DoCmeR6B2qMhgLybGoDlqyaB1ZkXgal9DIGtkwyAiZoLfm+ACH/FpgaAy50WgJd1G4C7nRKA0doKgOr+Dn/auBp/pnoQgINpCYCNZAuAwrAYf4piCoG8ixeBnXUOgbm2DoDm8xd/lI0Jf8OvEX+ddAyBsJwSgNvTKX+aixmA3MQkf7+XDn+8fBR/mGkVgJqAEIDWnxCA564KgIZlB4HHkBGAomMGgYRCBYGYWAqBxX4MgOWACoDw7hZ+gXoGgJh1EICHSwaCkooLgJF3D4H8rg2Ax9EUgNWODYCVYwuBuYYLgKd3CYCehg5/upEKf4tdBYCyVwiBnEUCgvx2BIKbUgWCyp8PgJuYEICLVQiApEkDgbdhCYHNbgeCjFYJgoRoCoHVlxKAvIcPgKhcEYH3eQyA7G4IgIpUBoCyjwmA9e4TgMCMB4ClfAaAll0Jgau9DYCwgAqAglkGgXyPC4B3iw2ApIsQf4egC3+2rAuA78gTgOPlD4CLawyA14kPgI5rC4GMXguAqIYNgO3HEX+deBOAsmcMgPGiFICbVQd/kk8KgZ1SCIGBRgyBlWAOgKxuD4DUuROAu5YSgJZdDIDBbBCB238VgNmNJYCGXQ2A1ZoWgZNmFYG+jhCBqoEVgcOsFYCofxWAyJYRgIVnCoCCchCA6JIbgKlzDYH+iQ+A85IHgJBgD4CHahyB75stgP6+Gn+zex2BhWMOgaihDoDTgSWBu5MPf8y+CH/u9gd/kmkDgIxbB4GXdg+B8vIQftvdF367wRN/2vETf9KxGYCTcBGB+KETgbaLFIC9swp/jnILgKasFX/62jCAz60bf/TFF4Dk8RN/pHQRgIhmBoHj5Bt/j6EUgOPQF3+CSA2A65sPgPujCICjfxWAxq4MgJWEC4DcdxJ/8G8Pf9WADH+bcg2A4rsSf6m0D3/xyRl/2aUOf/qyCIDBgAeB2OUUf/XoFX+AiQyA1LsPgK2DEYGCUgmC4W4KgbRdEYGbawiBx4AMgY1RCIHqeQ2B230Jgfe0DYDMeRCBq7cOf7mDCYCsjA6AuHoEgIVdBoD2sBeA7aINgJBrBoD5qQd/2IQHgaxyCYD2rgGBmnAAgYVwCYHingyAoGsKgeJmCIGdTgWB248IgJ6fDYCasQuAz8kQgJ+FD4CoahKBu3IPgLuGC4Cmgg+Aj2gMgYx5DIGzohaAhm8PgMGjEH+Jgw5/1J0MgKl3DIGQVAaA6ZMSgLRyDID7wAt/jl8KgrFzDIG/gwuAwJAOgN64F4CFWgyB2JYXf9GQGoHnjBN/wHwMf7l8FH/QjxaAi1cTgb90DYD6vBiAxJ0UgJF3EoDifiGA6okmgOSaJIGDRA+B7X0dgL5qDYCzdwiByIIVgb93GoKEbg6B4IYmgbRzF4H5jA1/35MOf5V5CX+AbQd/gI4Jf+i0En+ARwyCy3QVgY9XCoCDXAmAkY4KgNKnEoD3qh6AiV4IgYNWCYL0dA+BlkwJgaRfDYGIRgmBmF4OgYF+DICDhROA7fEef46fEYCqpRKAlpUMgJ18EYBvhgt/w7EUf6h3F4Dipw+A8b4TgMW9EX+diQ9/n1wFf8dVAX9/SwWAtpUJgH95CYDb6Bd/mbAPf/7cEX7DXwd/u1kBf6BzCX/j9hV/qHcMgIuXEoD07ht/gWsOgJ1RAoGrVAGBnFkHgaFdD4CeXQ6AuIERgaGJEICShQqA97YJgLiWCoDQlw9/lFsLgaCEC4CtgguAl2gDgdq3Dn+FZQiA5eAef39dCIDhmw5/rJ4Rf46MC4CsmQ+AlZkIgMqdDoGJaAiBgFkPgdLKGH+dqBF+pZoKf+yhGoDWqiSA1LAUf7qaFX+QVQmArl4NgIZEB4C6Zwl/ya8JgOb5EH+TdhOBvKIYgP2lB4C4gxSC8rMMf4dmDICIXg6C35wagI9mCoGRawyAqnofgL+PFoG3gBSAlW4JgYprBYHBlhZ/o4cUgJV4Dn/OjB5+xokXgLp+EoDCgRqBxW0RgIpbDYKFVwaBlWILgJ5gGICITxCA5HwigMRlFoGzXhOCtGMYgptVEoLfghyBrGsOgatsCoCjbBKAkVQMgfKBHICEVBSB9pQmf8WPHH+xpRZ/jGALgOOaB4DooRt/rXsUf6aZDH+zjwyAjXUEgeGhBYC9mQV/q4gIf+/oFn/IfBaBhEgJgvGIDIGjYwmB5dAAf6mSAH+xiAOAzKoCgIVuAYGJdAGBppEGgIiJB3+Aawh/uY4SgLygDoDstBaAqYoQgIdqC4DFiAiBrFwFgLROA4C8VAaA4YAfgLmGEoCWZhCAjmgOgORvFIClXAWBiEMAgZZpDIDjkhF/uJIbf72NFYCJoRF/48EYf/zND4CAbQeBk3YKgJBiAoHEggSCsoYHgOO+DX/OqwR/jlsGgKlSDIGtgQp/lJUSf4BwCH+KdgaAsrAQf+L+I3/29CV/4cgaf9upB4CddgOCyqIJgb+PC4HQyw9/jaoMf5iRDoCaiwyApH4RgLJ0D4H4pQeAuXEPgbiMD4CHWwyBxo8TgOqeE4Cwdg9/l4ASf+BvCIHcawOBu3QGgMqcC3+SkQiAfY0QgNPDF3+IcweA0aAXgcqTDIG1eg6A2p0dgPayGoD6uBJ/qXEJgMBgB4KkXQqCnm0Rgah1DYGEYQuBq3cJgKyLGH+ZgR1/1oIjfpVeD3+TUQp/uIEXgJ9uGYDRpSGAyL4sf6l7IoCEZQ9/jm8OfolZCH+aewt+p6IbfsvGGn6Iaw+A2XwJgMxtHYGOThaBomUMf5tiG4CxdBl+xo4Wf6ySEoDKmROAoHcKgPbTIX+bZgyB2pgIgbKMA4HL2xiAu5YSgJFrCYDjpRR/sZMPf6ycDYCzyQt/694Jf9f2An+mvwF/kKIAf7/gAX6XtgJ/qr4Ef6y3BH+50xJ/d5QJgMvGD3+9hAuAo3cQgNexFICIcg2B4N8TgIpZCIHXlxWAq7APf9a0Cn/QmA2BhXEHgOa4DX+xiBmBpIURgZ9/BYGDXAOCxpkDgZVtCIGZsRGAyakSgMykF4CkmA1/nnkOf7J5KIDsmz2AyKQbf9mBDIDHgAiAjWcBgPqxBIDvrAqB+bUOgby8DoCcpAuAhJkOgIqYDIDWwRJ/fIcNf9nDF3/L4xZ/u8oSf2yDCYDCsBSAyJ8UgKOwC35riwV/x/wRf5CSCH/yxw9/75cPgNulEn/HnAd/4ZEKgJpfDIGPWA6Bh0sHgbx+C4CKdwl/ol4SgKKEFn/nzyF+m4kSfph0En+ppw1+aIIHfu7BBn2RZAd/5pMPf8ppIoKeVxKDx38JguKaEYKxgxGCj28IgpCDDYGWcA+Bj18Ugc19HICdYhSA3LYhf4N2EIDHpCR/8JUZgKp2HIDk0Bl/g20LgIFeF4C8jheAtG0IgeiRG4GujhuApX4VgItxDX/zohZ/rr0cf4yoFX/ZpRp/rH8Pftq2En3Qsxh/o2gLf9xxAIHOdwKB57EPgI5oDYDejSqAk30dgHyFCIDU9A5/uLwQf5hpCIG8gwWBlH0JgKyGDoHpuBF/rW8LgP2zFIDfvQ1/ytsPf62qCH+LjBB/yO4Nf+7fG4D42w9/eIUKf7WsDYDf1xmAf4gQgMzQF3+uuA5/g5oQgKzHEoDFog2BrIILgbSjFIC5tRuAoaQMf7CNB3/++A9+pZkPf/rOGn/BjRt/h24KgOenEoCoYQqBoFgGgrVbDYKQPgiCrFAIgaF1DX6NaQ1/tKMJf6ODBoLRlgiCnGcCgcduC4DDfAuBkHcGgqGFB4LRvAqAlZsNf6avD3/frw1/ioQIgJN1B4CwfAqA6rkaftWoFn7wthl9z7ERffrGFX3foQx9+5UJfppTBoDJiieCiGIhgpJZB4CAWQmAxI0UgI9lCoLFhQmBjIwOf+DTFn7y3SJ+37kZfoB4DX+BcBV++MIcfZJoDH+wgBN9+qcSfa1yCH+yYwaB6VgJgOJ1HoLIaB2C9nklgZtSC4G4jRWC86YVge3NDoDuxReCjnYKgqyKEYC0pBaAr6IYgPLAGICbfxGBl28MgauMDoDHlQSArIUHgK+HDoB/Xg+BzY8WgYtoDYCSjhB/0p8TgO6uFICfhxGB/dcngNeBGoGJVhCC8ooYgeiAA4HIZAOBslwKgbJiCYH0fgmBhk8FgoJVA4GUeAJ/1roOf5BtBoG8pguAloYPgNDFF3+LeQmAmHIFgcmcBYDLtwh//rACgH9PAIHTfAN/w4YFgJFpBoHiyxR+i2YHgJiPDYDf0CR/zt8ef8fVE3/s5hZ/t6QNgK2gD4CcngyAy8IIgJp7CYGUlQyAe40HgMe0CoCkiwmA15cJgMiaEIDIqhKAj2ITgeeaFH/W2BR98OEdfL/DI32+zx59foQPfqSoDX3hxhd9hFUKf45UC4DKhAx/hWALgPrDE3+UcQqAjGQPgaJsCoGYcg6Ay5gJgNaHCoCRZRiBqWYNgKRkEYD5liyA+ZYugKerDn+zzxB/uL0Xfo2AEH3w7Bh83vkYfNXsGHyDYA59mkoOfr1XEH6EOwl/jE4KgodPCoPedwKBuGsAgYNLAIGAQQGB95AJgIhZBoGydweAw5MKgIWBCYCVjBB/uNIPfunkEH61nw1+r34Lf8aDEH+MWwuAy2wJf61eB4COSgqBsVcOgoI8CoKIPAGCmVABgsZyBoKNWwqC2q0SgNrbFICehhKBqI0WgN7vIX+Gcw+AlVkUgYhcDYGAWAeBzYoPgIxRBYHijgSB+LEIgOaiDoHHig2B9L0RgM2ZCoDcmwiAhVYJgbR7D4L8sBOClmcPg96XH4Pdkx+Dt3AVg4BMDYOhXhWC23sagb6CEIGueRKBjmIQgOTEFH7D5RF+a4IIf4KiCX9yhAl/j6YTf4idD3+Jmgt/qIsTgI2GEoD05B1+xKkRf51iDoG1bQ2B9LAQf97GD3/Nrw6ApZILgN3CEn/SugeAz6EEgIZXBIGfYAWBml8EgcSaAYC8gACAp3cAf6WNA4G4lg2C1aUEguvCBILUsgSCmIkCguDEAYCxqgR/tJsHf62MBH/jugV/77UDf4pgA4CMWwSA85sJf7WED3/dkBN/yoQEf51eBYDggwyA7IgWgKRcBIC5igWA5s0Nf7dwCH/kfwt/yXQJgLpmDYGqbBiC1YQeguSHIYLliCiC3n0bgcOHBYCmdwSAvXQGgJxTDIGNPQeBuU0IgbFHB4HoZAuBkT8HguZ3G4KxUwqCqEkGgpFABYKyVAeBznILgIFTA4COXwKA0Y4GgdOHBIGjcASBhmYHgK2qCn/L4g5+zKYEf4h8AoCwuwd/p2MEgL5rCIGEWweBiJcIgG+QBYCx1hF/oLAIf7+lA4D9tgaA7p0DgOuiEoCSewmAg3QLgJNcFIHmmiCB9KcjgZ1yFYG3ixiAgVgIgPOeDIHHiwuCjl0HgrpvCYHUkAqAq5QLgNvLC3/Epwt/nX4IgJR8FoHauymB/coYgd6gD4G2ewqBpm4Igf6aDoC6dgqAyYsLf6B7Cn6JdQh+778Tf696DoCyfgmAwoIIgZFcCoKqaxCCvnUTgpFWC4K2cwmBrXIJgbB4BIKfZgKC6J4EgePKDH+/vxB/n38Qf6N1D4CacASAonkHgZFxCYCLdgZ/wagNf8OVFoD0vBGAzaAOgJVxDYHlsxOA8bcYgJNtEYLcsxWAxqILf6+KCoCbcwWBvIkEgenEB4HZyhWBhncRgr2cC4GEbAaBgHMMgL29EH+xuRl/orMKf59yC4GmbQeBjV8GgOyoGH/iuhF+z9UTfrfaFH7V9BJ+gZIWf+P+EX11iwd+pKwEftDXCH7p9Bd+hYIIf/y6D36HZgd/3aYKfuW2C37Sswt+8dwQfp2RDH+Snw1/f4gKf6adEn+TgAp/lHILf+yLGX+aWQuA/bMMf+rlEX/b6hx/lJsKf9m9DH/lqyKBp3kZgodkFILTnhOBx68LgI2PCYDa1xF/scIJf3uPB4Da6xl/iJQKf4SOCH/31xl/w5oSgLCFEoGacA+Bw6EMgLOiEoDUuhJ/gocJgNvhFH+jeRCAy4wYgLOGDH6Vlgd//tkQf35/DoCqjBWAx5YagJl0FICacRCAnoIPgIGIC4CNmAd/g4QMf5ygFH+MmxB/laoQf5ywFX/R5xF+w8wQfp+NDH74zRF91Z0RffW0G33Cjx5/xJEagap8D4G5gw6Br3kLgY9hCYGSZg6B1N0Yf4uTFIC8vB6A9+EfgPfVHICRhhGAp5ASgKWEEoDbnhmAsZkWgLqrFYCmfwmAlYAPgI57EH+SaQh/zYoHf7V5BX+ZZAeAs3QIgdSJC4HBeBSBsnIWgYJXF4KBVhSC25Efgb+ZD4CIcAiAkHoKgJWHC4CPdwiAupQKgK2IDoH2zBeAg3QJgLmzBn/V0Ah/hn4GgK6cCoC4oAmAzKkLgOG0EICdeA6B5K0UgY1qC4Kqfw6C2J0Tgv23GIKIYgyD/rUVguqnEYLQlhCCuIkVgp1zFIKZbhOCoHIUgqd4FYKldhWConMVgqJ0FYKgcxSCnG8Tgp9xE4KjdRSCo3UUgp5zE4KTaxGCk2sRgpxyFIKedROCpHwTgrGJFYKphhKCnXsRgpp2EoKJZhCC8rEZgeelEoHDiQuBk2UGgfWvC4DjoAuAyYoKgIVhA4CBYgWAi2wHgLaHDICHXwiAil4LgI1jEYDtrh9/38YLf8SsBn+thwt/o3AIf4VdBoCqeQWAj2gEgP28Cn/8ww5/16UJf5p7CICPcQaAgmUHgINlCIDzyBZ/z6MRf7qFDn+zew1/qHENf650DX+4ew9/yIkRf8+OE3/fmRZ/8qYZf+6nGH/sqhh/g10PgJFlEoCQYRKAnWoWgKZwGYD8uSR/posTf5KED3+Siw5/j44Mf6ysDn8=";var nx=48,ix=28,sx=33,Du=-47,rx=5.5,xc=37,Bu=`uniform sampler2D uP;uniform vec3 uC;uniform float uA;
 vec2 at(vec3 p){vec3 d=p-uC;return vec2(.5+atan(d.x,-d.z)/uA,(degrees(atan(d.y,length(d.xz)))-(${Du}.))/${sx-Du}.);}`;function Pu(i){let t=Uint8Array.from(atob(Ru),a=>a.charCodeAt(0)),e=t.length/4,n=new Float32Array(e*4);for(let a=0;a<e;a++){let c=63-Math.floor(a/128),l=(c*128+a%128)*4,h=2**(t[a*4+3]-128)/255;n[l]=t[a*4]*h,n[l+1]=t[a*4+1]*h,n[l+2]=t[a*4+2]*h,n[l+3]=1}let s=new Fi(n,128,64);s.type=je,s.mapping=bs,s.wrapS=mi,s.minFilter=s.magFilter=on,s.needsUpdate=!0;let r=new Bs(i),o=r.fromEquirectangular(s).texture;return r.dispose(),s.dispose(),o}async function Lu(i,t,e){let n=async z=>{let K=await new vr().loadAsync(i[z?1:0]);return K.anisotropy=8,K.minFilter=zn,K},s=innerWidth/innerHeight<.7,r=z=>2*(z?ix:nx)*Math.PI/180,o=await n(s),a=new P(0,rx,20),c={uP:{value:o},uC:{value:a},uA:{value:r(s)}},l=new Re,h=z=>new we({uniforms:c,vertexShader:"varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:Bu+"varying vec3 w;void main(){gl_FragColor=vec4(texture2D(uP,at(w)).rgb,1.);}",...z}),u=new le(new ys(xc,96).rotateX(-Math.PI/2),h()),d=new le(new Sn(xc,xc,70,96,1,!0).translate(0,35,0),h({side:Ge})),f=new le(new ys(24,40).rotateX(-Math.PI/2),new _r({color:"#0a1a10",opacity:.56,depthWrite:!1}));f.position.set(0,.004,0),f.receiveShadow=!0,f.renderOrder=-4,u.renderOrder=d.renderOrder=-6,u.frustumCulled=d.frustumCulled=!1,l.add(u,d,f);let g=e?24e3:56e3,x=new Hi,m=new Float32Array(g*4),p=7,S=()=>(p=p*16807%2147483647)/2147483647;for(let z=0;z<g;z++)m.set([S()*2-1,S()**1.25,S(),S()],z*4);x.setAttribute("position",new he(new Float32Array([-1,0,0,1,0,0,-.92,.3,0,.92,.3,0,-.74,.58,0,.74,.58,0,-.42,.82,0,.42,.82,0,0,1,0]),3)),x.setIndex([0,1,2,2,1,3,2,3,4,4,3,5,4,5,6,6,5,7,6,7,8]),x.setAttribute("seed",new gi(m,4));let A={...c,uT:t,uView:{value:new ce(18,1,2,0)},uFeet:{value:[new ce,new ce]},uS:{value:null},uSM:{value:new ae},uOn:{value:0}},_=new le(x,new we({uniforms:A,side:Ne,vertexShader:`#include <packing>
`+Bu+`
   attribute vec4 seed;uniform vec4 uView,uFeet[2];uniform float uT,uOn;uniform sampler2D uS;uniform mat4 uSM;varying vec3 vC;varying vec4 vB;
   float lit(vec3 p){vec4 q=uSM*vec4(p,1.);q.xyz/=q.w;if(uOn<.5||q.x<0.||q.x>1.||q.y<0.||q.y>1.)return 1.;float o=0.;for(int i=0;i<4;i++){vec2 f=vec2(i%2,i/2)*.0024-.0012;o+=step(q.z-.004,unpackRGBAToDepth(textureLod(uS,q.xy+f,0.)));}return o*.25;}
   void main(){float z=mix(uView.x-3.2,-7.,seed.y),w=(uView.x-z)*uView.y+2.2;vec3 b=vec3(seed.x*w,0.,z);
    float door=step(abs(b.x),uView.z+.75)*step(abs(b.z-.12),.62);float far=smoothstep(-7.,-1.,z);
    float a=seed.z*6.283,h=(.105+.19*seed.w*seed.w+.05*seed.z)*far*(1.-door),k=position.y;vec2 dir=vec2(cos(a),sin(a));
    vec3 p=b+vec3(dir.x,0.,dir.y)*position.x*(.0062+.0062*seed.w)*(1.+.035*(uView.x-z));p.y=k*h;
    vec2 lean=vec2(sin(a*3.1),cos(a*2.3))*.55+vec2(.30,.12)*(sin(uT*1.6+b.x*.9+b.z*.6)+.4*sin(uT*3.7+b.x*3.));
    float press=0.;for(int i=0;i<2;i++){vec2 q=b.xz-uFeet[i].xy;float l=length(q),e=smoothstep(uFeet[i].z,.05,l)*uFeet[i].w;lean+=q/max(l,.05)*e*.75;press=max(press,e);}
    p.xz+=lean*k*k*h*(.45+.5*fract(seed.w*17.));p.y*=1.-.18*press;
    vec3 c=textureLod(uP,at(b),0.).rgb;float g=dot(c,vec3(.3,.59,.11));c=mix(c,vec3(.80,1.02,.36)*g*1.08,.55+.35*smoothstep(-.02,.12,c.r-c.g));float sun=lit(b+vec3(0.,.03,0.));
    c=mix(c,vec3(.86,.78,.46)*g*1.35,step(.93,fract(seed.z*31.))*.8);c*=mix(vec3(.90,1.,.86),vec3(1.10,1.02,.92),fract(seed.w*53.));vB=vec4(position.x,k,sun,fract(seed.z*77.));
    vC=c*mix(.62,1.32+.26*seed.w,k)*(1.-.38*press*(1.-.5*k))*mix(vec3(.44,.50,.50),vec3(1.),sun);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:`varying vec3 vC;varying vec4 vB;void main(){float s=vB.x,rib=exp(-s*s*60.)*.16,side=s*(vB.w-.5)*.55,line=.05*sin(s*22.);
    vec3 c=vC*(1.+rib+side+line)+vec3(.95,1.,.72)*vB.z*pow(vB.y,2.)*.13*smoothstep(.45,1.,vB.w);gl_FragColor=vec4(c,1.);}`}));_.frustumCulled=!1,l.add(_);let T=[[0,-.3],[.07,-.31],[.26,-.4],[.24,-.3],[.46,-.26],[.38,-.17],[.62,.02],[.54,.06],[.6,.22],[.42,.16],[.38,.25],[.22,.12],[.27,.44],[.18,.4],[.13,.56],[0,.8]],C=256,B=document.createElement("canvas");B.width=B.height=C;let E=B.getContext("2d"),M=z=>C/2+z*C*.74,y=z=>C*.6-z*C*.7,R=()=>{E.beginPath(),T.forEach(([z,K],tt)=>tt?E.lineTo(M(z),y(K)):E.moveTo(M(z),y(K))),[...T].reverse().forEach(([z,K])=>E.lineTo(M(-z),y(K))),E.closePath()};E.lineJoin="round",R(),E.fillStyle="#fff",E.fill(),E.save(),E.clip();let L=E.createRadialGradient(C/2,C*.66,8,C/2,C*.55,C*.52);L.addColorStop(0,"#fff2b8"),L.addColorStop(.55,"#f2d9a4"),L.addColorStop(1,"#b98a63"),E.fillStyle=L,E.fillRect(0,0,C,C);for(let z=0;z<420;z++)E.fillStyle=z%3?"rgba(110,55,15,.13)":"rgba(255,245,200,.16)",E.beginPath(),E.arc(S()*C,S()*C,1+S()*S()*9,0,7),E.fill();let k=(z,K,tt,xt,pt)=>{let Dt=z+Math.sin(tt)*xt,Jt=K+Math.cos(tt)*xt;if(E.lineWidth=pt,E.beginPath(),E.moveTo(M(z),y(K)),E.lineTo(M(Dt),y(Jt)),E.stroke(),pt>1.2)for(let I=1;I<7;I++)for(let st of[-1,1])k(z+Math.sin(tt)*xt*I/7,K+Math.cos(tt)*xt*I/7,tt+st*.7,xt*.26,pt*.42)};E.strokeStyle="rgba(120,62,20,.62)";for(let[z,K]of[[0,1.05],[.86,.82],[-.86,.82],[1.75,.5],[-1.75,.5]])k(0,-.28,z,K,3);E.restore(),E.strokeStyle="#a8693a",E.lineWidth=5,E.beginPath(),E.moveTo(M(0),y(-.28)),E.quadraticCurveTo(M(.02),y(-.45),M(.05),y(-.54)),E.stroke();let X=new Hn(B);X.colorSpace=Ie,X.anisotropy=4;let Y=new Fe(1.35,1.35,6,6),q=Y.attributes.position;for(let z=0;z<q.count;z++){let K=q.getX(z),tt=q.getY(z);q.setZ(z,Math.abs(K)**1.5*.42+tt*tt*.22+.05*Math.sin(K*9+tt*7))}Y.computeVertexNormals();let ot=new _i({map:X,alphaTest:.5,side:Ne,emissive:"#c98a4a",emissiveMap:X,emissiveIntensity:.38}),J=["#ffc23a","#ee8b34","#ffdc5e","#cf6a34","#e8a03c"],ut=e?10:18,mt=new xi(Y,ot,ut),yt=new Ee,zt=[...Array(ut)].map((z,K)=>(mt.setColorAt(K,new Xt(J[K%5])),{x:S()*2-1,z:S()*6.5-1.5,v:.35+S()*.35,k:S()*40,s:.13+S()*.08}));mt.frustumCulled=!1,mt.castShadow=!0,l.add(mt);let qt=e?60:130,$t=new xi(Y,ot,qt),Qt=[...Array(qt)].map((z,K)=>($t.setColorAt(K,new Xt(J[Math.floor(S()*5)]).multiplyScalar(.7+S()*.4)),[S()*2-1,S()**1.2,S()*6.28,.15+S()*.12,S()-.5,S()-.5,.05+S()*.09]));return $t.frustumCulled=!1,$t.receiveShadow=!0,l.add($t),{group:l,grass:_,uni:A,view(z,K,tt,xt){s&&K>.9&&(s=!1,n(!1).then(pt=>{c.uP.value.dispose(),c.uP.value=A.uP.value=pt,c.uA.value=r(!1)}).catch(()=>{})),Qt.forEach(([pt,Dt,Jt,I,st,$,j],Q)=>{let ht=-5+(z-2.6+5)*(1-Dt),at=(z-ht)*K/tt+1.5;yt.position.set(pt*at,j,ht),Math.abs(yt.position.x)<xt+.5&&Math.abs(ht)<.8&&(yt.position.z=1.2),yt.rotation.set(-Math.PI/2+st*.7,$*.7,Jt),yt.scale.setScalar(I*(1.05+.3*$)),yt.updateMatrix(),$t.setMatrixAt(Q,yt.matrix)}),$t.instanceMatrix.needsUpdate=!0,a.z=Math.max(20,z+2),A.uView.value.set(z,K/tt,xt,0);for(let pt of[u,d])pt.position.set(a.x,0,a.z)},trim(){x.instanceCount=Math.min(g,e?11e3:2e4)},move(z,K,tt){K.forEach((xt,pt)=>A.uFeet.value[pt].set(xt.pos.x,xt.pos.z,.33*xt.size,Math.max(0,1-xt.y*4))),tt.shadow.map&&(A.uS.value=tt.shadow.map.texture,A.uSM.value.copy(tt.shadow.matrix),A.uOn.value=1),zt.forEach((xt,pt)=>{let Dt=(z*xt.v+xt.k)%9,Jt=7.5-Dt,I=Math.max(0,Jt);yt.position.set(xt.x*(A.uView.value.x-xt.z)*A.uView.value.y+Math.sin(Dt*1.7+xt.k)*.5*Math.min(1,I),Math.max(.03,Jt),xt.z+Math.cos(Dt*1.3+xt.k)*.3*Math.min(1,I));let st=Math.min(1,I*2);yt.rotation.set(-1.5+st*Math.sin(Dt*2.1+xt.k)*1.2,xt.k+st*Dt*.9,st*Math.cos(Dt*1.8)*.9),yt.scale.setScalar(xt.s*1.25*Math.min(1,(9-Dt)*1.5)),yt.updateMatrix(),mt.setMatrixAt(pt,yt.matrix)}),mt.instanceMatrix.needsUpdate=!0}}}var Pr=new P;function bn(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Pr.copy(t),Pr[n]=0,Pr.normalize();let l=.5*o/(o+a),h=1-Pr.angleTo(i)/c;return Math.sign(Pr[e])===1?h*l:a/(o+a)+l+l*(1-h)}var si=class i extends an{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new P,l=new P,h=new P(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=u.length/6,x=new P,m=.5/o;for(let p=0,S=0;p<u.length;p+=3,S+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*r,u[p+1]=h.y*Math.sign(c.y)+l.y*r,u[p+2]=h.z*Math.sign(c.z)+l.z*r,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/g)){case 0:x.set(1,0,0),f[S+0]=bn(x,l,"z","y",r,n),f[S+1]=1-bn(x,l,"y","z",r,e);break;case 1:x.set(-1,0,0),f[S+0]=1-bn(x,l,"z","y",r,n),f[S+1]=1-bn(x,l,"y","z",r,e);break;case 2:x.set(0,1,0),f[S+0]=1-bn(x,l,"x","z",r,t),f[S+1]=bn(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),f[S+0]=1-bn(x,l,"x","z",r,t),f[S+1]=1-bn(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),f[S+0]=1-bn(x,l,"x","y",r,t),f[S+1]=1-bn(x,l,"y","x",r,e);break;case 5:x.set(0,0,-1),f[S+0]=bn(x,l,"x","y",r,t),f[S+1]=1-bn(x,l,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var{clamp:Te,lerp:pn,smoothstep:Pe,damp:Xe}=Dr,Fu=new Xt("#4ff0e0"),Nu=new Xt("#ff3f7d"),mv=new Xt("#8fdcd6"),Zt=4,ka=2.7,Uu=40,tn=1/Math.tan(Uu*Math.PI/360),me={open:.95,fly:1.5,hit:4.1,end:4.9},_c=i=>()=>(i=i*16807%2147483647)/2147483647;function Lr(i,t,e,n=!0){let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new Hn(s);return n&&(r.colorSpace=Ie),r.anisotropy=4,r}function ox(i,t=[]){let e=[];i.traverse(n=>{n.isMesh||e.push(n)});for(let n of e){let s=new Map;for(let r of n.children)r.isMesh&&!r.children.length&&!t.includes(r)&&s.set(r.material,[...s.get(r.material)||[],r]);for(let[r,o]of s)if(o.length>1){let a=new le(Eu(o.map(c=>(c.updateMatrix(),(c.geometry.index?c.geometry.toNonIndexed():c.geometry.clone()).applyMatrix4(c.matrix)))),r);a.castShadow=o[0].castShadow,n.remove(...o),n.add(a)}}}var Va=class{constructor(t,e,n){this.m=Iu(t,innerWidth<700?20:28),this.cat=t==="cat",this.pos=this.m.top.position,this.pos.set(e,0,n),Object.assign(this,{vx:0,vz:0,y:0,vy:0,ph:this.cat?0:1.7,run:0,head:0,still:0,sad:0,sq:0,hop:0,blink:this.cat?1.5:2.4,sit:0,bow:0,paw:0,yaw:0,pit:0,size:1.7})}jump(t){this.y===0&&(this.vy=t,this.y=.001)}step(t,e,n,s,r,o,a){let c=n.x-this.pos.x,l=n.z-this.pos.z,h=Math.hypot(c,l),u=h<.14||this.sad>0?0:Math.min(r,h*3.6),d=u/Math.max(.001,h),f=this.cat?8:6;this.vx=Xe(this.vx,c*d,f,e),this.vz=Xe(this.vz,l*d,f,e),this.pos.x+=this.vx*e,this.pos.z+=this.vz*e;let g=Math.hypot(this.vx,this.vz);this.run=Xe(this.run,Te(g/3.2,0,1),11,e),this.ph+=g*e*2.9,this.still=g<.3?this.still+e:0;let x=s.x-this.pos.x,m=s.z-this.pos.z,S=((g>.55?Math.atan2(this.vx,this.vz):Math.atan2(x*.8+(a-this.pos.x)*.08,Math.max(.6,m+2.6)))-this.head)%(Math.PI*2);S>Math.PI&&(S-=Math.PI*2),S<-Math.PI&&(S+=Math.PI*2),this.head+=S*Math.min(1,e*9),this.sad>0&&(this.sad-=e),(this.y>0||this.vy)&&(this.y+=this.vy*e,this.vy-=15*e,this.y<=0&&(this.y=0,this.vy=0,this.sq=1)),this.sq=Xe(this.sq,0,9,e);let A=this.still>.35&&this.y===0,_=Pe(this.sad,0,.3);this.sit=Xe(this.sit,_||A&&o==="sit"?1:0,8,e),this.bow=Xe(this.bow,!_&&A&&o==="bow"?1:0,9,e),this.paw=Xe(this.paw,!_&&A&&o==="paw"?1:0,9,e),this.pose(t,e,S,s,_)}pose(t,e,n,s,r){let{m:o,run:a,sit:c,bow:l,paw:h}=this,u=Te(this.y/.3,0,1),d=Math.sin(this.ph),f=(1-a)*(1-u),g=Math.sin(t*2.8+this.ph),x=this.sq*Math.sin(this.sq*3.1)*.22,m=this.size;o.top.position.y=this.y,o.top.rotation.y=this.head,o.top.scale.set(m*(1+x*.6),m*(1-x),m*(1+x*.6)),o.body.position.y=.4+a*(.03+.055*Math.max(0,Math.sin(this.ph+.8)))+f*g*.005-c*.085-l*.05,o.body.rotation.set(a*.13*Math.cos(this.ph)-u*Te(this.vy*.09,-.4,.4)-c*.55+l*.42-h*.16,0,Te(-n*.35,-.25,.25)*a),o.chest.rotation.x=a*d*.2,o.rump.rotation.x=-a*d*.26+c*.12,o.rump.rotation.z=this.cat?0:Math.sin(t*15)*.07*(l+f*.4),o.rump.rotation.y=h*Math.sin(t*9)*.12,o.legs.forEach(({l:E,k:M,f:y,s:R})=>{let L=this.ph+(y?0:2.5)+(R>0?.45:0),k=Math.sin(L),X=Math.max(0,Math.cos(L)),Y=-k*1*a,q=a*(y?-X*1.15:X*1.05);y?(Y=pn(Y,-1.15,u),q=pn(q,.15,u),Y+=c*.55-l*1.5,q+=l*.15,R>0?(Y=pn(Y,-1.35+Math.sin(t*13)*.38,h),q=pn(q,-.35+Math.sin(t*13+1)*.3,h)):Y+=h*.16):(Y=pn(Y,.95,u),q=pn(q,-.2,u),Y+=-c*.85-l*.42,q+=c*1.35),E.rotation.set(Y,0,R*(.02+(y?l*.14:c*.28))),M.rotation.x=q}),o.tail.forEach((E,M)=>{let y=t*(this.cat?2.4:17)+(this.cat?-M*.55:0);E.rotation.set(M?this.cat?-.24+.52*Pe(M,2.5,6)*(1-a*.5)+a*.2:.1:this.cat?-.75-a*.55+c*.5:-.45-a*.35+r*-1.3,0,this.cat?.13*Math.sin(y):(M?.1:.62)*Math.sin(y)*(1-r*.9))});let p=s.x-this.pos.x,S=s.y-this.y-1,A=s.z-this.pos.z,_=Te((Math.atan2(p,A)-this.head+Math.PI*5)%(Math.PI*2)-Math.PI,-.8,.8),T=Te(-Math.atan2(S,Math.max(.9,Math.hypot(p,A))),-.65,.45);this.yaw=Xe(this.yaw,_*(1-a*.5)+r*Math.sin(t*12)*.35,9,e),this.pit=Xe(this.pit,T*(1-a*.5)+r*.35,9,e),o.neck.rotation.set(this.pit-o.body.rotation.x*.85-o.chest.rotation.x*.7,this.yaw,Math.sin(t*1.4+(this.cat?0:2))*.09*f),o.ears.forEach(([E,M])=>{this.cat?E.rotation.set(-.08-a*.35-r*.5,M*.28,-M*(.26+r*.5+.08*Math.max(0,Math.sin(t*1.9+M)-.8)*5)):E.rotation.set(-a*.55+a*Math.sin(this.ph*2)*.25,0,M*(.1+a*(.45+.3*Math.sin(this.ph))+u*.9-r*.05))}),this.blink-=e,this.blink<-.12&&(this.blink=1.8+(Math.sin(t*91)+1)*1.6);let C=this.blink<0||r>.5?.95:-.62;o.lids.forEach(E=>{E.rotation.x=Xe(E.rotation.x,C,40,e)}),o.balls.forEach(E=>{E.rotation.set(Te(T-this.pit,-.3,.3)+.02,Te(_-this.yaw,-.35,.35),0)});let B=!r&&(a>.35||u||l>.3||!this.cat&&this.still>0);o.tongue.visible=o.mouth.visible=!!B,this.cat||(o.tongue.scale.y=o.tongueY*(1+.2*Math.sin(t*13))),o.wind.value=t*2.2+this.ph,o.neon.emissiveIntensity=.32+.08*Math.sin(t*5+this.ph*.1)}};async function ax(i,{photo:t}={}){let e=new Ga({canvas:i,alpha:!0,antialias:!0,premultipliedAlpha:!0,powerPreference:"high-performance"});e.autoClear=!1,e.toneMapping=jo,e.toneMappingExposure=1.05,e.setClearColor(0,0),e.shadowMap.enabled=!0,e.shadowMap.type=Vo,e.shadowMap.autoUpdate=!1;let n=Pu(e),s=new ir,r=new Re;s.add(r),s.environment=n,s.environmentIntensity=1;let o=new Oe(Uu,1,.1,120),a={value:0},c={value:-5},l=Math.min(innerWidth,innerHeight)<600,h=await Lu(t,a,l);r.add(h.group);let u=new Ar("#ffe9c6",3.5);u.position.set(-11,7.6,9),u.castShadow=!0,u.shadow.mapSize.set(l?1024:2048,l?1024:2048),u.shadow.radius=5,u.shadow.bias=-6e-4,u.shadow.normalBias=.02,Object.assign(u.shadow.camera,{left:-9,right:9,top:7,bottom:-7,near:1,far:34}),r.add(u,u.target),u.target.position.set(0,0,3);let d=new Oi("#7ffcef",3,9,1.6);d.position.set(0,2.4,.9),r.add(d);let f=new an(1,1,1),g=new Ee,x=2,m=new Fn({color:"#1c4a4b",metalness:.45,roughness:.42,clearcoat:.45,clearcoatRoughness:.25}),p=new Fn({color:"#235c5a",metalness:.42,roughness:.36,clearcoat:.55}),S=new An({color:"#d8fbf6",metalness:1,roughness:.16}),A=new An({color:"#062a2c",emissive:Fu,emissiveIntensity:1.05}),_=new Fn({color:"#123638",metalness:.45,roughness:.22,clearcoat:1});for(let Z of[m,p,_])Z.onBeforeCompile=Ct=>{Ct.vertexShader=Ct.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vQ;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vQ=position;`),Ct.fragmentShader=Ct.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vQ;float hh(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
      float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}`).replace("#include <color_fragment>",`#include <color_fragment>
      float gx=vQ.x+vQ.z,fa=1.-smoothstep(.25,.9,fwidth(gx)*150.),br=(vn(vec2(gx*150.,vQ.y*3.))*.6+vn(vec2(gx*67.+9.,vQ.y*1.3))*.4-.5)*fa,cl=vn(vQ.xy*2.3)*.6+vn(vQ.xy*7.1)*.4-.5;
      diffuseColor.rgb*=1.+br*.34+cl*.20;${Z===_?"":"diffuseColor.rgb*=mix(.50,1.,smoothstep(.02,.55,vQ.y));"}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=clamp(roughnessFactor+br*.40+cl*.22,.08,1.);`)};let T=Lr(1024,1024,(Z,Ct)=>{Z.fillStyle="#000",Z.fillRect(0,0,Ct,Ct);let _t=_c(31);Z.lineCap="round";for(let Kt=0;Kt<46;Kt++){let Nt=Math.round(_t()*32)*32,Gt=Math.round(_t()*32)*32,ne=Math.floor(_t()*4)*2,b=0,O=5+Math.floor(_t()*6),W=_t()*255,V=(it,Mt)=>{let Lt=Mt*Math.PI/4,ct=it/8,Tt=Mt%2?1.4142:1;for(let bt=0;bt<ct;bt++){let Rt=Nt+Math.cos(Lt)*8*Tt,jt=Gt+Math.sin(Lt)*8*Tt;Z.strokeStyle=`rgb(255,${Math.floor(W+b++*1.6)%256},0)`,Z.lineWidth=4,Z.beginPath(),Z.moveTo(Nt,Gt),Z.lineTo(Rt,jt),Z.stroke(),Nt=Rt,Gt=jt}},N=()=>{Z.fillStyle=`rgb(255,${Math.floor(W+b*1.6)%256},0)`,Z.beginPath(),Z.arc(Nt,Gt,9,0,7),Z.fill(),Z.fillStyle="#000",Z.beginPath(),Z.arc(Nt,Gt,4,0,7),Z.fill()};N();for(let it=0;it<O;it++){V(32*(1+Math.floor(_t()*3)),ne);let Mt=(ne+(_t()<.5?1:7))%8;V(32,Mt),ne=_t()<.7?ne:(Mt+(Mt%2?1:0))%8}N()}},!1);T.generateMipmaps=!0,T.wrapS=T.wrapT=mi;let C=new we({transparent:!0,depthWrite:!1,blending:Qe,uniforms:{uT:a,uM:{value:T},uE:{value:0}},vertexShader:"varying vec2 v;void main(){v=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;uniform sampler2D uM;uniform float uT,uE;void main(){vec4 m=texture2D(uM,v*.36+.5);float p=fract(m.g*2.-uT*.35);float on=pow(p,9.);vec3 c=mix(vec3(.12,.62,.60),vec3(.75,1.,.97),on);gl_FragColor=vec4(c,m.r*(.07+on*.75+uE*1.2));}"}),B=Lr(1024,1024,(Z,Ct)=>{Z.translate(Ct/2,Ct/2),Z.strokeStyle="#fff",Z.fillStyle="#fff";let _t=(Kt,Nt,Gt,ne)=>{Z.lineWidth=ne,Z.beginPath(),Z.arc(0,0,Kt,Nt,Gt),Z.stroke()};for(let Kt=0;Kt<120;Kt++)Z.save(),Z.rotate(Kt/120*Math.PI*2),Z.fillRect(-1.5,432,3,Kt%10?16:38),Z.restore();_t(486,.2,1.5,5),_t(486,2.3,3.4,5),_t(486,4.2,5.9,5),_t(420,0,7,2);for(let Kt=0;Kt<3;Kt++)Z.save(),Z.rotate(Kt*2.0944),Z.beginPath(),Z.moveTo(-16,505),Z.lineTo(16,505),Z.lineTo(0,478),Z.fill(),Z.restore()}),E=new Re;r.add(E);let M=[],y=[],R=[],L=null,k=0,X=()=>new Fn({color:"#c9577a",roughness:.12,clearcoat:1,emissive:Nu.clone(),emissiveIntensity:.3});for(let Z=0;Z<3;Z++)y.push(new le(new Ln(.13,28,20),X()));let Y=Lr(1024,512,(Z,Ct,_t)=>{Z.font="900 400px Arial,Helvetica,sans-serif",Z.textAlign="center",Z.textBaseline="middle",Z.fillStyle="#fff",Z.fillText("FCN",Ct/2,_t/2+16,Ct*.96)}),q=new He({map:Y,transparent:!0,depthWrite:!1,toneMapped:!1}),ot=new le(new Fe(1,1),new we({uniforms:{uC:{value:0}},vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float uC;void main(){gl_FragColor=uC>.5?vec4(.55,1.,.95,1.):vec4(0.);}",blending:Nn,side:Ne}));ot.position.set(0,Zt/2,-.2),r.add(ot);let J=new le(new Fe(1,1),new we({transparent:!0,depthWrite:!1,blending:Qe,uniforms:{uT:a,uG:{value:.6},uH:{value:new St(2,2)},uS:{value:new St(1,1)}},vertexShader:"varying vec2 v;uniform vec2 uS;void main(){v=position.xy*uS;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform vec2 uH;uniform float uT,uG;void main(){vec2 e=max(abs(v)-uH,0.);float o=length(e),a=atan(v.y,v.x);float ry=.5+.25*sin(a*9.+uT*.35)+.25*sin(a*17.-uT*.5+1.7);
     float g=uG*(.65*exp(-o*2.6)+.42*ry*exp(-o*.75))*smoothstep(5.5,2.5,o);gl_FragColor=vec4(vec3(.36,.95,.89),g);}`}));J.position.set(0,Zt/2,-.45),r.add(J);let ut=new le(new Fe(1,1),new we({transparent:!0,depthWrite:!1,blending:Qe,uniforms:{uG:{value:0},uH:{value:2}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;uniform float uG;void main(){float d=1.-v.y,w=.16+.30*d;float s=1.-smoothstep(w*.75,w,abs(v.x-.5));gl_FragColor=vec4(vec3(.42,1.,.94),s*uG*pow(1.-d,2.)*.42);}"}));ut.rotation.x=-Math.PI/2,r.add(ut);function mt(Z){E.traverse(Nt=>{Nt.isMesh&&!y.includes(Nt)&&Nt.geometry.dispose()}),E.clear(),M.length=0,x=Zt/2*Z;let Ct=Math.min(x,1.75),_t=(Nt,Gt,ne,b=0,O=0,W=0)=>{let V=new le(Gt,ne);return V.position.set(b,O,W),V.castShadow=!0,Nt.add(V),V};for(let Nt of[-1,1]){let Gt=new Re;Gt.position.set(Nt*x,0,0),E.add(Gt),M.push([Gt,Nt]);let ne=-Nt*x/2;_t(Gt,new si(x-.012,Zt-.02,.22,4,.035),m,ne,Zt/2,-.02);let b=x-.34,O=4;for(let bt=0;bt<O;bt++){let Rt=(Zt-.34-.1*(O-1))/O;_t(Gt,new si(b,Rt,.1,4,.035),p,ne,.17+Rt/2+bt*(Rt+.1),.1)}for(let[bt,Rt,jt,fe]of[[x-.16,.03,ne,.08],[x-.16,.03,ne,Zt-.08],[.03,Zt-.16,ne-(x-.19)/2,Zt/2],[.03,Zt-.16,ne+(x-.19)/2,Zt/2]])_t(Gt,new an(bt,Rt,.03),A,jt,fe,.1);for(let bt=0;bt<O;bt++){let Rt=(Zt-.34-.1*(O-1))/O,jt=.17+Rt/2+bt*(Rt+.1);b>.5&&_t(Gt,new si(b-.16,Rt-.16,.1,4,.03),m,ne,jt,.118);for(let[fe,ve]of[[-1,-1],[1,-1],[-1,1],[1,1]]){let xe=_t(Gt,new Sn(.017,.02,.018,14),S,ne+fe*(b/2-.042),jt+ve*(Rt/2-.042),.156);xe.rotation.x=Math.PI/2}}for(let bt of x>2?[.5,Zt/2,Zt-.5]:[.5,Zt-.5]){let Rt=-Nt*.015;_t(Gt,new Sn(.045,.045,.34,18),S,Rt,bt,.13);for(let jt of[-.19,.19])_t(Gt,new Ln(.05,16,10),S,Rt,bt+jt,.13)}let W=_t(Gt,new Fe(x-.36,Zt-.36),C,ne,Zt/2,.172);W.castShadow=!1;let V=new Ms;V.absarc(0,0,.72*Ct,-Math.PI/2,Math.PI/2);let N=new Re;N.position.set(-Nt*x,Zt*.53,.13),Nt<0&&(N.rotation.z=Math.PI),Gt.add(N),Nt>0&&(N.rotation.z=Math.PI),N.rotation.z=Nt>0?0:Math.PI,_t(N,new gr(V,{depth:.12,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:4,curveSegments:40}),_);let it=_t(N,new cn(.66*Ct,.045*Ct,16,60,Math.PI),S,0,0,.15);it.rotation.z=-Math.PI/2;let Mt=_t(N,new cn(.555*Ct,.014*Ct,10,60,Math.PI),A,0,0,.16);Mt.rotation.z=-Math.PI/2;let Lt=new Fe(.5*Ct,.5*Ct),ct=Lt.attributes.uv;for(let bt=0;bt<ct.count;bt++)ct.setX(bt,ct.getX(bt)*.5+(Nt>0?.5:0));let Tt=_t(Gt,Lt,q,-Nt*x+Nt*.25*Ct,Zt*.53,.325);Tt.castShadow=!1,_t(Gt,new ti(.05,.62,8,20),S,-Nt*x+Nt*.95*Ct*.98,Zt*.53,.27);for(let bt of[-.25,.25])_t(Gt,new Sn(.03,.03,.16,14),S,-Nt*x+Nt*.95*Ct*.98,Zt*.53+bt,.2).rotation.x=Math.PI/2}let Kt=.3;for(let Nt of[-1,1])_t(E,new si(Kt,Zt+Kt,.62,5,.07),m,Nt*(x+Kt/2+.01),(Zt+Kt)/2,-.02),_t(E,new an(.045,Zt+.1,.03),A,Nt*(x+Kt/2+.01),Zt/2+.05,.3),_t(E,new si(Kt+.12,.34,.74,4,.05),p,Nt*(x+Kt/2+.01),.16,-.02);_t(E,new si(x*2+Kt*2+.3,.42,.74,5,.09),m,0,Zt+.22,-.02),_t(E,new an(x*2+.2,.035,.03),A,0,Zt+.06,.36),y.forEach((Nt,Gt)=>{Nt.position.set((Gt-1)*.5,Zt+.25,.36),E.add(Nt),_t(E,new cn(.14,.026,14,40),S,(Gt-1)*.5,Zt+.25,.358),_t(E,new Sn(.185,.195,.03,36),_,(Gt-1)*.5,Zt+.25,.345).rotation.x=Math.PI/2}),L=new Re,L.position.set(0,Zt*.53,.36),E.add(L);for(let Nt=0;Nt<3;Nt++)_t(L,new cn(.79*Ct,.028*Ct,12,40,1.55),A).rotation.z=Nt*2.0944;R.length=0,[[2.25,0,.85],[1.62,.55,.6],[2.75,-.12,.3]].forEach(([Nt,Gt,ne])=>{let b=_t(E,new Fe(Nt*Ct,Nt*Ct),new He({map:B,color:Gt>.3?"#ff6f9c":"#6ffcee",transparent:!0,opacity:ne,depthWrite:!1,blending:Qe,fog:!1,toneMapped:!1}),0,Zt*.53,.5+Gt);b.castShadow=!1,b.userData={z:.5+Gt,a:ne},R.push(b)}),ox(E,[...y,...R]),ot.scale.set(x*2,Zt,1),qt.scale.set(x*2,Zt,1),qt.material.uniforms.uR.value=Z,zt.scale.set(x*2+2.4,2.2,1),yt.forEach(Nt=>{Nt.userData.sx=x+1.5}),J.scale.set(x*2+12,Zt+12,1),J.material.uniforms.uS.value.set(x*2+12,Zt+12),J.material.uniforms.uH.value.set(x+.3,Zt/2+.35),ut.scale.set(x*2*2.6,9,1),ut.position.set(0,.012,4.6)}let yt=[...Array(9)].map((Z,Ct)=>{let _t=new le(new cn(1,.016,4,6),new He({color:Ct%3===1?"#ff4f88":"#6ffcee",transparent:!0,opacity:0,depthWrite:!1,blending:Qe,fog:!1,toneMapped:!1}));return _t.position.set(0,Zt/2,1.6+Ct*1.75),r.add(_t),_t}),zt=new le(new Fe(1,1),new we({transparent:!0,depthWrite:!1,blending:Qe,side:Ne,uniforms:{uA:{value:0}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;uniform float uA;void main(){float d=v.y-.5;float g=exp(-abs(d)*90.)+.30*exp(-max(d,0.)*9.)*step(0.,d);gl_FragColor=vec4(mix(vec3(.3,1.,.92),vec3(1.),exp(-abs(d)*140.)),g*uA*smoothstep(0.,.06,v.x)*smoothstep(1.,.94,v.x));}"}));r.add(zt);let qt=new le(new Fe(1,1),new we({transparent:!0,depthWrite:!1,blending:Qe,uniforms:{uT:a,uA:{value:0},uR:{value:1}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;uniform float uT,uA,uR;void main(){vec2 g=abs(fract(v*vec2(14.*uR,14.))-.5);float ln=step(.47,max(g.x,g.y));float s=.5+.5*sin(v.y*330.);float b=exp(-abs(fract(uT*.8)-v.y)*16.);gl_FragColor=vec4(.35,1.,.93,uA*(ln*.55+s*.16+b*.7));}"}));qt.position.set(0,Zt/2,-.18),r.add(qt);let $t=_c(19),Qt=new Float32Array(510);for(let Z=0;Z<170;Z++)Qt[Z*3]=($t()-.5)*17,Qt[Z*3+1]=$t()*7,Qt[Z*3+2]=$t()*16-2;let z=new rr(new Me().setAttribute("position",new he(Qt,3)),new we({transparent:!0,depthWrite:!1,blending:Qe,uniforms:{uT:a,uS:{value:1}},vertexShader:"uniform float uT,uS;varying float a;void main(){vec3 p=position;p.y=mod(p.y+uT*(.05+.10*fract(p.x*7.)),7.);p.x+=.35*sin(uT*.4+p.z*2.);a=(.35+.65*step(.4,fract(uT*.7+p.x*3.)))*smoothstep(7.,5.,p.y)*smoothstep(0.,.6,p.y);vec4 m=viewMatrix*modelMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;gl_PointSize=min(uS*(.018+.03*fract(p.z*5.))/-m.z,14.);}",fragmentShader:"varying float a;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(1.,.93,.72,a*.42*smoothstep(.5,.05,d));}"}));z.frustumCulled=!1,r.add(z);let K=90,tt=new xi(f,new He({color:"#fff0c8",transparent:!0,opacity:0,depthWrite:!1,blending:Qe,fog:!1}),K),xt=_c(9),pt=[...Array(K)].map(()=>[xt()*6.28,1.15+xt()*1.8,xt()*26]);tt.frustumCulled=!1;let Dt=new Re,Jt=new le(new xr(.13,2),new He({color:"#eafffc",toneMapped:!1})),I=new le(new Ln(.23,40,28),new we({transparent:!0,depthWrite:!1,vertexShader:"varying vec3 n,e;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalize((modelViewMatrix*vec4(position,0.)).xyz);e=normalize(-p.xyz);gl_Position=projectionMatrix*p;}",fragmentShader:"varying vec3 n,e;void main(){vec3 N=normalize(n);float f=pow(1.-max(dot(N,normalize(e)),0.),2.2),s=pow(max(dot(N,normalize(vec3(-.45,.62,.64))),0.),60.);gl_FragColor=vec4(mix(vec3(.45,1.,.93),vec3(1.),f*.6+s),.10+.62*f+s*.9);}"})),st=new Oi("#7ffcef",7,5,1.5),$=new le(new Fe(1.7,1.7),new He({map:Lr(128,128,Z=>{let Ct=Z.createRadialGradient(64,64,0,64,64,64);Ct.addColorStop(0,"rgba(150,255,245,.8)"),Ct.addColorStop(.3,"rgba(80,240,225,.28)"),Ct.addColorStop(1,"rgba(80,240,225,0)"),Z.fillStyle=Ct,Z.fillRect(0,0,128,128)}),transparent:!0,depthWrite:!1,blending:Qe,fog:!1}));Dt.add(Jt,I,$,st),r.add(Dt),Dt.position.set(0,.5,5);let j=()=>new Promise(Z=>setTimeout(Z));await j();let Q=new Va("cat",-1.3,5);await j();let ht=new Va("dog",1.3,5),at=[Q,ht];at.forEach(Z=>r.add(Z.m.top));let gt=new le(new cn(.3,.022,8,48),new He({color:"#7ffcef",transparent:!0,opacity:0,depthWrite:!1}));gt.rotation.x=-Math.PI/2,gt.position.y=.02,r.add(gt);let Wt=at.map(()=>new le(new Fe(1,1),new He({map:Lr(128,128,Z=>{let Ct=Z.createRadialGradient(64,64,6,64,64,62);Ct.addColorStop(0,"rgba(8,18,8,.72)"),Ct.addColorStop(.5,"rgba(8,18,8,.3)"),Ct.addColorStop(1,"rgba(8,18,8,0)"),Z.fillStyle=Ct,Z.fillRect(0,0,128,128)}),transparent:!0,depthWrite:!1})));Wt.forEach(Z=>{Z.rotation.x=-Math.PI/2,Z.position.y=.008,r.add(Z)});let kt=new Oi("#fff2dc",3,7,1.4);r.add(kt);let w=0,v=0,D=Math.min(devicePixelRatio||1,l?2.5:2),F=0,G=18,H=18,wt=0,rt=0,Et=0,Bt=0,lt=0,It=0,Ht=null,Ft=0,vt=0,Vt=6,U=1,ft=0,et={x:0,y:0,on:0,at:-99},At=new br,dt=new vn(new P(0,1,0),0),nt=new P,Ot=new P,te=new P,re=new P(0,0,5),ee=new P,mn=new St;function gn(Z,Ct,_t){if(Z!==w||Ct!==v){w=Z,v=Ct,e.setPixelRatio(D),e.setSize(Z,Ct,!1),o.aspect=Z/Ct,z.material.uniforms.uS.value=Ct*D*tn/2;let V=Te(Z/Ct,.42,2.1);Math.abs(V-k)>.001&&(k=V,mt(V),at.forEach(N=>{N.size=V<1?1.42:1.7}))}if(lt)return;let Kt=_t.height/Ct,Nt=Z/Ct>1.1,Gt=Nt?.7:.62,ne=Te(Kt*Gt,.1,.5);G=tn*Zt/2/ne,rt=1-_t.top/Ct*2-Kt*(Nt?.19:.2)-ne,wt=0,Bt=rt-(Zt/2-ka)*tn/G;let O=1-(_t.bottom-Math.min(6,_t.height*.02))/Ct*2,W=Bt;h.view(G,Z/Ct,tn,x),Vt=G-ka*tn/Math.max(.12,W-O),U=Math.min(1,235/Z*2)}function Fr(Z,Ct,_t,Kt,Nt){o.position.set(Z,Ct,_t),o.updateMatrixWorld(),o.updateProjectionMatrix();let Gt=o.projectionMatrix.elements;Gt[8]=-Kt,Gt[9]=-Nt,o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),Et=Kt}let wn=Z=>pn(Vt,Math.max(Vt,G-6.2),Pe(Math.abs(Z),U+.05,U+.3)),ri=0,En=new P(0,.5,5);function Nr(Z,Ct){let _t=Z-et.at<7||et.on&&matchMedia("(hover:hover)").matches,Kt=0;if(_t){mn.set(et.x,et.y),At.setFromCamera(mn,o);let Gt=At.ray.origin,ne=At.ray.direction,b=1.5;(!At.ray.intersectPlane(dt,nt)||nt.z<b)&&(nt.copy(Gt).addScaledVector(ne,(Gt.z-2.4)/-ne.z),Kt=Te(nt.y,0,3.6)),re.set(nt.x,0,Te(nt.z,b,wn(et.x)))}else{let Gt=Z*.5,ne=Math.min(x*.8,2.4);re.set(Math.sin(Gt)*ne,0,Te(pn(1.9,Vt,.5+.5*Math.cos(Gt*1.7)),1.5,Vt)),Kt=.25+.25*Math.sin(Z*1.9)}let Nt=(o.position.z-re.z)/tn*o.aspect*.8;re.x=Te(re.x,-Nt+o.position.x,Nt+o.position.x),En.set(re.x,.42+Kt+.07*Math.sin(Z*3),re.z),ri=Dt.position.distanceTo(En)<.5?ri+Ct:0}function qi(Z,Ct,_t){if(lt){let Kt=Math.min(.8,x*.62),Nt=_t>me.open+.4;En.set(0,Nt?1.1:1.9,Nt?2.6-(_t-me.open-.4)*5.2:2.7),at.forEach((Gt,ne)=>{ee.set((ne?1:-1)*Kt,0,Nt?-7:3+(ne&&x<1.3?.9:0)),!Nt&&_t>.45&&_t<.9&&Gt.jump(3.7+ne*.5),Gt.step(Z,Ct,ee,Nt?Ot.set(0,1.4,-8):En,Nt?ne?5.6:6.4:9,"",o.position.x)})}else{Nr(Z,Ct);let Kt=ri%9,Nt=ri>1.1&&Kt>2.6&&Kt<5.6,Gt=Math.min(1,(o.position.z-re.z)/tn*o.aspect/2.6),ne=1.14*pn(.86,1,Gt);at.forEach((N,it)=>{let Mt=it?1:-1,Lt="";if(Nt){let Rt=Z*3.1*1+it*2.4;ee.set(re.x+Math.cos(Rt)*1.25*Gt,0,re.z+Math.sin(Rt)*.75)}else ee.set(re.x+Mt*ne,0,re.z+(it?.12:-.05)),Lt=Kt<2.6?it?"bow":"paw":it?Kt>7.4?"bow":"sit":Kt>7?"paw":"sit";let ct=(o.position.z-ee.z)/tn*o.aspect-.55;ee.x=Te(ee.x,o.position.x-ct,o.position.x+ct),ee.z=Te(ee.z,1.3,wn((ee.x-o.position.x)*tn/o.aspect/(o.position.z-ee.z))),N.step(Z,Ct,ee,En,it?6.4:7.2,Lt,o.position.x);let Tt=wn((N.pos.x-o.position.x)*tn/o.aspect/(o.position.z-N.pos.z));N.pos.z>Tt&&(N.pos.z=Xe(N.pos.z,Tt,10,Ct));let bt=Math.hypot(Dt.position.x-N.pos.x,Dt.position.z-N.pos.z);N.hop-=Ct,N.hop<0&&N.sad<=0&&bt<1.5&&(Dt.position.y>1.25||N.run>.5&&bt<1.2&&!Nt)&&(N.jump(it?3.6:4.4),N.hop=1.1+it*.45+Math.abs(Math.sin(Z*7))*.8)});let b=ht.pos.x-Q.pos.x,O=ht.pos.z-Q.pos.z,W=Math.hypot(b,O)||.01,V=Math.max(0,1.32-W)*Math.min(1,Ct*9)*.5;Q.pos.x-=b/W*V,ht.pos.x+=b/W*V,Q.pos.z-=O/W*V,ht.pos.z+=O/W*V}Dt.position.x=Xe(Dt.position.x,En.x,9,Ct),Dt.position.y=Xe(Dt.position.y,En.y,9,Ct),Dt.position.z=Xe(Dt.position.z,En.z,9,Ct),I.rotation.set(Z*1.3,Z*1.7,0),I.scale.setScalar(1+.08*Math.sin(Z*6)),$.position.z=-.05,at.forEach((Kt,Nt)=>{Wt[Nt].position.x=Kt.pos.x,Wt[Nt].position.z=Kt.pos.z,Wt[Nt].scale.setScalar(1.75-Math.min(.9,Kt.y*.6))}),kt.position.set((Q.pos.x+ht.pos.x)/2+.6,2.4,Math.max(Q.pos.z,ht.pos.z)+2.8)}function Fs(Z,Ct){a.value=Z;let _t=lt?Z-It:0,Kt=1-Pe(_t,0,.8);ft=Xe(ft,Te(et.x,-1,1)*(o.aspect>1?1.7:.9)+Math.sin(Z*.35)*.3,2.6,Ct);let Nt=ft*Kt,Gt=Pe(_t,me.fly,me.hit),ne=Te((_t-me.fly)/(me.hit-me.fly),0,1),b=.3*ne+.7*ne*ne*ne,O=tn*Zt/2;H=lt?Math.exp(pn(Math.log(G+.2),Math.log(O),b)):G+.2,_t>me.hit&&(H=O/(1+(_t-me.hit)*2.6));let W=pn(ka,Zt/2,Gt),V=(rt-(Zt/2-ka)*tn/(G+.2))*(1-Gt);Fr(Nt,W,H-.2,Nt*tn/H,V),qi(Z,Ct,_t),h.move(Z,at,u);let N=Pe(_t,me.open,me.open+1.15);M.forEach(([ct,Tt])=>{ct.rotation.y=Tt*N*1.68+(ht.sad>0?Math.sin(Z*46)*.012*Pe(ht.sad,0,.5):0)}),y.forEach((ct,Tt)=>{let bt=lt?Pe(_t,.1+Tt*.2,.22+Tt*.2):Wn?.5+.5*Math.sin(Z*9-Tt*1.3):0;ct.material.emissive.copy(Nu).lerp(Fu,bt),ct.material.emissiveIntensity=.28+bt*.8+.08*Math.sin(Z*3+Tt)});let it=Pe(_t,.55,1);L.rotation.z=-Z*.5-it*2.5,L.scale.setScalar(1+it*1.4),L.position.z=.36+it*1.2,L.visible=it<.98,R.forEach((ct,Tt)=>{ct.rotation.z=Z*[.22,-.45,.12][Tt]*1+it*[3,-4,2][Tt],ct.scale.setScalar(1+it*[.9,2.2,1.5][Tt]),ct.position.z=ct.userData.z+it*[1.5,3.4,2.4][Tt],ct.material.opacity=ct.userData.a*.38*(.85+.15*Math.sin(Z*7+Tt*2))*(1-Pe(_t,.75,1.15))*(Wn?1.3:1)}),c.value=lt?_t<.5?-5:(_t-.5)*15:Z%5.5*6-3,C.uniforms.uE.value=Pe(_t,.1,.6)+(Wn?.5:0);let Mt=lt?Te(_t/.62,0,1):Z%5.5/1.6;zt.visible=Mt<1,zt.position.set(0,pn(Zt+.3,-.2,Mt),.62),zt.material.uniforms.uA.value=(lt?1.1:.22)*Math.sin(Math.min(1,Mt)*Math.PI),yt.forEach((ct,Tt)=>{let bt=Pe(_t,1.15+(8-Tt)*.07,1.5+(8-Tt)*.07);ct.visible=!1;let Rt=pn(1.9,1,bt);ct.scale.set(ct.userData.sx*Rt,(Zt/2+1.1)*Rt,1),ct.rotation.z=(1-bt)*1.6+(Tt%2?1:-1)*Math.max(0,_t-1.5)*.1,ct.material.opacity=bt*.9*(1-Pe(_t,me.hit-.5,me.hit-.1))}),qt.material.uniforms.uA.value=lt?.32*(1-Pe(_t,1.9,me.hit-.35)):0,qt.visible=!!lt,J.material.uniforms.uG.value=(.06+.5*N)*(1-Pe(_t,me.hit-.5,me.hit)),ut.material.uniforms.uG.value=N*(1-Pe(_t,me.hit-.4,me.hit)),d.intensity=3+40*N;let Lt=Pe(_t,me.fly+.5,me.hit-.2)*(1-Pe(_t,me.hit-.15,me.hit+.15));if(tt.visible=Lt>.01,tt.material.opacity=Lt*.55,tt.visible&&(pt.forEach(([ct,Tt,bt],Rt)=>{g.position.set(Math.cos(ct)*Tt*(x*.75+.7),Zt/2+Math.sin(ct)*Tt*1.9,14-((bt+26-_t*24)%26+26)%26),g.scale.set(.014,.014,.6+2.4*Lt),g.updateMatrix(),tt.setMatrixAt(Rt,g.matrix)}),tt.instanceMatrix.needsUpdate=!0),gt.position.x=Dt.position.x,gt.position.z=Dt.position.z,gt.material.opacity=Xe(gt.material.opacity,lt?0:.22,10,Ct),gt.scale.setScalar(1+.15*Math.sin(Z*8)),ot.material.uniforms.uC.value=lt&&Ht?0:1,e.clear(),e.shadowMap.needsUpdate=!0,s.add(tt),e.render(s,o),s.remove(tt),lt&&Ht){let ct=O/H,Tt=Te((_t-me.hit)/(me.end-me.hit),0,1);if(Ht.place(_t<me.hit?ct:1+.06*Math.sin(Math.min(1,Tt*1.15)*Math.PI)*(1-Tt),0,-((Zt/2-W)*tn/H+V)*v/2),i.style.opacity=1-Pe(_t,me.hit+.15,me.end-.1),_t>me.end){let bt=Ht.done;Ht=null,bt();return}}!lt&&Ct>0&&(vt++,vt>20&&(Ft=Ft*.93+Ct*.07),vt>60&&Ft>1/38&&(D>1.4?(D*=.84,w=0):F?D>.85?(D*=.85,w=0):F<2&&(F=2,at.forEach(ct=>ct.m.trim(10))):(F=1,at.forEach(ct=>ct.m.trim(14)),h.trim()),vt=20,Ft=0))}let Wn=0,Ur=0;return{layout:gn,frame:Fs,look(Z,Ct,_t){et.x=Z,et.y=-Ct,et.on=1,et.at=_t},away(){et.on=0,et.at=-99},tap(){let Z=at[Ur++%2];Z.sad<=0&&Z.jump(2.4)},wrong(){at.forEach(Z=>{Z.sad=1.5})},busy(Z){Wn=Z},warm(){lt=1,It=0,Ht={place(){},done(){}},tt.visible=!0,Fs(1.8,0),lt=0,Ht=null,i.style.opacity="",at.forEach((Z,Ct)=>{Z.pos.set(Ct?1.2:-1.2,0,Math.min(5,Vt)),Z.vx=Z.vz=Z.y=Z.vy=Z.sq=0}),Dt.position.set(0,.5,Math.min(5,Vt))},enter(Z,Ct){lt=1,It=Z,Ht=Ct,at.forEach(_t=>{_t.sad=0})},lose(){e.dispose(),e.forceContextLoss()},T:me,_k:{cat:Q,dog:ht,cam:o,info:e.info}}}return Vu(lx);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

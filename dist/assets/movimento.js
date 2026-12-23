(()=>{var fc=(()=>{for(var i=new Uint8Array(128),e=0;e<64;e++)i[e<26?e+65:e<52?e+71:e<62?e-4:e*4-205]=e;return t=>{for(var n=t.length,s=new Uint8Array((n-(t[n-1]=="=")-(t[n-2]=="="))*3/4|0),r=0,a=0;r<n;){var o=i[t.charCodeAt(r++)],l=i[t.charCodeAt(r++)],c=i[t.charCodeAt(r++)],h=i[t.charCodeAt(r++)];s[a++]=o<<2|l>>4,s[a++]=l<<4|c>>2,s[a++]=c<<6|h}return s}})();var Fc=0,vo=1,Bc=2;var yo=1,Oc=2,sn=3,_n=0,wt=1,rn=2,Mn=0,qn=1,Mo=2,So=3,bo=4,Vc=5,Dn=100,zc=101,kc=102,Wc=103,Hc=104,Gc=200,Xc=201,Yc=202,qc=203,or=204,cr=205,Zc=206,Kc=207,Jc=208,jc=209,$c=210,Qc=211,el=212,tl=213,nl=214,Fr=0,Br=1,Or=2,Zn=3,Vr=4,zr=5,kr=6,Wr=7,To=0,il=1,sl=2,Sn=0,rl=1,al=2,ol=3,cl=4,ll=5,hl=6,ul=7;var Eo=300,ti=301,ni=302,Hr=303,Gr=304,Es=306,lr=1e3,Un=1001,hr=1002,Ct=1003,dl=1004;var ws=1005;var Nt=1006,Xr=1007;var $t=1008;var an=1009,wo=1010,Ao=1011,Ni=1012,Yr=1013,Bn=1014,on=1015,Fi=1016,qr=1017,Zr=1018,Bi=1020,Co=35902,Ro=35899,Io=1021,Po=1022,Gt=1023,Ti=1026,Oi=1027,As=1028,Kr=1029,Uo=1030,Jr=1031;var jr=1033,Cs=33776,Rs=33777,Is=33778,Ps=33779,$r=35840,Qr=35841,ea=35842,ta=35843,na=36196,ia=37492,sa=37496,ra=37808,aa=37809,oa=37810,ca=37811,la=37812,ha=37813,ua=37814,da=37815,fa=37816,pa=37817,ma=37818,ga=37819,_a=37820,xa=37821,va=36492,ya=36494,Ma=36495,Sa=36283,ba=36284,Ta=36285,Ea=36286;var Qi=2300,ur=2301,ar=2302,lo=2400,ho=2401,uo=2402;var fl=3200,pl=3201;var ml=0,gl=1,bn="",Dt="srgb",Kn="srgb-linear",es="linear",$e="srgb";var Xn=7680;var fo=519,_l=512,xl=513,vl=514,Do=515,yl=516,Ml=517,Sl=518,bl=519,po=35044;var Lo="300 es",Kt=2e3,ts=2001;var xn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},vt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],pc=1234567,Ki=Math.PI/180,Ei=180/Math.PI;function ii(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(vt[i&255]+vt[i>>8&255]+vt[i>>16&255]+vt[i>>24&255]+"-"+vt[e&255]+vt[e>>8&255]+"-"+vt[e>>16&15|64]+vt[e>>24&255]+"-"+vt[t&63|128]+vt[t>>8&255]+"-"+vt[t>>16&255]+vt[t>>24&255]+vt[n&255]+vt[n>>8&255]+vt[n>>16&255]+vt[n>>24&255]).toLowerCase()}function We(i,e,t){return Math.max(e,Math.min(t,i))}function No(i,e){return(i%e+e)%e}function Rh(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Ih(i,e,t){return i!==e?(t-i)/(e-i):0}function Ji(i,e,t){return(1-t)*i+t*e}function Ph(i,e,t,n){return Ji(i,e,1-Math.exp(-t*n))}function Uh(i,e=1){return e-Math.abs(No(i,e*2)-e)}function Dh(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Lh(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Nh(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Fh(i,e){return i+Math.random()*(e-i)}function Bh(i){return i*(.5-Math.random())}function Oh(i){i!==void 0&&(pc=i);let e=pc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Vh(i){return i*Ki}function zh(i){return i*Ei}function kh(i){return(i&i-1)===0&&i!==0}function Wh(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Hh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Gh(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),p=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*p,o*c);break;case"YXY":i.set(l*p,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Si(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Tt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Tn={DEG2RAD:Ki,RAD2DEG:Ei,generateUUID:ii,clamp:We,euclideanModulo:No,mapLinear:Rh,inverseLerp:Ih,lerp:Ji,damp:Ph,pingpong:Uh,smoothstep:Dh,smootherstep:Lh,randInt:Nh,randFloat:Fh,randFloatSpread:Bh,seededRandom:Oh,degToRad:Vh,radToDeg:zh,isPowerOfTwo:kh,ceilPowerOfTwo:Wh,floorPowerOfTwo:Hh,setQuaternionFromProperEuler:Gh,normalize:Tt,denormalize:Si},de=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(We(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},jt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],p=r[a+1],g=r[a+2],_=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=_;return}if(u!==_||l!==d||c!==p||h!==g){let m=1-o,f=l*d+c*p+h*g+u*_,T=f>=0?1:-1,S=1-f*f;if(S>Number.EPSILON){let A=Math.sqrt(S),w=Math.atan2(A,f*T);m=Math.sin(m*w)/A,o=Math.sin(o*w)/A}let v=o*T;if(l=l*m+d*v,c=c*m+p*v,h=h*m+g*v,u=u*m+_*v,m===1-o){let A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*p-c*d,e[t+1]=l*g+h*d+c*u-o*p,e[t+2]=c*g+h*p+o*d-l*u,e[t+3]=h*g-o*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"YZX":this._x=d*h*u+c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u-d*p*g;break;case"XZY":this._x=d*h*u-c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(We(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(mc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(mc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Va.copy(this).projectOnVector(e),this.sub(Va)}reflect(e){return this.sub(Va.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(We(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Va=new U,mc=new jt,Ne=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],_=s[0],m=s[3],f=s[6],T=s[1],S=s[4],v=s[7],A=s[2],w=s[5],R=s[8];return r[0]=a*_+o*T+l*A,r[3]=a*m+o*S+l*w,r[6]=a*f+o*v+l*R,r[1]=c*_+h*T+u*A,r[4]=c*m+h*S+u*w,r[7]=c*f+h*v+u*R,r[2]=d*_+p*T+g*A,r[5]=d*m+p*S+g*w,r[8]=d*f+p*v+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,p=c*r-a*l,g=t*u+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=u*_,e[1]=(s*c-h*n)*_,e[2]=(o*n-s*a)*_,e[3]=d*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=p*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(za.makeScale(e,t)),this}rotate(e){return this.premultiply(za.makeRotation(-e)),this}translate(e,t){return this.premultiply(za.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},za=new Ne;function Fo(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ns(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Tl(){let i=ns("canvas");return i.style.display="block",i}var gc={};function wi(i){i in gc||(gc[i]=!0,console.warn(i))}function El(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var _c=new Ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xc=new Ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xh(){let i={enabled:!0,workingColorSpace:Kn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===$e&&(s.r=gn(s.r),s.g=gn(s.g),s.b=gn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===$e&&(s.r=bi(s.r),s.g=bi(s.g),s.b=bi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===bn?es:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return wi("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return wi("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Kn]:{primaries:e,whitePoint:n,transfer:es,toXYZ:_c,fromXYZ:xc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Dt},outputColorSpaceConfig:{drawingBufferColorSpace:Dt}},[Dt]:{primaries:e,whitePoint:n,transfer:$e,toXYZ:_c,fromXYZ:xc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Dt}}}),i}var qe=Xh();function gn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function bi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var hi,dr=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{hi===void 0&&(hi=ns("canvas")),hi.width=e.width,hi.height=e.height;let s=hi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=hi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ns("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=gn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(gn(t[n]/255)*255):t[n]=gn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Yh=0,Ai=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Yh++}),this.uuid=ii(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ka(s[a].image)):r.push(ka(s[a]))}else r=ka(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function ka(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?dr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var qh=0,Wa=new U,xt=class i extends xn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Un,s=Un,r=Nt,a=$t,o=Gt,l=an,c=i.DEFAULT_ANISOTROPY,h=bn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qh++}),this.uuid=ii(),this.name="",this.source=new Ai(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Wa).x}get height(){return this.source.getSize(Wa).y}get depth(){return this.source.getSize(Wa).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Eo)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case lr:e.x=e.x-Math.floor(e.x);break;case Un:e.x=e.x<0?0:1;break;case hr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case lr:e.y=e.y-Math.floor(e.y);break;case Un:e.y=e.y<0?0:1;break;case hr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};xt.DEFAULT_IMAGE=null;xt.DEFAULT_MAPPING=Eo;xt.DEFAULT_ANISOTROPY=1;var ut=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],g=l[9],_=l[2],m=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,v=(p+1)/2,A=(f+1)/2,w=(h+d)/4,R=(u+_)/4,D=(g+m)/4;return S>v&&S>A?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=w/n,r=R/n):v>A?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=w/s,r=D/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=R/r,s=D/r),this.set(n,s,r,t),this}let T=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(T)<.001&&(T=1),this.x=(m-g)/T,this.y=(u-_)/T,this.z=(d-h)/T,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this.w=We(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this.w=We(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fr=class extends xn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ut(0,0,e,t),this.scissorTest=!1,this.viewport=new ut(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new xt(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Nt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ai(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ft=class extends fr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},is=class extends xt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ct,this.minFilter=Ct,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var pr=class extends xt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ct,this.minFilter=Ct,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ln=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Yt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Yt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Yt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Yt):Yt.fromBufferAttribute(r,a),Yt.applyMatrix4(e.matrixWorld),this.expandByPoint(Yt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Vs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Vs.copy(n.boundingBox)),Vs.applyMatrix4(e.matrixWorld),this.union(Vs)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Yt),Yt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Gi),zs.subVectors(this.max,Gi),ui.subVectors(e.a,Gi),di.subVectors(e.b,Gi),fi.subVectors(e.c,Gi),En.subVectors(di,ui),wn.subVectors(fi,di),kn.subVectors(ui,fi);let t=[0,-En.z,En.y,0,-wn.z,wn.y,0,-kn.z,kn.y,En.z,0,-En.x,wn.z,0,-wn.x,kn.z,0,-kn.x,-En.y,En.x,0,-wn.y,wn.x,0,-kn.y,kn.x,0];return!Ha(t,ui,di,fi,zs)||(t=[1,0,0,0,1,0,0,0,1],!Ha(t,ui,di,fi,zs))?!1:(ks.crossVectors(En,wn),t=[ks.x,ks.y,ks.z],Ha(t,ui,di,fi,zs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Yt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(un),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},un=[new U,new U,new U,new U,new U,new U,new U,new U],Yt=new U,Vs=new Ln,ui=new U,di=new U,fi=new U,En=new U,wn=new U,kn=new U,Gi=new U,zs=new U,ks=new U,Wn=new U;function Ha(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Wn.fromArray(i,r);let o=s.x*Math.abs(Wn.x)+s.y*Math.abs(Wn.y)+s.z*Math.abs(Wn.z),l=e.dot(Wn),c=t.dot(Wn),h=n.dot(Wn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Zh=new Ln,Xi=new U,Ga=new U,Ci=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Zh.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Xi.subVectors(e,this.center);let t=Xi.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Xi,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ga.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Xi.copy(e.center).add(Ga)),this.expandByPoint(Xi.copy(e.center).sub(Ga))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},dn=new U,Xa=new U,Ws=new U,An=new U,Ya=new U,Hs=new U,qa=new U,mr=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,dn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=dn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(dn.copy(this.origin).addScaledVector(this.direction,t),dn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Xa.copy(e).add(t).multiplyScalar(.5),Ws.copy(t).sub(e).normalize(),An.copy(this.origin).sub(Xa);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ws),o=An.dot(this.direction),l=-An.dot(Ws),c=An.lengthSq(),h=Math.abs(1-a*a),u,d,p,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let _=1/h;u*=_,d*=_,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Xa).addScaledVector(Ws,d),p}intersectSphere(e,t){dn.subVectors(e.center,this.origin);let n=dn.dot(this.direction),s=dn.dot(dn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,dn)!==null}intersectTriangle(e,t,n,s,r){Ya.subVectors(t,e),Hs.subVectors(n,e),qa.crossVectors(Ya,Hs);let a=this.direction.dot(qa),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;An.subVectors(this.origin,e);let l=o*this.direction.dot(Hs.crossVectors(An,Hs));if(l<0)return null;let c=o*this.direction.dot(Ya.cross(An));if(c<0||l+c>a)return null;let h=-o*An.dot(qa);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ht=class i{constructor(e,t,n,s,r,a,o,l,c,h,u,d,p,g,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,d,p,g,_,m)}set(e,t,n,s,r,a,o,l,c,h,u,d,p,g,_,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/pi.setFromMatrixColumn(e,0).length(),r=1/pi.setFromMatrixColumn(e,1).length(),a=1/pi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,p=a*u,g=o*h,_=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+g*c,t[5]=d-_*c,t[9]=-o*l,t[2]=_-d*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,g=c*h,_=c*u;t[0]=d+_*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-g,t[6]=_+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,g=c*h,_=c*u;t[0]=d-_*o,t[4]=-a*u,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*h,t[9]=_-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,p=a*u,g=o*h,_=o*u;t[0]=l*h,t[4]=g*c-p,t[8]=d*c+_,t[1]=l*u,t[5]=_*c+d,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,p=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=_-d*u,t[8]=g*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+g,t[10]=d-_*u}else if(e.order==="XZY"){let d=a*l,p=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=a*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=o*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Kh,e,Jh)}lookAt(e,t,n){let s=this.elements;return Pt.subVectors(e,t),Pt.lengthSq()===0&&(Pt.z=1),Pt.normalize(),Cn.crossVectors(n,Pt),Cn.lengthSq()===0&&(Math.abs(n.z)===1?Pt.x+=1e-4:Pt.z+=1e-4,Pt.normalize(),Cn.crossVectors(n,Pt)),Cn.normalize(),Gs.crossVectors(Pt,Cn),s[0]=Cn.x,s[4]=Gs.x,s[8]=Pt.x,s[1]=Cn.y,s[5]=Gs.y,s[9]=Pt.y,s[2]=Cn.z,s[6]=Gs.z,s[10]=Pt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],_=n[6],m=n[10],f=n[14],T=n[3],S=n[7],v=n[11],A=n[15],w=s[0],R=s[4],D=s[8],b=s[12],M=s[1],I=s[5],B=s[9],O=s[13],z=s[2],H=s[6],W=s[10],te=s[14],X=s[3],he=s[7],_e=s[11],ye=s[15];return r[0]=a*w+o*M+l*z+c*X,r[4]=a*R+o*I+l*H+c*he,r[8]=a*D+o*B+l*W+c*_e,r[12]=a*b+o*O+l*te+c*ye,r[1]=h*w+u*M+d*z+p*X,r[5]=h*R+u*I+d*H+p*he,r[9]=h*D+u*B+d*W+p*_e,r[13]=h*b+u*O+d*te+p*ye,r[2]=g*w+_*M+m*z+f*X,r[6]=g*R+_*I+m*H+f*he,r[10]=g*D+_*B+m*W+f*_e,r[14]=g*b+_*O+m*te+f*ye,r[3]=T*w+S*M+v*z+A*X,r[7]=T*R+S*I+v*H+A*he,r[11]=T*D+S*B+v*W+A*_e,r[15]=T*b+S*O+v*te+A*ye,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14],g=e[3],_=e[7],m=e[11],f=e[15];return g*(+r*l*u-s*c*u-r*o*d+n*c*d+s*o*p-n*l*p)+_*(+t*l*p-t*c*d+r*a*d-s*a*p+s*c*h-r*l*h)+m*(+t*c*u-t*o*p-r*a*u+n*a*p+r*o*h-n*c*h)+f*(-s*o*h-t*l*u+t*o*d+s*a*u-n*a*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],g=e[12],_=e[13],m=e[14],f=e[15],T=u*m*c-_*d*c+_*l*p-o*m*p-u*l*f+o*d*f,S=g*d*c-h*m*c-g*l*p+a*m*p+h*l*f-a*d*f,v=h*_*c-g*u*c+g*o*p-a*_*p-h*o*f+a*u*f,A=g*u*l-h*_*l-g*o*d+a*_*d+h*o*m-a*u*m,w=t*T+n*S+s*v+r*A;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/w;return e[0]=T*R,e[1]=(_*d*r-u*m*r-_*s*p+n*m*p+u*s*f-n*d*f)*R,e[2]=(o*m*r-_*l*r+_*s*c-n*m*c-o*s*f+n*l*f)*R,e[3]=(u*l*r-o*d*r-u*s*c+n*d*c+o*s*p-n*l*p)*R,e[4]=S*R,e[5]=(h*m*r-g*d*r+g*s*p-t*m*p-h*s*f+t*d*f)*R,e[6]=(g*l*r-a*m*r-g*s*c+t*m*c+a*s*f-t*l*f)*R,e[7]=(a*d*r-h*l*r+h*s*c-t*d*c-a*s*p+t*l*p)*R,e[8]=v*R,e[9]=(g*u*r-h*_*r-g*n*p+t*_*p+h*n*f-t*u*f)*R,e[10]=(a*_*r-g*o*r+g*n*c-t*_*c-a*n*f+t*o*f)*R,e[11]=(h*o*r-a*u*r-h*n*c+t*u*c+a*n*p-t*o*p)*R,e[12]=A*R,e[13]=(h*_*s-g*u*s+g*n*d-t*_*d-h*n*m+t*u*m)*R,e[14]=(g*o*s-a*_*s-g*n*l+t*_*l+a*n*m-t*o*m)*R,e[15]=(a*u*s-h*o*s+h*n*l-t*u*l-a*n*d+t*o*d)*R,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,p=r*h,g=r*u,_=a*h,m=a*u,f=o*u,T=l*c,S=l*h,v=l*u,A=n.x,w=n.y,R=n.z;return s[0]=(1-(_+f))*A,s[1]=(p+v)*A,s[2]=(g-S)*A,s[3]=0,s[4]=(p-v)*w,s[5]=(1-(d+f))*w,s[6]=(m+T)*w,s[7]=0,s[8]=(g+S)*R,s[9]=(m-T)*R,s[10]=(1-(d+_))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=pi.set(s[0],s[1],s[2]).length(),a=pi.set(s[4],s[5],s[6]).length(),o=pi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],qt.copy(this);let c=1/r,h=1/a,u=1/o;return qt.elements[0]*=c,qt.elements[1]*=c,qt.elements[2]*=c,qt.elements[4]*=h,qt.elements[5]*=h,qt.elements[6]*=h,qt.elements[8]*=u,qt.elements[9]*=u,qt.elements[10]*=u,t.setFromRotationMatrix(qt),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Kt,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),p=(n+s)/(n-s),g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===Kt)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===ts)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Kt,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),p=-(n+s)/(n-s),g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===Kt)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===ts)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},pi=new U,qt=new ht,Kh=new U(0,0,0),Jh=new U(1,1,1),Cn=new U,Gs=new U,Pt=new U,vc=new ht,yc=new jt,Wt=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(We(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-We(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(We(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-We(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(We(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-We(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return vc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(vc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return yc.setFromEuler(this),this.setFromQuaternion(yc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wt.DEFAULT_ORDER="XYZ";var ss=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},jh=0,Mc=new U,mi=new jt,fn=new ht,Xs=new U,Yi=new U,$h=new U,Qh=new jt,Sc=new U(1,0,0),bc=new U(0,1,0),Tc=new U(0,0,1),Ec={type:"added"},eu={type:"removed"},gi={type:"childadded",child:null},Za={type:"childremoved",child:null},Ht=class i extends xn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jh++}),this.uuid=ii(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new Wt,n=new jt,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ht},normalMatrix:{value:new Ne}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ss,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return mi.setFromAxisAngle(e,t),this.quaternion.multiply(mi),this}rotateOnWorldAxis(e,t){return mi.setFromAxisAngle(e,t),this.quaternion.premultiply(mi),this}rotateX(e){return this.rotateOnAxis(Sc,e)}rotateY(e){return this.rotateOnAxis(bc,e)}rotateZ(e){return this.rotateOnAxis(Tc,e)}translateOnAxis(e,t){return Mc.copy(e).applyQuaternion(this.quaternion),this.position.add(Mc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Sc,e)}translateY(e){return this.translateOnAxis(bc,e)}translateZ(e){return this.translateOnAxis(Tc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Xs.copy(e):Xs.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Yi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fn.lookAt(Yi,Xs,this.up):fn.lookAt(Xs,Yi,this.up),this.quaternion.setFromRotationMatrix(fn),s&&(fn.extractRotation(s.matrixWorld),mi.setFromRotationMatrix(fn),this.quaternion.premultiply(mi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ec),gi.child=e,this.dispatchEvent(gi),gi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(eu),Za.child=e,this.dispatchEvent(Za),Za.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fn.multiply(e.parent.matrixWorld)),e.applyMatrix4(fn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ec),gi.child=e,this.dispatchEvent(gi),gi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yi,e,$h),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yi,Qh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Ht.DEFAULT_UP=new U(0,1,0);Ht.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Zt=new U,pn=new U,Ka=new U,mn=new U,_i=new U,xi=new U,wc=new U,Ja=new U,ja=new U,$a=new U,Qa=new ut,eo=new ut,to=new ut,Pn=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Zt.subVectors(e,t),s.cross(Zt);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Zt.subVectors(s,t),pn.subVectors(n,t),Ka.subVectors(e,t);let a=Zt.dot(Zt),o=Zt.dot(pn),l=Zt.dot(Ka),c=pn.dot(pn),h=pn.dot(Ka),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,mn)===null?!1:mn.x>=0&&mn.y>=0&&mn.x+mn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,mn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,mn.x),l.addScaledVector(a,mn.y),l.addScaledVector(o,mn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Qa.setScalar(0),eo.setScalar(0),to.setScalar(0),Qa.fromBufferAttribute(e,t),eo.fromBufferAttribute(e,n),to.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Qa,r.x),a.addScaledVector(eo,r.y),a.addScaledVector(to,r.z),a}static isFrontFacing(e,t,n,s){return Zt.subVectors(n,t),pn.subVectors(e,t),Zt.cross(pn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zt.subVectors(this.c,this.b),pn.subVectors(this.a,this.b),Zt.cross(pn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;_i.subVectors(s,n),xi.subVectors(r,n),Ja.subVectors(e,n);let l=_i.dot(Ja),c=xi.dot(Ja);if(l<=0&&c<=0)return t.copy(n);ja.subVectors(e,s);let h=_i.dot(ja),u=xi.dot(ja);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(_i,a);$a.subVectors(e,r);let p=_i.dot($a),g=xi.dot($a);if(g>=0&&p<=g)return t.copy(r);let _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(xi,o);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return wc.subVectors(r,s),o=(u-h)/(u-h+(p-g)),t.copy(s).addScaledVector(wc,o);let f=1/(m+_+d);return a=_*f,o=d*f,t.copy(n).addScaledVector(_i,a).addScaledVector(xi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},wl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Rn={h:0,s:0,l:0},Ys={h:0,s:0,l:0};function no(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ke=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Dt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,qe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,qe.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=qe.workingColorSpace){if(e=No(e,1),t=We(t,0,1),n=We(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=no(a,r,e+1/3),this.g=no(a,r,e),this.b=no(a,r,e-1/3)}return qe.colorSpaceToWorking(this,s),this}setStyle(e,t=Dt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Dt){let n=wl[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=gn(e.r),this.g=gn(e.g),this.b=gn(e.b),this}copyLinearToSRGB(e){return this.r=bi(e.r),this.g=bi(e.g),this.b=bi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Dt){return qe.workingToColorSpace(yt.copy(this),e),Math.round(We(yt.r*255,0,255))*65536+Math.round(We(yt.g*255,0,255))*256+Math.round(We(yt.b*255,0,255))}getHexString(e=Dt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=qe.workingColorSpace){qe.workingToColorSpace(yt.copy(this),t);let n=yt.r,s=yt.g,r=yt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=qe.workingColorSpace){return qe.workingToColorSpace(yt.copy(this),t),e.r=yt.r,e.g=yt.g,e.b=yt.b,e}getStyle(e=Dt){qe.workingToColorSpace(yt.copy(this),e);let t=yt.r,n=yt.g,s=yt.b;return e!==Dt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Rn),this.setHSL(Rn.h+e,Rn.s+t,Rn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Rn),e.getHSL(Ys);let n=Ji(Rn.h,Ys.h,t),s=Ji(Rn.s,Ys.s,t),r=Ji(Rn.l,Ys.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yt=new Ke;Ke.NAMES=wl;var tu=0,Jn=class extends xn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tu++}),this.uuid=ii(),this.name="",this.type="Material",this.blending=qn,this.side=_n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=or,this.blendDst=cr,this.blendEquation=Dn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ke(0,0,0),this.blendAlpha=0,this.depthFunc=Zn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xn,this.stencilZFail=Xn,this.stencilZPass=Xn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==qn&&(n.blending=this.blending),this.side!==_n&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==or&&(n.blendSrc=this.blendSrc),this.blendDst!==cr&&(n.blendDst=this.blendDst),this.blendEquation!==Dn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Zn&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==fo&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Xn&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Xn&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Xn&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},rs=class extends Jn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wt,this.combine=To,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var pt=new U,qs=new de,nu=0,Lt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nu++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=po,this.updateRanges=[],this.gpuType=on,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)qs.fromBufferAttribute(this,t),qs.applyMatrix3(e),this.setXY(t,qs.x,qs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.applyMatrix3(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.applyMatrix4(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.applyNormalMatrix(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.transformDirection(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Si(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Tt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Si(t,this.array)),t}setX(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Si(t,this.array)),t}setY(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Si(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Si(t,this.array)),t}setW(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array),s=Tt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array),s=Tt(s,this.array),r=Tt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==po&&(e.usage=this.usage),e}};var as=class extends Lt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var os=class extends Lt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var tt=class extends Lt{constructor(e,t,n){super(new Float32Array(e),t,n)}},iu=0,kt=new ht,io=new Ht,vi=new U,Ut=new Ln,qi=new Ln,_t=new U,Et=class i extends xn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:iu++}),this.uuid=ii(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Fo(e)?os:as)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ne().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return kt.makeRotationFromQuaternion(e),this.applyMatrix4(kt),this}rotateX(e){return kt.makeRotationX(e),this.applyMatrix4(kt),this}rotateY(e){return kt.makeRotationY(e),this.applyMatrix4(kt),this}rotateZ(e){return kt.makeRotationZ(e),this.applyMatrix4(kt),this}translate(e,t,n){return kt.makeTranslation(e,t,n),this.applyMatrix4(kt),this}scale(e,t,n){return kt.makeScale(e,t,n),this.applyMatrix4(kt),this}lookAt(e){return io.lookAt(e),io.updateMatrix(),this.applyMatrix4(io.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vi).negate(),this.translate(vi.x,vi.y,vi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new tt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ln);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Ut.setFromBufferAttribute(r),this.morphTargetsRelative?(_t.addVectors(this.boundingBox.min,Ut.min),this.boundingBox.expandByPoint(_t),_t.addVectors(this.boundingBox.max,Ut.max),this.boundingBox.expandByPoint(_t)):(this.boundingBox.expandByPoint(Ut.min),this.boundingBox.expandByPoint(Ut.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ci);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(Ut.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];qi.setFromBufferAttribute(o),this.morphTargetsRelative?(_t.addVectors(Ut.min,qi.min),Ut.expandByPoint(_t),_t.addVectors(Ut.max,qi.max),Ut.expandByPoint(_t)):(Ut.expandByPoint(qi.min),Ut.expandByPoint(qi.max))}Ut.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)_t.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(_t));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)_t.fromBufferAttribute(o,c),l&&(vi.fromBufferAttribute(e,c),_t.add(vi)),s=Math.max(s,n.distanceToSquared(_t))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Lt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let D=0;D<n.count;D++)o[D]=new U,l[D]=new U;let c=new U,h=new U,u=new U,d=new de,p=new de,g=new de,_=new U,m=new U;function f(D,b,M){c.fromBufferAttribute(n,D),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,M),d.fromBufferAttribute(r,D),p.fromBufferAttribute(r,b),g.fromBufferAttribute(r,M),h.sub(c),u.sub(c),p.sub(d),g.sub(d);let I=1/(p.x*g.y-g.x*p.y);isFinite(I)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(I),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(I),o[D].add(_),o[b].add(_),o[M].add(_),l[D].add(m),l[b].add(m),l[M].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let D=0,b=T.length;D<b;++D){let M=T[D],I=M.start,B=M.count;for(let O=I,z=I+B;O<z;O+=3)f(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let S=new U,v=new U,A=new U,w=new U;function R(D){A.fromBufferAttribute(s,D),w.copy(A);let b=o[D];S.copy(b),S.sub(A.multiplyScalar(A.dot(b))).normalize(),v.crossVectors(w,b);let I=v.dot(l[D])<0?-1:1;a.setXYZW(D,S.x,S.y,S.z,I)}for(let D=0,b=T.length;D<b;++D){let M=T[D],I=M.start,B=M.count;for(let O=I,z=I+B;O<z;O+=3)R(e.getX(O+0)),R(e.getX(O+1)),R(e.getX(O+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Lt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,u=new U;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)_t.fromBufferAttribute(e,t),_t.normalize(),e.setXYZ(t,_t.x,_t.y,_t.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*h;for(let f=0;f<h;f++)d[g++]=c[p++]}return new Lt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=e(d,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ac=new ht,Hn=new mr,Zs=new Ci,Cc=new U,Ks=new U,Js=new U,js=new U,so=new U,$s=new U,Rc=new U,Qs=new U,dt=class extends Ht{constructor(e=new Et,t=new rs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){$s.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(so.fromBufferAttribute(u,e),a?$s.addScaledVector(so,h):$s.addScaledVector(so.sub(t),h))}t.add($s)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Zs.copy(n.boundingSphere),Zs.applyMatrix4(r),Hn.copy(e.ray).recast(e.near),!(Zs.containsPoint(Hn.origin)===!1&&(Hn.intersectSphere(Zs,Cc)===null||Hn.origin.distanceToSquared(Cc)>(e.far-e.near)**2))&&(Ac.copy(r).invert(),Hn.copy(e.ray).applyMatrix4(Ac),!(n.boundingBox!==null&&Hn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Hn)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let m=d[g],f=a[m.materialIndex],T=Math.max(m.start,p.start),S=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let v=T,A=S;v<A;v+=3){let w=o.getX(v),R=o.getX(v+1),D=o.getX(v+2);s=er(this,f,e,n,c,h,u,w,R,D),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){let T=o.getX(m),S=o.getX(m+1),v=o.getX(m+2);s=er(this,a,e,n,c,h,u,T,S,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let m=d[g],f=a[m.materialIndex],T=Math.max(m.start,p.start),S=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let v=T,A=S;v<A;v+=3){let w=v,R=v+1,D=v+2;s=er(this,f,e,n,c,h,u,w,R,D),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){let T=m,S=m+1,v=m+2;s=er(this,a,e,n,c,h,u,T,S,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function su(i,e,t,n,s,r,a,o){let l;if(e.side===wt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===_n,o),l===null)return null;Qs.copy(o),Qs.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Qs);return c<t.near||c>t.far?null:{distance:c,point:Qs.clone(),object:i}}function er(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Ks),i.getVertexPosition(l,Js),i.getVertexPosition(c,js);let h=su(i,e,t,n,Ks,Js,js,Rc);if(h){let u=new U;Pn.getBarycoord(Rc,Ks,Js,js,u),s&&(h.uv=Pn.getInterpolatedAttribute(s,o,l,c,u,new de)),r&&(h.uv1=Pn.getInterpolatedAttribute(r,o,l,c,u,new de)),a&&(h.normal=Pn.getInterpolatedAttribute(a,o,l,c,u,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new U,materialIndex:0};Pn.getNormal(Ks,Js,js,d.normal),h.face=d,h.barycoord=u}return h}var tn=class i extends Et{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new tt(c,3)),this.setAttribute("normal",new tt(h,3)),this.setAttribute("uv",new tt(u,2));function g(_,m,f,T,S,v,A,w,R,D,b){let M=v/R,I=A/D,B=v/2,O=A/2,z=w/2,H=R+1,W=D+1,te=0,X=0,he=new U;for(let _e=0;_e<W;_e++){let ye=_e*I-O;for(let Ve=0;Ve<H;Ve++){let Xe=Ve*M-B;he[_]=Xe*T,he[m]=ye*S,he[f]=z,c.push(he.x,he.y,he.z),he[_]=0,he[m]=0,he[f]=w>0?1:-1,h.push(he.x,he.y,he.z),u.push(Ve/R),u.push(1-_e/D),te+=1}}for(let _e=0;_e<D;_e++)for(let ye=0;ye<R;ye++){let Ve=d+ye+H*_e,Xe=d+ye+H*(_e+1),je=d+(ye+1)+H*(_e+1),Ye=d+(ye+1)+H*_e;l.push(Ve,Xe,Ye),l.push(Xe,je,Ye),X+=6}o.addGroup(p,X,b),p+=X,d+=te}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function si(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function St(i){let e={};for(let t=0;t<i.length;t++){let n=si(i[t]);for(let s in n)e[s]=n[s]}return e}function ru(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Bo(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:qe.workingColorSpace}var Al={clone:si,merge:St},au=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ou=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ft=class extends Jn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=au,this.fragmentShader=ou,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=si(e.uniforms),this.uniformsGroups=ru(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},cs=class extends Ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=Kt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},In=new U,Ic=new de,Pc=new de,Mt=class extends cs{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ei*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ki*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ei*2*Math.atan(Math.tan(Ki*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){In.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(In.x,In.y).multiplyScalar(-e/In.z),In.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(In.x,In.y).multiplyScalar(-e/In.z)}getViewSize(e,t){return this.getViewBounds(e,Ic,Pc),t.subVectors(Pc,Ic)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ki*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},yi=-90,Mi=1,gr=class extends Ht{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Mt(yi,Mi,e,t);s.layers=this.layers,this.add(s);let r=new Mt(yi,Mi,e,t);r.layers=this.layers,this.add(r);let a=new Mt(yi,Mi,e,t);a.layers=this.layers,this.add(a);let o=new Mt(yi,Mi,e,t);o.layers=this.layers,this.add(o);let l=new Mt(yi,Mi,e,t);l.layers=this.layers,this.add(l);let c=new Mt(yi,Mi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Kt)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ts)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ls=class extends xt{constructor(e=[],t=ti,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},_r=class extends Ft{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ls(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new tn(5,5,5),r=new ft({name:"CubemapFromEquirect",uniforms:si(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:wt,blending:Mn});r.uniforms.tEquirect.value=t;let a=new dt(s,r),o=t.minFilter;return t.minFilter===$t&&(t.minFilter=Nt),new gr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Jt=class extends Ht{constructor(){super(),this.isGroup=!0,this.type="Group"}},cu={type:"move"},Ri=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),f=this._getHandJoint(c,_);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(cu)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Jt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Ii=class extends Ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wt,this.environmentIntensity=1,this.environmentRotation=new Wt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var hs=class extends xt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Ct,h=Ct,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ro=new U,lu=new U,hu=new Ne,en=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ro.subVectors(n,t).cross(lu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ro),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||hu.getNormalMatrix(e),s=this.coplanarPoint(ro).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Gn=new Ci,uu=new de(.5,.5),tr=new U,us=class{constructor(e=new en,t=new en,n=new en,s=new en,r=new en,a=new en){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Kt,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],p=r[7],g=r[8],_=r[9],m=r[10],f=r[11],T=r[12],S=r[13],v=r[14],A=r[15];if(s[0].setComponents(c-a,p-h,f-g,A-T).normalize(),s[1].setComponents(c+a,p+h,f+g,A+T).normalize(),s[2].setComponents(c+o,p+u,f+_,A+S).normalize(),s[3].setComponents(c-o,p-u,f-_,A-S).normalize(),n)s[4].setComponents(l,d,m,v).normalize(),s[5].setComponents(c-l,p-d,f-m,A-v).normalize();else if(s[4].setComponents(c-l,p-d,f-m,A-v).normalize(),t===Kt)s[5].setComponents(c+l,p+d,f+m,A+v).normalize();else if(t===ts)s[5].setComponents(l,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Gn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gn)}intersectsSprite(e){Gn.center.set(0,0,0);let t=uu.distanceTo(e.center);return Gn.radius=.7071067811865476+t,Gn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gn)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(tr.x=s.normal.x>0?e.max.x:e.min.x,tr.y=s.normal.y>0?e.max.y:e.min.y,tr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(tr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var jn=class extends xt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ds=class extends xt{constructor(e,t,n=Bn,s,r,a,o=Ct,l=Ct,c,h=Ti,u=1){if(h!==Ti&&h!==Oi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ai(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},fs=class extends xt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Pi=class i extends Et{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],g=0,_=[],m=n/2,f=0;T(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new tt(u,3)),this.setAttribute("normal",new tt(d,3)),this.setAttribute("uv",new tt(p,2));function T(){let v=new U,A=new U,w=0,R=(t-e)/n;for(let D=0;D<=r;D++){let b=[],M=D/r,I=M*(t-e)+e;for(let B=0;B<=s;B++){let O=B/s,z=O*l+o,H=Math.sin(z),W=Math.cos(z);A.x=I*H,A.y=-M*n+m,A.z=I*W,u.push(A.x,A.y,A.z),v.set(H,R,W).normalize(),d.push(v.x,v.y,v.z),p.push(O,1-M),b.push(g++)}_.push(b)}for(let D=0;D<s;D++)for(let b=0;b<r;b++){let M=_[b][D],I=_[b+1][D],B=_[b+1][D+1],O=_[b][D+1];(e>0||b!==0)&&(h.push(M,I,O),w+=3),(t>0||b!==r-1)&&(h.push(I,B,O),w+=3)}c.addGroup(f,w,0),f+=w}function S(v){let A=g,w=new de,R=new U,D=0,b=v===!0?e:t,M=v===!0?1:-1;for(let B=1;B<=s;B++)u.push(0,m*M,0),d.push(0,M,0),p.push(.5,.5),g++;let I=g;for(let B=0;B<=s;B++){let z=B/s*l+o,H=Math.cos(z),W=Math.sin(z);R.x=b*W,R.y=m*M,R.z=b*H,u.push(R.x,R.y,R.z),d.push(0,M,0),w.x=H*.5+.5,w.y=W*.5*M+.5,p.push(w.x,w.y),g++}for(let B=0;B<s;B++){let O=A+B,z=I+B;v===!0?h.push(z,z+1,O):h.push(z+1,z,O),D+=3}c.addGroup(f,D,v===!0?1:2),f+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Bt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,p=(a-h)/d;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new de:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,s=[],r=[],a=[],o=new U,l=new ht;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(We(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(We(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ui=class extends Bt{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new de){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},xr=class extends Ui{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Oo(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,p*=h,s(a,o,d,p)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var nr=new U,ao=new Oo,oo=new Oo,co=new Oo,Di=class extends Bt{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new U){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(nr.subVectors(s[0],s[1]).add(s[0]),c=nr);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(nr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=nr),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),p),_=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),ao.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,_,m),oo.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,_,m),co.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(ao.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),oo.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),co.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(ao.calc(l),oo.calc(l),co.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Uc(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function du(i,e){let t=1-i;return t*t*e}function fu(i,e){return 2*(1-i)*i*e}function pu(i,e){return i*i*e}function ji(i,e,t,n){return du(i,e)+fu(i,t)+pu(i,n)}function mu(i,e){let t=1-i;return t*t*t*e}function gu(i,e){let t=1-i;return 3*t*t*i*e}function _u(i,e){return 3*(1-i)*i*i*e}function xu(i,e){return i*i*i*e}function $i(i,e,t,n,s){return mu(i,e)+gu(i,t)+_u(i,n)+xu(i,s)}var ps=class extends Bt{constructor(e=new de,t=new de,n=new de,s=new de){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new de){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set($i(e,s.x,r.x,a.x,o.x),$i(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},vr=class extends Bt{constructor(e=new U,t=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set($i(e,s.x,r.x,a.x,o.x),$i(e,s.y,r.y,a.y,o.y),$i(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ms=class extends Bt{constructor(e=new de,t=new de){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new de){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new de){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yr=class extends Bt{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gs=class extends Bt{constructor(e=new de,t=new de,n=new de){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new de){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ji(e,s.x,r.x,a.x),ji(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_s=class extends Bt{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ji(e,s.x,r.x,a.x),ji(e,s.y,r.y,a.y),ji(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$n=class extends Bt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new de){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Uc(o,l.x,c.x,h.x,u.x),Uc(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new de().fromArray(s))}return this}},Mr=Object.freeze({__proto__:null,ArcCurve:xr,CatmullRomCurve3:Di,CubicBezierCurve:ps,CubicBezierCurve3:vr,EllipseCurve:Ui,LineCurve:ms,LineCurve3:yr,QuadraticBezierCurve:gs,QuadraticBezierCurve3:_s,SplineCurve:$n}),Sr=class extends Bt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Mr[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Mr[s.type]().fromJSON(s))}return this}},xs=class extends Sr{constructor(e){super(),this.type="Path",this.currentPoint=new de,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ms(this.currentPoint.clone(),new de(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new gs(this.currentPoint.clone(),new de(e,t),new de(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new ps(this.currentPoint.clone(),new de(e,t),new de(n,s),new de(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new $n(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new Ui(e,t,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},nn=class extends xs{constructor(e){super(e),this.uuid=ii(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new xs().fromJSON(s))}return this}};function vu(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Cl(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Tu(i,e,r,t)),i.length>80*t){o=1/0,l=1/0;let h=-1/0,u=-1/0;for(let d=t;d<s;d+=t){let p=i[d],g=i[d+1];p<o&&(o=p),g<l&&(l=g),p>h&&(h=p),g>u&&(u=g)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return vs(r,a,t,o,l,c,0),a}function Cl(i,e,t,n,s){let r;if(s===Nu(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Dc(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Dc(a/n|0,i[a],i[a+1],r);return r&&Li(r,r.next)&&(Ms(r),r=r.next),r}function Qn(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Li(t,t.next)||ct(t.prev,t,t.next)===0)){if(Ms(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function vs(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Ru(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Mu(i,n,s,r):yu(i)){e.push(l.i,i.i,c.i),Ms(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Su(Qn(i),e),vs(i,e,t,n,s,r,2)):a===2&&bu(i,e,t,n,s,r):vs(Qn(i),e,t,n,s,r,1);break}}}function yu(i){let e=i.prev,t=i,n=i.next;if(ct(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),p=Math.max(o,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=p&&Zi(s,o,r,l,a,c,g.x,g.y)&&ct(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Mu(i,e,t,n){let s=i.prev,r=i,a=i.next;if(ct(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,p=Math.min(o,l,c),g=Math.min(h,u,d),_=Math.max(o,l,c),m=Math.max(h,u,d),f=mo(p,g,e,t,n),T=mo(_,m,e,t,n),S=i.prevZ,v=i.nextZ;for(;S&&S.z>=f&&v&&v.z<=T;){if(S.x>=p&&S.x<=_&&S.y>=g&&S.y<=m&&S!==s&&S!==a&&Zi(o,h,l,u,c,d,S.x,S.y)&&ct(S.prev,S,S.next)>=0||(S=S.prevZ,v.x>=p&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&Zi(o,h,l,u,c,d,v.x,v.y)&&ct(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;S&&S.z>=f;){if(S.x>=p&&S.x<=_&&S.y>=g&&S.y<=m&&S!==s&&S!==a&&Zi(o,h,l,u,c,d,S.x,S.y)&&ct(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;v&&v.z<=T;){if(v.x>=p&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&Zi(o,h,l,u,c,d,v.x,v.y)&&ct(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Su(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Li(n,s)&&Il(n,t,t.next,s)&&ys(n,s)&&ys(s,n)&&(e.push(n.i,t.i,s.i),Ms(t),Ms(t.next),t=i=s),t=t.next}while(t!==i);return Qn(t)}function bu(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Uu(a,o)){let l=Pl(a,o);a=Qn(a,a.next),l=Qn(l,l.next),vs(a,e,t,n,s,r,0),vs(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Tu(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Cl(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Pu(c))}s.sort(Eu);for(let r=0;r<s.length;r++)t=wu(s[r],t);return t}function Eu(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function wu(i,e){let t=Au(i,e);if(!t)return e;let n=Pl(t,i);return Qn(n,n.next),Qn(t,t.next)}function Au(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Li(i,t))return t;do{if(Li(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Rl(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);ys(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&Cu(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function Cu(i,e){return ct(i.prev,i,e.prev)<0&&ct(e.next,i,i.next)<0}function Ru(i,e,t,n){let s=i;do s.z===0&&(s.z=mo(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Iu(s)}function Iu(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function mo(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Pu(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Rl(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Zi(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Rl(i,e,t,n,s,r,a,o)}function Uu(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Du(i,e)&&(ys(i,e)&&ys(e,i)&&Lu(i,e)&&(ct(i.prev,i,e.prev)||ct(i,e.prev,e))||Li(i,e)&&ct(i.prev,i,i.next)>0&&ct(e.prev,e,e.next)>0)}function ct(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Li(i,e){return i.x===e.x&&i.y===e.y}function Il(i,e,t,n){let s=sr(ct(i,e,t)),r=sr(ct(i,e,n)),a=sr(ct(t,n,i)),o=sr(ct(t,n,e));return!!(s!==r&&a!==o||s===0&&ir(i,t,e)||r===0&&ir(i,n,e)||a===0&&ir(t,i,n)||o===0&&ir(t,e,n))}function ir(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function sr(i){return i>0?1:i<0?-1:0}function Du(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Il(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ys(i,e){return ct(i.prev,i,i.next)<0?ct(i,e,i.next)>=0&&ct(i,i.prev,e)>=0:ct(i,e,i.prev)<0||ct(i,i.next,e)<0}function Lu(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Pl(i,e){let t=go(i.i,i.x,i.y),n=go(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Dc(i,e,t,n){let s=go(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ms(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function go(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Nu(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var _o=class{static triangulate(e,t,n=2){return vu(e,t,n)}},Yn=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Lc(e),Nc(n,e);let a=e.length;t.forEach(Lc);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Nc(n,t[l]);let o=_o.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Lc(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Nc(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var vn=class i extends Et{constructor(e=new nn([new de(.5,.5),new de(-.5,.5),new de(-.5,-.5),new de(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new tt(s,3)),this.setAttribute("uv",new tt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,f=t.extrudePath,T=t.UVGenerator!==void 0?t.UVGenerator:Fu,S,v=!1,A,w,R,D;f&&(S=f.getSpacedPoints(h),v=!0,d=!1,A=f.computeFrenetFrames(h,!1),w=new U,R=new U,D=new U),d||(m=0,p=0,g=0,_=0);let b=o.extractPoints(c),M=b.shape,I=b.holes;if(!Yn.isClockWise(M)){M=M.reverse();for(let Q=0,J=I.length;Q<J;Q++){let K=I[Q];Yn.isClockWise(K)&&(I[Q]=K.reverse())}}function O(Q){let K=10000000000000001e-36,Z=Q[0];for(let ce=1;ce<=Q.length;ce++){let ne=ce%Q.length,le=Q[ne],Be=le.x-Z.x,Fe=le.y-Z.y,E=Be*Be+Fe*Fe,x=Math.max(Math.abs(le.x),Math.abs(le.y),Math.abs(Z.x),Math.abs(Z.y)),F=K*x*x;if(E<=F){Q.splice(ne,1),ce--;continue}Z=le}}O(M),I.forEach(O);let z=I.length,H=M;for(let Q=0;Q<z;Q++){let J=I[Q];M=M.concat(J)}function W(Q,J,K){return J||console.error("THREE.ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(J,K)}let te=M.length;function X(Q,J,K){let Z,ce,ne,le=Q.x-J.x,Be=Q.y-J.y,Fe=K.x-Q.x,E=K.y-Q.y,x=le*le+Be*Be,F=le*E-Be*Fe;if(Math.abs(F)>Number.EPSILON){let G=Math.sqrt(x),$=Math.sqrt(Fe*Fe+E*E),Y=J.x-Be/G,Ae=J.y+le/G,oe=K.x-E/$,Te=K.y+Fe/$,Ee=((oe-Y)*E-(Te-Ae)*Fe)/(le*E-Be*Fe);Z=Y+le*Ee-Q.x,ce=Ae+Be*Ee-Q.y;let ie=Z*Z+ce*ce;if(ie<=2)return new de(Z,ce);ne=Math.sqrt(ie/2)}else{let G=!1;le>Number.EPSILON?Fe>Number.EPSILON&&(G=!0):le<-Number.EPSILON?Fe<-Number.EPSILON&&(G=!0):Math.sign(Be)===Math.sign(E)&&(G=!0),G?(Z=-Be,ce=le,ne=Math.sqrt(x)):(Z=le,ce=Be,ne=Math.sqrt(x/2))}return new de(Z/ne,ce/ne)}let he=[];for(let Q=0,J=H.length,K=J-1,Z=Q+1;Q<J;Q++,K++,Z++)K===J&&(K=0),Z===J&&(Z=0),he[Q]=X(H[Q],H[K],H[Z]);let _e=[],ye,Ve=he.concat();for(let Q=0,J=z;Q<J;Q++){let K=I[Q];ye=[];for(let Z=0,ce=K.length,ne=ce-1,le=Z+1;Z<ce;Z++,ne++,le++)ne===ce&&(ne=0),le===ce&&(le=0),ye[Z]=X(K[Z],K[ne],K[le]);_e.push(ye),Ve=Ve.concat(ye)}let Xe;if(m===0)Xe=Yn.triangulateShape(H,I);else{let Q=[],J=[];for(let K=0;K<m;K++){let Z=K/m,ce=p*Math.cos(Z*Math.PI/2),ne=g*Math.sin(Z*Math.PI/2)+_;for(let le=0,Be=H.length;le<Be;le++){let Fe=W(H[le],he[le],ne);Re(Fe.x,Fe.y,-ce),Z===0&&Q.push(Fe)}for(let le=0,Be=z;le<Be;le++){let Fe=I[le];ye=_e[le];let E=[];for(let x=0,F=Fe.length;x<F;x++){let G=W(Fe[x],ye[x],ne);Re(G.x,G.y,-ce),Z===0&&E.push(G)}Z===0&&J.push(E)}}Xe=Yn.triangulateShape(Q,J)}let je=Xe.length,Ye=g+_;for(let Q=0;Q<te;Q++){let J=d?W(M[Q],Ve[Q],Ye):M[Q];v?(R.copy(A.normals[0]).multiplyScalar(J.x),w.copy(A.binormals[0]).multiplyScalar(J.y),D.copy(S[0]).add(R).add(w),Re(D.x,D.y,D.z)):Re(J.x,J.y,0)}for(let Q=1;Q<=h;Q++)for(let J=0;J<te;J++){let K=d?W(M[J],Ve[J],Ye):M[J];v?(R.copy(A.normals[Q]).multiplyScalar(K.x),w.copy(A.binormals[Q]).multiplyScalar(K.y),D.copy(S[Q]).add(R).add(w),Re(D.x,D.y,D.z)):Re(K.x,K.y,u/h*Q)}for(let Q=m-1;Q>=0;Q--){let J=Q/m,K=p*Math.cos(J*Math.PI/2),Z=g*Math.sin(J*Math.PI/2)+_;for(let ce=0,ne=H.length;ce<ne;ce++){let le=W(H[ce],he[ce],Z);Re(le.x,le.y,u+K)}for(let ce=0,ne=I.length;ce<ne;ce++){let le=I[ce];ye=_e[ce];for(let Be=0,Fe=le.length;Be<Fe;Be++){let E=W(le[Be],ye[Be],Z);v?Re(E.x,E.y+S[h-1].y,S[h-1].x+K):Re(E.x,E.y,u+K)}}}q(),ee();function q(){let Q=s.length/3;if(d){let J=0,K=te*J;for(let Z=0;Z<je;Z++){let ce=Xe[Z];be(ce[2]+K,ce[1]+K,ce[0]+K)}J=h+m*2,K=te*J;for(let Z=0;Z<je;Z++){let ce=Xe[Z];be(ce[0]+K,ce[1]+K,ce[2]+K)}}else{for(let J=0;J<je;J++){let K=Xe[J];be(K[2],K[1],K[0])}for(let J=0;J<je;J++){let K=Xe[J];be(K[0]+te*h,K[1]+te*h,K[2]+te*h)}}n.addGroup(Q,s.length/3-Q,0)}function ee(){let Q=s.length/3,J=0;ve(H,J),J+=H.length;for(let K=0,Z=I.length;K<Z;K++){let ce=I[K];ve(ce,J),J+=ce.length}n.addGroup(Q,s.length/3-Q,1)}function ve(Q,J){let K=Q.length;for(;--K>=0;){let Z=K,ce=K-1;ce<0&&(ce=Q.length-1);for(let ne=0,le=h+m*2;ne<le;ne++){let Be=te*ne,Fe=te*(ne+1),E=J+Z+Be,x=J+ce+Be,F=J+ce+Fe,G=J+Z+Fe;He(E,x,F,G)}}}function Re(Q,J,K){l.push(Q),l.push(J),l.push(K)}function be(Q,J,K){nt(Q),nt(J),nt(K);let Z=s.length/3,ce=T.generateTopUV(n,s,Z-3,Z-2,Z-1);C(ce[0]),C(ce[1]),C(ce[2])}function He(Q,J,K,Z){nt(Q),nt(J),nt(Z),nt(J),nt(K),nt(Z);let ce=s.length/3,ne=T.generateSideWallUV(n,s,ce-6,ce-3,ce-2,ce-1);C(ne[0]),C(ne[1]),C(ne[3]),C(ne[1]),C(ne[2]),C(ne[3])}function nt(Q){s.push(l[Q*3+0]),s.push(l[Q*3+1]),s.push(l[Q*3+2])}function C(Q){r.push(Q.x),r.push(Q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Bu(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Mr[s.type]().fromJSON(s)),new i(n,e.options)}},Fu={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new de(r,a),new de(o,l),new de(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],p=e[s*3+1],g=e[s*3+2],_=e[r*3],m=e[r*3+1],f=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new de(a,1-l),new de(c,1-u),new de(d,1-g),new de(_,1-f)]:[new de(o,1-l),new de(h,1-u),new de(p,1-g),new de(m,1-f)]}};function Bu(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var yn=class i extends Et{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,p=[],g=[],_=[],m=[];for(let f=0;f<h;f++){let T=f*d-a;for(let S=0;S<c;S++){let v=S*u-r;g.push(v,-T,0),_.push(0,0,1),m.push(S/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let T=0;T<o;T++){let S=T+c*f,v=T+c*(f+1),A=T+1+c*(f+1),w=T+1+c*f;p.push(S,v,w),p.push(v,A,w)}this.setIndex(p),this.setAttribute("position",new tt(g,3)),this.setAttribute("normal",new tt(_,3)),this.setAttribute("uv",new tt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ss=class i extends Et{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new U,d=new U,p=[],g=[],_=[],m=[];for(let f=0;f<=n;f++){let T=[],S=f/n,v=0;f===0&&a===0?v=.5/t:f===n&&l===Math.PI&&(v=-.5/t);for(let A=0;A<=t;A++){let w=A/t;u.x=-e*Math.cos(s+w*r)*Math.sin(a+S*o),u.y=e*Math.cos(a+S*o),u.z=e*Math.sin(s+w*r)*Math.sin(a+S*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(w+v,1-S),T.push(c++)}h.push(T)}for(let f=0;f<n;f++)for(let T=0;T<t;T++){let S=h[f][T+1],v=h[f][T],A=h[f+1][T],w=h[f+1][T+1];(f!==0||a>0)&&p.push(S,v,w),(f!==n-1||l<Math.PI)&&p.push(v,A,w)}this.setIndex(p),this.setAttribute("position",new tt(g,3)),this.setAttribute("normal",new tt(_,3)),this.setAttribute("uv",new tt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var bs=class i extends Et{constructor(e=new _s(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,l=new U,c=new de,h=new U,u=[],d=[],p=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new tt(u,3)),this.setAttribute("normal",new tt(d,3)),this.setAttribute("uv",new tt(p,2));function _(){for(let S=0;S<t;S++)m(S);m(r===!1?t:0),T(),f()}function m(S){h=e.getPointAt(S/t,h);let v=a.normals[S],A=a.binormals[S];for(let w=0;w<=s;w++){let R=w/s*Math.PI*2,D=Math.sin(R),b=-Math.cos(R);l.x=b*v.x+D*A.x,l.y=b*v.y+D*A.y,l.z=b*v.z+D*A.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function f(){for(let S=1;S<=t;S++)for(let v=1;v<=s;v++){let A=(s+1)*(S-1)+(v-1),w=(s+1)*S+(v-1),R=(s+1)*S+v,D=(s+1)*(S-1)+v;g.push(A,w,D),g.push(w,R,D)}}function T(){for(let S=0;S<=t;S++)for(let v=0;v<=s;v++)c.x=S/t,c.y=v/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Mr[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var br=class extends Jn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=fl,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Tr=class extends Jn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function rr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ou(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ei=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Er=class extends ei{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lo,endingEnd:lo}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ho:r=e,o=2*t-n;break;case uo:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ho:a=e,l=2*n-t;break;case uo:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),_=g*g,m=_*g,f=-d*m+2*d*_-d*g,T=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,S=(-1-p)*m+(1.5+p)*_+.5*g,v=p*m-p*_;for(let A=0;A!==o;++A)r[A]=f*a[h+A]+T*a[c+A]+S*a[l+A]+v*a[u+A];return r}},wr=class extends ei{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Ar=class extends ei{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ot=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=rr(t,this.TimeBufferType),this.values=rr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:rr(e.times,Array),values:rr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ar(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new wr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Er(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Qi:t=this.InterpolantFactoryMethodDiscrete;break;case ur:t=this.InterpolantFactoryMethodLinear;break;case ar:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qi;case this.InterpolantFactoryMethodLinear:return ur;case this.InterpolantFactoryMethodSmooth:return ar}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Ou(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ar,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,d=u-n,p=u+n;for(let g=0;g!==n;++g){let _=t[u+g];if(_!==t[d+g]||_!==t[p+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let p=0;p!==n;++p)t[d+p]=t[u+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Ot.prototype.ValueTypeName="";Ot.prototype.TimeBufferType=Float32Array;Ot.prototype.ValueBufferType=Float32Array;Ot.prototype.DefaultInterpolation=ur;var Nn=class extends Ot{constructor(e,t,n){super(e,t,n)}};Nn.prototype.ValueTypeName="bool";Nn.prototype.ValueBufferType=Array;Nn.prototype.DefaultInterpolation=Qi;Nn.prototype.InterpolantFactoryMethodLinear=void 0;Nn.prototype.InterpolantFactoryMethodSmooth=void 0;var Cr=class extends Ot{constructor(e,t,n,s){super(e,t,n,s)}};Cr.prototype.ValueTypeName="color";var Rr=class extends Ot{constructor(e,t,n,s){super(e,t,n,s)}};Rr.prototype.ValueTypeName="number";var Ir=class extends ei{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)jt.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ts=class extends Ot{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ir(this.times,this.values,this.getValueSize(),e)}};Ts.prototype.ValueTypeName="quaternion";Ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Fn=class extends Ot{constructor(e,t,n){super(e,t,n)}};Fn.prototype.ValueTypeName="string";Fn.prototype.ValueBufferType=Array;Fn.prototype.DefaultInterpolation=Qi;Fn.prototype.InterpolantFactoryMethodLinear=void 0;Fn.prototype.InterpolantFactoryMethodSmooth=void 0;var Pr=class extends Ot{constructor(e,t,n,s){super(e,t,n,s)}};Pr.prototype.ValueTypeName="vector";var Ur=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Ul=new Ur,Dr=class{constructor(e){this.manager=e!==void 0?e:Ul,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Dr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Lr=class extends cs{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Nr=class extends Mt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Vo="\\[\\]\\.:\\/",Vu=new RegExp("["+Vo+"]","g"),zo="[^"+Vo+"]",zu="[^"+Vo.replace("\\.","")+"]",ku=/((?:WC+[\/:])*)/.source.replace("WC",zo),Wu=/(WCOD+)?/.source.replace("WCOD",zu),Hu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zo),Gu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zo),Xu=new RegExp("^"+ku+Wu+Hu+Gu+"$"),Yu=["material","materials","bones","map"],xo=class{constructor(e,t,n){let s=n||rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},rt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Vu,"")}static parseTrackName(e){let t=Xu.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Yu.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};rt.Composite=xo;rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};rt.prototype.GetterByBindingType=[rt.prototype._getValue_direct,rt.prototype._getValue_array,rt.prototype._getValue_arrayElement,rt.prototype._getValue_toArray];rt.prototype.SetterByBindingTypeAndVersioning=[[rt.prototype._setValue_direct,rt.prototype._setValue_direct_setNeedsUpdate,rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_array,rt.prototype._setValue_array_setNeedsUpdate,rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_arrayElement,rt.prototype._setValue_arrayElement_setNeedsUpdate,rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_fromArray,rt.prototype._setValue_fromArray_setNeedsUpdate,rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Xg=new Float32Array(1);function ko(i,e,t,n){let s=qu(n);switch(t){case Io:return i*e;case As:return i*e/s.components*s.byteLength;case Kr:return i*e/s.components*s.byteLength;case Uo:return i*e*2/s.components*s.byteLength;case Jr:return i*e*2/s.components*s.byteLength;case Po:return i*e*3/s.components*s.byteLength;case Gt:return i*e*4/s.components*s.byteLength;case jr:return i*e*4/s.components*s.byteLength;case Cs:case Rs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Is:case Ps:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Qr:case ta:return Math.max(i,16)*Math.max(e,8)/4;case $r:case ea:return Math.max(i,8)*Math.max(e,8)/2;case na:case ia:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case sa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ra:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case aa:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case oa:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ca:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case la:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ha:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ua:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case da:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case fa:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case pa:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ma:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ga:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case _a:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case xa:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case va:case ya:case Ma:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Sa:case ba:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ta:case Ea:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function qu(i){switch(i){case an:case wo:return{byteLength:1,components:1};case Ni:case Ao:case Fi:return{byteLength:2,components:1};case qr:case Zr:return{byteLength:2,components:4};case Bn:case Yr:case on:return{byteLength:4,components:1};case Co:case Ro:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function nh(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Ku(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){let g=u[d],_=u[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){let _=u[p];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Ju=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ju=`#ifdef USE_ALPHAHASH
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
#endif`,$u=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ed=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,td=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,nd=`#ifdef USE_AOMAP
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
#endif`,id=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sd=`#ifdef USE_BATCHING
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
#endif`,rd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ad=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,od=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ld=`#ifdef USE_IRIDESCENCE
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
#endif`,hd=`#ifdef USE_BUMPMAP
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
#endif`,ud=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,dd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,md=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,gd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,_d=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,xd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,vd=`#define PI 3.141592653589793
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
} // validated`,yd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Md=`vec3 transformedNormal = objectNormal;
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
#endif`,Sd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Td=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ed=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ad=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cd=`#ifdef USE_ENVMAP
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
#endif`,Rd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Id=`#ifdef USE_ENVMAP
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
#endif`,Pd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ud=`#ifdef USE_ENVMAP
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
#endif`,Dd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ld=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Nd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bd=`#ifdef USE_GRADIENTMAP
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
}`,Od=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,kd=`uniform bool receiveShadow;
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
#endif`,Wd=`#ifdef USE_ENVMAP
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
#endif`,Hd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qd=`PhysicalMaterial material;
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
#endif`,Zd=`struct PhysicalMaterial {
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
}`,Kd=`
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
#endif`,Jd=`#if defined( RE_IndirectDiffuse )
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
#endif`,jd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$d=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ef=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,nf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,af=`#if defined( USE_POINTS_UV )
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
#endif`,of=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,uf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,df=`#ifdef USE_MORPHTARGETS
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
#endif`,ff=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,mf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_f=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,vf=`#ifdef USE_NORMALMAP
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
#endif`,yf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Mf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Tf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ef=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,wf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Af=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,If=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Pf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Uf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Df=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Nf=`float getShadowMask() {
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
}`,Ff=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bf=`#ifdef USE_SKINNING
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
#endif`,Of=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Vf=`#ifdef USE_SKINNING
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
#endif`,zf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,kf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gf=`#ifdef USE_TRANSMISSION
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
#endif`,Xf=`#ifdef USE_TRANSMISSION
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
#endif`,Yf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Jf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jf=`uniform sampler2D t2D;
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
}`,$f=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ep=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,np=`#include <common>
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
}`,ip=`#if DEPTH_PACKING == 3200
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
}`,sp=`#define DISTANCE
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
}`,rp=`#define DISTANCE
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
}`,ap=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,op=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cp=`uniform float scale;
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
}`,lp=`uniform vec3 diffuse;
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
}`,hp=`#include <common>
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
}`,up=`uniform vec3 diffuse;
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
}`,dp=`#define LAMBERT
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
}`,fp=`#define LAMBERT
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
}`,pp=`#define MATCAP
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
}`,mp=`#define MATCAP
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
}`,gp=`#define NORMAL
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
}`,_p=`#define NORMAL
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
}`,xp=`#define PHONG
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
}`,vp=`#define PHONG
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
}`,yp=`#define STANDARD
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
}`,Mp=`#define STANDARD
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
}`,Sp=`#define TOON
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
}`,bp=`#define TOON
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
}`,Tp=`uniform float size;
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
}`,Ep=`uniform vec3 diffuse;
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
}`,wp=`#include <common>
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
}`,Ap=`uniform vec3 color;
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
}`,Cp=`uniform float rotation;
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
}`,Rp=`uniform vec3 diffuse;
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
}`,ke={alphahash_fragment:Ju,alphahash_pars_fragment:ju,alphamap_fragment:$u,alphamap_pars_fragment:Qu,alphatest_fragment:ed,alphatest_pars_fragment:td,aomap_fragment:nd,aomap_pars_fragment:id,batching_pars_vertex:sd,batching_vertex:rd,begin_vertex:ad,beginnormal_vertex:od,bsdfs:cd,iridescence_fragment:ld,bumpmap_pars_fragment:hd,clipping_planes_fragment:ud,clipping_planes_pars_fragment:dd,clipping_planes_pars_vertex:fd,clipping_planes_vertex:pd,color_fragment:md,color_pars_fragment:gd,color_pars_vertex:_d,color_vertex:xd,common:vd,cube_uv_reflection_fragment:yd,defaultnormal_vertex:Md,displacementmap_pars_vertex:Sd,displacementmap_vertex:bd,emissivemap_fragment:Td,emissivemap_pars_fragment:Ed,colorspace_fragment:wd,colorspace_pars_fragment:Ad,envmap_fragment:Cd,envmap_common_pars_fragment:Rd,envmap_pars_fragment:Id,envmap_pars_vertex:Pd,envmap_physical_pars_fragment:Wd,envmap_vertex:Ud,fog_vertex:Dd,fog_pars_vertex:Ld,fog_fragment:Nd,fog_pars_fragment:Fd,gradientmap_pars_fragment:Bd,lightmap_pars_fragment:Od,lights_lambert_fragment:Vd,lights_lambert_pars_fragment:zd,lights_pars_begin:kd,lights_toon_fragment:Hd,lights_toon_pars_fragment:Gd,lights_phong_fragment:Xd,lights_phong_pars_fragment:Yd,lights_physical_fragment:qd,lights_physical_pars_fragment:Zd,lights_fragment_begin:Kd,lights_fragment_maps:Jd,lights_fragment_end:jd,logdepthbuf_fragment:$d,logdepthbuf_pars_fragment:Qd,logdepthbuf_pars_vertex:ef,logdepthbuf_vertex:tf,map_fragment:nf,map_pars_fragment:sf,map_particle_fragment:rf,map_particle_pars_fragment:af,metalnessmap_fragment:of,metalnessmap_pars_fragment:cf,morphinstance_vertex:lf,morphcolor_vertex:hf,morphnormal_vertex:uf,morphtarget_pars_vertex:df,morphtarget_vertex:ff,normal_fragment_begin:pf,normal_fragment_maps:mf,normal_pars_fragment:gf,normal_pars_vertex:_f,normal_vertex:xf,normalmap_pars_fragment:vf,clearcoat_normal_fragment_begin:yf,clearcoat_normal_fragment_maps:Mf,clearcoat_pars_fragment:Sf,iridescence_pars_fragment:bf,opaque_fragment:Tf,packing:Ef,premultiplied_alpha_fragment:wf,project_vertex:Af,dithering_fragment:Cf,dithering_pars_fragment:Rf,roughnessmap_fragment:If,roughnessmap_pars_fragment:Pf,shadowmap_pars_fragment:Uf,shadowmap_pars_vertex:Df,shadowmap_vertex:Lf,shadowmask_pars_fragment:Nf,skinbase_vertex:Ff,skinning_pars_vertex:Bf,skinning_vertex:Of,skinnormal_vertex:Vf,specularmap_fragment:zf,specularmap_pars_fragment:kf,tonemapping_fragment:Wf,tonemapping_pars_fragment:Hf,transmission_fragment:Gf,transmission_pars_fragment:Xf,uv_pars_fragment:Yf,uv_pars_vertex:qf,uv_vertex:Zf,worldpos_vertex:Kf,background_vert:Jf,background_frag:jf,backgroundCube_vert:$f,backgroundCube_frag:Qf,cube_vert:ep,cube_frag:tp,depth_vert:np,depth_frag:ip,distanceRGBA_vert:sp,distanceRGBA_frag:rp,equirect_vert:ap,equirect_frag:op,linedashed_vert:cp,linedashed_frag:lp,meshbasic_vert:hp,meshbasic_frag:up,meshlambert_vert:dp,meshlambert_frag:fp,meshmatcap_vert:pp,meshmatcap_frag:mp,meshnormal_vert:gp,meshnormal_frag:_p,meshphong_vert:xp,meshphong_frag:vp,meshphysical_vert:yp,meshphysical_frag:Mp,meshtoon_vert:Sp,meshtoon_frag:bp,points_vert:Tp,points_frag:Ep,shadow_vert:wp,shadow_frag:Ap,sprite_vert:Cp,sprite_frag:Rp},fe={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ne}},envmap:{envMap:{value:null},envMapRotation:{value:new Ne},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ne},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0},uvTransform:{value:new Ne}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}}},cn={basic:{uniforms:St([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:ke.meshbasic_vert,fragmentShader:ke.meshbasic_frag},lambert:{uniforms:St([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Ke(0)}}]),vertexShader:ke.meshlambert_vert,fragmentShader:ke.meshlambert_frag},phong:{uniforms:St([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30}}]),vertexShader:ke.meshphong_vert,fragmentShader:ke.meshphong_frag},standard:{uniforms:St([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag},toon:{uniforms:St([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new Ke(0)}}]),vertexShader:ke.meshtoon_vert,fragmentShader:ke.meshtoon_frag},matcap:{uniforms:St([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:ke.meshmatcap_vert,fragmentShader:ke.meshmatcap_frag},points:{uniforms:St([fe.points,fe.fog]),vertexShader:ke.points_vert,fragmentShader:ke.points_frag},dashed:{uniforms:St([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ke.linedashed_vert,fragmentShader:ke.linedashed_frag},depth:{uniforms:St([fe.common,fe.displacementmap]),vertexShader:ke.depth_vert,fragmentShader:ke.depth_frag},normal:{uniforms:St([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:ke.meshnormal_vert,fragmentShader:ke.meshnormal_frag},sprite:{uniforms:St([fe.sprite,fe.fog]),vertexShader:ke.sprite_vert,fragmentShader:ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ke.background_vert,fragmentShader:ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ne}},vertexShader:ke.backgroundCube_vert,fragmentShader:ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ke.cube_vert,fragmentShader:ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ke.equirect_vert,fragmentShader:ke.equirect_frag},distanceRGBA:{uniforms:St([fe.common,fe.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ke.distanceRGBA_vert,fragmentShader:ke.distanceRGBA_frag},shadow:{uniforms:St([fe.lights,fe.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:ke.shadow_vert,fragmentShader:ke.shadow_frag}};cn.physical={uniforms:St([cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ne},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ne},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ne},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ne},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ne},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ne},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ne}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag};var wa={r:0,b:0,g:0},ri=new Wt,Ip=new ht;function Pp(i,e,t,n,s,r,a){let o=new Ke(0),l=r===!0?0:1,c,h,u=null,d=0,p=null;function g(S){let v=S.isScene===!0?S.background:null;return v&&v.isTexture&&(v=(S.backgroundBlurriness>0?t:e).get(v)),v}function _(S){let v=!1,A=g(S);A===null?f(o,l):A&&A.isColor&&(f(A,1),v=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(S,v){let A=g(v);A&&(A.isCubeTexture||A.mapping===Es)?(h===void 0&&(h=new dt(new tn(1,1,1),new ft({name:"BackgroundCubeMaterial",uniforms:si(cn.backgroundCube.uniforms),vertexShader:cn.backgroundCube.vertexShader,fragmentShader:cn.backgroundCube.fragmentShader,side:wt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,R,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ri.copy(v.backgroundRotation),ri.x*=-1,ri.y*=-1,ri.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(ri.y*=-1,ri.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Ip.makeRotationFromEuler(ri)),h.material.toneMapped=qe.getTransfer(A.colorSpace)!==$e,(u!==A||d!==A.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=A,d=A.version,p=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new dt(new yn(2,2),new ft({name:"BackgroundMaterial",uniforms:si(cn.background.uniforms),vertexShader:cn.background.vertexShader,fragmentShader:cn.background.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=qe.getTransfer(A.colorSpace)!==$e,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||d!==A.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=A,d=A.version,p=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function f(S,v){S.getRGB(wa,Bo(i)),n.buffers.color.setClear(wa.r,wa.g,wa.b,v,a)}function T(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,v=1){o.set(S),l=v,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,f(o,l)},render:_,addToRenderList:m,dispose:T}}function Up(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(M,I,B,O,z){let H=!1,W=u(O,B,I);r!==W&&(r=W,c(r.object)),H=p(M,O,B,z),H&&g(M,O,B,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,v(M,I,B,O),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,I,B){let O=B.wireframe===!0,z=n[M.id];z===void 0&&(z={},n[M.id]=z);let H=z[I.id];H===void 0&&(H={},z[I.id]=H);let W=H[O];return W===void 0&&(W=d(l()),H[O]=W),W}function d(M){let I=[],B=[],O=[];for(let z=0;z<t;z++)I[z]=0,B[z]=0,O[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:B,attributeDivisors:O,object:M,attributes:{},index:null}}function p(M,I,B,O){let z=r.attributes,H=I.attributes,W=0,te=B.getAttributes();for(let X in te)if(te[X].location>=0){let _e=z[X],ye=H[X];if(ye===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(ye=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(ye=M.instanceColor)),_e===void 0||_e.attribute!==ye||ye&&_e.data!==ye.data)return!0;W++}return r.attributesNum!==W||r.index!==O}function g(M,I,B,O){let z={},H=I.attributes,W=0,te=B.getAttributes();for(let X in te)if(te[X].location>=0){let _e=H[X];_e===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(_e=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(_e=M.instanceColor));let ye={};ye.attribute=_e,_e&&_e.data&&(ye.data=_e.data),z[X]=ye,W++}r.attributes=z,r.attributesNum=W,r.index=O}function _(){let M=r.newAttributes;for(let I=0,B=M.length;I<B;I++)M[I]=0}function m(M){f(M,0)}function f(M,I){let B=r.newAttributes,O=r.enabledAttributes,z=r.attributeDivisors;B[M]=1,O[M]===0&&(i.enableVertexAttribArray(M),O[M]=1),z[M]!==I&&(i.vertexAttribDivisor(M,I),z[M]=I)}function T(){let M=r.newAttributes,I=r.enabledAttributes;for(let B=0,O=I.length;B<O;B++)I[B]!==M[B]&&(i.disableVertexAttribArray(B),I[B]=0)}function S(M,I,B,O,z,H,W){W===!0?i.vertexAttribIPointer(M,I,B,z,H):i.vertexAttribPointer(M,I,B,O,z,H)}function v(M,I,B,O){_();let z=O.attributes,H=B.getAttributes(),W=I.defaultAttributeValues;for(let te in H){let X=H[te];if(X.location>=0){let he=z[te];if(he===void 0&&(te==="instanceMatrix"&&M.instanceMatrix&&(he=M.instanceMatrix),te==="instanceColor"&&M.instanceColor&&(he=M.instanceColor)),he!==void 0){let _e=he.normalized,ye=he.itemSize,Ve=e.get(he);if(Ve===void 0)continue;let Xe=Ve.buffer,je=Ve.type,Ye=Ve.bytesPerElement,q=je===i.INT||je===i.UNSIGNED_INT||he.gpuType===Yr;if(he.isInterleavedBufferAttribute){let ee=he.data,ve=ee.stride,Re=he.offset;if(ee.isInstancedInterleavedBuffer){for(let be=0;be<X.locationSize;be++)f(X.location+be,ee.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let be=0;be<X.locationSize;be++)m(X.location+be);i.bindBuffer(i.ARRAY_BUFFER,Xe);for(let be=0;be<X.locationSize;be++)S(X.location+be,ye/X.locationSize,je,_e,ve*Ye,(Re+ye/X.locationSize*be)*Ye,q)}else{if(he.isInstancedBufferAttribute){for(let ee=0;ee<X.locationSize;ee++)f(X.location+ee,he.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let ee=0;ee<X.locationSize;ee++)m(X.location+ee);i.bindBuffer(i.ARRAY_BUFFER,Xe);for(let ee=0;ee<X.locationSize;ee++)S(X.location+ee,ye/X.locationSize,je,_e,ye*Ye,ye/X.locationSize*ee*Ye,q)}}else if(W!==void 0){let _e=W[te];if(_e!==void 0)switch(_e.length){case 2:i.vertexAttrib2fv(X.location,_e);break;case 3:i.vertexAttrib3fv(X.location,_e);break;case 4:i.vertexAttrib4fv(X.location,_e);break;default:i.vertexAttrib1fv(X.location,_e)}}}}T()}function A(){D();for(let M in n){let I=n[M];for(let B in I){let O=I[B];for(let z in O)h(O[z].object),delete O[z];delete I[B]}delete n[M]}}function w(M){if(n[M.id]===void 0)return;let I=n[M.id];for(let B in I){let O=I[B];for(let z in O)h(O[z].object),delete O[z];delete I[B]}delete n[M.id]}function R(M){for(let I in n){let B=n[I];if(B[M.id]===void 0)continue;let O=B[M.id];for(let z in O)h(O[z].object),delete O[z];delete B[M.id]}}function D(){b(),a=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:b,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:m,disableUnusedAttributes:T}}function Dp(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];t.update(p,n,1)}function l(c,h,u,d){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Lp(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==Gt&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let D=R===Fi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==an&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==on&&!D)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:T,maxVaryings:S,maxFragmentUniforms:v,vertexTextures:A,maxSamples:w}}function Np(i){let e=this,t=null,n=0,s=!1,r=!1,a=new en,o=new Ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,f=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let T=r?0:n,S=T*4,v=f.clippingState||null;l.value=v,v=h(g,d,S,p);for(let A=0;A!==S;++A)v[A]=t[A];f.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,p,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let f=p+_*4,T=d.matrixWorldInverse;o.getNormalMatrix(T),(m===null||m.length<f)&&(m=new Float32Array(f));for(let S=0,v=p;S!==_;++S,v+=4)a.copy(u[S]).applyMatrix4(T,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function Fp(i){let e=new WeakMap;function t(a,o){return o===Hr?a.mapping=ti:o===Gr&&(a.mapping=ni),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Hr||o===Gr)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new _r(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var zi=4,Dl=[.125,.215,.35,.446,.526,.582],ci=20,Wo=new Lr,Ll=new Ke,Ho=null,Go=0,Xo=0,Yo=!1,oi=(1+Math.sqrt(5))/2,Vi=1/oi,Nl=[new U(-oi,Vi,0),new U(oi,Vi,0),new U(-Vi,0,oi),new U(Vi,0,oi),new U(0,oi,-Vi),new U(0,oi,Vi),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],Bp=new U,Ra=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Bp}=r;Ho=this._renderer.getRenderTarget(),Go=this._renderer.getActiveCubeFace(),Xo=this._renderer.getActiveMipmapLevel(),Yo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ol(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ho,Go,Xo),this._renderer.xr.enabled=Yo,e.scissorTest=!1,Aa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ti||e.mapping===ni?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ho=this._renderer.getRenderTarget(),Go=this._renderer.getActiveCubeFace(),Xo=this._renderer.getActiveMipmapLevel(),Yo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Nt,minFilter:Nt,generateMipmaps:!1,type:Fi,format:Gt,colorSpace:Kn,depthBuffer:!1},s=Fl(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Fl(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Op(r)),this._blurMaterial=Vp(r,e,t)}return s}_compileMaterial(e){let t=new dt(this._lodPlanes[0],e);this._renderer.compile(t,Wo)}_sceneToCubeUV(e,t,n,s,r){let l=new Mt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(Ll),u.toneMapping=Sn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let _=new rs({name:"PMREM.Background",side:wt,depthWrite:!1,depthTest:!1}),m=new dt(new tn,_),f=!1,T=e.background;T?T.isColor&&(_.color.copy(T),e.background=null,f=!0):(_.color.copy(Ll),f=!0);for(let S=0;S<6;S++){let v=S%3;v===0?(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[S],r.y,r.z)):v===1?(l.up.set(0,0,c[S]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[S],r.z)):(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[S]));let A=this._cubeSize;Aa(s,v*A,S>2?A:0,A,A),u.setRenderTarget(s),f&&u.render(m,l),u.render(e,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=p,u.autoClear=d,e.background=T}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===ti||e.mapping===ni;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ol()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bl());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new dt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Aa(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Wo)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Nl[(s-r-1)%Nl.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new dt(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*ci-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):ci;m>ci&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ci}`);let f=[],T=0;for(let R=0;R<ci;++R){let D=R/_,b=Math.exp(-D*D/2);f.push(b),R===0?T+=b:R<m&&(T+=2*b)}for(let R=0;R<f.length;R++)f[R]=f[R]/T;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:S}=this;d.dTheta.value=g,d.mipInt.value=S-n;let v=this._sizeLods[s],A=3*v*(s>S-zi?s-S+zi:0),w=4*(this._cubeSize-v);Aa(t,A,w,3*v,2*v),l.setRenderTarget(t),l.render(u,Wo)}};function Op(i){let e=[],t=[],n=[],s=i,r=i-zi+1+Dl.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-zi?l=Dl[a-i+zi-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,_=3,m=2,f=1,T=new Float32Array(_*g*p),S=new Float32Array(m*g*p),v=new Float32Array(f*g*p);for(let w=0;w<p;w++){let R=w%3*2/3-1,D=w>2?0:-1,b=[R,D,0,R+2/3,D,0,R+2/3,D+1,0,R,D,0,R+2/3,D+1,0,R,D+1,0];T.set(b,_*g*w),S.set(d,m*g*w);let M=[w,w,w,w,w,w];v.set(M,f*g*w)}let A=new Et;A.setAttribute("position",new Lt(T,_)),A.setAttribute("uv",new Lt(S,m)),A.setAttribute("faceIndex",new Lt(v,f)),e.push(A),s>zi&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Fl(i,e,t){let n=new Ft(i,e,t);return n.texture.mapping=Es,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Aa(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Vp(i,e,t){let n=new Float32Array(ci),s=new U(0,1,0);return new ft({name:"SphericalGaussianBlur",defines:{n:ci,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:nc(),fragmentShader:`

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
		`,blending:Mn,depthTest:!1,depthWrite:!1})}function Bl(){return new ft({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:nc(),fragmentShader:`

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
		`,blending:Mn,depthTest:!1,depthWrite:!1})}function Ol(){return new ft({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:nc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Mn,depthTest:!1,depthWrite:!1})}function nc(){return`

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
	`}function zp(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Hr||l===Gr,h=l===ti||l===ni;if(c||h){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new Ra(i)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new Ra(i)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function kp(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&wi("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Wp(i,e,t,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete s[d.id];let p=r.get(d);p&&(e.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let p in d)e.update(d[p],i.ARRAY_BUFFER)}function c(u){let d=[],p=u.index,g=u.attributes.position,_=0;if(p!==null){let T=p.array;_=p.version;for(let S=0,v=T.length;S<v;S+=3){let A=T[S+0],w=T[S+1],R=T[S+2];d.push(A,w,w,R,R,A)}}else if(g!==void 0){let T=g.array;_=g.version;for(let S=0,v=T.length/3-1;S<v;S+=3){let A=S+0,w=S+1,R=S+2;d.push(A,w,w,R,R,A)}}else return;let m=new(Fo(d)?os:as)(d,1);m.version=_;let f=r.get(u);f&&e.remove(f),r.set(u,m)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Hp(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,p){i.drawElements(n,p,r,d*a),t.update(p,n,1)}function c(d,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,d*a,g),t.update(p,n,g))}function h(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,n,1)}function u(d,p,g,_){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)c(d[f]/a,p[f],_[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,_,0,g);let f=0;for(let T=0;T<g;T++)f+=p[T]*_[T];t.update(f,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Gp(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Xp(i,e,t){let n=new WeakMap,s=new ut;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let b=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],T=o.morphAttributes.color||[],S=0;p===!0&&(S=1),g===!0&&(S=2),_===!0&&(S=3);let v=o.attributes.position.count*S,A=1;v>e.maxTextureSize&&(A=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let w=new Float32Array(v*A*4*u),R=new is(w,v,A,u);R.type=on,R.needsUpdate=!0;let D=S*4;for(let M=0;M<u;M++){let I=m[M],B=f[M],O=T[M],z=v*A*4*M;for(let H=0;H<I.count;H++){let W=H*D;p===!0&&(s.fromBufferAttribute(I,H),w[z+W+0]=s.x,w[z+W+1]=s.y,w[z+W+2]=s.z,w[z+W+3]=0),g===!0&&(s.fromBufferAttribute(B,H),w[z+W+4]=s.x,w[z+W+5]=s.y,w[z+W+6]=s.z,w[z+W+7]=0),_===!0&&(s.fromBufferAttribute(O,H),w[z+W+8]=s.x,w[z+W+9]=s.y,w[z+W+10]=s.z,w[z+W+11]=O.itemSize===4?s.w:1)}}d={count:u,texture:R,size:new de(v,A)},n.set(o,d),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Yp(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var ih=new xt,Vl=new ds(1,1),sh=new is,rh=new pr,ah=new ls,zl=[],kl=[],Wl=new Float32Array(16),Hl=new Float32Array(9),Gl=new Float32Array(4);function Wi(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=zl[s];if(r===void 0&&(r=new Float32Array(s),zl[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function mt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function gt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Pa(i,e){let t=kl[e];t===void 0&&(t=new Int32Array(e),kl[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function qp(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Zp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mt(t,e))return;i.uniform2fv(this.addr,e),gt(t,e)}}function Kp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(mt(t,e))return;i.uniform3fv(this.addr,e),gt(t,e)}}function Jp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mt(t,e))return;i.uniform4fv(this.addr,e),gt(t,e)}}function jp(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(mt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),gt(t,e)}else{if(mt(t,n))return;Gl.set(n),i.uniformMatrix2fv(this.addr,!1,Gl),gt(t,n)}}function $p(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(mt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),gt(t,e)}else{if(mt(t,n))return;Hl.set(n),i.uniformMatrix3fv(this.addr,!1,Hl),gt(t,n)}}function Qp(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(mt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),gt(t,e)}else{if(mt(t,n))return;Wl.set(n),i.uniformMatrix4fv(this.addr,!1,Wl),gt(t,n)}}function em(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function tm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mt(t,e))return;i.uniform2iv(this.addr,e),gt(t,e)}}function nm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mt(t,e))return;i.uniform3iv(this.addr,e),gt(t,e)}}function im(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mt(t,e))return;i.uniform4iv(this.addr,e),gt(t,e)}}function sm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function rm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mt(t,e))return;i.uniform2uiv(this.addr,e),gt(t,e)}}function am(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mt(t,e))return;i.uniform3uiv(this.addr,e),gt(t,e)}}function om(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mt(t,e))return;i.uniform4uiv(this.addr,e),gt(t,e)}}function cm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Vl.compareFunction=Do,r=Vl):r=ih,t.setTexture2D(e||r,s)}function lm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||rh,s)}function hm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||ah,s)}function um(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||sh,s)}function dm(i){switch(i){case 5126:return qp;case 35664:return Zp;case 35665:return Kp;case 35666:return Jp;case 35674:return jp;case 35675:return $p;case 35676:return Qp;case 5124:case 35670:return em;case 35667:case 35671:return tm;case 35668:case 35672:return nm;case 35669:case 35673:return im;case 5125:return sm;case 36294:return rm;case 36295:return am;case 36296:return om;case 35678:case 36198:case 36298:case 36306:case 35682:return cm;case 35679:case 36299:case 36307:return lm;case 35680:case 36300:case 36308:case 36293:return hm;case 36289:case 36303:case 36311:case 36292:return um}}function fm(i,e){i.uniform1fv(this.addr,e)}function pm(i,e){let t=Wi(e,this.size,2);i.uniform2fv(this.addr,t)}function mm(i,e){let t=Wi(e,this.size,3);i.uniform3fv(this.addr,t)}function gm(i,e){let t=Wi(e,this.size,4);i.uniform4fv(this.addr,t)}function _m(i,e){let t=Wi(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function xm(i,e){let t=Wi(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function vm(i,e){let t=Wi(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ym(i,e){i.uniform1iv(this.addr,e)}function Mm(i,e){i.uniform2iv(this.addr,e)}function Sm(i,e){i.uniform3iv(this.addr,e)}function bm(i,e){i.uniform4iv(this.addr,e)}function Tm(i,e){i.uniform1uiv(this.addr,e)}function Em(i,e){i.uniform2uiv(this.addr,e)}function wm(i,e){i.uniform3uiv(this.addr,e)}function Am(i,e){i.uniform4uiv(this.addr,e)}function Cm(i,e,t){let n=this.cache,s=e.length,r=Pa(t,s);mt(n,r)||(i.uniform1iv(this.addr,r),gt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||ih,r[a])}function Rm(i,e,t){let n=this.cache,s=e.length,r=Pa(t,s);mt(n,r)||(i.uniform1iv(this.addr,r),gt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||rh,r[a])}function Im(i,e,t){let n=this.cache,s=e.length,r=Pa(t,s);mt(n,r)||(i.uniform1iv(this.addr,r),gt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||ah,r[a])}function Pm(i,e,t){let n=this.cache,s=e.length,r=Pa(t,s);mt(n,r)||(i.uniform1iv(this.addr,r),gt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||sh,r[a])}function Um(i){switch(i){case 5126:return fm;case 35664:return pm;case 35665:return mm;case 35666:return gm;case 35674:return _m;case 35675:return xm;case 35676:return vm;case 5124:case 35670:return ym;case 35667:case 35671:return Mm;case 35668:case 35672:return Sm;case 35669:case 35673:return bm;case 5125:return Tm;case 36294:return Em;case 36295:return wm;case 36296:return Am;case 35678:case 36198:case 36298:case 36306:case 35682:return Cm;case 35679:case 36299:case 36307:return Rm;case 35680:case 36300:case 36308:case 36293:return Im;case 36289:case 36303:case 36311:case 36292:return Pm}}var Zo=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=dm(t.type)}},Ko=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Um(t.type)}},Jo=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},qo=/(\w+)(\])?(\[|\.)?/g;function Xl(i,e){i.seq.push(e),i.map[e.id]=e}function Dm(i,e,t){let n=i.name,s=n.length;for(qo.lastIndex=0;;){let r=qo.exec(n),a=qo.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Xl(t,c===void 0?new Zo(o,i,e):new Ko(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Jo(o),Xl(t,u)),t=u}}}var ki=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Dm(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Yl(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Lm=37297,Nm=0;function Fm(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var ql=new Ne;function Bm(i){qe._getMatrix(ql,qe.workingColorSpace,i);let e=`mat3( ${ql.elements.map(t=>t.toFixed(4))} )`;switch(qe.getTransfer(i)){case es:return[e,"LinearTransferOETF"];case $e:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Zl(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Fm(i.getShaderSource(e),o)}else return r}function Om(i,e){let t=Bm(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Vm(i,e){let t;switch(e){case rl:t="Linear";break;case al:t="Reinhard";break;case ol:t="Cineon";break;case cl:t="ACESFilmic";break;case hl:t="AgX";break;case ul:t="Neutral";break;case ll:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ca=new U;function zm(){qe.getLuminanceCoefficients(Ca);let i=Ca.x.toFixed(4),e=Ca.y.toFixed(4),t=Ca.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function km(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Us).join(`
`)}function Wm(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Hm(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Us(i){return i!==""}function Kl(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Jl(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Gm=/^[ \t]*#include +<([\w\d./]+)>/gm;function jo(i){return i.replace(Gm,Ym)}var Xm=new Map;function Ym(i,e){let t=ke[e];if(t===void 0){let n=Xm.get(e);if(n!==void 0)t=ke[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return jo(t)}var qm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jl(i){return i.replace(qm,Zm)}function Zm(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function $l(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Km(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===yo?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Oc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===sn&&(e="SHADOWMAP_TYPE_VSM"),e}function Jm(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ti:case ni:e="ENVMAP_TYPE_CUBE";break;case Es:e="ENVMAP_TYPE_CUBE_UV";break}return e}function jm(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ni:e="ENVMAP_MODE_REFRACTION";break}return e}function $m(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case To:e="ENVMAP_BLENDING_MULTIPLY";break;case il:e="ENVMAP_BLENDING_MIX";break;case sl:e="ENVMAP_BLENDING_ADD";break}return e}function Qm(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function eg(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Km(t),c=Jm(t),h=jm(t),u=$m(t),d=Qm(t),p=km(t),g=Wm(r),_=s.createProgram(),m,f,T=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Us).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Us).join(`
`),f.length>0&&(f+=`
`)):(m=[$l(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Us).join(`
`),f=[$l(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Sn?"#define TONE_MAPPING":"",t.toneMapping!==Sn?ke.tonemapping_pars_fragment:"",t.toneMapping!==Sn?Vm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ke.colorspace_pars_fragment,Om("linearToOutputTexel",t.outputColorSpace),zm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Us).join(`
`)),a=jo(a),a=Kl(a,t),a=Jl(a,t),o=jo(o),o=Kl(o,t),o=Jl(o,t),a=jl(a),o=jl(o),t.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===Lo?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Lo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let S=T+m+a,v=T+f+o,A=Yl(s,s.VERTEX_SHADER,S),w=Yl(s,s.FRAGMENT_SHADER,v);s.attachShader(_,A),s.attachShader(_,w),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function R(I){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(_)||"",O=s.getShaderInfoLog(A)||"",z=s.getShaderInfoLog(w)||"",H=B.trim(),W=O.trim(),te=z.trim(),X=!0,he=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,A,w);else{let _e=Zl(s,A,"vertex"),ye=Zl(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+H+`
`+_e+`
`+ye)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(W===""||te==="")&&(he=!1);he&&(I.diagnostics={runnable:X,programLog:H,vertexShader:{log:W,prefix:m},fragmentShader:{log:te,prefix:f}})}s.deleteShader(A),s.deleteShader(w),D=new ki(s,_),b=Hm(s,_)}let D;this.getUniforms=function(){return D===void 0&&R(this),D};let b;this.getAttributes=function(){return b===void 0&&R(this),b};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(_,Lm)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Nm++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=w,this}var tg=0,$o=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Qo(e),t.set(e,n)),n}},Qo=class{constructor(e){this.id=tg++,this.code=e,this.usedTimes=0}};function ng(i,e,t,n,s,r,a){let o=new ss,l=new $o,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,M,I,B,O){let z=B.fog,H=O.geometry,W=b.isMeshStandardMaterial?B.environment:null,te=(b.isMeshStandardMaterial?t:e).get(b.envMap||W),X=te&&te.mapping===Es?te.image.height:null,he=g[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let _e=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ye=_e!==void 0?_e.length:0,Ve=0;H.morphAttributes.position!==void 0&&(Ve=1),H.morphAttributes.normal!==void 0&&(Ve=2),H.morphAttributes.color!==void 0&&(Ve=3);let Xe,je,Ye,q;if(he){let Je=cn[he];Xe=Je.vertexShader,je=Je.fragmentShader}else Xe=b.vertexShader,je=b.fragmentShader,l.update(b),Ye=l.getVertexShaderID(b),q=l.getFragmentShaderID(b);let ee=i.getRenderTarget(),ve=i.state.buffers.depth.getReversed(),Re=O.isInstancedMesh===!0,be=O.isBatchedMesh===!0,He=!!b.map,nt=!!b.matcap,C=!!te,Q=!!b.aoMap,J=!!b.lightMap,K=!!b.bumpMap,Z=!!b.normalMap,ce=!!b.displacementMap,ne=!!b.emissiveMap,le=!!b.metalnessMap,Be=!!b.roughnessMap,Fe=b.anisotropy>0,E=b.clearcoat>0,x=b.dispersion>0,F=b.iridescence>0,G=b.sheen>0,$=b.transmission>0,Y=Fe&&!!b.anisotropyMap,Ae=E&&!!b.clearcoatMap,oe=E&&!!b.clearcoatNormalMap,Te=E&&!!b.clearcoatRoughnessMap,Ee=F&&!!b.iridescenceMap,ie=F&&!!b.iridescenceThicknessMap,ge=G&&!!b.sheenColorMap,De=G&&!!b.sheenRoughnessMap,Ce=!!b.specularMap,pe=!!b.specularColorMap,ze=!!b.specularIntensityMap,P=$&&!!b.transmissionMap,ae=$&&!!b.thicknessMap,ue=!!b.gradientMap,Me=!!b.alphaMap,se=b.alphaTest>0,j=!!b.alphaHash,we=!!b.extensions,Oe=Sn;b.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(Oe=i.toneMapping);let it={shaderID:he,shaderType:b.type,shaderName:b.name,vertexShader:Xe,fragmentShader:je,defines:b.defines,customVertexShaderID:Ye,customFragmentShaderID:q,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:be,batchingColor:be&&O._colorsTexture!==null,instancing:Re,instancingColor:Re&&O.instanceColor!==null,instancingMorph:Re&&O.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ee===null?i.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:Kn,alphaToCoverage:!!b.alphaToCoverage,map:He,matcap:nt,envMap:C,envMapMode:C&&te.mapping,envMapCubeUVHeight:X,aoMap:Q,lightMap:J,bumpMap:K,normalMap:Z,displacementMap:d&&ce,emissiveMap:ne,normalMapObjectSpace:Z&&b.normalMapType===gl,normalMapTangentSpace:Z&&b.normalMapType===ml,metalnessMap:le,roughnessMap:Be,anisotropy:Fe,anisotropyMap:Y,clearcoat:E,clearcoatMap:Ae,clearcoatNormalMap:oe,clearcoatRoughnessMap:Te,dispersion:x,iridescence:F,iridescenceMap:Ee,iridescenceThicknessMap:ie,sheen:G,sheenColorMap:ge,sheenRoughnessMap:De,specularMap:Ce,specularColorMap:pe,specularIntensityMap:ze,transmission:$,transmissionMap:P,thicknessMap:ae,gradientMap:ue,opaque:b.transparent===!1&&b.blending===qn&&b.alphaToCoverage===!1,alphaMap:Me,alphaTest:se,alphaHash:j,combine:b.combine,mapUv:He&&_(b.map.channel),aoMapUv:Q&&_(b.aoMap.channel),lightMapUv:J&&_(b.lightMap.channel),bumpMapUv:K&&_(b.bumpMap.channel),normalMapUv:Z&&_(b.normalMap.channel),displacementMapUv:ce&&_(b.displacementMap.channel),emissiveMapUv:ne&&_(b.emissiveMap.channel),metalnessMapUv:le&&_(b.metalnessMap.channel),roughnessMapUv:Be&&_(b.roughnessMap.channel),anisotropyMapUv:Y&&_(b.anisotropyMap.channel),clearcoatMapUv:Ae&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:oe&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ee&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:De&&_(b.sheenRoughnessMap.channel),specularMapUv:Ce&&_(b.specularMap.channel),specularColorMapUv:pe&&_(b.specularColorMap.channel),specularIntensityMapUv:ze&&_(b.specularIntensityMap.channel),transmissionMapUv:P&&_(b.transmissionMap.channel),thicknessMapUv:ae&&_(b.thicknessMap.channel),alphaMapUv:Me&&_(b.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Z||Fe),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!H.attributes.uv&&(He||Me),fog:!!z,useFog:b.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ve,skinning:O.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:ye,morphTextureStride:Ve,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Oe,decodeVideoTexture:He&&b.map.isVideoTexture===!0&&qe.getTransfer(b.map.colorSpace)===$e,decodeVideoTextureEmissive:ne&&b.emissiveMap.isVideoTexture===!0&&qe.getTransfer(b.emissiveMap.colorSpace)===$e,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===rn,flipSided:b.side===wt,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:we&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(we&&b.extensions.multiDraw===!0||be)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return it.vertexUv1s=c.has(1),it.vertexUv2s=c.has(2),it.vertexUv3s=c.has(3),c.clear(),it}function f(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let I in b.defines)M.push(I),M.push(b.defines[I]);return b.isRawShaderMaterial===!1&&(T(M,b),S(M,b),M.push(i.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function T(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function S(b,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),M.gradientMap&&o.enable(22),b.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),b.push(o.mask)}function v(b){let M=g[b.type],I;if(M){let B=cn[M];I=Al.clone(B.uniforms)}else I=b.uniforms;return I}function A(b,M){let I;for(let B=0,O=h.length;B<O;B++){let z=h[B];if(z.cacheKey===M){I=z,++I.usedTimes;break}}return I===void 0&&(I=new eg(i,M,b,r),h.push(I)),I}function w(b){if(--b.usedTimes===0){let M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function R(b){l.remove(b)}function D(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:v,acquireProgram:A,releaseProgram:w,releaseShaderCache:R,programs:h,dispose:D}}function ig(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function sg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Ql(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function eh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,d,p,g,_,m){let f=i[e];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[e]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=_,f.group=m),e++,f}function o(u,d,p,g,_,m){let f=a(u,d,p,g,_,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):t.push(f)}function l(u,d,p,g,_,m){let f=a(u,d,p,g,_,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):t.unshift(f)}function c(u,d){t.length>1&&t.sort(u||sg),n.length>1&&n.sort(d||Ql),s.length>1&&s.sort(d||Ql)}function h(){for(let u=e,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function rg(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new eh,i.set(n,[a])):s>=r.length?(a=new eh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function ag(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new Ke};break;case"SpotLight":t={position:new U,direction:new U,color:new Ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Ke,groundColor:new Ke};break;case"RectAreaLight":t={color:new Ke,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function og(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var cg=0;function lg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function hg(i){let e=new ag,t=og(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let s=new U,r=new ht,a=new ht;function o(c){let h=0,u=0,d=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let p=0,g=0,_=0,m=0,f=0,T=0,S=0,v=0,A=0,w=0,R=0;c.sort(lg);for(let b=0,M=c.length;b<M;b++){let I=c[b],B=I.color,O=I.intensity,z=I.distance,H=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=B.r*O,u+=B.g*O,d+=B.b*O;else if(I.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(I.sh.coefficients[W],O);R++}else if(I.isDirectionalLight){let W=e.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let te=I.shadow,X=t.get(I);X.shadowIntensity=te.intensity,X.shadowBias=te.bias,X.shadowNormalBias=te.normalBias,X.shadowRadius=te.radius,X.shadowMapSize=te.mapSize,n.directionalShadow[p]=X,n.directionalShadowMap[p]=H,n.directionalShadowMatrix[p]=I.shadow.matrix,T++}n.directional[p]=W,p++}else if(I.isSpotLight){let W=e.get(I);W.position.setFromMatrixPosition(I.matrixWorld),W.color.copy(B).multiplyScalar(O),W.distance=z,W.coneCos=Math.cos(I.angle),W.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),W.decay=I.decay,n.spot[_]=W;let te=I.shadow;if(I.map&&(n.spotLightMap[A]=I.map,A++,te.updateMatrices(I),I.castShadow&&w++),n.spotLightMatrix[_]=te.matrix,I.castShadow){let X=t.get(I);X.shadowIntensity=te.intensity,X.shadowBias=te.bias,X.shadowNormalBias=te.normalBias,X.shadowRadius=te.radius,X.shadowMapSize=te.mapSize,n.spotShadow[_]=X,n.spotShadowMap[_]=H,v++}_++}else if(I.isRectAreaLight){let W=e.get(I);W.color.copy(B).multiplyScalar(O),W.halfWidth.set(I.width*.5,0,0),W.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=W,m++}else if(I.isPointLight){let W=e.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),W.distance=I.distance,W.decay=I.decay,I.castShadow){let te=I.shadow,X=t.get(I);X.shadowIntensity=te.intensity,X.shadowBias=te.bias,X.shadowNormalBias=te.normalBias,X.shadowRadius=te.radius,X.shadowMapSize=te.mapSize,X.shadowCameraNear=te.camera.near,X.shadowCameraFar=te.camera.far,n.pointShadow[g]=X,n.pointShadowMap[g]=H,n.pointShadowMatrix[g]=I.shadow.matrix,S++}n.point[g]=W,g++}else if(I.isHemisphereLight){let W=e.get(I);W.skyColor.copy(I.color).multiplyScalar(O),W.groundColor.copy(I.groundColor).multiplyScalar(O),n.hemi[f]=W,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=fe.LTC_FLOAT_1,n.rectAreaLTC2=fe.LTC_FLOAT_2):(n.rectAreaLTC1=fe.LTC_HALF_1,n.rectAreaLTC2=fe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let D=n.hash;(D.directionalLength!==p||D.pointLength!==g||D.spotLength!==_||D.rectAreaLength!==m||D.hemiLength!==f||D.numDirectionalShadows!==T||D.numPointShadows!==S||D.numSpotShadows!==v||D.numSpotMaps!==A||D.numLightProbes!==R)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=v+A-w,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=R,D.directionalLength=p,D.pointLength=g,D.spotLength=_,D.rectAreaLength=m,D.hemiLength=f,D.numDirectionalShadows=T,D.numPointShadows=S,D.numSpotShadows=v,D.numSpotMaps=A,D.numLightProbes=R,n.version=cg++)}function l(c,h){let u=0,d=0,p=0,g=0,_=0,m=h.matrixWorldInverse;for(let f=0,T=c.length;f<T;f++){let S=c[f];if(S.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(S.isSpotLight){let v=n.spot[p];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),p++}else if(S.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),v.halfWidth.set(S.width*.5,0,0),v.halfHeight.set(0,S.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(S.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),d++}else if(S.isHemisphereLight){let v=n.hemi[_];v.direction.setFromMatrixPosition(S.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:n}}function th(i){let e=new hg(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function ug(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new th(i),e.set(s,[o])):r>=a.length?(o=new th(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var dg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fg=`uniform sampler2D shadow_pass;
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
}`;function pg(i,e,t){let n=new us,s=new de,r=new de,a=new ut,o=new br({depthPacking:pl}),l=new Tr,c={},h=t.maxTextureSize,u={[_n]:wt,[wt]:_n,[rn]:rn},d=new ft({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:dg,fragmentShader:fg}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new Et;g.setAttribute("position",new Lt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new dt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yo;let f=this.type;this.render=function(w,R,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let b=i.getRenderTarget(),M=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Mn),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let O=f!==sn&&this.type===sn,z=f===sn&&this.type!==sn;for(let H=0,W=w.length;H<W;H++){let te=w[H],X=te.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",te,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let he=X.getFrameExtents();if(s.multiply(he),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/he.x),s.x=r.x*he.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/he.y),s.y=r.y*he.y,X.mapSize.y=r.y)),X.map===null||O===!0||z===!0){let ye=this.type!==sn?{minFilter:Ct,magFilter:Ct}:{};X.map!==null&&X.map.dispose(),X.map=new Ft(s.x,s.y,ye),X.map.texture.name=te.name+".shadowMap",X.camera.updateProjectionMatrix()}i.setRenderTarget(X.map),i.clear();let _e=X.getViewportCount();for(let ye=0;ye<_e;ye++){let Ve=X.getViewport(ye);a.set(r.x*Ve.x,r.y*Ve.y,r.x*Ve.z,r.y*Ve.w),B.viewport(a),X.updateMatrices(te,ye),n=X.getFrustum(),v(R,D,X.camera,te,this.type)}X.isPointLightShadow!==!0&&this.type===sn&&T(X,D),X.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(b,M,I)};function T(w,R){let D=e.update(_);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Ft(s.x,s.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(R,null,D,d,_,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(R,null,D,p,_,null)}function S(w,R,D,b){let M=null,I=D.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)M=I;else if(M=D.isPointLight===!0?l:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let B=M.uuid,O=R.uuid,z=c[B];z===void 0&&(z={},c[B]=z);let H=z[O];H===void 0&&(H=M.clone(),z[O]=H,R.addEventListener("dispose",A)),M=H}if(M.visible=R.visible,M.wireframe=R.wireframe,b===sn?M.side=R.shadowSide!==null?R.shadowSide:R.side:M.side=R.shadowSide!==null?R.shadowSide:u[R.side],M.alphaMap=R.alphaMap,M.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,M.map=R.map,M.clipShadows=R.clipShadows,M.clippingPlanes=R.clippingPlanes,M.clipIntersection=R.clipIntersection,M.displacementMap=R.displacementMap,M.displacementScale=R.displacementScale,M.displacementBias=R.displacementBias,M.wireframeLinewidth=R.wireframeLinewidth,M.linewidth=R.linewidth,D.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let B=i.properties.get(M);B.light=D}return M}function v(w,R,D,b,M){if(w.visible===!1)return;if(w.layers.test(R.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===sn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,w.matrixWorld);let O=e.update(w),z=w.material;if(Array.isArray(z)){let H=O.groups;for(let W=0,te=H.length;W<te;W++){let X=H[W],he=z[X.materialIndex];if(he&&he.visible){let _e=S(w,he,b,M);w.onBeforeShadow(i,w,R,D,O,_e,X),i.renderBufferDirect(D,null,O,_e,w,X),w.onAfterShadow(i,w,R,D,O,_e,X)}}}else if(z.visible){let H=S(w,z,b,M);w.onBeforeShadow(i,w,R,D,O,H,null),i.renderBufferDirect(D,null,O,H,w,null),w.onAfterShadow(i,w,R,D,O,H,null)}}let B=w.children;for(let O=0,z=B.length;O<z;O++)v(B[O],R,D,b,M)}function A(w){w.target.removeEventListener("dispose",A);for(let D in c){let b=c[D],M=w.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var mg={[Fr]:Br,[Or]:kr,[Vr]:Wr,[Zn]:zr,[Br]:Fr,[kr]:Or,[Wr]:Vr,[zr]:Zn};function gg(i,e){function t(){let P=!1,ae=new ut,ue=null,Me=new ut(0,0,0,0);return{setMask:function(se){ue!==se&&!P&&(i.colorMask(se,se,se,se),ue=se)},setLocked:function(se){P=se},setClear:function(se,j,we,Oe,it){it===!0&&(se*=Oe,j*=Oe,we*=Oe),ae.set(se,j,we,Oe),Me.equals(ae)===!1&&(i.clearColor(se,j,we,Oe),Me.copy(ae))},reset:function(){P=!1,ue=null,Me.set(-1,0,0,0)}}}function n(){let P=!1,ae=!1,ue=null,Me=null,se=null;return{setReversed:function(j){if(ae!==j){let we=e.get("EXT_clip_control");j?we.clipControlEXT(we.LOWER_LEFT_EXT,we.ZERO_TO_ONE_EXT):we.clipControlEXT(we.LOWER_LEFT_EXT,we.NEGATIVE_ONE_TO_ONE_EXT),ae=j;let Oe=se;se=null,this.setClear(Oe)}},getReversed:function(){return ae},setTest:function(j){j?ee(i.DEPTH_TEST):ve(i.DEPTH_TEST)},setMask:function(j){ue!==j&&!P&&(i.depthMask(j),ue=j)},setFunc:function(j){if(ae&&(j=mg[j]),Me!==j){switch(j){case Fr:i.depthFunc(i.NEVER);break;case Br:i.depthFunc(i.ALWAYS);break;case Or:i.depthFunc(i.LESS);break;case Zn:i.depthFunc(i.LEQUAL);break;case Vr:i.depthFunc(i.EQUAL);break;case zr:i.depthFunc(i.GEQUAL);break;case kr:i.depthFunc(i.GREATER);break;case Wr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Me=j}},setLocked:function(j){P=j},setClear:function(j){se!==j&&(ae&&(j=1-j),i.clearDepth(j),se=j)},reset:function(){P=!1,ue=null,Me=null,se=null,ae=!1}}}function s(){let P=!1,ae=null,ue=null,Me=null,se=null,j=null,we=null,Oe=null,it=null;return{setTest:function(Je){P||(Je?ee(i.STENCIL_TEST):ve(i.STENCIL_TEST))},setMask:function(Je){ae!==Je&&!P&&(i.stencilMask(Je),ae=Je)},setFunc:function(Je,hn,Qt){(ue!==Je||Me!==hn||se!==Qt)&&(i.stencilFunc(Je,hn,Qt),ue=Je,Me=hn,se=Qt)},setOp:function(Je,hn,Qt){(j!==Je||we!==hn||Oe!==Qt)&&(i.stencilOp(Je,hn,Qt),j=Je,we=hn,Oe=Qt)},setLocked:function(Je){P=Je},setClear:function(Je){it!==Je&&(i.clearStencil(Je),it=Je)},reset:function(){P=!1,ae=null,ue=null,Me=null,se=null,j=null,we=null,Oe=null,it=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,p=[],g=null,_=!1,m=null,f=null,T=null,S=null,v=null,A=null,w=null,R=new Ke(0,0,0),D=0,b=!1,M=null,I=null,B=null,O=null,z=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,te=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(X)[1]),W=te>=1):X.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),W=te>=2);let he=null,_e={},ye=i.getParameter(i.SCISSOR_BOX),Ve=i.getParameter(i.VIEWPORT),Xe=new ut().fromArray(ye),je=new ut().fromArray(Ve);function Ye(P,ae,ue,Me){let se=new Uint8Array(4),j=i.createTexture();i.bindTexture(P,j),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let we=0;we<ue;we++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(ae,0,i.RGBA,1,1,Me,0,i.RGBA,i.UNSIGNED_BYTE,se):i.texImage2D(ae+we,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,se);return j}let q={};q[i.TEXTURE_2D]=Ye(i.TEXTURE_2D,i.TEXTURE_2D,1),q[i.TEXTURE_CUBE_MAP]=Ye(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[i.TEXTURE_2D_ARRAY]=Ye(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),q[i.TEXTURE_3D]=Ye(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ee(i.DEPTH_TEST),a.setFunc(Zn),K(!1),Z(vo),ee(i.CULL_FACE),Q(Mn);function ee(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function ve(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function Re(P,ae){return u[P]!==ae?(i.bindFramebuffer(P,ae),u[P]=ae,P===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ae),P===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ae),!0):!1}function be(P,ae){let ue=p,Me=!1;if(P){ue=d.get(ae),ue===void 0&&(ue=[],d.set(ae,ue));let se=P.textures;if(ue.length!==se.length||ue[0]!==i.COLOR_ATTACHMENT0){for(let j=0,we=se.length;j<we;j++)ue[j]=i.COLOR_ATTACHMENT0+j;ue.length=se.length,Me=!0}}else ue[0]!==i.BACK&&(ue[0]=i.BACK,Me=!0);Me&&i.drawBuffers(ue)}function He(P){return g!==P?(i.useProgram(P),g=P,!0):!1}let nt={[Dn]:i.FUNC_ADD,[zc]:i.FUNC_SUBTRACT,[kc]:i.FUNC_REVERSE_SUBTRACT};nt[Wc]=i.MIN,nt[Hc]=i.MAX;let C={[Gc]:i.ZERO,[Xc]:i.ONE,[Yc]:i.SRC_COLOR,[or]:i.SRC_ALPHA,[$c]:i.SRC_ALPHA_SATURATE,[Jc]:i.DST_COLOR,[Zc]:i.DST_ALPHA,[qc]:i.ONE_MINUS_SRC_COLOR,[cr]:i.ONE_MINUS_SRC_ALPHA,[jc]:i.ONE_MINUS_DST_COLOR,[Kc]:i.ONE_MINUS_DST_ALPHA,[Qc]:i.CONSTANT_COLOR,[el]:i.ONE_MINUS_CONSTANT_COLOR,[tl]:i.CONSTANT_ALPHA,[nl]:i.ONE_MINUS_CONSTANT_ALPHA};function Q(P,ae,ue,Me,se,j,we,Oe,it,Je){if(P===Mn){_===!0&&(ve(i.BLEND),_=!1);return}if(_===!1&&(ee(i.BLEND),_=!0),P!==Vc){if(P!==m||Je!==b){if((f!==Dn||v!==Dn)&&(i.blendEquation(i.FUNC_ADD),f=Dn,v=Dn),Je)switch(P){case qn:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mo:i.blendFunc(i.ONE,i.ONE);break;case So:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bo:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}else switch(P){case qn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case So:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bo:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}T=null,S=null,A=null,w=null,R.set(0,0,0),D=0,m=P,b=Je}return}se=se||ae,j=j||ue,we=we||Me,(ae!==f||se!==v)&&(i.blendEquationSeparate(nt[ae],nt[se]),f=ae,v=se),(ue!==T||Me!==S||j!==A||we!==w)&&(i.blendFuncSeparate(C[ue],C[Me],C[j],C[we]),T=ue,S=Me,A=j,w=we),(Oe.equals(R)===!1||it!==D)&&(i.blendColor(Oe.r,Oe.g,Oe.b,it),R.copy(Oe),D=it),m=P,b=!1}function J(P,ae){P.side===rn?ve(i.CULL_FACE):ee(i.CULL_FACE);let ue=P.side===wt;ae&&(ue=!ue),K(ue),P.blending===qn&&P.transparent===!1?Q(Mn):Q(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let Me=P.stencilWrite;o.setTest(Me),Me&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),ne(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?ee(i.SAMPLE_ALPHA_TO_COVERAGE):ve(i.SAMPLE_ALPHA_TO_COVERAGE)}function K(P){M!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),M=P)}function Z(P){P!==Fc?(ee(i.CULL_FACE),P!==I&&(P===vo?i.cullFace(i.BACK):P===Bc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ve(i.CULL_FACE),I=P}function ce(P){P!==B&&(W&&i.lineWidth(P),B=P)}function ne(P,ae,ue){P?(ee(i.POLYGON_OFFSET_FILL),(O!==ae||z!==ue)&&(i.polygonOffset(ae,ue),O=ae,z=ue)):ve(i.POLYGON_OFFSET_FILL)}function le(P){P?ee(i.SCISSOR_TEST):ve(i.SCISSOR_TEST)}function Be(P){P===void 0&&(P=i.TEXTURE0+H-1),he!==P&&(i.activeTexture(P),he=P)}function Fe(P,ae,ue){ue===void 0&&(he===null?ue=i.TEXTURE0+H-1:ue=he);let Me=_e[ue];Me===void 0&&(Me={type:void 0,texture:void 0},_e[ue]=Me),(Me.type!==P||Me.texture!==ae)&&(he!==ue&&(i.activeTexture(ue),he=ue),i.bindTexture(P,ae||q[P]),Me.type=P,Me.texture=ae)}function E(){let P=_e[he];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function x(){try{i.compressedTexImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function F(){try{i.compressedTexImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function G(){try{i.texSubImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function $(){try{i.texSubImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Y(){try{i.compressedTexSubImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Ae(){try{i.compressedTexSubImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function oe(){try{i.texStorage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Te(){try{i.texStorage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Ee(){try{i.texImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ie(){try{i.texImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ge(P){Xe.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),Xe.copy(P))}function De(P){je.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),je.copy(P))}function Ce(P,ae){let ue=c.get(ae);ue===void 0&&(ue=new WeakMap,c.set(ae,ue));let Me=ue.get(P);Me===void 0&&(Me=i.getUniformBlockIndex(ae,P.name),ue.set(P,Me))}function pe(P,ae){let Me=c.get(ae).get(P);l.get(ae)!==Me&&(i.uniformBlockBinding(ae,Me,P.__bindingPointIndex),l.set(ae,Me))}function ze(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},he=null,_e={},u={},d=new WeakMap,p=[],g=null,_=!1,m=null,f=null,T=null,S=null,v=null,A=null,w=null,R=new Ke(0,0,0),D=0,b=!1,M=null,I=null,B=null,O=null,z=null,Xe.set(0,0,i.canvas.width,i.canvas.height),je.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ee,disable:ve,bindFramebuffer:Re,drawBuffers:be,useProgram:He,setBlending:Q,setMaterial:J,setFlipSided:K,setCullFace:Z,setLineWidth:ce,setPolygonOffset:ne,setScissorTest:le,activeTexture:Be,bindTexture:Fe,unbindTexture:E,compressedTexImage2D:x,compressedTexImage3D:F,texImage2D:Ee,texImage3D:ie,updateUBOMapping:Ce,uniformBlockBinding:pe,texStorage2D:oe,texStorage3D:Te,texSubImage2D:G,texSubImage3D:$,compressedTexSubImage2D:Y,compressedTexSubImage3D:Ae,scissor:ge,viewport:De,reset:ze}}function _g(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new de,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,x){return p?new OffscreenCanvas(E,x):ns("canvas")}function _(E,x,F){let G=1,$=Fe(E);if(($.width>F||$.height>F)&&(G=F/Math.max($.width,$.height)),G<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let Y=Math.floor(G*$.width),Ae=Math.floor(G*$.height);u===void 0&&(u=g(Y,Ae));let oe=x?g(Y,Ae):u;return oe.width=Y,oe.height=Ae,oe.getContext("2d").drawImage(E,0,0,Y,Ae),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+Y+"x"+Ae+")."),oe}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),E;return E}function m(E){return E.generateMipmaps}function f(E){i.generateMipmap(E)}function T(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(E,x,F,G,$=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let Y=x;if(x===i.RED&&(F===i.FLOAT&&(Y=i.R32F),F===i.HALF_FLOAT&&(Y=i.R16F),F===i.UNSIGNED_BYTE&&(Y=i.R8)),x===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(Y=i.R8UI),F===i.UNSIGNED_SHORT&&(Y=i.R16UI),F===i.UNSIGNED_INT&&(Y=i.R32UI),F===i.BYTE&&(Y=i.R8I),F===i.SHORT&&(Y=i.R16I),F===i.INT&&(Y=i.R32I)),x===i.RG&&(F===i.FLOAT&&(Y=i.RG32F),F===i.HALF_FLOAT&&(Y=i.RG16F),F===i.UNSIGNED_BYTE&&(Y=i.RG8)),x===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(Y=i.RG8UI),F===i.UNSIGNED_SHORT&&(Y=i.RG16UI),F===i.UNSIGNED_INT&&(Y=i.RG32UI),F===i.BYTE&&(Y=i.RG8I),F===i.SHORT&&(Y=i.RG16I),F===i.INT&&(Y=i.RG32I)),x===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),F===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),F===i.UNSIGNED_INT&&(Y=i.RGB32UI),F===i.BYTE&&(Y=i.RGB8I),F===i.SHORT&&(Y=i.RGB16I),F===i.INT&&(Y=i.RGB32I)),x===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),F===i.UNSIGNED_INT&&(Y=i.RGBA32UI),F===i.BYTE&&(Y=i.RGBA8I),F===i.SHORT&&(Y=i.RGBA16I),F===i.INT&&(Y=i.RGBA32I)),x===i.RGB&&(F===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),x===i.RGBA){let Ae=$?es:qe.getTransfer(G);F===i.FLOAT&&(Y=i.RGBA32F),F===i.HALF_FLOAT&&(Y=i.RGBA16F),F===i.UNSIGNED_BYTE&&(Y=Ae===$e?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function v(E,x){let F;return E?x===null||x===Bn||x===Bi?F=i.DEPTH24_STENCIL8:x===on?F=i.DEPTH32F_STENCIL8:x===Ni&&(F=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Bn||x===Bi?F=i.DEPTH_COMPONENT24:x===on?F=i.DEPTH_COMPONENT32F:x===Ni&&(F=i.DEPTH_COMPONENT16),F}function A(E,x){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==Ct&&E.minFilter!==Nt?Math.log2(Math.max(x.width,x.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?x.mipmaps.length:1}function w(E){let x=E.target;x.removeEventListener("dispose",w),D(x),x.isVideoTexture&&h.delete(x)}function R(E){let x=E.target;x.removeEventListener("dispose",R),M(x)}function D(E){let x=n.get(E);if(x.__webglInit===void 0)return;let F=E.source,G=d.get(F);if(G){let $=G[x.__cacheKey];$.usedTimes--,$.usedTimes===0&&b(E),Object.keys(G).length===0&&d.delete(F)}n.remove(E)}function b(E){let x=n.get(E);i.deleteTexture(x.__webglTexture);let F=E.source,G=d.get(F);delete G[x.__cacheKey],a.memory.textures--}function M(E){let x=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(x.__webglFramebuffer[G]))for(let $=0;$<x.__webglFramebuffer[G].length;$++)i.deleteFramebuffer(x.__webglFramebuffer[G][$]);else i.deleteFramebuffer(x.__webglFramebuffer[G]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[G])}else{if(Array.isArray(x.__webglFramebuffer))for(let G=0;G<x.__webglFramebuffer.length;G++)i.deleteFramebuffer(x.__webglFramebuffer[G]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let G=0;G<x.__webglColorRenderbuffer.length;G++)x.__webglColorRenderbuffer[G]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[G]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let F=E.textures;for(let G=0,$=F.length;G<$;G++){let Y=n.get(F[G]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),a.memory.textures--),n.remove(F[G])}n.remove(E)}let I=0;function B(){I=0}function O(){let E=I;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),I+=1,E}function z(E){let x=[];return x.push(E.wrapS),x.push(E.wrapT),x.push(E.wrapR||0),x.push(E.magFilter),x.push(E.minFilter),x.push(E.anisotropy),x.push(E.internalFormat),x.push(E.format),x.push(E.type),x.push(E.generateMipmaps),x.push(E.premultiplyAlpha),x.push(E.flipY),x.push(E.unpackAlignment),x.push(E.colorSpace),x.join()}function H(E,x){let F=n.get(E);if(E.isVideoTexture&&le(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&F.__version!==E.version){let G=E.image;if(G===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(G.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(F,E,x);return}}else E.isExternalTexture&&(F.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+x)}function W(E,x){let F=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&F.__version!==E.version){q(F,E,x);return}t.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+x)}function te(E,x){let F=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&F.__version!==E.version){q(F,E,x);return}t.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+x)}function X(E,x){let F=n.get(E);if(E.version>0&&F.__version!==E.version){ee(F,E,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+x)}let he={[lr]:i.REPEAT,[Un]:i.CLAMP_TO_EDGE,[hr]:i.MIRRORED_REPEAT},_e={[Ct]:i.NEAREST,[dl]:i.NEAREST_MIPMAP_NEAREST,[ws]:i.NEAREST_MIPMAP_LINEAR,[Nt]:i.LINEAR,[Xr]:i.LINEAR_MIPMAP_NEAREST,[$t]:i.LINEAR_MIPMAP_LINEAR},ye={[_l]:i.NEVER,[bl]:i.ALWAYS,[xl]:i.LESS,[Do]:i.LEQUAL,[vl]:i.EQUAL,[Sl]:i.GEQUAL,[yl]:i.GREATER,[Ml]:i.NOTEQUAL};function Ve(E,x){if(x.type===on&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===Nt||x.magFilter===Xr||x.magFilter===ws||x.magFilter===$t||x.minFilter===Nt||x.minFilter===Xr||x.minFilter===ws||x.minFilter===$t)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,he[x.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,he[x.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,he[x.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,_e[x.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,_e[x.minFilter]),x.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,ye[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Ct||x.minFilter!==ws&&x.minFilter!==$t||x.type===on&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let F=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Xe(E,x){let F=!1;E.__webglInit===void 0&&(E.__webglInit=!0,x.addEventListener("dispose",w));let G=x.source,$=d.get(G);$===void 0&&($={},d.set(G,$));let Y=z(x);if(Y!==E.__cacheKey){$[Y]===void 0&&($[Y]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,F=!0),$[Y].usedTimes++;let Ae=$[E.__cacheKey];Ae!==void 0&&($[E.__cacheKey].usedTimes--,Ae.usedTimes===0&&b(x)),E.__cacheKey=Y,E.__webglTexture=$[Y].texture}return F}function je(E,x,F){return Math.floor(Math.floor(E/F)/x)}function Ye(E,x,F,G){let Y=E.updateRanges;if(Y.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,F,G,x.data);else{Y.sort((ie,ge)=>ie.start-ge.start);let Ae=0;for(let ie=1;ie<Y.length;ie++){let ge=Y[Ae],De=Y[ie],Ce=ge.start+ge.count,pe=je(De.start,x.width,4),ze=je(ge.start,x.width,4);De.start<=Ce+1&&pe===ze&&je(De.start+De.count-1,x.width,4)===pe?ge.count=Math.max(ge.count,De.start+De.count-ge.start):(++Ae,Y[Ae]=De)}Y.length=Ae+1;let oe=i.getParameter(i.UNPACK_ROW_LENGTH),Te=i.getParameter(i.UNPACK_SKIP_PIXELS),Ee=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let ie=0,ge=Y.length;ie<ge;ie++){let De=Y[ie],Ce=Math.floor(De.start/4),pe=Math.ceil(De.count/4),ze=Ce%x.width,P=Math.floor(Ce/x.width),ae=pe,ue=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,ze),i.pixelStorei(i.UNPACK_SKIP_ROWS,P),t.texSubImage2D(i.TEXTURE_2D,0,ze,P,ae,ue,F,G,x.data)}E.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,oe),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Te),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ee)}}function q(E,x,F){let G=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(G=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(G=i.TEXTURE_3D);let $=Xe(E,x),Y=x.source;t.bindTexture(G,E.__webglTexture,i.TEXTURE0+F);let Ae=n.get(Y);if(Y.version!==Ae.__version||$===!0){t.activeTexture(i.TEXTURE0+F);let oe=qe.getPrimaries(qe.workingColorSpace),Te=x.colorSpace===bn?null:qe.getPrimaries(x.colorSpace),Ee=x.colorSpace===bn||oe===Te?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let ie=_(x.image,!1,s.maxTextureSize);ie=Be(x,ie);let ge=r.convert(x.format,x.colorSpace),De=r.convert(x.type),Ce=S(x.internalFormat,ge,De,x.colorSpace,x.isVideoTexture);Ve(G,x);let pe,ze=x.mipmaps,P=x.isVideoTexture!==!0,ae=Ae.__version===void 0||$===!0,ue=Y.dataReady,Me=A(x,ie);if(x.isDepthTexture)Ce=v(x.format===Oi,x.type),ae&&(P?t.texStorage2D(i.TEXTURE_2D,1,Ce,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,Ce,ie.width,ie.height,0,ge,De,null));else if(x.isDataTexture)if(ze.length>0){P&&ae&&t.texStorage2D(i.TEXTURE_2D,Me,Ce,ze[0].width,ze[0].height);for(let se=0,j=ze.length;se<j;se++)pe=ze[se],P?ue&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,pe.width,pe.height,ge,De,pe.data):t.texImage2D(i.TEXTURE_2D,se,Ce,pe.width,pe.height,0,ge,De,pe.data);x.generateMipmaps=!1}else P?(ae&&t.texStorage2D(i.TEXTURE_2D,Me,Ce,ie.width,ie.height),ue&&Ye(x,ie,ge,De)):t.texImage2D(i.TEXTURE_2D,0,Ce,ie.width,ie.height,0,ge,De,ie.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){P&&ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Me,Ce,ze[0].width,ze[0].height,ie.depth);for(let se=0,j=ze.length;se<j;se++)if(pe=ze[se],x.format!==Gt)if(ge!==null)if(P){if(ue)if(x.layerUpdates.size>0){let we=ko(pe.width,pe.height,x.format,x.type);for(let Oe of x.layerUpdates){let it=pe.data.subarray(Oe*we/pe.data.BYTES_PER_ELEMENT,(Oe+1)*we/pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,Oe,pe.width,pe.height,1,ge,it)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,pe.width,pe.height,ie.depth,ge,pe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,se,Ce,pe.width,pe.height,ie.depth,0,pe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else P?ue&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,pe.width,pe.height,ie.depth,ge,De,pe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,se,Ce,pe.width,pe.height,ie.depth,0,ge,De,pe.data)}else{P&&ae&&t.texStorage2D(i.TEXTURE_2D,Me,Ce,ze[0].width,ze[0].height);for(let se=0,j=ze.length;se<j;se++)pe=ze[se],x.format!==Gt?ge!==null?P?ue&&t.compressedTexSubImage2D(i.TEXTURE_2D,se,0,0,pe.width,pe.height,ge,pe.data):t.compressedTexImage2D(i.TEXTURE_2D,se,Ce,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):P?ue&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,pe.width,pe.height,ge,De,pe.data):t.texImage2D(i.TEXTURE_2D,se,Ce,pe.width,pe.height,0,ge,De,pe.data)}else if(x.isDataArrayTexture)if(P){if(ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Me,Ce,ie.width,ie.height,ie.depth),ue)if(x.layerUpdates.size>0){let se=ko(ie.width,ie.height,x.format,x.type);for(let j of x.layerUpdates){let we=ie.data.subarray(j*se/ie.data.BYTES_PER_ELEMENT,(j+1)*se/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,j,ie.width,ie.height,1,ge,De,we)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,ge,De,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ce,ie.width,ie.height,ie.depth,0,ge,De,ie.data);else if(x.isData3DTexture)P?(ae&&t.texStorage3D(i.TEXTURE_3D,Me,Ce,ie.width,ie.height,ie.depth),ue&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,ge,De,ie.data)):t.texImage3D(i.TEXTURE_3D,0,Ce,ie.width,ie.height,ie.depth,0,ge,De,ie.data);else if(x.isFramebufferTexture){if(ae)if(P)t.texStorage2D(i.TEXTURE_2D,Me,Ce,ie.width,ie.height);else{let se=ie.width,j=ie.height;for(let we=0;we<Me;we++)t.texImage2D(i.TEXTURE_2D,we,Ce,se,j,0,ge,De,null),se>>=1,j>>=1}}else if(ze.length>0){if(P&&ae){let se=Fe(ze[0]);t.texStorage2D(i.TEXTURE_2D,Me,Ce,se.width,se.height)}for(let se=0,j=ze.length;se<j;se++)pe=ze[se],P?ue&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,ge,De,pe):t.texImage2D(i.TEXTURE_2D,se,Ce,ge,De,pe);x.generateMipmaps=!1}else if(P){if(ae){let se=Fe(ie);t.texStorage2D(i.TEXTURE_2D,Me,Ce,se.width,se.height)}ue&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ge,De,ie)}else t.texImage2D(i.TEXTURE_2D,0,Ce,ge,De,ie);m(x)&&f(G),Ae.__version=Y.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function ee(E,x,F){if(x.image.length!==6)return;let G=Xe(E,x),$=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+F);let Y=n.get($);if($.version!==Y.__version||G===!0){t.activeTexture(i.TEXTURE0+F);let Ae=qe.getPrimaries(qe.workingColorSpace),oe=x.colorSpace===bn?null:qe.getPrimaries(x.colorSpace),Te=x.colorSpace===bn||Ae===oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let Ee=x.isCompressedTexture||x.image[0].isCompressedTexture,ie=x.image[0]&&x.image[0].isDataTexture,ge=[];for(let j=0;j<6;j++)!Ee&&!ie?ge[j]=_(x.image[j],!0,s.maxCubemapSize):ge[j]=ie?x.image[j].image:x.image[j],ge[j]=Be(x,ge[j]);let De=ge[0],Ce=r.convert(x.format,x.colorSpace),pe=r.convert(x.type),ze=S(x.internalFormat,Ce,pe,x.colorSpace),P=x.isVideoTexture!==!0,ae=Y.__version===void 0||G===!0,ue=$.dataReady,Me=A(x,De);Ve(i.TEXTURE_CUBE_MAP,x);let se;if(Ee){P&&ae&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Me,ze,De.width,De.height);for(let j=0;j<6;j++){se=ge[j].mipmaps;for(let we=0;we<se.length;we++){let Oe=se[we];x.format!==Gt?Ce!==null?P?ue&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,we,0,0,Oe.width,Oe.height,Ce,Oe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,we,ze,Oe.width,Oe.height,0,Oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):P?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,we,0,0,Oe.width,Oe.height,Ce,pe,Oe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,we,ze,Oe.width,Oe.height,0,Ce,pe,Oe.data)}}}else{if(se=x.mipmaps,P&&ae){se.length>0&&Me++;let j=Fe(ge[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Me,ze,j.width,j.height)}for(let j=0;j<6;j++)if(ie){P?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,ge[j].width,ge[j].height,Ce,pe,ge[j].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,ze,ge[j].width,ge[j].height,0,Ce,pe,ge[j].data);for(let we=0;we<se.length;we++){let it=se[we].image[j].image;P?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,we+1,0,0,it.width,it.height,Ce,pe,it.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,we+1,ze,it.width,it.height,0,Ce,pe,it.data)}}else{P?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Ce,pe,ge[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,ze,Ce,pe,ge[j]);for(let we=0;we<se.length;we++){let Oe=se[we];P?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,we+1,0,0,Ce,pe,Oe.image[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,we+1,ze,Ce,pe,Oe.image[j])}}}m(x)&&f(i.TEXTURE_CUBE_MAP),Y.__version=$.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function ve(E,x,F,G,$,Y){let Ae=r.convert(F.format,F.colorSpace),oe=r.convert(F.type),Te=S(F.internalFormat,Ae,oe,F.colorSpace),Ee=n.get(x),ie=n.get(F);if(ie.__renderTarget=x,!Ee.__hasExternalTextures){let ge=Math.max(1,x.width>>Y),De=Math.max(1,x.height>>Y);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?t.texImage3D($,Y,Te,ge,De,x.depth,0,Ae,oe,null):t.texImage2D($,Y,Te,ge,De,0,Ae,oe,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),ne(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,G,$,ie.__webglTexture,0,ce(x)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,G,$,ie.__webglTexture,Y),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Re(E,x,F){if(i.bindRenderbuffer(i.RENDERBUFFER,E),x.depthBuffer){let G=x.depthTexture,$=G&&G.isDepthTexture?G.type:null,Y=v(x.stencilBuffer,$),Ae=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=ce(x);ne(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe,Y,x.width,x.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,Y,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Y,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ae,i.RENDERBUFFER,E)}else{let G=x.textures;for(let $=0;$<G.length;$++){let Y=G[$],Ae=r.convert(Y.format,Y.colorSpace),oe=r.convert(Y.type),Te=S(Y.internalFormat,Ae,oe,Y.colorSpace),Ee=ce(x);F&&ne(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee,Te,x.width,x.height):ne(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ee,Te,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Te,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function be(E,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let G=n.get(x.depthTexture);G.__renderTarget=x,(!G.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),H(x.depthTexture,0);let $=G.__webglTexture,Y=ce(x);if(x.depthTexture.format===Ti)ne(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,$,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,$,0);else if(x.depthTexture.format===Oi)ne(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,$,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function He(E){let x=n.get(E),F=E.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==E.depthTexture){let G=E.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),G){let $=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,G.removeEventListener("dispose",$)};G.addEventListener("dispose",$),x.__depthDisposeCallback=$}x.__boundDepthTexture=G}if(E.depthTexture&&!x.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");let G=E.texture.mipmaps;G&&G.length>0?be(x.__webglFramebuffer[0],E):be(x.__webglFramebuffer,E)}else if(F){x.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[G]),x.__webglDepthbuffer[G]===void 0)x.__webglDepthbuffer[G]=i.createRenderbuffer(),Re(x.__webglDepthbuffer[G],E,!1);else{let $=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=x.__webglDepthbuffer[G];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,Y)}}else{let G=E.texture.mipmaps;if(G&&G.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Re(x.__webglDepthbuffer,E,!1);else{let $=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,Y)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function nt(E,x,F){let G=n.get(E);x!==void 0&&ve(G.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&He(E)}function C(E){let x=E.texture,F=n.get(E),G=n.get(x);E.addEventListener("dispose",R);let $=E.textures,Y=E.isWebGLCubeRenderTarget===!0,Ae=$.length>1;if(Ae||(G.__webglTexture===void 0&&(G.__webglTexture=i.createTexture()),G.__version=x.version,a.memory.textures++),Y){F.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(x.mipmaps&&x.mipmaps.length>0){F.__webglFramebuffer[oe]=[];for(let Te=0;Te<x.mipmaps.length;Te++)F.__webglFramebuffer[oe][Te]=i.createFramebuffer()}else F.__webglFramebuffer[oe]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){F.__webglFramebuffer=[];for(let oe=0;oe<x.mipmaps.length;oe++)F.__webglFramebuffer[oe]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(Ae)for(let oe=0,Te=$.length;oe<Te;oe++){let Ee=n.get($[oe]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&ne(E)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let oe=0;oe<$.length;oe++){let Te=$[oe];F.__webglColorRenderbuffer[oe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[oe]);let Ee=r.convert(Te.format,Te.colorSpace),ie=r.convert(Te.type),ge=S(Te.internalFormat,Ee,ie,Te.colorSpace,E.isXRRenderTarget===!0),De=ce(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,De,ge,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,F.__webglColorRenderbuffer[oe])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),Re(F.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture),Ve(i.TEXTURE_CUBE_MAP,x);for(let oe=0;oe<6;oe++)if(x.mipmaps&&x.mipmaps.length>0)for(let Te=0;Te<x.mipmaps.length;Te++)ve(F.__webglFramebuffer[oe][Te],E,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Te);else ve(F.__webglFramebuffer[oe],E,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);m(x)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ae){for(let oe=0,Te=$.length;oe<Te;oe++){let Ee=$[oe],ie=n.get(Ee),ge=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ge=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ge,ie.__webglTexture),Ve(ge,Ee),ve(F.__webglFramebuffer,E,Ee,i.COLOR_ATTACHMENT0+oe,ge,0),m(Ee)&&f(ge)}t.unbindTexture()}else{let oe=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(oe=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,G.__webglTexture),Ve(oe,x),x.mipmaps&&x.mipmaps.length>0)for(let Te=0;Te<x.mipmaps.length;Te++)ve(F.__webglFramebuffer[Te],E,x,i.COLOR_ATTACHMENT0,oe,Te);else ve(F.__webglFramebuffer,E,x,i.COLOR_ATTACHMENT0,oe,0);m(x)&&f(oe),t.unbindTexture()}E.depthBuffer&&He(E)}function Q(E){let x=E.textures;for(let F=0,G=x.length;F<G;F++){let $=x[F];if(m($)){let Y=T(E),Ae=n.get($).__webglTexture;t.bindTexture(Y,Ae),f(Y),t.unbindTexture()}}}let J=[],K=[];function Z(E){if(E.samples>0){if(ne(E)===!1){let x=E.textures,F=E.width,G=E.height,$=i.COLOR_BUFFER_BIT,Y=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=n.get(E),oe=x.length>1;if(oe)for(let Ee=0;Ee<x.length;Ee++)t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer);let Te=E.texture.mipmaps;Te&&Te.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Ee=0;Ee<x.length;Ee++){if(E.resolveDepthBuffer&&(E.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),oe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[Ee]);let ie=n.get(x[Ee]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ie,0)}i.blitFramebuffer(0,0,F,G,0,0,F,G,$,i.NEAREST),l===!0&&(J.length=0,K.length=0,J.push(i.COLOR_ATTACHMENT0+Ee),E.depthBuffer&&E.resolveDepthBuffer===!1&&(J.push(Y),K.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,K)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,J))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),oe)for(let Ee=0;Ee<x.length;Ee++){t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[Ee]);let ie=n.get(x[Ee]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,ie,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let x=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function ce(E){return Math.min(s.maxSamples,E.samples)}function ne(E){let x=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function le(E){let x=a.render.frame;h.get(E)!==x&&(h.set(E,x),E.update())}function Be(E,x){let F=E.colorSpace,G=E.format,$=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||F!==Kn&&F!==bn&&(qe.getTransfer(F)===$e?(G!==Gt||$!==an)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),x}function Fe(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=B,this.setTexture2D=H,this.setTexture2DArray=W,this.setTexture3D=te,this.setTextureCube=X,this.rebindTextures=nt,this.setupRenderTarget=C,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=Z,this.setupDepthRenderbuffer=He,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=ne}function xg(i,e){function t(n,s=bn){let r,a=qe.getTransfer(s);if(n===an)return i.UNSIGNED_BYTE;if(n===qr)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Zr)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Co)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ro)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===wo)return i.BYTE;if(n===Ao)return i.SHORT;if(n===Ni)return i.UNSIGNED_SHORT;if(n===Yr)return i.INT;if(n===Bn)return i.UNSIGNED_INT;if(n===on)return i.FLOAT;if(n===Fi)return i.HALF_FLOAT;if(n===Io)return i.ALPHA;if(n===Po)return i.RGB;if(n===Gt)return i.RGBA;if(n===Ti)return i.DEPTH_COMPONENT;if(n===Oi)return i.DEPTH_STENCIL;if(n===As)return i.RED;if(n===Kr)return i.RED_INTEGER;if(n===Uo)return i.RG;if(n===Jr)return i.RG_INTEGER;if(n===jr)return i.RGBA_INTEGER;if(n===Cs||n===Rs||n===Is||n===Ps)if(a===$e)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Cs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Rs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Is)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ps)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Cs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Rs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Is)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ps)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$r||n===Qr||n===ea||n===ta)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===$r)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Qr)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ea)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ta)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===na||n===ia||n===sa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===na||n===ia)return a===$e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===sa)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ra||n===aa||n===oa||n===ca||n===la||n===ha||n===ua||n===da||n===fa||n===pa||n===ma||n===ga||n===_a||n===xa)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ra)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===aa)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===oa)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ca)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===la)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ha)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ua)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===da)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===fa)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===pa)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ma)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ga)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===_a)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===xa)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===va||n===ya||n===Ma)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===va)return a===$e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ya)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ma)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Sa||n===ba||n===Ta||n===Ea)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Sa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ba)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ta)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ea)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Bi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var vg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yg=`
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

}`,ec=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new fs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ft({vertexShader:vg,fragmentShader:yg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new dt(new yn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},tc=class extends xn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,g=null,_=typeof XRWebGLBinding<"u",m=new ec,f={},T=t.getContextAttributes(),S=null,v=null,A=[],w=[],R=new de,D=null,b=new Mt;b.viewport=new ut;let M=new Mt;M.viewport=new ut;let I=[b,M],B=new Nr,O=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ee=A[q];return ee===void 0&&(ee=new Ri,A[q]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(q){let ee=A[q];return ee===void 0&&(ee=new Ri,A[q]=ee),ee.getGripSpace()},this.getHand=function(q){let ee=A[q];return ee===void 0&&(ee=new Ri,A[q]=ee),ee.getHandSpace()};function H(q){let ee=w.indexOf(q.inputSource);if(ee===-1)return;let ve=A[ee];ve!==void 0&&(ve.update(q.inputSource,q.frame,c||a),ve.dispatchEvent({type:q.type,data:q.inputSource}))}function W(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",te);for(let q=0;q<A.length;q++){let ee=w[q];ee!==null&&(w[q]=null,A[q].disconnect(ee))}O=null,z=null,m.reset();for(let q in f)delete f[q];e.setRenderTarget(S),p=null,d=null,u=null,s=null,v=null,Ye.stop(),n.isPresenting=!1,e.setPixelRatio(D),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",W),s.addEventListener("inputsourceschange",te),T.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(R),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,Re=null,be=null;T.depth&&(be=T.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=T.stencil?Oi:Ti,Re=T.stencil?Bi:Bn);let He={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(He),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new Ft(d.textureWidth,d.textureHeight,{format:Gt,type:an,depthTexture:new ds(d.textureWidth,d.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:T.stencil,colorSpace:e.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ve={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,ve),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new Ft(p.framebufferWidth,p.framebufferHeight,{format:Gt,type:an,colorSpace:e.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ye.setContext(s),Ye.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function te(q){for(let ee=0;ee<q.removed.length;ee++){let ve=q.removed[ee],Re=w.indexOf(ve);Re>=0&&(w[Re]=null,A[Re].disconnect(ve))}for(let ee=0;ee<q.added.length;ee++){let ve=q.added[ee],Re=w.indexOf(ve);if(Re===-1){for(let He=0;He<A.length;He++)if(He>=w.length){w.push(ve),Re=He;break}else if(w[He]===null){w[He]=ve,Re=He;break}if(Re===-1)break}let be=A[Re];be&&be.connect(ve)}}let X=new U,he=new U;function _e(q,ee,ve){X.setFromMatrixPosition(ee.matrixWorld),he.setFromMatrixPosition(ve.matrixWorld);let Re=X.distanceTo(he),be=ee.projectionMatrix.elements,He=ve.projectionMatrix.elements,nt=be[14]/(be[10]-1),C=be[14]/(be[10]+1),Q=(be[9]+1)/be[5],J=(be[9]-1)/be[5],K=(be[8]-1)/be[0],Z=(He[8]+1)/He[0],ce=nt*K,ne=nt*Z,le=Re/(-K+Z),Be=le*-K;if(ee.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Be),q.translateZ(le),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),be[10]===-1)q.projectionMatrix.copy(ee.projectionMatrix),q.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{let Fe=nt+le,E=C+le,x=ce-Be,F=ne+(Re-Be),G=Q*C/E*Fe,$=J*C/E*Fe;q.projectionMatrix.makePerspective(x,F,G,$,Fe,E),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function ye(q,ee){ee===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ee.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let ee=q.near,ve=q.far;m.texture!==null&&(m.depthNear>0&&(ee=m.depthNear),m.depthFar>0&&(ve=m.depthFar)),B.near=M.near=b.near=ee,B.far=M.far=b.far=ve,(O!==B.near||z!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),O=B.near,z=B.far),B.layers.mask=q.layers.mask|6,b.layers.mask=B.layers.mask&3,M.layers.mask=B.layers.mask&5;let Re=q.parent,be=B.cameras;ye(B,Re);for(let He=0;He<be.length;He++)ye(be[He],Re);be.length===2?_e(B,b,M):B.projectionMatrix.copy(b.projectionMatrix),Ve(q,B,Re)};function Ve(q,ee,ve){ve===null?q.matrix.copy(ee.matrixWorld):(q.matrix.copy(ve.matrixWorld),q.matrix.invert(),q.matrix.multiply(ee.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ee.projectionMatrix),q.projectionMatrixInverse.copy(ee.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Ei*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(B)},this.getCameraTexture=function(q){return f[q]};let Xe=null;function je(q,ee){if(h=ee.getViewerPose(c||a),g=ee,h!==null){let ve=h.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let Re=!1;ve.length!==B.cameras.length&&(B.cameras.length=0,Re=!0);for(let C=0;C<ve.length;C++){let Q=ve[C],J=null;if(p!==null)J=p.getViewport(Q);else{let Z=u.getViewSubImage(d,Q);J=Z.viewport,C===0&&(e.setRenderTargetTextures(v,Z.colorTexture,Z.depthStencilTexture),e.setRenderTarget(v))}let K=I[C];K===void 0&&(K=new Mt,K.layers.enable(C),K.viewport=new ut,I[C]=K),K.matrix.fromArray(Q.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(Q.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(J.x,J.y,J.width,J.height),C===0&&(B.matrix.copy(K.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Re===!0&&B.cameras.push(K)}let be=s.enabledFeatures;if(be&&be.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let C=u.getDepthInformation(ve[0]);C&&C.isValid&&C.texture&&m.init(C,s.renderState)}if(be&&be.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let C=0;C<ve.length;C++){let Q=ve[C].camera;if(Q){let J=f[Q];J||(J=new fs,f[Q]=J);let K=u.getCameraImage(Q);J.sourceTexture=K}}}}for(let ve=0;ve<A.length;ve++){let Re=w[ve],be=A[ve];Re!==null&&be!==void 0&&be.update(Re,ee,c||a)}Xe&&Xe(q,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),g=null}let Ye=new nh;Ye.setAnimationLoop(je),this.setAnimationLoop=function(q){Xe=q},this.dispose=function(){}}},ai=new Wt,Mg=new ht;function Sg(i,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Bo(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,T,S,v){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,v)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),_(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,T,S):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===wt&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===wt&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let T=e.get(f),S=T.envMap,v=T.envMapRotation;S&&(m.envMap.value=S,ai.copy(v),ai.x*=-1,ai.y*=-1,ai.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(ai.y*=-1,ai.z*=-1),m.envMapRotation.value.setFromMatrix4(Mg.makeRotationFromEuler(ai)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,T,S){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*T,m.scale.value=S*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,T){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===wt&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){let T=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function bg(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,S){let v=S.program;n.uniformBlockBinding(T,v)}function c(T,S){let v=s[T.id];v===void 0&&(g(T),v=h(T),s[T.id]=v,T.addEventListener("dispose",m));let A=S.program;n.updateUBOMapping(T,A);let w=e.render.frame;r[T.id]!==w&&(d(T),r[T.id]=w)}function h(T){let S=u();T.__bindingPointIndex=S;let v=i.createBuffer(),A=T.__size,w=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,A,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,v),v}function u(){for(let T=0;T<o;T++)if(a.indexOf(T)===-1)return a.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(T){let S=s[T.id],v=T.uniforms,A=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let w=0,R=v.length;w<R;w++){let D=Array.isArray(v[w])?v[w]:[v[w]];for(let b=0,M=D.length;b<M;b++){let I=D[b];if(p(I,w,b,A)===!0){let B=I.__offset,O=Array.isArray(I.value)?I.value:[I.value],z=0;for(let H=0;H<O.length;H++){let W=O[H],te=_(W);typeof W=="number"||typeof W=="boolean"?(I.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,B+z,I.__data)):W.isMatrix3?(I.__data[0]=W.elements[0],I.__data[1]=W.elements[1],I.__data[2]=W.elements[2],I.__data[3]=0,I.__data[4]=W.elements[3],I.__data[5]=W.elements[4],I.__data[6]=W.elements[5],I.__data[7]=0,I.__data[8]=W.elements[6],I.__data[9]=W.elements[7],I.__data[10]=W.elements[8],I.__data[11]=0):(W.toArray(I.__data,z),z+=te.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,B,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(T,S,v,A){let w=T.value,R=S+"_"+v;if(A[R]===void 0)return typeof w=="number"||typeof w=="boolean"?A[R]=w:A[R]=w.clone(),!0;{let D=A[R];if(typeof w=="number"||typeof w=="boolean"){if(D!==w)return A[R]=w,!0}else if(D.equals(w)===!1)return D.copy(w),!0}return!1}function g(T){let S=T.uniforms,v=0,A=16;for(let R=0,D=S.length;R<D;R++){let b=Array.isArray(S[R])?S[R]:[S[R]];for(let M=0,I=b.length;M<I;M++){let B=b[M],O=Array.isArray(B.value)?B.value:[B.value];for(let z=0,H=O.length;z<H;z++){let W=O[z],te=_(W),X=v%A,he=X%te.boundary,_e=X+he;v+=he,_e!==0&&A-_e<te.storage&&(v+=A-_e),B.__data=new Float32Array(te.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=v,v+=te.storage}}}let w=v%A;return w>0&&(v+=A-w),T.__size=v,T.__cache={},this}function _(T){let S={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(S.boundary=4,S.storage=4):T.isVector2?(S.boundary=8,S.storage=8):T.isVector3||T.isColor?(S.boundary=16,S.storage=12):T.isVector4?(S.boundary=16,S.storage=16):T.isMatrix3?(S.boundary=48,S.storage=48):T.isMatrix4?(S.boundary=64,S.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),S}function m(T){let S=T.target;S.removeEventListener("dispose",m);let v=a.indexOf(S.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function f(){for(let T in s)i.deleteBuffer(s[T]);a=[],s={},r={}}return{bind:l,update:c,dispose:f}}var Ia=class{constructor(e={}){let{canvas:t=Tl(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),_=new Int32Array(4),m=null,f=null,T=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Sn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,A=!1;this._outputColorSpace=Dt;let w=0,R=0,D=null,b=-1,M=null,I=new ut,B=new ut,O=null,z=new Ke(0),H=0,W=t.width,te=t.height,X=1,he=null,_e=null,ye=new ut(0,0,W,te),Ve=new ut(0,0,W,te),Xe=!1,je=new us,Ye=!1,q=!1,ee=new ht,ve=new U,Re=new ut,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},He=!1;function nt(){return D===null?X:1}let C=n;function Q(y,L){return t.getContext(y,L)}try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ue,!1),t.addEventListener("webglcontextrestored",Me,!1),t.addEventListener("webglcontextcreationerror",se,!1),C===null){let L="webgl2";if(C=Q(L,y),C===null)throw Q(L)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(y){throw console.error("THREE.WebGLRenderer: "+y.message),y}let J,K,Z,ce,ne,le,Be,Fe,E,x,F,G,$,Y,Ae,oe,Te,Ee,ie,ge,De,Ce,pe,ze;function P(){J=new kp(C),J.init(),Ce=new xg(C,J),K=new Lp(C,J,e,Ce),Z=new gg(C,J),K.reversedDepthBuffer&&d&&Z.buffers.depth.setReversed(!0),ce=new Gp(C),ne=new ig,le=new _g(C,J,Z,ne,K,Ce,ce),Be=new Fp(v),Fe=new zp(v),E=new Ku(C),pe=new Up(C,E),x=new Wp(C,E,ce,pe),F=new Yp(C,x,E,ce),ie=new Xp(C,K,le),oe=new Np(ne),G=new ng(v,Be,Fe,J,K,pe,oe),$=new Sg(v,ne),Y=new rg,Ae=new ug(J),Ee=new Pp(v,Be,Fe,Z,F,p,l),Te=new pg(v,F,K),ze=new bg(C,ce,K,Z),ge=new Dp(C,J,ce),De=new Hp(C,J,ce),ce.programs=G.programs,v.capabilities=K,v.extensions=J,v.properties=ne,v.renderLists=Y,v.shadowMap=Te,v.state=Z,v.info=ce}P();let ae=new tc(v,C);this.xr=ae,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let y=J.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=J.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(y){y!==void 0&&(X=y,this.setSize(W,te,!1))},this.getSize=function(y){return y.set(W,te)},this.setSize=function(y,L,V=!0){if(ae.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=y,te=L,t.width=Math.floor(y*X),t.height=Math.floor(L*X),V===!0&&(t.style.width=y+"px",t.style.height=L+"px"),this.setViewport(0,0,y,L)},this.getDrawingBufferSize=function(y){return y.set(W*X,te*X).floor()},this.setDrawingBufferSize=function(y,L,V){W=y,te=L,X=V,t.width=Math.floor(y*V),t.height=Math.floor(L*V),this.setViewport(0,0,y,L)},this.getCurrentViewport=function(y){return y.copy(I)},this.getViewport=function(y){return y.copy(ye)},this.setViewport=function(y,L,V,k){y.isVector4?ye.set(y.x,y.y,y.z,y.w):ye.set(y,L,V,k),Z.viewport(I.copy(ye).multiplyScalar(X).round())},this.getScissor=function(y){return y.copy(Ve)},this.setScissor=function(y,L,V,k){y.isVector4?Ve.set(y.x,y.y,y.z,y.w):Ve.set(y,L,V,k),Z.scissor(B.copy(Ve).multiplyScalar(X).round())},this.getScissorTest=function(){return Xe},this.setScissorTest=function(y){Z.setScissorTest(Xe=y)},this.setOpaqueSort=function(y){he=y},this.setTransparentSort=function(y){_e=y},this.getClearColor=function(y){return y.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor(...arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha(...arguments)},this.clear=function(y=!0,L=!0,V=!0){let k=0;if(y){let N=!1;if(D!==null){let re=D.texture.format;N=re===jr||re===Jr||re===Kr}if(N){let re=D.texture.type,me=re===an||re===Bn||re===Ni||re===Bi||re===qr||re===Zr,Se=Ee.getClearColor(),xe=Ee.getClearAlpha(),Ue=Se.r,Le=Se.g,Ie=Se.b;me?(g[0]=Ue,g[1]=Le,g[2]=Ie,g[3]=xe,C.clearBufferuiv(C.COLOR,0,g)):(_[0]=Ue,_[1]=Le,_[2]=Ie,_[3]=xe,C.clearBufferiv(C.COLOR,0,_))}else k|=C.COLOR_BUFFER_BIT}L&&(k|=C.DEPTH_BUFFER_BIT),V&&(k|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ue,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",se,!1),Ee.dispose(),Y.dispose(),Ae.dispose(),ne.dispose(),Be.dispose(),Fe.dispose(),F.dispose(),pe.dispose(),ze.dispose(),G.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",Qt),ae.removeEventListener("sessionend",oc),Vn.stop()};function ue(y){y.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Me(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let y=ce.autoReset,L=Te.enabled,V=Te.autoUpdate,k=Te.needsUpdate,N=Te.type;P(),ce.autoReset=y,Te.enabled=L,Te.autoUpdate=V,Te.needsUpdate=k,Te.type=N}function se(y){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function j(y){let L=y.target;L.removeEventListener("dispose",j),we(L)}function we(y){Oe(y),ne.remove(y)}function Oe(y){let L=ne.get(y).programs;L!==void 0&&(L.forEach(function(V){G.releaseProgram(V)}),y.isShaderMaterial&&G.releaseShaderCache(y))}this.renderBufferDirect=function(y,L,V,k,N,re){L===null&&(L=be);let me=N.isMesh&&N.matrixWorld.determinant()<0,Se=bh(y,L,V,k,N);Z.setMaterial(k,me);let xe=V.index,Ue=1;if(k.wireframe===!0){if(xe=x.getWireframeAttribute(V),xe===void 0)return;Ue=2}let Le=V.drawRange,Ie=V.attributes.position,Ge=Le.start*Ue,Qe=(Le.start+Le.count)*Ue;re!==null&&(Ge=Math.max(Ge,re.start*Ue),Qe=Math.min(Qe,(re.start+re.count)*Ue)),xe!==null?(Ge=Math.max(Ge,0),Qe=Math.min(Qe,xe.count)):Ie!=null&&(Ge=Math.max(Ge,0),Qe=Math.min(Qe,Ie.count));let lt=Qe-Ge;if(lt<0||lt===1/0)return;pe.setup(N,k,Se,V,xe);let st,et=ge;if(xe!==null&&(st=E.get(xe),et=De,et.setIndex(st)),N.isMesh)k.wireframe===!0?(Z.setLineWidth(k.wireframeLinewidth*nt()),et.setMode(C.LINES)):et.setMode(C.TRIANGLES);else if(N.isLine){let Pe=k.linewidth;Pe===void 0&&(Pe=1),Z.setLineWidth(Pe*nt()),N.isLineSegments?et.setMode(C.LINES):N.isLineLoop?et.setMode(C.LINE_LOOP):et.setMode(C.LINE_STRIP)}else N.isPoints?et.setMode(C.POINTS):N.isSprite&&et.setMode(C.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)wi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),et.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(J.get("WEBGL_multi_draw"))et.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let Pe=N._multiDrawStarts,at=N._multiDrawCounts,Ze=N._multiDrawCount,Rt=xe?E.get(xe).bytesPerElement:1,li=ne.get(k).currentProgram.getUniforms();for(let It=0;It<Ze;It++)li.setValue(C,"_gl_DrawID",It),et.render(Pe[It]/Rt,at[It])}else if(N.isInstancedMesh)et.renderInstances(Ge,lt,N.count);else if(V.isInstancedBufferGeometry){let Pe=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,at=Math.min(V.instanceCount,Pe);et.renderInstances(Ge,lt,at)}else et.render(Ge,lt)};function it(y,L,V){y.transparent===!0&&y.side===rn&&y.forceSinglePass===!1?(y.side=wt,y.needsUpdate=!0,Os(y,L,V),y.side=_n,y.needsUpdate=!0,Os(y,L,V),y.side=rn):Os(y,L,V)}this.compile=function(y,L,V=null){V===null&&(V=y),f=Ae.get(V),f.init(L),S.push(f),V.traverseVisible(function(N){N.isLight&&N.layers.test(L.layers)&&(f.pushLight(N),N.castShadow&&f.pushShadow(N))}),y!==V&&y.traverseVisible(function(N){N.isLight&&N.layers.test(L.layers)&&(f.pushLight(N),N.castShadow&&f.pushShadow(N))}),f.setupLights();let k=new Set;return y.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let re=N.material;if(re)if(Array.isArray(re))for(let me=0;me<re.length;me++){let Se=re[me];it(Se,V,N),k.add(Se)}else it(re,V,N),k.add(re)}),f=S.pop(),k},this.compileAsync=function(y,L,V=null){let k=this.compile(y,L,V);return new Promise(N=>{function re(){if(k.forEach(function(me){ne.get(me).currentProgram.isReady()&&k.delete(me)}),k.size===0){N(y);return}setTimeout(re,10)}J.get("KHR_parallel_shader_compile")!==null?re():setTimeout(re,10)})};let Je=null;function hn(y){Je&&Je(y)}function Qt(){Vn.stop()}function oc(){Vn.start()}let Vn=new nh;Vn.setAnimationLoop(hn),typeof self<"u"&&Vn.setContext(self),this.setAnimationLoop=function(y){Je=y,ae.setAnimationLoop(y),y===null?Vn.stop():Vn.start()},ae.addEventListener("sessionstart",Qt),ae.addEventListener("sessionend",oc),this.render=function(y,L){if(L!==void 0&&L.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(L),L=ae.getCamera()),y.isScene===!0&&y.onBeforeRender(v,y,L,D),f=Ae.get(y,S.length),f.init(L),S.push(f),ee.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),je.setFromProjectionMatrix(ee,Kt,L.reversedDepth),q=this.localClippingEnabled,Ye=oe.init(this.clippingPlanes,q),m=Y.get(y,T.length),m.init(),T.push(m),ae.enabled===!0&&ae.isPresenting===!0){let re=v.xr.getDepthSensingMesh();re!==null&&Ba(re,L,-1/0,v.sortObjects)}Ba(y,L,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(he,_e),He=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,He&&Ee.addToRenderList(m,y),this.info.render.frame++,Ye===!0&&oe.beginShadows();let V=f.state.shadowsArray;Te.render(V,y,L),Ye===!0&&oe.endShadows(),this.info.autoReset===!0&&this.info.reset();let k=m.opaque,N=m.transmissive;if(f.setupLights(),L.isArrayCamera){let re=L.cameras;if(N.length>0)for(let me=0,Se=re.length;me<Se;me++){let xe=re[me];lc(k,N,y,xe)}He&&Ee.render(y);for(let me=0,Se=re.length;me<Se;me++){let xe=re[me];cc(m,y,xe,xe.viewport)}}else N.length>0&&lc(k,N,y,L),He&&Ee.render(y),cc(m,y,L);D!==null&&R===0&&(le.updateMultisampleRenderTarget(D),le.updateRenderTargetMipmap(D)),y.isScene===!0&&y.onAfterRender(v,y,L),pe.resetDefaultState(),b=-1,M=null,S.pop(),S.length>0?(f=S[S.length-1],Ye===!0&&oe.setGlobalState(v.clippingPlanes,f.state.camera)):f=null,T.pop(),T.length>0?m=T[T.length-1]:m=null};function Ba(y,L,V,k){if(y.visible===!1)return;if(y.layers.test(L.layers)){if(y.isGroup)V=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(L);else if(y.isLight)f.pushLight(y),y.castShadow&&f.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||je.intersectsSprite(y)){k&&Re.setFromMatrixPosition(y.matrixWorld).applyMatrix4(ee);let me=F.update(y),Se=y.material;Se.visible&&m.push(y,me,Se,V,Re.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||je.intersectsObject(y))){let me=F.update(y),Se=y.material;if(k&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Re.copy(y.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),Re.copy(me.boundingSphere.center)),Re.applyMatrix4(y.matrixWorld).applyMatrix4(ee)),Array.isArray(Se)){let xe=me.groups;for(let Ue=0,Le=xe.length;Ue<Le;Ue++){let Ie=xe[Ue],Ge=Se[Ie.materialIndex];Ge&&Ge.visible&&m.push(y,me,Ge,V,Re.z,Ie)}}else Se.visible&&m.push(y,me,Se,V,Re.z,null)}}let re=y.children;for(let me=0,Se=re.length;me<Se;me++)Ba(re[me],L,V,k)}function cc(y,L,V,k){let N=y.opaque,re=y.transmissive,me=y.transparent;f.setupLightsView(V),Ye===!0&&oe.setGlobalState(v.clippingPlanes,V),k&&Z.viewport(I.copy(k)),N.length>0&&Bs(N,L,V),re.length>0&&Bs(re,L,V),me.length>0&&Bs(me,L,V),Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),Z.setPolygonOffset(!1)}function lc(y,L,V,k){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[k.id]===void 0&&(f.state.transmissionRenderTarget[k.id]=new Ft(1,1,{generateMipmaps:!0,type:J.has("EXT_color_buffer_half_float")||J.has("EXT_color_buffer_float")?Fi:an,minFilter:$t,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:qe.workingColorSpace}));let re=f.state.transmissionRenderTarget[k.id],me=k.viewport||I;re.setSize(me.z*v.transmissionResolutionScale,me.w*v.transmissionResolutionScale);let Se=v.getRenderTarget(),xe=v.getActiveCubeFace(),Ue=v.getActiveMipmapLevel();v.setRenderTarget(re),v.getClearColor(z),H=v.getClearAlpha(),H<1&&v.setClearColor(16777215,.5),v.clear(),He&&Ee.render(V);let Le=v.toneMapping;v.toneMapping=Sn;let Ie=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),f.setupLightsView(k),Ye===!0&&oe.setGlobalState(v.clippingPlanes,k),Bs(y,V,k),le.updateMultisampleRenderTarget(re),le.updateRenderTargetMipmap(re),J.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let Qe=0,lt=L.length;Qe<lt;Qe++){let st=L[Qe],et=st.object,Pe=st.geometry,at=st.material,Ze=st.group;if(at.side===rn&&et.layers.test(k.layers)){let Rt=at.side;at.side=wt,at.needsUpdate=!0,hc(et,V,k,Pe,at,Ze),at.side=Rt,at.needsUpdate=!0,Ge=!0}}Ge===!0&&(le.updateMultisampleRenderTarget(re),le.updateRenderTargetMipmap(re))}v.setRenderTarget(Se,xe,Ue),v.setClearColor(z,H),Ie!==void 0&&(k.viewport=Ie),v.toneMapping=Le}function Bs(y,L,V){let k=L.isScene===!0?L.overrideMaterial:null;for(let N=0,re=y.length;N<re;N++){let me=y[N],Se=me.object,xe=me.geometry,Ue=me.group,Le=me.material;Le.allowOverride===!0&&k!==null&&(Le=k),Se.layers.test(V.layers)&&hc(Se,L,V,xe,Le,Ue)}}function hc(y,L,V,k,N,re){y.onBeforeRender(v,L,V,k,N,re),y.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),N.onBeforeRender(v,L,V,k,y,re),N.transparent===!0&&N.side===rn&&N.forceSinglePass===!1?(N.side=wt,N.needsUpdate=!0,v.renderBufferDirect(V,L,k,N,y,re),N.side=_n,N.needsUpdate=!0,v.renderBufferDirect(V,L,k,N,y,re),N.side=rn):v.renderBufferDirect(V,L,k,N,y,re),y.onAfterRender(v,L,V,k,N,re)}function Os(y,L,V){L.isScene!==!0&&(L=be);let k=ne.get(y),N=f.state.lights,re=f.state.shadowsArray,me=N.state.version,Se=G.getParameters(y,N.state,re,L,V),xe=G.getProgramCacheKey(Se),Ue=k.programs;k.environment=y.isMeshStandardMaterial?L.environment:null,k.fog=L.fog,k.envMap=(y.isMeshStandardMaterial?Fe:Be).get(y.envMap||k.environment),k.envMapRotation=k.environment!==null&&y.envMap===null?L.environmentRotation:y.envMapRotation,Ue===void 0&&(y.addEventListener("dispose",j),Ue=new Map,k.programs=Ue);let Le=Ue.get(xe);if(Le!==void 0){if(k.currentProgram===Le&&k.lightsStateVersion===me)return dc(y,Se),Le}else Se.uniforms=G.getUniforms(y),y.onBeforeCompile(Se,v),Le=G.acquireProgram(Se,xe),Ue.set(xe,Le),k.uniforms=Se.uniforms;let Ie=k.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Ie.clippingPlanes=oe.uniform),dc(y,Se),k.needsLights=Eh(y),k.lightsStateVersion=me,k.needsLights&&(Ie.ambientLightColor.value=N.state.ambient,Ie.lightProbe.value=N.state.probe,Ie.directionalLights.value=N.state.directional,Ie.directionalLightShadows.value=N.state.directionalShadow,Ie.spotLights.value=N.state.spot,Ie.spotLightShadows.value=N.state.spotShadow,Ie.rectAreaLights.value=N.state.rectArea,Ie.ltc_1.value=N.state.rectAreaLTC1,Ie.ltc_2.value=N.state.rectAreaLTC2,Ie.pointLights.value=N.state.point,Ie.pointLightShadows.value=N.state.pointShadow,Ie.hemisphereLights.value=N.state.hemi,Ie.directionalShadowMap.value=N.state.directionalShadowMap,Ie.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Ie.spotShadowMap.value=N.state.spotShadowMap,Ie.spotLightMatrix.value=N.state.spotLightMatrix,Ie.spotLightMap.value=N.state.spotLightMap,Ie.pointShadowMap.value=N.state.pointShadowMap,Ie.pointShadowMatrix.value=N.state.pointShadowMatrix),k.currentProgram=Le,k.uniformsList=null,Le}function uc(y){if(y.uniformsList===null){let L=y.currentProgram.getUniforms();y.uniformsList=ki.seqWithValue(L.seq,y.uniforms)}return y.uniformsList}function dc(y,L){let V=ne.get(y);V.outputColorSpace=L.outputColorSpace,V.batching=L.batching,V.batchingColor=L.batchingColor,V.instancing=L.instancing,V.instancingColor=L.instancingColor,V.instancingMorph=L.instancingMorph,V.skinning=L.skinning,V.morphTargets=L.morphTargets,V.morphNormals=L.morphNormals,V.morphColors=L.morphColors,V.morphTargetsCount=L.morphTargetsCount,V.numClippingPlanes=L.numClippingPlanes,V.numIntersection=L.numClipIntersection,V.vertexAlphas=L.vertexAlphas,V.vertexTangents=L.vertexTangents,V.toneMapping=L.toneMapping}function bh(y,L,V,k,N){L.isScene!==!0&&(L=be),le.resetTextureUnits();let re=L.fog,me=k.isMeshStandardMaterial?L.environment:null,Se=D===null?v.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Kn,xe=(k.isMeshStandardMaterial?Fe:Be).get(k.envMap||me),Ue=k.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Le=!!V.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Ie=!!V.morphAttributes.position,Ge=!!V.morphAttributes.normal,Qe=!!V.morphAttributes.color,lt=Sn;k.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(lt=v.toneMapping);let st=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,et=st!==void 0?st.length:0,Pe=ne.get(k),at=f.state.lights;if(Ye===!0&&(q===!0||y!==M)){let bt=y===M&&k.id===b;oe.setState(k,y,bt)}let Ze=!1;k.version===Pe.__version?(Pe.needsLights&&Pe.lightsStateVersion!==at.state.version||Pe.outputColorSpace!==Se||N.isBatchedMesh&&Pe.batching===!1||!N.isBatchedMesh&&Pe.batching===!0||N.isBatchedMesh&&Pe.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Pe.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Pe.instancing===!1||!N.isInstancedMesh&&Pe.instancing===!0||N.isSkinnedMesh&&Pe.skinning===!1||!N.isSkinnedMesh&&Pe.skinning===!0||N.isInstancedMesh&&Pe.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Pe.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Pe.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Pe.instancingMorph===!1&&N.morphTexture!==null||Pe.envMap!==xe||k.fog===!0&&Pe.fog!==re||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==oe.numPlanes||Pe.numIntersection!==oe.numIntersection)||Pe.vertexAlphas!==Ue||Pe.vertexTangents!==Le||Pe.morphTargets!==Ie||Pe.morphNormals!==Ge||Pe.morphColors!==Qe||Pe.toneMapping!==lt||Pe.morphTargetsCount!==et)&&(Ze=!0):(Ze=!0,Pe.__version=k.version);let Rt=Pe.currentProgram;Ze===!0&&(Rt=Os(k,L,N));let li=!1,It=!1,Hi=!1,ot=Rt.getUniforms(),Vt=Pe.uniforms;if(Z.useProgram(Rt.program)&&(li=!0,It=!0,Hi=!0),k.id!==b&&(b=k.id,It=!0),li||M!==y){Z.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),ot.setValue(C,"projectionMatrix",y.projectionMatrix),ot.setValue(C,"viewMatrix",y.matrixWorldInverse);let At=ot.map.cameraPosition;At!==void 0&&At.setValue(C,ve.setFromMatrixPosition(y.matrixWorld)),K.logarithmicDepthBuffer&&ot.setValue(C,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&ot.setValue(C,"isOrthographic",y.isOrthographicCamera===!0),M!==y&&(M=y,It=!0,Hi=!0)}if(N.isSkinnedMesh){ot.setOptional(C,N,"bindMatrix"),ot.setOptional(C,N,"bindMatrixInverse");let bt=N.skeleton;bt&&(bt.boneTexture===null&&bt.computeBoneTexture(),ot.setValue(C,"boneTexture",bt.boneTexture,le))}N.isBatchedMesh&&(ot.setOptional(C,N,"batchingTexture"),ot.setValue(C,"batchingTexture",N._matricesTexture,le),ot.setOptional(C,N,"batchingIdTexture"),ot.setValue(C,"batchingIdTexture",N._indirectTexture,le),ot.setOptional(C,N,"batchingColorTexture"),N._colorsTexture!==null&&ot.setValue(C,"batchingColorTexture",N._colorsTexture,le));let zt=V.morphAttributes;if((zt.position!==void 0||zt.normal!==void 0||zt.color!==void 0)&&ie.update(N,V,Rt),(It||Pe.receiveShadow!==N.receiveShadow)&&(Pe.receiveShadow=N.receiveShadow,ot.setValue(C,"receiveShadow",N.receiveShadow)),k.isMeshGouraudMaterial&&k.envMap!==null&&(Vt.envMap.value=xe,Vt.flipEnvMap.value=xe.isCubeTexture&&xe.isRenderTargetTexture===!1?-1:1),k.isMeshStandardMaterial&&k.envMap===null&&L.environment!==null&&(Vt.envMapIntensity.value=L.environmentIntensity),It&&(ot.setValue(C,"toneMappingExposure",v.toneMappingExposure),Pe.needsLights&&Th(Vt,Hi),re&&k.fog===!0&&$.refreshFogUniforms(Vt,re),$.refreshMaterialUniforms(Vt,k,X,te,f.state.transmissionRenderTarget[y.id]),ki.upload(C,uc(Pe),Vt,le)),k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(ki.upload(C,uc(Pe),Vt,le),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&ot.setValue(C,"center",N.center),ot.setValue(C,"modelViewMatrix",N.modelViewMatrix),ot.setValue(C,"normalMatrix",N.normalMatrix),ot.setValue(C,"modelMatrix",N.matrixWorld),k.isShaderMaterial||k.isRawShaderMaterial){let bt=k.uniformsGroups;for(let At=0,Oa=bt.length;At<Oa;At++){let zn=bt[At];ze.update(zn,Rt),ze.bind(zn,Rt)}}return Rt}function Th(y,L){y.ambientLightColor.needsUpdate=L,y.lightProbe.needsUpdate=L,y.directionalLights.needsUpdate=L,y.directionalLightShadows.needsUpdate=L,y.pointLights.needsUpdate=L,y.pointLightShadows.needsUpdate=L,y.spotLights.needsUpdate=L,y.spotLightShadows.needsUpdate=L,y.rectAreaLights.needsUpdate=L,y.hemisphereLights.needsUpdate=L}function Eh(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(y,L,V){let k=ne.get(y);k.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),ne.get(y.texture).__webglTexture=L,ne.get(y.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:V,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,L){let V=ne.get(y);V.__webglFramebuffer=L,V.__useDefaultFramebuffer=L===void 0};let wh=C.createFramebuffer();this.setRenderTarget=function(y,L=0,V=0){D=y,w=L,R=V;let k=!0,N=null,re=!1,me=!1;if(y){let xe=ne.get(y);if(xe.__useDefaultFramebuffer!==void 0)Z.bindFramebuffer(C.FRAMEBUFFER,null),k=!1;else if(xe.__webglFramebuffer===void 0)le.setupRenderTarget(y);else if(xe.__hasExternalTextures)le.rebindTextures(y,ne.get(y.texture).__webglTexture,ne.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Ie=y.depthTexture;if(xe.__boundDepthTexture!==Ie){if(Ie!==null&&ne.has(Ie)&&(y.width!==Ie.image.width||y.height!==Ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");le.setupDepthRenderbuffer(y)}}let Ue=y.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(me=!0);let Le=ne.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Le[L])?N=Le[L][V]:N=Le[L],re=!0):y.samples>0&&le.useMultisampledRTT(y)===!1?N=ne.get(y).__webglMultisampledFramebuffer:Array.isArray(Le)?N=Le[V]:N=Le,I.copy(y.viewport),B.copy(y.scissor),O=y.scissorTest}else I.copy(ye).multiplyScalar(X).floor(),B.copy(Ve).multiplyScalar(X).floor(),O=Xe;if(V!==0&&(N=wh),Z.bindFramebuffer(C.FRAMEBUFFER,N)&&k&&Z.drawBuffers(y,N),Z.viewport(I),Z.scissor(B),Z.setScissorTest(O),re){let xe=ne.get(y.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+L,xe.__webglTexture,V)}else if(me){let xe=L;for(let Ue=0;Ue<y.textures.length;Ue++){let Le=ne.get(y.textures[Ue]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+Ue,Le.__webglTexture,V,xe)}}else if(y!==null&&V!==0){let xe=ne.get(y.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,xe.__webglTexture,V)}b=-1},this.readRenderTargetPixels=function(y,L,V,k,N,re,me,Se=0){if(!(y&&y.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=ne.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&me!==void 0&&(xe=xe[me]),xe){Z.bindFramebuffer(C.FRAMEBUFFER,xe);try{let Ue=y.textures[Se],Le=Ue.format,Ie=Ue.type;if(!K.textureFormatReadable(Le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!K.textureTypeReadable(Ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=y.width-k&&V>=0&&V<=y.height-N&&(y.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Se),C.readPixels(L,V,k,N,Ce.convert(Le),Ce.convert(Ie),re))}finally{let Ue=D!==null?ne.get(D).__webglFramebuffer:null;Z.bindFramebuffer(C.FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(y,L,V,k,N,re,me,Se=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=ne.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&me!==void 0&&(xe=xe[me]),xe)if(L>=0&&L<=y.width-k&&V>=0&&V<=y.height-N){Z.bindFramebuffer(C.FRAMEBUFFER,xe);let Ue=y.textures[Se],Le=Ue.format,Ie=Ue.type;if(!K.textureFormatReadable(Le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!K.textureTypeReadable(Ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ge=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Ge),C.bufferData(C.PIXEL_PACK_BUFFER,re.byteLength,C.STREAM_READ),y.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Se),C.readPixels(L,V,k,N,Ce.convert(Le),Ce.convert(Ie),0);let Qe=D!==null?ne.get(D).__webglFramebuffer:null;Z.bindFramebuffer(C.FRAMEBUFFER,Qe);let lt=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await El(C,lt,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Ge),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,re),C.deleteBuffer(Ge),C.deleteSync(lt),re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,L=null,V=0){let k=Math.pow(2,-V),N=Math.floor(y.image.width*k),re=Math.floor(y.image.height*k),me=L!==null?L.x:0,Se=L!==null?L.y:0;le.setTexture2D(y,0),C.copyTexSubImage2D(C.TEXTURE_2D,V,0,0,me,Se,N,re),Z.unbindTexture()};let Ah=C.createFramebuffer(),Ch=C.createFramebuffer();this.copyTextureToTexture=function(y,L,V=null,k=null,N=0,re=null){re===null&&(N!==0?(wi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),re=N,N=0):re=0);let me,Se,xe,Ue,Le,Ie,Ge,Qe,lt,st=y.isCompressedTexture?y.mipmaps[re]:y.image;if(V!==null)me=V.max.x-V.min.x,Se=V.max.y-V.min.y,xe=V.isBox3?V.max.z-V.min.z:1,Ue=V.min.x,Le=V.min.y,Ie=V.isBox3?V.min.z:0;else{let zt=Math.pow(2,-N);me=Math.floor(st.width*zt),Se=Math.floor(st.height*zt),y.isDataArrayTexture?xe=st.depth:y.isData3DTexture?xe=Math.floor(st.depth*zt):xe=1,Ue=0,Le=0,Ie=0}k!==null?(Ge=k.x,Qe=k.y,lt=k.z):(Ge=0,Qe=0,lt=0);let et=Ce.convert(L.format),Pe=Ce.convert(L.type),at;L.isData3DTexture?(le.setTexture3D(L,0),at=C.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(le.setTexture2DArray(L,0),at=C.TEXTURE_2D_ARRAY):(le.setTexture2D(L,0),at=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,L.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,L.unpackAlignment);let Ze=C.getParameter(C.UNPACK_ROW_LENGTH),Rt=C.getParameter(C.UNPACK_IMAGE_HEIGHT),li=C.getParameter(C.UNPACK_SKIP_PIXELS),It=C.getParameter(C.UNPACK_SKIP_ROWS),Hi=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,st.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,st.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Ue),C.pixelStorei(C.UNPACK_SKIP_ROWS,Le),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Ie);let ot=y.isDataArrayTexture||y.isData3DTexture,Vt=L.isDataArrayTexture||L.isData3DTexture;if(y.isDepthTexture){let zt=ne.get(y),bt=ne.get(L),At=ne.get(zt.__renderTarget),Oa=ne.get(bt.__renderTarget);Z.bindFramebuffer(C.READ_FRAMEBUFFER,At.__webglFramebuffer),Z.bindFramebuffer(C.DRAW_FRAMEBUFFER,Oa.__webglFramebuffer);for(let zn=0;zn<xe;zn++)ot&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ne.get(y).__webglTexture,N,Ie+zn),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ne.get(L).__webglTexture,re,lt+zn)),C.blitFramebuffer(Ue,Le,me,Se,Ge,Qe,me,Se,C.DEPTH_BUFFER_BIT,C.NEAREST);Z.bindFramebuffer(C.READ_FRAMEBUFFER,null),Z.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(N!==0||y.isRenderTargetTexture||ne.has(y)){let zt=ne.get(y),bt=ne.get(L);Z.bindFramebuffer(C.READ_FRAMEBUFFER,Ah),Z.bindFramebuffer(C.DRAW_FRAMEBUFFER,Ch);for(let At=0;At<xe;At++)ot?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,zt.__webglTexture,N,Ie+At):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,zt.__webglTexture,N),Vt?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,bt.__webglTexture,re,lt+At):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,bt.__webglTexture,re),N!==0?C.blitFramebuffer(Ue,Le,me,Se,Ge,Qe,me,Se,C.COLOR_BUFFER_BIT,C.NEAREST):Vt?C.copyTexSubImage3D(at,re,Ge,Qe,lt+At,Ue,Le,me,Se):C.copyTexSubImage2D(at,re,Ge,Qe,Ue,Le,me,Se);Z.bindFramebuffer(C.READ_FRAMEBUFFER,null),Z.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else Vt?y.isDataTexture||y.isData3DTexture?C.texSubImage3D(at,re,Ge,Qe,lt,me,Se,xe,et,Pe,st.data):L.isCompressedArrayTexture?C.compressedTexSubImage3D(at,re,Ge,Qe,lt,me,Se,xe,et,st.data):C.texSubImage3D(at,re,Ge,Qe,lt,me,Se,xe,et,Pe,st):y.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,re,Ge,Qe,me,Se,et,Pe,st.data):y.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,re,Ge,Qe,st.width,st.height,et,st.data):C.texSubImage2D(C.TEXTURE_2D,re,Ge,Qe,me,Se,et,Pe,st);C.pixelStorei(C.UNPACK_ROW_LENGTH,Ze),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Rt),C.pixelStorei(C.UNPACK_SKIP_PIXELS,li),C.pixelStorei(C.UNPACK_SKIP_ROWS,It),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Hi),re===0&&L.generateMipmaps&&C.generateMipmap(at),Z.unbindTexture()},this.initRenderTarget=function(y){ne.get(y).__webglFramebuffer===void 0&&le.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?le.setTextureCube(y,0):y.isData3DTexture?le.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?le.setTexture2DArray(y,0):le.setTexture2D(y,0),Z.unbindTexture()},this.resetState=function(){w=0,R=0,D=null,Z.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=qe._getUnpackColorSpace()}};var Tg=[[132,38,"Plano de","Sa\xFAde"],[140,35,"Estabilidade","Financeira"],[141,40,"Casa","Pr\xF3pria"],[149,39,"Educa\xE7\xE3o","dos Filhos"],[184,39,"Seguran\xE7a"],[143,38,"Viagens","em Fam\xEDlia"]],Eg=[[[118,23],[466,215],[462,386],[112,274]],[[936,213],[1285,24],[1290,277],[940,386]],[[37,269],[415,398],[404,586],[31,548]],[[983,399],[1366,275],[1370,546],[985,576]],[[74,565],[434,619],[434,777],[71,823]],[[963,612],[1328,559],[1331,822],[965,779]]];function oh(i){let[e,t,n,s]=Eg[i].map(([l,c])=>new U(l,c,1)),r=new Ne().set(e.x,t.x,s.x,e.y,t.y,s.y,1,1,1),a=n.clone().applyMatrix3(r.clone().invert());return r.multiply(new Ne().set(a.x,a.x,-a.x,a.y,0,0,0,a.z,0)).invert()}async function ch(){if(self.fonteCristal)return self.fonteCristal;let i=new FontFace("CristalCard","url(assets/destaque.woff2)",{weight:"800",display:"swap"});document.fonts.add(await i.load())}function lh(i){let[e,t,...n]=Tg[i],s=typeof document>"u"?new OffscreenCanvas(1200,720):document.createElement("canvas");s.width=1200,s.height=720;let r=s.getContext("2d");r.scale(3,3),r.translate(i%2?367:33,e);let a=i%2?-1:1;r.font="800 "+t+"px CristalCard",r.textAlign=i%2?"right":"left",r.fillStyle="#fff",r.shadowColor="#02030b",r.shadowBlur=10;for(let[l,c]of n.entries()){let h=r.measureText(c).width;r.save(),r.translate(a*h/2,l*t*1.03-t*.38),r.scale(h*.74+28,t*1.4);let u=r.createRadialGradient(0,0,.09,0,0,1);u.addColorStop(0,"rgba(3,4,15,.73)"),u.addColorStop(.6,"rgba(3,4,15,.49)"),u.addColorStop(1,"rgba(3,4,15,0)"),r.fillStyle=u,r.shadowBlur=0,r.fillRect(-1,-1,2,2),r.restore()}n.forEach((l,c)=>r.fillText(l,0,c*t*1.03));let o=new jn(s);return o.anisotropy=4,o}function hh(i,e,t){let n=e===1?"D":"E",s=new ln(i,"perna"+n,13*e,145,0);s.loft([[-9,0,11,12],[1,0,15.6,16],[13,0,15,16],[37,-e,13.8,14.6],[50,-2*e,11.7,13],[56,-2*e,12,13.2],[62,-2*e,11.4,12],[67,-2*e,10,11],[71,-2*e,7,7]],t,-1,.032),s.orb(-2*e,64,0,10,10,10,t,0,-1);let r=new ln(s.finish(),"joelho"+n,0,64,0);r.loft([[-6,-2*e,8.5,10],[-2,-2*e,11.2,12],[4,-2*e,11.1,11.2],[12,-2*e,11.9,12.5,1.5],[24,-2*e,11.2,12.3,2],[39,-2*e,9.8,10,1],[48,-2*e,8.2,9],[51,-2*e,9.3,9.4],[55,-2*e,7.5,8.7]],t,-1,.037),r.loft([[51,-2*e,6.6,7.5],[59,-2*e,6.4,7.5],[65,-2*e,7,8]],1050903,-1);let a=new ln(r.finish(),"pe"+n,-2*e,61,0);a.orb(0,5,-6,8.9,8.1,16.9,1511197,0,-1),a.orb(0,8,-14,9.1,5.5,11.7,1050904,0,-1),a.box(0,13,-7.6,17.8,5.7,36.2,2891819,0,2.55,null,-1),a.box(0,9,7,13,4,4,3943479,0,1.5,null,-1),a.finish().rotation.y=-e*.058}function ic(i,e){let n=Tn.clamp(e,0,1)*7,s=Math.min(6,Math.floor(n)),r=n-s,a=r*r*(3-2*r),o=90*(s===0?r*.5:s===6?5.5+r*.5:s-.5+r),l=Math.min(1,n,7-n),c=Math.sin(r*Math.PI),h=s%2?1:-1,u=123-(7-5.7*c*c)*l,d=287-u-16,p=m=>i.getObjectByName(m);i.position.set(1962+h*3.1*c*l,900-.746*287,453-.746*o);let g=d-148;for(let m of["tronco","cabeca","quadril"])p(m).position.y=g;let _=Math.cos(n*Math.PI)*l;p("tronco").rotation.y=_*.09,p("tronco").rotation.z=-h*c*.014*l,p("cabeca").rotation.y=_*.036,p("quadril").rotation.y=-_*.085;for(let m of[-1,1]){let f=m>0?"D":"E",T=m===-h,S=T?90*Tn.lerp(Math.max(0,s-1),Math.min(6,s+1),a):s*90,v=T?18*c*c:0,A=o-S,w=u-v,R=Math.acos(Tn.clamp((w*w+A*A-4096-3721)/7808,-1,1)),D=Math.atan2(A,w)-Math.atan2(61*Math.sin(R),64+61*Math.cos(R)),b=p("perna"+f);b.position.y=d,b.rotation.x=D,b.position.x=13*m-h*3.1*c*l*(T?.35:1)/.746,p("joelho"+f).rotation.x=R,p("pe"+f).rotation.x=-D-R+(T?.45*c*(1-r):0);let M=p("braco"+f);M.rotation.x=-m*.275*_-.034,M.position.z=-m*_*3,M.position.y=51+g-m*h*c*1.25*l}}var Ds=new U;function Xt(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Ds.copy(e),Ds[n]=0,Ds.normalize();let c=.5*a/(a+o),h=1-Ds.angleTo(i)/l;return Math.sign(Ds[t])===1?h*c:o/(a+o)+c+c*(1-h)}var Ua=class i extends tn{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new U,c=new U,h=new U(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,p=this.attributes.uv.array,g=u.length/6,_=new U,m=.5/a;for(let f=0,T=0;f<u.length;f+=3,T+=2)switch(l.fromArray(u,f),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[f+0]=h.x*Math.sign(l.x)+c.x*r,u[f+1]=h.y*Math.sign(l.y)+c.y*r,u[f+2]=h.z*Math.sign(l.z)+c.z*r,d[f+0]=c.x,d[f+1]=c.y,d[f+2]=c.z,Math.floor(f/g)){case 0:_.set(1,0,0),p[T+0]=Xt(_,c,"z","y",r,n),p[T+1]=1-Xt(_,c,"y","z",r,t);break;case 1:_.set(-1,0,0),p[T+0]=1-Xt(_,c,"z","y",r,n),p[T+1]=1-Xt(_,c,"y","z",r,t);break;case 2:_.set(0,1,0),p[T+0]=1-Xt(_,c,"x","z",r,e),p[T+1]=Xt(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),p[T+0]=1-Xt(_,c,"x","z",r,e),p[T+1]=1-Xt(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),p[T+0]=1-Xt(_,c,"x","y",r,e),p[T+1]=1-Xt(_,c,"y","x",r,t);break;case 5:_.set(0,0,-1),p[T+0]=Xt(_,c,"x","y",r,e),p[T+1]=1-Xt(_,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var Da=new ft({uniforms:{mirror:{value:0}},vertexShader:`
    attribute vec3 pigment;
    varying vec3 N, V, tint;
    varying float height;
    void main(){
      vec4 pos=modelViewMatrix*vec4(position,1.);
      height=(modelMatrix*vec4(position,1.)).y;
      N=normalMatrix*normal;
      V=-pos.xyz;
      tint=pigment;
      gl_Position=projectionMatrix*pos;
    }`,fragmentShader:`
    uniform float mirror;
    varying vec3 N, V, tint;
    varying float height;
    void main(){
      vec3 n=normalize(N), v=normalize(V);
      float rim=1.-clamp(dot(n,v),0.,1.);
      vec3 key=mix(vec3(1.,.045,.07),vec3(.02,.54,1.),smoothstep(-.18,.18,n.x));
      float side=pow(abs(n.x),4.);
      vec3 lit=tint*(.24+.42*max(0.,n.y))+key*(.52*side+1.3*pow(rim,2.7));
      lit+=vec3(.62,.56,.6)*pow(rim,10.);
      float alpha=1.;
      if(mirror>.5){
        alpha=.88*(1.-smoothstep(0.,204.,-height));
        lit*=.47;
      }
      gl_FragColor=vec4(lit,alpha);
    }`});function uh(i,e,t=0,n=0,s=0){let r=new Jt;return r.name=e,i.add(r),r.position.set(t,n,s),r}function wg(i,e,t,n,s=0,r=0,a=0){let o=new dt(t,n);return o.name=e,o.position.set(s,r,a),i.add(o),o}var La=(i,e,t=0)=>new U(i,e,t);function Ag(i){let e=new nn;e.moveTo(...i[0]);for(let t of i.slice(1))e.lineTo(...t);return e.closePath(),e}function Cg(i,e,t=.8){return new vn(i,{depth:e,bevelEnabled:!!t,bevelSegments:3,bevelThickness:t,bevelSize:t,curveSegments:40})}function dh(i,e,t){let n=new nn;return n.moveTo(t,0),n.lineTo(i-t,0),n.absarc(i-t,t,t,-Math.PI/2,0),n.lineTo(i,e-t),n.absarc(i-t,e-t,t,0,Math.PI/2),n.lineTo(t,e),n.absarc(t,e-t,t,Math.PI/2,Math.PI),n.lineTo(0,t),n.absarc(t,t,t,Math.PI,Math.PI*1.5),n.closePath(),n}var ln=class{constructor(e,t,...n){this.node=uh(e,t,...n),this.p=[],this.n=[],this.c=[],this.f=[],this.i=[]}add(e,t,n=0,s=0,r=0,a=0,o=0,l=null){l&&e.applyMatrix4(new ht().makeRotationFromEuler(new Wt(...l)));let c=e.attributes.position,h=e.attributes.normal,u=this.p.length/3,d=(t>>16)/255,p=(t>>8&255)/255,g=(t&255)/255;for(let _=0;_<c.count;_++)this.p.push(c.getX(_)+r,c.getY(_)+a,c.getZ(_)+o),this.n.push(h.getX(_),h.getY(_),h.getZ(_)),this.c.push(d,p,g),this.f.push(n,s);if(e.index)for(let _ of e.index.array)this.i.push(_+u);else for(let _=0;_<c.count;_++)this.i.push(_+u);return e.dispose(),this}box(e,t,n,s,r,a,o,l=0,c=0,h=null,u=0){return this.add(c?new Ua(s,r,a,1,c):new tn(s,r,a),o,l,u,e,t,n,h)}orb(e,t,n,s,r,a,o,l=0,c=0,h=null){return this.add(new Ss(1,20,16).scale(s,r,a),o,l,c,e,t,n,h)}cyl(e,t,n,s,r,a,o=0,l=s,c=null,h=0,u=40){return this.add(new Pi(s,l,r,u),a,o,h,e,t,n,c)}rod(e,t,n,s,r=0,a=0,o=n,l=10){let c=La(...e),h=La(...t),u=h.clone().sub(c),d=c.clone().lerp(h,.5),p=new Pi(o,n,u.length(),l);return p.applyQuaternion(new jt().setFromUnitVectors(La(0,1),u.normalize())),this.add(p,s,r,a,...d.toArray())}tube(e,t,n,s=0,r=0,a=!1){let o=new Di(e.map(l=>La(...l)),a);return this.add(new bs(o,e.length*6,t,10,a),n,s,r)}poly(e,t,n,s,r=0,a=.4,o=0){return this.add(Cg(Ag(e),n,a),s,r,o,0,0,t)}loft(e,t,n=-1,s=.02,r=0){let a=44,o=(e.length-1)*4,l=[],c=[],h=[0,1,2,3,4].map(d=>new $n(e.map((p,g)=>new de(g,p[d]||0))));for(let d=0;d<=o;d++){let[p,g,_,m,f]=h.map(T=>T.getPoint(d/o).y);for(let T=0;T<a;T++){let S=T/a*2*Math.PI,v=1+s*(Math.cos(7*S+.17*p)+.7*Math.sin(4*S-.31*p+g*.14)+.6*Math.sin(10*S+.43*p));if(l.push(g+_*Math.cos(S)*v,p,m*Math.sin(S)*v+f),d){let A=(d-1)*a+T,w=(d-1)*a+(T+1)%a;c.push(A,A+a,w,w,A+a,w+a)}}}let u=new Et;return u.setAttribute("position",new tt(l,3)),u.setIndex(c),u.computeVertexNormals(),this.add(u,t,r,n)}finish(){let e=new Et;for(let[t,n,s]of[["position",this.p,3],["normal",this.n,3],["pigment",this.c,3],["finish",this.f,2]])e.setAttribute(t,new tt(n,s));return e.setIndex(this.i),wg(this.node,this.node.name+" \u2022 malha",e,Da),this.node}};function fh(i){let e=uh(i,"viajante"),t=new ln(e,"tronco"),n=3740442,s=1643295,r=1052185;t.loft([[32,0,9,8],[37,0,13,10],[43,0,24,12],[49,0,34,13],[55,0,35,16],[75,-1,29,17],[98,-1,26,16],[111,0,29,18],[119,0,31,17],[123,0,29,18],[127,0,30,18],[138,0,30,17],[143,0,26,14]],s,-1,.029),t.loft([[31,0,10,8],[34,0,12,10],[39,0,14,12],[42,0,15,11]],1118234),t.tube([[-30,124,3],[-18,120,15],[-2,121,18],[12,123,17],[29,121,6]],.72,1249048,0,-1),t.finish();let a=new ln(e,"cabeca");a.loft([[1,0,2,3],[4,0,10,10],[10,0,13,14],[20,0,12,13],[28,0,9,10],[38,0,9,8]],n,-1,.008),a.loft([[0,1,.2,1],[1,1,6,6],[4,0,11,11],[8,-.4,13.6,14],[15,0,13,14],[21,0,11.9,13],[26,0,9.7,11],[29,0,8,9]],788498,-1,.019);for(let o of[-1,1])a.orb(o*12.3,20,0,2.3,4.5,2.4,n,0,-1);a.finish(),new ln(e,"quadril").orb(0,145,-1,29,20,17,r,0,-1).finish();for(let o of[-1,1]){let l=o===1?"D":"E",c=new ln(e,"braco"+l,30*o,51,0);c.loft([[-5,0,2,3],[0,o,6,8],[11,4*o,10,11],[32,7*o,9.6,11],[44,10*o,9.2,9],[49,10*o,10.5,10],[53,11*o,9,9],[57,11*o,10,10],[61,11*o,8,8]],s,-1,.04),c.loft([[59,11*o,7,7],[72,12*o,6,7],[88,13*o,4,5],[93,13*o,4.5,5]],n,-1,.009),c.orb(13*o,98,1,5,9,4,n,0,-1),c.orb(9*o,99,1,2.4,5,3,n,0,-1);for(let h=0;h<4;h++)c.rod([(10+h*2)*o,101,2],[(9+h*2)*o,111-Math.abs(h-1)*1.5,0],1.35,n,0,-1,1.05);c.finish(),hh(e,o,r)}return e}var Ls={W:1201,H:1201,paths:[[[626.47,14.47],[670,14],[699.32,15.68],[738.74,20.26],[760.11,23.89],[791.42,30.58],[815.79,37.21],[840.89,45.11],[864.32,53.68],[890.47,64.53],[913.68,75.32],[935.84,87.16],[957.32,99.68],[983.42,116.58],[1011.74,137.26],[1028.95,151.05],[1051.26,170.74],[1082.74,202.26],[1101.95,224.05],[1116.68,242.32],[1130.32,260.68],[1134.11,266.89],[1135.58,272.42],[1136,277],[1136,431],[1135.47,434.47],[1136,440],[1130.47,439.47],[1127,440],[971,440],[965.84,439.16],[964,440],[962,440],[962.53,437.47],[961,438],[961.42,436.58],[959.58,434.42],[949.26,415.74],[938.42,398.58],[925.74,381.26],[908.74,361.26],[892.26,344.74],[878.95,333.05],[860.32,318.68],[839.32,304.68],[824,296],[798.47,283.53],[771.11,272.89],[752.74,267.26],[730.26,261.74],[704.79,257.21],[682.37,254.63],[652,253],[617.58,254.58],[595.16,257.16],[574.74,260.74],[549.89,266.89],[530.89,272.89],[508.53,281.53],[481,295],[465.79,303.79],[450.68,313.68],[428,331],[415.74,341.74],[399.26,358.26],[384.42,375.42],[368.63,396.63],[355.68,416.68],[345.47,434.47],[343.63,436.63],[344,438],[342.53,437.53],[343,440],[341,440],[339.16,439.16],[334,440],[98,440],[94.58,439.53],[89,440],[89,437],[90,437],[91.16,431.16],[96.11,415.11],[104.79,390.79],[111.63,373.63],[123.68,346.68],[141.47,312.47],[154.89,289.89],[169.58,267.58],[184.26,247.26],[201.05,226.05],[231.74,191.74],[242.74,180.74],[263.63,161.63],[290.32,139.32],[310.89,123.89],[328.58,111.58],[350.68,97.68],[367.16,88.16],[395.32,73.32],[415.84,63.84],[450.79,49.79],[488.37,37.37],[517.58,29.58],[534.79,25.79],[555,22],[581.21,18.21],[605.68,15.68]],[[70,557],[74.63,557.63],[79,557],[300,557],[303.42,557.47],[309,557],[309,560],[308,560],[304.58,591.58],[303,619],[303,629],[304.58,655.42],[306.32,670.68],[308,682],[312.58,704.42],[317.21,721.79],[323.79,741.21],[337.05,771.95],[345.47,787.53],[356.84,806.16],[375,831],[390.74,849.26],[409.74,868.26],[428,884],[443.89,896.11],[457.53,905.47],[469.79,913.21],[488.32,923.68],[521.68,939.32],[539.11,945.89],[560.32,952.68],[582.63,958.37],[601.11,961.89],[621.47,964.53],[642,966],[674,966],[700.74,963.74],[728.21,959.21],[753.74,952.74],[780.42,943.42],[803.95,932.95],[828.32,919.32],[849.74,904.74],[865.89,891.89],[884.68,874.68],[899.95,857.95],[907.58,848.58],[918.37,834.37],[925.16,824.16],[927.26,818.26],[928,812],[928,765],[927.47,761.53],[928,756],[922.47,756.53],[919,756],[597,756],[593.53,755.47],[588,756],[588.53,750.47],[588,747],[588,566],[588.53,562.53],[588,557],[593.53,557.53],[597,557],[1127,557],[1130.47,557.53],[1136,557],[1135.47,562.53],[1136,566],[1136,1123],[1135.47,1126.47],[1136,1132],[1130.47,1131.47],[1127,1132],[937,1132],[933.53,1131.47],[928,1132],[928.53,1126.47],[928,1123],[928,1064],[927,1064],[927,1065],[926,1065],[926,1066],[925,1066],[925,1067],[891,1096],[869.74,1112.74],[840.11,1133.11],[814.68,1147.68],[799.32,1155.32],[783.32,1162.32],[756.74,1171.74],[723.11,1180.11],[693.53,1184.53],[673,1186],[618,1186],[601.89,1185.11],[578.58,1183.42],[554.32,1180.68],[512.26,1173.74],[473.37,1164.63],[456.21,1159.79],[432.11,1151.89],[394.63,1137.37],[362.05,1121.95],[330.68,1104.32],[310.58,1091.42],[290.16,1076.84],[270.05,1060.95],[256.68,1049.32],[247.74,1041.26],[225.74,1019.26],[210.11,1001.89],[196,985],[173.63,955.37],[162.58,939.42],[151.74,922.26],[139.16,900.84],[129,882],[110.74,842.26],[96.11,803.89],[84.58,765.42],[78.68,741.32],[75.05,722.95],[71.26,699.74],[68.53,677.47],[66,641],[66,603],[67.63,575.63],[69.42,562.42],[69,559],[70,559]]]};function ph({W:i,H:e,paths:t}){let n=new Float32Array(i*e).fill(4096);for(let r of t)r.forEach(([a,o],l)=>{let[c,h]=r[(l+1)%r.length],u=c-a,d=h-o,p=u*u+d*d||1,g=Math.max(0,Math.floor(Math.min(a,c)-64)),_=Math.min(i,Math.ceil(Math.max(a,c)+64)),m=Math.max(0,Math.floor(Math.min(o,h)-64)),f=Math.min(e,Math.ceil(Math.max(o,h)+64));for(let T=m;T<f;T++)for(let S=g;S<_;S++){let v=S+.5-a,A=T+.5-o,w=Math.max(0,Math.min(1,(v*u+A*d)/p)),R=(v-w*u)**2+(A-w*d)**2,D=T*i+S;R<n[D]&&(n[D]=R)}});return Uint8Array.from(n,r=>Math.round(Math.sqrt(r)*255/64))}var mh=fc("eNrsnXe8VdXR/pNfYopRY01iQWPXWCK2iF3BhqKCgAoiiF1QsCH2gh17F0QFRURBei8C0lWkg6CACAiIKCBV9P19Zp6ZVfZee59DU+69a/0Rec+92zfhnvs98zzzzKz/+794Nq/zy9qf1qxaufzHpUu+X7zo2wXz5839evasmV9+Me3zKZMnThg39rMxn3w8etSI4cOGDhk86MMB/fv17d2rZ49uXbt0/qBjh/fbv9vunbffatP6jddbvdbi1VdefunFF55/7tlnnn7qySeaP/7Yo488/NCDze6/79577r7rzjtub3pbkya33nLzTTc2btzohusbNrjuumuvufqqK6+84vLL619Wr17dS+vUuaR2rVoXX3TRhTVr1qhe/YILqlWrWvX8884799wqVc45++zKlc8668wzzjj99NNPO61SpUoVK5566qmnnHLyySefdNKJJ55wwgnHH3/88cfROfbYY4+tUKFChWPk/C98jg4d+gI9Q89XoH8R/Qvp33z8CSeceOKJJ5108smnnHLqqRUrVqpU6bTTTj/9jDPOPPOss86qXPnss885p0qVc88977zzzq9atdoFF1SvUaPmhRdedPHFtWrXvqROnUvr1qt3Wf3Lr7jyyquuvuba665r0PD6Gxo1anzjTTffcsutTW5revvtd9x519333Hvf/Q80e/DhRx597PHmTzz51NPPPPvc8y+8+NLLr7Ro+Vqr199s3eatt9u2e7f9e+93/KBT5y7duvfo2atP3379B344aMhHw4aPGDX640/HfDZu/MRJk6d+Pu2LL2fO+urrOfO+WbBw0Xff/7B02fIVq1b/tPaX+LaPp2Sen9euWb1yxY/Llvyw+LtvF87/Zu6cr7+aNePL6dOmTpk0cfy4daNVAFYPGFrdxqy66UZmVcMGzKqrrrzi8vr1L6tXt+6ldS65pHatiy++6MILGVUZpDrttEoViVMGUycyphhRwicl0VF0jpRzRPgcnj78Oj3Cz7sEO4b4xfAichG4DLkIXEIuAde55553/vlVq1W7oHr1GjVrXnjRRRfXqiXUuqw+Ueuqq4laDRoStRrfSNS6tQlRi6AFZj3kQ4uY9Sox6403iVnvELM6ELO6CrMGDPxwMDFr5KjRn3w6Zuy4CRMnTZn6+fQvZsycNfvrufPmL/z2u8U/LFn244qVq9es/Tm+9eMpecXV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ckL62cK6wIG9OxM3rycVLM1e0MAVvICb40PH4qfV28tzysRxo4YPHdivT89unTv8+0/rFs2a/tG44a8N6v9cry5aPeHBqa1ePfa69Rv82rDxH02btWj9z78dOnfr2affwKHDR42bOMUTioeQikdEAaFk647d+2HI4NxFmIrK1PV4zsunmTBGePEcTOXs371jK3CwoiKggqXRC+q5ghdwc3zoWPy0zpw+dTKmAv3/64We2qpFsya/N/r1l/r16v5Yp07t2rVr16lDH5za6tShL1mnzo9169X/5ddGvzdp1qIVHnuv//rjzXby1Okz4TsRtCwsMmYN1g73HToKF1tsdui6iPXiCS1kppw4emgf1gXWxESGLQvS6AXiAXHjlpOhY/3TOnaU25ABfXt379KxXZvWLZo1adywQf16P9WpXatmzRo1atSoWZM+OLXVrElfsmbNWrXr/FSvfoOGjZs0a9G6TbuOXbr37jtgiNuoseQ74eMXsHR5RDTWDncin+TshcvXbt3TdxHr+eMH925duwyFzCMH9+7EukB0xPKlAX4+mrxAPCBu3HIydLR8WocO6tenZ9dO1FN/a/Bz3R9r16rxw/fVq1WrVq169e+r44NTW/Xq9CWrf/9DjVq1f6z7c4Pf6LF36tqzT79BQ+E74TF91twFi5YEh4QDA24j8kmSThICnL6LWHDPRmrLySTsFG8E0mh4SPCSRQvmQgXLmheIB8SNW06GjsZPa6/unTu0/bsleOovP/9Up1aN76t9923V//3vf/+rWvXbqvjg1Fa1Kn3Jqt9+V+37GrXq/PTzL3DsLf9u26Fz9174nRg3Ebod830XBwoX2+279x06lix0Z3VcxMJ7NnZeko8d2rd7u/DZClzsOx9ahBPHWfWCqi7gBdyyGDpVsy90NH5ae3Tt2O6fVs2b/t6wwc8/1a75Q/XvqlapXOmbb775plKlypXwwamtUiX6kpUqV6n6XfUfatb+6ecGDX9v2rzVP+06du3Rp9+gYSPGTHD3mIG1w6XLV0RDswMJcJiJo1DGC12XsO7cIPdsoLZAITN6BXy2Fs7znuHhPmHMiGFWvKCSC3gBtyyGTqVsCx3tn9b2bVu3+POPRuip31erWqXSN19V/PLLL7+sWPGrivjg1FYRDB+++qZSlarVvsdjb/THny1at20P34mBQ4aPHj9pKr3YYrNDmonrvOpOCgPSezYpZJLP1tRJ40cPHzLQshdUdAEv4Obw0LHl09qyeZPGv9avWwc8tfI3X31Z4fPPPvvss88/r/A5Pji1fQ6GDxW+/OqbynDsderW/7Vxk+Yt4TvRs0//wW4jx06cMm3m7Pm+/kEhSICDTPwACmVc0nnVnRQGLuH4+wFyz46JCg8J8vedP3vmtCkTx450G9y/T09LXvB5Bef3Am5ZCZ0K2Rk6Nn5aG/5S78daP1SrWvnrihU+K//Jxx9//PEnn3z6KT44tX0Chg/lP6tQ8evKVav9UOvHer80xO9Ehy7de2PtcII7NjtIJh6LmTgtHeqcOsq4LVAYwHt2LLlnYyETPltDB/Xr3b1LB/Ne8IkLeAG3rITOp9kZOjZ/Wn+qXaN61cpff1mh/Ccflfvggw8+KFfuww/xwamt3IflypHX/eiT8hW+/Lpy1eo1av9U/9fGTZu3atOuUzd6sZ3sMcN7LsnEV2LpcJdQOrype8C6KRQGdmFhYCW5Z8/1nuExmX62unVq16ZV86bqXlDOBbyAm8NDx+ZPa51a339X5ZuKFcp/XK5smfdLly79fpky+L9z2/tl3n+fvG3Zch+Xr1DxmyrffV+rTr0GDf9o1vLvfzt27fnfgMFuo8ZhJo5DURG0dMhOXc9tQgkZDwCLFAYicNgB79njRrkNHvBfz64d//27ZbM/GjZQ8YL34YRKc+OmjJzsDZ0sfFqrVa30FXhqmdIlS7z3XokSJUuWLFHiPee2EiVKlsCXLFGydBk49q8qVa1Wo3bd+r/9Ti62PcRMfA4pHUbTmSjW69A7YLFKJpl2iCaFgTniPbsH+Wz9/lv9ukovQDdwei/glrXQKZl9oZPFT+uXn31SrkypEsWLvvtu0aLFihUrWvRd57aiRYsVxZcsWrxEqTLlPvnsy2+qfPdDrR9//rVx079at2nfGTLxYfTUaelQ6HUYELCwkkkKAxSwhsE9u3P7Nq3/atr4159/rPWD3AvQDZzeC7hlLXSKZV/oZPnT+lHZ0iWKFSn89tuFC7/zzjuFC7/t3Fa48DuF8SULFylWonTZj8pX+Kryt9/XrFOvQaMmzVvhqfcdSEuHs9VPXc+8Bmy9qAPWbFoYGNgXAatV8yaNGtSrU/P7bytLvQDdwOm9gFvWQued7AudV/i0lixe5O1Cb75ZsGChQoUKFnzTua1gwUIF8SULvV2keMky5T75vGKlqtVr1qn7C2Ti/5DSocqpk+as7olY0l7xAZRwVAEsKAz8A/fsX+rWqVm9aqWKn4tegG7g9F7ALWuhUyj7QudVPq1FCxfK/8Yb+fLlz58/X743nNvy5cufD18yf6HCRUu8/8HHn335zf8gE1c/ddqcFdgkhgMs6BUz9rAKYNWuUe1/33z52ccfvM+8IJ8LeAG3rIUOiZ1sCZ1X+7S++Ubu13PnzpMnT+7crzu35c6dJze8ZO433nz73fdKmz91aM4yNonxAcsH2MOTzQNW6ffepV6Q2wW8gFvWQgdjJ3tC51U/ra+/nivXa6+9liuXk586vGUueEsrpz7eJQELzgfdgIcnN5PQeU1b6LwiYGn9tL6eN2+ePHny5HXyey28Zd68eV0OsKx9t9AN8uXOlRfdIC9PgLiZhE4eDJ1cufNZAawspYQ2f1pzv1Egf778+Qs4eeWwQIH8+QsAPrsGYFmrDGCvGCoDcNEuCIAFB+T0XsAtK6EDjlEAAKsg1LBI0d08YGkpumft00o9NX+hQgULFXrLyXuzbxUqVIjgs/PWsKz1Xnp1k/ReqisBC07orbd4F5+bInLQMZSAVV1CazADWOq0hiwX3SWe+k7hd94pUsSpyW9FirzzDh66k3YJLbBbZsvZLUrAKlnsnUL587yWJ3+hd5zeC7hlMXSYixQrqQJYEuLobKvEUZh9VrlhqQCW2qeV/oyixYoVL+7U4wXFixcrQr8SzsvDsondAm5Q4dMPy0gAy+m9gFvWQkfiIiXLfPhpBRPAsuGGJYo1CBsoZDWs8aPVUkLFDatI8ZIlS5Vy6gHOUjQuybXWSZnur3DRpt7o5F7ALSuhI4+d91/xW4+zzzKxBjL7zABr+BA6SohaDSZdQgJYpcqULevUChmyi0RJ55slfCV2C/tulXJyL+CWBStbtlTxIpIa1itWU+RiDdukYg2K2WccJfzp/374rsrXX0i6hLQI/dFHzixBVo6wzqTXWudSa3jlZvEbbyJgfcTl6rjJ7SMELAlUvFK/ihZbTcUaqN4oABadff6raWMGWOU/EmCT/YryTqzxqkiAS5UFwKr8rRPpYVkBrPEaAIs6IzduMlPxkVdgBJl2h5RiDSjoTgELZp9xlPDTjxT3vHKffO68Ivpw5nLA+qj8F19X+e6H/3MaxdHsAyy+c4GbMniyEbCYo2prZzPAknSHWCXNWbcUKc9cBlhCRmhwTfdsBCy+1oqb+eDJNsASHVWlO2SFf0OLOpWdcgukasVOOHMCWJgRGntrTnYCFt8cyk2wbAcsZDWYdVSV7pAab1QArG+dcM22vGJngef+3wAj7yXMVsDiy9m5EcshwJKwGkxoWJTVYH4yR1bUqeFs9r0CsCRUEvXOrEE3P2cvYNXgxq1GjRp2ACwpq0FJwyKsBrUfIRZ1ajuXySp25seh1KkkWHPfLdTcdc1qyG7Aqs2NW217A5aE1aCgYZU3y634qa4zmUqLgVbszI5DSci65MxpzV3nawmzG7DqcnN5yxHAorxRa4AlYTWo5kiSH+FEJh2cNG0xfPs94bkr5zcZbVRWwtL5pvpsB6xfuLm45ShgibxRq4BlJUf6paHTmLqICow+ywDrL8ZzH2XCcwfaKClh6bvmngOA1ZCbS5u9AEvCG7UKWJIrh6So84eTmHjkJkR3RsNSAJbAcw9YutxQPPccAaw/uLmwOQKwRN6odcASrxyNmjRzClM/ciXRndGw/lMAFuW5A21U/zz3nAGsZtxc1nIKsMhkjlXAUi75sgRYjZv+1dL4xloM5o9cAVgDhMGceT4KwNI/bTSHAKslNxe1HAYsS3ufzQlNlihqHrBa/2N0U+uJFjC/gUIBWJIjd23A+oebS5r9AEscJbQOWJKijkkVup2xTUiAldIUkklvc4o+5o/cFQGrHTcXNIcAliVl3M+tV6E7GdnUKnZFzMrom9VMNIygew4CViduLmc5CVgvnjy0Dliin1oHLFbU6WZcI/BsvsVgXkbfrD6y6wJWN24uZjkNWBI/tQpYkt9gDbB69jKqmd4nzbcYVPZ+zFGMPhtAbjRHAasXN5cyewKW6Kf+mhb+kt9grs/f15gGb2s+AVZrMRAalgnRndGwXByw+nJzIXMQYEnEGmzxU3mff6ARzfqGIAGeTYnulvSR9U3DylHAGsjNZSynAeu5dcASxRps+Q3Y5x9qOIO3NX/iZhNgU6K7QMPigAXOyM1FLOcBSxRrsA5YIjFJ628wminf1vyJmyTAAg3LlOgu0LBcGLBGcHMJsytgScQarAKWhJhk+TcYy0a5mX9b8yduQnRnJ24contOA9YYbi5gDgMsUazBOmBZVuAcbySzutLM6iZI8yfu6oA1npvTmx4ASxLCVgFLVYFzsnHMvDSF+bc1v2vb/Opa1wSsydyc3OwCWEysQbN+37eVv7IOWCIxyd3DKKZNS8f825oQ3RkNiwMWOiM3pzY7A5Yo1qBdvy9/ntesAtaUaTOMYRaWxprhjaq+LdKwTIjuuqdh2QOwZnBzYnMcYEnEGrTr931awSxgzfQ2gmlcGmuGN6omkExoWBywJM7IzWlNH4AlhrB2/T4VjfN5+jcr0hTWAEtKwzIhugs0LA5Y87g5qdkLsASxBu36fdWrartzyDTOffRu2rV0rAOWhIZlHKK7nQDLh5tTmt0BSxRr0K7fV7ig1jvHQr/F+jZhcFKb+JfVyRwV3igHLOqM3JzQHAlYErEG7fp9ZT+yducI1LOpTXprEv+yPpljFN6o3QArkJvTmV4ASwxh7fp99X8zc+dYpl+zoqWjRfyLEd05YFl1Rm5OZvYELHRT7fp9dWtr1u+DEJbdOcL0alrEv6zMPqtN5nDAMueM3JzK7A9YEjfVrt/33rsa7xz4E+DOEalPYweuTfzL2uyz2oFzwJI7IzcnMscCFnNTG/T73n1P451Dl6YmTWHTgWsALAMQ3e0KWDHcnMb0AljkJ0yw+SdYvHPo0Kxo6dh04BywNDsjNycxnQHWq/wEtTuH7kyT+BcZnNRw4OIoIQcsK87IzSnMmQBL9Sfoy8RJb63iX1bUZVRmnzlgGcETuGXJnB+wturJVKUptIp/4eCkBsASRwk5YOnWE7hlyVwBsHbox6xq6WgV/8LBSeuApetRQpf2BG5ZMtcArD16Ma3iXzA4qVX8CwcnOWAZzBO4ZclcBbAO6MPESW/t4l8W9ftU1GU4YBnBE7hlyVwHsI7owdSlKTSLf1nW71NRl+GApVdP4JYlcyXAOu54s6qlo1n8CwYnNQCW3sUaXNYTuGXJXAuwTjnatIt/VaqoXfxr3KSpHLAM5gncsmSuBlhnHWvipLcN4l/5cmsV/0KxBg5YRvAEblky1wOsC440dWkKG8S/yn+hTXCUijVwwNKrJ3DLkrkiYF12nFnV0rFB/Ov3P7UJjuperMElPYFblsw1Aeu6o8wG8a8atoh/DeeAZTBP4JYlc1XAuu0Yy6L419s2iH8FLuOAZQBP4PaqAeRigJXuCHt18a/S2sS/6MtywNKrJ3DLvgByEcB6aH+zo/iX8mU5YOnKE7hlewA5P2A9sbfl3MsaXXDU1TyBm84CyBiA9cK+5vjz5oClD0/gZtAAcqkY5oDFD4ebsX2EAxaPSX443DhgccDigMUBiwMWBywek/xwuHHA4oDFAYsfDjcOWBywOGBxwOKAxQGLxyQ/HG4csDhgZdfWWA5YHLA4YHHAyrHzztnRHD5LyAGLAxYHrGw5b5uGn0vZMPzM1Ro4YHHA4oCVTedti7xMYRvkZbgeFgcsDlgcsLLnvG/YIOBX0wYBP644ygGLAxYHrOy0l08zM+5YB6zONkgka9J0p4DFNd05YHHA4oCVPYClZWuOAFiatuZQwOJbczhgccDigJVNgBVnw5ovTXsJKWDxvYQcsDhgccDKJsA6d1r7IlVNm58pYPHNzxywOGBxwMo+e/bo/t2bVy9aBay2rf/SvKq+eas27fmqeg5YHLA4YNkZsCaNG+U2uH+fHl06WAesipWqVq9Zp16DRk2sA1ZKatqVG3cyMp++5M7IAYsDFgesVwGslSuWLw3wWzh31vSpVgErV+58BQsXLfF+uU8+twpYUavWrtuUuHPvwaMnOGBxwOKApXfA0rRIxmGAdTLp8P7d27dsiF9jHbC+KP9R2VLFi7xVIK91wHL39Jo939c/KCScAxYHLA5YdgcsG8frtK3qO3LcUVzK548f3Lt17dL5M1YBq8Wfv/9W/6f/++G7Kl9bBSzxwCdwwOKAxQHLIYClfbxO4zLkMB2Qv60B1ujhQwb817Nrx3//tg5YagduDrCMEJQcsLgZELC0jtdpmlYZMny0vqZVVAFLcuBWAcvKgcsAy2BByQGLm1EAS/N4naZpld//1DqtYvdOvwSwVA/cDGBpPvAJ7p6GDUoOWNwM4CMaxus0Tat8VF7rtIojqUnWDlwKWLYceEddthg4YHFzGcDSNq2ST+u0ik64lNYBKydaDHDg+pdr4IDFzWiAlc3TKvojf5s5cE2CWDa2GODADaUvwwGLmyEAK5unVbSRv0+fc0inX3bgWgSxhAPX2GLAAzeoIBYHLG5G8BGL0ypTNU6raCN/R692NDXpxRNNgli2tRgQsDQJYnHA4oDFASv7AUvjtIpG8vcUHXEptSj4aWsxEMDSIohFAUv3088csLgZCbDOaJtW0Uj+bqOV/K0XBT9NLQYKWFoEsQhgGUmugQMWNyP4iJZplewmf+tFwU9Ti4ECliZBLAQscy0Gnc/mcMDiZmjAym7yt24U/LS0GATA0iKIhYBlrsVgnGFCDljcjAdYWsnfWn+DbuUaLAGWJkEsACxzLQZzCbCuo5IDFjeDAJZW8rfW36B1G7IDGmcWAEuLIBYAlrkWg/4SYA5Y3JzPR7LrN2jdhuzYTr8SsDQJYlX49ENzLQZdJ8AcsLi5CGBp3Ib8tuG4lASwtAhi/dW0sbkWg80JsCGIWBywuBkLsDRuQ65hZC6l9Z6ouRaDzQmw0ZijHLC4GcFHsnkbci2NXEoHUZPMAJbZFoOtCbA5eDYAEYsDFjejA5ZWLqW25aLLVzh++lkKWGZbDLYmwObg2ViLvjhgcTMkYGnlUmpcLjpOV3INz82euK0JsDl4Nvu2eidiccDiZhzA0sql1Lhc9C+Ny0UdK9ewZ4etCbA5eDb7tgZaQ8EBi5shfMQ6lzKbl4s6Vq7hYbqtCbA5eDb7tuqjk3oPSw5Y3IwMWNm9XFSncg02y3+Ze1tzo5OGCUsOWNwMB1hal4t+rXG5qO529VlOgM3Cs7m3NTc6aXrk+uc1cMDiZgzA0rpc9G+Ny0V1vavP9D5pFp7Nva25I1ch9psQsZ5xZ+SAxQHrlXzEMpdSg1wDApZRdvVZk/8y97bmjlyN2G9CxDIEr4EDFjejApaWXX0AWBp39enJUW1apWruyLUR+02aovpuE3LA4mYowNKyq88S+VvxI/7VuKvPYbM5ti760iiSbFhFLA5Y3AzhI5qWi2r9Ed9p29XnuPE6Gxd9aRVJtt4U1X1ccsDiZnDA0rqrr4C2XX26mH6Wvq2tayhMeLImLA6THoPyzHXcJuSAxc2IgKV1V58GuQYALGtyDXZfpWrzGgoTnqwJi8Okx2By5kbQa+CAxc0wgKV1V5+W1Vc/1f/NmlyDA4cJNa6h0CDhZ3LmlgVmdN8m5IDFzRA+YlVfRtPqq1Jlrco1qE8/O4A5aoNIsgmLwzqvweymL51X3TlgcTMwYGlafVW0sFW5BvXpZwf2zbSIJJuwOEzO3CQDVuKzaptQ14HJAYub0QBL2+qrmtWtyTWoTz/rYpUqASxVnqz1pRsmGbAlfJa8rnjoOi5iccDiZgwf0bT6qntnq3IN6tPPetsko2SOmrA4rCtimVwoZfgsvq5q1f0Zd0YOWBywcgqwrMo1qE8/27JJxiHMUetELOuChQp8VmX2O1wTmgMWN6cHLKtyDerTzzZtktEHc9Skx2CSAVuX01FrE0qq7mKTQedcdw5Y3IwEWFblGsxMP6v/CnWqu06YoyY9BpMM2ORCaXHYW2wTilV3SZPBIBp+HLC4GcNHLMo1qE8/q/8Kdaq7OnNUB0QskwzYusCMude1UnUXT13H1FEOWNyMCljq08/qv0Kd6q7OHNXDGgoNGbAVfBZfV1XEfoxa1d1x1H4OWNycE7DUf4WZ2RxbNsmor6FwNBHL5EJpok6hPHTVNqFYdRebDJJTF1NgEaBfcmfkgMUBK+s+ovIr1GdzbNkko76GQgciyYoLpcmhm+Cz5HXFNqGk6i6eulizk6TA4o1S5wozHLC4GQuw1GdzbNkko76GwoxIsiOJWCaHboLPZoiyqlV3sWbXR63qLgK0rkOTAxY3Y/iIymyOTZtk1NdQqIsk68BVJYduZdOX6tYN1XX1YgqsKoklvq+OBRs4YHEzGGCpU91t2Ztjy89wGK/BBJ+VzH7VNqF46rnUqu6q1H7xfffrv+rOAYubQXxEhepuy94c9Z+hrjmqAyKWgM8mzH7J60rahOKpi00GVQ0/1WNX5XG85M7IAYsD1qsDlk17c9R/hrrmqLqEnz54DbLXVdWEFqvuYs1OdTdhR7Wqu8jj0LmuOwcsbgbxETXmqPoaCvWfoa45qi7hpxMillnemdgVVRUdFVNgVUksyfuKPA6D6LpzwOJmNMBS/xnqIsnqmqPqEn6qRCyH9flVF+eIbULVJoOYAr+pVnUX31fC4xDbouK561gmmQMWN4P4iNrPUBdJNqM5qi7hp0bEiog2IWI5sk0o3UMhVt1Vh3PEY1dlyqouohDPXSja6biI5Whn5Cazl+zh5UvuI+YAS10kWV1zVF3CT42INXaiKRHLwbwGsU2oWnVXXaaqCtCqPA6VcW+ZYMMLDlgmzshNbk/Zw9Onz549f/HiJfeRF4q+mYw5qq45qi7hp0rEaqVGxFL8Dge2CVVVksWanepuwjJqVXfV3bEmRTtZEes5ByylM3JTWCZ7yMx89OjxkydPnz13OGjpDrDUNUfNSPipEbEqVtLwOxy86UtlmlA8dlWuuwjQxdWq7mJbVNJlEHJgGXVUz6qjDnVGbkrLYA8ZGffvP3j4MPPRYwQtDlhmNEfVJfzUiFi5cmvaVq8XgRnVJoPqLJKaZKHk3MW26M8qVXcZt1++60uXxAZHOiM3E7vDHu7cuXv3Xnp6xv0HCFqOxCz9AZa6hJ8qEesL9d+hJGIpeA0KgRnHtAlVh3NUb5Ti+6oK6qju3ZBtU6UILeuL6rMl5kBn5GZiN27cYA83b966dfvOnbv3ALQyHz1++sxRuaFeAEtVwk+ViNXiT43b6hWrCeW8BoVegwOq7hlqVXfxRqn6vqptUbFoxw5eJpMsVx3V8+ocxzkjN1O7cuUKe7h69dq16zdu3Lx1+87d9Iz7DzMfPXn2/CUHLAQs1d8xWuu2esVqQgWvQaHX4LA2IdbsJCmweKMUAVryviKPQ3VfvXjwlNtPrpQUoWVMLFq10+cmCoc5IzcVS0tLYw8XL166dBlg6zrFrAcPHz156gjI0gtgqf8O7dvqFYpYcl6DZb0GhzApTVTsxXNXVZgR26KSLoN48ApuP0Fo+fyzTMRPn9M5jnJGbmqWmprKHs6dO3/+QtpFAK1r12/cun33XsZ9x0CWDgHLhm31CiKW5U1f8h+iGH/WQdVdfF/VVYxil0Ft/bNMJln+wrLVOTQJ1iev20HOyE3VUlJS2MPp02fOnE09R0AL71l37qUDZD174aqApbqtPkR9+bOCiCXnNSh+iEKvQTH+7LA2oSpAqwrqqOq6izmw/EpJTl7OxJKNE+p6E4VjnJGbup04cYI9JCefPHkq5TSCVtrFS1euXr9x6w65Zdn5kqUXwJIyR9WXPyuJWApeg+KHyPUaLI8/O6JN+OKJBKDF912qVnVXnZ4UcmCZYINcdVQm4idbxqjTdaoOcUZuZuzo0aPs4dixpOPHTyQjaKWeu5B26TKFrAeZj+07NaEbwFJf/mxKxLLIa7C8OEcx/iyXdXdA1V1VYWaxWtVdLNqZcPtlRSz6wrJpJHr0MuqZTqdzHOGM3MzZwYMH2cOhQ4ePHDl6LOn4ieRTKafPpp5Pu3j5KiSG6fa+ZOlmQF4KWFYVsRQ/xKJeg2L8WSey7iZVd/HgJV0G1fXP8islQWj5/LPs6GWbKCTC7jrMCR3gjNzM2t69e9nDvn37Dxw8eOjwkaNJx0+cPHX6TOr5CwhZt++mP8h8bMdKln4AyzoRS/FDLOs1KMafZW3CKMUvcUSbUKi6iwevqusu5sCM2y+XAJOpjsoW1tMkmN4pJQPfuiU22N8ZuZm3nTt3soddu3bv2bt3337ArGNJx5NPpZxJPZ926co1yAvvP3z09LnLAZZ5IpblTV9yvQbF+LO8Teip+CWOVElW1adQlbEXc2D5ckLZC9Ojl40TyqhnEmF3/eaEdndGbhYsMTGRPWzbvn3HTgCtffsPHDp89Njx5JMUsuCSlfHAfmmhfgBL+UPkvAbFpi+FXoNi/Fn+SxSy7jpRSX6h2mVQHUZSXCllm4Lk00iyJJjeKSXrVBmxQac5ob2dkZsF2wRGHzZv3rJla+I2BK29+w4cPHzk2PHkU6fPnrtw8fK1G7cgLXxiJ4k13QAW/SEKXoNCYEau12B5/Fkh6y5rE65UqCQ7oE0or7qLRTtJDsxOXi6TLNv1RdsMpGpHk2B69gSiJY1RWU6oxz6hnZ2RmyVbB0Yf1q/fsGHjps0AWjt27tqzd78AWXDJunodau+Zj+2DWLoBLAu8BsuLc+S/RCHrLm8TTleoJDty+zOpuotFO/HkJdx+uQSY7IVpm0Em4iennkmE3RmxYbc0J9Qdd9S+zsjNoq0Fow9xcfHxCevWb9i4acvWxO07CGQdTTpxMuXMuQuXrly7efve/Yf2QSw9AZaC1yDXa1AszlH8Enmb8Gu5rLtCJVneJkxxVJuQFu1Uc2DhSikXbJCNT8rI/fL9zwSiJRIzePhCTsj6hPrjjtrVGblZtlVg9GH16jWxsWvj4hPWbdi4eUviNgpZcMk6k3oe0sLb9zLsg1j60f031bQDwFLoNch/ibxNmFch6255Xb38pziy6q627Vq+nJC+sIyJRap29OxlmlgyiRmB2BChmhO+dF3A4mbFosDoQ3T0ypiYVavXxMbFJ6zfsGnLVoCsfQcOHUk6cfL02fNpl6/aDbH0A1hSgRnFL7G8h0Iu6255Xb3ipzhSdFRSdRepssKVUk7kkM0/y1bnyDdRyHSh2TZGk5wwWa85oR2dkZs1CwejDxERKyKjoqIBs9bGJawjkLWbXLJOppw9l3bp6o3bd+2CWLoCLMUvsbiHQiHrblklWb79WR/ThLIcWMk8owgtUx2VkfspV5beKQlEyyRmBGID252zUv85of2ckZtVCwGjD6Ghy8PCAbQAs2Lj4gGyErfv3LPvwOGjx5NTzhDEsssdSz+AJfwSy+PPCll3WZswn+KnKLY/y9qEaxy+m1CxTVW+nJC+sIyJJRPxk2tiyeYnWdmOKTYIOSHjjp7RZ05oN2fkZt2CwOhDcPDSZSEIWpFRK2NWx8YlrN+4mVyyDh1JSj4FpXdArPuZOb7dRD+AJVucoxh/Vsi6y9uEZRU/xeL2Z3XRUQdW3YWjlws2yOafZatz5AoVsjcmfQZGbBByQtYnjNV7TmgvZ+SmwfzB6MOSJQGBQQBay8MiVgiQBZesXXv2HzySdMKOiKUvwFKMP8tl3UfJZd0VP0XeJqyi2P6sPk2oi6q7XCaZvrBMZVWWBMs1sUwlZoTVG31Uc8LNQk6oS6FkOzkjNw3mS4w8LPLzW+y/JCAweOmy0LDwFVErV61ZG79u4+atkBYePHIMEAuzwvQHj3J4gEJH28GF8Wd5m3CpQtbd4rp6xfZnc9OEkt/iQA0/eqWUU0dl00gyET/5JgrZ/KS4nVA9J1yomhPqbwO0fZyRmxabT4w8LFi40Md3kd/iJQFBwctClyNkxcYlbNi0ddvO3QyxLl+7eSf9QQ77lI4AS76HQv5TFCrJinX1iu3PZpepSn6LDqrucsEG2a4v+cJ6mUIFZXKYSsxAFswUG+CVB6jmhOyddbg8xy7OyE2TzSaGD3PmzJ07b/6Chb6L/PwDAoOXhYZFREbHrFkLaeG2HVLEugWtwucuBFiKnyJXSR4hV0lWbH+WtwmrqouOqlbdzzmo6i4rYsmYWLJxQrkmlorEDCM2AEY3VM0JF6vlhI4gczjcGblpMy8vr5leXl7kYeYsb+/ZgFk+vn7+SwCywldExayOjV+3cUsiIlZScsrZ8xevXL91937OVkZ1BFgqTEoELIVKsmL7s6xNWNDcNKFYdZ8rGc5xcNWdvLCszSBfnSPbREHf2FRihl0qhZyQ0fuHquaEe2hOSHZRvHAtwOKm0Tw9Pad5enqSh2nTZ3jNnAWYtWChr59/QNDSkLCISEgL5YiFhfcHObqlV0eA9VIu6y5XSba8/Vn2WyTThGLVvb+6hp/kx9i/Ak1emLQZ5AvrZQoVlMmhIjGDWbCQE36tmhOy1miQNCckZA7dld1z3hm5aTV3d/cp7u7u5GHKVA9PAK1Z3nMQsuCStTw8MlqKWMdPnk69cAnKWDmaFOoNsBQqyfI2oZt8+7Pit0jahJLdhOrDOZIf47iqu3T+Wc6VlWliydapStn9TKLCJCdkt8qR0pxwBc0JyS4KUnbX1bqvHHdGblptwoQJEyZOoDZx4qTJ7lOmekyb7jUTIMtn0eKAIEgLo1etAcTatnPP/kNHj5+EMlZOJ4U6AixRJVneJgxQbH9W/BZ10VEbqu4Ok8SSVu1oEizb/yybn5RJzGAWLOSErNHwP9WccLKQEwrLc0hvlJTd9aWKldPOyM0mG8sexo4bP2HiJPcpHp7TvWbNnjt/oe/iJYFLQ8NWRMcwxDoMhffzF68gtyHnOoV6AizFunrFb7GwTFUyTShW3aura/iJVfd4h1fd4fDl44QyJodM2F0qMQPHz3LCgqo5YTvVnDAmNmHDlu2k7E5WyOqK2ZDDzsjNNhvJHkaOGj1m7PgJEydPmYqQNW+Bj59/4NKQsBWYFW7aun3X3gOHk5JTSFKY8TDn6KO6AyzFb5G3CYeaaxOK25CLZq3qfsMRVXcJV1a2iYK+sYrEDOOeyXJClgZXV80JheU5RLiQVO6STp4hbHc9MRty1hm52WjD2IOb2/ARI0ePGTd+4uQpHtNmzPSeO99nkX9gMEGs+PWbtm6nZaxzaVeuw2cwxz7+egIss9ufFctU1UVH1YdzxKr7YHVJLEdW3SEJpndKcvry+UlTiRlGbGBkd5OckOkWdlbmhMGhEUSyYfvu/aiUrDtmQ446IzdbbRB7GDx4yFC34SNGjRkLkOU53ct7zvyFImIlbNicuGMPOBWURq/m6BVLV4Cl2P6sWKaqLjpq6Ko7U6iQv7GKxAxTslfPCUsLOWEtaU7IZr7JLgpSuSMbGSXMBv1csXLSGbnZbP3YQ/8BAwcNHjLMbcSoMeMmTHL3mOY1a848QKyloeGRK1evTYAyFiaFp0EIJCevWHoCLGmb30QhSjlNKPkx6hp+YtW9jUQSS/JrTKvujihiEYimbyxTLZRmwYzYwMjubPeGSU7INGZ60JyQ6ICRsvuqtevIBLQemQ056IzcbLbevdlDn//69us/cNCQoW4jRsEla+q0GRLEgsI7SQqPwmcQKg3pOXbF0hNgSZepmmsTSn5MNlbdHbT++f+9fCqfn1SRmMFLpSwn/FY1JyynmhPSPwGp3OG9Us/MhpxzRm62W/fu7KFHz169+/TtN2DQkGHDR44ZN2HyFE8BsZYtj4iKiY1fj0nh4WPJtNKQY80cfQGWYpmquuioWHWvIxnOEavuJdQlscSq+0KTqrvwc+xfxJKvUzWVmGHEBllO+KWQE+ZXzQkbSXJCt1HjCBWLKBdKmA2kO6qnfV855ozcsmCdO3cWHrp07da9Zy+ArMFD3UaMHksRa76P35KgZVDGwqRwF1QaTpIrVo41c3QFWHKFKIXoaI5U3YWf47Ailky1UJYF4/mz3TmM3m+SE7JtX58qc0Iiq0PK7gSmzTAb9HLFyiln5JYVa9++vfDQoWOnLl279+jVp2//gUOGjRg1dsIkiliLA4JDwiNhMnfTVuGKlZaTzRxdAZbaNuQoseo+UV3DT/JrJJJYYtX9L7HqPlapMEOLWGcE6qjdi1i0z2AqMcOIDeo5IRPFyq2aEwJKt+/cncj4jZtEtufontmQQ87ILUvWpk0b4aHtv+06dOzctXvP3v/1Gzh42PBRcMea5uU9d4Hv4sCl0H2GzyC5YuXwmKq+AEt9N2F2Vt2Vuu6OLmKpSMyIE98mOWFj1ZyQ5cFfSHJColJB7pVke47AbCA4vU+HzIaccUZuWbNWrVrRh9at/27Ttl17gKxeffoOGDwUEWvqNC/veQsXYVK4EioN9IpFmzk5VGnQFWApREfFqrufZDhH8mvUJbHEqntNyc8Rqu5U111JHXXQckIViRmG0SwnHKSaE36omhMCStf9pSGR8evcvXffgUOJKpYaswHrDTf1I5WcI87ILYvWvHlz+vBXi5atWv/Ttl2HTl269ezNEMtj+szZ833+P3tXHS9VubU/4169ttfAwGtgY2ODICEoIKUI0oiASHdKg3R3d3d3d3fnobs7/H7rWet997tjzgwczpk5h73/mj/PwMwzaz3rCfouEdMwhUcsOubsjcVm8YgCLGcb8p1k3VWuu5BY/R0xyUJiXQ/Pd9QYKnV3jm0n1NrRDJ47oc4dlS4Klp/hOBqasuFaggUs/7ndJ2vWrPIiW/YcP+X8hSCrcJFifxBiVa3xV90GjZu1bNOhM+VvD+ERy7Kpxl5jQGQB1nX70cyR4Wex7gWNSCyLdf+P8ee4WXdV/+yISRYSa0+YSCxDe2YJG9ROqO+EZcydUBN3L3rthJ9+mYLtOVwBzWp3KBs4WCeSlQ2x8GH0n9t+MmXKJC8y/5glW/afcub6NW+BQkWKCmLVrteQrs8du/TozSOWHHPWx26LXGQBVqyw7pLr7pSO2kmscPmfrbIv3Z3jvRPqGLA0njuhdFFwjB/DNKdieSkbJgnfEGnKhjv/YfSf238yZMggL77/IWPmLFmz//RL7rz5GbEqVK5WE0thm/YYscBigWCxtcjdBYDlXfXlHYll/DleRRQqYcbRpqrKCYXEmh9+EssSNrh2wuaeO6FugH7W3Am5nxC0O7/rEJQNmm+IiBHrjn8Y/ScGT9q0aeVFuu8yfJ8xc5ZsOXLmzpO/UJFiJUqVrVClOv0MEtNg2lStFrljsfTzH1mAdWdZd/l7nIEN3iTW3rCRWLo7R++E4zx3woKeO+EjshNy1CrT7inTpGe1e8EiHDJTK7iy4XoCBCz/icGTKlWqVPLi2zRpv0v/faYfs+bImQuI9WfpclgKGxnHnLG2ZvFYCx2PLMCyF8mQLMm7Ocdi3ZMbRRSKdVd/j2pT9SaxtP/ZTmLF9Zf0pj402HZCrR1t7LkTJlM7IZ0auJ+Qafd3P/iEU7G8lA0dhG+IVGXDHf4w+k9MnuTJkyeXFylSpkqd9rsMGTNnzZEzd94ChX8vXrIMMQ11eMSyN4uv4q93bP38RxhgxYx1V3+PtKk6SKySQmI1s5NYC4TE2hcmEkvFjtruhCPNnVAHJefx3Ak5ahW0O1N3ISgbNN8QUcqGO/th9J8YPV988cUX/OLLr75OkfLbNOky/CCI9VvREqWsY04HW7P4Uv753x9bP/8RBljekVgW617Hu4hC/p6Hpf7ZKR21k1i668tOYkWFicQKtBNqP2E9z51QdVFwwRnT7olfeZ034W9SM07nCa5s4Dd+OiKUDXf0w+g/MXuS0YMXn372+Zdfp0iVOl16QqxffqWfwT/LGMecbmb8ifz8H4qln/+IA6zbYt1VrrtqU7WTWFkc/mchsQY7qnPCRGLZd8Jlnjuh7jfLae6E3E/ItDtTdwGUDRWq1OBrQ7TKhhsJCrD8J4bPh/TgxUcfJ/vsi6+Sp0ydLkPGH7PRzyDJGp3N4iP453+xzvA9GSs//xEGWM7mHIt172IUUbhZd2lTdcYk20msUkJiNfcmsfaHh8Sy3QltO2Evz51QM3fvvPEqd9Y/eP899z3Am3AwZUPHrj15tHQpGyJhxLqDH0b/iemTlB68eO+DDz9O9vmXQKxMWYhp0DbVekbouMrwXRXN9zvBAdatsu7Spvq2QzoqJNbHjtRRB4k1VEisJeElsXiq1NrRhZ47YQW1E2aTnZDnSqbd/33vveyAfvFlDpn5MriygU86qyxlQwSMWHfuw+g/MX7eevutt97iF+++98FHhFip0nxHTIM+5nCLXGv++YdcRr7fOsP3eoIHLN2c411E4UqYsZNYDwmJ9Yw3iVXGEeI33DHFhofEumnTjtp2wq6eO2H6NCk52p0roDkp2aVs4Mkyb3BlA6A6IkasIB/G+iF8GFk2/Jr/xPhJ8nqSJEnw4o033076/kfJPieBHwgWW7M4qFH5fusM39iTjkYaYIXKuqs2VWdgg53ESqb+IkeIn5BYwx39z+EhsdROqP2Eczx3wtLGTshBYHjXLOcIpmzgQPum3soGGrEiItw94IfRqk3y/jBasmEA1kv/858YPy+/8vLLL+PFq0neePvd9z+iCF/LplpMdsJG/KHqM8B5dI8lgiUCAcsoorBY996KdZc21cLqD7KTWA86/M9CYmV3FNYLiTVM/UnhJbE8dkJdntPBuRP+nC0zRzYk+zDp26+/wg7oB+7j4NFngysbOomTQisbNnA304nT58NeUej8MOrapACAZcmGGbD4x+q5559/wX9i+rz4YuIXX3yRXiR+6eXX3ng76QfENJgtcqXLWxm+PXSG73wLsGKFYIk0wArMuiutu/xBznJCh/9ZSKzPHNU5FexTrCeJFb6dUGfMTDd3wmZqJ/zj90L5f83JUizWn3kpGziz4avgygY4v9mfEyH9OfgwGrVJnoBlFFMyYL2tfqxkun76mWee9Z+YPokSPfdcokT04rkXEhNivcf7CuJPVIZvNSvD16Pq864ALFVE4Wbd1YfWIR0VEusNR9eXkFifqhA/9Sc5mijUj4KhxIqQnXCs2glbGzvhbwXyQIr1Xepv2AEdTNmQPeevzDcEUDZE1oh109HzZgKWWUxpByyHMeuJJ5588r/+E9Pnqaeefvqpp+jFM4meT2zZVJHhm9vK8AVgCeuuzoR3FWC5WXf1oXVIR4XESu1NYj3nqM7J6ZhivUgsXDbCuxNu8dwJSc3BswXT7rwNQdnAwaOPBFc2VBInhalssI9Y4XcUhjRh2YxZ9pWQfqseeeSRRx99zH9i+jz++BNPPP44vXjy6UQvqKpPneFrHt0VweIErFg5YUUeYLlYd9Wm6ohJdhIZai9whPgJiZXTTmI5TrFGO2E4hA3/eO6EI4ydsE7NqizFKpDnF27PcSkbOLMhUXBlA3dw0IhFA/zSOKm/jB0OS5kqDcD6z4MPPvifh/wnxs/DDz/yyMMPP/TQQ488RvuKyvBN5fyCOwEr6Bc8oQGWwbqrNlVvEquAI3VUSKx/qT/JTmLpJgovEmu+yh2LpV+FEHbCC2onXO/cCaX0GvYc3oRDUDbwaBlY2UAjFrqZFiy21V+GNxfrtq+EWtLyr3/df//9//q3/8T4eeCBBx984IEH/v1vrvoM+AUXwAr9C57QAMtImBESa4r6i9Sn1uF/FhLrVUdhvZBYX3qTWG0NJRaPsZawIQw74VVzJ9SLsMyVLEGqWrEsyzmgbOAyig+CKxty/JKHA6INZQN3qqKbaZ7I3SNixIqxDuuee+75v//7v3vu9Z8YP/fdd//999133733BfmC17/VL3hCAyxaj1SbqiOwQUismsr/bCexXnMct539z0JiVTaVWBhj+Y8yImbCsxPqlIpVxk7IMM1Zq+xJcikbOLPh4eDKBhR+NQFFGqEjVgwB67577+OvmQ83MX+A/PfcE/QL7gOWilsxpKNCYnV2dH2pP8mbxNJTrJ3EqmQosQx5rlH2FQE7oZorB/XrBXsO/0cEUzaw0Pu5IMoGrxGLG8Zh0AmntCFGwtFHHqQ9BouMv9DF/MFu/a9/8S0nOsC621dC/EWOckKn/9mbxHpFSKx77CSW4xRrBLuzPNeImMFfFRax+w0tP1M74bRJ4zjanU2UPFiWLsFvO1twZQMvw+mdygYasSjcvY+j/pKiR2HQCae04baFo4mfe+bJxx4xqWL/ieGD64XuoXIYR3zS3ZvEWi8k1gRvEiuvCvGzk1i6icJOYuUy7IROj7lh2QyP2N25E86fPZ3tObwJs9rdrmzgzIb3gysb2EkBSQclj/KhsJdRf7lkhWHQCae04daFo8r5/kKip5983DzG+0/MnkehD3EC1heGrCEAYN11sgajR8ZFYnUSEquqncT6xmEpExIrsb1O1Qh2N9RuRmO9kTsWrp2QvqvSWQ/anZPAgikbXqEB49GHgigbaMTi2nrSYqn6S2vEgnoUvHvYlsJohKPt7cJR46cKh4fEzyd65ilT7ug/MXuefPKJJyzzwHMegGUIR9vdzcJRG4m1Vn1s7SSWDvGzk1gvK4eGJ4n1s/KYVzWEDWzZjACxu94JGaaZdh8zYggTOK2bs4uyQnBlA9uSXncqG4KPWFCPgne/FimApY2k3Z33FjPJ8L2333jt5cQvPJfINJT4T8yeZ5552nA7wTfiAix/wnIvBkJijRcSq4OdxMrjaKJwkFj/M5VY+Ffmv8rISYYDiv+Zwyt2/+faJems53fNniRWu9uVDXxtyBpc2cD0XQZRNgQasbRBB9KG8PLuTiOpy/leq1ol46cK9OVnH3+QlBDrpcRw6sKz61uXY/w8/7z9x98XjgZ+P7aPrZ3E0oX13iTWS+qPspFY+FnAX2W4c9iyGUFi9+tyawDtvnLpQpb4R6tsSJPy6y9owAiqbFAjFp1Iaxv1l1yqCoMOpA3g3cNpKRQjqbvlTf9UVdb3Fhwe6F/go/ffffuNJK9yFMrLL7+CF/4Ts+cl9ePv2Fb8K2H0JNYaR4ifg8TS/c+OXCRz8f5Ee8x/NXKS8c8cSWL3m1cvcrQ7yzk4KXnsSC4o7BBc2cAB0V7KBhqxKNydtVhW/SXJ0LRBB9IG8O7htBSa//N20bDOm7WSDCkh+9sUX32e7KP3k7795hscNpckyetJ/PC9mD/2GipfhxXt+4H/2ZvEau+xGaTnScN07Rt2QhI2fGO4c4w/Kxqxexi+sRzZcDBqF19HXcoG9n2XD65s4Hf+higbqFOV3jq6mcpVNOsvMWJBPQreHakN0LuHLS1ZO9+3uPNmW5st2Dg8ZP7+uzSpkn/5ebKPPnjv3bc5zvett/iF/8TsidUveEIDLNt1W1EZnpsB7mVmnappJ0SwO4QNKYycZBK7V49EsfsNlnNwTkW0yga+j2YJrmygEUtYrIAjFtSj4N2R2gC9e9jSks1Poz4TGveWesbhIWd2ciilTkmI9fGHH7yX1Nac4D8xenzAupX3c1M76ywSa4zHZlCEyRzUqZokFueM4LZhuHO4sT5yxe5Mu6M9h9/23ODKBl6GkwZUNkQ3YolBB+pR8O6wFELvHrYoP1M0rPNmRzgbz+jwQAeXbD9mBGJ99cVnyT7+6ENbN5X/xOTxAevW3o9u6tNWYOdmULWio07VtBPiGMu3DSMnmcTu+SJY7C45FS5lg85sCKZs4Hd+n6VssEYsUqFZ9ZeGQQfSBvDusBRC744ov/CYoG0/VcvNe0s34/BA/wKF8v36S46smX9Iny51qhRff/n5Z58ms7V/+k8MHh+wbvH9mCTWSvtmgN3IILFymiQWZ+XitmG4c7ix3lPs3iWSxO43We0eWNnAcavlgisbpPCL3jr352Q26i9tBh1IG8C7w1IIvTui/MJkgra1vC21NZ4Zh4dSlL2aN3dOQqwM6dJ8mzLF1199+YW9YN1/bvvxAetW3w//UZ6bASRJurxdk1hGO6EhbDD0bvFA7K6UDfuCKxtY0fFjQGUDjVhUW0/TJcndM0r9pY4eZfUoeHekNsyIEN6dWXeTxDLS7eXwULk88XiFBbEyZvgubepUKVMkT/41PcmTywv/ud3HB6xbfj9emwF2I7NO1SSxONgdf5bhzmG9m6fYvWYEit0dygbO8ZsYXNnA7/xlS9lAIxYpZ0SL5TliQT0K3h2pDdC7Iy0ZOTNoKQzHUmj+VJlJhurwQP8CVSuVI8wulD9Prpw5sv6Y6fv036VN822qVCnpSZVKXvjPbT4+YN3G+/HYDPDF1UV9msQy2gkNYQP0bvx3xSOxeyBlw5ABfVgzG0zZwAeH4CNWzTqsHgXvjtQG6N2RloycmbCZoA3RsJFurw4P9C9Qt1b1KhXKlioBxMqdM0e2LJkzfp/hu3Rp0+BJm1Ze+M/tPT5g3c77MTcD0M+BSCz+s1BHYLhzjBJgp9i9QASL3YMrGzggumx0ygbniKXqLylzVRt0IG0A7w5LIfTuiPJDzgwqdMLk0HG2YM+2Dg8cDFa/Ts1qlSuUKflH0SKF8ufN/ctP2bNmyZzxh+8zpMeTIYO88J/benzAuq3340liDbeRWEY7oSFswN/FfQS3IHYfGRlid1Y2cI5fCMoGfud2ZQN3qtJ0yRWF70r9pcOgA2kDeHdYCqF3R5QfcmbIBE3JWGHh8azGs/XG4QF+wo40XTfEUlieEatA3l9z5fwpe7YsP2bOlBFPpkzywn9u5/EB6/bej9j2HaYyk8TioBFD2IC/iwtU4q3Y3aFs4AFjQnBlAwq/XqURi1gsujgQgUeOQq6/dBh0RNrgxbujpRBLIWIbwiCfNRvP1OEBqRW9unXu0KZls8YN6v4liFWsSOEC+fLk/iXnTzmyZ8uaBU/WrPLCf27j8QHrdt+PjcRaYiOxjHZCQ9iA8EmI3Z+7BbF7m8gSuwdUNnBgQdvolA00YhGLRSkzJHd/0nPEgnoUvDtSG6B3R1oycmbQUkgmaLoUknz0eth2wr3KUonDA/0L9OnRtVO71lgKa1WvQohVotjvvxUiyMr1S86ff8qB56ef5IX/3PrjA9Ztvx8xlXmQWF20R6O8ETGTDo31RmJDDMTuu8Mndg+ubFCFX25lQ0gjFtSj4N2R2gC9O9KSkTODlkIkYyG24VxYkwxxeEBOMrNY/Xp3J969eRONWKX+LF60SOGCBfLl/TV37ly/4MmVS174zy0/PmDd/vuRP8tGYhnthIY7B2VfELt/Fv/F7qxsYKTeFFzZgMKvtODvvEas59Awbhh0IG0A7w5LIfTuiPJDzgwqdJCMtW3XXmT5hSNoxnF4oH8BEo8OHzygb89unTu0bdX8byBW1UoVypYuWYIgq1CB/Pny5s2DJ6964T+3+viAFYP3YyexjKARQ9iAiJnCaKw3EhtiIHafF3axu1PZwEUM44MoGxAKhdp60mJxCzSFNtCbtxl0IG0A7w5LIfTuiPJDzgyboOHQQZYfaRvC4IIWSyUOD/wvQDzeyGGD+vfp2bVT+zYtm/3dsH6dWjWqVq5QrkypP/8oXvT33woXKliwAJ6C6oX/3OLjA1aM3o9JYq3UzaKDjIgZlH3xHxZM7P5evBG7B1Q2qMIvt7KBRiyaLkmLRXJ3Gi8JrSl61GHQgbTB4t2RloycGbQUkgmakrEgHyVPIdJH43zOVIcHZMxgxKL/+9FYCnsIYjWqX+evGtWqVCpftkypP0sUL1b09yJFfsNTRL3wn1t7fMCK2fsxlFjrdLPocCNihv8wI7EhQYjd//nn2uXgygYUfhUFf8fJo3QopCA/0s1KaINtxIJ6FLw7Uhugd0daMnJm0FLIJug5iG2gLD8I3sNRScGHB0mtoBFr3uzpxLsPp0th9y4dBbHq1q5ZvWrligRZJf8s8Ufx4sX40S/851YeH7Bi+H6MTKz1yqMxxij74gaVYGL3x2Mgdj8fnp0QA8YxGTCiVzbQW88R0ogF9Sh4d6Q2QO+OtGTkzKClkEzQuBSSfBRBM+SCDodFhw8P9C8Ah9KSBcS7U/jq4AEKsZo3adSgXp1aNapVqVyxQrmyZUqXKlnyT370C/+5hccHrJi+H6ud0BA2IGKGG1QSqtjdqWxA4RclFriUDSIe9R6xbAYdSBvAu8NSCL17GRfvDocOyUehbYALmqKx4n7QvHmVRyzi8TasWblsEZbC8WMMxGrVvGnjhvXr1q5Vo1rVypUqVihfrmwZefQL/wn98QEr5u/HbBZdaTTWQ+zeIpjY/bEYiN03a7F7WHbCaJQNHAemlA1qxCJRB8ndP0xKoQ2Ui+Uw6EDaAN4dlkLo3RHlh5wZVOhgKYR8lDyFaP3asWcfegrjnsa6zkMm/d9vWr8aSyFdCkePGDqoPyFWp/ZtW7Vo9jcNWbVr1aherUrlSpUqVpBHv/CfkB8fsO7A+2E9zgEjJ5kbVGIgdk99a2L3MN0JacCIXtmA3M1yHAqVi7RYpJulOgpUiroNOpA2gHeHpRB6d0T5oaWQTdC4FJJ8FAHvcEGzRed03Ft0ZMRCg9DGtbwUTp9iIVbXTh3atm7ZvClBVt3af9WsUb1atapV5NEv/CfUxwesO/F+bhgRM2hQ4b8sbsTutBOG607IygYUfm3e4K1soBGLw91Ji8VZyVIpahuxoB4F747UBujdkZaMnBm0FCLfHQ4dyEehbaDWL7bo7A+PRYdHrMP7iXenpXAxaCxGrAF9e/Xo2rljuzatWjRr8nejBvXr1an9V62aNWvIo1/4T4iPD1h35v1YOcn8l8VA7P76LYrd5U4YHu2oWzrJhV9a2UAjFqnQSgcdsaAeBe+O1Abo3ZGWjJwZtBSSCZqSsSguGdoGEryjkgK5DbDoxPlufPPaJWA28e6b6FJINBYR76NHDB08oG/vnt26dOoAyGr6d+OGDerXq1unTm159Av/Ce3xAesOvR/dWM+95Z5i9woxELtXDCR2V3fCMPkJAysbrNzN6EYsbdCBtAG8e5LAvDuWQroUIsuPtA3kgkZPIVt0joTDonPjCgn+jxyI2r1jy8Z1qzVijRs9Ytjggf369OzetXPH9m1bt2rRvGmTvxs3atigQX158KKe/4T6+IB1p94PCwhZ8x1XYnf681ZQewx1IIfLT8iJBV7Khn46FEpGLDo5EINHuVgugw6kDeDdYSmE3h1RfsiZQYUOmaApGYvko9A2IH3UsujsVBaduEZuYjB5KRQaa+E8QqyJ40aPHDZkYP++vXt060KQ1aZVyxbNmzVt8vffjRs3btSocePG/MJ/Qnx8wLpj7wfkM39t3WL31jEQu/8SUOwud0LxE1LGTHhod0s6uWm9TdlAIxZboOlGSo5CCm1ApajboANpA3h3WAqhd0eUH3JmUKGDpRCxDZTlh9YvRGPBorNWWXSokyKOaaybVykZ7ChdCrdt3mAi1piRw4cOGtCvTy9AVod2bdu0JtBq3qxZs6ZNmzVrxi/8J7THB6w7+H7iWuwud0LlJwyfFMtD2SC5m8RicX8Oyd25joJb2zMYIxbUo+DdkdoAvTvSkpEzg5ZC5LuTCRpxyU1atEbAO1zQbNFZqCw6UQfDkjQjS+HBfXbEmjJx/NhRtBb279u7V49uXTt3Isxq26Z161atWrVs2apVK37hPyE9PmDdyffjKXYfEQOx+1cBxe60Ew6jStGZcxcsWaEKVcNmz/FQNkhiAfl/WYsVzYgF9Sh4d6Q2QO+OtGTkzKClEPnuSMaCfBTaBrigKRoL5fWw6FD8KCfNxLm24frlC2dPHT9MNNbWTeuBWPPnzJo+ddKEsaNHDh9KkNWnV4/u3boQZnVo375du3Zt27bjp63/hPT4gHVH30/oYvf8MRS7y51Q/ISUMbN1517pogjPiHX5gk3ZME+HQkUzYmmDDqQNXrw7cmZQoUMmaErGorhkeAqRPkqVFMhtgEWHar84aebYybgPTMal8OQxE7EWzZ87a8ZUWgtHjRg2ZPDA/v369O7Zo3u3rl26dO7UqVOnjh078dPRf0J5fMC6w+8nDsTutBPKnVD8hIYUiyIbwkS7A6tthV/2EYtUHagU/cNl0IG0Abw7LIXQuyPKDzkzqNBhEzQuhcjyg+CdXNDIS6YwP7borFIWnXAg1o2r0DYc2q8Ra+miBXNnz5w2ZdIEQNbQwQMH9O/bp3evnj16dO/WrVu3rl278dPVf0J4fMC60+8nuNi9RgzF7nInJO1oP8qEmjhVpFgS2RCmGD9D2SCxWPM4FGooyd2JwaOF2GhtNw06kDaAd4elEHp3RPkhZwYVOmSCpmQsyEcRNEPpo2zRGagsOvOURYeTZuKeeL9+5eI5EO97CbE2rF21YuniBfNoLZw8cfzYMaNGDB86ZNDAAf379e3Tu3evXr169uzZs1cveeE/wR4fsO74+7lNsXvSkMTuRak+hu+E4icUKdY8lmJJjF+YaHdL2cAj1gIOhRrOjkJdKSoGHR6xoB4F747UBujdkZaMnJlXTN6dlkLENkDbQIJ3RGOhvB4WnUnKosNJMxGAWJs3rF29YtmShfPnzp6pIGvk8GFDhwwm0Orfr1+/vn379u3XT174T5DHB6xYeD+xJ3annVC0o+InNKRYS1iKRdHuYar7MnI3kViwlLRYJHcfFs2IBfUoeHekNkDvjrRk5MygpRD57mSCxqUQnkIKmkEVNHIbYNEZpiw6nDSjife4PhXevHb5wtnTshVu27xx3ZqVtBbOmzNrxrQpkyeOHzd29KiRIwBagwcNGjRw4MCBgwbJC/+J/vEBKzbezy2K3b8PSewuO6HSjtaloGCK3exHf6FENki0e/hSsVQs1v7QRiwYdKAeBe+O1Abo3RHlh5wZVOgg3x3JWJCPQtsAF7Rl0emlLDrTZ+ukGUS8hwuxTjFi7dy2ZeP6Nat4yCLImjp50gRgFoHW8GHDhg0dOnTosGHywn+ifXzAipX3cyfE7g84xO5p6axPJchFlZ9QpFgS2TCNpViq7itcDmglHnWPWKgUdRt0IG0A7w5LIfTuiPJDzgwqdDh89MsUqRDbAE8hWr8si047ZdGhTgpJmgk7YtGMdSBqz87tWzZtWLt65fKlixmypk+dMnkiYdbYMaNHjxo1auTIkSNHjZIX/hPd4wNW7LyfUMXuRUMSu6udULSjUp4jUiwV2SDR7pKKFb6kZFsoFIL85s6kI6lUiroNOpA2gHeHpRB6d0T5IWcGFTpsgsalEB06ELyjkgIWncbKokNd0Jw0swA0FvSj4TkVKsQ6fGDfnl07tm7mIYsga96c2TNnTJs6ZfKkiRMnjB8/bty4sWPHjh03Tl74TzSPD1ix9X6uxUDs/qxD7C47oWhHVcZMtVp1yZ7TrlM3+hMl2l1SscQBHR4p1k2urUcoFFqgKbRBV4pqg05lVo+Cd0dqQ4poeXc4dCAfhbaBXNBs0amhLDqdu6ukmSmgsSIAsc6dPnHs8EGi3rdt2bRhnUDWgnlz58yaOWP6tKlTpkyePGnSpIkTJ06cNEle+E/gxwesWHs/d07sTjsh3QmTUygUynMMKRb9iV1YijWOpVgqKTl8DmgcCunkQAwehTYsDDBiQT0K3h2pDdC7Iy0ZOTNoKUS+O5mgKRmLYhugbUD6KFVSUG4DW3So9ouTZkaAxrIQK2ynwpvXLl88d+bk8SOH9kft2bWdhqy1DFmLFs6fN3fO7FkzZ8yYPn3atGlTp06dOm2avPCfgI8PWLH3fm5L7J7MIXZXO6FoRyVjRqRYEtmgot0lFYsd0LukUTU8tHuIIxarR8G7I7UBenekJSNnBi2FyHfHUkiXQmT5ofWLqqCRlwyLTp0GKmmmj06aAfGuT4VhQqwrF8+fOXWc1sK9u3cqyFq5fNmSxYsWLiDQmjN79qxZs2bOnDlz1ix54T+BHh+wYvP92MTuS29L7H4/FV5Rtjm0o5Ixo+w55SpVoxg/iXaXVCzVnsMO6HBJsTxGLA+DDqQN4N1hKYTeHVF+yJlBhY4KH4VDBx06CJqh9FHLokMJ75w000EnzQRArDiP87t+5dL5s6dOHDtykIasHdu2bN64ft2a1StXLF+2FKC1YP68efPm4tEv/Mf78QErVt9PjMXu6k74PCUFU+5mckOKJTF+9De2YSmWJCWrRtVwllGAwUPu5m5dKeo26EDaAN4dlkLo3RHlh5wZVOhw+CgthYhtQMA7tX4hGgsWHWpW5aSZJjppRmdjhf1U+M8/169eunDu9MnjRw8LZG3dvHHD+rVrVq9asXwZgdbiRYsWLcSjX/iP17PAB6zYfT83jMr6WxW7y06otKOSMSP2HIlskGh3lYol7TnSqBreMgq8eQptMCpFnQYdkTZ48e5oKUS+O5ugcSlElh8E76ikgEWHwvw4aaaWPWkGEe+RgVg3rl2mtfDEsSOHDuzbu2fXju1bt2zauGEdYdaqlSuWL1+2bNlSPPqF/7ifJfQJQty2D1ix9X4Ci907BxG7y53wfjrr05EMGTPKniMxfn9Q2xV1x0CKJe051Ki6kKVYUkYRJtqdczdtre3WiAX1KHh3pDZA7460ZOTMoKUQ+e4cPopLIbL8SNsAFzQsOlSiw0kz5exJM07Esp8K4xyxaC28QNw7ICtqz66d27dt3bxp44b169auXbN69apVq1bi0S/8x/msIDHfDJIf0+HGB6zYeT+3K3aXOyFpR+lPfJL6riDFUpENEu0uqVhNWIqlGlUjoowi+hEL6lHw7khtgN4dacnImUFLIfLdyQRNyViQj5K2AemjVEmB3AYkvMOiYyXNtAWNBf2o/VQYRsT658bVyxfPn6W98MihA/uj9u7etWP7tq1bNm/auHHD+vXr1q1bi0e/8B/7I420xIKOHErqYx+wYuX9eIjdJwQRu0vbl2hHVcaM2HM+ZimWRLurVCxpz2EH9AR7GcWxsJVRmCOWw6ADaQN4d1gKoXdHlB9yZlChI/nuWAoR20BZfhC8v5X0A/QUIsyPLTpW0kwj0FgRiFg8ZAlkHdy/L2rP7l07AVpbNm/etGnTRjz6hf+YD52ZuSxtwlia0Pv2JGWMD1h3/v3cuthd7oRvktablJPImBF7jorxS08VyJBiUVKytOdQo2pElVG4Wtstgw6kDeDdYSmE3h1RfsiZQYWOCh+FQ4fkowh4R/ooW3SSK4uOlTRTHTSWRizvU2G4EOufG9ewF56mxfDwoQP790XtBWjt2L5927ZtW/HoF/5jParHg+tohw+hM3OXDmTvMikVH7DuyPsxxO5rg4jdVduXaEclY0akWBTZkIQSVjjaXVKxirEUqy5LsSKsjCIag85Q+cwJ7460ZET5oaUQ+e4cPgqHDsU2QNvw+FPPopICuQ1s0bGSZkrrpBkQ7+pUGEGIdfP6VZ6yTp04fvTI4UMHGbT27N69a9eunXj0C/9RD03nq4lPEAKLF8JO7chALxQoH6208toHrBi8n2Bi9/pa7C53QglKVhkzYs+RGL93WIolqViqPYcd0O3YAe0oo9gXxjIKDw801KPjZKrvxHp3pCUjZwYthch35/BRaqSguGR4CiloBlXQyG2ARcdKmimsk2YCIJacCsOLWAJZ58+eOXXyBOYsAq39+/ZFRUXtxaNf+A8/3EW7kpsdJ40fg+lcFkLiE+jITLm1Alip4W2jL8/zoX3B6/uAdXtid3UnFD/hB5QUTLmbkGJJjJ+q+2IHdE7LAV07MssoPEYsqEcnCG/ahfXuSEtGzgxaCpHvziZoOHTQoUPaBrigLYuOlTSTUyfN6Gwsz1NhBCDWPzevX7ty6eKFc4JZR48eOUywdfDgATz6hf/QIzVpILDQnT1q2OABfUl33FY+OSzjs92sBLAQgQlr21PRARb91LMT1wesaMXuvbXYnf7EknTXZ+2oZMyIPecxlmKpaHdJxZL2nAIsxZIyinauMoqNYS6jcBp0IG2YqS7TrHdvFoh3RzIW5KPkKUTrl2XRoWZVTpr5QSXNFEPSDCLeIxmx/rl549rVy5cunj939szpUydPnjh+/Nixo0ePHsGjX/jPkSOHUETLJWlzQWCNIgKrd/cuHUF/8kJY5k8YJeTXnuNOxNqmACsRtyJY1Z4uwCJf2ygx4t7lgBVU7C53QppqfyHOGRkzyp4jMX5S9yWpWNKek/NXqmyHFCtCyyicBh1IG8C7w1LYU5iIepwzgwodFT5KYizENlCWHwTvqKSARScxWXTeUxadH5RFx41YjlNhhCDWP//cuH7tyuVLFy8QaJ05ferUyZMnT8ijX9z1DxqHtm9xElj9iMAiDR8WwioVxIqK0Ty9VTyVGOEB9wudYgFWWpSnq1IEN2BRwjj5cMUkchcCVjRid9oJ5U6o/IQy1n5OlDMJJyHFUnVfkpTMDugfs7EUK2AZxeIIKKNwGHQgbQDvDkthb7n1NOCWQlToqPBROHQgH0XQDKqgYdGhEh1OmvlYJc2QRSdPAdBY0I/aToURiVjArKsArQvnz507e/bsGXn0i7v8OaUb0tasAIE1FQTWIEVg4VNjLYQc9kGiY+OrI4DFGeNvS9iJBixUERvd6S7AOhkb3G/kA1ZgsTvthC1J7E3SSfgJRYqlIhuEOWQH9BOSlCyNqvTvbi+jaBaBZRRqxIJ6FLw7Uhugdx8iapoW3FJYWWZ7hI/CoUOxDdA2IH2UorFQXo+Ed1h0PlYWHapWzRs9Yk2NNMSi3ZBA68rlS5cuXrx4QR794q5+zkprNgh3B4HVTRFYeiEsnF9sXVwfDk2QlKcLm6IAC1XE2YzudAYsir+kzUS+Nnc5YAUSu8udUPyEdJotQIkFsOeoGD+p+7Ic0G+wAxqreHRlFFNdZRRhHbGgHgXvjtQG6N2HsV65XStuKUS+O4eP0lJIl0J4CtH6RVXQyEtGsyosOm8oi06a9KCxNGIFOhVGHmIBtG5cv3bt6tWrV+TRL+7ih8qGgFdEuK8iMQwRWGNHiQJLCCwwn+ZCKMb5jyzVNbe4PInaKTmwa8CihHEif2UzUYBFeiDKDWBT210JWG6xO/2NcicUP6EhxaLbrMT4Sd2XSkpmB3RSdkA7yihqBSmjCB/tTo2iJG0A774xMO+OfHc2QcOhgw4dBM2QC5otOvcri87zyqJDLTqSNIOId3UqjDeIxbB18+YNefSLu/WxytE04T4PM7kmsNppAgu/cbIQciWAWCQ4//I/1oGdAYu+N2gizm8DLJJcUzST5AYowDoVG7EB8QCwXGJ32glHkwOY/HQtKWNGpFgS2UAxfl+yFIv+THZAPyiNqvQPf8tlFOFUuytpA3h3WAqhd0eUH3Jm2osCUIWP0lKI+R7aBmr9YovOE8qi86iy6FB7vSTNeCOWdSqMcMTyH+vDYuAVCHe2PLOFEKZ5TWDRoUYuhLIQcvijmRzwoG4ilh96BiwKk6PSKdEDacCiQgS6VXGU3N0JWIbYnXZCdScUP6FIsSqzFEvF+Endl/2X4kmWYrnLKMq4yijG2soooHYPV8iMkjaAd4elEHp3RPkhZwYVOip8lMRY/INJ2gYSvKOSArkNsOjcoyw6/3tNJ82IqTCX96nQR6z4hlcnFeEOvILlGX4uRWA1A4FVtVJ5HsmNhZDjtZMQ66kEQdzrmUTyeuX7bQKW8f02AYs68mLhVBUfAEuL3WknlDuh+AkNKVZZlmKRXlfqvkROonZxdkAnsRzQoZRRqODRcCobiHdHagP07khLRs4MWgp7iWi5voixcClElh9pGzDiIy8ZFp2HlUWHigo5aSYZaCxEvPuIFe+fG1cvnT9z0joQGoQ7HPPdoTVuAneEEFhwoNoWQg5Ss6dfahsuLyaGDCvA9/tuBiwldpc7IWlHJ1MbAy1EHVUXhcT4WQ7oT41rBzugQy2j6G+WUUDtHs5sd54xkdoAvTvSkpEzg5ZC5Lur8FEkY+HoQ9oG/s3UFp1EyqLz74dU0sxboLEciOU+FQZDrItXrt/0wSLS8Eop3C3Lsyaw6oPAKksEFsWoORZCjqp97CFtalP54l+lkJ95VjW4ZFhxIHSPF4DFO6HcCZWf0C7FEs+5qvuSpGRpVH2SpVhSRpHEVUZRLFAZhVK7YyEPV6WqJ++OnBlU6CDfHdX1WAohq+EPYeYfUEnBFp0kyqJDnRScNPOiTpoB8W4/Fd4SYp27eOWaj1gRhFfWgZAI9ylMuENo3L4Nf1SgwBICy/pxsxZCKQOQW5XWL6ooOck5CSjDussBi/5I0Y6Kn1CkWCqyQaLd2QGdXZKSpVH1FssoOnIZBdPuKmQGlarhHLGId4feHVF+yJlBhY4tfFQ7WY0xHxYd9bNJ8aOSNPO4TpqJFrEaN20RAmKdPnfh8rUbPmBEAF4pAZaBV6Zi1E5gFVcElqhgzIXwUb7QqGAmtZaQQwRhvSXUkdCUYcW+bjR+ABbfCcVPSBkzs0mIxEGvEuMndV+/sRTre5Zi0R9qL6N4xlVGkTtAGYVSuyPbXYlHw/alJN4dendE+SFnZpaER/YTEzQcOtVsRCpFY6G8HhYdih/lpJn7dNKMRqxoToVBEOvA4WMnTp+9cPmqj1jhfdCSbeLVCjOigSzP5IsQCyGKAGy/bK6FkAstndGX2oNbhjl3rWqwy7DubsAi7ajyE1pSLIps6M1SLKn7UknJkutz22UUoN0RMsOGQlWfEz5/jqQlI2dmiwfvjmSshq5TNXIbYNF5980k1i+nmTSDiHc5Fd4WYkUdOHz0xKmzFy5d9an3iMErETTIgdAi3B0EVkGLO4AExrkQPojzjOO0bv7GW5y7pWqIVRlWPAEssqecpIwZkWJJZIOKdpdULElKlkbVUMooMrrKKBTtzhSiqlTF0SOc/hxJS0bODFoKl6oCFDFBw6GDLD8tBrQsOp9/opJmnrEnzXgjlnEqDAGxdkcdOHT0+Kmz/rEwIvDKFGAZeGVYntECUA69JZrAsomMzYXwSWYObPUtZo4cZ4uz2lpSmbSq4S4GLJUxY0mxKMZPot0lFYuSkv9kKVa2zN+nYwe0o4zi0eBlFErtztnuIh7lqOSwjlhIS0bODCp0kO+uwkexFEI+ynYLDPvKokPXak6aedWeNCO9X697ngpDRazN23bsjtp/6MjxU/6xMNx45RSMzpcDocoYhWIULi5NYOX6Wetf2MblXghRZpnUtZPoOxUbc1zhMrGkaogvgHXdkGJRZINEuw9mKZb8oapRNcQyihSuMgrQ7ipkBoZCrs+x/DnhHLE4ZwYVOrbw0SEWPWGjU8miQ3pATpp535Y083+gsf4bc8TasHnrjt179x88ctw/FoYVrxwCd0PQwAdCg3AXvR7/phkElmWUNxfCxGzi+tRWQWx2IXQ0KCzFucfakTC+ANZNonBoIYIUS0W7SyoWO6BrSqOqlFGkc5VR3BOkjEIFj0LZoHL8uLVexWKF0QJNv6HEu6NCxwgfhYIZn0czMgQWHQrz46SZr2xJM4+AxnIgltepMATEWrth09Ydu/buO3iEjoUX/WNhuD4bGq8swajCKyuiwbI8m6wBi1/kA+K5EMIm/43zrl6rjtU2xQ3Ec4Rzj70jYXwBLC3F2sVSLKr7klQsac+h+o8KLMW6rTIKpXZX2e4sHpWoZP7NCKsF2s27L5aQI/yCOkPZUF6PhPcf7D+gz+mkGRDvtlPhrSLWoqUrVq1dv2nr9l2QN5wgeYN/LAwfXtkF7rOmTzEOhJozgFiPf9D4LsPyYmME91gIP0bJUnqEyOW1QuRUn2d/LRtlCktx7ncxYElkg0S7L2Up1miWYqlG1ejKKB53lVF8aiujgNodITOqUhWZDcqfw20UYbVAg3dHvrsRPsqiQGfsrYz8yqJjJc28rpNmokMsnApDQaz5i5YuX7Vm/aYt2yFvOEryhks+YsX5LxnzV3ZDjhZgWXjV1FSMKgIrg2XgYpLzv495LoRfc/4/HakMb4iK6dV5ActWSp1nbHVNxRfAghRLot1VKpa057ADuoG9jCJz6GUUKnhUKRuQ46da6/lHQ5VAh9MCjX8D5Lur8FHOOZJmTC4WAEkBUlVZdKykmY900oxGrGhOhaEg1pz5i5YsX7lmvcgbDpG84bwvb4jzyfvyhbPGfGUXjNJHQxHuHNFQXhtOETKqLPJW0iO7IRwLYQpOIfoZIiyrf9gsQtDleFyYHjv8SXwBLJFiUd2X5YAeK42qHViKdQtlFG+aZRS8lUu2O4tHVVQyAn7gzwm/BdoRPgqjmHSPc3WT5btQFh0raSaFSpp5GUkziHjnU+HtItbEKdNnzpm3cMmylWvoWLiTjoVH6Vh4yT8Wxi1eXbpw9tSJo4cORO12Cdy1oIEPhLURTMuKUTuB9Z6Vpa39po6FkOpKIHr5nX2Ef9mrpszMS+5BiJVZO94AFqLdJRVrLUuxpFHVXUaRx1VGkShQGQVod4TMqEpVldkAf47NAn0wzBZoe/goZ3Xjg2mPZlMWHStpRv+MJkXSjCdi2U+FISDWuIlTps2cPW/h4mWOY+F5n3qPc7w6fvTQ/qjdO0y8sgmwCK+Uwt2wPLOwWIZvo61EJ3qYC2EGLoSjeqXSusyzrb3MExshVFixIxuNR4D1D4VCIRVLteewA3pgP5Zi3UIZhZg5mXZXITOQwkE8iqhkFYulkkc3ij8nnBZo5t3ZBE1L4Wp8NM36ccuiU1kP/lpp88WnWmnDg/990YgbgiHWsJGjx02cPG3G7Hkex8ILl/21MK54TfYP0n2QAxpWLV/iFoyqA6GSFUMxKpoXI4FIVHr3apWeeyGkrpI/aMBCXbqR0YssLKO35Uws9bbEH8C6zg7oKGnPWchSLHcZxR+uMoo3ApRRKLU7S0tEPMr/DTjVoo1imvhzLAt0OL+LOnwUSyE6dBA0Y9ULWNpAmxk/rZjxYSq8A4g1eNiI0eMmTJ46Y7bHsfCsvxbG2efh0vkzrG8n/soyECq8EgFWc+NAqDV6mbQ5njMeDQLrIR683QthvkK4qBs/7aoFgeheygrYsj1Wm/HiD2CxFIvac7ayFEvKKAbeVhkFaHcVMgM7p8psUP4cVQJtWaD3hrk/xzJBH4K/FecgbW/V8SFNVdKMnv3BVaRisY0NsbxPhaEg1oDBQ0eMHjth0tQZ7mMhVO/+WhgneHXx/JmTx48cFP3V2lXLLbwyBKOMV4bCPbfOpLWnaLPTlAPTVO6/YyEsWqJU2YpVTPLE0TO1MzY3wngEWLo9hx3Qi0Mso0jmKqPQtDtCZlSlqkUlIhbLZoFeJBbofeG2QHP4KC2F+3AQ0ond48Si0xXna7MRpaB1DeIfU5YHJopO3BAMsbr26N13wKChI0aN9TgWkk/npK/IiotfL8arY0cO7tu7a7vcBwmvnAL35k0aGwdCnaGd3hi7X/EgsAIthGVIsogByzhP0Q87uULonk6bSGx9TeIRYMEBffQQS7GkjGK8q4yiXPAyCqV2ZwO6Eo/KsVZxiZw8KhboJaYFOpz+HBZjndKlvmBYdYcTBDfKolPNbhhjuiIaxJJTYSiI1alrj159+w8aOnzUmPGT6Fg4Xx8LQb1z4Iy/Fsb2tH3l4jnGqz27tm/ZtH6NF14ZAqxKxoHQItwd+jy+xDBLoLorHQshFcHVrkfUiSkAMrvSj52MNa43HgHWTcsBvTHEMorUrjIK0O4qZEZVqio5HPw5rN9VZKJpgd4hFuiwphJgKYR8dBduQjq0G5IbZdFpqBWChqJZECuaU2GIiNW+U9fuvfr0HyTyhmkkb1i8bCUfC3exhhRmaH8tjM0PwmXum2C82rh+zcrlSxaaeOUQjFYqX1YT7sbn4YOkuqREgjyYwGJWU7WDuxbCBsSc8IDFtXhK/8Nx7rG1EcYnwELCCqRYUkYx11VGUTtIGYUKHmVlg+T4fSeGg9/En6OSRy0L9FyxQO8Kd0XhPyouGVl+ELyvtHrIlUWnja6d054xawOQU2EMEKt5qzbtO3Xp3rNPfzoWjqFj4Uw6Fi7DsZCIrKgDh2CG9tfCWMUrkbfv27OT8WrZkoXz5sycNmXiOLfA3RI05NeEuzFxJ7Y8pg/oxP833+ErjHshrFmHLCF8m6IBS74kK5SP8ETs/arHJ8CKcRmFUrtLtjuLR5WlM3/h38WfY1mgB4kFen7EWKBVbANrG7YiR0QXZQ5RSTNWL4qy6ARALMepMCTEatK8ZZv2Hbt069mHjoUj6Vg4jY6Fi5euWMVEFhRZvBZe9dfCWPrZ4jiZwweiOK+PDjAL582eOW3yxHGjTbzSCQ0aryR2yCDcddEuh9FanUqffIarsedC2Kodnab0d0TFBJCH7dTZWDtNxSfAYilWwDKKFq4yih9sZRSg3REyoypVObNB/DncRqEKv8QCPcS0QG8WC/T58I5YiGo7iaAZVFIgt4EtOkOURae5Du7+0wzuTuN1KrxFxKrfqEmzlm3adezcrScdC4fRsXAyHQsXgHpft3EzFFmcQ+qvhbH0o0VyUbHj7Ny2mfNk6Idr2uQJ40aPELwyBe7AK+tAqDM8+KOQyCCwHrdaKz9m78P3ngthmw6du/XSA9Ycaws5cjwW9dXxCrDsZRRLQy+jUMGjStnAOX4SS8axWKoEWizQLU0L9AyronBf2P057Ck8gywRWDGURWeCsuh01sYxw5gfFLGeCAmxavxVp36jv5u1aN1OjoWD6Vg4gY+FRL1DQ8pr4VFkZPki0tg4D5Jc1LLjrFu9gv3ORGZyoIzDkFNBOZ6dw7b1QTDtpVYv+Dfs1fJcCLv2pGxeDglwRF3G2jckXgFWNGUU3VxlFLnMMgpWu6tsd4hHVVQyjVjcRlFQ/DmWBbqvdQFZYlYUhtMCrbQNJ5DerSw6c5RFp7/Owq2vk2YciBXoVBgKYlWtUatO/YZ/N23R2uNYOG/hYmhIOTl5P2TvJCL1Y/3u7H//NZIzGHYc4gUWL5jLfhz6EBiG54b1TMEo41XGDKbzQRfA2bP+WUZs5He4F8LuvSmalzMC+JK+NdYv6fEKsIwyis2hl1GAdlchM6hUVZkNyp+jSqAtC7TSmPT3skCfCveIxa1fFI3FFp0Vun5uuEqaaWVPmtGn7GjFDcEQq1TZCpWqVq9Vp15D72MhVO/LRd9ARh1cC/0hKzboq5PHjmg7DuPVrBlTJ7FelPZB4JVT4J7X/Skwzi//Z7Qp2QmsHPRzHmAhHDVuIq8gPGDFdl1L/AKskMsoinIZBdPuULtD2cA5fqq1XmKxbBbokmKBbmJaoCeLBXqDWKDPhNcCzTTWGbHobIF/TFl0hut4SStpJhrE0qfCkBCrRKmy5StVqV6rdj3PYyFU71gL122AUYevhZBk+UPWHaavSM4AeTvbcej/f+qk8WNHDWc9A+GV3ZAT3a+WdS42+io5vINTs5Ho6L0QjpmAr4c1YMVuIV78AiwpozjgKqPoF6CMQqndOdtdiUcRlazai8QCnU2Fu5ez+6QGSUXhfLOiMLwWaOnMRCQuKuiURWeybsw0Gn4FsaI5FYaMWMVKlCpTvmKV6jVrexwLQWSxIgvWQlkLDx+DJMsXONxh+orkDErezn0TJG0ZNXzIoP59hG9XeOX+zbKYTHPKFnnLi04Ci1P+Ua/ruRBOnUkd6WrAiuXf83gGWLdSRgHaXYXMcKWqZDYof44qgU4l/hzLAl1PLNC9lFHKtEAfDbcFmrUNbNHZoyw685VFx0qacewDMUasIsVKlCxTrmIVyBvsx0L4dDhwZgGshWotBPd++pyve79D9NXli+dAX5GcgeTtYsfhPGSyO/Tv07N7l46CVy6Bu/flxbA8GFlDHED7oyKweCGs5bUQoiJ9PXtBYvnnPJ4BlmcZxRhXGYWm3REyg2x3iEe5tV7FYokF+gvTAm1k/bgt0AarGFYL9D/KonNcWXRWK4vOuFEqacZt0VeI5f7AhoRYeQsUKlLsj5Kly1WkY2FdOha2pGNhN3YWDmcNKczQS0T2TtdCSLJI4ODboe8cfXVw/97dJL8y7Tic10fzdZeO7dq0bObEK9elmH6wjEuxNpVymuPnFoHF3brcouS5EC5YQglMbAWJZcIkngEWyihOhFBGodTuyHZX4lFEJcOfgzYKmwU6k1ig/zAt0J3FAj1BLNBrI8QCrUp02KKzXVl00KIzSll0lBrLQ+N8W4iVO2/+QkWK/vFn6XJ0LPyLjoXN6FjYGcdCjshifQOn+mEt3LEbkizo3v0h687SV3QeNOw4Y0YO4zwZ0osisK+O4JX7P98+YJtaPDbBc/os177l1ARWpao1eSFs67UQbt4OJ0isMljxD7BcZRSzXGUUoN1VyIyqVOXMBvHnwAL9lCr8Egv0j6YFupaKUxQL9CTTAn0g/BZoy6JzSFl0li1SSTNDddJMs2CI9WaSV0JDrB+z/ZQzd578hX4rCnlDJZI31CN5A7zQ3ZnIQnwDr4WLsRaqIesQdO/n/XNhDNUMdvqKzoMkF2U7DsnbB/brzX5n+p/nQBnnf31gf5YVjMahHSktAquwIrD+ol4pr4Vw9Xrid8kIcuZCrF6k4htgkQM62jIKFTzKygaV44fWehWLpUqgxQL9iWmBLmxVFDYxKwoni/dgg/hzwj9igcZSFp1N61TSzESdNGNHrMCnwpAQK+OP2XLkzJUnf8HfIG8oT/KG2iRvaN6qLaj33v0GQJHFOaSyFnoMWf5eeNvjFdFXJ230FckZTDtOv949unXuIH6cOrWq2wzP2V0EpiLcDT+pDnIEgcXp/lyrW44IrDrkfpeFcJBrIYw6SFV4sXuQim+AFayMQqndVbY7xKMqKplGLGqjEAt0ItMCrTvXHBWFPaSicKpZURjrg2+I6zFbdKJ2qaSZufakmcDJIreMWBkyZs6a4+dcv+YrCHlDGZI31CR5Ax0LiXqHhpTXwskse4e3kJw6JHDAkMXnQn8vvC0G4Aqtg0Jf7RD6iuQMhh2HfqY6d2jbukVT0YtWKl8GeOU+uHjI8Az/OwfPprcILK4Br1WnfiPS+3guhNt2EeMe607beAdYjjKKRbYyCtDuHDIjlaqc2WD5c1QJtGWBTioW6O+9LNAdxAI91m6BjnVqMcQLxCV0UkjSzEp70kw0iGV8ckNCrBSp0qTL8EPmrNl/9j4Wtm7XARpSTk4eC9k7XQuXLIdTB3ZoUpEqTZY/ZN0G207idjt9tWzJwvkkFzXtOERdtmjauGG92qJnKFGsiP1A7JYN32ekOFr1SSCwuFO3KAisakRg/d2cEhy764Vwun0hPHEmto228Q6wApVR6OBRUTZwjp9qrUcslsMC/YRYoN83LdD5xAJdXSzQnUwL9EJtgY6MEQudFJw0s9WeNCOI1SHwqfBWEOurFKlSp0v/Q+Ys2b2PhVC9dxF9Axl15FoISdaa9bBD6yELFRX+kHXL49W501gHnfQVyRkMOw7jVYN6tWtWr1JR+Hb9f+4SjJrmdyN1VtW9ZXESWA2JwGrfuZvnhZAWwlPnYtsEEv8Ayyij2GCWUbDaXWW7QzyKzAb4c1QbBSzQD6twd9MCnVos0AXEAl3TtEAPsyLKImnEUkkzB9xJM8487xgh1udfpUiZOm36HwIcC6F6x1rYuy+MOrwWzpwDSRZ071u205DFmqyz/l54m+PVkYP7XfQVyRkMeXvbVs0Zr6pVqViuTMk/BK8C8QCuJhKjAhwEVh4QWKXLiQKLCSzSU5sL4RpjIYxtajf+AZZXGQVodxUyw5Wqktmg/DmqBDqx+HMsC/SbVkXhj2ZFYS1J2e9qVhQyi6X0cVduhP2nly06VtIMyqA9EcvjVBgaYn3wcbLPv0qe8tu06T2PhSCyWJEFa6GshROngHtfuAS6dzVkibvQ3wtv4f/4ujFe7d21g8JkDPqK5Awkb5c4Gc5vpztLxXKlS/5RtEih/E68ckd1gHA3mpNYMZo5a45fnARWC0VghWkhjI+ApcoooriMgml3qN1VtjvEoyoq+Wfx53wh/hzLAv2wqq33skBXEgt0W7sFepHhQAh3LpZoG4ykmTUrLTWWR+fvbSJW0g8+Svb5l8m/+Tatx7EQPh0OnGkLa6FaC21D1hoasvhcyAoHH7JCFzNcvkhiBjVeWfTVHNBXdB4kuahlx+F8URqo/yj6W6H8eXLnzKHwyhUt5AycNZreYHmmNimxEIoCiwmswcNGjXUshAfiYiGMl4Clyyi0A1r1fcFQqOpzlD8HbRQ2C/QTYoF+1LRApxAL9K9iga5iWqAHDnGEaOyJkBHLSJrZoZNmZgZDLJwKQ0ast5O+/1Gyz778+ptv6Vj4Ix0L8+hjYcUq1VhDCjN0R5G907UQkiz7kLWd3YX+XngL49XVSxcgZjh8YB+ug5vW2+mrUSNIfuWw43D+FR1ZEDCa9ceMGVxq4QAB2Z9w6QQsz8jAKo4aQkVgddAEFn0f4nwhjJeAZZRRgHZXITNcqaoyG8Sfo0qgufBLLNCPmRboV8UCnVIs0HlNC3Qz0wIdiSOWJM0c1kkzdsSKTtwQEmK99EqSN95+9/2PPvkM8oZ0JG/ITvIGeKFLlinHEVmsb+BUP6yFQ0dAkgXdO6lI5Vy4gyMcjp045UNWyOPV6RMUJRNFbDvWQSd9RedBux2ncoWynM9A0zQHYBl45Q7014Q7HwgNyzMysCRThoLDNYE1btLUGZTaZ18IY19NHQ8Bi8soNO2OkBlkuyvxKKKSORZLLNDpxQL9jmmB/rdVUfi+WVGYTyoKq5sVhe4R69CxsKe7/2NZdDhphgOT0VQ4fkwwcUNIiPXCS6+89sZb777/4SeQN6QmeUMWkjfkJXnDH0xkIb6B18IOshaCex87Abp3qEhXKOG72gt9KusWx6ud27bQdXDl8iUu+orkDIYdh0bpP4v/zv5BurDogAaXwN2rlpIzRsnyXBCWZyJ0NYHVAwTWaCKwZs1bGNcLYfwELCmjUGp3ZLujUhWZDcqfU0n8Oarwy7JAPyMW6Ae9LNA/iwW6vN0CPchIguVcLIquDr9Bx5k0ExixbKfCkBEr0Qsvvfza62+9K/KGlCRvyETyhtx5C4B6L1W2PBRZnEPaCokz8BaSU4cEDlNnzFLnQtoLtyny3YesoOPVFa/xatlioq+mT51k0FckZ4C8Xdtx6H+5YL5fWd9O/JXLQPiQq0ZXSr1shLsmsBqBwOoCAmu4IrDoah6nC2H8BCzlgFYhM1KpypkNlj/HbYH+SCzQT5kW6MRigf5KLNC/mBboRk0cZUbcW8/p7hFh0LEsOvsUYi0OfCq8NcR65PH/Pp3o+cQvv/r6W3Qs/JSOhanpWJiFj4VEvUNDymthQ5a907WwZx84dWCHJhXpXCV8V3uhT2UFh6vLF5AkQ1pR23hl0VdDBw8AfUVyBiVvZzuO/B//nD0L669ovtJ45a791gdCS+FuWJ4pC0ATWANAYE0mAmvRspVr4nYhjKeAJcGjrGxQOX5orYc/B20UKnkUFuhMYoH+wLRA3yMW6P+JBTq5aYH+U1ugrbpIHdoQWSMWLDpCY0E/uuxOIdZ/Hnn8yafxcbaOhSnpWJiJj4X5ChaGhpSTk2tD9k7XQjVkDYEdWjFZtBeuVuQ77YU+ZEW3DYK9oiDkA1F7SNtOXhyMV3NnzbDTV507tmtD8ivTjiP/w9mzZPohfVq5DxJeuQw52vFsHAh1xmhxEFg1QGC1BIHVRymwhMBat2lrXElG4zFgqb4vZSjk+hzx53AbhVigi4kF+gfTAv2CWKDvEwv0K6YFOqtYoEtxC3TDeDBiSRm0F2J5nwpDRax//+cRELKBjoVQvRcVfQMqwPha6B6yRPiu9kInlXX56nV/MXTClYxXlHy1fcsmRMks5fGK1AxO+orkDHY7DuPV9+nTfpsy+ZdeeGUKRoFXQrjzgdBQjHIGliKwRowWBRYTWAiViauFML4CFofMqEpVZDZY/hxVAl1V/DmWBfozq6LwMbOi8FWpKExpVhRKC7R7xEK6YgQZdEw1FmzQq4OKG0JCLHyiH37siaeeDXAshOoda2GpMjDq8FrYrCUkWdC9Y8gCkzUdFRVCvqu90IesANsgke2kvbLGq7WrVsA7OHvGNDbjOOgrOg+SvN2y43C+KDkakn/5WbKP3jfwyiVwf0s5CDXhzhENKrNPMrDYQjiWvgYmgRV3C2F8BaybKtsd4lEVlTxa/DntxJ9jWaCziQU6mZcF+nmxQH9uWqCLWiMWy925t57T3SPMoCOByUEQy9ZZHgpi/eteiKAffeIpz2MhiCxWZMFaqNdCcO/tOkL3DhWp0mSxwmGZB5V15tyFi5ev+vS7Da5c49XiBfOIbafrINNXvXt20/QVnQdJLmqz43D+FenbOWD0lZdecBlyTAFWSuNASIQ78Ko2CKy2TgJrMQisbTv37COFz7m40iTGT8ASQyGLRy1/DtoobBbokmKBzmJaoF8WC/S9YoF+0bRAZ9QWaD4UcuMX52JRurtl0OERKxLUow7E2hC9uCEkxMIV6b7/u+9fD3ofC+HT4cCZArAWiuwd3kKSZJHAoVtPPWQhi1TId2MvVJB16sy58xcv+xfDf24o8gpwRePVNud4NWHsaFoHNX3VsnkT0FckZzDsOCRv//67NJzPQPorDsAy8copGIVh1KZwNyzPnIFF3wEisObbCay4E/jEU8BCparKbBB/jiqBhgW6sepUNS3QX4sF+iWxQP+faYH+UCzQmbkFmg+FJHfn3voeAUasiFCPcn297VQYQ8R66olHH37w3/f9373/AjH7dKIX7MfCb9N+xxpSmKF/E9k7rYW160GSBd07qUiVJksrHNxU1uGjx0+cOnOWIetu5t9vGnB1CNorSmZYt8Y5Xg0bPNBJX9WsXqUSyUVtdhz+fxX/4GsvJ7YCGlwCd0PQkFMT7pwxSpbndqQYtRNYq0FgRRGBRSmjN33AinakYPEoopI5Fkslj4oFuqFpgc5pVRR+YFYU3iMVhf8zKwqZxfot+Ii1M04Sy2KEWM5TYciI9exTTzz28H/+fR+khXQsTITbNx0LP4azkCOyWN+AtbAE1kIasuoiwAEpWTJkibtQ7YUmlQXIElnW2fMXL125dteeDAmuLPKK4YrGq9Urli1ZNH8uadv1eNWvd08P+orkDA47ztdffPrJh++Jvj3R0096GAiNhAbGK1XqxYR7Yybcu5N8mgisKSCwljsIrLiajeMrYCGzQflzVos/Z5z4cywLdDmxQP/kZYF+QCzQz5oW6O8Cj1hUoOMy6ESItIGJd+9T4e0g1vPPPgVuVuQNj5G84UWSN7xN8obPmMhCfAOvhYVlLbQNWW1pyOJzoaVwmDl7rh2ydu3eu0+UpKfPnr9w6cpdqnKwce37sA0Se0XJDGQdJKsziRnUeNWNzIMO+orkDEreznYc+j/98L133nr9VdFf4f9U4ZVN4A68sg6ElsLdsDwjA0sRWJtBYB2NQwIrHgMWRyUrf47bAt1cLNBlTAt0KrFAvyYW6H+ZFuh3tQVajVjsKKRcLEp3D2DQiRBpw51FrFf/l/j5Z+XX+F6SN8BvBi/0G28nBfX+VQoosngt/DUvEmfgLSSnjn3IEneh2gsdVJZMWfsPHj5y7MRJDnK4CyFL4Mokrxiu1Hg1fQq07SS+IrEorYOgrxrUq63pK5IzkLzdsuMwXr35uvyP4j4IvHIZcizHs3Eg1Bmj3UBgjQSBNWe+WAjjnMCKz4B1A/4ctFFw8qhYoAeJBbqpaYHOIxbob8QC/YppgX5cLNDvcQs0HwpJ7s699Zzubhp0QDmyejRypA0mYgU6FYaMWPJ7/N/HH6Fj4T1ITKJj4Yt8LESoHwXO8FqYnWXvdC38szScOrBDk4pUzoU9kewn5PuUaTNskCWLYdT+g4eOHDvOkHW3qRxcXLvaBlea4xVFMwwZ2B9e507t25r0Vfmypf4kup3kV1w3oe04jFc8Mz8seGU3EJqCUeBVUavUy0a4j5aWHCGwdkeJAisOWdx4C1jkz+E2CrFAzxUL9ADTAl1ZLNC5xQKd3LRAPyIW6Ce1BZpYLK6j4NAGih6VdHfHiCXqUS1tiISJILi4ISTEEsYDFyW2nNGx8GHxQtOx8J33PoCGlJOTWfbO10JIsipUhh0aKtKWSviu9kInlSWQxRfDAwxZd5nK4eaNawquHOTVyuVL4XS2j1e9uneFuL1FUw/6KjfJRSUOme04mJiFleQ7ioVXLoF7Lu0g1IQ7RzTozD7OwOIaQiwYcUhgxWvAIn/OKfHnrBN/jmWBbhOgovBrqSh8yawoFAs0Hwq13D3wiDV9tlKP6uzRiOjb80AsfSoMHbFwUxLNjuNY+AwfC6F6/0T0DZTqJ2thwd8gyYLuvcZfddS5sB1HOPQ190I7ZG3YtGXr9p0iJdUqh7sDsm5ev3aFde0G125tg3QcpGQG93hFagY3fUXnQZKLWnYcfUV59GFRqmAfdBlyTAGWgVdMuPdjwp0IrAUWgXUIBFac7hfxF7Dgz3FboIeLBbqVaYEuKBboNGKBfsO0QD+kLdCBRyyXQUekDRKMFRm8e/TihpARS1SGSV55KcCxEKp3znpPDqOOWgvBvRf/E7p3qEjrK+E7ZKR2yBIqa8myFStXr12nIUurHM7dFSqHm9evXrl08fxZhisXebUA7BUlM4wZORxWZ3O8Ivqquou+IvmVw46jdCqiBX7MiVdOwWgZ5chpQvemLnbCfRH9Vm/CdnHkeJz/WMdjwBIL9D6xQC+y+nMsC3QNsUDnFwv0t6YF+kmxQD/CLdDmiMW5WJTuHsCgI9IGCcaKEN79DiAWdIbwcQQ6FoLIYkUWrIV6LdRDVgnYoRWTRXthG0W+G3uhgqxFS5YtZ8javHX7jl17WOVw/K5QOdxgIcPZ06dOHLNx7UJeMVzReEVWnEH9+0Lb3sEarxR9Vbzob5q+IjmDw47znLXcywHlecErt8DdEDTIgdDKGJ0qNc/hIrDiN2DdFAv0XtWpalqgO4oFuppYoPOaFuj3xAL9uLZAE4vFdRQc2kDRo1yg42nQ0dIGSW2IFN5dEMt1KgwdseDkwE+z97EQPh2she8khbVQZO/wFrqGLBG+a4WDm8qaPXf+AoasNes2bNy8dZuGLEPlkDA3Q6aucBk8cewIwZWNvAJczYK0ncergf36kFYUYoZmPF7ROmjQVzl/ypaFzoM0KDvtOI/K+YTwihM4XncacnIaCQ2MV7rUiwn3qUy4ryJJDxFYx07GmYUwIQAW0oHFn2NZoMdYFYVNzYrCPFJR+I1ZUSgt0Hwo5MYvzsWidHcy6DhHLFGPammDpDZEiKUwGnFDqIgFbz/IWu9j4aNP/Jc1pDBDfyiyd1oLM2WBJAu6dwxZYLLEXdhc7YUGlWUdDBcsWrJ0+cpVa9atZ8jSKgeGrMtXE+CYZVFXoNrtcGWRV4CrUWq86t6lE2nbKUqG2PbqVStV8KSvUih5u2XHeUh+c1hSJ7YFjVd2gXtFtHqrA2EPbnkWwl0sz+EhsOI5YJE/x7JALxcL9CgvC/RvYoH+zrRAP8sjFmclG47CaEYsUY/q7FFJbTgWIZZCN2KtviXEkvQknMMhN4SdA7/Pcix8iCOyWN/AFWCyFoJ7/+kX6N6hIlWaLAS+C/luh6zxEwWy5i1YtHjp8hUMWVrloIRZtBleTVhslkFdHT965NCB/VF7du+0kVeAK94GXeNVk0YNyDtI10Ey47jpK/7/M+04ZsJZIrkPAq/chhzD8WwcCHXGKDL7duzZJxlYcU2FxGfAUp2qYoFealqgu4kF+i+xQBcyLdAfmxbo6Ecsh0FHpA0SjKUthRFSSBHgVBg6YslBHIJDGDrwCw0GBBeme5nIQnwDr4UfIHEGIlI4dUjgQOHJMmSx8L2u7IVOKksga/rM2WIxXLFqjVY5aGHWqTNnSeZw5VpCWQ1vMnV1XqgrlrXv3G7BlY28AlwN8BqvKlcoR+sgmQcd9BVPyA47js6QfUH0DB8iLMjAK7tglPBKEe5yILQI9yj8Sl+Iez1PvAYssUDvNy3QE8UC3UUs0DVNC3RmsUB/qC3QzhGLoke5QMfDoKOlDRKMpS2FhyLFUhhDxJIEcFg6sFOAA8GNiTQ8HOoHRRavhW++jcQZuhamSgOnDuzQpCIVJqsCkv0U+d66bXsXZE2YNGXq9JniitYqB0uYdfT4CVJmJZjV8AZ2QYu6OrBv755dO6BkWO/k2mUbpOMgJTNQkox9vCr5RzGLvsqk6SvmIB12HMYrDt54Q/h2jVcugbvlIBygCHdWuFuZfWfC8SMdrwHLZoFeIxbo8WKB7mRaoIuLBTqjaYFmFou0WFyqytGjVKATwKCjpQ2S2qAthZKWHCETwHXjVHgLiFVQTB1i8gdriysTVDz0sUeoH8kOeS38H8ve6VpIQ1ZqBDggJUuGLBa+V5a90E1lDRk2grmsyQxZWuWw3lA50GZ4nNishLAaAq0umdTVvr27d+3YtnWzcRp0kFcD+vVhpzNZccg6SNp2PV4VKVTATl999QX/x+mbibLjKCUdbfMcxgi8chtybAIsC6+EcN/IhPvRE+H5xMdvwFK19baKQpsFur5YoIuaFujPecTirGR2FFIuFqe7s0HHPmKJelRLGyS1QSyFOi05Mnh3h7ghZMQSm7+KUUrOP9T44L/Ix8KHHvgXNKScnMyyd74W2oasHD8rJqu4RDiYe6EJWYOGDBs+crSIHGbMmsMqhxV2lcN+UmYdO0Gr4XlaDePtnHXz+rWrQCvaBW3U1eaNG9atWb1yuYNrxzYIsp3YK0pmIOsgaUVJzKDGK1oH3fTVG1qV8vB/tLxd9bZJ3HVyJ165BaPakQMlz3I74R6OnSJ+AxZboI+YFuhpYoHuKRbouqYFOru2QPOhkBu/dG99wBFL1KMibdCpDVJIodOSI4R3vx3EQu9mId4tbMfCpOKcJeoWqvd7RN8A2Tuvhe99CEmWY8hi4TsrHKp4UVm9+/YfoCGL1e+WMItVDtt37NqNMctYDTFnxTs+i9DqyqWLF86dPXPqpIO62rh+3ZpVbMOZN2eWjbwCXJH2yhqvSCtasVwZEl8R207/ZZ70FTsVtB2Ho2M57NoqFEmv8MolcNeOZ+NAqCMaYHkOi/YwngOWYYHeKBboKWKB7m5aoEuJBTort0B/EXzEsnmgRdogwVjaUiiFFBEV5Wc7FYaOWGg2R1Rl4GMhVO+c9f4gUv3UWgju/dMvoHuHipSZrHwFOMLBuRdqyOrJkDV0+MhRY8aNnzjZEmaxymEDnQy379xFBLxeDTFngc+KP5hFkitBq9MnabhyUlerVixfuljp2hVcKfIKcNXKHK8qlC1NYgaw7bl+zoH/sHSpHfQVe0GddpxXJCFIKtuoZPJnpyHHEIwyXpmlXiDcj4eFcE8AgCUVhQfFn7PUrCjsJhWFf5kVhdIC7R6xKN09gEFHSxskGEtbCqWQIrKi/G4DsWqSHa20hIEHOhaCyGJFFqyFei0kbyFJskjgkCIVzIWZlSZLKxw8qCyBrH4DBg0eOnyEhiytcmBh1iZSZu3cTavhQVoNGbPOKcy6GR/Q6vpVotnPG2jloK5WLFu6eOGCeYArG3nFcAXnIJzO9vGqYD54nWkdFPqKjKCKvsJM/JDTjpNEMhgJr9KllxpvjVdOgfugocONA+FqaXk+HA7FaAIBLK+KwolSUdjFrCi0LNA8YrHcnXvrOd09oEFHSxsktUEshTot2Yzyi5Rf/eu3iFhV2EBbJNCxEIyIfAVgLTTWwleSQJIF3TupSGXIQkWFkO9yL1R7oQVZ3Xv27tNvwECGLK1ysIRZazFmGashMOukwqwrkY5ZJlqdOnH82JHDhwitnNQVU+0zp5tcu0FeAa5ovKrpHK9y5oC43U5f0WVXs452Ow7lISPlmku8Kc1MAhpchhxDgDXTPBDGdcZowgIsywK9TSzQM8UC3ce0QJfXFmg+FHLjF+diUbq7adCxRixRj2ppg6Q2iKVQpyVbUX6RondncUPoiEWRShWlgNP7WPhmErVkEIlrXwvBvVOuH6VkkYpUabIshUOJkqXLeLDvHTp16dq9Zy+GLK1ysIRZxL+voZuhXg2BWUcUZp0nzIrYQevmjevX6Ch44fw5jVYH9++L2rN71w47dbVw/tw5s2bwdGWSVwxX2AbBXtWoCisObe+28YrUDF70lSzwSt7OdpwP0COSivXtxF+5DYQOwejMOfM04S4HwrDlk8R7wEJF4TGpKFxlVhT2lorC+lJRSCMWHwpJ7s699RI9GmDEEvWoSBt0aoNYCnVashXlFyk5M7eKWPW4grMsu9LySSa4eSxU3wPoG2xroR6y3kVKlhqyxF2o9kIHlQXIatm6rYjfe/Xpp1UOljCLVA40Zq1eS6vhFloNd+3ZG4XdEJhFklIQWpEHWjcJra4yWp09TRqGoxqtdm7HLrh+7RqLuoKs3QZXNvIKcIWeiXKlS9J/Eu3u5nhFs7CbvuKYDa7H0Xacj9HUxt2SORivimq8cgvcLUHDBk24hw+v4j9gcUXhEbOicJpUFPYUf45YoInF0lqs6EYsMehoaYMEY2lLoRRSuKL8oHe/ejO+IVYLKTmvWqkC+/4LSutKJh1TojYN6BustfABiEjdQxafC3/QCgfeCx3se+MmzZq3bC1+nR69+rDKwRJmUWDWfNoMlxGbpVdDnrNI6oC7IfRZkQZaCqwuWmh15NDBA/ui9iq02rjeTl3NmDZl8sQJ48aMHjl8mJNrV9tgdTVeFStSGEl9P2fPSgddjFdfff6p7O4mfcVBZg47DuMVt3fnlPsg4ZXLkOMQYG3YvE1FylwIX2JlvAcss6Jwo1QUTjErCi0LdKARK4BBR0sbJBhLLIW6kMKM8lN690jJmbkVxGrNRQYIBlc9UXlZOi1BcBzqx1yu/HgjcYbWwkceh1MHdmhryBJ3odoL3VQWT1lNGbI6du7KKoeBpsphOp0M55HMwVwNMWcRn8WYRfqs03rQigDQsoHVmdOQMAha7dm1c8e2rVs2bdywbi3tgkJdzQZ1BVm7eRp0kFfVq1Y2xqt8v+ZCNEPGDN/B6/zlZ8ks+sq4jrDM12XHYbzKxgU5XnjlEoxaB8JjJ8OasBv/AUtboHeKBXqOaYFuqy3Q1ojFoQ0UPcoFOgEMOlraIMFYYinUaclmlN+GLTpn5sqN+IRY3ajaDlVRdUTeUJKjwRG1y9dyUO+8bgg9Atk7r4Xg3p9OBDs0VKRyLkyJwHch32UvNCHrrzr1hH5v1aZd+46dLWEWqxwgzKLNcO78BSSAl9UQcxb4LGDWQcKs4zbQunrterhAyw1WNFvRUdBEq/Vr16xeucJBXY0fO2bUiOFDB7u5diaviGwv5xqvfkifjrZ2+kUx1namr+QX5WHdg2vYcThflPyDHOBu4JVb4G45nq0DYfg+4/EfsODPOWlWFM6WisJ+UlFI74IPhSR35956Tne3G3TUiCXqUZE26NQGsRTqtGQryk/p3ZHvHjFirJAQqyeVB6PNoL7IG8pweiXstFa6Eghd8wCFjYNEpHDqkMAh8cvInKFzIQvfISO1Q5aisizIYl1WW4YsrXJgYRaRWTOIgNer4eo1hFmbFGaRDP7gITdoxTlq3bxBBLsHWB1itNq9kyRXmzVaLVvipK5GjRhGJud+Cq5M8orhio6DCOpzjVe0s9ME7E1fPaXk7TY7Dudfkb6dA0YJr5yGHFMwyngVnkiZBAZYVkXhNqkonCn+HLFAE4vFdRQc2kDRo5Lu7jliiXpUpA06tUEshZKWbEb5qZwZFmNF0FIYHLH69ES/Hfqi1LEQAUsILFEK6pROjkSthbR00LcCdmhSkQqTlQzJfkK+G3uhDbJq/lWnbv2GjTRkaZXDIKVymEDKLF4NF2A1BGatVZhFWgcQWk7QItSiWYsWxJtxAlVXr1z2BKt9Flpt2rB+3RqSiDJauairwQP7wzVo59oVecVwReNV3tyw4tjHq/feecsmPTHoK8h7k5h2HJK3Z/vpF85nIP0VB2CZeOUUuG+yHIThPSwlAMBSFugosUAvNC3QzGKRFqtS8BELBh2tHpVgLG0plEIKV5Qf9O4q3/346UgJHw0Nsfr3odiS9m28j4XsUdORcB+9z1cotRZiyLr3fto76IsBFWkSJXxXMtIMXlRW2fIVK1WpVr3mX7UZskyVQ29L5YAxizw7shoCs1YozNpMmLXTE7SEiacNEcNWbOCWmqoAVRcvnPcGK5YwKLRauXzZ0sWLFhJazXJQVwP79+3Tq2f3rgxXNvIKcPUnOQfZ6UzKXrIO0rZujlcvaZe6SV9JrobDjvPTL7/mLVCY/YN0H9QBDW5DjinACjdeJQjAuiEW6D2mBXqstkAHHrE8DTpa2iDBWGIp1IUUrig/lTOzdSeboCOk9CsUxBo+ZFB/qjXo1D7wsRBElqSWQOej1kLyFppD1lPPKCbrbYlwUHuhQWUpyCpdtnyFSlWqMmQ1aPQ3qxwsYRZUDsNHjqKboV4NgVmLFWatI8za4g1ahFpnNGrRjohx687g1k0Lqi4pqDp75rQTrPaSgmGHdRRUaLVg3tw5s2bOmOairnr16Na1c6cO7Wxcu0VeMVzReJXtRyTJ0OALdlHGK22fsuUAqUBrux2H8tsLFP69WIlSom+v1/Bvt4HQJRg9Hc4DYYIBLF1RuFsqCi0LtH3E4lwsSnePxqCjpQ0SjCWWQp2WbEb5Kb27IcY6diqCHDrRIRblvI8aPnQQ1Z537RToWAifjhhroaQ21sKnnoAkyz5kifDdUjh8m8YOWcK+lyxdthxDVq3adVnlYAmzegCyBtGYNRKr4SRZDedgNwRm0d0Q1h0v0CLUolmLNkSCLRtu0cR14+bNWwKvm4RSN65fv34N+x+g6oIBVSdPHNdgxaMVg9UWRqs1q0jDsMREK9oFbdQVLoMd2rUhuLKRV4Ar3gZ/VeNV+rSwDuJ/JOnbuIbgR8RBX1FlyMuqMsRhx6F80RKlypavVFX0Vy1at7PwyiVwD7ugIQEBFlugD4kFepm2QBOLxXUUHNpA0aNcoGM36PCIJepRkTbo1AaxFOq05LpsKVS8+/jJnO+uTNBHTkSSQycIYo0dNWLooAF9IW/wPhZa0SVW1JJaC8G9U64fpWSRipSZLNoL31Tku9wLDSoLkCWyrHIVKlWuWp1VDpYwS+oq+tJmOITYLL0a8pxFUgfcDaHPWq8HLRO0Dh0+QrMWbYgYthRuCXARdF29dk2hV3SPAqmrV2j5u3wJQ5ULqo4eOXz40EG1B1pgtcGGVvPnzpk9k86CkyfScDV65AgbdQWq3Q5XNvIKcGUbr5J9hFMI9Ca0pj/+iCd9Jen7djsO41WFSlVr1KpTX+6DhFduQ46Z0BDu7SFBAJZYoA+YFmhmsUiLxaWqHD1KBTr5PEcsrR4VaYNObRBLoaQlS5RfG+HdkTNjiLHYoXMhchw60SDWjKmTJowdPYLa7kje4H0sVOFwVhqA2D9A8JJThxgTCk+mFURpsiyFA++FDvY9f8HCoiQtU65CxcpVbcKsVkqY1bN3H5I5mKsh5izisxizlhJmrbaBFmEWgRah1kGNWrQj0rilgYug6+KlS4RegK9oHgVSFy8QTJ0/d+7cWU+oOrB/nxdYrV4FCcNijVbTpkyeNGH8uDGjaRe0UVft27Zp1aJ5078bN7SRV4ArvQ16jle0oyd6+r/ajOOkr97nIGux4+TQdhzGq7/q1G/0d7OWXnhlF7gTXoX7pzhhAJbLAs1Bfix37xR8xHoxkaUelWAssRTqQgqPKD+qwx2hxVgrRYzFDp0bkY9Ys2dMnTxh3OgRwwZD3tClI0UuNWlEx8Jq6lgo8bvQN1hr4XtYC19ODKcOdO+k+ZEhC82FQr5bkGVQWTJl/fZ7seIlSkqQg6lyUMIsGrN6YzUcQqvh6DFjMWeBzwJmLSDMWuYGLUItGrVo1qINkWDr6DEbcBF0nT13jtAL8BXNY4HUmTOnT58+derUSU+oAsHuAVbLlvJRcM7sWRqtxo4eNXL4ME1ddRfqimXtDetbcOUkr7JkzoT/CEy7tvHK+J9QfWwmfYUGScuOk5/tOGUrVGa8okKvdh27mHjlMuSEWYCVoADrH6koFAt00BHLwwOtpQ0SjCWWQl1I4YryUzkzYyawCZpLv1Qy1tWbkY1YyxYvmDebKtDHjRZ5Q3eSN7QieUO92ujnLMP9nFJwYK2Fn8paaPtdJxWp0mRZCge9F9ogSxbDQr/9XrR4Ccme0SoHLcwiMqsbEfB6NSQ6axz4LGAWyeAXLPQCLUEtWhBpQyTYoiXRAC6CrpOnThF6Ab6ieSyQOnHi+PHjx44dO2otgAZU7dyx3RusFjJazZxOkquJBlo5qasWzZr83agBlAw1nFw7tkHSMpD2Ck5nJMm4/husohBuvNXVRtzR7bDjcB4y+Z25cKJnn/7Aq/EOA2EECEYTGGDdkIpCsUA7RyyKHuUCnYAGHZE26GAssRTqQgozyg+8O+fMKDGWKv3SDp2IWgrdiLVy2eKF82bPnDZlIrV0kryhF8kb4IVuiAb0Sky9c4WUtRamkLVQD1nCnMiQJe5CeHVskGVRWQxZfDEswpClVQ51DJVDO1JmmashMGu0wizSOoDQcoMWoRbNWtsZtQi2aEk0gIug6+ixY4RegK9oHgukjhw5fPjwoUOHDjJURdmhauuWzd5gJRIGQqsJ48aOGTVyxDBaBQf0wy5oUVfNmjRu1KBe3drGadBGXgGuSHvFTmfz/8A26D7opK+QrUi9Rt972HE4r4/8OByI7MCrSBG4JzTAMizQPGKRFotLVTl6lAp0ojXoiLRBpzaIpVDSkiXKr4Tm3Zu14nx3ZYJWpV/cSBFRsQ1uxNoCxFqycN6cmdOnTKRjIfV0krwBXui/Sd5Ax8Jypbmk01oL03EMr+vX/VH8uuNc+JBWONj2QgOyfsyaPcfPv+TSkKVVDtUMlQNthm2JzerSjVbDvv0Ys4YpzJpImDXdG7QItTbI/RDDFuGWDbgOHDxI2EXoBfiK5rFA6sCB/TRS7YuKitq7xwVVGze4wIrUoTRbQcJgoNXggQP69+3Tu2cPN3VFmQxVq1Sq4ODaFXnFcKX+AwJSiZ70FaWUKXm7Zcep26Ax58mQXpQD+wSvXIaciPhIJxDA0hZoYrFYi0WOQsrF4nR3ZdBxjlhaPSrSBp3aIJZCSUuWKL/imndv0kKLsUaO1aVf2qETaZdCF2KtX7Ny+ZJF8+dAkDWW5A0DSN4AL3Qzkjf8pWvQzd475DekCHCeIk0W3IVK4eBJZaX/nuw62Riy8hUopFUO5e0qh6bNW9DNUK+GwKyBCrPGEGZNIszyAi1BLdoQMWwRbtmAa29UFGHXvv37AV/RPRZI7d27h3Bq965dTqhav37durVrLLDi0YrBajqjFR8Fh2u06tWje7cuLuqqVg02OTNc2cgrwBVtg1+Z45XnsRaXDxd9RXIGQ97OdhzKb2/eqi37nUnPIIEyDgNh+AWjCQ2w2ALNh0Ju/DJysaIZsbR6VLJHJbVBF1J4RPlVrs45MyzGUuGjKhmLHDqHjkWafNSBWNu3bFq/ZtXypYvmu46F1NVJ8gaq6kQ3i14Lf+YqqXQBBED8Gy8RDo+pvdCgshRkpUv//Q8MWTlz/ZonXwGbMItVDnXrNWiIMcu2GoKCZ8yiuyGsO5OsQcsALUItmrXWALVoR6Rxi4FrBwHXzl27CLt279kD+IruMUBq544dO7Zv375tmw2q1gKqVq1cQWCl9kALrCZbaDVsCNHs/TRa0S7opK4qV6xQroyhawdcGeQV4Mo1XjnlcExfvWujr0jOQPL2QlreznYcyhft1LUH+3GIb7fhVYQI3BMcYNGIJUF+0Y9YDoOOSBt0MJZYCnUhhSvKD3p3zneHCVqVfnEyliyFCOmPsKXQRKxd27duWr921YqliwIfC0FkWWthPi7rzBxQYv2kEr5bCodEz9shi6isb1KlTsOQlSVbjp9y5srNkKVVDgxZRGY1IAK+WYuWYODpaog5i/gs3A2hz8JyOMm2HRJoEWrRrEUbIsHW2nUMXIxbW7YSctHQRehF8BXto1Bq69atW7Zs2bx586ZNHlC1bOmSJYsXeYHVuLGQMAha9e1NxFVXoFXb1i7qqmL5cmVKlSwBuLKRVwxX2AZpuEUErG28crg6LfoqhdBXdB4kuajUeWk7DuUhd+3Ru++AwawXpX0QeBVBhpwECFiBRiwq0InGoCPSBh2MJZZCXUjxEVsKLd5d5cxwr2pXEWOpZCy1FB45EWGeQgOxjhzct3fXjq2bNqyFvMH7WAifjrUW/s6yd7UWuk1sfKdid6GQ73IvtPZC62CYJl36DD9kypwlW3aGLK1y0MKsmn/VJpmDuRpizoLUAZg1mDBrpAdoGahFGyLBFpZEjVsbNtLIReBF6EXwFe1joNTGDRs2rMf+t3bNahdULZjvDVY0W9FR0ESrDu3atmnVskUzEonaqCum2n//zeTabeQV4Appip5uA5Wb4aSv0L1GbZFedhzK6xsweNiI0eNEz7B42Uq7gTBi9oUEA1hqxGJHIeVicbp7EIOOSBt0aoNYCiUtWaL8vuUoP6V3r1BFm6BV6de4ScqhI5fCoxG4FApiHT9ycP/e3Tu2bt4AeYP3sbBFU2MtRIh4Ib0WCveuU5jw5ZFTlaFwwF7oZN8Fsr5Nk+67DD9kZMjSKgdLmFUFY5ZtNcScBT4LmNWPMGuIF2gRatGsRQviwkWLAVsWbq1eQ8i1dt06Ai9CL4KvaB8FUuvW0kS1ZjWQyglV8+bNnTtndgCwGjJYHQV7dOvaRaNV86ZNXNRVqT//KF60CE9XJnnFcKW2QbBXLz7n9nPq0Iy3POmr/Ohdc9txGK9GcqGX8O0KryJD4J4AAesm11FwaANFj3KBjjLo2EcsrR4VaYOkNmhLoaQlS5RfSs27Fyyi891V+KhKxqImaFoKRT56LAKXwn+uX7l0/syp40cO7Y/avUPkDd7HQqjeG4i+ARVgWAs9kgLes4Ys/r1/UPZCDypLIOur5N+IxdBUOVjCLOLfK9PNsFZtWg0b0WrImNVOYRZpHfr19wQtxcTThki0FsEW45YGLoKuVatXK/SK/lEgtWolwdSK5cuXL3NA1RxA1cwZ0wOAlYFWnTvSVbC1QitFXVW1qCvI2m1w5SSv3kiixiuVmOEVSwYvp4u+IjmD247Decjkd+bCCYVXEWPISYiABbk799ZL9Gg0I5ZWj4q0QVIbdCGFR5Rf5mycM8NiLBU+2knEWOLQoUuhBLwfj8ClEO1fZ08dP3roQNRuyBvoWLjQfSwEkcXxDTVg1OHEGe8sJv7Jx5BlKRz0XuiCrE8+/fyLr5KLK1qrHHLbVQ7lSJllrobArJYKs0jrAELLC7QcqEWwRUuiAVwEXcuWLyf0AnxF+1ggtXTpkiVLFi9evMiEqlkKqqZOmewEK4xW/fspCYOgVasWzZs1IRVD/brYBW3UVZHCBQvky/trrl9+zpHdybUzefW6DLQ8Xj1wf4DgV6avUqdNb6OvSM6g5O02Ow7n9ZEfhwORIxSvEhJgBRmxbAYdkTboYCyxFOpCCleUH/TuKt+9bEVd+qWSsdRSSPJR8RRGWPqoRqwLZ0+dOHr4QBQdCzfSsXAJHQun07FwFB0L+4J657WwIayFvBYWl7XQK0ycv0YYskjCaIcsi8p68+13mcv6jCFLqxyymyqH4n/QZliW2Cy9GgKzmijMak+Y1ZUwywu0CLVo1qINESsi4ZYNuAi6Fi1eTOgF+Ir2sUBq4cIFRFTNn+cJVRMnjLfASvZAgFWvniJhoKOgoFWjBvXr1an9V80aJnVVDNQVZO3GadBGXjFcvegar7yi9U36KrfQVyRnUPJ2bcchefvIMeM5T4b0ohzYJ3h1PqIUOgkIsBwjFnUUBjToiLRBB2OJpVAKKSTK73kjyk/lzKhe1ao1xaEDMRY5dORSKAHvFDQTYemj8o909fKFs6dPHDt8gI6FW+hYuJyOhbPoWDiWj4V9evJa2KIZrIUiey8ZsK5FzoWKV3HshSZkvf7m2+9oyPo6RUpWOWQ0VQ6F6GRYvMSfRMDTaliVVsO/6tSth90QmEWSUtJngYSXQcsALUItmrVoQ8SwRbhlAy6Crnnz5xN6Ab6ifSyQmjt3Dm1/s2fNmjVzhguqxo4ZPXrUSIu0ssCqK6MVHwWbmmhVrYqLusqTO1fOn3Jky+Lm2jV59bw6yrrGK0dDpJO++rMUyRlI3u6y44wZP2nK9Fnid16/aasEykSKwD1BAhbnYlG6e1CDjkgbdGqDWAolLVmi/BJxlJ/Su6t8dw4fRekXO3R68VIoWX7iKYw6GGmVFOp//NrlC+dOQ96wl+QNG0jeAC/0NJI3IIaUNaTQNzQW2TuaoQMV4n2shO9KRvqoJ5X10suw67yT9P0PPvqE1e+WMItVDizM+o2UWSVsqyHPWcAsuhtCn4XlsKt9OyTQsqMW7Yg0bhnARdA1a/ZsQi/AV7SPBVIzZ84gnJo+bZoHVI0aOcJrsiKw6mhDq4b1ScRQS9CqvIu6oggZMjkruDLJK4Yr/aNwn0dzkdnB7UlfVa/F8nabHYf6JqbPmjt/0VLx4+zauz8S8SphAdYNTne3G3TMEUurR0XaIKkN2lIoacn3K0shovxY767y3fOKGEslY3ETNC6FLB9VQTP7DrELOuIQ6+a1yxfPQd6wn+QNm0neAC/0TJI3jBk5nCOykPXOayEq0ivKtdBeOcz8iqkNMn7/1V6oIetFhqy33kn63gcffawhS6scWJhFZFZhIuB5NSyP1RBzFvFZJM9qAn0WlkMnaBFq0ahFsxZtiARbY8c5gGvqtGmEXYRegK9oHwOkpk6ZMmXy5MmTJjmnKoaqIYMHeYNVm9YiYVBoVbN6taqVibkqW9qDusqSOSNcg3au3SCvjBk2YDdkKqKvMv2YzUVf0XmQ5KJOOw7lIS9aumLV2g2iFz1y/FTE4VXCAiyV7h5wxBL1qJY2SGqDthR6RPkleUvnzCgxFjt0qtkcOsjyE0/hyrVIH6VKijMXIk7b8M8/NyFvsI6FG8QLPYfkDePHgMiCIovXwr+ROCPXQj1k/YzwZI46UcJ3JSOl75QdskBlCWS98trrb7z1zrsMWVrlYAmziH/PRzdDczXEnAU+C5jViDCruRdoEWrRrEULIm2IBFsjRzmAa+KkSYRdk6dMAXxF/xggNXHChAnjx48fN85YAA2oGtC/XwCwat6Mj4L16tbRaFWhXNkypUr++YeLusqc8fsM36VL8y3DlY28cv3TPmhv3zbHK4u+yl/wN4O+ovMgyUWddhzGq9VrN2zeumO36Bki7wc3YQGW54hleKBF2qCDscRSKIUUOi3ZjPJ79Q2d765M0IWL6mQscuhIbIMEvFPQDKePsgs68rQNIm/wPhayTwftFLwWtkahjqyFKB42hizWCJn+Nu8x4N8WZD3/4kv/e+W1JAxZWuVgCbNI5YAxy7YaYs4CnwXMIhk8lkMP0HKgFsEWLYkMXIRbY8YSchF2jZ8wAfAV/WOA1NgxY8aMpvVPoGqoHar69O7lDVYarWrXIg1DFY1WJYoX86KuQLV/k/wrG9fuHl71eIUEMrrCqlZIMm1SMoZJX5UtX0noK5IzGHac0dqOw3i1bcfuqP2HjkYkXiUwwJKOwoAGHZE26GAssRRKIYVE+T1hRPmpnBnVq5olhzh0ShsOHcnyE0/hPPqZ4kqKg2xquBGBiBXoWAifDtopsBZ2Ztm7WgvBvVOuH9mh9ZAlmixL4cBfLS/2/b9PP5vo+RcTM2RplYMlzILKIVuOn+hmyKthEayGwKxyCrNI61C3XgDQItRS90OsiIRb4LYEt0aMpJGLhi5CL4KvIA9QCiA1csSIEcNppvKGqh7dXWCF0apxIyVhILSqXJGugqUVWhUu6KKu0qZOlTJF8q++oH9SG3nlQQ+q8eo11VZEjk0er0jN4KKv6jVo3ITkDHY7zjS246xYvY7yr7iA8NTZCxFIaCQwwApi0BFpgwRjaUuhpCUnVZZCRPmpCh2V7548FYeP/pJHHDoQY2EpFPmotH5R+qhyQUPbcDUCESvQsXD2DGMt7I0KMF4L6+NaCEkWCRwoPDl3TsVkqQjMj91fL5kG8PV6+NHHRfye+H+vaJWDJcziUrBMP2YhmYO5GgKzSirMqkKYRZrSel6gRahFsxZtiBi2HLhFE9fQYcMIvAi9CL6CPAZKDR0yZMjgwYMGkRjUBVVdu3S2wErtgQArmq1YwmCh1R/FyIBTqAB2wV9+/slGXYFqt8OVa2p9kINk7OPVZxTjgwbbzGLG8aavOnbp5m3HYbw6zAU5EfjJTWCAZTfoqBFLq0dF2iCpDdpSKGnJrig/lTOjTNCq9KvAb4ZDhy6FEvDOQTOopCAX9C4OEopEGivgsRCq90mib0AFGOc3YC38qwYkWdC9k4r0VxFjK3GjXSz0gnOBwVdM/DovJP4fqxzeNVUOEGbRZvgjsVl6NQRmFVOYVZ4wq2p1HA7VoGWClh21AFsKtwBcAwYSdBF4EXoRfAV5AFKMUgMHDBjQv3//fiZUdVNQ1bFDewIri7SywKoWoxUfBUtptCqYP1/eX3O7qauvv/zis2SffPTB+0ndS7ZL4uYcr1KRuZy0bZTsSvRV8RKlXPQVyRmUvN1mx+F8UVoNIiDA/S4ALM8RS9SjWtogqQ3aUihpyWaUn9K7KzGWCh/NlFU3UqilkOSj7ClU6aPKBc3ahsiksbyPhSCyOL4BpYW8FraTtRDce+UK0L1DRSpDltS4wKvjoohlKOAp6wGGrKeeSSRxWabKgYVZadJ9RzIHXg1zympYELshMIskpbDuYDmsZd8OCbQItWjWog0RKyLjlgFcBF39+vdX6BXssUCqb98+ffr07v3/7J1lvJZls8WPXdj1mtgioICIoiAtSHcj3SDd3d3dIS0lCEinIoqAAtLd3Q3i+a2ZueKO59kbENhxXx/O+XbOezjP/d8za9asGT5Mo2qAhaqePbp379bVF1YNDK2qVKpYoVzZMppWBfJZ0lU6ka7Y1p7gA/MP6Z68MvrleO17tIrjLK/y4KhacSNfNWzczJKvYGew7O1mHWf7rr2cfxU1/87GOGD57kCLtUEHY8lKoRyk0GnJdpTfw/frnBm1BJ08JTZ0sstFCmzoyKRQAt4RNDP1RzpJQVvQGzi8P6rKWP9evyq70AexC43NQgr1Y0cWrRZyWzhI2kLR3sng8G1lWi78RnmyjMPB0RfayHpAIyvOE089/ezzxpjFLgdtzEoDZ5azNeQ6C1YHmhuSP4uaQw+0hFqotdAhUrEFbjnABXQNGz4c9CJ8RfAMpIYOHYLub/AgRlU/D6o6dwoBq9q1lIUBtCpdEiaGIkKrnB7pKmmSRB8ljE9OBk937bOmicVyRGF4y6tSbvmqc9ceJF9hPAh7+3Rtb+d1HPxkDx09EZXyGWI4sPwWdMTaoIOxZKVQDlLotGQT5af87uqu6rsf8NEvTsbiS9BoCjnLT139Qvqo2oL+neL7o7SMBXsD7UIfgb2BY0i5LVy0gFYLxfZO29C0W6iKLASOV9FFlmwXql0dfylLkPV/994vvixGlnY5JFAuB4hZqSHA260h1VnQs5hZFcGsar7QUv1hR00t9IgotyxwAV2DBg8GvQhfETwDqYEDB6Ck6t/PD1UdO3bo0L5dKFihtiILg6JV4YIF8ueF6Sp7Vrd0lSTRhxQhY40GvVvlzzpuQCahVRwkX8Hbrsursojs8cpXQ4d/Nxr2K7WOs9yxjnP0xOmzFy5HTV7FPGD5LeiItUGCsfRKoaQl51MrhSbKT+XMsBnrVTFjqWQs2dDBpFAC3iVoZvR4swVN3gZZ0YmiMpbahT4OewPFkLKHlP0NYnuny9CYFvbsRps6ziKLx4X5tcPBs/fmQNZDD9x37//dK1ZS2+XwjuVy+AzOLG4NM6E1zJEzF9VZpGcRs8qAWZX8oQVqodZChwhZC9jq2s0FLqCrX//+oBfhK4JnQapvnz59evfu3auXG1XtCVVtWrcKASumlRoKWrTKliXz1xn9pCvKZHjtlZdcWrtv1BgljSFoLAOtOsPMgN1BlFe8jOMnX2E8CLuoex0HcbkXLl+LmryKgcCSq6oH9ij3qLY2SGqDXimUtGRPlB/53TnfnZag1dGvZJ+bDR00hcjyk51CPgWtt6DZ28AyVtR1Y9Gw8CKGhUdoWMgRWZT1zm3hdLplL9NCsmR1bEfr0FaRJduFalfHFYuppaxnn37yiThYir6fkaVdDsaYJS4HKrMcrSHkrNykZxGzYIMvUzYUtIRa6BC5RUS15QIX0NWrd2/Qi/AVwbMg1bNHjx7du3fv1s0fVS2aN/PAikqrSg5aFSqQP1+e3Lk0rbTrypKu3n6Tl5wZV4951snt/Gm7vMqag7ztMF/BLIp2kOSr1m07uOQrjAdhF/VZx7kQRX+uMRNYusQS96i2Nkhqg6wU6rRkO8pP+d1VvrsKH+UNnc/kErSaFErAO4JmOH1Ub0H7yFhRlVgYFh4/euiACFmU9c6LOpQ4I20hImewqQPfe8tmlDmjxoUli3NOlm/w+LuWaCwf3v33/t899z3ALgdjzHqTkAX9PQlmhnZrSMzKoZgFrwN5SsuW84MWqIVaS1wPwBaaRAe4unbrBnaBXoSvCJ4Fqa5dunTpDKVKUNXWiaomjRsZWKk+kGBVtoyyMAitcmaHcJWJaJX6Sz/pisas7pUBv4wxd3mFaIbiSL2oTNNBW77q23+QJV/BzuC7jhN1eRUTgaV3oMU9qoOxZKVQDlLotGQ7yk/53S0z1pPPYkPnHX2RgppCyfKTnUKcgpaTFOP4bK6RsbZHaRmL7A0YFvKeDl2n4LZwKdveVVtI2jty/bAODRdpQ3XpU52istIxfdX3F59/VmoF3Hchl4MxZr2sjFkf4AtMTK3h52gN06RlZmVWzMoHZhUpRoNDXWhZ0AK1UGuhQ6RiC9wy4OoAcHXs1Ans6tylC+EromdBqmOHDh3ao6YCqlp7UNWgPsHKiFYGViWKKwtDXk2rjBnSp0sDoR29oFu6kn8xwpVPJKLzIFFK2nR2llcVcYmoDrWDLvlq3IRJJF/BzqDs7Y51nKjLqxgJLLWgI9YGCcbSK4VykEKnJZsoP+V3p3x3XoKmo18qGYsvQVNTKPZRCZpB+qjagobhXXIbooOMJcNC2tOh6xS8Wsi2d9UWYrcQliwYHBCejMwZUbKq0B0w1zUqV/7422/GFVvWM0898fhjj7DLwRiznjXGLCqzoGbp1pCYlUExKyeYlb8gDQ6d0AKzAC2hFjpEKrbALQYXc6tNW5ALRRfoBXxF9CxItW3Tpk1rgKpVSzeq6tWry6wKAasiTCseCmaxafX5Z59Cukrkkq5UTWpr7Z6cfFoU+OJL2nRGMoO3vGI3Qwj5CvYrtrfrdZzzUfVPa8wFllrQEWuDBGPplUJJS3ZG+WWTEzqUM2OZsXhDh8xYekOHJoWyU8hBM3SSAlvQZHif+qORsf42MtalKPp36zpvFh4nD6n4G8j2zmHvNC3URVZvCk+mCxWNlfFd2UitvtClvr9Ligy3OKgZHMasOJYx64233obNwdkakgTPzMLckFZ3qDn0QAvUQqmFWqs2UQs9IpVbmlstWqLkArxAL+AromdBqmWLFi2aN2/erFmzpg5U1VGoql7t2xCwKmBolTkTLFdpU6f6UtHKR7pSqt+D3EK7tHbPUe1MmSmZoQCypl3lFeSrriHkK9gZlL09yq7jxHhgkXtUWxsktUGvFEpasifKj/zuKt/9pef10S/e0CEzloptgH1Urn5J+qjagmZvA6/osIy1OarLWLxZCNf7YfE30Akwzm+gthCRM3aR1bmjUrLqSYSD+6K6Q8qSKkuLyE8zsrTLwRizXkGZ9Ra1hgnQGn5MU0Oqs6Bn0dyQ/FnUHHqhBWqh1kKDiA4R2HJwq3ETkKtps2aAF+gFfEX4LEoBU40bN2rUqKFBVS0LVVUqVwoFq9y5lIVBaJXyC+jsn4BWH2rp6nUjXdFc1YErz63HT+XWY0bedKZVnJJlypG3vZaUV23ad1Ty1XCPfAU7A+ztUXodJ8YDi9yj2togqQ2yUqjTkj1RfipnJmE8XoLmo1/3iRlLNnRkUig7hQiakZMUtAVN3oYQMtapc1H3bxcLWRzfQEcLuS38RdpC0t6R64eULF1kifHdOBzsvtAPWWZMb7sc7rdcDugMX4OaZbeGVGeR1YGYlRHMyhYCWha1uEWkHpG5JeBq0BDoArxAL4Wv0I8gpSnVsAGEqvr1QqGqQvlyIWDFtCILA4aCQqukSRIn+hDFlVe6IqbrmapTa3dd07bLq1Jly8MrSmaGJlxeoR205KtplnyF8SDsolF6HSfmAwvuUQnG0qkNcpBCpyXbUX7K726ZsV5+AU3hA/oixatvcFMo9lG5+oX0UXsLWmSsKUbG+svIWOeiqoxFQhY7smi1UNneaRuadguxqQODA8KTEUXKSlZLiXCQXZ1SIaQsNfyiiSEjS7sc7nO6HJ6HzcFqDRN++BHVWaRnEbPSglmZQkEL1FLzw4pELfSI4JYFLqCrXv36il6Er9DPAam6deug+6tdq1atmjV8UFW2TGkPrLi0ymZoRUNByOxCq/jx3n/vHad0pYQ+Y7QVB4hTa6eQiwy+5VWd+g0RJQO1HdkMPu6rX1b8Drkd9qsovo4T84EFa4MEY+mVQjlIodOS5RC00t3z5OB8d7UEzUe/1EUK2dDBpFAC3iVoBicp1BY0eRtExpoerWQsFThzilYLxfZO29CYFs6fQ5s6tA4NFykuVChPVjPOyaru7Qud5/QkklxVEaIoP2q7HOI8js7wuRdehAEereE7NDVMAGYlUcyC14HWDTN97QctUAu1FjpE6FrAFqQtB7iArlq1a4NeCl9hngNSNWvWAKeqV6vmqaoIVSVLFLdgpfpAglWmjMbCkBweho8TJ/rI0CquV7oyIp9ba7fFK8IVyqtC7vKqWcvW2B3EdBDLOKHkq22wi0bpdZxYAKx/r6pgLL1SKAcpnFF+dUV3p5wZy4zFGzpP6YsUqimEfZR3ClX6qNqCJsO7V8b6zchYx6KyjEWOLPI3iO2dLkPztJAsWTOm0To0uUilyJIIB7GRVuVgcq+UlVIZuBMmMBYjy5jFLocHMDKM88STEODt1pCYlVAxC14H8pSmswotG1oWtbhFRLXlAhfQVa16ddBL4SvMc0Lq26pVq1apUqVyZQeqSilUFStaBLCyRCsDK9RWbGEQWn2YAMLVu29DuXrtFR/pSo1RFa5s8Ypxxd0ghoPIQaYzqVXc5VXPPv3QDiKrL4R8BTtDVF7HiQ3A+kelNshKoU5L9onyq1BG57unS6XDR3lD52G1oSOTQgl4R9BMrnx0kkJtQTtkrO+NjLUqeshY4m/gVD+6ZS/TQrFkkcFh0gTKnBmiPFkdOSerUQNlynJIWQpZckiBdk54EmYZsx63jFkPwZn1hGkNX4/LzHpfMetjMCv5FzQ4dEILzAK0QC3UWugQqUVEteUCF9BVuUoV0EvhK8xzQqpSxYoVK1SoUL68QVUJC1WFChbwrawIVl9qC0MSm1ZvvA6PKAjula7IqObytXOyhRGvclKsNMqrMuUrIpkBSTLO8mrwsBFKvpo1e55HvoKdISqv48QGYOnUBlkp1GnJnig/8rtzvntWMWMlFjMWb+j8HzeFkuUnV7+QPsonKXgLmrwNlNsQSsbaF8VlLPgbeFGHEmekLUTkjCqyfpxGLlIpstj4rmykqi/0qO8Z5bKeDqSLz8jSLgdLr6EyC2qWbg2JWW8pZsFSCn8WifBeaIFaKLVQa6FDpGIL3HKBC+gqX6EC6KXwFeY5IVWubNmyZdD+hURVntwhYZVc0yph/A/ivffuO5pWLz7/nJ90xboe+2p5R9yptetusIgqr76tQas4WB2Et12XV6PGjnfKV6ss+Qp2hihtb48NwFKpDXKQQqcl21F+pLtzzoy6q6qOfqmLFLKhg0mhBLxL0MxXmc0WNAzvDhnrOyNj/WJkrENRXMaSRR2yvau2kLR35Po5iqyRXGRxhEPb1i1tZFlSlhkYplGRv0mUPVJcDsaYhbLiHnyoztaQJHhmFuaG5M+i5tAHWl5qoUdEueUAV6nSpcEu0EvhK8xzQqpUyZIlSwBUxb/xQVUuGgaGhNUnSZWFAbR6+8034r726iuKVv7S1XNcar5ha+0e8apIMbu8qt8Id7zIKwozgyqv0A565KudJF/BzhCl7e2xAVhqpVAOUjij/IZo3V3lzKglaHX0K/57ZkMHTSGy/GSnUE5B4yQFtqDJ8A5vg6zosIw11i1jbYsGMhb8DWR7V20hdgthyYLBAeHJpshiT5blcFB9oVt9F2Sl00cVbJeDMWZBuKHawrSGT1FrSHUW9CzYs94nfxY1h37QArVQa6FDhKwFbOXLb8AFbhX7BuQCu0qULKnxFeY5IfVNsWLFihYtWqRIkcL+qMqaJXMoWH1sWRiEVi//Dzr7M6DVY37SFSXwmKMdLq1dxCvqBj3lFbyivfsNIPPVmPHfi5shhHwV5e1XsQBYslIoBymcUX7DtO7etKE2YxXKp49+qYsU2NCR2AYJeEfQDKeP6i1o9jbYMtYgI2MtMDLWrqgvY7HtncPeqS1E5AwCHOB7h4sUFyqkyJIIB9UX+ktZ+VVUuTpbZbsc3na6HNAOPUAFhtUaUp1FVgdi1jtgVvxQ0AK11PwQuhawBWmL6i3hVqHCKLlQdIFeCl9hnhNShQsVKlSwYMECBQrkN6jKYaEqU8avPLDi0gqdIGilh4KGVo8/huJKpKsHHdKVfRZNcGWLV4wrWNspSMZZXvXpPxBmBlLbp06fAfkKyzh+8lU0kNtjPLCwUqjTkn2i/Hp04ZwZNmOp8FGVjKU3dFSWn+wU4hS0nKRQW9BKxmpsZKxhRsZa4paxLkbtHwfnN0hbSNo7cv2QkgUXKa3qiCfLcjjYfaEHWXQMJlNGlfkkLof4tsuBFZw46rPVrSHVWaRnEbNgg4en9IP4CXyh5aIWsIUmMYfhFiqu/AUKAF6gl8JXmOeEVP58+fLlzZs3D0lVhKpsTlSlT5fWgpXqAwlW8Q2taCgImf1pTav77/WTrkwkq9soijRWEa8YVyivGjSmTWdneTXue9p1Rjso8tXa9Rtd8lV04VVMBhZWCnVasifKj/zunO9OS9Dq6BcnY9ElaGzooCkU+6hc/UL6qL0FbctYzd0y1kwjY20yMtbVqP2TuHpJ2kLsFmJTBwYHhCcjilSKLNkuVAvRoaSsYurcniBLuxyS2C4HMmY9Jx+vtIb3UmtIzHpSMQteB/KUvmsVWja0QC3UWugQqUV0cStnLpArd548gBfopfAV7rkplStnzpw5qKjKljWLB1WpUxGsLNHKwOrdd4yFgWjFkH5YaHWfLV2p0B0Vem9w5RCvCFfoBkm9whV6bDp39iuv5i5AO2jJV/sOHI5W8lWMB9b1KxedUX7LLN1d5czwXdWqYsZSyVh6Q4cmhRzwLkEzdJJCbUHD8K5krNpGxupnZKw50U3GUtvQtFvImzpkcICLFBcqlCfLcji4+kIbWcXpoDGfWZDccmPMYpeDyn7i9uhxuzUkZj2qmPU8mAVPKTWH77q7w2SffgZqodZCh8jFFqot5paAK1t2oAvwAr0UvsK93A5KZc+GkiprFj9UffllSmZVKFihtmILw3OaVg89INId1ZRu6UqdFfLR2m3xinGF8gpnB7t0p1UcJF85yiu4Gbzuqyi/jRNrgPXvNVeU3y8c5af87r27azOWOvqVNydfpEj+iW4KYR+Vq1+SPqq2oMnwbstY9cPIWH8aGevsxaiucF6jaeHJY84i63ddZMl2odrVQV/oK2XJuo66wU7ud23MkrN7yuVAW3TO1pCY9YBi1lNg1gv/o8GhH7RArU+c1AK2wC0HuICuLFmzKnoRvsI9J6Qyf/3115kyZcqYMSSqPk32SUhYvcK0wlCQyCy0uvd+rdo5pSt1a1auoAFXDvGKcCXdYCNVXuHORL+Bgym4ffzEyTAzUHm1bDkt40Rb+SrmA+u6K8rvV627j/1O57ur8FGVjMWXoLGhI5NCDninoJmnn6eTFGoLmr0NvKJjy1jdjIw1zchY6y0ZK6oTi6aFZMk6uM9VZPG4cAbnZI1RfaFTytLIkg3DojgVmkcWdrTLwRizoL/ziF9awzjSGnKnRMyCpRT+LBLh/aCl+kM0iOgQqUUEt1zgAroyZsoEeil8hX1OSH2VIUOG9OnTp0tnUJXCiaqPkyQOCasXDa3k/0CLVk+EkK7sO7MWrpziFXBF6pUur0aMGkNJfdNn/kTRVyivVv0J+QrLONFQvor5wPKN8pszk3NmLDMWb+iU1Rcp0qfmplDso3L1C+mj9hY0eRsot0FkrOpGxuoVRsY6euJM1F8yJRMpberA4LBzG2XOSJEl24VqV0f6Qq/6Xl2QVbokH2MnZGmXgzFmScwmTJSvOFtDrrOIWfimyZ9FzaEvtOInSIhaCx2ibhHBLRe4gK506dODXgpfYZ8TUmnTpEmTGkqVoOpzD6o++jAUrEArbWEQWt33wIMPPSIGf3KeeaQrXBL6Uq/hOMQrwpXpBn3Lqx9nkZmBdp1X/7XOyFcnTp2NXvJVLACWN8qP/O4q371fL330SyVjFcijNnQwKZSAdwmaefBRswUNw7vIWLnCyFgTjIz1h5GxTp6JDmvx0N6R64d1aLhIN65fq8aFiyQnS/WFXinLIKtShXJlS5cswcjSLgdjzOL4mQ/iyVKdozWkD5sUaWg89GVTc+gPLVDrAwe10COi3HKAC+hKlTo16KXwFfY5IfVlypQpU6CmAqo+c6MqYcIECeJ/4IUVl1bPPG1bGO7RtGKfrFr79kpXX6ZOQzeEHFq7R7xq206CZPq7y6sFi5fCfIXpINrB6CpfxQZgySFoE+WncmbUXdVunWRDp7ps6OTTTSHso7JTKOmj9hY0eRscMlYFI2N1MjLWZLeMRcSK8sK7smTB4IDwZLhIaVVHGd+VjdTqC/3U9xrVqlapVKE8I0u7HIwxi+NnEstq3TvcGspmnbROauZPvRM8pWCWH7RALdRayvUAbEHacoEL6PoiRQrQS+Er7HNC6vPkyZN/BlDBXuVEVXxC1fvvvWvBSveBDKs4mlYyBtW0ev5FFazjka5w8oyuNObALWyP1s7iFXWDGA4iSAabzkhmcJZXf677G+3grr3RVL6KDcCSlUKK8lN+d5XvzuGjdPSLN3TIjIUNHZkUSsA7gmY4fVRvQbO3gWWsr42MVSWMjPWzkbFIeI8GxKIABxgc4CLFhQpRsn5fwTlZqi/0lbIIWfXr1hbze/mypbXLIbftcmBjFketfOBsDWmURg0UMYvUadQkD9uFlg0toRY6RG4RUW3Z4PoE4AK6Pv3sM9BL4Svsc0Iq2SeffJI0adKPP/44iQNV8RSq3n7rTYKVJVoZWKmC0Zg2WJcz3lg/6YqldtyUNbhyiFeEK2wOSpDMd2PG4UwqVnGc5dWW7bKMEx3lq1gBLF4pVFF+a1bqfPfvxYylkrHUJWhqCiXLT3YKkT4qJynUFnR4GauVkbHGGBlrBclYilhRX3g3vndykeJw4RZlfFc2Umdf6FLfmzVp1LB+XdnXqVi+LLscCtkuB2XM+lTC7Byt4UtKoiZmwevAqs/9bmiBWYAWvnnUWm8ytYAtNIkMLuZW4iQgF4ou0OsTplf454RUksSJEydKlOgjkqr8UMWsCgWr++41Fga28vPkU2j1rp90lfHrLFmz5+Tqym0UbdREi1eMq8Fm05lWcRYuWYZDE7q82rP/IMtX0WYZJ3YBS0f57dmhc2aUGUsd/VIXKapWpA0dTArFPipBM0gftbegydsgMlYaI2OVMTJWO38ZS69BR4tRoafIIiVLRTiohehQUpZUWYys6t9Wkbgs2+WQWbkcOIBTUlfIDv4mL69oEwBJP+QCoObQCy1QC6UWai10iFRsgVsMLsWthB+i5AK8QC+Fr7DPCakPE0KnShCf+r9477/ngyqXZuWElRogxFHLkuKH5V3JD/ylK7K1O3DlEK8IV9QNDrLLq1lzKEkGXlFEM6jyCu1gtJSvYgewVJTfvl06310tQY8eoZOx7A0dyvKTnUI5BY2TFGoLGoZ3yW1gGStDGBlrqJGxFpOMtW7D5ugzKvxXwpN1kSWeLONwcPeFNrKkMWzcsH69OrVqamRpl0Muy+WAiPPPnK0hMes1xSzauIvj+fItaFnUQodIxRa49abNLVRcH8SPD3iBXgpfYZ8TUh/EQ0X1/ntEKk9VRah64fnnwsDqIU0riaPQtFIp9h7pKmfuvOQTLVa8pMcoaotXhKvR7vLqtz9Ww9uOXRyo7TC3R0/5KpYA6x99QmfbJn1X9acf+egXJ2OpS9AqtoHtoxQ0I+mjaguaDO/wNvjIWEWNjNXMyFgjLRnrV+sadPQYFYqLFBcqpMiSCAe1EL1w/lx/KUuQ1apFM/Fl1az+re1yKGi5HDLIyStXa2jW7mhuSKs7IQjwWJzHQS1QAB3iC0Qt6hENtwhc77wLdAFeoJfCV/inKEWQevcdYOrtt956600Xql5UqHrm6adCwUoZyjStXn1d8uvj6VxVp3SVjaSrAoXYeKVw5RCvGFfSDY6RIBlHebVuwyaKktl/6AhlM1y8ci2a8ioWAEud0FH57r8v5/DRqRNlQ6eHtaEjWX6yU4hT0HKSQm1Bs7eBV3RYxkppZKwSYWSs2fMWcZpf9BoViouUVnXEk2UcDmLKckhZDmR1bN+2TasWYiXVLgdjzFIuBxy+krTzT3VryHXWW2qdhfxZYcoWUEvND6FrUbGluKXB9cabQBfgBXopfIV/bkq98UbcuHFff/01G1XPW6h64vE4nv+IjmrwGSueULa5E8jBa7rE6JGuChUp+k2JkqXLlqtQyaW1u8SrMeMmcHn101zadHaWV9gdPHnmXLRtB2MJsK7rnBm1BK2Ofo0bpS9BY0MHTaHYR+XqF9JH7S1o8jawjPVaGBmrnpGxBhoZa74mVrQaFbKLVIosiXBQC9HSF3rU90ED+vXt3ZOXotsxsrTLwRiziihkZaUyy90aUp1FVoc3ySFAKjYzyxdaFrWkRUSPiHLLAS6g6/W4cRW9CF/hnwUpotSrr74CpSokqh595GHrP5qP3vaCsjC8qWnFd2P51rWPdMURMgZXtnjFuNLdIKlXyEHGpvPv7vIKZtHL0ba8ih3AUjkzZMZS4aNzZ+mLFGZDB5NCCXiXU9A4SWFvQXtlrE+MjFXQyFiN3DIWEUsJ79FrVKiKLPZkGYfDOgtZlpSlkNW/b+9ePbp1ZWS1bN6UXQ7GmFVKGbMgZmXLKjewpDWk1WE7QIqyhClByiFmP+IiA9AANjxG1EKPiHLLAS6g6+VXXgG9FL4ieE5IvfS///3vRbR/QNWzfqh68AH6j3RPyInmSyZGNR6dMtO0SvFlKOmqbPmKtDXo1No94tUUXV4h+GrlalrFwepgjCivYgmwJGdGLUGv+g0bOrPlIsUwMmNJUwj7qFz9kvRRewuavA0iY1lurORhZKyeRsYi4V0RK3qNClWRJduFalfH9IW+6vvA/n37MLI6tGvDLgdjzKpoGbPywZnFN5Ez6NaQTstQoDAxi641xA3pbQIhQC3VfQESwBakLRe4gK4XXnwR9FL4iuA5IfX8c8899yxA9czT/qhiVoWElQpQ1bRKxDn1ilb+0lX5ipWrfFutRi3GldMoClyJeEW4mqPKK2w6/72J7njBKxr9y6vYAix9V3XXNj76pZKx+BI0NnRkUigB7wiayZGFTlKoLWgyvIeVsXIaGauWkbH6koyliLXENSo8HU2EdzUuPMs5WftUX+grZRGyxJbVp1eP7l07s8uhue1yMMaswlRmuVvDFOpkAzErPi27uLeILWi5qMUtIqotD7iArmeefRb0UviK4Dkh9fRTTz315JNPPvHEE487UHW/hSqp9cJsEomFQdEqOV9cBK0y+UlXbGSoVadu/Ya21u4QrxhXsLa7yqude/aRV/T0uQvR1HwV24AlZqzDYsZSyVi8oTOMm0LJ8pOrX0gfdW1Bs7dBZKzHjYyV2MhYef1lLL0GHY1Hhf/q7UK1q+PsC13q+7gxo8RJ2q9Pr57duxpjFrscalguh2+KFsHM0GoN0/MxdxobErPoPvIHvtEHAi3VHz7IJc7/UYuIassDLqDriSefBL0UviJ4Tkg9HidOnMcee+zRR/G/UKHqXieqRE0LvfaoDpd9jKGg0Ao3rTOhuPKVrqrXrF2nXv2GjYErj1F0jBGvCFee8urwsRNI6ou2ZobYBiw2Y6mjX3/+oS9SyIYOJoUS8C5BM4XzO7egydtAuQ0iYz0dRsaqbGSsriRjjRilieUeFUYnYl2XnCxJnQklZVnIGjp4oAQ52C6H+g6XA8qsooXRGubRrSExK7Vi1ieULhU6r0V8BI9zvfPQQ4YhgIgB18MAF9D16GOPgV4KXxE8J6Qeefjhhx966KEHqf/jms6DKp5X+sLqHW24Aq1oKEiXYTWt0Av6SlcktTtxZYtXjCt0gxgOUpDMBnd5de3ffwNgRQtgqfBR3tBZLZegTVOILD/ZKZRT0PYWNAzvoWSseEbGympkrGqWjNXHugYdjUeFboeDqy90qu/cGI7+bsRwjSztcmjmdDmgMywJNcvZGpIEz8z6nPI7k4QPmXJRSwQllFsMLubW/Q+AXCi6QK+HmV4RPSekHrgf/1Pvu1cD0YUqaj6f8sLKkd1lLAwpv0yVJm26DF9l/DpzFqJVnnz+0lWDRo2bNm/Rqk3b9h09RlFbvGJcreEgGdp0jjnlVewBFoePHhMz1l9ixsKGDsc2qIB3BM1w+qhjC5q8DbKiwzLWI0bGShhGxmrboQsfpTCjwkXuUWG0IhaL7+Jw2OsvZUmVJRPD4UMH2y6HtrbLoTpGhhVhc7Baw9zUGlKdBT2LzruTP0sxyxdaL4q/XLkeHpOWTctLxJf/uwclF+AFeil8RfCckDL/U+7zoopksmd8drLdkc7KwmBolTV7jpy58+TNX6BgYX/pim3tNq4c4hXhSrpBqFcUJLN73wEE9WEVJyaUV7EIWHT0SyVj8SVoaQoly092CnEKWk5SqC1o9jawjPVCGBkrvZGxyhsZq6Mmls+oMBoSSxwOClmWlOVE1vQfpojJYeTwoexyMMYsdjmQMQudYaUK5eEmtVtDqrPI6kDM+pJu0Lhz0t9z5bj8j1xR5DSA4KREccUtgx3hjsJXBM8NKQW6h0KhSnaxX301ZP680ApDwa/gYRBa5SsAob1YcT/pqnnL1m3adSAng1trd4lXjKstZtMZyQxX//k3AFZ0AtY/OhlLXYLGhg6aQrGP8tUvSh91bUH7yFj3GBnrHSNjZXLLWEQsJbyHHhVGlzPhqlq9osT3Q171fdmSRbyuM4ORNX7saNkx1MasDpYxC2JWNQjwztaQ6izSs4hZ6ehwVuhLNICWi1pikFLcEnBJYydFk8JXRO8+VsEe0L2kFsIEVU87UfUyW+tDweozbbgCrb7OkjVbDkwFhVbflAglXVGETLcevRSuHOIV4cp0g5vt8ur8pSvXrv8bACtaAUtt6JAZS2/o0KRQdgrlFDROUthb0LaM9bqRsR4II2MVNzIWCe+KWO5R4eZoZ8dymrLcUpZC1uKF8yXHYerkid+PH+swZnW3jVkN69eDM8tqDUtQa0jMyqOYlYlOk7pvvlvQArXe4s2+V1/lbZkX2IL+rNilBFwinYsspfAV0XNTil0SGDVqQ72NKloCejMMrOjuq7IwgFa58+bLX7BQYUUr9IJe6apDpy6UydC3/0CX1u4RrzYr9SqGlVexClhixjooZizVFMI+Kle/JH3U3oKG4V1yG0LIWK8aGSu1kbFKk4yliNUt5KgwmhLL6gu9rqxff1m2lJE1a8b0aVMnT2JkaZeDMWZBf6cyCwZ4uzUkZhVUzMoGZmX0uf1uoCX9IRpEFZ7H0QkecClzAuil8BXR0yNFoRT5IcjNxQ56G1UqH+Ldd8MeqTYWBotWxUuWKl22XPmKlSBd1fBKV9179qYlZ8aV0ygKXDm6wX0SJBOTyqtYBSy5SHF4v9rQkUmh7BQiaEZOUqgtaDK8w9ugZKz3jIx1n5Gx3nDLWAVIxtJr0NaocKx7VKjMDdGOWP5SlhkYLl28cMG8ObNnzfiRkaVdDsaYRS6H5k2bYGbobA2JWcUUs3KDWVkz0+AwFLQSSpK6RS1gi9OpHOBS9k+xVj35RCSeE1LiOH1Bdn1sVL2lUCXp8n6wsmmlh4JFNK0qVEJxFUq66jdg4OChw0Z859DaveLVzt26vLoQk8qr2AUsfQkaccloCsU+Kle/kD7q2oJmbwOv6LCM9VYYGeszI2MVIRnr2xqaWJ5RYXS2Yzn7Qrf6Lsj6eeniRQvmzWVkaZfDMNvl0KF92zZUZpnW8FtpDcmdxcyCpRT+LBLhQ0EL1PqQ8z8R//kOtYjglgdcasFGzOvPPhOJ54SU7PS8LNvUvqiSq2NOWKnSKmMmp4WhSNFvILOX0bRCLyjSVUuHdDVg0OChwwVXHqPoaiNeEa5IvboYo8qrWAYsNmPJhg4mhRLwLkEzOElhb0GTtyGEjPWYkbH+Z2SsFJaMxcRSwrsxNzhHhdGZWH5SlkLWyt9+lRXDubNnaZfDGNvl0B0jQ3SGraBmOVtDrrOIWZgbkj9LM8sXWkkRsU4J6wl0i8gBey5wqRVmWQ988YVIPCekZGv6dQna4hR5F6rkrqvAyuoDCVaorSwLA9GqbHkIV1WJVnXqhZKuWGpHhozBlUO8IlxRNxgTy6tYBixs6JzRTSHso7xTqNJH3VvQImNlNzJWfCNjPeSWsRIZGUsfpTCjwi7uUaEzuSF6Ekv6Qqf6vvHvdWv/XL1KI0u7HCbZLgc2ZnXt3Ak2B09rSHUW9CzYs4oVLaKYldNRaNnQ+kzuLRtqcYSxB1wqJEYCGF55ORLPCSmTqvW2jo53oUpuUNMxVz9Y5WJasYWhpKbVt9Vr1Kxdp279Bg0bO6WrXiJdDR85avTY8VxdeY2itnhFuLoU08qr2AYs2dCRSaEEvCNoZvIEOklhb0GTt0FkrMxhZKynjIyV1JKxCiti+Y4KvcSKdnYsfylLqqz1jKwVy39ml4MxZrHLQYxZvajMotawFSvw2NqpXYvqLNKziFklwKzCBWlw6IYWmJWKL5rioGmyZHx5K1EiORJhwKVS+CSGTyKugK8InxNSJrdUjlw4qipC1ae4J/ZFaFjlM7TioWAlm1aNmlAv6JWueGlw4mQHrlzOq30HDqluMOaVV7EOWNIUSpYf7xRS+iifpNBb0GR498pYHxsZ60kjYz3nlrEcwrsxN7hHhTA3RH9iUV/oRJbI72tWrfx9xXKHMYtdDqOVywFiVg8I8M7WEHIWOUqZWbDBw1NKgpYvtIRaKekOM902xYkbOsMlh5iFW5LGLhmiEiIa8XNCyiTDJ3ChKpmFKrdm5YRV4SKWhQFDwWo1YGivp2jVKoR0Nf77SeQTnfnTHI9R1CVexUhcxTZgYUMHk0IJeJegmdkzPFvQDhkrt5GxPnLLWA8bGSsByVip0vFt1YKaWJ5RoZ8dK/oSyyFlybrO1s0bN6xfK+53bcyaZRuzyOUwAM4sT2tIzKqjmAWvA3lKqTn0hZbqD1Mban0mh06T2txSpyQkpV3hK8LnhpQ6XpHIRtVnTlSlSZsuHKxQW2kLg9CqfsNGjZs2a060Qi/oK11NncbGK4Urh3jFuIqp3WBsBBaaQmT5yU6hnILGSQp7C5q8DZTb4JCxvjAy1otGxorjlrEUsYq6R4Xd9KgwtIE0OhLr33+uamTJhuH2rZs3bVgvCzva5WCMWeRyQGc4EGpWrx6swHNrSMxqqJhVDcyqWJ4Gh6GgBWqh1kKHCFmLWkQXtz62jnXJIRyFrwifG1LqPFjSMKjK8FVIWNm0IgsDhoJCqxatWrdp175Dp84hpKtpP86YNXvOvAULFy91ae0xXbyKpcBCUygB7wia4fRRxxY0DO8OGauwkbE+NTLWs24Z622SsWzhXRPLMyrU5oYYQiwlZQmyOHpmCyNLuxyMMYvjZ6C/D8PM0NkaErOaKWZh2xD+LBLhQ0LLopa0iIQtxS0NLjmHKqcGFb4ifi5IqQOsuB79uT+qMn2d2QdWqrQqYxmu1FCwiaZVx84ormAS9ZOuKELG4MppFAWuYmw3GCuBRVl+slOIU9BykkJtQZPhHd4GWdFhGSu/W8aKa2Ss+42M9T7JWF/wNWjfUWFoO1Z0J9Z1g6yjhw8e2LdnNyNLuxyMMUvHz4ylMsvbGpI7i5mFuSGt7mhm+UIL1EKtpVwP1CKi2oK2ZYFLDs7LMWeFr4ifm1LJ+cJ9ihRuVGVUqMqaLbsNK6sPJFihtrItDE2aNofM3taiVUjpasGiJbw16NDaY7x4FVuBRfZRufqF9FHXFjR7G2wZq5SRsVIZGesVfxmLiaWEdz0qrOMaFYYwkEZnYpGUxR6H40cPH2JkaZfDH7bLgY1ZELPGQYAfMWwoKfCqNeQ6i5iFuSH5s4hZVR2Flg0tUAu1FjpE6FpUbIFbHnABXV98/jnRS+Er4keQsimV8ssvv0yVKlVqB6q+tlCVM1duhpVDtDKwgj3UsjAoWnXq0rVbj569+mAuKNLVGJd0tWjJsp+Xr1C48hhFL8fcbjCWAot2CuUUNE5S2FvQ5G1gGauFkbG+CSNj3W9kLH2UwowKC3tGhS47VkwiFpB1+eJ5Mb8fOrBv7+6d4iW1XQ7amDV18iTYHDytIdVZ5IJvBWY1Ucyq6YUWmEXQsqglLSJ6RJRbLnABXam+/BL0UviKxHNCKnWaNGnSpk2bLl269AZVWZyoypsvf/4CBcPAqpZtYWjVpm07Taveffv1Hzho8FB/6YqNDCtXrf5zra21x3zxKtYCi69+SfqoewvalrGauGWsjEbGetvIWP9nyVjvKWJ5RoV1SXj3EstleY/exPr3+rWrGllHDh1wGLPY5fCzcTlQmeVtDanOIj2LmNUSzGrckAaH/tBS1EKthQ4xD1ELPSLKLRe4gK50adOCXgpfkXhOSKXPAJ3qq4zU/4VEVaHCRcLBqp6DVu07wsPQXdNqyDDqBY10NctIVyt+/2PVmj/XrgeuYr5RNACWBM0cO0QnKewtaBjelYzVwchY5YyMlS6MjMXEUsK7JpZnVAhzg6/lPSYQi5F14dyZ0yePH9PI0i6HlZbLYfasmZgZTpk0kRR41Roys3oqZsHrQOuG1Bz6Qkv1h2gQ0SFC1wK2IG15wAV0ZfzqK9BL4SsSzwmpTF+j+cuchUjlV1URqop9UzwsrBo3sSwMoFWPXshiGKBoNXqsv3RFS4PcDFq4ivniVSwGFp2Cdm9Bk+HdlrHahJGxEhgZ62GSsR57km+rvhN6VOhrx4p5xCL5/dKFc2cZWbbLYa3T5TAXNgdPa0jM6qeYBa8DeUqpOQwBLRe1uEVEteUEVzaAC+jKkjkz6KXwFYnnhFTWbMBU9hw5cuQMg6qSpUqHhJWmlbYwCK0GDh4ydPiIkaNGjxlHvaBLumKl/a916zds2rx1e2zS2mM1sDh91L0Fzd4Gr4z1rZGxshgZ6323jKWJ5R4VFrVGhSENpDGJWMqXdfb0Se1yMMYs5XJAZzgPapbVGo4excwarJjVA8zq1IEGh6GhBWqh1kKHCF2LWkRUWwZczK1cOXMCXTmyZ89u4SsSzw2pXLly586dJ0+evDaqijpRVbZceS+sdGnVwtBKDwUNrcaOn/D9pMkhpSu2te/aY7T2WNENxl5gyUkKewuavA2U2yAyVhcjY1UKI2M9RTKWLbyrUWEaz6jQMjfEcGIxsrTLwRiz/lbIWv7zMtgc5s9Fa/ijbg2JWSMUs7BtCH+WYZYvtEAt1FrK9UDFFrjF4DLcypcXJRfgBXrlYnpF5rkhlS9f/vz5CxQoUFCj6hsPqipWcsDK6gMJVm3bOS0MGAoOG4GpoNBq6rRQ0tWmLdu279zN1VXsEa9iNbCuO7egYXgXGWtiGBkrj5GxEhkZKw7JWA/xNWjfUWEYO1aMJda//2iXgzFmbbOMWSuozPK2hiTBM7MwNyR/FjGro6PQckDLRS0qtsCtkja3ChcCuQoWKAB4gV4KX5F4bkgVKlQY3V+RooyqEm5UVa5cpUrVbxlWTtHKwAq1lW1hAK1GjcH+zURFq5DSFUXIWLiKHd1gLAYWmkJ7C5q8DQ4Zq4+RsWoaGSuHv4z1gHVGxxoVpvWMCkMYSGMkscTlYIxZey1jFsSs3yDAW63hdGoNqc4iZg0HswYqZnXzQouYBWiBWqi10CFC1wK2qNpS3BJwFSsKdAFeoJfCVySeG1LFin2Dkqp4CT9UVSVUVa9Rs2at2uFg1Z1ppSwMilaTpkz9YfqPM2bB0h5Cutq9dz9lMpw4dSb2iFexG1j2FjR7G1jGstxYPcLIWJ8ZGUsfpQg3KvTYsWIFsRzGrCO2MWv92r/gzPp9BVrDJXZrSHUWWR1Gg1nDFLN6h4IWqIVSC7UWOkToWlRsKW5Z4CpZAugCvEAvha9IPA+kSpYqVap06dJlyrhRVc1ClUezcsKqt6GVGgoqWs38afacefO5F4RJ1CNdHTpyjJacYxuuYi+w7C3o8DJWQyNjFTAyVlJLxnpcE8s9KkzHwrsPsVyW9xhKLNvlcNThcqAyy9saUp1FehYxaxSYNXQwDQ5DQcuHWlRsgVsucJUtA3QBXqCXwldknkUpglTZcuXKlS9fvkKFcKhq2KhxWFgNGGhbGCZMhIdhmkUr6gV9pasjx06cPH3m3IWLl6/GGvEqtgNLbUGzt0FkrHlGxhpgZKy6YWQsJpYS3kOPCtnc4Gt5j9HEUi6HM06Xw5ZNGzEz5NbwV7SGi6k1JGb9qJgFrwN5Sqk5DAEtUEupWpC1oGsBW+CWB1xAV/ly5YheCl+ReR5KVaxUqVJlkqoIVTV8UNWkabOQsDK00hYGodWs2RCuFhKtlq+wpKstDunq9NlzFy5dvvpPLMNVLAYWb0HD8C65DSxj/RRGxipuZKwUJGPFe4dvqz4ZelQYwo4Vi4hFUQ62y2EvRobbYHNAa7jGbg2JWbMVsyaDWfCUUnMYElpt27RGrYUOEboWC1uotnzABXRVrlQJ9FL4itRzQqpKVehU31ajoop0dVdVRahq0bKVD6x0aTXU0IotDNM1rRYtQSv4629kYwghXcUuqT0Alja8w9vgI2ONMDJWUyNjFXHLWJpY7lFhPHtUGNpAGjuIZbscjmBkiM5wO9QsZ2tIzFqgmDUdzJoEZo1VzPKFFqjVzkktYAtNogdcQFe1b78FvRS+IvWckKpeAxVVzVpEKjeqmitUtWnbzoaV3QcSrL6zDVcyFJynabXi95V/rF7jka6OinR16cq12IirWA0s5W3gFR2WsRYZGWtIGBkrPclYtvAeelRomxtiLbGUy4GNWYcO7IfNgVvDv9EarpapIbmzmFmwlMKfJcxyFlo2tEAt1FroEMWrBWULTaIHXEBXrZo1QS+Fr0g9J6Rq1wGm6tarB1I5UNXSQlWHjp0YVk7RysAKtZVtYcBQcPFSTAU1rdZv8Jeurly7/u+/AbBiF7DI28Ay1o4wMlZbI2OVNjJWapKxEvI1aCtqxowKP/gwcWg7VuwjlmXMOn6Uyyxva8h1FjELc0PyZxGzJvpAC8wiaPXo3g21FjpE3SKCWza4wK0G9esDXfXq1gW9FL4i9ZyQqt8AmGrYqFGjxmFQ1aVrt27de4SDFeyhtoUBtPrlV0THrFqDVvDvjZtcriuRrmItrmI3sLwy1q9GxhptZKyW/jJWcuuMTthR4VehDKSxi1ja5QAx6ygEeE9rSHUWMWsJmDVPMeuHkNBS1OrpoBZ6RJRbDC7FrSaNG6PmatSwoY2vSD03pJo0aQqhqllzRlVrf1T17NU7PKymMa1kKGjTau36vzds2rxlWyBdBcDyyliWG2tZGBmrspGx9FEKa1T4qHtU6LVjxXJiKZfDWTizuDXci9Zwm0wNqc4iPQubO/A6kKeUBK0Q0FL9IRpEdIjQtYAtSFvUJRpuoeJq3qwZ4AV6NWF6Re65IdWiRUuUVK1at27dpm1IVPXt1z88rGY6aEVDQcjsQqut23dwLxhIVwGwIpKxJhkZq6ORscpbMlYaTSz3qPBJJbyHNpDeELEuXI45LcB16O9UZnlbQ2bWn4pZsMHDU0qCVkhoCbXQIULW4hYR1VZXm1sErjatgS7AC/RS+IrUc0OqTZu24FS79u09DaCFqoGDBoeElaGVZWFYBQ/Dur9hYmBaUS8Ik2hsl64CYFky1gkjY600Mtb4MDIWE0sJ76FHhcrc4Gd5jzyxzl64fDUG/VD/uXblMmaGntaQmPW3Yha8DuQppeYwJLRALdRaQwy1CFuGWxpcHdoDXYAX6KXwBX6Ffa38INWhY8eOnTp16tzZgao+TlQNHTbcB1a6tJortNIWBqHVpi0QrnYRrQ4dCaSrAFgeGetIGBmrp5GxqpGMVbQg31ZNp0eF77hHhaHsWDdHrFNnL1yKScSiMotaw9NoDY9Ia0jM2qKYtQbMgqdUzA7z5831hRaohVpLuR64RUSPCG45wNWlM9AFeIFeFr4ieH6Q6tK1a9du3bp1725Q1c+DqpHfOWBl94EEq0WGVtZQUNFq/8FDh4/SBo5IVwGuAmC5ZKx1Rsb6wchYXd0yliZWBKPC0AbSyBNr/6Gjx0+dPX8phkmtULOcrSExa6diFrYN4c8SZjkLLQe0hFroEE2LiGoLirwDXD26A12AF+hl4SuC18milIJUj549e/ZC+xcKVaNGjR49ZqzAyilaGVj9bBuuZCi4feeu3ZpWJ06dvkvS1fXr1/9R7/r16wGwogqwrqulQpax1oSRseqRjGUL73pU6NkqdNqxboFYe/YfOnL81Jnzl67ENLXV0xqSO4uZhbkhre4Qs1b4QAvMImiBWqi1xhlqAVtoEj3gArp69exJ9LLwFcHr5kepPn37Eqj6DwiJqvETvkdlFQ5WqK1sCwNotWcfpoJHFK3ueC94/Z9/rl29euXKlcvqXbly5erVa/9EiRIv1gMrhIw128hYfY2MVYtkrBJ8DdqKmnGOCn2I5bW8R4pYG7ds37ln/8Ejx0+eOX8xxhFLFHjVGnKdRczC3JD8WcSsVSGhpaiFWgsdInQtahHBLR9wAV39+vYFvRS+iF/hXy8npJhSAwYOHDhoEEjlQNUYC1XcBYaH1WqmlbYwCK2OHodF9Ox5CO13she8/s+1q1cuX7508eKFCxfOq3fhwoWLFy9dvnzl6rW7Dq0AWHJFh2WsjUbGmuGWsZqRjFXFPqMTblT4zPP/C2F5jzyx+MLqvoNHjp08c+7ilWv/xrhntYZUZxGz9oJZ2xWz1oaBlota0iKiR0S55QEX0DVo4EDQS+GL+BX+9fNAavAQYGrosGEglUHVOA+qpv84Izys1hpaYSi4H0NBodW5CxcvXbmTxRXB6tLFC+fPnzt79syZM6fVO3PmzNmz586fv3DxEkErANbdlrEuhJGxhhoZSx+lsEaFX7pHhY/42LH+C2LFKEOWT2tIdRbpWdjcgdeBPKUkaIWEFqilVC3IWlOJWugRUW7Z4BoBcAFdw4YOBb0Uvohf4d8gD6SGjwCmRn73Hfd/hKoJPqiaOeun0LAytNqqaUVDQcjsd4NWBKtzZ8+cPn3q5MkTJ04cV+/EiRMnT546DYgStO4mswJg2TLWTiNjzTcy1kBLxqqtiRV6VBjGQHqjxPpr/cbN23bu3nfw8LEYZsjyTA2JWWcUs+B1oHVDag5DQgvUQq2FDhG6FsR4YAvSlgEXc2v0qFFA13cjR4504Sui54HUqNHA1JixY8eOC4GqWYSqOXPn+cDKlFYbhVaWhYFodf4OU0H35lTonjh+7NjRo0eOHDnM78iRI0ePHjt2/MSJk6d05Xe3esMAWCobi2WsrW4Za4yRsZhYSng35gb3qFCbG3wt75En1vLf/lj91/oNm7ft2L3vwOGYZ8jyMuuiYha8DuQpFbPD5k0b/aHloha3iKi2FLgMt8aPG4eaa+yYMW58RfR8IDV+/ARw6vuJE31QNVuhasHCRQ5Y2X0gwWrbdpeF4bSm1R0Urmj/gKcfkBKPHD506ODBAwcO7Od34MCBgwcPHTp85Ajmlkpbu0uusABYlox10MhYPxsZayTJWN06t+c0Pz0qLOgZFYa0Y90csZYt/23l6r/Wbdi8dcduY8iKsasZ16k3JGbxl6OZ5Sy0HNACtVBroUMUrxawhSZxhs2tyZNAronffw94gV7jmV6Er4ieH6QmTZ48ecqUKVOnhkPVkqXLGFYu0crAareDVjwUvHJHpW1rw5P/zaEi7tu7d8+ePbv57dmzZ+/effv2A1uHhVkIZ74rvvsAWA4Za6+RsRa7ZaxOilieUWEK16gwpIH0Bog1e97CxcuWr1i5+s91GzZt3WEMWVdi8DKZMIt7E8Ws/T7QArMIWqAWai10iNC1qNhycUvA9cNUoAvwAr0sfEX4/CD1w7Rp06ZPn/7jjwZVcz2o+mU5KquwsDpw0GlhuMPNlr4UclKqWv7X3rVz544dO7bz27Fjx86duxz/cU/y+Yu7gKwAWL4y1h9GxppAMpYtvOtRoWer0JXccCvEmjl73oLFy35ZsXLVn+v+3rTVGLIuXonR66/XlfqrmHUkNLRQabmoxcUWqi3mlgWuGT8CXYAX6GXhK8LnB6kZM2fOnAWlSlA1342qX6mu8tGsXLCy26w7Lg39c/WySSk7aP6Vt23dumXLls38tmzZsnXrNldBiH2hu3ECIwCWLWMdNTLWCreM1YuvQVtRM+5RoZdYXst75Ij1/eQfps+cPXfB4qW/rPh91Z9kIVWGrJhpb3Az64pi1skw0AK1VK2FDhG6FrWIqLagbTnANfsnoAvwAr0sfEX4/CA1e86cOXNRUwFVC92o+o1Q9ceq1WYaGBJWp5hWd3YoKOWV3GE7prfQ5V8XkuGGDX/z27Bhw8aNm2zJjTay5cjYHf4PHQArAhlrGslYw+wzOtaoML97VEjmhhCW98gTa9z3k6dOn/nT3AWLlv7y6++ryELqsDfE+LUyxaxz4aAFailVC7IWdC0qtsAtD7jmzwO6AC/Qy8JXhG+WLqUMpOYvWLBgIUC1aLEbVSstVK1dtz40rO4qrfCTx3UQxhVHwKo/BX+vX7du7dq1f/Fbu3btunXr/1b/Z+ww+ad8xvWfAFh3ScY6a2SsP42MZfyjZlRYwzMq9LNj/VfEIkOWw95wNRYswl5XPsbQ0PKhFhVb4JYPuICuhQsWEL0sfEX45vpTasnSpUuXLVv2czhUbbBKEwMrU1qdE1r9cxf+eakbpMPc6pbRZmm26Z9y9epV/FavXr1mzZ9/SaFIRgxKmEdjePpOF1kBsBwy1km3jDWHZKyxo0aEGhXmM6PC0AbSGyYWX7Gf8dPc+YuWiiGL7A17xd5wKXbETorZ4QJZr32gxXLLls0oCzZQWQBhCz0iyi0PuICupUuWgF4KX8SviN5CBSmbUj//Ak2dpSp2LPihCuqPDSu7Dzx3N63j/1y9dOEczkUCV3wtcpPaOecWG/969H7/nQ0Zq3US6tZtFIR68PDR4ydPn7ujv8YAWL4y1iYjYwmxRHjXo8LqnlGhMTf4Wd5vgFgDhwwfOXrchElTp834ac58Zcgie4PKm4nZw0KPoGUXWg5o0UBrx3Z0iMqrRd3MX77gArqW//IL6GXjK+LngdSvK4Ap+ZRJVvdH1XbM1whWLtHKwOru1MrXrlw8fxbd4KED+/bsknvcatuchxj8T6WxTKqcrD7SlcRde/YdOIS+8Oz5OyirBsCye/qLRsZaTzLWkoVzOc1Pjwo7eUaFYexYN0esfgOHDBs5euyESVOmzTCGLLI3qLyZM7FCyAoJLbE3HjwAau11Uov04r+d4AK3/li5UpcNKxz4ivh5ILXyD2BKmiV0S05UbVOo2g0H0/4DUQtW3A6eO4PySnC1aSOF6htL7s8WzYHrn+1wibXr6A41IQtF1p38NQbAikDGWqCI5RkVVnOPClOEt7xHjlidu/Xs3W/g4GEjR42dMHHKNGPIInsD5c2w9B47hKww0FLUYqPjnt3QtdREfrMBl+LWn2vWaGHGia+InwdSa/4EpliOdqNqh4UqNltGKViR+nEZ7eCxI4f27929c/vWzRv/plNrkvLKRlyl97Fot9iK76Lrrn9v3Lx1+87de/cfurO/xgBY9jMy1jaSsYhYSnjXxPKMCt12rFshVofO3Xr07jdg8LARo8aOnzjFGLLI3kB5Myy9xxohKxS0FLWO0irJgf26RQS3GFwWt1Bx6dGXE18RPz9IrVcDfweqdnlQZaaBUQJWrNZegNp++CDKK4WrPygrUa2Vkxlkrho5sHfDBKT+oZCFIkv/Gq8HwLrz/6+0ZKy//+KjFKFHhXwO2odYXst7pInVtkPnrj169x0weOiIUWQhVYYssjdQegNvFt5Z6SAqQktR64SDWrRVsnu3zS0C16aN5C2CuWg942utmdxH8PwgtUlZKsOj6sTJU1EJVjJdOnvq+NFDB/bt3rlty6YN69cyrihBX4J7yG47S5k62B2rD2Ywstau37CJf40qFPd6AKy7JWPtIxlLEWu2a1TYwTMqJHNDCMv7DRCrUdMWrdp26NS1R6++AwYNHUEWUmVv+Bn2BkpvoM3CI3dWOoiK0JLopjNnKA4FEQNHDvPersUtDa5tW8m9Dfv2Jge+IvH8ILVNLa3Q1opfVUWoOnP2XBSClZqGnzqOdnDXjm0orwRXOGAr92tnUvCFuGrJNktRObPnzMVJsqXLBFkosrbR1hiH4t4JYgXACiFjGf9ouFGhvx3rponFN6HbK2KRIUvZGyhvBukNvKcTK4UsF7SEWsr1oFtExS0HuHbtpP04LMhtc+ArEs8PUrvUWjD2gkOj6sLFS1EHVhavDu7fs2v71k0b1v+1ZtVK4GrJ4oV0uVaFT09Ve0u0mCTHfugw2cLFS4CslavWWL/GO0WsAFh+MtYxkrE2b9DEco8K29ujwtAG0psnVvdefcWQ5bA3YFjIezoiHcQef0MIakmkr6IWZ88dl0QnG1z79lICASIIdjnwFYnnB6l9KngF5ioLVaedqLpy9dq1KHTvht2G6CH27Ny+ZROXVysYV3Pn8J1tFTktm+G0+k0ROnyoes5cRtYKLrLk10gx3neAWAGw/GUsIZYS3rW5wTMqtMwNvpb3GyBW1eq16tRv1KR5qzbtO3Xp3ksMWQ57A4aFvKcj0sGZWClkuaiFDvEKBZFLuu9plFsucB06SBlPCHna58BXJN4eSVixIXVIRdsh206h6qwHVdej2K/b8Grblo1/r/1z1crflv+8FLia/dNMopUcUFPRYRyuo84qTpv+48yfZgNZS/H3U/0aiVh3pMYKgOUjY507ffyICO8hR4XtWoW2Y90ksSpVrV6zTv2GTZq3bNO+Y5fuYshy2BswLKQ9na0iHcReIcv1JZoWEdUWFHkPuHSK5iEHviLxDngodQyU4uxg9H+nJfQ86qLKxavdO7dt3rj+rzVcXi1aMG/OTzN/nPbDlMn6RK1ON+QgaDmvOHnKD9N+nPnTnHkLFnGRZUJxjxw/dfbCbU/xDoDlK2Od0sRyjwpHekaFlUMaSG+QWOUrVa1Ws069hk2atWxDFlIyZDnsDbRZCNe7Q8iKdf6GMNSiC1WXfcGlg8qPaXypFOAI3hFVStmUOqXPM0QDVDn1K+LVhvV/rf7jt19RXilcTZo4YTzd0+ZbacNMQLQcsB4/YeIkhSwUWb+qUNw7RqwAWCGIpYT30KNCjx3rlohVtHipMuUrValWs3a9ho2btSQLKRmyHPaGRR4hK3Yt6kSWW77g0qdgTjnwFZnngdTZc8CUHMDCBayojSrhlf5TTALtX6vRDi5ZtGDu7Fkzpv8wZdL3E8aNGT0K52hxY0gudNAJjiFDhg4bPmLkqNFjxk34ftKUH6bPmGV+jdgak67w9LnbHdcWACtU4ayJ5R4VyjnoTh1CGkhvhliFihYvWaZ8xSrVatSu16BxM7KQkiGL7A2U3sDSuxayxN+ghKygLQwBLubWpYsX9bG9cw58ReZ5IHXxEjAlJ0ajPKr4U4df1MmrFcuXLVk4f85PMwlX48eNGfXdiOFDhwwehCuO/fgGGv4brsUOGjxk6PAR340aM248IWum/jUqYu0/dPTE6XMXb6+MFQArJLGORjgqFHNDCMv7DRAre668+QsV/aZkmXIVq3xbozZZSJUhqz/sDZTewNL7YiUdbLCFrAuXg7YwLLeuXb2qzxk78RWZ54EUUSpqHXGPUJslvyjr7cKrX5ahHZw1Y9rUyRMnjBszauSIYUMGDxrQvx/dyeYrs3RFtk+fvv36Dxg0eMiwESNHjRk3YeJk69doEesYRoXXAmDdFeE99KgwlB3rpomVJXuuPPkLFfmmZOlyFSt/W4MspMreQHkzlN7A0vuCRSIdaCFLViNi+7QwUuy6/s8/bnxF5kVTSNk6x5WL4he1eLV08YK5s2f+OG3KpO+Bq+HDhgwaCFr16tmzR/fu3bp169q1a7du3bp379GzZy8wa+CgIcOGA1nf49eoQnFXrv5r/cYt23ftPXD42MmzF27rVx0AKwyx3KPCuY5RYWgD6a0SiwxZyt5AeTOU3jCRCnHykGohSy/qnDkfTAtvmF6Er8i86Akphy6LeIZj8Is6eYV2cPLECWNHfzdi2JBBA/qDVj26d+vapXPnTp06dezYsVOnTp07d+narXsPMKv/gEFDho34Dr/GyfRrdBCLhPdzF69cD4AVxUaFDjuWn+X9BomVKUv2nHnyFyzyTYnS5cSQpewNlDeD9Abe07GELM4hVYs6wbQweCHZfI3jGQ6zX1RNkphXUyd/Px7lFeGqd88egFWnjh3at2/Xrl3btm3btWvXvn2Hjp0ArR49exOyhqtfo0Wsvzdt3bF7H2Ss29oUBsAKSyz3qHAO/f/XTSw/y/sNECtl6nQZMmXJljNPvoJFipUoLYYsZW+gvBkMC3lPR6QDTk7WQhbaQt6GDoqs4Hk12cscz8DrzjavZkyfinbwuxFDBw8Errp369K5Y4f27dq2ad26VatWrVriv7Ru3aZtu/YdOnbu0q07kDVQ/xqxNbZg8bLlv/2xZu3fmyBj3e6mMABWWOE99Khw6KAILO+RJ9bnKVOnzZApc7acufMVLFyshBiylL2B8mZ4s1CELPI32ELWTh2kFmjvwfN+4zQePHH08IG9u3ew/0rzatrUSRPGjR45fOigAf369OrRrUunju3btWndqmWL5s2bqde8eYuWrVq3ade+Y6cu3Xr06tMPv0YdiivE+hPC+669B8jbcPsmhQGwIiCWe1ToY8e6JWJ9lOSTTz9PmSpthoyZs+XInY8spGTIUvYGypvhzcKRo8eOF+lAhCxZjdihgtQC7T14Xj2W7KJHDx3Yi/Qr6FdmiITf8uiRw4YM7N+XcNWhfdvWrVo2b9a0SePGjdRr3LhJ02bNW7Zq3bZ9B0JWXyWrTqKucOGSn3/9fdWf6zdu4abwzPnbZx8NgBWB8K7NDXpUGNpAejPESvBRkqSffp4iVdr0GTNnzZGbLKRkyHLYG7r36sOud0vI0os6GzZjWsgm0kB7D55L28B48CTHySCeYd2f8ItavBo1ctjggf369OzetXPH9m1bt2zRrGnjRg0bNKhfT736DRo0bNS4abMWLVu3bd+xc9fuSlZlYs2et3DJzyJj7dxz4PCxU2dvn+4eACsiYnlGhcrcEMLyfoPEipfgo8RJP02eIlWa9BmVhZQMWba9gfd0LCGL/A1KyFq3Abb3QHsPnq8Wa8aDHM+wCn7RxQv1X17osf169+zWpRNw1bxZk0YNG9SrW6dO7Vrq1a5Tp269Bg0bNWnWHMjqJL9GTaw58xct/eW3P9as27AZk8LbWmIFwIpQeA9JrOH+lvcbINZrb7z9brwEHyZOmix5ii/TpFcWUrI3VND2BpbetZBF/gYjZK1cLbb3QHsPnp/crseDEs+AdefFC7S2QfOj3j26de7Yrk2rFs2aNGpQv26d2rVq1qheTb3qNWrWql2nbv0GjZo0a9FK/xoHDxs5etz3k3/4cdYcyFjUFG7dAd39NpZYAbAiJpZrVBjaQHrDxJIr9opYypBF9oay2t7A0ntXJR2MsoWsZcvRFnKQWqC9B8+jw1rjwc0b169d88fvv4pf1MGrrp07oLxq0qhBvbq1a9WoXu3bqlWqVOZXpUrVb6tVr1Grdt16DfD308R4M7EgvHNTuPZv6O4Hj5w4fdtKrABYkRDePeYGtmP5Wd5viljxP0z8cbLkxpBF9oZS2t7A0nunLiIdaCFLViN+lbTaQHsPnuvjpvT2E5DbZTy4huIZFolfVPlz6CfctlWLZo0b1q9bu2b1alWrVK5UsUKF8vwqVKhYqXKVqtWq16xdtz5+jRyKy8QaM37ilGkzZ8+jpvDPddDducS6TYPCAFiRIdah/bbfzm0gvVliPfnM8y++/Frct959P/6HiT5OZgxZZG+gvBlKb2jQuClc7w4hy17U4WmhR3u/GrSFsZxXajy43x4P/rxk0fw58F+5edW8aaMG9eoAV5UrVShfrmyZMqX5lSlTtlz5CpUqA1l16umtsR69+w0cMvy7MZCxqCn89Xfo7lxinbld33YArMgI74496JCW9xslVpwnn3nuxZdfjfvWO+/HT5joYzFkKXsD5c0gvcEjZHEOKQlZP82F7Z23odfxEROjvQdFVuyW2/V4kNLb/5bxIOIZsO48ycGrNq2aN2lUv26tGtWqVq5YoVzZ0qVKlihRnF+JEiVLlS5brkLFylXVrxFbY0SsoSNGjf1+8g8zfpq3cIkqsUjFOnfxagCsKEIsZccKsaQTaWI9EufJp5978aVX4775zvtkISVDlrI3UN4MbxZqIYuXoS0hawayHxeH0t4DJSsWy1cYD562xoNr1Xhw3pxZWHcmv6iWNDA2ql+nVvVvq1SqUK5MqZLFvylWtGgRfkWLFvumeMlSZcpVqFRFfo2osTp369mn/6ChI0ePmzgFk0IpsTZvw6Dw5JkLtycYKwBW5IR3vTUa3vIeeWLde8/9Dz4S54mnn3vhpVdff/MdspCSIUvZGyhvhjcLSchqStKBJWQpfwOC1Py0d1aygr4wlsrtGA+esMaDa/R4cNaPP0yZSHq7g1f16tSsVrUycFWieLGihQsVKliAX8FChQoXLVa8BJBVWUJxm7dq26Fzt559BwympvCHH6G7c4m1dceeA/i4b89GYQCsSBNLmRtCWN5vkFgP3HvPfQ8+8tgTTz/7wkuvvP4mWUjJkKXsDZTewJuF1eAhbWQLWbKoM1EFqflp7ydOIe89KLJiJ69oPHgU48Ed1nhwEcXJ/DB54vixo0awX7Rb5/ZtFa+qVCpftnTJ4sWKFCpYIH++vHn45c2Xv0DBQkWKFS9ZmmVVIVbHLt179Rs4ZMSocd9Dd+cSay0+7n2Hjp08e3t6wgBYN06sEJb3GyDWU48/+vAD9/7ffQ8+/NgTTz37grKQkr3hC7E3UHpDsRKl2PVuCVn2os73FKTmp70jivQknQELiqxYKbfr8eBWazw4X8aD48eMGjEUftEe2vhMy2Xly5QCrgrkz5snd66cOfjlzJU7T978BYAsllVr1qnfqGmL1u06de3Rp/8gTAq5xFr6y2+r/ly/aetOkt1vzwp0AKxI/blSt0b8DaQ3TCy+Yn/f/933wMOPPf7Us8pCSvYGlTeD9Abe07GELPI3KCFrhA5S89PeWck6ExjfYyOvLlrjwU3u8aDEMwxS/ivDq3JlShYvWrhg/ry5c+XIni1rFn5Zs2XPkSt33vwF5dfIxGrWsk37zt169R0wZDiXWHPmL/7515Vr1m0g2f346XO3pScMgBVpYik7lq/l/ZaIpQxZZG9QeTMYFvKejghZ5G8wQtaAwWJ799Pepcg6QkVWsF0Yu961K9jGcY4HV1jjwQnjRtMfWTLkdGhrxY2UKflN0UIF8ubOmSNblsxfZ8rIL9PXmbNky5Ezt94aq1KtVt0Gjakp7NGbSixSseYtWrr891Usu9+2njAA1o0Ty9fyfmPEeuHZp5547OEH7/u/ex942BiyyN6QRNsbWHonIYvjG7SQRf6G/oOGcKyfn/bOStbBwzhRAYdDUGTFGvlKjwf3WePBX6zx4FgaD/bv06s7+0VtXiHmO1eObFm+zvRVhvTp+KXP8FWmr7NkyyGhuGXKV6pavVa9hk1atG7fCbo7VKyJU+DFWvLLij+wn7NzLxYKL9yO9ZwAWJEvskNZ3m+UWG++/spLLzz79BOPPfLgfffc+4AxZJG94SNtbyDpnT2klpClF3X69Me00Fd75yJrJxVZdNA+sJHGmnbQjAd3W+PBpbQ9aI8H+/Ts3oXmg03hv1K8Kpg/T87sWb/O+FX6dGlSp06Flzp1mnTpv8KvkUNxS5YpX/nbGtQUtu3QpTtKrO/wdc8g2X3lmrXoCQ/crs87AFakiaXsWLdMrHfefP3Vl1547ukn4jzy4P333GsMWWRvSKDtDV+x690SspyLOr0lSM2rvYuStYNOVPB2YSC+xyq5XY8H/7LGg9Ot8SDiGTq2a4P1QfivVMQ3zqhkyfRV+rSpU6VMkeILvBQpUqZKnZZ/jXnyFyqKI+VVqtWs26BJcy6xBg4ZMXr8xKkkuy8nK9b23fsPHTt1W0SsAFg3Tiyv5f0GiJUo4Qfvv/Nm3FdfevG5p5+M8whZSJUhi+wNkjcD6d0hZJG/wQhZaAt5G1q0d+N75yJrPRVZZHw/Jrs6QV8YC+QrFdYn48HV1niQ0tu/0+PBju1at2wGv2jN6lUrG15lzpQhXZpUKb/4PPlnn+J9lvzzL1KmSkO/RiZW6XKVqlavzV93lx59+g8ePmrs9zCPLiAr1vpN7B29LSJWAKwbkTJ9LO83SqyPEyWM//47b8V99eUXn3vmyThkIVWGLLI3UHoDbxZqIYuXoS0hq2UbtIWhtHe6UPEXe7J4u5BtpAGyYrh8dfWyktv1eJCOOy+0xoPD9XiwXWusO5NftJJ9WDND2tQpv0j+abJPkn6Ml/STZJ8ml19jtpx5ChQuVrJMhcpUYrVojUFhv0H8eaMn/HnFyjXrNipjw20QsQJgRZ5YISzvN0asZB8n+jD+++++Ffe1l19UFlJlyCJ7A6U38GYhCVkc32AJWcrfwEFqHu0dmTO/IO8dnqxNVGTtP3hEHA5BXxij5SsOk8FPdBeH9cl4cJ41HhxijwcbN6hXuwb5RW1epUrx+WfJkiZJnOgjvESJkyRN9hlCcTNkypI9V96CRYqXKlexavXa9Rs1a9UOn/cA9ISTpmJOSN5RErEoY+afAFhRgFhuy3vkiZXmyy+SJ/s48Yfx47371huvvawspGRvUHkzlN7Am4UUkeUQsmRRh/Mb2ETq0d6lyCJPFm8XahtpgKxYIl/t3M5hfTIenI3x4ERrPNhFxoMN6tau8S37RYsWLqB5lfzTpEkSfZQwQXy8BAk/SpSEQnHTZsiUNUfu/IWKlUCJVatuw6Yt23SQnpDmhLaIdZu+7wBYt0AsyAM3RKz0TmIpQxbZG1TeDKU3fJDwI3a9W0KWXtSpibYQ08IQ2vtcHheK8V3bSI+KKSvoC2NkO3jtsiVf8TbOKg7rk/HgeGs82FGPB+kUgfivcmXPkkl4lfijhPHjvf8e3vvx4ifkrTGc/M2WM28BlFiVqtao06Bx89btO3fv1W/QsO/GkndUvu9N5MS6Lap7AKwb0gg8lvcbJ1aK5MmSJv4wQbx3jSGL7A0qbwbpDbyno4UsXi3UQha3hQhSa+OjvXORhaM6K37HHTDLRnrsRICsmCtfURbyERV+xePBn63x4Bj3eJDjGSpXoIOahfLnzZUjq+bVhwnivffu22/hvf0ub419+nnKNOkzZqESq2TZClVIdm/VjuaE8n2TiCWq+22yjgbAunFiiR3rhomVI+vXGdOnkT9gCeIZQxbZG1TeDIaFvKdDQhb5G2whq1xFsb2H0N6n0uHC+XRrlRwO68XhsE/mhUFfGHPlKz7trLZxfsU2jnM82NcaD9aj8WCFsqVL0HwwV/Ys0FmZV/Hjvfv2m3Ffx4v7Jm+NJf3si1Rpv/o6W668BYvy942eEN93HxaxfiDV/Veluh8NgBXFiLXxBomVO0fWzBnTQ9L8NGmSjxIYQxbZG1TeDIaFvKdDgTPJbSFLFnUqcayfn/bORRbSk2F8x3ahtpFyXxggKwY+uBm0fMW3Jqzx4DRrPNjLGg/WxniwfNlSJYoVKZgvT87sWTJ9lS5Nys+FV2/Ffe3VV15++eVXXoWsGi/BR0mSJU+ZOn0mfN+FvylVrtK3Nes0aNKCRCzaJ5woqrsG1m0ZEwbAulFlk64m3RSx8uXOwaJmys8/JQupMmSRvUHlzWBY+PJrcdlDaglZelGnVFlMC6vX8mrvQ0d8J0oWe7IWaxupjSwtZQXIijnyFbsZbPlqxS9qPDjFGg92pyNP1ngQ8QyFC+bLDb9oBppjK169+vL/XnzhhRde/B9k1XfjJUyUFN/3V5mzc09Y0YhYvVl1nyrrhHpMGAArihDrNAV33BixSsjPInMm2Fw+JwupMmSRvUHlzTz+1DPsereELL2okx9tYUkJUvNq70OGo8iiceEM2S5UNlLdFwbqe0yVr8jNoOUrltv1eHCYNR5sbo0HEc+A4l9+mLSNkYB49dKLzz/7zDPPPPs8ZNW334v/UZJkn6dMk+HrbLnyFSpaogxErPoCLFHd1ZgwAFYMIFZpKbz5D1lKspAqQxbZGyS9AdK7Q8gif4MRsgoULirb0H7aOytZ7MmC+L5Q2UhtZGkpK0BWTJCv4GbQ8hW7r9RtHGs8ONgaD1J6e3V7PAixgkp/+kMqvHru6SefeOIJbI29/Nqb78ZLmPiT5ClSp8+UNWfeggQs+sChuvfyB9Zt+cADYN2MYHCjxKJRTAlZLYVUwBZSh72B0ht4s1ALWbwMrYUs8jfkL0SxfiG090E8LoT4TkWW2EjtvjBQ32OafMVuBi1fIbtdye16PEjHnTtb48Gq1ngQ684srsp+PvPqiTiPPvponCeefv5/r8Z9+/0EiZJ+liK1+wN3A+t2f+ABsG7iN0L78DdCLDK7lJbwDhY3Ychy2BsovYE3Cx974il2ZFlClizqcH5D0eK+2rsoWezJ4u3CObwQveJ3XykrQFb0bwftZRwjXyFMRm55WePBDtZ4sJJzPEiGGz0Meu1l4tXDDz744MNxnnz2xVdCfuACrDv2gQfAuu3Eauwllv59WPYGSm+gzUKOyLKELHtRJ1tOMZF6tHcqsugMmBjfjY2Une9KytoeGEljTjt44ayRr9jNYMtXuOVljQfbuseDhc14kP+Cqt/j/54nXt13730RfOCt7vAHHgDrjhCLFE5WDFQFnsZlb6D0BtrTudcWsqxFnVTSFobS3nGhokcvHNUZOpy3C6fIQjT6QhtZOwIjaQwpr86fYTeDlq/gZjDyFW/jDOKwPhkP1rXGgwXs8aBoFFLxP0m8inIfeACs20+sZjJD5pmM0jjTu+wNGBbyno4Wsni1UAtZX3wptndo74Vc2nvTFiiyOlGRRcZ3YyNVyNJSlo+RNEBWtCyvzp0+aZZx1OlBcl+p8CseD/a0xoO13OPBjDIelCmQ0lQfJV4FwIoRwLohYrWUMpz/rDl+Jp+bvBkMC3lPh4Qsznq3hKyPk6Et5Fg/P+1diizyZPF24Si6aM8Oh/kLF3vUd/SFAbKia3mF3cGzpyibwVrGUVnI5BZV2zh9sI3jHA+WtsaD6fV4UH6I8qfzgXvvvS8AVgwBVqSJRXtbzeRMJcV4GEMW2RuSWX/YeE+HAmccQpYs6iC/IXW6UNq7KFlifOcIh7HSF7qkLK+R9MKlK0FjGJ3Kq6uXLkBtp3Zwl7WMY+QrvjVhjQebWePBEtZ4UIkTutR/zvgCA2DFFGBFllhkfeFRMo9mShlDFtkbklvSwUsvyG/FErLsRR2eFvpp71JkcRYp7oCRw2GkOBy4L/So7+gL7YFhgKxoU15hFwfRV4f272U3g8hX7Gaw5au+vdR4sLE1HiwmFht7/OMQU3nz4tY/8P/8BcC6jcQaJOZirsbr1LJ3TenXks6kN7z3tlvIshZ13kJb+GFi2Yb2095FyWqOExXkcFA2UhtZWspyq+/HT54WJ2lgcogO5dXlC+dgvoJZVLsZtHxFbgYtX7HcLkoqH3dW48FsToPNe/I3k8fVZLC55Q/8NrwAWLePWENlfYv1zvp17TSPPJI3w3FpVI9bQhYnJ1tC1tvvxcO0MIT2zkUWHdVh43tX2dVx9IUe9R19ISPrKCMrWDGMFuUVvO2IkjlA5RXaQVnG0fIVu6/UbRxrPFjRGg8aVUJq/NcsQyAmP7f8gd+WFwDrDhLL5KXll7wZMRhD8RQhS5XkWshS/gaO9fPV3hHsV0M8WS2dNlJfKcupvguyTjGyAitpFC+vLp4jM4Mqr5DNYC3jaPmKstu7qbA+GQ+Wk0m1c+4jKurL1soFJIlb/cBv0wuAdduINUI8e+yBcaycFpK8GVnhwo8GGUSvc3yDFrJkUYfzG9hE6tHecVOnPI8L2fhubKT9xZTFfeF0PyOpQtZhRtb5i5cD93sU/skpryiVV9u3bMJ00L2MY+QrCpNRt7z0eDC/01njHA/KL+/hRx+/1Q/8tr0AWLeFWLTFxVsR7DJ2hHoUlbwZWZJP9rHInpaQpRd1nkVbiG1oh/b+ldbeKdivAnuyIL43t2ykAwYNsZClpSy3930PI+vEqTNnA2RF3XbQlFf79+wi8xV2nX//FW4GLV+xm8GWr1RYn4wH87jHg+9Z40Gp7R97/Klb/MBv4wuA9V8TC9e/psjVSr4C545Nc8YQeYQsvagDIYvbQmxDh9Dei/K4kI3vxkaqkaWlLD8jKVdZEj1zjJEVGLOiZDvI5RWSr3BoYuumDaS2w9wubgYtX5GbQctX/KuTEbU98JHx4NvWeFDdnXvqFj/w2/oCYN0GYk2Tu+AcpO0IprXsDTxadghZPKvRQtZDj4rtPYT2zkqWeLLoPLRlI6W+0K2+oy+0kLV+wyaR3yWTlI1ZAbKiXnmFVZxjh8krSmYG7A4iqm/RfLOMo+UrDmdgJUJueVnjwdTu8eCz1ngQv7hb+8Bv8wuA9R8Ta75kPXJ2Wr8+zuh/R5Q2S+8kZIm/wQhZsqgjsX4htPdcEpOFy4XkcKgrDgeDLC1leY2kq9b8tZaRJb4s2TEMjFlRr7ySVRwKbt+8YT12ccgsytkM1jKOlq/gFlXbOKJDuEzLejz4lBkPkgPwlj7w2/4CYP23xFokadoTxskxOHd6mn2shOY1al1eC1l6Uee+BzEtDKW9I9gvN12HLl6StwuNjVT1hW713WEkXcnI2sjI2rv/oKxFBxF/Uam8sldxdu/YhlVn2sVZzuUV2sHJ1jJO9y5O+coaD2Z1roXp8aA5OEfnm27pA78DLwDWf0csuq80f66cBx9tWUjNAqrJe8ydQxx8lpDlXNThaWEo7Z3y3uHJgvFd20jrNWxsI0tLWX7qO0eSwuSwbceu3YyswEsapcor1yoOvKLwtqvyaub0H9jNoOUrdjMY+ap0CYeXRsaDH+iUbvukLx3IvJUP/I68AFj/GbHoguWiBXRhSUUSOS4A1DXpDYU9Qpa1qEOJMw/eJ9vQftq7FFnZqMii7UJjI7X6Qo/6bhlJ2Za1mpG1hZHl8JIGI8O7Xl65VnHEK0rl1YK5s2EWtdwMWr5CNa/kK5bb3W7l9/QdFBkPklkZgumtfOB36AXA+k+ItclFLAl9HGTsDc4tCYeQxbZjS8h66nG0hWG0d1ayMovxXdlIq1CR5StludT3BYuWLP15uezrrGNkObykcDkEZdbdxdUlzyoOlVfwtiNK5scfENU3xl7GEfmK3VfqNo5zH0yPB82lObnbhAXWW/jA79gLgPVfEetP5NQuXSxXd78XQ1a/3o49VFWpKyGLc9QsIUv5Gx59CFY+P+1diqy0VGThDphlI60mpizuCzuGNJLOW7BoMSNLghwklNQyZqEzDGaGd60bhHrlXsVZ9Tt5RWFmgPmKpoPuZRzjvir5TVEV1mc27hOoQt7c8pXLmC+98votfOB38AXA+i+ItRXRj6tWIppowTwMmyeLIWugM+nD/JgK6R+TFrJkUYfzG9hE6qe9s5KVKg1dLsxOx1aL8EI0ie82srSU5VDfZ8yaPYeR9cuvv8FKysYs8ZIeJGSdPnsOzqygzLpLuLrgu4pDXlFEMyAJefyYUWgHB/Q18hXcDK4/ipZNOZE+gCLjwfvMeBCRRjf/gd/RFwDrPyDWDqQT/bka2/OL2fQuhqwhOkvNXpZwlOvp09iLOm+gLXz+mac82vtLrL1zkUXjQja+55BdHekLbSnL10gqVdaceQsWLl66jJHl9ZKiMzx7/gIM8EGZdVe6wRM+qzhLFy3AqjPMDKK2ox0kN4PIV+xm8MgOZjwY1z0elAi2uG/e/Ad+h18ArFsk1mHk1W7djDy1lb8tX6YspJM4nkil1bbhXWiPIKriakXI4rbwhWdDau90uFA8WbxdaGyk1Bd61Hf0hRaypDEUk8OyX35dwciyvaQQs05AgD9/8VKgwN9hXFE3eNxnFWfJQvKKSrIolVf9evdUyzhavirnO9j5yBoPPmmNByUb5K13bvoDv+MvANatEevY4QP7kLC9YT0SIJcrC+lUfS68j6Q3tHCOnIsUUvd3tZCV8AOxvYfQ3hFF+j6lJ3/Cxvf0sqsjfaFLyvIxkgqyfpg+Q3xZSxhZDi/p3v0HYCY9fhKtIZdZAbPupHhFuNrrXcURryiVV9gdRFRfl47mp2UpDm7rTAJrPBjHNR5EXuRNf+B34QXAunliXcTJ8MMHcdJy80ZkbGsL6XRe8mJ7Qw/PTiqfBLCELFnUQX5D3FdDae8U7BePPVm8XWhspKov9Kjv6AsdyJowcfIURpYkvzu8pBgZUpmFnR0qsy4EZdYdwpXpBqFe+aziUHk1dtRI7OJAbad2sJW9jGPNdGxzcjz3ePB+Mx7ExfGb/cDvyguAddPEuoKrlseO4Gj4ti2IgdQW0pm8Rm/ZG/TcWa1NaCHLXtT54D1sQ4fS3l/lcSEb3yG+KxupjSwtZXnUd8Q4fDd67DhG1o8zf5IdQ4eXFPr7LswMDx4+Igr8hUCBv6PiFeNqk3cVZ8rECbDM0C4Ooq86tW+LX1UjaxmnWGG/9S9zvVfGgw/p8eAbsMzc5Ad+l14ArP+OWMqQNVtfDVf2Bs9iKglZ+m9hSvwt5GlhCO1diiz2ZPF2obaRWn2hR31HX2gNDEcwsiZN+WEaI8vlJUVnSGUW3KRUZonRIVDgbyOuPN0g1CufVRwoo/hFQWjAT0q7GbR8xXW7Z8Febnmp8SDdD5DTvR8kuMkP/K69AFg3XcdfuXgel8MP7sdly43GkDWPd+kte4Mn+sOoDZlV4gymhaG196dlVQeXC8nhYNtI/aQst/rep98AcZLKVvS0H2e6vaTQ3zdu3gI1a/depcCfYgU+KLPulHjFuFrlWcXB6iB52/F76tCWovqMm8H7g3JEGPEtL2s8KDflEt7kB34XXwCsmyfWpfNnTh0/cgi3w7cYQ9ZCvr2k7A2ucLVavn8QU35OsX4htHcusiA6xH2Ttwu1jVSc76ov9DOSMrJ6MbKGjfhOghymMrJsL+kamEmpzMLQkMqsI2x0OBcYHW7LTyhEN7jaZxUHd7wG9iMzA8xXKK8gMviX7O6QSHXLS48H6Wpv/ISJbu4Dv6svANbN/3W8dP7sqeNHD+3fy+fi2JC1hM8DKHuDK77WT3JgifTTpKG09wcfRhkvnqy33DbSjF/byCrlayQVZPUfOHgII4uNWQ4vKcQsKrNggN+6XSnwR5QCHxgd7pB4tfoP/1Uc8op2N+UVpoPuZRzjvvowvpVepG55PayOM9E5uQ8T3dwHfpdfAKyb/sVdvXTh7CllIVWGrJ/5ANM0vQvtOhDgHepgWpgqRSjt/d57UGTRuPAF3i7UNlKNLC1l+RlJFbJ69OrTl5E1ctQYHy8pxKw/VnGZJQr8HlbgjykFPlg1/C9xFbobxHDQs4rT35RXzRpT9BXawXKlQ4yd9f6ESrSl8eDTejwY/8PEH9/UB37XXwCsmyfW5QtnlYV0G58QZ3vDXM7c9jvB5LbNcFuIbWi39v4sa++sZLEn60W3jZT6Qrf67jaSyoZhN0bWoCHDhjOyHF7SJbrMgs/h742btNHhgDI6sAIfMOt24grdINQrv1UclFeo1Js2akBqO8zt8ofPa+yzT8mZ8eBzajyY4MPESZPdzAceBV4ArJv/3RkLKRmylL1hAV818Tly6TUms+09hPbORRaNCyG+U5ElNlIbWVrK8jGSCrIkekZilN1eUujvVGZhZ2fVGqXAb2MF/oBS4M+eC5j13+HKX7xiXM32ruJ060xeUUoWrV2jGrn6ShU3yzju1QnHsd4HrPEgMos+Spz005v5wKPEC4B18/YGbSEle4PKm6H0BtcZ8a4muUgJWSWKyV/HLJlCae+sZLEnC+L78+xwYBup6gs96rvTSNq4aXOR38VKqo1Zxks6e+48OLOozCIF/i9jdNiljA7sgaddw0DP+s9xZXWDUK98VnHIH9O4Ac1uSFfgbAZrGcdaTn3FcUXuYWs8CEkhSdJPP7+JDzyKvABYN08sZcgie4PKm1kmp03Mpct+zuX6GiYbEvpDKO2diywaF9JBe4eN1EaWlrK8RtI69Ro0ZGS1bd9R3O+S5GB5SdEZUpkFa9avv/2ujQ6bHEYHmLPIBB8w69ZxFUq8Ylz5rOKgQsdias1qVWWXnv7gOeI/rDu9MrhRt7zs8WCSTz77/CY+8CjzAmDdgr2BDVlkb1B5M5TeoG+JW+nbVNM7FnV4WhhKe2cXKf5K3nMPbxc+xQvRcR19oUd9t42ktRhZzVq0as3IYmOWw0sKMWsmBHgqs0SB10aHLcroQMw6HjDrP8eVpxuc4r+KQ9aYGqa8gqSQQyQFE7Dmkq/0ePAVPR785LMvUt74Bx6FXgCsWyAWGbLI3qDyZii9Yf4cdZ7XCFmdXQGRZUvJNrRo7w7f+5uvo8h6joosMr67bKS+UpZbfa/ybXWJJG3CyOrQqYuPl3QyzKRUZmFouGSZMTqstYwOAbNu6ZfixlVI8YpwNdpnFaeBKa+gJ+CHY9wMjghbI1+pbZz/QW7n8WCyz7748sY/8Cj1AmDd/O+QDFlkb1B5M0hv4D0dS8ga4IzgJtcfXMqhtXcaTL/InizeLoT4/oQ4HNiUxX1hMj8jKSOrEiOrLiOrZeu27RhZtpcUYtakKVOxZkhllijwK1iBX2sp8F5mXbpyNUh1iNTPhCNkPLjy7wahXnlWcXghVf9qUJpny5wp9JGAB9RtHB4PYrkLcnuy5F98meaGP/Ao9gJg3YK94ZLYG/ZpewNL71rIGuN75KS6Q4rw0d5FyWLju9tG+sprNrK0lOVU3wVZsq8j2TPamNVPGbNGjx2HmSGVWaTAL1AK/O9KgSejg5NZ2NxB3l8wOIzwJ0KRDG5chRavxowa6b+Kg58MxjWoy5X46VzGsc4wkYnvYRXWJ+NBLHal+DLNDX/gUe4FwLoFYom94aC2N7D0TkLW9BBn5OprNcJfe5ciiz1ZvF0ouzrSF9pSlq+RVCGrAiOrdt36Epcl0e/aSzpcl1mTuczSRoef2eigFHgHsw4rZpEPPii0wktXF86dOX0Sk0EHrsJ0g1CvfFZxyCsK5RNJyPgTxxdN/A9dcpgMh/XJeBC5tanSpr/RDzwKvgBYt2LIInvDEW1vYOl9CQfO+B/qVfOekNq7KFlx8SfzuWdcNlLqCz3qO/pCt/e9ZOmykN+rVqtRk5Hl9pJCfx82YiTULCqzSIG3jA7LldHBMAt61j7FrJPELC60AkXLT7q6dPH8uTOnTh6PLK7QDUK98lvFgeyJv295crKIwOZ2FhF8TomLfPVaXMjtPB5MmSpthhv9wKPkC4B1q/aG49resI7OBziFLL2oQ5oEO2pqhtTeuciiIv91+qtpbKQWsrSU5Wsk5SqrOCOrMiPLx0vab8BAOLOozCIFfqpS4OezAr9ce+Bp15D0LCezuNC6EBRa3l7wCnrBM6dOHD965NABpV0pXIUSrxhXPqs4+OOGVWcoCNaKhLgZtHzFbgYjX7HczuPB1GkzZLrBDzyKvgBYt2hvoPQG7EJ7hCzOIdVCVqf2YnsPrb2LkkVLrORwsG2kqi/0qO/oCy1k5clXQOT3MowsNmY10sYs8pJKmQUDPJVZbqODUuDBrD/9mHWEoWUVWgG1iFbXriBNlKSro4cPHdjnwtUKL66sbrCb/yoOeUVzmfKKivEEZhlHy1eUhfyMCr/CNs7HkNtTp8uQ6QY/8Cj7AmDdmr2B0ht4s1ALWbwMbQlZ6gAmx/qF0N7pLydX+mx8d9hILWRpKes9r5E0a/acuRhZ4suSHUNtzGIvKcSs3hDgqcwiBX6CUuBnsQJPRoeQzCJB64hVaF28dDnWl1pCq/OQro6T0r5vz+6d2924CileEa7a+KziFDLlla7E47uWcbR8ReEMcdU2TjKS27/KlOXGPvAo/AJg3ZK9gdIbeLOQhCyOb7CELL2o082hpfpo7/zHkz1Z8Vw2UrsvdKvv6AsdyTO58uTLX7AwfFmlypSTtWi5Fa2MWZ1hJu3VB60hl1luo4PywHuZBX/WLlehJdCK1UL8P9euXoZydfb0qZPoBQ/u37tn187tW8Piyt0NQr3yW8VBeZUpA2udeqD8hpGv2M2g5Ss5xkvjQcQ+fp0l+w194FH6BcC6tWHhWR4W7qHLJ+TI0kKWc1FH5FR/7Z3MNTwuZOO7sZE+QzZSXynLT33nSNK8jKwSjCyXlxRiVqcuXbGzQ2UWKfCjlAL/g6XAe5kFG7waHEqhZaCl+8N/rscual2/Bs/VhXNnz5w6yb3g/7d31mFWVd8bFxFBQQQFQRoBQVFAQUG6Q0C6BKRLSrobqaGluxuG7u7uBunuLuP5Pe9aa++zz7nn3hku6s/r9+4/fO4/M3Jm5n7uu979rrXIuvr11InjRz1w5dW8Yly1cW3FQVaU/zzUbXJiTjNo+4rTDDb7iq8H8xcs/N1LvcH/5ScIrFe6LHxCl4WcejeMLKNRRybOSDe05b3XN713cSgok6Ukv46RcvJdWVnRfARJOZZVhJFVnpFly5JSyqFr959xZ9i3/wBx4EcrB34GO/DSamhnFjp3MO+P2g1PK6F1+aoBLeP28H9HajlodePaVVhXZ8+cPnXi2NHDhw7sc8eVezUI98qlFYeukulvI53VFKHTDNq+4jSDsq/Ybs9fqPB3JV7mDf6vP0FgvdplIffpGEYWzyE1jKyJHAkc6Mt7VyYFB991jDRhPEk4mMh6x0uQNEu2HDlz55V+nRKMLFuWlDfsdED+vXsPlIYssyToMF4FHZQDr5mFqMM2xayDxCwWWuxoGUrrf83UwqXg86e4Fbx/F9eC169e4VqQrCsayeDElQ/zqm3rlu6tOHlzWR0RxshHoxlH21e0B0DS7bDbCxX5rsTLvMED4ASB9crWuzayKN9gGlkq3zCae1q9eO/sZLFPIdfWOkaqkKWtLO9B0m+yZMvOyJJBDjKUlLOkDQhZ8N/bd+wEN4tkVj+WWcNV0GHKNNVqSMxCbbjGg1kstE4ooWWUh4ap9eS/bmoZNvu9O/DZr12B0Y5a8CRqwYP79+7ZtXP7Vg9c+aoGG7u34lBW1Ow5lWyx2Yyjmp2Rvvpa2e1FipUo/RJv8IA4QWC9qvVORhaPb9BGltmoM3mChEi9eO8qxyyfpSpGmiqFJBxivx/Tw333CJJ+meHrjIysPPkKIErKwSxnlrR5y1aIOXTsjNKQZdYAR9BBZeAXUAjeg1l7GFqG0DpreVqGqWWFHv74z1Hrzz9+/+2FZbPDuLp6GSmGs7+ehnV1mKyrXTu2b928acO68OEK1WAjL60433ytp3okUZmXqEgzvGY241jpq29olSWW75Ys/RJv8AA5QWC9mvXOGVLDyDIadXjJnAwOcffeWf1zlFk+TnWM1ECWtrK8BUnTMbKyZs+Zi5HlkiWFmUUyCwF4klkSdBikgg6q1RDMmufGLDK09hhCC9DSntYVV1OLXa3/CLYYVt5phVqQrKsd27Zu3uiCK6/mFeGqpksrjoz0sM1Ne1unGbR9hTSD3b4qXrJM+fADK2BOEFh/nZFlNOrIxJl5tsm3Lt67FAByH6RipOnTScKB60IP990RJJXCUKZl5cqTLz8jy5YlxZVho5+awIBv3badOPA92YE3gg5cGroza5NDaAm0DCPeuD5U9SGnHhS2/vwPwOrJY7vNfuEcfPaTx2G00zRRsq42rl+3RlntvnBlVYP4/HJrxUmnuiDiW6t30Ryv0gxiX3GawbKvSpUtH37PJ4BOEFh/iZFF+QbTyFqzUmLv3r13EVlUA8iVkBEjNZGlrayInkFSQVaadF/KgL8cjCxblhQpBy2zkHMgmdWFgw4hKuigHHhPZmEQjbo4FKFlQUvXh+fOG5kHS2oFPrakDBRY3b9n2Oznz8K4OnEMztWBfXv3oBYk62rNqhXLl5q4Gg9ceTWvGFcVXFtxuAVCTUxTC5asZhxtX31D6Su2r8pWqBhuYAXUCQLrVY0sboY2jCxp1Fkh6wW8eu9yiS0tY3wrJCFBW13o4b6jLrQhK+UnqT9jZEnDjjNLCv+dZBZ6dpo2Vw58F+XA66ADSkMbs0IXUNZhOQ3800Jr+85dBrR8mVp0geiBrcBJbLnA6hbTim320yeRuTp88MD+vXu4FiTratWKZUsXh4ErZzXIn1yerTgpPrK2K1HHlkzRNptxtH2Vv2DhosVLli5XoVK4YwABdoLAesVEls3IMht1VvJ+TBfvXTe58j22xJrFuZAYqauV5dkTHT9h4iQfJU/ByPoi/VfSY+jMksJ/r1GTZZY48G3Yge+mHHhpNbQza5Zi1hJiFgstdrQMpWWYWlZQ6wpJLb5AdMHWi38/tpTB7oDVNW+02r51C6yrNatXrli2ZPHCBaFzPXDl3bwSoe3aisNjPFS7lozQRpohgdGMY9lXpcqU/75ylfACK+BOEFh/kZGlG3X27OJBpKuW+/DexcmSsUecbNYx0swSyuK6MLFbkNS4MEzEyPr0szRpGVmeWVJUhiSzEM1q0KixDjp0UEEH1WqomQU/a6qNWSy0ViuhZZSHhql1wjK1hFoKW7ed2Hr2L8aWL1hdvGDY7IcOIHO1a8f2bVs2cy24ErXgwvnz5s72iisv1WAxL6048eLoDeER1PxsSTNo+4rTDGJfVaxcNbzJ8AA8QWC9upGlG3X0xBm1hNzde+/Mf7LyCSt/sWaM9JuMJrK0leV039+L9YEkSZPxep20X6R3yZLCzPq+UmW4WTVrKwe+GTvwHZQD30dKQ7Lgyc+yMWs+Q8sQWpsMT8vV1OKoloGtm96wBW79O+ytP//844/ffyNYPfEGqzO/Gjb73t3w2bduhtGOWnA5asH58+bMnjlj2hQnrnyZV8WKFnZvxfnQklc011GtgVNpBm1fSZqhQsUfqtYIJ7AC8gSB9ar5BtPIUvkGHuvnzXvnWW0yupuHH+kYqUKWtrJcg6SMrBiMrASJkiRlZHEwy54lLVaiJMKkJLNwaUgyS4IOrVTQgR14MGuQG7PI0JpvCC1AS3taO3YaTrwZevDA1nUXbDG3nv8/kwuk+v23F3QX6BNWnrTasgkphjWrVsK6WkjWFTXhuOHKVzVotWnZW3Fiqo1KcAPUDjhbM462r8qU+75SlWo1wtksHKAnCKy/yMiSRh2e38AhUjfvPcSYJ8LTu6WDTMdI8Xfr4b6jLrS774Ks2HE+jMfIkgl/jiwpzCySWUiT/lBVOfAN2YE3gg7emTXNIbQEWoYRb1wfmvUh2VphYAvcevTYItcLJhfQ9ceffz+8/vwTpKLUAsmqx48ePXzgHVYnjluXgrDZTVqhFhTrasqkCePHvgSu9CeVaysOZUVfV7tJoKqTeDTjaPuqes064QNWwJ4gsF7dyLI36qAb2rv3LiKLR4rwAG8dIzWQpa0s1yCpQlb0GO+9z8hKnDSZW5YU/nsR3BmSzBIHXgcdmqigA2fg3ZmlTfjZTmjp+tDN1OICkcJaHti6amEL3CJwCbmeMLlYdAFeoBcrr78MX/hWf/zBpKJrwKdMqocP7t+/d+/uHbcyUGB1+JDdZl+/Fj778qUw2mFdzaQBMhPGjR09asQwD1x5Na8MYe3ZivOm2gqO62Fk8JKiHPwsrWVfcZqB7KtadcI3PyqATxBYr55vUEYWl4XohvbuvauZuBx8d8ZI1Z+v033HH7ATWTLH4f3YceLGS5CQkeXMkubVMgs5h/LfV9RBh3q2oAPCWR7MwiAaysFroTV77jwDWoaptdEytbTU8oWty4ItcIvApcn1EORi0QV4gV4GvjTA/Dq/A1LA1Ivnz3X5B1I9AKnu3rl9+9atmzd8wWrfXsNmX7cGxtWyJXCuQufOoYEMZF2NHjl82JBw4crxEZXWsxWHtlVGpmw77ddFZPgTnWbQ9hXSDNVq1KobvoF3AX2CwPqLjKxrlyX2Lt77JhfvfagxFle2pKgYacXyZV0+cV2DpIIsGT0T8/3YHzCynFlS+O958uWHm0UySxz4KuzA11MOPLUa2pmFzh3E4KndUAktdrQMpWWYWlZQa4ey4u3YOu7EFg19ALcEXEKuuyDXvfukuoReBr40wPw6zyCngKknjx8/fsykug9S3QGpbt64fv3atau+YbXTG624FpyIWnDk8KFDBg8a0A+/aBuuvJtX1seTZysOWgeRbVfyKiWGdaS3mnG0fVWzdr36YYwUfidm7A8TJv0ooE/ShB/GjvlOOIDVNQgsH0YW5xt4rJ93712tzaSF9u2dMVLjr9jpvjuCpJEjRRT7XaKkOphly5JmyZYdMQeSWeTAl1YOfDXlwEvQwWIWmg172ZjFQmu8FlpGeejd1KKAqR1bR92wxXrrylUbuW7dJtUl9DLwpQHm13kEOQVMPbh/X5V/t0GqG0yqK5cvXbpo3Qa6wWrrFnUpuHI5EqIL54fOI1pNmzIZ1tVosq4GDxzQLyQsXLles7i04khWFPIqMT6SUtPtoKMZh+yreg3cZ6DHj/P+u1EjR4wQ6S0CVsJEAX0SErDeihQhYuSo774fJ753YPXo03/wsFFBYHlr1OH5DT689wnSsS+pHL7lNvr1K7p+8HoGSaNHe/stRlbESJEl/S6THOxZUi2z8rLM0kGHihx0sFoNiVmoDTs6mfULQ8sQWtMMT8swtazQw+bNW7ZSwHRHmNg6C3DZyXXtGtB1/cYNRS8DXxpgfp17KPwgqO7cvq3Kv+tMqssg1YXz586dDQNWG9YbNvuCUGSuZk6fNnXyJK4FR6AWHNi/X0hvC1ctFa58mVfWL9mzFQfyKk48Gs2A8BVuB5FmyG014/xQtUatOj82aNzEBFaOLBnTp02dMlliAdZrb0SJFiNW3A8/jBfQ58MP48aKES3KG68JsBInS5k6bfqMWXJ4Ada4SdNmzVu4dOXaILCcjTp8W+jFe5/FQ0as5ZnOGKn9j7mgryCpzPd74/XXIjCyOJjlzJLCzMoEA55kFjnw3ykHvqJy4OtKBp56DT2Z1Z+gZQgtQEt7WnPmGk68LfSgsLXNBVuHLWydOn2aMxBnzylyXboEdF2+ckV0F+il8EX8AsD8OrdQ+EFQ3cC3vHaNSXUJpDoPUtFd4KmTJ7zDCrQybfY5s+CzT5kEox214DDUgv379unds0f3rg5c1bZ+w+7VoLVU16MVh/YOJsW9yufktqMcpDSDtq9q163fsHHTpo3q16lRpWK5UsUKF8jDwEqVPEkCeYcTsGLFjv1BQJ/YsWMZjxM3QZLkqRhYeQoULlaqXMUqNerUdwXWxq079x48evLMhSs3/teBRWXh4wfSDe3Fe2eRRdeFv0h3oYqRNlHlguvnr4v7LiNJ32RkvRnlbbcs6edp0yFMSjKLHPj8VtChDAcdlAMPZjV2Y1Zvh9BS0DKMeBdTa/WatWFg66Bg69jx4+zKO8gFdkF2XWR6KXyR/CKC+XOuofCDoAKopPyDqDpz5lfyqwhVx456U1aA1SrvtBoxbOgQ1ILktHfv2rlTBw9c+TKv5APJtRWHJl9h0URqjJpFbgUbSFSaQdlXPzVr0ayxB7CgsAxgxYgRM+Z7AX1ixowRwwCWpbAMYDVu1qpdp249QwZ4AdadB09e/I9vqfudYu8+vXd2sjiTBfNdemG9xHN8BEklliW7KiJEiPgGI4uDWTpLisow7RdfomeHZBY58EbQwWo19MosbcL3d0JL14fTZxiZB+v+0ANbW5zYolbEQ4cPc50IxWWQC+xCwWjgS/GLCebPwddeROkHSSXlHwWsQKrjINWRw4cOHfQFq2VLrUtB2OyTJyJzNXrkiOFDpRYk64qacNxx5asaZP3s2YqDPV7JPuYwA3oHeVSf1YxTC/ZVk2a8KdkFWJaHFS1atHfeiR7Q5x16CMvD8gSWl5IwqLAcZeHzJwiRevPeWWRNl9He3L5vi5FSXeh6h2T/uxZkSb+OzJ7RwSwrSwr//VPcGZLMIgc+p3Lgi7IDL0EHV2Yhn0WTaLTQ6j9wkAEtw9SaaplaltRywdYmJ7aYWweEXEeOWJoL7Dp56pSJL8UvJpg/B197FqUfJJUu/yCqjhw5fBikOrB/3769Hp6VCauFC+w2+7gx8NmHDYHR3r9vCGrBbl06d2zfrk3rls09cOXDvEpi7EzybMWhrOjn6WgxjsgrqxmnVt0fGzZu0rxlG4/V7k5gvRUlSpS33g7wQw/hBJZ30z3oYXktCzlE6sV7FyeLM1ncXdifG6K9tJh5D5ImSZQg/odxcGP47jtRZVyWjH43s6QfIf/+SWqUhiyznEEHy4G3Mwuzs1qAWe2IWSy0xNEylJYPU4svEJcs9VBbG2zYArd27/EgF9B15CjgZeJL8YsJ5s/B155C6QdJxaQ6ClIdAqn2g1R7du/etdM3rBBh0Db72NEwrob+AueqX0if3qgFu6AWbNOqRfOmTRo39MCVd/PKugN2acVBVjSNJa8KYIR/KaQZxL76qWmLVm3btvSx2h3AihTpjTfeiPRmgB96iEgAVhixhuAt4ct670e1984ia6Gsp+MRlLYYqaoLXXPQtj/vlCmSfZQkUUJGVkxGlkuWFGZW0mTJ4WaRzCIHPrNy4AuwAy9BBzuz6tuYxUKrqxZaRnlomFpGulSopbC12Ae2wC0Cl5BrL5ML6DpwEPBS+Doq+AK/mGD+HHztMVAKxR+T6iBItY9JtWvnjh3bt2/bat0GusJqhldaUS1I865atWjW9KfGDeuHD1eOXgaXVpyPLXmVAwOEChelcLukGci+at22g09gvfn66xEiRHjttdcivB7ghx4iQoRgDusvCZF6894x753m5vLKJ9lJIENzu7iOSXK9/WaVlZyRFZeRZcuSvq2ypB/GT4CYQ7IUKA1ZZmVQQYdcHHRQDrxmFqIOtU1mtWRoGUKrt+FpGaaWFXqYzlEtA1sLXbC1DtgCtwhcdnJBdDG8QC9WXowv8Iv0l18HX3wIlELxx6Tay6TaCVJt27ply+bNmzaGAaspk202O4yrvn2QYujetQvNjyHr6qdGDevXc8OVD/PKmiLk2YoDeYVWZ0wWLYTZQWXKoRyszmmGZi1bt+vQ0TewIr4eMWLEN96IGDHQgcVPEfH1iEFg/V3e+07sqaPpyYs5+O6MkRp1oWsc2vgrT5fmM7HfEzOyOJgVRQezJEsaS2QWAvAksyTo8LUKOuTRQQdiFmrDSk5mNSFoGUKLoKU8rQFeTC1ytcLGFnOLwKXJtQ3k2r6D2LVzF9GLa0bClwaYn2c/IAVM7QUSmVQ7QKqtINWmjRsQXIC/7h1WoJVpsw/o1zekN64Fu3XpzLVgS9SCjRrUr1endk2IZd+4cp3H4dqKg9ZBZNvRi0NhUcxmIPuqafNWbdp37OwVWPCwokV5883IkSNHiRI5cqCXhPwUkd98M0q0YHD0b/LeRWRRJou7C2G+GzFSVyvL5RI841fpv2RkyTW4LKvgLOkbOkuKK8P3Y38AN4tkVnKWWWlU0CFLNqvVkOyskm7MauAQWgpahhFvXB+a9SHZWh7Ymu/AFjqoBVxCrk0g1+YtpLqEXga+NMD8PLshp4CpnTt2qPJvC0i1kUlFqFq1coUvWI0zadW/b0ifXvDZu3bu1LE91YLNUQtSSpRiKh648mVeGWNlPVtx0DqISX1YjFMaW0aqUjnI9lX7Tl26OoGlbwkTxI2Nq8e3344aNVq0qFED3XTXTxEteszYcRMEg6N/h/cuTpYE3x0xUvv4XG8D3hhZ3zCyPk/9Cf7ckyZOKPt1nFnSqO9ERzIrdhyUhiyzPnYEHZQD75VZ2oRv4oSWrg/7hBiZB1UfcurBHVvzbNiiu0QILhu51m8g1SX0MvClAebn2Y7CD4Jq65YtqvzbwKRaA1KtXLF8+bJlS5e4lYEKVqNGGpeCDlq1bN6sKWpBsq6qV/2BehfoF+iGK/dqkKedubbiICuKbLuEryCvkGaAfdWpa3cGli2HlSlDus9SpUiaMF6cWDHfjR49+rvvxojx7rvRA/zop3g3Zqw48RImTZHqs3QZMgWDo3+h984ii2eRrlxOIssRIw1xnfjt6r5/k/GrDF+mS8vISsbIcmZJ4b+TzELPDsksCTqkUkEHq9XQK7NoFrwWWphTakDLl6k1YuQoA1sTfWCLTHk7uVavBrrWrF2r6GXgSwPMz7MZhR8E1cYNG6j8I1KtBqlWgFRLlyxevGjRQt+wGjrEbrN36YTMVZtWLVs0k1qwLmrBqj9UqlhBcle6GASufJpX3NDupRUHk6+waKIsy6va9RBub96yTbuOnbv+3LNbp3atJDhavnTxIgXz5sz6zVdfpPn042SJKT7/3nvvvf9+rFjvv/9egB/9FJSoTZzs40/TfPHVN1lz5i1YpHjp8vbg6C/B4Kg/3rs4WdtpD9gqR4zUYyGwa5DUQJaE39N+nlqumGxZUmpBiwD/PQr+9t+N+Z448InYgTeCDioD78ks5LNo4J8SWuJoGUrLMLV6WKYWSS2+QDSwNd4FW3OArdD589neWrRYkWv5cqAL9SLrLtBL4Yv4BYD5edaj8IOgWotvqsq/5SDVEibVgvmhofPsBrsHrAYOsNvs7dvCZ2/eFEY7XfPik+aHSt9XKFe2dEkvuPJVDcbw0oojWVHIK4ySqfNjA9wOwr7q0q1HLwCrdfOfGtStWbVS+TIlihbKx0Gsz1Kl+AjzH+J88MEHceLEjRsnzgcBfvRTYK5S4o9SpPqMY1j5ChUtUaZ8pao16zb4qXlrAdbw0eMnT58dumjZqnVBYIXTe2eRRSsqOPjuESOlutBta53TfS+QL0/unNmlX+cLRpYtSyobdiJqmYVoFsksCTp8pIIOVquhnVmYnVVKM4uFVi0ttIzy0DC1jHSpWPHhwhZxiwWXg1xgF2TXMqaXwhfJLyKYf2c1GIXSD5JKl3+LmVTzQaq5c2bPnhUWrEI8adWsCZyr+vXQ4EwdVnTJS58zHrjyZV6pzZPurThKXlWpXpN6B5s0b4lysEv3Hr1DenXv3L518yYN69WqVrkCTKwCeXJkzfTVF2lSg1gJE8SPFy9e/PjxE8SPHy/ADz0EPU6ChOBV6jRffJUpa448BWBhVahcrVa9hk2at27fuXuvvgOHjBijgbVp2659h46dOnvx6s0gsLx679evXLpAa8CkH3qrI0ZqIktbWW5BUkZWoQL58jKyMn2dQf76XbKkMLMiRHgdbYZvRVUOfFzlwOugA2fgNbPQbFjIZFYFhpYhtBo0NDwtV1NLqEViywNbY23YArdmaHLNNcgFdqFgNPCl+MUE8+/gq5eh9IOk4vKPSBUKUs0BqWbOmD59mkQXvMKqp74UbNcGNrtBK6oFK6MWLFOqBPVXueHKh3mlt066t+JQVhSjGeo1aAS3XcrB3n379f65S4c2Ldh1r1iuVPEiBfPlyp45Y/p0n/OQLUxmSZw4cZLEiQL+JE6SODE/D0U+Pk+XPmPm7LnyFSxSvFS5iuy5t2jTgeb3DRkxZsKUGXPmL16+ev1mC1h3Hz79LQgpd+/9xlWILLou5OC7FSOdzzFSVRc63XfPIKkMAM+bO2eObFkyM7LcsqS4MnwzEsssceBjsAMfTznwVquhZlYOJ7OoOKxgCC2ClvK0mjZrbjjxttADe/Hu2BptYQvcmjJVkWumobnArnmhoSa+FL+YYP4dfPUilH6QVEyqeSDVbJBqBkg1dQpbVt5h1aPHz06bHcbVj3WRYqhetQqsq3JkXdEvi0ebhQdX1srJBN5bccpXrIxWZ+rFadayNW4Hu/3cq0+/Af379IDrDhOLa8Lvvs2fJ2fWb75Onw5LeFIkw+y7ZMmSJU/2UcCfZMmTJePnSUHLONJ//U3WnHnyf/sdV4SwsMRzt2JYANb23fsPHz997tK1W0Fg+fDe2cniTBbM9+32GKmJLG1luQVJVbsOvQty52JkuWVJcWUoMgtp0oiRlAP/nnLgExuthsQs1IaZncwq5hBaClqGEW9cH5r1oR1b/Z3YGinYArcmTPQgF9A1cxbg5cQX+MUE8+/gq0NBKRR/TKpZINV0JhXVgBPGjxs31iesunS22+wN6/9Yrw6uBatV+YFrQbGu6LPFFVc+zCvG1cfurTgVKlFWFNl2hK/adejctXvP3iH9Bg4eEKJMrHq1qv3wfdlSxYoUzJc7R5ZMX6fnK0lMF06ZMiW/COyTMlXKlPw8qSjy8XWmLDly5ytYpFipst//UK1WPcvCUpeEVgyLgXXv0bPfg4Ty5r3f4utCDr5bMdJVyyXhoOtCp/vuDJIKsmRalvVOsGVJKeWAyjAa3KxIEZUD/zY78LGUAy+thsSsdG7MUia8CC0TWrVq+zK1qEC0Y6uvK7bALQKXkGsSkwvomjoN8FL4miX4Ar8IYH4efPlsUArFH5NqGpOKRNV4kGrM6FGjRrrB6mcNq/beaUW1IP2OyLqi6j0cuHJUgylSem3FQesgZdtbaHnVt/+gX4YM7Nuru9SEdWpUIYlVuEDeXNmz0CLpNJ+lxgKH1DifBvzRj0E1AniVPVfeAoVJYFWpUUcqQrKw2HPXl4TBGFaY3rs4WZzJ4u5CR4zU1cpyCZIKsuTGkMcoe2RJeZJyHC2zkHMgmSVBh+gq6KBaDb0yi1qktdDCZAcDWoapZQS1rPtDij3YsdXHE1vDhgu47OSC6GJ4gV6svBhf4BfpLz8Pvnw6KIXiT5FqIkg1DqQaDVKNGD582FDfsGrdyrgUrFsbt4JVf6hciWhVuiQX7vT7oStdy2y0cOXTvCJcpfXSiiNZUSWvevQO6Tdg8JBhQwf1642asFWzxg3qQmKVK1W86LdELO6PSIsdWWlx0gT80Y8BF5YiH7nyFvi2aPFS5SCw6jZo3KwVKkI05rCFJZ67dUkYBJYvkYWlOjck+K5jpFs3ScKBQ1lcF47xHSStKv6IefnkkiWF/04yCwH4qG8pB/4NduCNoAOXhp7MQj6LcvBKaNFC1tJlDKVlmFr1LFOLpVbrNm0JWx3CwhZyW4ibWuQaDXKNGUvsGjee6MU1I+FLA8zvMwWQAqYmAYq6/IOoIlINGzpkyC+/DB5kg1V3D1g1a2q32atURuaqXJnSpUoU51qQFDD9bvg61zuu3KvBdN5bcZS86til2889+/TtP/CXocNHDhvcP6Rnt87tW7doAolVtVKFsiWLFSmUP2+uHCTDM6THGtL0OF8G/NGPkR6dZrKMo0ixkmUrVKoKgdWkRev2nbv1DLEac8hz364892CqwZeTRSLrHoks6i50xkix3zzU7r67Bknr1ZHwtCPe45IlTZIoIWIOJLPEgddBhygq6KAceDuzvqC/AcWs3AItLbSM8tDV1FJWvMJWOxds9dLYYlMegkuRazjINWIkqS6hl4EvDTC/zwQUfhBU48aONco/kGooSDV40MCBAwb07xcWrBo1tNvs35eHz16yOIx2CZ9QwS6/Fz2TQePKt3nFyyW9tuIgK4pse49eIf0GDBoybMSo0cOHDOzb++cuZLs3qFer+g8Vy5cBsQpIf0SmjLTqPWPGjBm/Dvijn4IqAk7UFilWskz5ij9Ur1WvAVnuXX7uLRUhYqNsYYnnHrwkDOO6kEQWBd91jPTAXkk4rJX7QqkLfQZJZb5fZTNA7ZYlTaFlFqJZMd+NroMOrzmCDigNbcz6zGRWVoaWKbSKG56WYWpZoYdGTK0wsNVDsEXuFgSXjVxDhpLqEnoZ+NIA8/uMQeEHQTVq5Egq/4hUQ0CqQSBV/359+4aE9BFYdfMOKx+04lqQgifkL9paEqhXXePKRzUI98pbK06rtu07du6GMEP/gYOHDh85etyYkUMH9e/Ts1snklj169SsJsT6VtZcZsmSGSdLFnkR0Ec/RRZq46c7CeZVtZp16pPA6tStJ90RoiJECsu0sIKee3iuCx9wdyHMdzNGSnWhh/s+jIaD2933n2gAAHfUVpRZu25ZUlwZfpw8GQx4klniwL/NDvxryoGXVkOLWWg2TGkyi4rDrKbQArS0p1W2nOHEG0ktimp5YKuNK7ZIb9nJNXAg0IV6Uehl4Iv4BYD5fUag8IOgGjZ06FBd/g0EqfoxqZCy6hEGrOrVNW32crDZSxSDz16oAIx2AgR+Hex206/DiSvf5hXqHKMVp5y9Fad1O8qKIsww6JdhI0aNGT9x3Kjhvwzo2wsSq1Xznxr+WLtG1crflytTsljRwuz958iRHSdHDnkR0Ec/RQ4Z+43IR5ly31euWqP2jw1/at4KAqtX3wG/DB81bpKqCBEbZQsr6LmHI5NFwXce4cAN0YekLnRYWa5BUkZW059kZkl12QjGwSyPLCluhFKlZJlFDnxsK+jwpiPowMyKG4/9LBuzvnQILQ0tw4i3TC1bfUjY8lBbrZzYAre6C7l6KXL17Qt0oV5k3QV6KXwRvwAwv88QMAql32B8W1X+9WVSUWyBUNW1S2cvsKpHsKpZw2mzw7gqmB8phpzZs0mNLp8eKXSPuqWuwjCvGFf5vbbiUFY0pP/AwUOGjxw9dsKkyRPGjGCJ1bl9m5ZNGzeoR8QqX0b1R+TNk5tOnjzyIrCPfgyeN0J3EuWJV/UaNG7asg0cLAisEWMm8B0hKkKksII59/AH358+4oSDGSNVdaGH+z6atgeb7rsgi6bCEbJkwp9nlpRNk09SIiwImSUOfAx24N+MZLYaUqD0fTdmKRNehJYJrYLW7aGReVD1IaceCFs/+sYWuNXZlVxgF2RXCNNL4YvkFxHM3zMQjELpB0nF5R+Riu4Bu4NUXTp36tSxY4cwYFWFaaVt9sKFiAq54FxxLSj1eUr+JcQPN650NZivgPdWnG49evXpO2DQL0NJXk2eOpUkFlysrp3atW7RtFH9urVqVMUycZbhhQoWyE+nQAF5EdhHPwY+QTE4l5dx1KhVt36jpi1at+vUFQ4WBNbEqTPnzJdGQsyWCcZGX0JkPXloxkjtyNJW1my3IKlq16FZSzINoIoMJXVmSemzHc4JySxy4OMrBz66cuAjiAPvlVmpaHqWElqY7GBAyzC1jKCWdX9oYKuuC7ZaCLbArfaaXF0McoFdKBgNfCl+McH8Pfj6EJR+kFRMKjLWu4FUnZlU7du1bdvGA1Z1bbCq6INWGb/KINE4uQFJoOYsOnDly7wiXBXz0oojWVGRV1OmzZw+efyYEUNxUdidisImTKwfVH9E0SKFv6VTuLC8COyjH4N7Mkpx5IN41YQKwu64IhxKfYSUGpW+HFSESGEFLaxwiizu1VExUqMu9HDfURe6IKtlc8eocJcsqf6Ap7dMimRW0CEWBx2sVkOvzKJJNEpo0ZzSjJm+MZSWZWpZ9WFZllp8gRgGtmhUDbjVuo0iVwdDc4FdXbt1c+IL/GKC+Xvw9T1BKRR/TCoq/zoxqdqBVK1btWzZIixYlS1jt9lz54RxlTlTRpa4adhJ/EgmaehJ1r5x5agGi3tvxVHyatzEyVOnz5ozgyTWkIH9+vTo1rmDEKt2jWoynLlkieLFvqNTrJi8COyjH0OaMcqrZRzEqw6du/Xo02/gEBJYMyCwVq7duGXHnv2Hj6tQQ9DCCq/IUjHSixBZrlaWW0+0IKtDOxnAq5axcDDLliXlaDU5viSz2PK1gg7vxbBaDV2ZhXxWImJWCoGWFlpGeWiYWka6lKQWaS0PbNV2You51byFB7mArg4dAS8nvsAvApjfB9+gGyiF4o9J1ZFJ1RakagVSNW/WtGkTC1Z13GEFBpg2e7YsyFx9lf7LL9Iqdcv3HnFlioYnrnybV4Sr77224gwZNnL02PGTpkybMXvuvFnTJ08YM3LY4AFUFLZv0xLEqqd3A9A/mE6pUvIisI9+DBb39FOiXbLYddaeCsIBg4eNhIMFgUWW+869B3FHGKwI/Y6R2upCD/cddaEdWWK/S5SUhvAimOXMkvJnPcssvqVSDnwCduB10AHhLBuzECmNpZiVWKBlCK30hqdlmFpW6KGEUMsdWzVt2AK3BFxCrpZMLqCrTVvAS+Gro+AL/CKA+X3wDTqBUij+FKnagFQtQapmINVPjRs3ahg2rGy0Yl3Ltfhnn7KwpVqc7cPoehubN1y5VoNwr7y04gwdPmrMuAmTp06fOWfe/PlzZk6dNH40fPeQXppYDX6swzK8YoXy5cuVpVOunLwI7KMfA39nmDYpdxKKV71C4LiPHj+JHSyajrx7/6Fjp+SOMFgRvmSM9M5NSTi4WVlLPIOkA2VFpyyRUhs63bKkKgbEIWv0ZDiCDmarocUsePBvm8yKx9AyhBZB6wttxBtOvJHU4qiWwlY5J7aqm9jiu8SGjRzkguhieIFerLwYX+AX6S9C2EsfQhQg1Q7fsA2qP1X+QVQRqRo1bNCgvvjrPmBVpLD9UtBBKxWEiyMrQqKycejElW/zinBF8sqlFWfE6LHjJ06ZNmPW3NAFixbOmz19ysSxo4YPGdQ/pCcRq1XzplZ/ROVKFSt+T6eiehHYp6L1PDRnsgb9lHgZR6euP/cM6T9oyPBRYydOwRUhHCwILLbcr968++DJi2BF+NIxUoUsbWW5BUnNyTP9GFldOqkd6G5ZUu5iy5dXskDswFs1CjvwOuhgMes1J7OoOIxnCC0FLcOIN64PzfrQjq0y3rHF7pZJrsYg109NiF1NmxG9uGYkfGmAMcJe+rQRRrWCoGoJLOryD6RqCFKRYVWndq1aNb3BqgjBqkB+D5udTUO+6OAMXGw964c8Q4R23XDloxqsWdtLK86YcRMmTZ0+c/a8+QsXL1s8f+6saZMnjB057JeB/fr07N61U/u2rVrwqA+af1q1SpUf6FRRLwL7VLGep2q16pgv+SPfSbRt36lr9559+g38ZdjIsRMmT5s1d/7iZauUwCLL/da9R8GK8CXN9yeScLhy6YLTfXcNkkrGoV9I7149ZLNwaytLWtvMknIiSGxglllfqaADFypGqyExC7VhJCeztKEVL74TWqmt20Mj82DUhx7YKuWCLTRQc5kIwaXIVR/katCQVJfQy8CXBhgj7KUPI6o5vlFTcIrKPyIVpUGpAqwNUtWoXr1a1TBglTuX02bHhwILWSm+39fTFKkvyhNXYZhXIhzcWnHGjp84edqMWXNCFyxaunzF0oWhVBSOEWL93LVTB+hwkeFQijWq06mhXgT2qWE9D6J/9X5s0EhFPrr+LLwaQwVhKDJYIrCOnz5HlnswNeqX+X7PaWX5CJJKLGsAI6tbl04d28t24UYN7VlSVIbSz5ZXvGB1z/65vKN00AECgGpDD2ZF5VCpElrYbmhAyzK1jKCWcX+YL3/+8GALn5NVWXDZyFW3HqkuoZeBL+IXAMYIe+nDiPoJ36kRONVQl39U//HbuhrLkcqVPGBV2A6rbK604rAuNRjElBH7kTirG1ndDNpw5aMalDrHtRVnwqQpSl6tWLVq+ZIF82bjpnD0iKFCrM4d9XQiMeP46BcBfYzHoY6wRvRTkumr4NXQEaNxQzgbjvuqdRuVwDoPgfXw6W/B1Kg/CQeuC6+4pbLs7rsgS/p1ZPYMZ0mbO7KkFaSrjWWW9ODqJCNng7QD75VZNAteCS3aFBYvfgJDaRmmVjqnqZUjZy6v2CphwxaciEpOctWsCXTV4j9G0MvAF/ELACOCvfxhRDXAd/oRiqqeWf6BVFVBKjZ8yKf2CSv0E+tLQY7pGrR6T1ZFykYQ6SwwcJXCJ65UNYjLQbdWHCWvlixfuXrt2pXLFi+YO2v6FEWskF74C2lPzkFTvu7EE/OP8cf/wDEeR1ZnttCRjxDFqynTZ81dsBiO++btu3BFyALr/uPnQcv9lZClrSzvQdJJE8aNHT0SN4aDBvSTcVnuWVI18JJHyHGe0RZ0+EwFHdyZhQ7pCMSsKAItLbSM8tAwtYx0KUktvkBU2MrrxFYxC1vgVnkhVyVFrqpVga5qovuZXgpfxC8ArJ5/f+aMqLr4TrWhqGpx+UekqgJSVQKpKpTHFVSZsGGVIb3dZufoCMfdKKIbRdZEvsFjfWK44cqnecW4autoxRF5NXf+wsVLV6xas27j+jUrli6abxCrf0hvNeqjlQqUyWnc6D9xrOfhUWyt+KeEO4n+Bq/mL6KCcOvOPejKYQfr4dNgW84r1YUe7rtHkHTm9KlTJk0Yz8j6hZHlniXlVcMy9ZIz2FY3Lt9k6VZDV2a9pZj1ukDLEFpYr6SgZZhaVughg1DLjq3c3rAFbpV2JRfYBdlVheml8EXySxPs5Q8jqmYNcUCqCamo/KsIUpVnUiG0VEJg9a13WHnY7Dweg0f6yLRXHo9BE33ec1NXbriyV4NwrzxacWbMmjNvwaIly1auXrt+05aN61avWAIba9pkEGsYLRPvqWR465Z8t8CnWdP/xLGeBw1frdu0bd+xk9xJQISOHjdx8jQYWEtWrKaCcN+hoyd+xRUhHKygwPqrrCy3IKmorGmMrFGMLFuWtLXOktaR2Zcy8IRlViFH0MFy4O3MwhstumJWRIaWIbQIWrEsI95w4lPZTC3y4u3YyumCLeZWcU2uMga5wC4UjA58kfzSBPPjEKIAKbpjqlyZSUXlXzkmVSmQCrHwor5hlS5d2jQ+aSVt5m+IdRWDN4C44Mq3ecW4+tnZijN7bujCxUuXr1qzbsPmrds3b1i7arlFrJHDhhi7ATB8ntIbfFq1/E8c63kwwKhdh46d5aeEO4mRFq+Wr+KC8MCR46fOXrgSFFh/RV14L4wg6cL588R+n8jI4mCWZEk76Swp7xyupTa3lJepJ9LqxjIrsxF0sJgF4yWuySwqDiMaQktByzDijetDW+iBsJU+TGyBWwQuIVcJQ3OBXQgHOvAFfhHAKvt5G06IAqQoxVOhApOqLJOqJEhFGStCVaGCYcDq00/sl4LcRcCdT8ZiSBrxKss/EoWFK9dqsHsPj1acefMXLVm2YvXa9Ru3bNuxc9vmDWtXLmNiTZlIy8S5b76n7KVuz8kzirO1/U8c63lojUCXrt1+7olELd1JjBk3cQrzigysbVQQnjxz/tK1oMD6i60sl57oFcuWLGZkSS5LllW4ZEnhv/NgOZl9wjKrmCPooBx4YhYUwkdOZr3jEFoGtKz6MK6ReTDrQ4WtL1ywld3CFrhF4HKSC+gqwe0XDnyBXwSwCn7mDQlRgBTlpMuUUaQqAVJRaKEwk6pA/nz58rrCKq0FqxTJPWx2HqIvTU80KvEdsa4+5Bn6LrgKw7wiXPW3t+KELli8dPnKNes2bNq6fefu3Tu2blq/BsZ76JyZ06dMHD/W6I/owRNTO6nwbKeO/4ljPQ9vl+vRs7f8lCjyMWX6zDmhMNxhYOGG8Cgc9ys3bt9/FLwifPW60DVIqpG1ipEVOne2REllv45LlpQ35MlaBJZZvHJKOfC5lQNP77607Bh7MEsbWiy0MPTPgJZhan3gYWpxgegLW1kFW+CWgEvI9S2TC+gqyg2ugi/pHiN+EcDK+NnRQYgCpKgTrQSqP1X+Uf0HUuUHqfLkzpUrZ5iwws/MbrPL9B7e+UFrnGFd0dJtWmCb0geufFSDAxytOAuXLFuxau36jZu37di1d/8+TayFoXNmTZ86aYIa9YHPNDU6VY5qowzgox+DXsj+3pC+/emnREUzRGjoQs2rfQePHD99Fo773YfBtue/1spydd9XrVi2dPHCBYws6TG0ZUm7UZYU/nszWeUi83tZZpVRQQez1ZDsLFdmsVxQQisKCy1DaRmm1vuWqaWllge20jqxxamt7Fwm5srtIBdEF8ML9GLlxfgCv0h/lfCzZ5YRVVx6/Yui+pPyj0iVD6TKDVLlyJ4tW1Y7rNK4wCq+T1rJVjVeBEm7az+RpkEbrsIwr5RwMFtxli5fuVrk1b4Dhw7s3bV9y0YQa8nC0LmzZuAvRMtwtaqaxlNg6AXPqQjoox+Dhnj06o1d4/0HAlf6TmIu1YNr1m/cIgYWF4TBLsK/pi50DZIayJLw+4LQuXMYWbYsaR+VJW1HN0JNm8giYpZZstmzlAo6KAfeK7MSMLNYaFmOllEeGqaWkS5lqZU4SVIXbH3uhi3WWya58oBcefMRuzCkrWBBqRkJXxpgjDA/TlFhFI9TAhhhVEn5B1GFybsgVZbMmb/JFDas1F3FO7KbiMeMyWjEd2mhGu2ApLW1smnbDVdhVoNwr4xWHC2v9uw/ePjoYZNYWCZurbkconaVhdAAMEwV40lgAX30Y9CUtL79+g8YOGjwEMLVOLmTmG/y6vCxk7ghvHH73qOg4/5XW1kO9x3I2rxxvfTryBJDW5Z0kM6SdtYyCzmHBrLfU1ZQscyyWg1dmaWi2vrdaAityG8anpZ3U4u1FpWIdmyldmILy08yseBS5MoBcuXMRapL6GXgi/hF+quQn3PfGFEFC/DAynz58pnlH0QVkeqbTNjJ8lUGgdXn3mHlYbPzKjVe/0gra2n9I22s/ZR6BiXIEE5cqWpwpJJXcyx5tWX7zt17Dxw6cuzkMYtYy5csWjAPZaGS4cPALF6v0Z8Gt/KLwD76MXjv0iDQatjwkaPGjBsvdxKUqLXx6uKVYEH4dwdJNbK2MrJkkAMHszyypLgyJJlFYcGmyoGvxQ68EXRQGXg7s9LJLf3HxrvSEFoELeVpRXgtguHEG0ktjmopbCXyjS1sl6MMBLY2GeTKmo1Ul9DLwBfxCwDL5+9kXUZU3jw8EjxXrlxm+QdSYRnWV19lwNI7vgz0oay0Ao1i2OxoEXhHNj9yLZgEtSBZV+m+xNZHA1ffKVz5Nq8IV5MNebVm/cbNW3fs2rPv4OGjx0+dPnGUq8JN69euWrF0sR71gc+0UbTBeohMsR/MZ1CAH/0YarPlsOEjRo0eM24C/5ToTgIidBPxCob72QuXr926+yBYEP4NVpbdfT+4f+8eRtaGdWtk9oxblpRvhJDMIpklDnxDFXSopoIOVquhxazM0mOimcXvTvPNKdAyjHjj+tAWerBjK4ELtj4RbGF/bzonuTJlArq+kV1OWW34In4BYLn83V3AiMopS1eyZcvG5R+RKiNIhXWjX5C7TqwKA1bqMtULrdCBmfSj5B+LdUWrBsOPK3s1OMVsxdmwacu2nbv37j905NiJ02fOKmJt3bRh7eoVKAu1DB8/dszoUbzNDHuChvEZGuBHPwb+iw28o0aPGTt+wqTJU6cjUUt3EvgpbTV5dfNO8Ibw7w6SqnadPbt2bN+6eRMjS4aS2rKkbK+GiMyisGDrVjroUM8RdOAMvGZWDiezPnUILRNa0d/xaWpFfzdc2KIGanDrMyFXOkWuDBmArq9kWybTS+GL+AWAZfN3PRQjKqustcO3zqTLP4qup2NSfZb6008/+SRVSldYvWerk502ewweJ8ar06gWpPkxZF19kyVr9pxOXNHwuTDMK8LVPN2Ks3nr9l179h04fPT4yV/Pnr+giLVj6+YN69bY+iMmT5wwfhzvi8UmxlF8Rgb40Y9B6yrHjBk7bvyEiZOnTJ0+U35KFPmACFW8goF1/9HT4Bisv6MudEGWTMvatGHdWkaWLUs6hpAF/x232CyzxIFv1lTypHVU0EG1GhKzUBvmdTJLG1ryZk2YIL4BLePNagS1VH3IqQcXbMVzYou5lcqFXOm+ALtoHTnTS+GL5JcmmD+HEZVJFgfjW2fQ5V9aJlVqkCpVyo8/TpEiebIwYRXxdQ+bPTYPbOXltClhXaWlVTiZMmfJRlv0CoSJK7dqEJeDqhVn247de/cfPHLsxKkz5y5cvnQexDp8YO/uHduQg9GDtpHcmzpl8qSJE/Sqa2zQHjc24I9+DFoIPmHipMlTpk6bMXP2nHnz8VNSdxK79x44DF6dJ8P94ZNgZPTvtbIUsuTGcOf2rVs2bfCeJR2iZRYuDTt3tIIOjR1BB5SGCJR+58YsHpeivRt+z9qNZvWmNd61ltRS2HrHia24NmyBW8mSW+T6xCAX2IWCkYWXxhfJL00wvw4hCpBK/+WXKP6YVGmYVJ+CVClBquTJPvooadIk4YDV6w5afcBTD3n1EG0eQi34FWrBbDmwRLtAIVdchWFeMa5WSCvOzj37Dhw6evzk6bPnL165dpWIdezwgX27d2637QaYO3vWzBnTAa3JkyZNmjhx4sRJk+RFYB/9GJMmTZoMWE2fMXPW7LkKV2vkTmLfgcPHgrz6R4OkF86d+fXUCQk5SMOOe5YUZhbJrP4ss8SBb8MOfGPlwEuroXdmUYu0ElqGo2W8eX2YWnyBqLAV1Qe2wC0Cl5ArhaG5wK5PU6d24kvJLyKYf4cQBUilTZMGxZ8iFZV/H4NUyZhUiRMlTJgggbuy9OgAsC4FnbRCLQjrijeq581foFDhMHDlvRqEe0WtOLv27j94mOXVpavXb964eunC2dMnjx2hZeJq1Adk+ILQeXPnELSmT5s2berUqVOnTZMXgX30Y0ybNm06wWrO3HmhCxYuWrKMf0p0JwERelLqwXsPHj8LGlh/s5UlKussI+vQgX3SY+iWJcWVIW6xWWapngwVdGihgg6q1dCVWXlkhqZOS9qC3UZ5ZJhaxrtYqGXH1lsu2KIABLhF4HKSC+hK8THg5cQX+EUAA8H8O4QoQCr1p5+CU5+kMsq/j5hUiUAqespwwMrNZk/Gq2g/h9FOMYYs2bLzRvVChXmLnieuwjKvDHm125JXl6/duHXnNhHr15PHjxyili4tw5cuJmYBWrNnzZo1c+bMmbNmyYvAPvoxZs2aNRuwIlotXrpsBXAlkY/9h47A4yNe3Q3y6h8Jksp8v7O/njp5/OgRRpZblhQ3QlpmIefQv2+IDjp04KCD2WroyqyCilnSj2IILYKWYUC710lMrXBhi7kl4BJyJWJyAV1JPwK8FL4+FnyBXwQwEMy/w4hKlRJ6CpxKkVyVf0QqsuvigVRxPogt1a9PWNHlqN1mx0JHXo32JcQVhURz5uaN6kWLFS9Zukw5L7gKsxrcZMirX89duHTl+s3bdx/cu33j6uUL52iZuB71QZ9py5ctAbMWzA8NnTdv3ty5c+fOmycvAvvox5g3b15o6PwFoNWSZctXrGJcIVFLdxL4KV0O6qt/0H2XkaSyXufIoQNesqTw33EjNHYMyyxy4I2gQ7s2Zqshwlk2ZpWUHXsFrfEE9rYUhpZxxe9qanFUixKmHtiK7MTWexpcdnJBdDG8QC9WXowv8Iv0FyHMr8OISp4MegqcSpokSRImVQKQ6kOQih6JSGwTkI4y0Ji540qrL9IjdMW1YG7UgmRdlSxdlkYyeOLKh3mlqkElr44cP3n6zPmLl6/euHXn3sPHINY12nOJHMx+/ZmGO+UVy5ctXbJk8aJFCxcuXLBgwYKFC+VFYB/9GAsXLly0aPGSJUuXLV+xcvWades3AldW5OMcRGiQV/8UsiSWJS2Gp08e52CWW5Z09swZSGaRzFI9GSro0M0RdEBpqJlVSXaua2YVcAgtE1pGLsm4PjPrQ1/YimTDFt0l2skVB+SK+yGxK158ohfXjIQv4hfpL0KYXyepMCoxBFUioNEo/yCqiFT0KOTQhQkrtXlWXQp+khoJUU2rbDlywroqCOuqeIlS1OIs2yU8cBWGeUW4grw6euIUCp0r127evnv/0ZNnjx/eu33z2hVY73rUB32mbVi/ds3qVStXLF++bNnSpUuXLFmyZOlSeRHYRz/G0qVLly1bvnzFylWr16xdv2HjZsEVErUomumndO9hkFf/hJX12/OnKAzv3r4pXdEy4c8lSwr/nWSWhAVHjXQGHeythsws1IbVnMzShpaMVvHaU2cElIw4pR1bUZzYimhh6+2oUfkyMfq7ilzvg1yxYpPqEnoZ+CJ+Kf3l52FEJcB3iwdF9aFZ/uFfT1Ez+udTjesyYscBq3jxPWz2LzMgc5U5a7bsOXNxLVgYtSBZVzSt3cBVK9+4sleDuByEjwzhcPX6rTv3Hjx++vy3Z0+wmvf6VVwqc988I2vrlk0bN6xft3bN6tWrVq1cuXLFihUrVq6UF4F99GOsXLly1arVq9esXbd+w8ZNW7YyrvBTUncSt+7cf/gkyKt/BFl/MLLuM7IuXzwvQ0ldsqSL6UZo9iyWWeTAj1AOfAg78EbQgZlV341ZKqAlw+tEaLkPr/M0tUSjmNh62xu23owcme0tB7lixCTVJfQy8EX8AsCIYP4dRlRcfLcP8K+NzeVfTCn/6NpTC8RIb0QMB6xohqHdZs/4DXz2HLlgtKMWLIpakMbzYTNqzVqylsqJqzDMK8YV5BWEw43bd/FOfPHHn9gad//uLZSFetQH/kB2bt+2dctmQGv9unVr165ds2bNmrVr5UVgH/0Ya9euXbduPWC1ecvWbdt37tqjcPWr3ElAhD4P8uqfQ9YzRtatG9euMrKkydCWJV2xTMksCgtCZumgg5qKZLQaUqD0Jzdm0ZBSJbQMR8soDw1Ty0iXaqklgsXEVjQXbBG3uE6E4lLkihYN6EK9KPQy8EX8AsCIYP4dRlQsfLf3oKiEVKr8k3+l/DPtLZPRvMEquU9aFS6KGAOsK96oXrN2nXr1Hbjq6Yort2oQ7hV85Os3RV79yat5Hz1ADkb1zZMM37dn966dOwhamzdt3LhxAx39IrCP+TybNhOsduzctXvPvv0HDx05xj8luZN49PT570Fe/ZNe1rMnjx7ev3uHkcXBLGeWFGYWboQ4LDiDHfhxyoEfpBx4CTp4Z1ZFcxGfbWeo4WkZppbRGayseMu89oktBoIi1xsGuaK8BXaJ7gK9FL6IXwAYEcy/w4iKge8WHbXfO0wqVf7xvyyCrX4NC1bOS0HY7DlzI3NV8FuErrgWpM1d5LTXq9+w0U+uuArTvFJvRC2vJAn5+4unjx86dgMcPnRg/769u3ftBLS2bd26dQsd/SKwj/k82wCrnbt27923/8Chw0eOndA/JbqTePoimBf950MOjxlZEn93ZknpRgh3hiSzVE+GCjoM56CD1Wroyix0SFc1Vh0bQouhZYwL9mpqccDUK7aiW9gSIeNCrjcigV0oGFl4Eb6iRmV+WQTz7zCiouG7vY3a7y31b5F/Cf07IuqLTe6Q9AkrGmXvYbPnKwCfvWgxGO0UY6hcpSpvVK/fkLbouagrE1feq8GLIq8ePX3+2x/W38gzlIXSN08y/PjRI4cPgll79+zetWvnzp076OgXgX3M59m1a/eevaDVwcNHjh4/cer0mXP8U+I7id+C/YP/OLIk/e4lS4obIZFZFBaEzHIGHYaqoANn4O3MwlCHHxWzeD+7fYkoQ8tYyGDfdWWFHjywFd+JrRi6/qICTJMrokEusAsFIwsvjS8lv1iA+XkIUfjfRn7zTfyfLbUXwbzLlMtM+7gvRxloLZMFrUybPX9BGFffFYdzVbY8xxiq11Qb1Zs2b9mqjSuuwjSvLHn1+NkLs9BBWfgY3rvVH3HyxLGjRw4fOnjgwP59+/bu3buHjn4R2Md8nn379h84cPDQ4SNHj504eerXM+cuEK7gtj8OloP/f8iStmiXLCn8d9wIrVvLMosc+DnKgR/PDvxQw4G3mIUUfHOTWTUdQsuElrFFxsg82EIPLthK6IotvoyLFlWRK7KhuUCQ18EtO76U/CKC+XsIUcJH+p+8ZrsHEC9NtULGwNVlGLD6MixaUS1YE7VgA9SCzVu2btNOYqJuuAqrGsTlIHxkh3D4Q4/6oM803CmfOnni+LGjR44cPnTo4MGDB+joF4F9zOc5dOjwkSNHjx0/cfLU6TNnz1+4dPnqdfkpPQuOZ/h/bNixsqTXHFnSPbtwiw2ZRWFB6slwBB3MVkOLWR2dzFKGlggtzIMvbUDLt6mVVmZIeaitxJ7YUiECD3IBXZGZLA58gS0EMBDM32N9m9dfF9/fyrWqhBinLCQdFiasaN+102aHcVWuAlIMVapVp5AorCveqI4tel1dceXLvDqr6xynvDJFliDryqWLF86dPfMrQev4sWNHjx49Qke/COxjPs+xY8cJVr+eOXvuwsVLVwRXQXn1r0AWB7NsWVKYWSSzKCwImSVBh/kq6DDZFnRgZqE27OZklgposdCqIkLLUFqGqWXswLLuD7/QY1rCwBZHIGLJZR1Lruie/pKJLyWNWBz5eSKaPtmb4pO9rcs/zuCrHCvl722wSuUGq6zZPGz20mXLlf8e14JVq9fgWrAhakGyrjp0ogkyXnDl27wiXD197u7LWGsub16/dvXypYsXzhO0Tp86dfLkyRN09IvAPubznDp1mmB1/sLFS5evXkMxeM/HTyl4/t+zpEfpRmiPCgtKT4Yj6GA58KSz+rkxi3p3lNAyHC2jPDRMLSNdylIro0wXViM7PbGV1MJWvHgS2nSQy7jBixZNlJfGFwMs8iuUhJFdbyJ1+fe+anL8UA+VCAescpm0Ypu9QkX47NVqwGiXGAOsq3ZkXWGLXkhfvefFwpUX88peDbrJK4cMRwzm+rWrVxha586ePXPmzK909IvAPubznD17jmF15eq16zdu3b7L6upFUF79S7Okp04omUVhQenJgMxaqoIOM42gg3dmtSZmsdCqbwitH7DRXUPLu6mVRfY3+MRWMtVpnEjaYixy6YyUBBBixJCaUd/uaf3l94mqs17v6LCEKv8+0ONvrJH0ClafeIdVbo9LQQetGjb+iVpw2shGdVou4Q1XYZlXz3y+EZUMv3/3zm3SWYDWpYsXL1y4cJ6OfhHYx3yeixcvAVakrW7fuXv/waMgrv51WdKHOksK/51klgoLsgO/XjnwixbaWw3dmYUZpR3ALBZaTQyhxdCqYhnxhhNvJLVyWXtnHNhK58SWzHJJqqa5KHLpFLpEPGPZ8EX8UvrL7/OuTtPH1HFUNajLGuecWA0YTBEGrPLkyZsvfwE3m716TWSufmyA0BXXgu1QC5J1FdJvwMDBKsgQBq7CVw06Zfjjh8KsGzeuXwO2rly5TEe/COxjPs/Vq9euXb9xQ2j18PGTp89/C+Lq3xbMsrKkdCOEO0MOC0pPBgcdVqugQ6gKOrgzq6diFgmtVobQ0tCyjPjyxvWhkdTKKztI3bD1pRNbKWVwgie5EnCbn9DLwBfxS2XU/T7v637F2Lrhxyj/ZISzffR8WLAqXMTNZq9TDz574yYw2iXGQMOP+/TtN4C26I00cTVf4cof88rjM+3Fs6dPHj18cP/e3Tt3bt+6dfPmjRs3rtPRLwL7mM9z8+atW7fv3Ll77/6Dh4+ePH324rc/grj612ZJ4b+LzKKwIGSWBB02q6CD2WrowSxESvsqZnVxCC0btGr6NrUKypZ3Y3Wyia0MNmylltFUTK7kilxJeJJCokSKXga+iF+qC9DvE0dPhPhQt1Qb5R9Pm09p7iTz4lmZsCruSqsGjRARbd6yFd8L0jBRsa6GDBsxcnTYuHqpatAeg/nt+bOnTx4DWvfv3b17586d23L0i8A+1vPcuXP37r37gNXjJ0+fPf/t96DV/q/OksLMwo3QeRUWZJm12xF0sBx4i1nw4IeZzFKGlggtapM2oGWYWkZQS9WHnHowsJXLB7ZkOY2aT2yQyzGrypoDQ/xScxb8PjL1wZq5pebLy3R5tYbsM1mJgVU+YcKqdBn7pWBdO63ad6RasAdqwf6oBYeNGDV67DhrLZUuBoEr/8wrN2a9IGg9fvTw4YMHD+7L0S8C+1jP8+DBw4ePHhOsXgRp9a9OOXCW1JJZFBaUngxqI1NBB7PVkJmFa8MJTmZJQEuEVnsRWobSMkytqpappepDKhDDxtbXalPNF+ncyCXTQFPINFDGV1KZY0UAIwHm75G5WrappinM8k8WvcqC6gxYlmiDVT43WFX43sVmh3HVph1SDF26cYwB1hVvVMcWvSm+cOVfNeisDQGt58+ePn3y5MljOfpFYB/reZ48efr02XOCVbAS/PcHs2BmkcyisOB55cAfZgfeCDooB56YNcuNWTQ9Swktw9FqaZSHvkytUiVLUIXoga08Tmwxt77KYJErrUEumrf+icxbt/Cl5BcLML+PNbhUJi+nspd/vB+R9rrSPurM4YLVD1U8bPaWrdu0bY9SsGv3n7kWHIBaUDaqT5oyjbfoeeLKb/PKHVp//P7bby9evHguR78I7GM9z4sXv/32+x9BWAVKMOvZE77FlrCg9GRw0GG/CjpYrYYUKA11Y9ZQYhYLrV6G0GrXto3haRmmlhV6qKjypV6xlc+BLbUYXpErvaG5aKPN55878aXkF49j9/tYo+E/5d0Wn6nyTza50gZqrD/MjM2t2TSs8nuHVRi06tm7j8QYYF2NJesKW/TmesXVq1WDLn8of/75hxz9IrCP9Tx/BlEVUCkHLbMoLHj1ig46HHcEHTgD75VZyMEPZaHV3xBaDK32lhFvOPFGUkuoZWCrpBNbBUxs8V2iC7mArvS8j8uBL7Xuhhfe+H2s5TtpeHtYOjaqpPzLCFJlZlJlz5EzZ66wYFW1arXqNWp6XAq264BbwW6KVgMGcYxhtN6oTgOvXHF1/K/GVfAEz79NZqmw4E0JOpzjoMPRw45WQ1dmYUYp2g1HkdAaYggtC1q6PvRianFUy46t0t6xxe4WBJciV2Yml30rswNfDLC0aV7lpDW3S3+ptkvr8i8LkyoHSEX2er78BcKGVd16bjZ79x7IXPXtj9AV14JjUQvSRvW5oQtod5c7rv6SajB4guffe2fIYUHILB10OKOCDlaroQezMNRhpmKWU2jZoGXcHhqZB1vowQVbZV2wVQjYojIRgstBLoguhhfoxcpL40sD7BWOLJCW9dEZASpd/hGpKLtOflX+AgULFir0beFwwKphIzebvXcIfPZBv8BolxgDrKvZlBLFFr1VQVwFz/9oaYiw4ONHOuhwhYMO9lZDhLNszFpkMksXhyy0qE3agJZhahlBLbM+JGzVCA+2Cn9L4LKTKxfIxeUi4AV6cc1I+CJ+Kf31CocRlQnfMTMUlTKqpPyjzAKJqkLfEqqKfudmsHvAqmlYtOJacNoM2qi+cNGSpctXrlqz1lpLZcNVsBoMnv8BmUUOvBF0uKSCDlarocUsePDLTWZJQEuE1kgltAyl5dPU4gKRsFXLBVvlbdgCt4oKuQopcuUDubhcVPQy8EX8UvrrFQ4jKiu+Y3YoKiGVVf4VZFIVAamKFS9RomS4YNWylf1SsE9f2OyDh8BnHzUGRrvEGGhWO1lX2KK32cDViSCu/unzf8ppZNk=");var sc=`
uniform sampler2D borda, fundo;
uniform float scaleG, quadro;
varying vec4 clipPos;
float distBorda(vec2 q){ return texture2D(borda,q/1201.).r*64.; }
float foco(vec2 p,vec2 c,vec2 r){ vec2 v=(p-c)/r;return exp(-dot(v,v)); }
float faixa(float x,float r){ return exp(-x*x/(r*r)); }
float prisma(vec2 p,vec2 origem,vec2 sentido){
  vec2 u=(p-origem)*sentido;
  float lim=min(u.x,u.y);
  float v=u.x-u.y;
  return smoothstep(-2.,1.,lim)*(1.-smoothstep(14.,49.,lim))*
    (1.12*faixa(v,1.95)+.34*faixa(v,6.)+.34*faixa(v-9.,10.)*smoothstep(0.,2.,v));
}
vec3 vidro(vec2 st){
  vec2 q=(vec2(st.x*1402.,(1.-st.y)*1122.)-vec2(685.,502.))/scaleG+600.5;
  vec2 uv=q/1201.;
  bool red=q.y<500.;
  float d=distBorda(q);
  float yaw=sin(6.283185*(.26*t+.74*t*t*t*(t*(6.*t-15.)+10.)));
  float shift=42.*yaw+12.*sin(3.14159*t);
  // Inclina\xE7\xE3o suave do bisel, independente das arestas internas da malha.
  vec2 grad=vec2(distBorda(q+vec2(4,0))-distBorda(q-vec2(4,0)),
                 distBorda(q+vec2(0,4))-distBorda(q-vec2(0,4)));
  vec2 normal=grad*inversesqrt(dot(grad,grad)+.002);
  float bevel=1.-smoothstep(23.,26.,d);
  float angle=atan(uv.y-.50,uv.x-.54);
  float glint=.5+.5*cos(6.*angle+.012*shift);
  float f=sin(q.x*.013+.006*q.y-.021*shift)*.5+.5;
  // A face posterior aparece ligeiramente deslocada pela perspectiva.
  vec2 rear=q+(q-vec2(632.,708.))*.062+vec2(shift*.32,-3.*yaw);
  float dr=distBorda(rear);
  float back=faixa(dr,2.)+.24*faixa(dr,6.);
  float cut=faixa(d-21.,1.8);
  float lip=faixa(d,3.4);
  vec2 screenUV=clipPos.xy/clipPos.w*.5+.5;
  vec2 offset=(uv-.5)*.028+vec2(yaw*.019,.002)+
    vec2(-normal.x,normal.y)*(.063*bevel+.014*exp(-d*.045));
  vec3 transmit=textureLod(fundo,screenUV+offset,1.6).rgb;
  vec3 floorLight=textureLod(fundo,vec2(.5+(uv.x-.5)*.53+.025*yaw,
      (.26-.16*(1.-uv.y)+.015*normal.y)/quadro),2.8).rgb;
  vec3 c,hue;
  float heat,facet;
  if(red){
    float top=foco(q,vec2(624.+shift,27.),vec2(540.,106.));
    heat=1.35*foco(q,vec2(291.+shift,128.),vec2(105.,79.))+
         1.5*foco(q,vec2(667.-shift,16.),vec2(88.,39.))+
         1.2*foco(q,vec2(966.+shift,116.),vec2(86.,65.))+
         foco(q,vec2(1101.,421.),vec2(120.,58.))+
         foco(q,vec2(147.,421.),vec2(122.,56.));
    hue=vec3(1.,.016,.047);
    c=vec3(.125,.002,.024)+vec3(.248,.002,.007)*f+
      vec3(.28,.004,.004)*top+.075*hue*glint;
    float r=length((q-vec2(653.+.2*shift,610.))*vec2(1.02,1.));
    c+=hue*(.22*faixa(r-461.,1.65)+.23*faixa(r-528.,29.)*(.45+.55*f));
    c*=.64+.36*smoothstep(457.,463.,r);
    float inner=length((q-vec2(651.,611.))*vec2(1.03,1.));
    c+=vec3(.68,.045,.015)*faixa(inner-389.,3.3)*(.53+.47*glint);
    c+=vec3(.38,.002,.005)*faixa(r-551.,4.)*top;
    float slant=q.x+q.y*.69-1306.-shift*.4;
    c+=vec3(.28,.026,.06)*smoothstep(-2.,1.,slant)*faixa(slant,43.)*faixa(q.y-366.,77.);
    c+=vec3(.36,.015,.022)*faixa(q.y-397.+.08*shift,2.4)*faixa(q.x-1095.,65.);
    c+=hue*.41*faixa(q.x-1071.+.26*shift,2.2)*faixa(q.y-351.,95.);
    c+=vec3(.45,.07,.05)*faixa(r-567.,21.)*faixa(q.x-510.-shift,360.);
    c+=vec3(.67,.06,.01)*faixa(inner-369.,5.)*faixa(q.x-887.-shift*.36,86.);
    c+=vec3(.39,.02,.10)*faixa(q.y-395.-.57*(q.x-1066.)-yaw*9.,4.)*faixa(q.x-1091.,39.);
    c+=vec3(.52,.018,.10)*foco(q,vec2(1060.,421.),vec2(91.,70.));
    c+=vec3(.32,.19,.65)*foco(q,vec2(1126.,440.),vec2(78.,30.));
    facet=prisma(q,vec2(88.,440.),vec2(1,-1))+
          prisma(q,vec2(343.,440.),vec2(-1,-1))+
          prisma(q,vec2(962.,440.),vec2(1,-1))+
          prisma(q,vec2(1136.,440.),vec2(-1,-1))+
          prisma(q,vec2(1136.,268.),vec2(-1,1));
    c+=.15*transmit*vec3(1.,.18,.25);
  }else{
    float left=1.-smoothstep(65.,390.,q.x);
    float bottom=smoothstep(872.,1228.,q.y);
    float rose=foco(q,vec2(495.+shift,1201.),vec2(302.,154.));
    float blue=foco(q,vec2(1053.,1155.),vec2(170.,152.));
    heat=1.26*foco(q,vec2(107.,567.),vec2(94.,58.))+
         1.2*foco(q,vec2(113.+.43*shift,827.),vec2(50.,55.))+
         1.32*foco(q,vec2(624.,1186.),vec2(118.,56.))+
         1.4*foco(q,vec2(368.+shift,1098.),vec2(80.,66.))+
         1.23*foco(q,vec2(399.+shift,862.),vec2(68.,67.))+
         1.4*foco(q,vec2(1124.,1118.),vec2(80.,76.))+
         1.32*foco(q,vec2(972.,1119.),vec2(58.,53.))+
         1.46*foco(q,vec2(1070.+.37*shift,561.),vec2(107.,42.))+
         1.15*foco(q,vec2(599.,555.),vec2(68.,65.))+
         .82*foco(q,vec2(910.,841.),vec2(63.,60.));
    hue=mix(vec3(.008,.48,1.),vec3(1.,.03,.18),max(.91*left,rose*.85));
    c=mix(vec3(.003,.04,.135)+vec3(.002,.064,.151)*f,vec3(.176,.003,.106),left);
    c+=vec3(.06,.08,.24)*bottom+rose*vec3(.62,.05,.31)+blue*vec3(0.,.28,.53);
    c+=transmit*vec3(.24,.21,.32)*(.58+.41*bevel);
    c+=floorLight*(.025+.31*bottom)*vec3(.92,.66,1.);
    // Reflexos do piso acompanham o \xE2ngulo de vis\xE3o.
    float x=q.x+shift*.74;
    float beams=faixa(x-348.,4.)+.76*faixa(x-630.,8.)+.59*faixa(x-505.,17.)+
      .37*faixa(x-811.,14.)+.41*faixa(x-1085.,9.);
    c+=vec3(.92,.65,1.)*beams*smoothstep(703.,1188.,q.y)*.36;
    float caustic=length((q-vec2(648.+shift*.34,602.))*vec2(1.005,.998));
    float ring=caustic-540.;
    c+=mix(vec3(.89,.06,.12),vec3(.26,.61,1.),smoothstep(345.,905.,q.x))*
       (faixa(ring,2.)*.58+smoothstep(-2.,1.,ring)*faixa(ring,22.)*.28)*
       (1.-smoothstep(770.,878.,q.x));
    float fold=q.x-.43*(q.y-574.)-66.+shift*.22;
    c+=vec3(.5,.02,.10)*faixa(fold,13.)*faixa(q.y-729.,82.);
    c+=vec3(.21,.44,.8)*faixa(q.y+.65*q.x-884.+shift*.36,17.)*faixa(q.x-110.,29.);
    c+=vec3(.72,.13,.02)*faixa(caustic-544.,10.)*faixa(q.y-761.,80.)*(1.-smoothstep(121.,200.,q.x));
    c+=vec3(.08,.28,.86)*faixa(caustic-400.,5.)*faixa(q.x-628.,295.)*smoothstep(781.,981.,q.y);
    c+=vec3(.008,.14,.41)*faixa(x-1084.,3.)*faixa(q.y-821.,237.);
    c+=vec3(.28,.06,.23)*foco(q,vec2(144.,640.),vec2(186.,104.));
    c+=blue*.12*vec3(0.,.61,1.)*faixa(x-1093.,12.);
    facet=prisma(q,vec2(70.,557.),vec2(1,1))+
          prisma(q,vec2(309.,557.),vec2(-1,1))+
          prisma(q,vec2(588.,557.),vec2(1,1))+
          prisma(q,vec2(588.,756.),vec2(1,-1))+
          prisma(q,vec2(1136.,557.),vec2(-1,1))+
          prisma(q,vec2(1136.,1132.),vec2(-1,-1))+
          prisma(q,vec2(928.,1132.),vec2(1,-1));
  }
  // Altern\xE2ncia de reflexos claros e escuros caracter\xEDstica do vidro lapidado.
  vec3 light=mix(hue,vec3(1.),.58);
  float orient=.5+.5*dot(normal,normalize(vec2(.69+.31*yaw,1.)));
  c+=exp(-.064*d)*(hue*.76+heat*light*.8);
  c+=back*(.33+.38*glint+.51*heat)*mix(hue,light,.39);
  c+=bevel*(hue*(.09+.32*orient)+heat*light*.21);
  c*=1.-.62*faixa(d-14.,6.7)*(.67+.33*glint);
  c+=cut*(.18+.41*glint+.50*heat)*light;
  c+=lip*(light*(.76+.41*glint)+heat*.6);
  c+=facet*(light+.26);
  c+=vec3(1.,.92,.82)*pow(max(0.,heat-.57),2.)*
    (1.34*faixa(d-8.,7.5)+.37*faixa(d-27.,12.));
  c+=vec3(.35,.31,.44)*faixa(dr,3.)*pow(glint,6.);
  c+=hue*.24*heat*exp(-d*.017);
  return min(c,vec3(1.));
}
`;async function gh(i){let{W:e,H:t}=i,n;if(typeof DecompressionStream=="function"){let r=new Blob([mh]).stream().pipeThrough(new DecompressionStream("deflate"));n=new Uint8Array(await new Response(r).arrayBuffer())}else n=ph(i);let s=new hs(n,e,t,As);return s.magFilter=s.minFilter=Nt,s.needsUpdate=!0,s}var Fs=646,Na=80,Pg=407,Ug=5,rc=74,Ns=2240/1150,Dg="M7.82286 2C8.34286 2 8.78571 2.4363 8.78571 2.95141V4.53333H15.2143V2.95141C15.2143 2.4363 15.6571 2 16.18 2C16.7 2 17.1429 2.4363 17.1429 2.95141V4.53333H18.4286C19.8343 4.53333 21 5.68178 21 7.06667V18.4667C21 19.8516 19.8343 21 18.4286 21H5.57143C4.16571 21 3 19.8516 3 18.4667V7.06667C3 5.68178 4.16571 4.53333 5.57143 4.53333H6.85714V2.95141C6.85714 2.4363 7.3 2 7.82286 2ZM5.57143 6.43333C5.20857 6.43333 4.92857 6.70919 4.92857 7.06667V8.96667H19.0714V7.06667C19.0714 6.70919 18.7914 6.43333 18.4286 6.43333H5.57143ZM4.92857 10.8667V18.4667C4.92857 18.8241 5.20857 19.1 5.57143 19.1H18.4286C18.7914 19.1 19.0714 18.8241 19.0714 18.4667V10.8667H4.92857Z",Lg="M20.125 12C20.125 16.4917 16.4917 20.125 12 20.125C7.50833 20.125 3.875 16.4917 3.875 12C3.875 7.50833 7.50833 3.875 12 3.875C16.4917 3.875 20.125 7.50833 20.125 12ZM2 12C2 17.5083 6.49167 22 12 22C17.5083 22 22 17.5083 22 12C22 6.49167 17.5083 2 12 2C6.49167 2 2 6.49167 2 12ZM11.0639 6.68889V12C11.0639 12.3139 11.2194 12.625 11.4917 12.7806L15.2417 15.2806C15.6722 15.5556 16.2583 15.4389 16.5306 15.0083C16.8056 14.5778 16.6889 13.9917 16.2583 13.7194L12.9389 11.4917V6.68889C12.9389 6.18056 12.5083 5.75 12 5.75C11.4917 5.75 11.0639 6.18056 11.0639 6.68889Z";function Ng(){let e=Fs*3,t=Na*3,n=typeof document>"u"?new OffscreenCanvas(e,t):document.createElement("canvas");n.width=e,n.height=t;let s=n.getContext("2d"),r=[["icone",Dg,33,"#ff4a5c",12],["texto","Segunda, 4 de janeiro",30,"#fff",22],["risco","",2,"rgba(255,255,255,.34)",22],["icone",Lg,33,"#ff4a5c",12],["texto","10h",30,"#fff",10],["texto","(Bras\xEDlia)",24,"#c3cbe0",0]],a=d=>"800 "+d+"px CristalCard",o=([d,p,g])=>d!=="texto"?g:(s.font=a(g),s.measureText(p).width),l=r.reduce((d,p)=>d+o(p)+p[4],0),c=Math.min(1,(Fs-44)/l);s.scale(3,3),s.translate(Fs/2,Na/2),s.scale(c,c),s.translate(-l/2,0);let h=0;for(let d of r){let[p,g,_,m,f]=d,T=o(d);s.fillStyle=m,p==="texto"?(s.font=a(_),s.fillText(g,h,10.5)):p==="risco"?s.fillRect(h,-17,_,34):(s.save(),s.translate(h,-_/2),s.scale(_/24,_/24),s.fill(new Path2D(g)),s.restore()),h+=T+f}let u=new jn(n);return u.anisotropy=8,u}function _h(i,e){let t=Fs*Ns,n=Na*Ns,s=new vn(dh(t,n,n/2),{depth:rc,bevelEnabled:!1,curveSegments:40});s.translate(-t/2,-n/2,-rc);let r=new ft({uniforms:{t:i,fundo:{value:e},legenda:{value:Ng()},meia:{value:new de(Fs/2,Na/2)}},vertexShader:`
      varying vec2 q;
      varying float frente, prof;
      varying vec3 n;
      varying vec4 clipPos;
      void main(){
        q=position.xy/${Ns.toFixed(6)};
        frente=step(.5,normal.z);
        prof=-position.z/${rc.toFixed(1)};
        n=normal;
        clipPos=projectionMatrix*modelViewMatrix*vec4(position,1.);
        gl_Position=clipPos;
      }`,fragmentShader:`
      uniform sampler2D fundo, legenda;
      uniform vec2 meia;
      uniform float t;
      varying vec2 q;
      varying float frente, prof;
      varying vec3 n;
      varying vec4 clipPos;
      float faixa(float x,float r){return exp(-x*x/(r*r));}
      void main(){
        // Vermelho \xE0 esquerda e azul \xE0 direita, como as duas metades da cena.
        vec3 hue=mix(vec3(1.,.035,.10),vec3(.03,.46,1.),smoothstep(-.62,.62,q.x/meia.x));
        vec3 luz=mix(hue,vec3(1.),.6);
        // Reflexos que correm pela borda com a rolagem.
        float corre=(t-.5)*meia.x*.9;
        float quente=faixa(q.x+meia.x*.56-corre,95.)+faixa(q.x-meia.x*.52-corre,95.);
        vec3 c;
        if(frente>.5){
          vec2 k=vec2(max(abs(q.x)-meia.x+meia.y,0.),q.y);
          float d=meia.y-length(k);
          vec2 normal=k/max(length(k),.001)*vec2(sign(q.x),1.);
          float bisel=1.-smoothstep(7.,10.,d);
          vec2 tela=clipPos.xy/clipPos.w*.5+.5;
          vec3 atras=textureLod(fundo,tela-normal*.03*bisel,2.2).rgb;
          float alto=q.y/meia.y*.5+.5;
          c=vec3(.014,.017,.042)+hue*(.035+.05*alto)+atras*.22;
          c+=bisel*hue*(.16+.22*max(0.,normal.y)+.30*quente);
          c+=faixa(d-2.6,1.5)*(hue*.62+luz*(.22+.62*quente)*(.55+.45*normal.y));
          c+=faixa(d-9.,1.1)*luz*(.10+.30*quente);
          c+=hue*.10*exp(-d*.09);
          vec4 rotulo=texture2D(legenda,q/(2.*meia)+.5);
          c=mix(c,rotulo.rgb,rotulo.a);
        }else{
          // Espessura do vidro: acesa junto da face e apagando para tr\xE1s.
          float claro=.30+.34*max(0.,-n.y)+.20*abs(n.x);
          c=hue*claro*(1.-.62*prof)+luz*faixa(prof,.07)*(.34+.5*quente);
          c+=hue*.38*faixa(prof-1.,.10);
        }
        gl_FragColor=vec4(min(c,vec3(1.)),1.);
      }`}),a=new dt(s,r);return a.name="placa",a.position.set(Ug*Ns,Pg*Ns,16),a}var Fg=[[113,251,"L",117,72,"Q",117,46,144,43,"Q",153,42,167,50,"L",449,206,"Q",466,213,466,232,"L",462,356,"Q",462,384,439,379,"L",132,280,"Q",112,275,113,251],[940,356,"L",936,232,"Q",935,213,951,205,"L",1238,50,"Q",1251,42,1264,45,"Q",1285,49,1286,73,"L",1290,254,"Q",1291,276,1268,284,"L",961,380,"Q",940,383,940,356],[31,522,"L",36,308,"Q",36,278,77,283,"L",403,394,"Q",415,399,414,417,"L",405,565,"Q",404,586,387,584,"L",54,550,"Q",29,548,31,522],[985,559,"L",983,413,"Q",983,400,994,395,"L",1320,290,"Q",1365,282,1366,310,"L",1370,524,"Q",1370,545,1347,548,"L",1002,575,"Q",985,578,985,559],[71,788,"L",74,601,"Q",74,570,118,571,"L",417,616,"Q",434,618,434,638,"L",434,759,"Q",434,777,417,779,"L",109,818,"Q",71,820,71,788],[965,761,"L",963,631,"Q",963,613,978,610,"L",1281,566,"Q",1328,563,1328,593,"L",1331,790,"Q",1331,822,1291,818,"L",983,781,"Q",965,778,965,761]],ac=.46,Bg=gh(Ls);function Og(i){return new nn(Ls.paths[i].map(([e,t])=>new de(685+(e-Ls.W/2)*ac,-502-(t-Ls.H/2)*ac)))}function Vg(i){let[e,t,...n]=i,s=new nn;s.moveTo(e,-t);for(let r=0;r<n.length;){let a=n[r++],o=()=>[n[r++],-n[r++]];a==="L"&&s.lineTo(...o()),a==="Q"&&s.quadraticCurveTo(...o(),...o()),a==="C"&&s.bezierCurveTo(...o(),...o(),...o())}return s.closePath(),s}var zg=`
varying vec3 projected;
varying vec3 n;
varying float front;
varying vec4 clipPos;
attribute vec3 artwork;
attribute float face;
void main(){
  projected=artwork;
  n=normalize(normalMatrix*normal);
  front=face;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  clipPos=gl_Position;
}`,kg=`
varying vec3 projected;
varying vec3 n;
varying float front;
uniform sampler2D art;
uniform sampler2D caption;
uniform mat3 cardUV;
uniform float t,delay;
uniform vec3 tint;
uniform float isLogo;
${sc}
void main(){
  vec2 st=projected.xy/projected.z;
  vec3 c=isLogo>.5?vidro(st):texture2D(art,st).rgb;
  float q=mix(st.x,1.-st.x,step(.5,st.x)*(1.-isLogo));
  float line=q+.11*(st.y-.5)-((t-delay)*1.24-.16);
  float shine=exp(-line*line*250.);
  float lum=max(c.r,max(c.g,c.b));
  vec3 side=(.16+.44*abs(n.x)+.25*abs(n.y))*tint;
  vec3 glass=mix(side+.28*c,c,front);
  glass+=shine*(.022+lum*.22)*mix(tint,vec3(1.),.72)*(1.-.82*isLogo);
  float angle=pow(1.-abs(n.z),3.);
  glass+=angle*.08*tint;
  if(isLogo<.5 && front>.5){
    vec3 local=cardUV*vec3(st.x*1402.,(1.-st.y)*1122.,1.);
    vec2 p=local.xy/local.z;
    vec4 label=texture2D(caption,vec2(p.x,1.-p.y));
    glass=mix(glass,label.rgb,label.a);
  }
  gl_FragColor=vec4(glass,1.);
}`;function xh(i,e,t,n,s,r,a,o){let l=i>=6,c=i%2===0?-1:1,h=l?18:16,u=new vn(l?Og(i-6):Vg(Fg[i]),{depth:h,bevelEnabled:!1,curveSegments:48}),d=u.attributes.position,p=[],g=[];for(let f=0;f<d.count;f++){let T=d.getX(f),S=-d.getY(f),v=d.getZ(f)-h,A=t/(1+(l?0:c*64e-5*(T-e.x)));d.setXYZ(f,((T-701)*A-(e.x-701)*t)/1150,((561-S)*A-(561-e.y)*t)/1150,t-A+v);let w=A/t;p.push(T/1402*w,(1-S/1122)*w,w),g.push(u.attributes.normal.getZ(f)>.5?1:0)}u.setAttribute("artwork",new tt(p,3)),u.setAttribute("face",new tt(g,1)),u.computeVertexNormals();let _=new ft({vertexShader:zg,fragmentShader:kg,uniforms:{art:{value:n},fundo:{value:l?r:n},t:s,delay:{value:l?.06:.035*i},caption:{value:l?n:lh(i)},cardUV:{value:l?new Ne:oh(i)},tint:{value:c===-1?new U(1,.07,.14):new U(.03,.51,1)},isLogo:{value:l?1:0},quadro:o,borda:{value:a},scaleG:{value:ac}}}),m=new dt(u,_);return l||m.layers.enable(1),m}var Wg=[[290,211],[1113,211],[223,433],[1177,431],[251,695],[1147,692],[685,502]],vh=(i,e,t)=>Tn.smootherstep(i,e,t);async function yh(i,e,t,n,s,r){let a=await Bg,o=[];for(let[u,[d,p]]of Wg.entries()){await s();let g=new Jt,_=[2680,2680,2490,2490,2320,2320,2240][u];g.add(xh(u,{x:d,y:p},_,e,t,n,a,r)),u===6&&g.add(xh(7,{x:d,y:p},_,e,t,n,a,r)),g.userData={x:d,y:p,dist:_},i.add(g),o.push(g)}let l;function c(u){u&&!l&&(l=_h(t,n),o[6].add(l)),l&&(l.visible=u)}function h(u){o.forEach((d,p)=>{let{x:g,y:_,dist:m}=d.userData,f=vh(u,0,1);if(p===6){let T=u*.26+f*.74;g+=16*T,_-=45*T+12*Math.sin(Math.PI*u),m/=1+.275*T,d.rotation.set(.026*Math.sin(2*Math.PI*T),-.105*Math.sin(2*Math.PI*T),0),l&&(l.rotation.y=-.72*d.rotation.y)}else{let T=Math.floor(p/2),S=p%2?1:-1,v=.22*u+.78*vh(u,.1*T,.78+T*.11),A=Math.sin(Math.PI*v);g+=S*([-16,12,15][T]*v+[15,-6,20][T]*A),_+=[-29,-14,1][T]*v-[20,19,18][T]*A,m/=1+[.01,-.038,.065][T]*v+[.033,.006,.033][T]*A,d.rotation.set(.06*A,S*(.48*v+.15*A),S*[-.12,-.055,.045][T]*v)}d.position.set((g-701)*m/1150,393+(561-_)*m/1150,1150-m)})}return{mover:h,comPlaca:c,groups:o}}function Hg(){let i=performance.now();return async()=>{performance.now()-i<9||(self.scheduler?.yield?await self.scheduler.yield():await new Promise(e=>setTimeout(e,0)),i=performance.now())}}var Fa=1122,Mh=130;async function Sh(i,e,t,n=!1){let s=Hg(),r=i.getContext("webgl2",{alpha:!1,antialias:!1});if(!r)throw Error("WebGL 2 indispon\xEDvel");let a=new Ia({canvas:i,context:r}),o=new Ii,l=new Mt(Tn.radToDeg(2*Math.atan(561/1150)),1402/1122,10,4200);l.position.set(0,393,1150);let c=e||await Promise.all(["cristal","piso"].map(async O=>{let z=new Image;return z.src=self.texturasCristal?.[O]||"assets/"+O+".webp",await z.decode(),z})),[h,u]=c.map(O=>{let z=new xt(O);return z.needsUpdate=!0,z});await ch(),await s();let d={value:0},p={value:1},g=Fa,_=new Ft(1,1,{generateMipmaps:!0,minFilter:$t}),m=await yh(o,h,d,_.texture,s,p),f=new dt(new yn(2,2),new ft({depthWrite:!1,depthTest:!1,uniforms:{ground:{value:u},t:d,quadro:p},vertexShader:"uniform float quadro; varying vec2 st; void main(){st=vec2(uv.x,uv.y*quadro);gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
      varying vec2 st;
      uniform float t;
      uniform sampler2D ground;
      float haze(vec2 p){return exp(-dot(p,p));}
      void main(){
        vec2 p=st-vec2(.5,.28);
        vec3 col=texture2D(ground,st).rgb;
        vec3 tone=mix(vec3(1.,.04,.1),vec3(.025,.38,1.),smoothstep(-.1,.1,p.x));
        col+=tone*.105*haze((p-vec2(0.,.22))*vec2(2.7,3.8));
        col+=vec3(1.,.67,.85)*(.18+.31*t)*haze(p*vec2(7.,23.));
        col+=tone*t*.12*haze(p*vec2(4.,9.));
        gl_FragColor=vec4(col,1.);
      }`}));f.renderOrder=-5,f.frustumCulled=!1,f.layers.enable(1),o.add(f),await s();let T=fh(o);await s(),T.scale.set(1,-1,1);let S=T.clone();S.scale.y=1;let v=Da.clone();v.uniforms.mirror.value=1,v.transparent=!0,S.traverse(O=>{O.isMesh&&(O.material=v)}),o.add(S);let A=new dt(new yn(190,115),new ft({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 st; void main(){st=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 st;void main(){vec2 p=st-.5;gl_FragColor=vec4(.02,0.,.04,.8*exp(-dot(p,p)*18.));}"}));A.rotation.x=-Math.PI/2,o.add(A);let w=new Ft(1,1,{generateMipmaps:!0,minFilter:$t}),R=new Ii,D=new dt(new yn(2,2),new ft({uniforms:{image:{value:w.texture}},vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
      uniform sampler2D image;
      varying vec2 st;
      void main(){
        vec3 pix=texture2D(image,st).rgb;
        vec3 glow=.12*textureLod(image,st,3.1).rgb+.23*textureLod(image,st,4.6).rgb+.26*textureLod(image,st,6.).rgb;
        pix+=max(vec3(0.),glow-.055)*(1.-pix)*.79;
        gl_FragColor=vec4(pix,1.);
      }`}));D.frustumCulled=!1,R.add(D);function b(O){g=Fa+(O?Mh:0),p.value=g/Fa,O?l.setViewOffset(1402,Fa,0,-Mh,1402,g):l.clearViewOffset(),m.comPlaca(O)}let M=!!n;b(M);function I(O,z=M){z!==M&&b(M=z);let H=O||Math.min(1600,Math.max(640,Math.round(i.clientWidth*Math.max(1.45,devicePixelRatio)))),W=Math.round(H*g/1402);return H===i.width&&W===i.height?!1:(a.setSize(H,W,!1),w.setSize(H,W),_.setSize(Math.ceil(H*.65),Math.ceil(W*.65)),!0)}function B(O){d.value=O,m.mover(O);let z=.063+.937*O;ic(T,z);let H=(453-T.position.z)/.746,W=(T.position.x-1962)/.746;T.position.set(W,287,-H),ic(S,z),S.position.set(W,-287,-H),A.position.set(W,0,-H),l.layers.set(1),a.setRenderTarget(_),a.render(o,l),l.layers.set(0),a.setRenderTarget(w),a.render(o,l),a.setRenderTarget(null),a.render(R,l)}return I(t),await s(),await Promise.all([a.compileAsync(o,l),a.compileAsync(R,l)]),{draw:B,size:I,scene:o,camera:l,groups:m.groups}}self.criarCristal=Sh;if(typeof document>"u"){let i,e;async function t(n){if(e=n.canvas,!e.getContext("webgl2",{alpha:!1,antialias:!1})){postMessage("video");return}e.addEventListener("webglcontextlost",()=>postMessage("video"));let s=new FontFace("CristalCard","url(destaque.woff2)",{weight:"800",display:"swap"});self.fonteCristal=s.load().then(l=>self.fonts.add(l));let r=["cristal","piso"].map(async l=>{let c=await fetch(l+".webp",{priority:"low"});if(!c.ok)throw Error("Textura indispon\xEDvel");return createImageBitmap(await c.blob(),{imageOrientation:"flipY",colorSpaceConversion:"none"})}),[a,o]=await Promise.all([...r,self.fonteCristal]);i=await Sh(e,[a,o],n.width,n.tag),i.draw(0),postMessage("pronto")}self.onmessage=({data:n})=>{n.canvas?t(n).catch(()=>postMessage("direto")):i&&(i.size(n.width,n.tag),i.draw(n.pose),postMessage("exibido"))}}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

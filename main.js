/*
Note Galaxy — bundled by esbuild.
Source: src/. Do not edit main.js by hand.
*/
var po=Object.defineProperty;var du=Object.getOwnPropertyDescriptor;var fu=Object.getOwnPropertyNames;var pu=Object.prototype.hasOwnProperty;var mu=(n,e)=>{for(var t in e)po(n,t,{get:e[t],enumerable:!0})},gu=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of fu(e))!pu.call(n,s)&&s!==t&&po(n,s,{get:()=>e[s],enumerable:!(i=du(e,s))||i.enumerable});return n};var vu=n=>gu(po({},"__esModule",{value:!0}),n);var Ev={};mu(Ev,{default:()=>uo});module.exports=vu(Ev);var lu=require("obsidian");var gn=require("obsidian");var hl="170",un={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},dn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},yu=0,Yl=1,_u=2;var rh=1,xu=2,vi=3,Hi=0,Nt=1,Tt=2,li=0,kn=1,at=2,$l=3,Zl=4,bu=5,tn=100,Mu=101,Su=102,Tu=103,Eu=104,wu=200,Au=201,Cu=202,Ru=203,qo=204,Xo=205,Du=206,Pu=207,Lu=208,Iu=209,Nu=210,Fu=211,Uu=212,Ou=213,Bu=214,Yo=0,$o=1,Zo=2,Vn=3,jo=4,Jo=5,Ko=6,Qo=7,oh=0,ku=1,zu=2,zi=0,ul=1,dl=2,fl=3,Ps=4,Hu=5,pl=6,ml=7;var ah=300,Wn=301,qn=302,ea=303,ta=304,Wr=306,ia=1e3,sn=1001,na=1002,zt=1003,Gu=1004;var ks=1005;var oi=1006,mo=1007;var rn=1008;var bi=1009,lh=1010,ch=1011,Ss=1012,gl=1013,on=1014,ai=1015,ii=1016,vl=1017,yl=1018,Xn=1020,hh=35902,uh=1021,dh=1022,Qt=1023,fh=1024,ph=1025,zn=1026,Yn=1027,_l=1028,xl=1029,mh=1030,bl=1031;var Ml=1033,mr=33776,gr=33777,vr=33778,yr=33779,sa=35840,ra=35841,oa=35842,aa=35843,la=36196,ca=37492,ha=37496,ua=37808,da=37809,fa=37810,pa=37811,ma=37812,ga=37813,va=37814,ya=37815,_a=37816,xa=37817,ba=37818,Ma=37819,Sa=37820,Ta=37821,_r=36492,Ea=36494,wa=36495,gh=36283,Aa=36284,Ca=36285,Ra=36286;var xr=2300,Da=2301,go=2302,jl=2400,Jl=2401,Kl=2402;var Vu=3200,Wu=3201;var qu=0,Xu=1,Bi="",vt="srgb",Qn="srgb-linear",qr="linear",$e="srgb";var _n=7680;var Ql=519,Yu=512,$u=513,Zu=514,vh=515,ju=516,Ju=517,Ku=518,Qu=519,Pa=35044,fn=35048;var ec="300 es",yi=2e3,br=2001,Mi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},wt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],tc=1234567,xs=Math.PI/180,Ts=180/Math.PI;function _i(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(wt[n&255]+wt[n>>8&255]+wt[n>>16&255]+wt[n>>24&255]+"-"+wt[e&255]+wt[e>>8&255]+"-"+wt[e>>16&15|64]+wt[e>>24&255]+"-"+wt[t&63|128]+wt[t>>8&255]+"-"+wt[t>>16&255]+wt[t>>24&255]+wt[i&255]+wt[i>>8&255]+wt[i>>16&255]+wt[i>>24&255]).toLowerCase()}function Ct(n,e,t){return Math.max(e,Math.min(t,n))}function Sl(n,e){return(n%e+e)%e}function ed(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function td(n,e,t){return n!==e?(t-n)/(e-n):0}function bs(n,e,t){return(1-t)*n+t*e}function id(n,e,t,i){return bs(n,e,1-Math.exp(-t*i))}function nd(n,e=1){return e-Math.abs(Sl(n,e*2)-e)}function sd(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function rd(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function od(n,e){return n+Math.floor(Math.random()*(e-n+1))}function ad(n,e){return n+Math.random()*(e-n)}function ld(n){return n*(.5-Math.random())}function cd(n){n!==void 0&&(tc=n);let e=tc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function hd(n){return n*xs}function ud(n){return n*Ts}function dd(n){return(n&n-1)===0&&n!==0}function fd(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function pd(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function md(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),h=o((e+i)/2),u=r((e-i)/2),f=o((e-i)/2),p=r((i-e)/2),g=o((i-e)/2);switch(s){case"XYX":n.set(a*h,l*u,l*f,a*c);break;case"YZY":n.set(l*f,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*f,a*h,a*c);break;case"XZX":n.set(a*h,l*g,l*p,a*c);break;case"YXY":n.set(l*p,a*h,l*g,a*c);break;case"ZYZ":n.set(l*g,l*p,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Kt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function je(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var yh={DEG2RAD:xs,RAD2DEG:Ts,generateUUID:_i,clamp:Ct,euclideanModulo:Sl,mapLinear:ed,inverseLerp:td,lerp:bs,damp:id,pingpong:nd,smoothstep:sd,smootherstep:rd,randInt:od,randFloat:ad,randFloatSpread:ld,seededRandom:cd,degToRad:hd,radToDeg:ud,isPowerOfTwo:dd,ceilPowerOfTwo:fd,floorPowerOfTwo:pd,setQuaternionFromProperEuler:md,normalize:je,denormalize:Kt},he=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ie=class n{constructor(e,t,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],p=i[5],g=i[8],v=s[0],m=s[3],d=s[6],T=s[1],S=s[4],_=s[7],C=s[2],E=s[5],A=s[8];return r[0]=o*v+a*T+l*C,r[3]=o*m+a*S+l*E,r[6]=o*d+a*_+l*A,r[1]=c*v+h*T+u*C,r[4]=c*m+h*S+u*E,r[7]=c*d+h*_+u*A,r[2]=f*v+p*T+g*C,r[5]=f*m+p*S+g*E,r[8]=f*d+p*_+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,p=c*r-o*l,g=t*u+i*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=u*v,e[1]=(s*c-h*i)*v,e[2]=(a*i-s*o)*v,e[3]=f*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=p*v,e[7]=(i*l-c*t)*v,e[8]=(o*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(vo.makeScale(e,t)),this}rotate(e){return this.premultiply(vo.makeRotation(-e)),this}translate(e,t){return this.premultiply(vo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},vo=new Ie;function _h(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Mr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function gd(){let n=Mr("canvas");return n.style.display="block",n}var ic={};function ys(n){n in ic||(ic[n]=!0,console.warn(n))}function vd(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function yd(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function _d(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Be={enabled:!0,workingColorSpace:Qn,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===$e&&(n.r=xi(n.r),n.g=xi(n.g),n.b=xi(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===$e&&(n.r=Hn(n.r),n.g=Hn(n.g),n.b=Hn(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Bi?qr:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function xi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Hn(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var nc=[.64,.33,.3,.6,.15,.06],sc=[.2126,.7152,.0722],rc=[.3127,.329],oc=new Ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ac=new Ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Be.define({[Qn]:{primaries:nc,whitePoint:rc,transfer:qr,toXYZ:oc,fromXYZ:ac,luminanceCoefficients:sc,workingColorSpaceConfig:{unpackColorSpace:vt},outputColorSpaceConfig:{drawingBufferColorSpace:vt}},[vt]:{primaries:nc,whitePoint:rc,transfer:$e,toXYZ:oc,fromXYZ:ac,luminanceCoefficients:sc,outputColorSpaceConfig:{drawingBufferColorSpace:vt}}});var xn,La=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{xn===void 0&&(xn=Mr("canvas")),xn.width=e.width,xn.height=e.height;let i=xn.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=xn}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=Mr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=xi(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(xi(t[i]/255)*255):t[i]=xi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},xd=0,Sr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:xd++}),this.uuid=_i(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(yo(s[o].image)):r.push(yo(s[o]))}else r=yo(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function yo(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?La.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var bd=0,Ft=class n extends Mi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=sn,s=sn,r=oi,o=rn,a=Qt,l=bi,c=n.DEFAULT_ANISOTROPY,h=Bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bd++}),this.uuid=_i(),this.name="",this.source=new Sr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ie,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ah)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ia:e.x=e.x-Math.floor(e.x);break;case sn:e.x=e.x<0?0:1;break;case na:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ia:e.y=e.y-Math.floor(e.y);break;case sn:e.y=e.y<0?0:1;break;case na:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ft.DEFAULT_IMAGE=null;Ft.DEFAULT_MAPPING=ah;Ft.DEFAULT_ANISOTROPY=1;var dt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],g=l[9],v=l[2],m=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,_=(p+1)/2,C=(d+1)/2,E=(h+f)/4,A=(u+v)/4,D=(g+m)/4;return S>_&&S>C?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=E/i,r=A/i):_>C?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=E/s,r=D/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=A/r,s=D/r),this.set(i,s,r,t),this}let T=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(T)<.001&&(T=1),this.x=(m-g)/T,this.y=(u-v)/T,this.z=(f-h)/T,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ia=class extends Mi{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:oi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Ft(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Sr(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Lt=class extends Ia{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Tr=class extends Ft{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=zt,this.minFilter=zt,this.wrapR=sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Na=class extends Ft{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=zt,this.minFilter=zt,this.wrapR=sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ei=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],p=r[o+1],g=r[o+2],v=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=v;return}if(u!==v||l!==f||c!==p||h!==g){let m=1-a,d=l*f+c*p+h*g+u*v,T=d>=0?1:-1,S=1-d*d;if(S>Number.EPSILON){let C=Math.sqrt(S),E=Math.atan2(C,d*T);m=Math.sin(m*E)/C,a=Math.sin(a*E)/C}let _=a*T;if(l=l*m+f*_,c=c*m+p*_,h=h*m+g*_,u=u*m+v*_,m===1-a){let C=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=C,c*=C,h*=C,u*=C}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],f=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*p-c*f,e[t+1]=l*g+h*f+c*u-a*p,e[t+2]=c*g+h*p+a*f-l*u,e[t+3]=h*g-a*u-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),f=l(i/2),p=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"YXZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"ZXY":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"ZYX":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"YZX":this._x=f*h*u+c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u-f*p*g;break;case"XZY":this._x=f*h*u-c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=i+a+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(i>a&&i>u){let p=2*Math.sqrt(1+i-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-i-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ct(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*i+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(lc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(lc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return _o.copy(this).projectOnVector(e),this.sub(_o)}reflect(e){return this.sub(_o.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_o=new L,lc=new ei,Si=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint($t.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint($t.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=$t.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,$t):$t.fromBufferAttribute(r,o),$t.applyMatrix4(e.matrixWorld),this.expandByPoint($t);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),zs.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),zs.copy(i.boundingBox)),zs.applyMatrix4(e.matrixWorld),this.union(zs)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,$t),$t.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ls),Hs.subVectors(this.max,ls),bn.subVectors(e.a,ls),Mn.subVectors(e.b,ls),Sn.subVectors(e.c,ls),Li.subVectors(Mn,bn),Ii.subVectors(Sn,Mn),$i.subVectors(bn,Sn);let t=[0,-Li.z,Li.y,0,-Ii.z,Ii.y,0,-$i.z,$i.y,Li.z,0,-Li.x,Ii.z,0,-Ii.x,$i.z,0,-$i.x,-Li.y,Li.x,0,-Ii.y,Ii.x,0,-$i.y,$i.x,0];return!xo(t,bn,Mn,Sn,Hs)||(t=[1,0,0,0,1,0,0,0,1],!xo(t,bn,Mn,Sn,Hs))?!1:(Gs.crossVectors(Li,Ii),t=[Gs.x,Gs.y,Gs.z],xo(t,bn,Mn,Sn,Hs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,$t).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize($t).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(di),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},di=[new L,new L,new L,new L,new L,new L,new L,new L],$t=new L,zs=new Si,bn=new L,Mn=new L,Sn=new L,Li=new L,Ii=new L,$i=new L,ls=new L,Hs=new L,Gs=new L,Zi=new L;function xo(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Zi.fromArray(n,r);let a=s.x*Math.abs(Zi.x)+s.y*Math.abs(Zi.y)+s.z*Math.abs(Zi.z),l=e.dot(Zi),c=t.dot(Zi),h=i.dot(Zi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Md=new Si,cs=new L,bo=new L,Ti=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Md.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;cs.subVectors(e,this.center);let t=cs.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(cs,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(bo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(cs.copy(e.center).add(bo)),this.expandByPoint(cs.copy(e.center).sub(bo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},fi=new L,Mo=new L,Vs=new L,Ni=new L,So=new L,Ws=new L,To=new L,Gi=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fi.copy(this.origin).addScaledVector(this.direction,t),fi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Mo.copy(e).add(t).multiplyScalar(.5),Vs.copy(t).sub(e).normalize(),Ni.copy(this.origin).sub(Mo);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Vs),a=Ni.dot(this.direction),l=-Ni.dot(Vs),c=Ni.lengthSq(),h=Math.abs(1-o*o),u,f,p,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let v=1/h;u*=v,f*=v,p=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Mo).addScaledVector(Vs,f),p}intersectSphere(e,t){fi.subVectors(e.center,this.origin);let i=fi.dot(this.direction),s=fi.dot(fi)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,fi)!==null}intersectTriangle(e,t,i,s,r){So.subVectors(t,e),Ws.subVectors(i,e),To.crossVectors(So,Ws);let o=this.direction.dot(To),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ni.subVectors(this.origin,e);let l=a*this.direction.dot(Ws.crossVectors(Ni,Ws));if(l<0)return null;let c=a*this.direction.dot(So.cross(Ni));if(c<0||l+c>o)return null;let h=-a*Ni.dot(To);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},it=class n{constructor(e,t,i,s,r,o,a,l,c,h,u,f,p,g,v,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,u,f,p,g,v,m)}set(e,t,i,s,r,o,a,l,c,h,u,f,p,g,v,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=g,d[11]=v,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Tn.setFromMatrixColumn(e,0).length(),r=1/Tn.setFromMatrixColumn(e,1).length(),o=1/Tn.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,p=o*u,g=a*h,v=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+g*c,t[5]=f-v*c,t[9]=-a*l,t[2]=v-f*c,t[6]=g+p*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,p=l*u,g=c*h,v=c*u;t[0]=f+v*a,t[4]=g*a-p,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=p*a-g,t[6]=v+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,p=l*u,g=c*h,v=c*u;t[0]=f-v*a,t[4]=-o*u,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*h,t[9]=v-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,p=o*u,g=a*h,v=a*u;t[0]=l*h,t[4]=g*c-p,t[8]=f*c+v,t[1]=l*u,t[5]=v*c+f,t[9]=p*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,p=o*c,g=a*l,v=a*c;t[0]=l*h,t[4]=v-f*u,t[8]=g*u+p,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=p*u+g,t[10]=f-v*u}else if(e.order==="XZY"){let f=o*l,p=o*c,g=a*l,v=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+v,t[5]=o*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=a*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Sd,e,Td)}lookAt(e,t,i){let s=this.elements;return Bt.subVectors(e,t),Bt.lengthSq()===0&&(Bt.z=1),Bt.normalize(),Fi.crossVectors(i,Bt),Fi.lengthSq()===0&&(Math.abs(i.z)===1?Bt.x+=1e-4:Bt.z+=1e-4,Bt.normalize(),Fi.crossVectors(i,Bt)),Fi.normalize(),qs.crossVectors(Bt,Fi),s[0]=Fi.x,s[4]=qs.x,s[8]=Bt.x,s[1]=Fi.y,s[5]=qs.y,s[9]=Bt.y,s[2]=Fi.z,s[6]=qs.z,s[10]=Bt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],p=i[13],g=i[2],v=i[6],m=i[10],d=i[14],T=i[3],S=i[7],_=i[11],C=i[15],E=s[0],A=s[4],D=s[8],b=s[12],y=s[1],R=s[5],P=s[9],I=s[13],B=s[2],W=s[6],k=s[10],$=s[14],V=s[3],te=s[7],ie=s[11],ue=s[15];return r[0]=o*E+a*y+l*B+c*V,r[4]=o*A+a*R+l*W+c*te,r[8]=o*D+a*P+l*k+c*ie,r[12]=o*b+a*I+l*$+c*ue,r[1]=h*E+u*y+f*B+p*V,r[5]=h*A+u*R+f*W+p*te,r[9]=h*D+u*P+f*k+p*ie,r[13]=h*b+u*I+f*$+p*ue,r[2]=g*E+v*y+m*B+d*V,r[6]=g*A+v*R+m*W+d*te,r[10]=g*D+v*P+m*k+d*ie,r[14]=g*b+v*I+m*$+d*ue,r[3]=T*E+S*y+_*B+C*V,r[7]=T*A+S*R+_*W+C*te,r[11]=T*D+S*P+_*k+C*ie,r[15]=T*b+S*I+_*$+C*ue,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],p=e[14],g=e[3],v=e[7],m=e[11],d=e[15];return g*(+r*l*u-s*c*u-r*a*f+i*c*f+s*a*p-i*l*p)+v*(+t*l*p-t*c*f+r*o*f-s*o*p+s*c*h-r*l*h)+m*(+t*c*u-t*a*p-r*o*u+i*o*p+r*a*h-i*c*h)+d*(-s*a*h-t*l*u+t*a*f+s*o*u-i*o*f+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],p=e[11],g=e[12],v=e[13],m=e[14],d=e[15],T=u*m*c-v*f*c+v*l*p-a*m*p-u*l*d+a*f*d,S=g*f*c-h*m*c-g*l*p+o*m*p+h*l*d-o*f*d,_=h*v*c-g*u*c+g*a*p-o*v*p-h*a*d+o*u*d,C=g*u*l-h*v*l-g*a*f+o*v*f+h*a*m-o*u*m,E=t*T+i*S+s*_+r*C;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/E;return e[0]=T*A,e[1]=(v*f*r-u*m*r-v*s*p+i*m*p+u*s*d-i*f*d)*A,e[2]=(a*m*r-v*l*r+v*s*c-i*m*c-a*s*d+i*l*d)*A,e[3]=(u*l*r-a*f*r-u*s*c+i*f*c+a*s*p-i*l*p)*A,e[4]=S*A,e[5]=(h*m*r-g*f*r+g*s*p-t*m*p-h*s*d+t*f*d)*A,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*d-t*l*d)*A,e[7]=(o*f*r-h*l*r+h*s*c-t*f*c-o*s*p+t*l*p)*A,e[8]=_*A,e[9]=(g*u*r-h*v*r-g*i*p+t*v*p+h*i*d-t*u*d)*A,e[10]=(o*v*r-g*a*r+g*i*c-t*v*c-o*i*d+t*a*d)*A,e[11]=(h*a*r-o*u*r-h*i*c+t*u*c+o*i*p-t*a*p)*A,e[12]=C*A,e[13]=(h*v*s-g*u*s+g*i*f-t*v*f-h*i*m+t*u*m)*A,e[14]=(g*a*s-o*v*s-g*i*l+t*v*l+o*i*m-t*a*m)*A,e[15]=(o*u*s-h*a*s+h*i*l-t*u*l-o*i*f+t*a*f)*A,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,p=r*h,g=r*u,v=o*h,m=o*u,d=a*u,T=l*c,S=l*h,_=l*u,C=i.x,E=i.y,A=i.z;return s[0]=(1-(v+d))*C,s[1]=(p+_)*C,s[2]=(g-S)*C,s[3]=0,s[4]=(p-_)*E,s[5]=(1-(f+d))*E,s[6]=(m+T)*E,s[7]=0,s[8]=(g+S)*A,s[9]=(m-T)*A,s[10]=(1-(f+v))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Tn.set(s[0],s[1],s[2]).length(),o=Tn.set(s[4],s[5],s[6]).length(),a=Tn.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Zt.copy(this);let c=1/r,h=1/o,u=1/a;return Zt.elements[0]*=c,Zt.elements[1]*=c,Zt.elements[2]*=c,Zt.elements[4]*=h,Zt.elements[5]*=h,Zt.elements[6]*=h,Zt.elements[8]*=u,Zt.elements[9]*=u,Zt.elements[10]*=u,t.setFromRotationMatrix(Zt),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=yi){let l=this.elements,c=2*r/(t-e),h=2*r/(i-s),u=(t+e)/(t-e),f=(i+s)/(i-s),p,g;if(a===yi)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===br)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=yi){let l=this.elements,c=1/(t-e),h=1/(i-s),u=1/(o-r),f=(t+e)*c,p=(i+s)*h,g,v;if(a===yi)g=(o+r)*u,v=-2*u;else if(a===br)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Tn=new L,Zt=new it,Sd=new L(0,0,0),Td=new L(1,1,1),Fi=new L,qs=new L,Bt=new L,cc=new it,hc=new ei,Ei=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ct(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ct(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ct(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return cc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(cc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return hc.setFromEuler(this),this.setFromQuaternion(hc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ei.DEFAULT_ORDER="XYZ";var Es=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ed=0,uc=new L,En=new ei,pi=new it,Xs=new L,hs=new L,wd=new L,Ad=new ei,dc=new L(1,0,0),fc=new L(0,1,0),pc=new L(0,0,1),mc={type:"added"},Cd={type:"removed"},wn={type:"childadded",child:null},Eo={type:"childremoved",child:null},ft=class n extends Mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ed++}),this.uuid=_i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new L,t=new Ei,i=new ei,s=new L(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new it},normalMatrix:{value:new Ie}}),this.matrix=new it,this.matrixWorld=new it,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Es,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return En.setFromAxisAngle(e,t),this.quaternion.multiply(En),this}rotateOnWorldAxis(e,t){return En.setFromAxisAngle(e,t),this.quaternion.premultiply(En),this}rotateX(e){return this.rotateOnAxis(dc,e)}rotateY(e){return this.rotateOnAxis(fc,e)}rotateZ(e){return this.rotateOnAxis(pc,e)}translateOnAxis(e,t){return uc.copy(e).applyQuaternion(this.quaternion),this.position.add(uc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(dc,e)}translateY(e){return this.translateOnAxis(fc,e)}translateZ(e){return this.translateOnAxis(pc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Xs.copy(e):Xs.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),hs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pi.lookAt(hs,Xs,this.up):pi.lookAt(Xs,hs,this.up),this.quaternion.setFromRotationMatrix(pi),s&&(pi.extractRotation(s.matrixWorld),En.setFromRotationMatrix(pi),this.quaternion.premultiply(En.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(mc),wn.child=e,this.dispatchEvent(wn),wn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Cd),Eo.child=e,this.dispatchEvent(Eo),Eo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(mc),wn.child=e,this.dispatchEvent(wn),wn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hs,e,wd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hs,Ad,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};ft.DEFAULT_UP=new L(0,1,0);ft.DEFAULT_MATRIX_AUTO_UPDATE=!0;ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var jt=new L,mi=new L,wo=new L,gi=new L,An=new L,Cn=new L,gc=new L,Ao=new L,Co=new L,Ro=new L,Do=new dt,Po=new dt,Lo=new dt,ki=class n{constructor(e=new L,t=new L,i=new L){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),jt.subVectors(e,t),s.cross(jt);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){jt.subVectors(s,t),mi.subVectors(i,t),wo.subVectors(e,t);let o=jt.dot(jt),a=jt.dot(mi),l=jt.dot(wo),c=mi.dot(mi),h=mi.dot(wo),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-p-g,g,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,gi)===null?!1:gi.x>=0&&gi.y>=0&&gi.x+gi.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,gi.x),l.addScaledVector(o,gi.y),l.addScaledVector(a,gi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return Do.setScalar(0),Po.setScalar(0),Lo.setScalar(0),Do.fromBufferAttribute(e,t),Po.fromBufferAttribute(e,i),Lo.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Do,r.x),o.addScaledVector(Po,r.y),o.addScaledVector(Lo,r.z),o}static isFrontFacing(e,t,i,s){return jt.subVectors(i,t),mi.subVectors(e,t),jt.cross(mi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return jt.subVectors(this.c,this.b),mi.subVectors(this.a,this.b),jt.cross(mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;An.subVectors(s,i),Cn.subVectors(r,i),Ao.subVectors(e,i);let l=An.dot(Ao),c=Cn.dot(Ao);if(l<=0&&c<=0)return t.copy(i);Co.subVectors(e,s);let h=An.dot(Co),u=Cn.dot(Co);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(i).addScaledVector(An,o);Ro.subVectors(e,r);let p=An.dot(Ro),g=Cn.dot(Ro);if(g>=0&&p<=g)return t.copy(r);let v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(Cn,a);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return gc.subVectors(r,s),a=(u-h)/(u-h+(p-g)),t.copy(s).addScaledVector(gc,a);let d=1/(m+v+f);return o=v*d,a=f*d,t.copy(i).addScaledVector(An,o).addScaledVector(Cn,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},xh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},Ys={h:0,s:0,l:0};function Io(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var _e=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Be.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=Be.workingColorSpace){return this.r=e,this.g=t,this.b=i,Be.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=Be.workingColorSpace){if(e=Sl(e,1),t=Ct(t,0,1),i=Ct(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Io(o,r,e+1/3),this.g=Io(o,r,e),this.b=Io(o,r,e-1/3)}return Be.toWorkingColorSpace(this,s),this}setStyle(e,t=vt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vt){let i=xh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xi(e.r),this.g=xi(e.g),this.b=xi(e.b),this}copyLinearToSRGB(e){return this.r=Hn(e.r),this.g=Hn(e.g),this.b=Hn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vt){return Be.fromWorkingColorSpace(At.copy(this),e),Math.round(Ct(At.r*255,0,255))*65536+Math.round(Ct(At.g*255,0,255))*256+Math.round(Ct(At.b*255,0,255))}getHexString(e=vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Be.workingColorSpace){Be.fromWorkingColorSpace(At.copy(this),t);let i=At.r,s=At.g,r=At.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Be.workingColorSpace){return Be.fromWorkingColorSpace(At.copy(this),t),e.r=At.r,e.g=At.g,e.b=At.b,e}getStyle(e=vt){Be.fromWorkingColorSpace(At.copy(this),e);let t=At.r,i=At.g,s=At.b;return e!==vt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ui),this.setHSL(Ui.h+e,Ui.s+t,Ui.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ui),e.getHSL(Ys);let i=bs(Ui.h,Ys.h,t),s=bs(Ui.s,Ys.s,t),r=bs(Ui.l,Ys.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},At=new _e;_e.NAMES=xh;var Rd=0,wi=class extends Mi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=_i(),this.name="",this.blending=kn,this.side=Hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qo,this.blendDst=Xo,this.blendEquation=tn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _e(0,0,0),this.blendAlpha=0,this.depthFunc=Vn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ql,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_n,this.stencilZFail=_n,this.stencilZPass=_n,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==kn&&(i.blending=this.blending),this.side!==Hi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==qo&&(i.blendSrc=this.blendSrc),this.blendDst!==Xo&&(i.blendDst=this.blendDst),this.blendEquation!==tn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Vn&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ql&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==_n&&(i.stencilFail=this.stencilFail),this.stencilZFail!==_n&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==_n&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},_t=class extends wi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ei,this.combine=oh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var mt=new L,$s=new he,yt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Pa,this.updateRanges=[],this.gpuType=ai,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)$s.fromBufferAttribute(this,t),$s.applyMatrix3(e),this.setXY(t,$s.x,$s.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)mt.fromBufferAttribute(this,t),mt.applyMatrix3(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)mt.fromBufferAttribute(this,t),mt.applyMatrix4(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)mt.fromBufferAttribute(this,t),mt.applyNormalMatrix(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)mt.fromBufferAttribute(this,t),mt.transformDirection(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Kt(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=je(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Kt(t,this.array)),t}setX(e,t){return this.normalized&&(t=je(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Kt(t,this.array)),t}setY(e,t){return this.normalized&&(t=je(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Kt(t,this.array)),t}setZ(e,t){return this.normalized&&(t=je(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Kt(t,this.array)),t}setW(e,t){return this.normalized&&(t=je(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=je(t,this.array),i=je(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=je(t,this.array),i=je(i,this.array),s=je(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=je(t,this.array),i=je(i,this.array),s=je(s,this.array),r=je(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Pa&&(e.usage=this.usage),e}};var Er=class extends yt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var wr=class extends yt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Je=class extends yt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Dd=0,Wt=new it,No=new ft,Rn=new L,kt=new Si,us=new Si,St=new L,pt=class n extends Mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=_i(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(_h(e)?wr:Er)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ie().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Wt.makeRotationFromQuaternion(e),this.applyMatrix4(Wt),this}rotateX(e){return Wt.makeRotationX(e),this.applyMatrix4(Wt),this}rotateY(e){return Wt.makeRotationY(e),this.applyMatrix4(Wt),this}rotateZ(e){return Wt.makeRotationZ(e),this.applyMatrix4(Wt),this}translate(e,t,i){return Wt.makeTranslation(e,t,i),this.applyMatrix4(Wt),this}scale(e,t,i){return Wt.makeScale(e,t,i),this.applyMatrix4(Wt),this}lookAt(e){return No.lookAt(e),No.updateMatrix(),this.applyMatrix4(No.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rn).negate(),this.translate(Rn.x,Rn.y,Rn.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Je(i,3))}else{for(let i=0,s=t.count;i<s;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Si);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];kt.setFromBufferAttribute(r),this.morphTargetsRelative?(St.addVectors(this.boundingBox.min,kt.min),this.boundingBox.expandByPoint(St),St.addVectors(this.boundingBox.max,kt.max),this.boundingBox.expandByPoint(St)):(this.boundingBox.expandByPoint(kt.min),this.boundingBox.expandByPoint(kt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ti);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let i=this.boundingSphere.center;if(kt.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];us.setFromBufferAttribute(a),this.morphTargetsRelative?(St.addVectors(kt.min,us.min),kt.expandByPoint(St),St.addVectors(kt.max,us.max),kt.expandByPoint(St)):(kt.expandByPoint(us.min),kt.expandByPoint(us.max))}kt.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)St.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(St));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)St.fromBufferAttribute(a,c),l&&(Rn.fromBufferAttribute(e,c),St.add(Rn)),s=Math.max(s,i.distanceToSquared(St))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new yt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let D=0;D<i.count;D++)a[D]=new L,l[D]=new L;let c=new L,h=new L,u=new L,f=new he,p=new he,g=new he,v=new L,m=new L;function d(D,b,y){c.fromBufferAttribute(i,D),h.fromBufferAttribute(i,b),u.fromBufferAttribute(i,y),f.fromBufferAttribute(r,D),p.fromBufferAttribute(r,b),g.fromBufferAttribute(r,y),h.sub(c),u.sub(c),p.sub(f),g.sub(f);let R=1/(p.x*g.y-g.x*p.y);isFinite(R)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(R),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(R),a[D].add(v),a[b].add(v),a[y].add(v),l[D].add(m),l[b].add(m),l[y].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let D=0,b=T.length;D<b;++D){let y=T[D],R=y.start,P=y.count;for(let I=R,B=R+P;I<B;I+=3)d(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let S=new L,_=new L,C=new L,E=new L;function A(D){C.fromBufferAttribute(s,D),E.copy(C);let b=a[D];S.copy(b),S.sub(C.multiplyScalar(C.dot(b))).normalize(),_.crossVectors(E,b);let R=_.dot(l[D])<0?-1:1;o.setXYZW(D,S.x,S.y,S.z,R)}for(let D=0,b=T.length;D<b;++D){let y=T[D],R=y.start,P=y.count;for(let I=R,B=R+P;I<B;I+=3)A(e.getX(I+0)),A(e.getX(I+1)),A(e.getX(I+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new yt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let s=new L,r=new L,o=new L,a=new L,l=new L,c=new L,h=new L,u=new L;if(e)for(let f=0,p=e.count;f<p;f+=3){let g=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)St.fromBufferAttribute(e,t),St.normalize(),e.setXYZ(t,St.x,St.y,St.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),p=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?p=l[v]*a.data.stride+a.offset:p=l[v]*h;for(let d=0;d<h;d++)f[g++]=c[p++]}return new yt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=e(f,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},vc=new it,ji=new Gi,Zs=new Ti,yc=new L,js=new L,Js=new L,Ks=new L,Fo=new L,Qs=new L,_c=new L,er=new L,tt=class extends ft{constructor(e=new pt,t=new _t){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Qs.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Fo.fromBufferAttribute(u,e),o?Qs.addScaledVector(Fo,h):Qs.addScaledVector(Fo.sub(t),h))}t.add(Qs)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Zs.copy(i.boundingSphere),Zs.applyMatrix4(r),ji.copy(e.ray).recast(e.near),!(Zs.containsPoint(ji.origin)===!1&&(ji.intersectSphere(Zs,yc)===null||ji.origin.distanceToSquared(yc)>(e.far-e.near)**2))&&(vc.copy(r).invert(),ji.copy(e.ray).applyMatrix4(vc),!(i.boundingBox!==null&&ji.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ji)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let m=f[g],d=o[m.materialIndex],T=Math.max(m.start,p.start),S=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let _=T,C=S;_<C;_+=3){let E=a.getX(_),A=a.getX(_+1),D=a.getX(_+2);s=tr(this,d,e,i,c,h,u,E,A,D),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let m=g,d=v;m<d;m+=3){let T=a.getX(m),S=a.getX(m+1),_=a.getX(m+2);s=tr(this,o,e,i,c,h,u,T,S,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let m=f[g],d=o[m.materialIndex],T=Math.max(m.start,p.start),S=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let _=T,C=S;_<C;_+=3){let E=_,A=_+1,D=_+2;s=tr(this,d,e,i,c,h,u,E,A,D),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=g,d=v;m<d;m+=3){let T=m,S=m+1,_=m+2;s=tr(this,o,e,i,c,h,u,T,S,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Pd(n,e,t,i,s,r,o,a){let l;if(e.side===Nt?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===Hi,a),l===null)return null;er.copy(a),er.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(er);return c<t.near||c>t.far?null:{distance:c,point:er.clone(),object:n}}function tr(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,js),n.getVertexPosition(l,Js),n.getVertexPosition(c,Ks);let h=Pd(n,e,t,i,js,Js,Ks,_c);if(h){let u=new L;ki.getBarycoord(_c,js,Js,Ks,u),s&&(h.uv=ki.getInterpolatedAttribute(s,a,l,c,u,new he)),r&&(h.uv1=ki.getInterpolatedAttribute(r,a,l,c,u,new he)),o&&(h.normal=ki.getInterpolatedAttribute(o,a,l,c,u,new L),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new L,materialIndex:0};ki.getNormal(js,Js,Ks,f.normal),h.face=f,h.barycoord=u}return h}var ws=class n extends pt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,p=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Je(c,3)),this.setAttribute("normal",new Je(h,3)),this.setAttribute("uv",new Je(u,2));function g(v,m,d,T,S,_,C,E,A,D,b){let y=_/A,R=C/D,P=_/2,I=C/2,B=E/2,W=A+1,k=D+1,$=0,V=0,te=new L;for(let ie=0;ie<k;ie++){let ue=ie*R-I;for(let Re=0;Re<W;Re++){let Ge=Re*y-P;te[v]=Ge*T,te[m]=ue*S,te[d]=B,c.push(te.x,te.y,te.z),te[v]=0,te[m]=0,te[d]=E>0?1:-1,h.push(te.x,te.y,te.z),u.push(Re/A),u.push(1-ie/D),$+=1}}for(let ie=0;ie<D;ie++)for(let ue=0;ue<A;ue++){let Re=f+ue+W*ie,Ge=f+ue+W*(ie+1),X=f+(ue+1)+W*(ie+1),K=f+(ue+1)+W*ie;l.push(Re,Ge,K),l.push(Ge,X,K),V+=6}a.addGroup(p,V,b),p+=V,f+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function $n(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Dt(n){let e={};for(let t=0;t<n.length;t++){let i=$n(n[t]);for(let s in i)e[s]=i[s]}return e}function Ld(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function bh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Be.workingColorSpace}var qi={clone:$n,merge:Dt},Id=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Nd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,lt=class extends wi{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Id,this.fragmentShader=Nd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=$n(e.uniforms),this.uniformsGroups=Ld(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Ar=class extends ft{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new it,this.projectionMatrix=new it,this.projectionMatrixInverse=new it,this.coordinateSystem=yi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Oi=new L,xc=new he,bc=new he,Pt=class extends Ar{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ts*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(xs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ts*2*Math.atan(Math.tan(xs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Oi.x,Oi.y).multiplyScalar(-e/Oi.z),Oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Oi.x,Oi.y).multiplyScalar(-e/Oi.z)}getViewSize(e,t){return this.getViewBounds(e,xc,bc),t.subVectors(bc,xc)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(xs*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Dn=-90,Pn=1,Fa=class extends ft{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Pt(Dn,Pn,e,t);s.layers=this.layers,this.add(s);let r=new Pt(Dn,Pn,e,t);r.layers=this.layers,this.add(r);let o=new Pt(Dn,Pn,e,t);o.layers=this.layers,this.add(o);let a=new Pt(Dn,Pn,e,t);a.layers=this.layers,this.add(a);let l=new Pt(Dn,Pn,e,t);l.layers=this.layers,this.add(l);let c=new Pt(Dn,Pn,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===yi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===br)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,f,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Cr=class extends Ft{constructor(e,t,i,s,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Wn,super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ua=class extends Lt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Cr(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:oi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ws(5,5,5),r=new lt({name:"CubemapFromEquirect",uniforms:$n(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Nt,blending:li});r.uniforms.tEquirect.value=t;let o=new tt(s,r),a=t.minFilter;return t.minFilter===rn&&(t.minFilter=oi),new Fa(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Uo=new L,Fd=new L,Ud=new Ie,Jt=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Uo.subVectors(i,t).cross(Fd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Uo),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Ud.getNormalMatrix(e),s=this.coplanarPoint(Uo).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ji=new Ti,ir=new L,Rr=class{constructor(e=new Jt,t=new Jt,i=new Jt,s=new Jt,r=new Jt,o=new Jt){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=yi){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],p=s[8],g=s[9],v=s[10],m=s[11],d=s[12],T=s[13],S=s[14],_=s[15];if(i[0].setComponents(l-r,f-c,m-p,_-d).normalize(),i[1].setComponents(l+r,f+c,m+p,_+d).normalize(),i[2].setComponents(l+o,f+h,m+g,_+T).normalize(),i[3].setComponents(l-o,f-h,m-g,_-T).normalize(),i[4].setComponents(l-a,f-u,m-v,_-S).normalize(),t===yi)i[5].setComponents(l+a,f+u,m+v,_+S).normalize();else if(t===br)i[5].setComponents(a,u,v,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ji.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ji.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ji)}intersectsSprite(e){return Ji.center.set(0,0,0),Ji.radius=.7071067811865476,Ji.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ji)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(ir.x=s.normal.x>0?e.max.x:e.min.x,ir.y=s.normal.y>0?e.max.y:e.min.y,ir.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ir)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Mh(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Od(n){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<u.length;p++){let g=u[f],v=u[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let p=0,g=u.length;p<g;p++){let v=u[p];n.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Dr=class n extends pt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,p=[],g=[],v=[],m=[];for(let d=0;d<h;d++){let T=d*f-o;for(let S=0;S<c;S++){let _=S*u-r;g.push(_,-T,0),v.push(0,0,1),m.push(S/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let T=0;T<a;T++){let S=T+c*d,_=T+c*(d+1),C=T+1+c*(d+1),E=T+1+c*d;p.push(S,_,E),p.push(_,C,E)}this.setIndex(p),this.setAttribute("position",new Je(g,3)),this.setAttribute("normal",new Je(v,3)),this.setAttribute("uv",new Je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Bd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kd=`#ifdef USE_ALPHAHASH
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
#endif`,zd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wd=`#ifdef USE_AOMAP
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
#endif`,qd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xd=`#ifdef USE_BATCHING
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
#endif`,Yd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$d=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jd=`#ifdef USE_IRIDESCENCE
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
#endif`,Kd=`#ifdef USE_BUMPMAP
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
#endif`,Qd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ef=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,nf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,rf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,of=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,af=`#if defined( USE_COLOR_ALPHA )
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
#endif`,lf=`#define PI 3.141592653589793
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
} // validated`,cf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,hf=`vec3 transformedNormal = objectNormal;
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
#endif`,uf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,df=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ff=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mf="gl_FragColor = linearToOutputTexel( gl_FragColor );",gf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vf=`#ifdef USE_ENVMAP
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
#endif`,yf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,_f=`#ifdef USE_ENVMAP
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
#endif`,xf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bf=`#ifdef USE_ENVMAP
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
#endif`,Mf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ef=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wf=`#ifdef USE_GRADIENTMAP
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
}`,Af=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Df=`uniform bool receiveShadow;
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
#endif`,Pf=`#ifdef USE_ENVMAP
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
#endif`,Lf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,If=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Nf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ff=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Uf=`PhysicalMaterial material;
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
#endif`,Of=`struct PhysicalMaterial {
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
}`,Bf=`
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
#endif`,kf=`#if defined( RE_IndirectDiffuse )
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
#endif`,zf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Yf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$f=`#if defined( USE_POINTS_UV )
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
#endif`,Zf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Kf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Qf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ep=`#ifdef USE_MORPHTARGETS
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
#endif`,tp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ip=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,np=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,op=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ap=`#ifdef USE_NORMALMAP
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
#endif`,lp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,up=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,pp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_p=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,bp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Sp=`float getShadowMask() {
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
}`,Tp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ep=`#ifdef USE_SKINNING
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
#endif`,wp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ap=`#ifdef USE_SKINNING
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
#endif`,Cp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Pp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lp=`#ifdef USE_TRANSMISSION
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
#endif`,Ip=`#ifdef USE_TRANSMISSION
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
#endif`,Np=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Up=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Op=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Bp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,kp=`uniform sampler2D t2D;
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
}`,zp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Gp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wp=`#include <common>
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
}`,qp=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Xp=`#define DISTANCE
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
}`,Yp=`#define DISTANCE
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
}`,$p=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jp=`uniform float scale;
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
}`,Jp=`uniform vec3 diffuse;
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
}`,Kp=`#include <common>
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
}`,Qp=`uniform vec3 diffuse;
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
}`,em=`#define LAMBERT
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
}`,tm=`#define LAMBERT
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
}`,im=`#define MATCAP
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
}`,nm=`#define MATCAP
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
}`,sm=`#define NORMAL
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
}`,rm=`#define NORMAL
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
}`,om=`#define PHONG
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
}`,am=`#define PHONG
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
}`,lm=`#define STANDARD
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
}`,cm=`#define STANDARD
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
}`,hm=`#define TOON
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
}`,um=`#define TOON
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
}`,dm=`uniform float size;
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
}`,fm=`uniform vec3 diffuse;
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
}`,pm=`#include <common>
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
}`,mm=`uniform vec3 color;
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
}`,gm=`uniform float rotation;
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
}`,vm=`uniform vec3 diffuse;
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
}`,Fe={alphahash_fragment:Bd,alphahash_pars_fragment:kd,alphamap_fragment:zd,alphamap_pars_fragment:Hd,alphatest_fragment:Gd,alphatest_pars_fragment:Vd,aomap_fragment:Wd,aomap_pars_fragment:qd,batching_pars_vertex:Xd,batching_vertex:Yd,begin_vertex:$d,beginnormal_vertex:Zd,bsdfs:jd,iridescence_fragment:Jd,bumpmap_pars_fragment:Kd,clipping_planes_fragment:Qd,clipping_planes_pars_fragment:ef,clipping_planes_pars_vertex:tf,clipping_planes_vertex:nf,color_fragment:sf,color_pars_fragment:rf,color_pars_vertex:of,color_vertex:af,common:lf,cube_uv_reflection_fragment:cf,defaultnormal_vertex:hf,displacementmap_pars_vertex:uf,displacementmap_vertex:df,emissivemap_fragment:ff,emissivemap_pars_fragment:pf,colorspace_fragment:mf,colorspace_pars_fragment:gf,envmap_fragment:vf,envmap_common_pars_fragment:yf,envmap_pars_fragment:_f,envmap_pars_vertex:xf,envmap_physical_pars_fragment:Pf,envmap_vertex:bf,fog_vertex:Mf,fog_pars_vertex:Sf,fog_fragment:Tf,fog_pars_fragment:Ef,gradientmap_pars_fragment:wf,lightmap_pars_fragment:Af,lights_lambert_fragment:Cf,lights_lambert_pars_fragment:Rf,lights_pars_begin:Df,lights_toon_fragment:Lf,lights_toon_pars_fragment:If,lights_phong_fragment:Nf,lights_phong_pars_fragment:Ff,lights_physical_fragment:Uf,lights_physical_pars_fragment:Of,lights_fragment_begin:Bf,lights_fragment_maps:kf,lights_fragment_end:zf,logdepthbuf_fragment:Hf,logdepthbuf_pars_fragment:Gf,logdepthbuf_pars_vertex:Vf,logdepthbuf_vertex:Wf,map_fragment:qf,map_pars_fragment:Xf,map_particle_fragment:Yf,map_particle_pars_fragment:$f,metalnessmap_fragment:Zf,metalnessmap_pars_fragment:jf,morphinstance_vertex:Jf,morphcolor_vertex:Kf,morphnormal_vertex:Qf,morphtarget_pars_vertex:ep,morphtarget_vertex:tp,normal_fragment_begin:ip,normal_fragment_maps:np,normal_pars_fragment:sp,normal_pars_vertex:rp,normal_vertex:op,normalmap_pars_fragment:ap,clearcoat_normal_fragment_begin:lp,clearcoat_normal_fragment_maps:cp,clearcoat_pars_fragment:hp,iridescence_pars_fragment:up,opaque_fragment:dp,packing:fp,premultiplied_alpha_fragment:pp,project_vertex:mp,dithering_fragment:gp,dithering_pars_fragment:vp,roughnessmap_fragment:yp,roughnessmap_pars_fragment:_p,shadowmap_pars_fragment:xp,shadowmap_pars_vertex:bp,shadowmap_vertex:Mp,shadowmask_pars_fragment:Sp,skinbase_vertex:Tp,skinning_pars_vertex:Ep,skinning_vertex:wp,skinnormal_vertex:Ap,specularmap_fragment:Cp,specularmap_pars_fragment:Rp,tonemapping_fragment:Dp,tonemapping_pars_fragment:Pp,transmission_fragment:Lp,transmission_pars_fragment:Ip,uv_pars_fragment:Np,uv_pars_vertex:Fp,uv_vertex:Up,worldpos_vertex:Op,background_vert:Bp,background_frag:kp,backgroundCube_vert:zp,backgroundCube_frag:Hp,cube_vert:Gp,cube_frag:Vp,depth_vert:Wp,depth_frag:qp,distanceRGBA_vert:Xp,distanceRGBA_frag:Yp,equirect_vert:$p,equirect_frag:Zp,linedashed_vert:jp,linedashed_frag:Jp,meshbasic_vert:Kp,meshbasic_frag:Qp,meshlambert_vert:em,meshlambert_frag:tm,meshmatcap_vert:im,meshmatcap_frag:nm,meshnormal_vert:sm,meshnormal_frag:rm,meshphong_vert:om,meshphong_frag:am,meshphysical_vert:lm,meshphysical_frag:cm,meshtoon_vert:hm,meshtoon_frag:um,points_vert:dm,points_frag:fm,shadow_vert:pm,shadow_frag:mm,sprite_vert:gm,sprite_frag:vm},ne={common:{diffuse:{value:new _e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ie}},envmap:{envMap:{value:null},envMapRotation:{value:new Ie},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ie},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new _e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0},uvTransform:{value:new Ie}},sprite:{diffuse:{value:new _e(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}}},ri={basic:{uniforms:Dt([ne.common,ne.specularmap,ne.envmap,ne.aomap,ne.lightmap,ne.fog]),vertexShader:Fe.meshbasic_vert,fragmentShader:Fe.meshbasic_frag},lambert:{uniforms:Dt([ne.common,ne.specularmap,ne.envmap,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.fog,ne.lights,{emissive:{value:new _e(0)}}]),vertexShader:Fe.meshlambert_vert,fragmentShader:Fe.meshlambert_frag},phong:{uniforms:Dt([ne.common,ne.specularmap,ne.envmap,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.fog,ne.lights,{emissive:{value:new _e(0)},specular:{value:new _e(1118481)},shininess:{value:30}}]),vertexShader:Fe.meshphong_vert,fragmentShader:Fe.meshphong_frag},standard:{uniforms:Dt([ne.common,ne.envmap,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.roughnessmap,ne.metalnessmap,ne.fog,ne.lights,{emissive:{value:new _e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag},toon:{uniforms:Dt([ne.common,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.gradientmap,ne.fog,ne.lights,{emissive:{value:new _e(0)}}]),vertexShader:Fe.meshtoon_vert,fragmentShader:Fe.meshtoon_frag},matcap:{uniforms:Dt([ne.common,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.fog,{matcap:{value:null}}]),vertexShader:Fe.meshmatcap_vert,fragmentShader:Fe.meshmatcap_frag},points:{uniforms:Dt([ne.points,ne.fog]),vertexShader:Fe.points_vert,fragmentShader:Fe.points_frag},dashed:{uniforms:Dt([ne.common,ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Fe.linedashed_vert,fragmentShader:Fe.linedashed_frag},depth:{uniforms:Dt([ne.common,ne.displacementmap]),vertexShader:Fe.depth_vert,fragmentShader:Fe.depth_frag},normal:{uniforms:Dt([ne.common,ne.bumpmap,ne.normalmap,ne.displacementmap,{opacity:{value:1}}]),vertexShader:Fe.meshnormal_vert,fragmentShader:Fe.meshnormal_frag},sprite:{uniforms:Dt([ne.sprite,ne.fog]),vertexShader:Fe.sprite_vert,fragmentShader:Fe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Fe.background_vert,fragmentShader:Fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ie}},vertexShader:Fe.backgroundCube_vert,fragmentShader:Fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Fe.cube_vert,fragmentShader:Fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Fe.equirect_vert,fragmentShader:Fe.equirect_frag},distanceRGBA:{uniforms:Dt([ne.common,ne.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Fe.distanceRGBA_vert,fragmentShader:Fe.distanceRGBA_frag},shadow:{uniforms:Dt([ne.lights,ne.fog,{color:{value:new _e(0)},opacity:{value:1}}]),vertexShader:Fe.shadow_vert,fragmentShader:Fe.shadow_frag}};ri.physical={uniforms:Dt([ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ie},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ie},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ie},sheen:{value:0},sheenColor:{value:new _e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ie},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ie},attenuationDistance:{value:0},attenuationColor:{value:new _e(0)},specularColor:{value:new _e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ie},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ie}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag};var nr={r:0,b:0,g:0},Ki=new Ei,ym=new it;function _m(n,e,t,i,s,r,o){let a=new _e(0),l=r===!0?0:1,c,h,u=null,f=0,p=null;function g(T){let S=T.isScene===!0?T.background:null;return S&&S.isTexture&&(S=(T.backgroundBlurriness>0?t:e).get(S)),S}function v(T){let S=!1,_=g(T);_===null?d(a,l):_&&_.isColor&&(d(_,1),S=!0);let C=n.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||S)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(T,S){let _=g(S);_&&(_.isCubeTexture||_.mapping===Wr)?(h===void 0&&(h=new tt(new ws(1,1,1),new lt({name:"BackgroundCubeMaterial",uniforms:$n(ri.backgroundCube.uniforms),vertexShader:ri.backgroundCube.vertexShader,fragmentShader:ri.backgroundCube.fragmentShader,side:Nt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ki.copy(S.backgroundRotation),Ki.x*=-1,Ki.y*=-1,Ki.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ki.y*=-1,Ki.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ym.makeRotationFromEuler(Ki)),h.material.toneMapped=Be.getTransfer(_.colorSpace)!==$e,(u!==_||f!==_.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,u=_,f=_.version,p=n.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new tt(new Dr(2,2),new lt({name:"BackgroundMaterial",uniforms:$n(ri.background.uniforms),vertexShader:ri.background.vertexShader,fragmentShader:ri.background.fragmentShader,side:Hi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=Be.getTransfer(_.colorSpace)!==$e,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,u=_,f=_.version,p=n.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function d(T,S){T.getRGB(nr,bh(n)),i.buffers.color.setClear(nr.r,nr.g,nr.b,S,o)}return{getClearColor:function(){return a},setClearColor:function(T,S=1){a.set(T),l=S,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,d(a,l)},render:v,addToRenderList:m}}function xm(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(y,R,P,I,B){let W=!1,k=u(I,P,R);r!==k&&(r=k,c(r.object)),W=p(y,I,P,B),W&&g(y,I,P,B),B!==null&&e.update(B,n.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,_(y,R,P,I),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return n.createVertexArray()}function c(y){return n.bindVertexArray(y)}function h(y){return n.deleteVertexArray(y)}function u(y,R,P){let I=P.wireframe===!0,B=i[y.id];B===void 0&&(B={},i[y.id]=B);let W=B[R.id];W===void 0&&(W={},B[R.id]=W);let k=W[I];return k===void 0&&(k=f(l()),W[I]=k),k}function f(y){let R=[],P=[],I=[];for(let B=0;B<t;B++)R[B]=0,P[B]=0,I[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:P,attributeDivisors:I,object:y,attributes:{},index:null}}function p(y,R,P,I){let B=r.attributes,W=R.attributes,k=0,$=P.getAttributes();for(let V in $)if($[V].location>=0){let ie=B[V],ue=W[V];if(ue===void 0&&(V==="instanceMatrix"&&y.instanceMatrix&&(ue=y.instanceMatrix),V==="instanceColor"&&y.instanceColor&&(ue=y.instanceColor)),ie===void 0||ie.attribute!==ue||ue&&ie.data!==ue.data)return!0;k++}return r.attributesNum!==k||r.index!==I}function g(y,R,P,I){let B={},W=R.attributes,k=0,$=P.getAttributes();for(let V in $)if($[V].location>=0){let ie=W[V];ie===void 0&&(V==="instanceMatrix"&&y.instanceMatrix&&(ie=y.instanceMatrix),V==="instanceColor"&&y.instanceColor&&(ie=y.instanceColor));let ue={};ue.attribute=ie,ie&&ie.data&&(ue.data=ie.data),B[V]=ue,k++}r.attributes=B,r.attributesNum=k,r.index=I}function v(){let y=r.newAttributes;for(let R=0,P=y.length;R<P;R++)y[R]=0}function m(y){d(y,0)}function d(y,R){let P=r.newAttributes,I=r.enabledAttributes,B=r.attributeDivisors;P[y]=1,I[y]===0&&(n.enableVertexAttribArray(y),I[y]=1),B[y]!==R&&(n.vertexAttribDivisor(y,R),B[y]=R)}function T(){let y=r.newAttributes,R=r.enabledAttributes;for(let P=0,I=R.length;P<I;P++)R[P]!==y[P]&&(n.disableVertexAttribArray(P),R[P]=0)}function S(y,R,P,I,B,W,k){k===!0?n.vertexAttribIPointer(y,R,P,B,W):n.vertexAttribPointer(y,R,P,I,B,W)}function _(y,R,P,I){v();let B=I.attributes,W=P.getAttributes(),k=R.defaultAttributeValues;for(let $ in W){let V=W[$];if(V.location>=0){let te=B[$];if(te===void 0&&($==="instanceMatrix"&&y.instanceMatrix&&(te=y.instanceMatrix),$==="instanceColor"&&y.instanceColor&&(te=y.instanceColor)),te!==void 0){let ie=te.normalized,ue=te.itemSize,Re=e.get(te);if(Re===void 0)continue;let Ge=Re.buffer,X=Re.type,K=Re.bytesPerElement,me=X===n.INT||X===n.UNSIGNED_INT||te.gpuType===gl;if(te.isInterleavedBufferAttribute){let re=te.data,we=re.stride,De=te.offset;if(re.isInstancedInterleavedBuffer){for(let Oe=0;Oe<V.locationSize;Oe++)d(V.location+Oe,re.meshPerAttribute);y.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Oe=0;Oe<V.locationSize;Oe++)m(V.location+Oe);n.bindBuffer(n.ARRAY_BUFFER,Ge);for(let Oe=0;Oe<V.locationSize;Oe++)S(V.location+Oe,ue/V.locationSize,X,ie,we*K,(De+ue/V.locationSize*Oe)*K,me)}else{if(te.isInstancedBufferAttribute){for(let re=0;re<V.locationSize;re++)d(V.location+re,te.meshPerAttribute);y.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let re=0;re<V.locationSize;re++)m(V.location+re);n.bindBuffer(n.ARRAY_BUFFER,Ge);for(let re=0;re<V.locationSize;re++)S(V.location+re,ue/V.locationSize,X,ie,ue*K,ue/V.locationSize*re*K,me)}}else if(k!==void 0){let ie=k[$];if(ie!==void 0)switch(ie.length){case 2:n.vertexAttrib2fv(V.location,ie);break;case 3:n.vertexAttrib3fv(V.location,ie);break;case 4:n.vertexAttrib4fv(V.location,ie);break;default:n.vertexAttrib1fv(V.location,ie)}}}}T()}function C(){D();for(let y in i){let R=i[y];for(let P in R){let I=R[P];for(let B in I)h(I[B].object),delete I[B];delete R[P]}delete i[y]}}function E(y){if(i[y.id]===void 0)return;let R=i[y.id];for(let P in R){let I=R[P];for(let B in I)h(I[B].object),delete I[B];delete R[P]}delete i[y.id]}function A(y){for(let R in i){let P=i[R];if(P[y.id]===void 0)continue;let I=P[y.id];for(let B in I)h(I[B].object),delete I[B];delete P[y.id]}}function D(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:b,dispose:C,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:m,disableUnusedAttributes:T}}function bm(n,e,t){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),t.update(h,i,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];t.update(p,i,1)}function l(c,h,u,f){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*f[v];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Mm(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==Qt&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let D=A===ii&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==bi&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==ai&&!D)}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),T=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:T,maxVaryings:S,maxFragmentUniforms:_,vertexTextures:C,maxSamples:E}}function Sm(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Jt,a=new Ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||i!==0||s;return s=f,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,p){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,d=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let T=r?0:i,S=T*4,_=d.clippingState||null;l.value=_,_=h(g,f,S,p);for(let C=0;C!==S;++C)_[C]=t[C];d.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,f,p,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let d=p+v*4,T=f.matrixWorldInverse;a.getNormalMatrix(T),(m===null||m.length<d)&&(m=new Float32Array(d));for(let S=0,_=p;S!==v;++S,_+=4)o.copy(u[S]).applyMatrix4(T,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function Tm(n){let e=new WeakMap;function t(o,a){return a===ea?o.mapping=Wn:a===ta&&(o.mapping=qn),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===ea||a===ta)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Ua(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var As=class extends Ar{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Bn=4,Mc=[.125,.215,.35,.446,.526,.582],nn=20,Oo=new As,Sc=new _e,Bo=null,ko=0,zo=0,Ho=!1,en=(1+Math.sqrt(5))/2,Ln=1/en,Tc=[new L(-en,Ln,0),new L(en,Ln,0),new L(-Ln,0,en),new L(Ln,0,en),new L(0,en,-Ln),new L(0,en,Ln),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],Pr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Bo=this._renderer.getRenderTarget(),ko=this._renderer.getActiveCubeFace(),zo=this._renderer.getActiveMipmapLevel(),Ho=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ac(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Bo,ko,zo),this._renderer.xr.enabled=Ho,e.scissorTest=!1,sr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Wn||e.mapping===qn?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Bo=this._renderer.getRenderTarget(),ko=this._renderer.getActiveCubeFace(),zo=this._renderer.getActiveMipmapLevel(),Ho=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:oi,minFilter:oi,generateMipmaps:!1,type:ii,format:Qt,colorSpace:Qn,depthBuffer:!1},s=Ec(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ec(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Em(r)),this._blurMaterial=wm(r,e,t)}return s}_compileMaterial(e){let t=new tt(this._lodPlanes[0],e);this._renderer.compile(t,Oo)}_sceneToCubeUV(e,t,i,s){let a=new Pt(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Sc),h.toneMapping=zi,h.autoClear=!1;let p=new _t({name:"PMREM.Background",side:Nt,depthWrite:!1,depthTest:!1}),g=new tt(new ws,p),v=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,v=!0):(p.color.copy(Sc),v=!0);for(let d=0;d<6;d++){let T=d%3;T===0?(a.up.set(0,l[d],0),a.lookAt(c[d],0,0)):T===1?(a.up.set(0,0,l[d]),a.lookAt(0,c[d],0)):(a.up.set(0,l[d],0),a.lookAt(0,0,c[d]));let S=this._cubeSize;sr(s,T*S,d>2?S:0,S,S),h.setRenderTarget(s),v&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Wn||e.mapping===qn;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ac()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wc());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new tt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;sr(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,Oo)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Tc[(s-r-1)%Tc.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new tt(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*nn-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):nn;m>nn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${nn}`);let d=[],T=0;for(let A=0;A<nn;++A){let D=A/v,b=Math.exp(-D*D/2);d.push(b),A===0?T+=b:A<m&&(T+=2*b)}for(let A=0;A<d.length;A++)d[A]=d[A]/T;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:S}=this;f.dTheta.value=g,f.mipInt.value=S-i;let _=this._sizeLods[s],C=3*_*(s>S-Bn?s-S+Bn:0),E=4*(this._cubeSize-_);sr(t,C,E,3*_,2*_),l.setRenderTarget(t),l.render(u,Oo)}};function Em(n){let e=[],t=[],i=[],s=n,r=n-Bn+1+Mc.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>n-Bn?l=Mc[o-n+Bn-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,v=3,m=2,d=1,T=new Float32Array(v*g*p),S=new Float32Array(m*g*p),_=new Float32Array(d*g*p);for(let E=0;E<p;E++){let A=E%3*2/3-1,D=E>2?0:-1,b=[A,D,0,A+2/3,D,0,A+2/3,D+1,0,A,D,0,A+2/3,D+1,0,A,D+1,0];T.set(b,v*g*E),S.set(f,m*g*E);let y=[E,E,E,E,E,E];_.set(y,d*g*E)}let C=new pt;C.setAttribute("position",new yt(T,v)),C.setAttribute("uv",new yt(S,m)),C.setAttribute("faceIndex",new yt(_,d)),e.push(C),s>Bn&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Ec(n,e,t){let i=new Lt(n,e,t);return i.texture.mapping=Wr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function sr(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function wm(n,e,t){let i=new Float32Array(nn),s=new L(0,1,0);return new lt({name:"SphericalGaussianBlur",defines:{n:nn,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Tl(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function wc(){return new lt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Tl(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function Ac(){return new lt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Tl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:li,depthTest:!1,depthWrite:!1})}function Tl(){return`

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
	`}function Am(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===ea||l===ta,h=l===Wn||l===qn;if(c||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Pr(n)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return c&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new Pr(n)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Cm(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&ys("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Rm(n,e,t,i){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let v=f.morphAttributes[g];for(let m=0,d=v.length;m<d;m++)e.remove(v[m])}f.removeEventListener("dispose",o),delete s[f.id];let p=r.get(f);p&&(e.remove(p),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let g in f)e.update(f[g],n.ARRAY_BUFFER);let p=u.morphAttributes;for(let g in p){let v=p[g];for(let m=0,d=v.length;m<d;m++)e.update(v[m],n.ARRAY_BUFFER)}}function c(u){let f=[],p=u.index,g=u.attributes.position,v=0;if(p!==null){let T=p.array;v=p.version;for(let S=0,_=T.length;S<_;S+=3){let C=T[S+0],E=T[S+1],A=T[S+2];f.push(C,E,E,A,A,C)}}else if(g!==void 0){let T=g.array;v=g.version;for(let S=0,_=T.length/3-1;S<_;S+=3){let C=S+0,E=S+1,A=S+2;f.push(C,E,E,A,A,C)}}else return;let m=new(_h(f)?wr:Er)(f,1);m.version=v;let d=r.get(u);d&&e.remove(d),r.set(u,m)}function h(u){let f=r.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Dm(n,e,t){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,p){n.drawElements(i,p,r,f*o),t.update(p,i,1)}function c(f,p,g){g!==0&&(n.drawElementsInstanced(i,p,r,f*o,g),t.update(p,i,g))}function h(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,f,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];t.update(m,i,1)}function u(f,p,g,v){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)c(f[d]/o,p[d],v[d]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,f,0,v,0,g);let d=0;for(let T=0;T<g;T++)d+=p[T]*v[T];t.update(d,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Pm(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Lm(n,e,t){let i=new WeakMap,s=new dt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let b=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],T=a.morphAttributes.color||[],S=0;p===!0&&(S=1),g===!0&&(S=2),v===!0&&(S=3);let _=a.attributes.position.count*S,C=1;_>e.maxTextureSize&&(C=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let E=new Float32Array(_*C*4*u),A=new Tr(E,_,C,u);A.type=ai,A.needsUpdate=!0;let D=S*4;for(let y=0;y<u;y++){let R=m[y],P=d[y],I=T[y],B=_*C*4*y;for(let W=0;W<R.count;W++){let k=W*D;p===!0&&(s.fromBufferAttribute(R,W),E[B+k+0]=s.x,E[B+k+1]=s.y,E[B+k+2]=s.z,E[B+k+3]=0),g===!0&&(s.fromBufferAttribute(P,W),E[B+k+4]=s.x,E[B+k+5]=s.y,E[B+k+6]=s.z,E[B+k+7]=0),v===!0&&(s.fromBufferAttribute(I,W),E[B+k+8]=s.x,E[B+k+9]=s.y,E[B+k+10]=s.z,E[B+k+11]=I.itemSize===4?s.w:1)}}f={count:u,texture:A,size:new he(_,C)},i.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Im(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Lr=class extends Ft{constructor(e,t,i,s,r,o,a,l,c,h=zn){if(h!==zn&&h!==Yn)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===zn&&(i=on),i===void 0&&h===Yn&&(i=Xn),super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:zt,this.minFilter=l!==void 0?l:zt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Sh=new Ft,Cc=new Lr(1,1),Th=new Tr,Eh=new Na,wh=new Cr,Rc=[],Dc=[],Pc=new Float32Array(16),Lc=new Float32Array(9),Ic=new Float32Array(4);function es(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Rc[s];if(r===void 0&&(r=new Float32Array(s),Rc[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function xt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function bt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Xr(n,e){let t=Dc[e];t===void 0&&(t=new Int32Array(e),Dc[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Nm(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Fm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;n.uniform2fv(this.addr,e),bt(t,e)}}function Um(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(xt(t,e))return;n.uniform3fv(this.addr,e),bt(t,e)}}function Om(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;n.uniform4fv(this.addr,e),bt(t,e)}}function Bm(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(xt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),bt(t,e)}else{if(xt(t,i))return;Ic.set(i),n.uniformMatrix2fv(this.addr,!1,Ic),bt(t,i)}}function km(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(xt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),bt(t,e)}else{if(xt(t,i))return;Lc.set(i),n.uniformMatrix3fv(this.addr,!1,Lc),bt(t,i)}}function zm(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(xt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),bt(t,e)}else{if(xt(t,i))return;Pc.set(i),n.uniformMatrix4fv(this.addr,!1,Pc),bt(t,i)}}function Hm(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Gm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;n.uniform2iv(this.addr,e),bt(t,e)}}function Vm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xt(t,e))return;n.uniform3iv(this.addr,e),bt(t,e)}}function Wm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;n.uniform4iv(this.addr,e),bt(t,e)}}function qm(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Xm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;n.uniform2uiv(this.addr,e),bt(t,e)}}function Ym(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xt(t,e))return;n.uniform3uiv(this.addr,e),bt(t,e)}}function $m(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;n.uniform4uiv(this.addr,e),bt(t,e)}}function Zm(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Cc.compareFunction=vh,r=Cc):r=Sh,t.setTexture2D(e||r,s)}function jm(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Eh,s)}function Jm(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||wh,s)}function Km(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Th,s)}function Qm(n){switch(n){case 5126:return Nm;case 35664:return Fm;case 35665:return Um;case 35666:return Om;case 35674:return Bm;case 35675:return km;case 35676:return zm;case 5124:case 35670:return Hm;case 35667:case 35671:return Gm;case 35668:case 35672:return Vm;case 35669:case 35673:return Wm;case 5125:return qm;case 36294:return Xm;case 36295:return Ym;case 36296:return $m;case 35678:case 36198:case 36298:case 36306:case 35682:return Zm;case 35679:case 36299:case 36307:return jm;case 35680:case 36300:case 36308:case 36293:return Jm;case 36289:case 36303:case 36311:case 36292:return Km}}function eg(n,e){n.uniform1fv(this.addr,e)}function tg(n,e){let t=es(e,this.size,2);n.uniform2fv(this.addr,t)}function ig(n,e){let t=es(e,this.size,3);n.uniform3fv(this.addr,t)}function ng(n,e){let t=es(e,this.size,4);n.uniform4fv(this.addr,t)}function sg(n,e){let t=es(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function rg(n,e){let t=es(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function og(n,e){let t=es(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function ag(n,e){n.uniform1iv(this.addr,e)}function lg(n,e){n.uniform2iv(this.addr,e)}function cg(n,e){n.uniform3iv(this.addr,e)}function hg(n,e){n.uniform4iv(this.addr,e)}function ug(n,e){n.uniform1uiv(this.addr,e)}function dg(n,e){n.uniform2uiv(this.addr,e)}function fg(n,e){n.uniform3uiv(this.addr,e)}function pg(n,e){n.uniform4uiv(this.addr,e)}function mg(n,e,t){let i=this.cache,s=e.length,r=Xr(t,s);xt(i,r)||(n.uniform1iv(this.addr,r),bt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Sh,r[o])}function gg(n,e,t){let i=this.cache,s=e.length,r=Xr(t,s);xt(i,r)||(n.uniform1iv(this.addr,r),bt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Eh,r[o])}function vg(n,e,t){let i=this.cache,s=e.length,r=Xr(t,s);xt(i,r)||(n.uniform1iv(this.addr,r),bt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||wh,r[o])}function yg(n,e,t){let i=this.cache,s=e.length,r=Xr(t,s);xt(i,r)||(n.uniform1iv(this.addr,r),bt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Th,r[o])}function _g(n){switch(n){case 5126:return eg;case 35664:return tg;case 35665:return ig;case 35666:return ng;case 35674:return sg;case 35675:return rg;case 35676:return og;case 5124:case 35670:return ag;case 35667:case 35671:return lg;case 35668:case 35672:return cg;case 35669:case 35673:return hg;case 5125:return ug;case 36294:return dg;case 36295:return fg;case 36296:return pg;case 35678:case 36198:case 36298:case 36306:case 35682:return mg;case 35679:case 36299:case 36307:return gg;case 35680:case 36300:case 36308:case 36293:return vg;case 36289:case 36303:case 36311:case 36292:return yg}}var Oa=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Qm(t.type)}},Ba=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=_g(t.type)}},ka=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Go=/(\w+)(\])?(\[|\.)?/g;function Nc(n,e){n.seq.push(e),n.map[e.id]=e}function xg(n,e,t){let i=n.name,s=i.length;for(Go.lastIndex=0;;){let r=Go.exec(i),o=Go.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Nc(t,c===void 0?new Oa(a,n,e):new Ba(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new ka(a),Nc(t,u)),t=u}}}var Gn=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);xg(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Fc(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var bg=37297,Mg=0;function Sg(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Uc=new Ie;function Tg(n){Be._getMatrix(Uc,Be.workingColorSpace,n);let e=`mat3( ${Uc.elements.map(t=>t.toFixed(4))} )`;switch(Be.getTransfer(n)){case qr:return[e,"LinearTransferOETF"];case $e:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Oc(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Sg(n.getShaderSource(e),o)}else return s}function Eg(n,e){let t=Tg(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function wg(n,e){let t;switch(e){case ul:t="Linear";break;case dl:t="Reinhard";break;case fl:t="Cineon";break;case Ps:t="ACESFilmic";break;case pl:t="AgX";break;case ml:t="Neutral";break;case Hu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var rr=new L;function Ag(){Be.getLuminanceCoefficients(rr);let n=rr.x.toFixed(4),e=rr.y.toFixed(4),t=rr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Cg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_s).join(`
`)}function Rg(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Dg(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function _s(n){return n!==""}function Bc(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function kc(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Pg=/^[ \t]*#include +<([\w\d./]+)>/gm;function za(n){return n.replace(Pg,Ig)}var Lg=new Map;function Ig(n,e){let t=Fe[e];if(t===void 0){let i=Lg.get(e);if(i!==void 0)t=Fe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return za(t)}var Ng=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zc(n){return n.replace(Ng,Fg)}function Fg(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hc(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Ug(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===rh?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===xu?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===vi&&(e="SHADOWMAP_TYPE_VSM"),e}function Og(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Wn:case qn:e="ENVMAP_TYPE_CUBE";break;case Wr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Bg(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case qn:e="ENVMAP_MODE_REFRACTION";break}return e}function kg(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case oh:e="ENVMAP_BLENDING_MULTIPLY";break;case ku:e="ENVMAP_BLENDING_MIX";break;case zu:e="ENVMAP_BLENDING_ADD";break}return e}function zg(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function Hg(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Ug(t),c=Og(t),h=Bg(t),u=kg(t),f=zg(t),p=Cg(t),g=Rg(r),v=s.createProgram(),m,d,T=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(_s).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(_s).join(`
`),d.length>0&&(d+=`
`)):(m=[Hc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_s).join(`
`),d=[Hc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==zi?"#define TONE_MAPPING":"",t.toneMapping!==zi?Fe.tonemapping_pars_fragment:"",t.toneMapping!==zi?wg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Fe.colorspace_pars_fragment,Eg("linearToOutputTexel",t.outputColorSpace),Ag(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(_s).join(`
`)),o=za(o),o=Bc(o,t),o=kc(o,t),a=za(a),a=Bc(a,t),a=kc(a,t),o=zc(o),a=zc(a),t.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===ec?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ec?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let S=T+m+o,_=T+d+a,C=Fc(s,s.VERTEX_SHADER,S),E=Fc(s,s.FRAGMENT_SHADER,_);s.attachShader(v,C),s.attachShader(v,E),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function A(R){if(n.debug.checkShaderErrors){let P=s.getProgramInfoLog(v).trim(),I=s.getShaderInfoLog(C).trim(),B=s.getShaderInfoLog(E).trim(),W=!0,k=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,C,E);else{let $=Oc(s,C,"vertex"),V=Oc(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+P+`
`+$+`
`+V)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(I===""||B==="")&&(k=!1);k&&(R.diagnostics={runnable:W,programLog:P,vertexShader:{log:I,prefix:m},fragmentShader:{log:B,prefix:d}})}s.deleteShader(C),s.deleteShader(E),D=new Gn(s,v),b=Dg(s,v)}let D;this.getUniforms=function(){return D===void 0&&A(this),D};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(v,bg)),y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Mg++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=C,this.fragmentShader=E,this}var Gg=0,Ha=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Ga(e),t.set(e,i)),i}},Ga=class{constructor(e){this.id=Gg++,this.code=e,this.usedTimes=0}};function Vg(n,e,t,i,s,r,o){let a=new Es,l=new Ha,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,y,R,P,I){let B=P.fog,W=I.geometry,k=b.isMeshStandardMaterial?P.environment:null,$=(b.isMeshStandardMaterial?t:e).get(b.envMap||k),V=$&&$.mapping===Wr?$.image.height:null,te=g[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let ie=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ue=ie!==void 0?ie.length:0,Re=0;W.morphAttributes.position!==void 0&&(Re=1),W.morphAttributes.normal!==void 0&&(Re=2),W.morphAttributes.color!==void 0&&(Re=3);let Ge,X,K,me;if(te){let Ze=ri[te];Ge=Ze.vertexShader,X=Ze.fragmentShader}else Ge=b.vertexShader,X=b.fragmentShader,l.update(b),K=l.getVertexShaderID(b),me=l.getFragmentShaderID(b);let re=n.getRenderTarget(),we=n.state.buffers.depth.getReversed(),De=I.isInstancedMesh===!0,Oe=I.isBatchedMesh===!0,ct=!!b.map,Ve=!!b.matcap,ut=!!$,O=!!b.aoMap,Gt=!!b.lightMap,ke=!!b.bumpMap,ze=!!b.normalMap,Te=!!b.displacementMap,nt=!!b.emissiveMap,Se=!!b.metalnessMap,w=!!b.roughnessMap,x=b.anisotropy>0,z=b.clearcoat>0,Z=b.dispersion>0,J=b.iridescence>0,Y=b.sheen>0,xe=b.transmission>0,oe=x&&!!b.anisotropyMap,de=z&&!!b.clearcoatMap,We=z&&!!b.clearcoatNormalMap,Q=z&&!!b.clearcoatRoughnessMap,fe=J&&!!b.iridescenceMap,Ee=J&&!!b.iridescenceThicknessMap,Ae=Y&&!!b.sheenColorMap,pe=Y&&!!b.sheenRoughnessMap,He=!!b.specularMap,Ne=!!b.specularColorMap,Qe=!!b.specularIntensityMap,N=xe&&!!b.transmissionMap,se=xe&&!!b.thicknessMap,q=!!b.gradientMap,j=!!b.alphaMap,ce=b.alphaTest>0,ae=!!b.alphaHash,Pe=!!b.extensions,ht=zi;b.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(ht=n.toneMapping);let Et={shaderID:te,shaderType:b.type,shaderName:b.name,vertexShader:Ge,fragmentShader:X,defines:b.defines,customVertexShaderID:K,customFragmentShaderID:me,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:Oe,batchingColor:Oe&&I._colorsTexture!==null,instancing:De,instancingColor:De&&I.instanceColor!==null,instancingMorph:De&&I.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:re===null?n.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:Qn,alphaToCoverage:!!b.alphaToCoverage,map:ct,matcap:Ve,envMap:ut,envMapMode:ut&&$.mapping,envMapCubeUVHeight:V,aoMap:O,lightMap:Gt,bumpMap:ke,normalMap:ze,displacementMap:f&&Te,emissiveMap:nt,normalMapObjectSpace:ze&&b.normalMapType===Xu,normalMapTangentSpace:ze&&b.normalMapType===qu,metalnessMap:Se,roughnessMap:w,anisotropy:x,anisotropyMap:oe,clearcoat:z,clearcoatMap:de,clearcoatNormalMap:We,clearcoatRoughnessMap:Q,dispersion:Z,iridescence:J,iridescenceMap:fe,iridescenceThicknessMap:Ee,sheen:Y,sheenColorMap:Ae,sheenRoughnessMap:pe,specularMap:He,specularColorMap:Ne,specularIntensityMap:Qe,transmission:xe,transmissionMap:N,thicknessMap:se,gradientMap:q,opaque:b.transparent===!1&&b.blending===kn&&b.alphaToCoverage===!1,alphaMap:j,alphaTest:ce,alphaHash:ae,combine:b.combine,mapUv:ct&&v(b.map.channel),aoMapUv:O&&v(b.aoMap.channel),lightMapUv:Gt&&v(b.lightMap.channel),bumpMapUv:ke&&v(b.bumpMap.channel),normalMapUv:ze&&v(b.normalMap.channel),displacementMapUv:Te&&v(b.displacementMap.channel),emissiveMapUv:nt&&v(b.emissiveMap.channel),metalnessMapUv:Se&&v(b.metalnessMap.channel),roughnessMapUv:w&&v(b.roughnessMap.channel),anisotropyMapUv:oe&&v(b.anisotropyMap.channel),clearcoatMapUv:de&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:We&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:fe&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:pe&&v(b.sheenRoughnessMap.channel),specularMapUv:He&&v(b.specularMap.channel),specularColorMapUv:Ne&&v(b.specularColorMap.channel),specularIntensityMapUv:Qe&&v(b.specularIntensityMap.channel),transmissionMapUv:N&&v(b.transmissionMap.channel),thicknessMapUv:se&&v(b.thicknessMap.channel),alphaMapUv:j&&v(b.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(ze||x),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!W.attributes.uv&&(ct||j),fog:!!B,useFog:b.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:we,skinning:I.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:ue,morphTextureStride:Re,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:ht,decodeVideoTexture:ct&&b.map.isVideoTexture===!0&&Be.getTransfer(b.map.colorSpace)===$e,decodeVideoTextureEmissive:nt&&b.emissiveMap.isVideoTexture===!0&&Be.getTransfer(b.emissiveMap.colorSpace)===$e,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Tt,flipSided:b.side===Nt,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Pe&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pe&&b.extensions.multiDraw===!0||Oe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Et.vertexUv1s=c.has(1),Et.vertexUv2s=c.has(2),Et.vertexUv3s=c.has(3),c.clear(),Et}function d(b){let y=[];if(b.shaderID?y.push(b.shaderID):(y.push(b.customVertexShaderID),y.push(b.customFragmentShaderID)),b.defines!==void 0)for(let R in b.defines)y.push(R),y.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(T(y,b),S(y,b),y.push(n.outputColorSpace)),y.push(b.customProgramCacheKey),y.join()}function T(b,y){b.push(y.precision),b.push(y.outputColorSpace),b.push(y.envMapMode),b.push(y.envMapCubeUVHeight),b.push(y.mapUv),b.push(y.alphaMapUv),b.push(y.lightMapUv),b.push(y.aoMapUv),b.push(y.bumpMapUv),b.push(y.normalMapUv),b.push(y.displacementMapUv),b.push(y.emissiveMapUv),b.push(y.metalnessMapUv),b.push(y.roughnessMapUv),b.push(y.anisotropyMapUv),b.push(y.clearcoatMapUv),b.push(y.clearcoatNormalMapUv),b.push(y.clearcoatRoughnessMapUv),b.push(y.iridescenceMapUv),b.push(y.iridescenceThicknessMapUv),b.push(y.sheenColorMapUv),b.push(y.sheenRoughnessMapUv),b.push(y.specularMapUv),b.push(y.specularColorMapUv),b.push(y.specularIntensityMapUv),b.push(y.transmissionMapUv),b.push(y.thicknessMapUv),b.push(y.combine),b.push(y.fogExp2),b.push(y.sizeAttenuation),b.push(y.morphTargetsCount),b.push(y.morphAttributeCount),b.push(y.numDirLights),b.push(y.numPointLights),b.push(y.numSpotLights),b.push(y.numSpotLightMaps),b.push(y.numHemiLights),b.push(y.numRectAreaLights),b.push(y.numDirLightShadows),b.push(y.numPointLightShadows),b.push(y.numSpotLightShadows),b.push(y.numSpotLightShadowsWithMaps),b.push(y.numLightProbes),b.push(y.shadowMapType),b.push(y.toneMapping),b.push(y.numClippingPlanes),b.push(y.numClipIntersection),b.push(y.depthPacking)}function S(b,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),b.push(a.mask)}function _(b){let y=g[b.type],R;if(y){let P=ri[y];R=qi.clone(P.uniforms)}else R=b.uniforms;return R}function C(b,y){let R;for(let P=0,I=h.length;P<I;P++){let B=h[P];if(B.cacheKey===y){R=B,++R.usedTimes;break}}return R===void 0&&(R=new Hg(n,y,b,r),h.push(R)),R}function E(b){if(--b.usedTimes===0){let y=h.indexOf(b);h[y]=h[h.length-1],h.pop(),b.destroy()}}function A(b){l.remove(b)}function D(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:_,acquireProgram:C,releaseProgram:E,releaseShaderCache:A,programs:h,dispose:D}}function Wg(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function qg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Gc(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Vc(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u,f,p,g,v,m){let d=n[e];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},n[e]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=v,d.group=m),e++,d}function a(u,f,p,g,v,m){let d=o(u,f,p,g,v,m);p.transmission>0?i.push(d):p.transparent===!0?s.push(d):t.push(d)}function l(u,f,p,g,v,m){let d=o(u,f,p,g,v,m);p.transmission>0?i.unshift(d):p.transparent===!0?s.unshift(d):t.unshift(d)}function c(u,f){t.length>1&&t.sort(u||qg),i.length>1&&i.sort(f||Gc),s.length>1&&s.sort(f||Gc)}function h(){for(let u=e,f=n.length;u<f;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Xg(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Vc,n.set(i,[o])):s>=r.length?(o=new Vc,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Yg(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new _e};break;case"SpotLight":t={position:new L,direction:new L,color:new _e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new _e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new _e,groundColor:new _e};break;case"RectAreaLight":t={color:new _e,position:new L,halfWidth:new L,halfHeight:new L};break}return n[e.id]=t,t}}}function $g(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Zg=0;function jg(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Jg(n){let e=new Yg,t=$g(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new L);let s=new L,r=new it,o=new it;function a(c){let h=0,u=0,f=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let p=0,g=0,v=0,m=0,d=0,T=0,S=0,_=0,C=0,E=0,A=0;c.sort(jg);for(let b=0,y=c.length;b<y;b++){let R=c[b],P=R.color,I=R.intensity,B=R.distance,W=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=P.r*I,u+=P.g*I,f+=P.b*I;else if(R.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(R.sh.coefficients[k],I);A++}else if(R.isDirectionalLight){let k=e.get(R);if(k.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let $=R.shadow,V=t.get(R);V.shadowIntensity=$.intensity,V.shadowBias=$.bias,V.shadowNormalBias=$.normalBias,V.shadowRadius=$.radius,V.shadowMapSize=$.mapSize,i.directionalShadow[p]=V,i.directionalShadowMap[p]=W,i.directionalShadowMatrix[p]=R.shadow.matrix,T++}i.directional[p]=k,p++}else if(R.isSpotLight){let k=e.get(R);k.position.setFromMatrixPosition(R.matrixWorld),k.color.copy(P).multiplyScalar(I),k.distance=B,k.coneCos=Math.cos(R.angle),k.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),k.decay=R.decay,i.spot[v]=k;let $=R.shadow;if(R.map&&(i.spotLightMap[C]=R.map,C++,$.updateMatrices(R),R.castShadow&&E++),i.spotLightMatrix[v]=$.matrix,R.castShadow){let V=t.get(R);V.shadowIntensity=$.intensity,V.shadowBias=$.bias,V.shadowNormalBias=$.normalBias,V.shadowRadius=$.radius,V.shadowMapSize=$.mapSize,i.spotShadow[v]=V,i.spotShadowMap[v]=W,_++}v++}else if(R.isRectAreaLight){let k=e.get(R);k.color.copy(P).multiplyScalar(I),k.halfWidth.set(R.width*.5,0,0),k.halfHeight.set(0,R.height*.5,0),i.rectArea[m]=k,m++}else if(R.isPointLight){let k=e.get(R);if(k.color.copy(R.color).multiplyScalar(R.intensity),k.distance=R.distance,k.decay=R.decay,R.castShadow){let $=R.shadow,V=t.get(R);V.shadowIntensity=$.intensity,V.shadowBias=$.bias,V.shadowNormalBias=$.normalBias,V.shadowRadius=$.radius,V.shadowMapSize=$.mapSize,V.shadowCameraNear=$.camera.near,V.shadowCameraFar=$.camera.far,i.pointShadow[g]=V,i.pointShadowMap[g]=W,i.pointShadowMatrix[g]=R.shadow.matrix,S++}i.point[g]=k,g++}else if(R.isHemisphereLight){let k=e.get(R);k.skyColor.copy(R.color).multiplyScalar(I),k.groundColor.copy(R.groundColor).multiplyScalar(I),i.hemi[d]=k,d++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ne.LTC_FLOAT_1,i.rectAreaLTC2=ne.LTC_FLOAT_2):(i.rectAreaLTC1=ne.LTC_HALF_1,i.rectAreaLTC2=ne.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let D=i.hash;(D.directionalLength!==p||D.pointLength!==g||D.spotLength!==v||D.rectAreaLength!==m||D.hemiLength!==d||D.numDirectionalShadows!==T||D.numPointShadows!==S||D.numSpotShadows!==_||D.numSpotMaps!==C||D.numLightProbes!==A)&&(i.directional.length=p,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=d,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=T,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=_+C-E,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=A,D.directionalLength=p,D.pointLength=g,D.spotLength=v,D.rectAreaLength=m,D.hemiLength=d,D.numDirectionalShadows=T,D.numPointShadows=S,D.numSpotShadows=_,D.numSpotMaps=C,D.numLightProbes=A,i.version=Zg++)}function l(c,h){let u=0,f=0,p=0,g=0,v=0,m=h.matrixWorldInverse;for(let d=0,T=c.length;d<T;d++){let S=c[d];if(S.isDirectionalLight){let _=i.directional[u];_.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(S.isSpotLight){let _=i.spot[p];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),p++}else if(S.isRectAreaLight){let _=i.rectArea[g];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(S.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(S.width*.5,0,0),_.halfHeight.set(0,S.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){let _=i.point[f];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(m),f++}else if(S.isHemisphereLight){let _=i.hemi[v];_.direction.setFromMatrixPosition(S.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:a,setupView:l,state:i}}function Wc(n){let e=new Jg(n),t=[],i=[];function s(h){c.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Kg(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Wc(n),e.set(s,[a])):r>=o.length?(a=new Wc(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Va=class extends wi{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Vu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Wa=class extends wi{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Qg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,e0=`uniform sampler2D shadow_pass;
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
}`;function t0(n,e,t){let i=new Rr,s=new he,r=new he,o=new dt,a=new Va({depthPacking:Wu}),l=new Wa,c={},h=t.maxTextureSize,u={[Hi]:Nt,[Nt]:Hi,[Tt]:Tt},f=new lt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:Qg,fragmentShader:e0}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new pt;g.setAttribute("position",new yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new tt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rh;let d=this.type;this.render=function(E,A,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let b=n.getRenderTarget(),y=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),P=n.state;P.setBlending(li),P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let I=d!==vi&&this.type===vi,B=d===vi&&this.type!==vi;for(let W=0,k=E.length;W<k;W++){let $=E[W],V=$.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let te=V.getFrameExtents();if(s.multiply(te),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/te.x),s.x=r.x*te.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/te.y),s.y=r.y*te.y,V.mapSize.y=r.y)),V.map===null||I===!0||B===!0){let ue=this.type!==vi?{minFilter:zt,magFilter:zt}:{};V.map!==null&&V.map.dispose(),V.map=new Lt(s.x,s.y,ue),V.map.texture.name=$.name+".shadowMap",V.camera.updateProjectionMatrix()}n.setRenderTarget(V.map),n.clear();let ie=V.getViewportCount();for(let ue=0;ue<ie;ue++){let Re=V.getViewport(ue);o.set(r.x*Re.x,r.y*Re.y,r.x*Re.z,r.y*Re.w),P.viewport(o),V.updateMatrices($,ue),i=V.getFrustum(),_(A,D,V.camera,$,this.type)}V.isPointLightShadow!==!0&&this.type===vi&&T(V,D),V.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(b,y,R)};function T(E,A){let D=e.update(v);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Lt(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(A,null,D,f,v,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(A,null,D,p,v,null)}function S(E,A,D,b){let y=null,R=D.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)y=R;else if(y=D.isPointLight===!0?l:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let P=y.uuid,I=A.uuid,B=c[P];B===void 0&&(B={},c[P]=B);let W=B[I];W===void 0&&(W=y.clone(),B[I]=W,A.addEventListener("dispose",C)),y=W}if(y.visible=A.visible,y.wireframe=A.wireframe,b===vi?y.side=A.shadowSide!==null?A.shadowSide:A.side:y.side=A.shadowSide!==null?A.shadowSide:u[A.side],y.alphaMap=A.alphaMap,y.alphaTest=A.alphaTest,y.map=A.map,y.clipShadows=A.clipShadows,y.clippingPlanes=A.clippingPlanes,y.clipIntersection=A.clipIntersection,y.displacementMap=A.displacementMap,y.displacementScale=A.displacementScale,y.displacementBias=A.displacementBias,y.wireframeLinewidth=A.wireframeLinewidth,y.linewidth=A.linewidth,D.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let P=n.properties.get(y);P.light=D}return y}function _(E,A,D,b,y){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&y===vi)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,E.matrixWorld);let I=e.update(E),B=E.material;if(Array.isArray(B)){let W=I.groups;for(let k=0,$=W.length;k<$;k++){let V=W[k],te=B[V.materialIndex];if(te&&te.visible){let ie=S(E,te,b,y);E.onBeforeShadow(n,E,A,D,I,ie,V),n.renderBufferDirect(D,null,I,ie,E,V),E.onAfterShadow(n,E,A,D,I,ie,V)}}}else if(B.visible){let W=S(E,B,b,y);E.onBeforeShadow(n,E,A,D,I,W,null),n.renderBufferDirect(D,null,I,W,E,null),E.onAfterShadow(n,E,A,D,I,W,null)}}let P=E.children;for(let I=0,B=P.length;I<B;I++)_(P[I],A,D,b,y)}function C(E){E.target.removeEventListener("dispose",C);for(let D in c){let b=c[D],y=E.target.uuid;y in b&&(b[y].dispose(),delete b[y])}}}var i0={[Yo]:$o,[Zo]:Ko,[jo]:Qo,[Vn]:Jo,[$o]:Yo,[Ko]:Zo,[Qo]:jo,[Jo]:Vn};function n0(n,e){function t(){let N=!1,se=new dt,q=null,j=new dt(0,0,0,0);return{setMask:function(ce){q!==ce&&!N&&(n.colorMask(ce,ce,ce,ce),q=ce)},setLocked:function(ce){N=ce},setClear:function(ce,ae,Pe,ht,Et){Et===!0&&(ce*=ht,ae*=ht,Pe*=ht),se.set(ce,ae,Pe,ht),j.equals(se)===!1&&(n.clearColor(ce,ae,Pe,ht),j.copy(se))},reset:function(){N=!1,q=null,j.set(-1,0,0,0)}}}function i(){let N=!1,se=!1,q=null,j=null,ce=null;return{setReversed:function(ae){if(se!==ae){let Pe=e.get("EXT_clip_control");se?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT);let ht=ce;ce=null,this.setClear(ht)}se=ae},getReversed:function(){return se},setTest:function(ae){ae?re(n.DEPTH_TEST):we(n.DEPTH_TEST)},setMask:function(ae){q!==ae&&!N&&(n.depthMask(ae),q=ae)},setFunc:function(ae){if(se&&(ae=i0[ae]),j!==ae){switch(ae){case Yo:n.depthFunc(n.NEVER);break;case $o:n.depthFunc(n.ALWAYS);break;case Zo:n.depthFunc(n.LESS);break;case Vn:n.depthFunc(n.LEQUAL);break;case jo:n.depthFunc(n.EQUAL);break;case Jo:n.depthFunc(n.GEQUAL);break;case Ko:n.depthFunc(n.GREATER);break;case Qo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}j=ae}},setLocked:function(ae){N=ae},setClear:function(ae){ce!==ae&&(se&&(ae=1-ae),n.clearDepth(ae),ce=ae)},reset:function(){N=!1,q=null,j=null,ce=null,se=!1}}}function s(){let N=!1,se=null,q=null,j=null,ce=null,ae=null,Pe=null,ht=null,Et=null;return{setTest:function(Ze){N||(Ze?re(n.STENCIL_TEST):we(n.STENCIL_TEST))},setMask:function(Ze){se!==Ze&&!N&&(n.stencilMask(Ze),se=Ze)},setFunc:function(Ze,Xt,hi){(q!==Ze||j!==Xt||ce!==hi)&&(n.stencilFunc(Ze,Xt,hi),q=Ze,j=Xt,ce=hi)},setOp:function(Ze,Xt,hi){(ae!==Ze||Pe!==Xt||ht!==hi)&&(n.stencilOp(Ze,Xt,hi),ae=Ze,Pe=Xt,ht=hi)},setLocked:function(Ze){N=Ze},setClear:function(Ze){Et!==Ze&&(n.clearStencil(Ze),Et=Ze)},reset:function(){N=!1,se=null,q=null,j=null,ce=null,ae=null,Pe=null,ht=null,Et=null}}}let r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,p=[],g=null,v=!1,m=null,d=null,T=null,S=null,_=null,C=null,E=null,A=new _e(0,0,0),D=0,b=!1,y=null,R=null,P=null,I=null,B=null,W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,$=0,V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(V)[1]),k=$>=1):V.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),k=$>=2);let te=null,ie={},ue=n.getParameter(n.SCISSOR_BOX),Re=n.getParameter(n.VIEWPORT),Ge=new dt().fromArray(ue),X=new dt().fromArray(Re);function K(N,se,q,j){let ce=new Uint8Array(4),ae=n.createTexture();n.bindTexture(N,ae),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Pe=0;Pe<q;Pe++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(se,0,n.RGBA,1,1,j,0,n.RGBA,n.UNSIGNED_BYTE,ce):n.texImage2D(se+Pe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ce);return ae}let me={};me[n.TEXTURE_2D]=K(n.TEXTURE_2D,n.TEXTURE_2D,1),me[n.TEXTURE_CUBE_MAP]=K(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),me[n.TEXTURE_2D_ARRAY]=K(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),me[n.TEXTURE_3D]=K(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),re(n.DEPTH_TEST),o.setFunc(Vn),ke(!1),ze(Yl),re(n.CULL_FACE),O(li);function re(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function we(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function De(N,se){return u[N]!==se?(n.bindFramebuffer(N,se),u[N]=se,N===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=se),N===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=se),!0):!1}function Oe(N,se){let q=p,j=!1;if(N){q=f.get(se),q===void 0&&(q=[],f.set(se,q));let ce=N.textures;if(q.length!==ce.length||q[0]!==n.COLOR_ATTACHMENT0){for(let ae=0,Pe=ce.length;ae<Pe;ae++)q[ae]=n.COLOR_ATTACHMENT0+ae;q.length=ce.length,j=!0}}else q[0]!==n.BACK&&(q[0]=n.BACK,j=!0);j&&n.drawBuffers(q)}function ct(N){return g!==N?(n.useProgram(N),g=N,!0):!1}let Ve={[tn]:n.FUNC_ADD,[Mu]:n.FUNC_SUBTRACT,[Su]:n.FUNC_REVERSE_SUBTRACT};Ve[Tu]=n.MIN,Ve[Eu]=n.MAX;let ut={[wu]:n.ZERO,[Au]:n.ONE,[Cu]:n.SRC_COLOR,[qo]:n.SRC_ALPHA,[Nu]:n.SRC_ALPHA_SATURATE,[Lu]:n.DST_COLOR,[Du]:n.DST_ALPHA,[Ru]:n.ONE_MINUS_SRC_COLOR,[Xo]:n.ONE_MINUS_SRC_ALPHA,[Iu]:n.ONE_MINUS_DST_COLOR,[Pu]:n.ONE_MINUS_DST_ALPHA,[Fu]:n.CONSTANT_COLOR,[Uu]:n.ONE_MINUS_CONSTANT_COLOR,[Ou]:n.CONSTANT_ALPHA,[Bu]:n.ONE_MINUS_CONSTANT_ALPHA};function O(N,se,q,j,ce,ae,Pe,ht,Et,Ze){if(N===li){v===!0&&(we(n.BLEND),v=!1);return}if(v===!1&&(re(n.BLEND),v=!0),N!==bu){if(N!==m||Ze!==b){if((d!==tn||_!==tn)&&(n.blendEquation(n.FUNC_ADD),d=tn,_=tn),Ze)switch(N){case kn:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case at:n.blendFunc(n.ONE,n.ONE);break;case $l:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Zl:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case kn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case at:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case $l:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Zl:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}T=null,S=null,C=null,E=null,A.set(0,0,0),D=0,m=N,b=Ze}return}ce=ce||se,ae=ae||q,Pe=Pe||j,(se!==d||ce!==_)&&(n.blendEquationSeparate(Ve[se],Ve[ce]),d=se,_=ce),(q!==T||j!==S||ae!==C||Pe!==E)&&(n.blendFuncSeparate(ut[q],ut[j],ut[ae],ut[Pe]),T=q,S=j,C=ae,E=Pe),(ht.equals(A)===!1||Et!==D)&&(n.blendColor(ht.r,ht.g,ht.b,Et),A.copy(ht),D=Et),m=N,b=!1}function Gt(N,se){N.side===Tt?we(n.CULL_FACE):re(n.CULL_FACE);let q=N.side===Nt;se&&(q=!q),ke(q),N.blending===kn&&N.transparent===!1?O(li):O(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let j=N.stencilWrite;a.setTest(j),j&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),nt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?re(n.SAMPLE_ALPHA_TO_COVERAGE):we(n.SAMPLE_ALPHA_TO_COVERAGE)}function ke(N){y!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),y=N)}function ze(N){N!==yu?(re(n.CULL_FACE),N!==R&&(N===Yl?n.cullFace(n.BACK):N===_u?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):we(n.CULL_FACE),R=N}function Te(N){N!==P&&(k&&n.lineWidth(N),P=N)}function nt(N,se,q){N?(re(n.POLYGON_OFFSET_FILL),(I!==se||B!==q)&&(n.polygonOffset(se,q),I=se,B=q)):we(n.POLYGON_OFFSET_FILL)}function Se(N){N?re(n.SCISSOR_TEST):we(n.SCISSOR_TEST)}function w(N){N===void 0&&(N=n.TEXTURE0+W-1),te!==N&&(n.activeTexture(N),te=N)}function x(N,se,q){q===void 0&&(te===null?q=n.TEXTURE0+W-1:q=te);let j=ie[q];j===void 0&&(j={type:void 0,texture:void 0},ie[q]=j),(j.type!==N||j.texture!==se)&&(te!==q&&(n.activeTexture(q),te=q),n.bindTexture(N,se||me[N]),j.type=N,j.texture=se)}function z(){let N=ie[te];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Z(){try{n.compressedTexImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function J(){try{n.compressedTexImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Y(){try{n.texSubImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function xe(){try{n.texSubImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function oe(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function de(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function We(){try{n.texStorage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Q(){try{n.texStorage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function fe(){try{n.texImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ee(){try{n.texImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ae(N){Ge.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),Ge.copy(N))}function pe(N){X.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),X.copy(N))}function He(N,se){let q=c.get(se);q===void 0&&(q=new WeakMap,c.set(se,q));let j=q.get(N);j===void 0&&(j=n.getUniformBlockIndex(se,N.name),q.set(N,j))}function Ne(N,se){let j=c.get(se).get(N);l.get(se)!==j&&(n.uniformBlockBinding(se,j,N.__bindingPointIndex),l.set(se,j))}function Qe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},te=null,ie={},u={},f=new WeakMap,p=[],g=null,v=!1,m=null,d=null,T=null,S=null,_=null,C=null,E=null,A=new _e(0,0,0),D=0,b=!1,y=null,R=null,P=null,I=null,B=null,Ge.set(0,0,n.canvas.width,n.canvas.height),X.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:re,disable:we,bindFramebuffer:De,drawBuffers:Oe,useProgram:ct,setBlending:O,setMaterial:Gt,setFlipSided:ke,setCullFace:ze,setLineWidth:Te,setPolygonOffset:nt,setScissorTest:Se,activeTexture:w,bindTexture:x,unbindTexture:z,compressedTexImage2D:Z,compressedTexImage3D:J,texImage2D:fe,texImage3D:Ee,updateUBOMapping:He,uniformBlockBinding:Ne,texStorage2D:We,texStorage3D:Q,texSubImage2D:Y,texSubImage3D:xe,compressedTexSubImage2D:oe,compressedTexSubImage3D:de,scissor:Ae,viewport:pe,reset:Qe}}function qc(n,e,t,i){let s=s0(i);switch(t){case uh:return n*e;case fh:return n*e;case ph:return n*e*2;case _l:return n*e/s.components*s.byteLength;case xl:return n*e/s.components*s.byteLength;case mh:return n*e*2/s.components*s.byteLength;case bl:return n*e*2/s.components*s.byteLength;case dh:return n*e*3/s.components*s.byteLength;case Qt:return n*e*4/s.components*s.byteLength;case Ml:return n*e*4/s.components*s.byteLength;case mr:case gr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case vr:case yr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ra:case aa:return Math.max(n,16)*Math.max(e,8)/4;case sa:case oa:return Math.max(n,8)*Math.max(e,8)/2;case la:case ca:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ha:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ua:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case da:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case fa:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case pa:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ma:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ga:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case va:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ya:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case _a:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case xa:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case ba:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ma:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Sa:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ta:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case _r:case Ea:case wa:return Math.ceil(n/4)*Math.ceil(e/4)*16;case gh:case Aa:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ca:case Ra:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function s0(n){switch(n){case bi:case lh:return{byteLength:1,components:1};case Ss:case ch:case ii:return{byteLength:2,components:1};case vl:case yl:return{byteLength:2,components:4};case on:case gl:case ai:return{byteLength:4,components:1};case hh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function r0(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new he,h=new WeakMap,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,x){return p?new OffscreenCanvas(w,x):Mr("canvas")}function v(w,x,z){let Z=1,J=Se(w);if((J.width>z||J.height>z)&&(Z=z/Math.max(J.width,J.height)),Z<1)if(typeof HTMLImageElement!="undefined"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&w instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&w instanceof ImageBitmap||typeof VideoFrame!="undefined"&&w instanceof VideoFrame){let Y=Math.floor(Z*J.width),xe=Math.floor(Z*J.height);u===void 0&&(u=g(Y,xe));let oe=x?g(Y,xe):u;return oe.width=Y,oe.height=xe,oe.getContext("2d").drawImage(w,0,0,Y,xe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+Y+"x"+xe+")."),oe}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),w;return w}function m(w){return w.generateMipmaps}function d(w){n.generateMipmap(w)}function T(w){return w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?n.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(w,x,z,Z,J=!1){if(w!==null){if(n[w]!==void 0)return n[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let Y=x;if(x===n.RED&&(z===n.FLOAT&&(Y=n.R32F),z===n.HALF_FLOAT&&(Y=n.R16F),z===n.UNSIGNED_BYTE&&(Y=n.R8)),x===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(Y=n.R8UI),z===n.UNSIGNED_SHORT&&(Y=n.R16UI),z===n.UNSIGNED_INT&&(Y=n.R32UI),z===n.BYTE&&(Y=n.R8I),z===n.SHORT&&(Y=n.R16I),z===n.INT&&(Y=n.R32I)),x===n.RG&&(z===n.FLOAT&&(Y=n.RG32F),z===n.HALF_FLOAT&&(Y=n.RG16F),z===n.UNSIGNED_BYTE&&(Y=n.RG8)),x===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(Y=n.RG8UI),z===n.UNSIGNED_SHORT&&(Y=n.RG16UI),z===n.UNSIGNED_INT&&(Y=n.RG32UI),z===n.BYTE&&(Y=n.RG8I),z===n.SHORT&&(Y=n.RG16I),z===n.INT&&(Y=n.RG32I)),x===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),z===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),z===n.UNSIGNED_INT&&(Y=n.RGB32UI),z===n.BYTE&&(Y=n.RGB8I),z===n.SHORT&&(Y=n.RGB16I),z===n.INT&&(Y=n.RGB32I)),x===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),z===n.UNSIGNED_INT&&(Y=n.RGBA32UI),z===n.BYTE&&(Y=n.RGBA8I),z===n.SHORT&&(Y=n.RGBA16I),z===n.INT&&(Y=n.RGBA32I)),x===n.RGB&&z===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),x===n.RGBA){let xe=J?qr:Be.getTransfer(Z);z===n.FLOAT&&(Y=n.RGBA32F),z===n.HALF_FLOAT&&(Y=n.RGBA16F),z===n.UNSIGNED_BYTE&&(Y=xe===$e?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function _(w,x){let z;return w?x===null||x===on||x===Xn?z=n.DEPTH24_STENCIL8:x===ai?z=n.DEPTH32F_STENCIL8:x===Ss&&(z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===on||x===Xn?z=n.DEPTH_COMPONENT24:x===ai?z=n.DEPTH_COMPONENT32F:x===Ss&&(z=n.DEPTH_COMPONENT16),z}function C(w,x){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==zt&&w.minFilter!==oi?Math.log2(Math.max(x.width,x.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?x.mipmaps.length:1}function E(w){let x=w.target;x.removeEventListener("dispose",E),D(x),x.isVideoTexture&&h.delete(x)}function A(w){let x=w.target;x.removeEventListener("dispose",A),y(x)}function D(w){let x=i.get(w);if(x.__webglInit===void 0)return;let z=w.source,Z=f.get(z);if(Z){let J=Z[x.__cacheKey];J.usedTimes--,J.usedTimes===0&&b(w),Object.keys(Z).length===0&&f.delete(z)}i.remove(w)}function b(w){let x=i.get(w);n.deleteTexture(x.__webglTexture);let z=w.source,Z=f.get(z);delete Z[x.__cacheKey],o.memory.textures--}function y(w){let x=i.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),i.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(x.__webglFramebuffer[Z]))for(let J=0;J<x.__webglFramebuffer[Z].length;J++)n.deleteFramebuffer(x.__webglFramebuffer[Z][J]);else n.deleteFramebuffer(x.__webglFramebuffer[Z]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[Z])}else{if(Array.isArray(x.__webglFramebuffer))for(let Z=0;Z<x.__webglFramebuffer.length;Z++)n.deleteFramebuffer(x.__webglFramebuffer[Z]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Z=0;Z<x.__webglColorRenderbuffer.length;Z++)x.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[Z]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let z=w.textures;for(let Z=0,J=z.length;Z<J;Z++){let Y=i.get(z[Z]);Y.__webglTexture&&(n.deleteTexture(Y.__webglTexture),o.memory.textures--),i.remove(z[Z])}i.remove(w)}let R=0;function P(){R=0}function I(){let w=R;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),R+=1,w}function B(w){let x=[];return x.push(w.wrapS),x.push(w.wrapT),x.push(w.wrapR||0),x.push(w.magFilter),x.push(w.minFilter),x.push(w.anisotropy),x.push(w.internalFormat),x.push(w.format),x.push(w.type),x.push(w.generateMipmaps),x.push(w.premultiplyAlpha),x.push(w.flipY),x.push(w.unpackAlignment),x.push(w.colorSpace),x.join()}function W(w,x){let z=i.get(w);if(w.isVideoTexture&&Te(w),w.isRenderTargetTexture===!1&&w.version>0&&z.__version!==w.version){let Z=w.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(z,w,x);return}}t.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+x)}function k(w,x){let z=i.get(w);if(w.version>0&&z.__version!==w.version){X(z,w,x);return}t.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+x)}function $(w,x){let z=i.get(w);if(w.version>0&&z.__version!==w.version){X(z,w,x);return}t.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+x)}function V(w,x){let z=i.get(w);if(w.version>0&&z.__version!==w.version){K(z,w,x);return}t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+x)}let te={[ia]:n.REPEAT,[sn]:n.CLAMP_TO_EDGE,[na]:n.MIRRORED_REPEAT},ie={[zt]:n.NEAREST,[Gu]:n.NEAREST_MIPMAP_NEAREST,[ks]:n.NEAREST_MIPMAP_LINEAR,[oi]:n.LINEAR,[mo]:n.LINEAR_MIPMAP_NEAREST,[rn]:n.LINEAR_MIPMAP_LINEAR},ue={[Yu]:n.NEVER,[Qu]:n.ALWAYS,[$u]:n.LESS,[vh]:n.LEQUAL,[Zu]:n.EQUAL,[Ku]:n.GEQUAL,[ju]:n.GREATER,[Ju]:n.NOTEQUAL};function Re(w,x){if(x.type===ai&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===oi||x.magFilter===mo||x.magFilter===ks||x.magFilter===rn||x.minFilter===oi||x.minFilter===mo||x.minFilter===ks||x.minFilter===rn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(w,n.TEXTURE_WRAP_S,te[x.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,te[x.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,te[x.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,ie[x.magFilter]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,ie[x.minFilter]),x.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,ue[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===zt||x.minFilter!==ks&&x.minFilter!==rn||x.type===ai&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(w,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function Ge(w,x){let z=!1;w.__webglInit===void 0&&(w.__webglInit=!0,x.addEventListener("dispose",E));let Z=x.source,J=f.get(Z);J===void 0&&(J={},f.set(Z,J));let Y=B(x);if(Y!==w.__cacheKey){J[Y]===void 0&&(J[Y]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,z=!0),J[Y].usedTimes++;let xe=J[w.__cacheKey];xe!==void 0&&(J[w.__cacheKey].usedTimes--,xe.usedTimes===0&&b(x)),w.__cacheKey=Y,w.__webglTexture=J[Y].texture}return z}function X(w,x,z){let Z=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(Z=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(Z=n.TEXTURE_3D);let J=Ge(w,x),Y=x.source;t.bindTexture(Z,w.__webglTexture,n.TEXTURE0+z);let xe=i.get(Y);if(Y.version!==xe.__version||J===!0){t.activeTexture(n.TEXTURE0+z);let oe=Be.getPrimaries(Be.workingColorSpace),de=x.colorSpace===Bi?null:Be.getPrimaries(x.colorSpace),We=x.colorSpace===Bi||oe===de?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,We);let Q=v(x.image,!1,s.maxTextureSize);Q=nt(x,Q);let fe=r.convert(x.format,x.colorSpace),Ee=r.convert(x.type),Ae=S(x.internalFormat,fe,Ee,x.colorSpace,x.isVideoTexture);Re(Z,x);let pe,He=x.mipmaps,Ne=x.isVideoTexture!==!0,Qe=xe.__version===void 0||J===!0,N=Y.dataReady,se=C(x,Q);if(x.isDepthTexture)Ae=_(x.format===Yn,x.type),Qe&&(Ne?t.texStorage2D(n.TEXTURE_2D,1,Ae,Q.width,Q.height):t.texImage2D(n.TEXTURE_2D,0,Ae,Q.width,Q.height,0,fe,Ee,null));else if(x.isDataTexture)if(He.length>0){Ne&&Qe&&t.texStorage2D(n.TEXTURE_2D,se,Ae,He[0].width,He[0].height);for(let q=0,j=He.length;q<j;q++)pe=He[q],Ne?N&&t.texSubImage2D(n.TEXTURE_2D,q,0,0,pe.width,pe.height,fe,Ee,pe.data):t.texImage2D(n.TEXTURE_2D,q,Ae,pe.width,pe.height,0,fe,Ee,pe.data);x.generateMipmaps=!1}else Ne?(Qe&&t.texStorage2D(n.TEXTURE_2D,se,Ae,Q.width,Q.height),N&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Q.width,Q.height,fe,Ee,Q.data)):t.texImage2D(n.TEXTURE_2D,0,Ae,Q.width,Q.height,0,fe,Ee,Q.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Ne&&Qe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,se,Ae,He[0].width,He[0].height,Q.depth);for(let q=0,j=He.length;q<j;q++)if(pe=He[q],x.format!==Qt)if(fe!==null)if(Ne){if(N)if(x.layerUpdates.size>0){let ce=qc(pe.width,pe.height,x.format,x.type);for(let ae of x.layerUpdates){let Pe=pe.data.subarray(ae*ce/pe.data.BYTES_PER_ELEMENT,(ae+1)*ce/pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,ae,pe.width,pe.height,1,fe,Pe)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,0,pe.width,pe.height,Q.depth,fe,pe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,q,Ae,pe.width,pe.height,Q.depth,0,pe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ne?N&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,0,pe.width,pe.height,Q.depth,fe,Ee,pe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,q,Ae,pe.width,pe.height,Q.depth,0,fe,Ee,pe.data)}else{Ne&&Qe&&t.texStorage2D(n.TEXTURE_2D,se,Ae,He[0].width,He[0].height);for(let q=0,j=He.length;q<j;q++)pe=He[q],x.format!==Qt?fe!==null?Ne?N&&t.compressedTexSubImage2D(n.TEXTURE_2D,q,0,0,pe.width,pe.height,fe,pe.data):t.compressedTexImage2D(n.TEXTURE_2D,q,Ae,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ne?N&&t.texSubImage2D(n.TEXTURE_2D,q,0,0,pe.width,pe.height,fe,Ee,pe.data):t.texImage2D(n.TEXTURE_2D,q,Ae,pe.width,pe.height,0,fe,Ee,pe.data)}else if(x.isDataArrayTexture)if(Ne){if(Qe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,se,Ae,Q.width,Q.height,Q.depth),N)if(x.layerUpdates.size>0){let q=qc(Q.width,Q.height,x.format,x.type);for(let j of x.layerUpdates){let ce=Q.data.subarray(j*q/Q.data.BYTES_PER_ELEMENT,(j+1)*q/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,j,Q.width,Q.height,1,fe,Ee,ce)}x.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,fe,Ee,Q.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ae,Q.width,Q.height,Q.depth,0,fe,Ee,Q.data);else if(x.isData3DTexture)Ne?(Qe&&t.texStorage3D(n.TEXTURE_3D,se,Ae,Q.width,Q.height,Q.depth),N&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,fe,Ee,Q.data)):t.texImage3D(n.TEXTURE_3D,0,Ae,Q.width,Q.height,Q.depth,0,fe,Ee,Q.data);else if(x.isFramebufferTexture){if(Qe)if(Ne)t.texStorage2D(n.TEXTURE_2D,se,Ae,Q.width,Q.height);else{let q=Q.width,j=Q.height;for(let ce=0;ce<se;ce++)t.texImage2D(n.TEXTURE_2D,ce,Ae,q,j,0,fe,Ee,null),q>>=1,j>>=1}}else if(He.length>0){if(Ne&&Qe){let q=Se(He[0]);t.texStorage2D(n.TEXTURE_2D,se,Ae,q.width,q.height)}for(let q=0,j=He.length;q<j;q++)pe=He[q],Ne?N&&t.texSubImage2D(n.TEXTURE_2D,q,0,0,fe,Ee,pe):t.texImage2D(n.TEXTURE_2D,q,Ae,fe,Ee,pe);x.generateMipmaps=!1}else if(Ne){if(Qe){let q=Se(Q);t.texStorage2D(n.TEXTURE_2D,se,Ae,q.width,q.height)}N&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,fe,Ee,Q)}else t.texImage2D(n.TEXTURE_2D,0,Ae,fe,Ee,Q);m(x)&&d(Z),xe.__version=Y.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function K(w,x,z){if(x.image.length!==6)return;let Z=Ge(w,x),J=x.source;t.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+z);let Y=i.get(J);if(J.version!==Y.__version||Z===!0){t.activeTexture(n.TEXTURE0+z);let xe=Be.getPrimaries(Be.workingColorSpace),oe=x.colorSpace===Bi?null:Be.getPrimaries(x.colorSpace),de=x.colorSpace===Bi||xe===oe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);let We=x.isCompressedTexture||x.image[0].isCompressedTexture,Q=x.image[0]&&x.image[0].isDataTexture,fe=[];for(let j=0;j<6;j++)!We&&!Q?fe[j]=v(x.image[j],!0,s.maxCubemapSize):fe[j]=Q?x.image[j].image:x.image[j],fe[j]=nt(x,fe[j]);let Ee=fe[0],Ae=r.convert(x.format,x.colorSpace),pe=r.convert(x.type),He=S(x.internalFormat,Ae,pe,x.colorSpace),Ne=x.isVideoTexture!==!0,Qe=Y.__version===void 0||Z===!0,N=J.dataReady,se=C(x,Ee);Re(n.TEXTURE_CUBE_MAP,x);let q;if(We){Ne&&Qe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,se,He,Ee.width,Ee.height);for(let j=0;j<6;j++){q=fe[j].mipmaps;for(let ce=0;ce<q.length;ce++){let ae=q[ce];x.format!==Qt?Ae!==null?Ne?N&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,ce,0,0,ae.width,ae.height,Ae,ae.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,ce,He,ae.width,ae.height,0,ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ne?N&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,ce,0,0,ae.width,ae.height,Ae,pe,ae.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,ce,He,ae.width,ae.height,0,Ae,pe,ae.data)}}}else{if(q=x.mipmaps,Ne&&Qe){q.length>0&&se++;let j=Se(fe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,se,He,j.width,j.height)}for(let j=0;j<6;j++)if(Q){Ne?N&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,fe[j].width,fe[j].height,Ae,pe,fe[j].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,He,fe[j].width,fe[j].height,0,Ae,pe,fe[j].data);for(let ce=0;ce<q.length;ce++){let Pe=q[ce].image[j].image;Ne?N&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,ce+1,0,0,Pe.width,Pe.height,Ae,pe,Pe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,ce+1,He,Pe.width,Pe.height,0,Ae,pe,Pe.data)}}else{Ne?N&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Ae,pe,fe[j]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,He,Ae,pe,fe[j]);for(let ce=0;ce<q.length;ce++){let ae=q[ce];Ne?N&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,ce+1,0,0,Ae,pe,ae.image[j]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,ce+1,He,Ae,pe,ae.image[j])}}}m(x)&&d(n.TEXTURE_CUBE_MAP),Y.__version=J.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function me(w,x,z,Z,J,Y){let xe=r.convert(z.format,z.colorSpace),oe=r.convert(z.type),de=S(z.internalFormat,xe,oe,z.colorSpace),We=i.get(x),Q=i.get(z);if(Q.__renderTarget=x,!We.__hasExternalTextures){let fe=Math.max(1,x.width>>Y),Ee=Math.max(1,x.height>>Y);J===n.TEXTURE_3D||J===n.TEXTURE_2D_ARRAY?t.texImage3D(J,Y,de,fe,Ee,x.depth,0,xe,oe,null):t.texImage2D(J,Y,de,fe,Ee,0,xe,oe,null)}t.bindFramebuffer(n.FRAMEBUFFER,w),ze(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Z,J,Q.__webglTexture,0,ke(x)):(J===n.TEXTURE_2D||J>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Z,J,Q.__webglTexture,Y),t.bindFramebuffer(n.FRAMEBUFFER,null)}function re(w,x,z){if(n.bindRenderbuffer(n.RENDERBUFFER,w),x.depthBuffer){let Z=x.depthTexture,J=Z&&Z.isDepthTexture?Z.type:null,Y=_(x.stencilBuffer,J),xe=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=ke(x);ze(x)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,oe,Y,x.width,x.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,oe,Y,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,Y,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,xe,n.RENDERBUFFER,w)}else{let Z=x.textures;for(let J=0;J<Z.length;J++){let Y=Z[J],xe=r.convert(Y.format,Y.colorSpace),oe=r.convert(Y.type),de=S(Y.internalFormat,xe,oe,Y.colorSpace),We=ke(x);z&&ze(x)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,We,de,x.width,x.height):ze(x)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,We,de,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,de,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function we(w,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,w),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=i.get(x.depthTexture);Z.__renderTarget=x,(!Z.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),W(x.depthTexture,0);let J=Z.__webglTexture,Y=ke(x);if(x.depthTexture.format===zn)ze(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,J,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,J,0);else if(x.depthTexture.format===Yn)ze(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,J,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function De(w){let x=i.get(w),z=w.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==w.depthTexture){let Z=w.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),Z){let J=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,Z.removeEventListener("dispose",J)};Z.addEventListener("dispose",J),x.__depthDisposeCallback=J}x.__boundDepthTexture=Z}if(w.depthTexture&&!x.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");we(x.__webglFramebuffer,w)}else if(z){x.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[Z]),x.__webglDepthbuffer[Z]===void 0)x.__webglDepthbuffer[Z]=n.createRenderbuffer(),re(x.__webglDepthbuffer[Z],w,!1);else{let J=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=x.__webglDepthbuffer[Z];n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,Y)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),re(x.__webglDepthbuffer,w,!1);else{let Z=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,J)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Oe(w,x,z){let Z=i.get(w);x!==void 0&&me(Z.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&De(w)}function ct(w){let x=w.texture,z=i.get(w),Z=i.get(x);w.addEventListener("dispose",A);let J=w.textures,Y=w.isWebGLCubeRenderTarget===!0,xe=J.length>1;if(xe||(Z.__webglTexture===void 0&&(Z.__webglTexture=n.createTexture()),Z.__version=x.version,o.memory.textures++),Y){z.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(x.mipmaps&&x.mipmaps.length>0){z.__webglFramebuffer[oe]=[];for(let de=0;de<x.mipmaps.length;de++)z.__webglFramebuffer[oe][de]=n.createFramebuffer()}else z.__webglFramebuffer[oe]=n.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){z.__webglFramebuffer=[];for(let oe=0;oe<x.mipmaps.length;oe++)z.__webglFramebuffer[oe]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(xe)for(let oe=0,de=J.length;oe<de;oe++){let We=i.get(J[oe]);We.__webglTexture===void 0&&(We.__webglTexture=n.createTexture(),o.memory.textures++)}if(w.samples>0&&ze(w)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let oe=0;oe<J.length;oe++){let de=J[oe];z.__webglColorRenderbuffer[oe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[oe]);let We=r.convert(de.format,de.colorSpace),Q=r.convert(de.type),fe=S(de.internalFormat,We,Q,de.colorSpace,w.isXRRenderTarget===!0),Ee=ke(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ee,fe,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.RENDERBUFFER,z.__webglColorRenderbuffer[oe])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),re(z.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Y){t.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture),Re(n.TEXTURE_CUBE_MAP,x);for(let oe=0;oe<6;oe++)if(x.mipmaps&&x.mipmaps.length>0)for(let de=0;de<x.mipmaps.length;de++)me(z.__webglFramebuffer[oe][de],w,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,de);else me(z.__webglFramebuffer[oe],w,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);m(x)&&d(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(xe){for(let oe=0,de=J.length;oe<de;oe++){let We=J[oe],Q=i.get(We);t.bindTexture(n.TEXTURE_2D,Q.__webglTexture),Re(n.TEXTURE_2D,We),me(z.__webglFramebuffer,w,We,n.COLOR_ATTACHMENT0+oe,n.TEXTURE_2D,0),m(We)&&d(n.TEXTURE_2D)}t.unbindTexture()}else{let oe=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(oe=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(oe,Z.__webglTexture),Re(oe,x),x.mipmaps&&x.mipmaps.length>0)for(let de=0;de<x.mipmaps.length;de++)me(z.__webglFramebuffer[de],w,x,n.COLOR_ATTACHMENT0,oe,de);else me(z.__webglFramebuffer,w,x,n.COLOR_ATTACHMENT0,oe,0);m(x)&&d(oe),t.unbindTexture()}w.depthBuffer&&De(w)}function Ve(w){let x=w.textures;for(let z=0,Z=x.length;z<Z;z++){let J=x[z];if(m(J)){let Y=T(w),xe=i.get(J).__webglTexture;t.bindTexture(Y,xe),d(Y),t.unbindTexture()}}}let ut=[],O=[];function Gt(w){if(w.samples>0){if(ze(w)===!1){let x=w.textures,z=w.width,Z=w.height,J=n.COLOR_BUFFER_BIT,Y=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=i.get(w),oe=x.length>1;if(oe)for(let de=0;de<x.length;de++)t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let de=0;de<x.length;de++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(J|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(J|=n.STENCIL_BUFFER_BIT)),oe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,xe.__webglColorRenderbuffer[de]);let We=i.get(x[de]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,We,0)}n.blitFramebuffer(0,0,z,Z,0,0,z,Z,J,n.NEAREST),l===!0&&(ut.length=0,O.length=0,ut.push(n.COLOR_ATTACHMENT0+de),w.depthBuffer&&w.resolveDepthBuffer===!1&&(ut.push(Y),O.push(Y),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,O)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ut))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),oe)for(let de=0;de<x.length;de++){t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.RENDERBUFFER,xe.__webglColorRenderbuffer[de]);let We=i.get(x[de]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.TEXTURE_2D,We,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){let x=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function ke(w){return Math.min(s.maxSamples,w.samples)}function ze(w){let x=i.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Te(w){let x=o.render.frame;h.get(w)!==x&&(h.set(w,x),w.update())}function nt(w,x){let z=w.colorSpace,Z=w.format,J=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||z!==Qn&&z!==Bi&&(Be.getTransfer(z)===$e?(Z!==Qt||J!==bi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),x}function Se(w){return typeof HTMLImageElement!="undefined"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame!="undefined"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=P,this.setTexture2D=W,this.setTexture2DArray=k,this.setTexture3D=$,this.setTextureCube=V,this.rebindTextures=Oe,this.setupRenderTarget=ct,this.updateRenderTargetMipmap=Ve,this.updateMultisampleRenderTarget=Gt,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=me,this.useMultisampledRTT=ze}function o0(n,e){function t(i,s=Bi){let r,o=Be.getTransfer(s);if(i===bi)return n.UNSIGNED_BYTE;if(i===vl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===yl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===hh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===lh)return n.BYTE;if(i===ch)return n.SHORT;if(i===Ss)return n.UNSIGNED_SHORT;if(i===gl)return n.INT;if(i===on)return n.UNSIGNED_INT;if(i===ai)return n.FLOAT;if(i===ii)return n.HALF_FLOAT;if(i===uh)return n.ALPHA;if(i===dh)return n.RGB;if(i===Qt)return n.RGBA;if(i===fh)return n.LUMINANCE;if(i===ph)return n.LUMINANCE_ALPHA;if(i===zn)return n.DEPTH_COMPONENT;if(i===Yn)return n.DEPTH_STENCIL;if(i===_l)return n.RED;if(i===xl)return n.RED_INTEGER;if(i===mh)return n.RG;if(i===bl)return n.RG_INTEGER;if(i===Ml)return n.RGBA_INTEGER;if(i===mr||i===gr||i===vr||i===yr)if(o===$e)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===mr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===mr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===gr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===vr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===yr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===sa||i===ra||i===oa||i===aa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===sa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ra)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===oa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===aa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===la||i===ca||i===ha)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===la||i===ca)return o===$e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ha)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ua||i===da||i===fa||i===pa||i===ma||i===ga||i===va||i===ya||i===_a||i===xa||i===ba||i===Ma||i===Sa||i===Ta)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ua)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===da)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===fa)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===pa)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ma)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ga)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===va)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ya)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===_a)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===xa)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ba)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ma)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Sa)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ta)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===_r||i===Ea||i===wa)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===_r)return o===$e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ea)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===wa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===gh||i===Aa||i===Ca||i===Ra)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===_r)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Aa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ca)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ra)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Xn?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var qa=class extends Pt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},gt=class extends ft{constructor(){super(),this.isGroup=!0,this.type="Group"}},a0={type:"move"},Ms=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,i),d=this._getHandJoint(c,v);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(a0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new gt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},l0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,c0=`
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

}`,Xa=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new Ft,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new lt({vertexShader:l0,fragmentShader:c0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new tt(new Dr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ya=class extends Mi{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,g=null,v=new Xa,m=t.getContextAttributes(),d=null,T=null,S=[],_=[],C=new he,E=null,A=new Pt;A.viewport=new dt;let D=new Pt;D.viewport=new dt;let b=[A,D],y=new qa,R=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let K=S[X];return K===void 0&&(K=new Ms,S[X]=K),K.getTargetRaySpace()},this.getControllerGrip=function(X){let K=S[X];return K===void 0&&(K=new Ms,S[X]=K),K.getGripSpace()},this.getHand=function(X){let K=S[X];return K===void 0&&(K=new Ms,S[X]=K),K.getHandSpace()};function I(X){let K=_.indexOf(X.inputSource);if(K===-1)return;let me=S[K];me!==void 0&&(me.update(X.inputSource,X.frame,c||o),me.dispatchEvent({type:X.type,data:X.inputSource}))}function B(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",W);for(let X=0;X<S.length;X++){let K=_[X];K!==null&&(_[X]=null,S[X].disconnect(K))}R=null,P=null,v.reset(),e.setRenderTarget(d),p=null,f=null,u=null,s=null,T=null,Ge.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(d=e.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",B),s.addEventListener("inputsourceschange",W),m.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(C),s.renderState.layers===void 0){let K={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,K),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),T=new Lt(p.framebufferWidth,p.framebufferHeight,{format:Qt,type:bi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let K=null,me=null,re=null;m.depth&&(re=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,K=m.stencil?Yn:zn,me=m.stencil?Xn:on);let we={colorFormat:t.RGBA8,depthFormat:re,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer(we),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),T=new Lt(f.textureWidth,f.textureHeight,{format:Qt,type:bi,depthTexture:new Lr(f.textureWidth,f.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ge.setContext(s),Ge.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function W(X){for(let K=0;K<X.removed.length;K++){let me=X.removed[K],re=_.indexOf(me);re>=0&&(_[re]=null,S[re].disconnect(me))}for(let K=0;K<X.added.length;K++){let me=X.added[K],re=_.indexOf(me);if(re===-1){for(let De=0;De<S.length;De++)if(De>=_.length){_.push(me),re=De;break}else if(_[De]===null){_[De]=me,re=De;break}if(re===-1)break}let we=S[re];we&&we.connect(me)}}let k=new L,$=new L;function V(X,K,me){k.setFromMatrixPosition(K.matrixWorld),$.setFromMatrixPosition(me.matrixWorld);let re=k.distanceTo($),we=K.projectionMatrix.elements,De=me.projectionMatrix.elements,Oe=we[14]/(we[10]-1),ct=we[14]/(we[10]+1),Ve=(we[9]+1)/we[5],ut=(we[9]-1)/we[5],O=(we[8]-1)/we[0],Gt=(De[8]+1)/De[0],ke=Oe*O,ze=Oe*Gt,Te=re/(-O+Gt),nt=Te*-O;if(K.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(nt),X.translateZ(Te),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),we[10]===-1)X.projectionMatrix.copy(K.projectionMatrix),X.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let Se=Oe+Te,w=ct+Te,x=ke-nt,z=ze+(re-nt),Z=Ve*ct/w*Se,J=ut*ct/w*Se;X.projectionMatrix.makePerspective(x,z,Z,J,Se,w),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function te(X,K){K===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(K.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let K=X.near,me=X.far;v.texture!==null&&(v.depthNear>0&&(K=v.depthNear),v.depthFar>0&&(me=v.depthFar)),y.near=D.near=A.near=K,y.far=D.far=A.far=me,(R!==y.near||P!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),R=y.near,P=y.far),A.layers.mask=X.layers.mask|2,D.layers.mask=X.layers.mask|4,y.layers.mask=A.layers.mask|D.layers.mask;let re=X.parent,we=y.cameras;te(y,re);for(let De=0;De<we.length;De++)te(we[De],re);we.length===2?V(y,A,D):y.projectionMatrix.copy(A.projectionMatrix),ie(X,y,re)};function ie(X,K,me){me===null?X.matrix.copy(K.matrixWorld):(X.matrix.copy(me.matrixWorld),X.matrix.invert(),X.matrix.multiply(K.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(K.projectionMatrix),X.projectionMatrixInverse.copy(K.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Ts*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(X){l=X,f!==null&&(f.fixedFoveation=X),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=X)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(y)};let ue=null;function Re(X,K){if(h=K.getViewerPose(c||o),g=K,h!==null){let me=h.views;p!==null&&(e.setRenderTargetFramebuffer(T,p.framebuffer),e.setRenderTarget(T));let re=!1;me.length!==y.cameras.length&&(y.cameras.length=0,re=!0);for(let De=0;De<me.length;De++){let Oe=me[De],ct=null;if(p!==null)ct=p.getViewport(Oe);else{let ut=u.getViewSubImage(f,Oe);ct=ut.viewport,De===0&&(e.setRenderTargetTextures(T,ut.colorTexture,f.ignoreDepthValues?void 0:ut.depthStencilTexture),e.setRenderTarget(T))}let Ve=b[De];Ve===void 0&&(Ve=new Pt,Ve.layers.enable(De),Ve.viewport=new dt,b[De]=Ve),Ve.matrix.fromArray(Oe.transform.matrix),Ve.matrix.decompose(Ve.position,Ve.quaternion,Ve.scale),Ve.projectionMatrix.fromArray(Oe.projectionMatrix),Ve.projectionMatrixInverse.copy(Ve.projectionMatrix).invert(),Ve.viewport.set(ct.x,ct.y,ct.width,ct.height),De===0&&(y.matrix.copy(Ve.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),re===!0&&y.cameras.push(Ve)}let we=s.enabledFeatures;if(we&&we.includes("depth-sensing")){let De=u.getDepthInformation(me[0]);De&&De.isValid&&De.texture&&v.init(e,De,s.renderState)}}for(let me=0;me<S.length;me++){let re=_[me],we=S[me];re!==null&&we!==void 0&&we.update(re,K,c||o)}ue&&ue(X,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),g=null}let Ge=new Mh;Ge.setAnimationLoop(Re),this.setAnimationLoop=function(X){ue=X},this.dispose=function(){}}},Qi=new Ei,h0=new it;function u0(n,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,bh(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,T,S,_){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,_)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),v(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,T,S):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Nt&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Nt&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let T=e.get(d),S=T.envMap,_=T.envMapRotation;S&&(m.envMap.value=S,Qi.copy(_),Qi.x*=-1,Qi.y*=-1,Qi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Qi.y*=-1,Qi.z*=-1),m.envMapRotation.value.setFromMatrix4(h0.makeRotationFromEuler(Qi)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,T,S){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*T,m.scale.value=S*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,T){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Nt&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function v(m,d){let T=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function d0(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,S){let _=S.program;i.uniformBlockBinding(T,_)}function c(T,S){let _=s[T.id];_===void 0&&(g(T),_=h(T),s[T.id]=_,T.addEventListener("dispose",m));let C=S.program;i.updateUBOMapping(T,C);let E=e.render.frame;r[T.id]!==E&&(f(T),r[T.id]=E)}function h(T){let S=u();T.__bindingPointIndex=S;let _=n.createBuffer(),C=T.__size,E=T.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,C,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,_),_}function u(){for(let T=0;T<a;T++)if(o.indexOf(T)===-1)return o.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(T){let S=s[T.id],_=T.uniforms,C=T.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let E=0,A=_.length;E<A;E++){let D=Array.isArray(_[E])?_[E]:[_[E]];for(let b=0,y=D.length;b<y;b++){let R=D[b];if(p(R,E,b,C)===!0){let P=R.__offset,I=Array.isArray(R.value)?R.value:[R.value],B=0;for(let W=0;W<I.length;W++){let k=I[W],$=v(k);typeof k=="number"||typeof k=="boolean"?(R.__data[0]=k,n.bufferSubData(n.UNIFORM_BUFFER,P+B,R.__data)):k.isMatrix3?(R.__data[0]=k.elements[0],R.__data[1]=k.elements[1],R.__data[2]=k.elements[2],R.__data[3]=0,R.__data[4]=k.elements[3],R.__data[5]=k.elements[4],R.__data[6]=k.elements[5],R.__data[7]=0,R.__data[8]=k.elements[6],R.__data[9]=k.elements[7],R.__data[10]=k.elements[8],R.__data[11]=0):(k.toArray(R.__data,B),B+=$.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,P,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(T,S,_,C){let E=T.value,A=S+"_"+_;if(C[A]===void 0)return typeof E=="number"||typeof E=="boolean"?C[A]=E:C[A]=E.clone(),!0;{let D=C[A];if(typeof E=="number"||typeof E=="boolean"){if(D!==E)return C[A]=E,!0}else if(D.equals(E)===!1)return D.copy(E),!0}return!1}function g(T){let S=T.uniforms,_=0,C=16;for(let A=0,D=S.length;A<D;A++){let b=Array.isArray(S[A])?S[A]:[S[A]];for(let y=0,R=b.length;y<R;y++){let P=b[y],I=Array.isArray(P.value)?P.value:[P.value];for(let B=0,W=I.length;B<W;B++){let k=I[B],$=v(k),V=_%C,te=V%$.boundary,ie=V+te;_+=te,ie!==0&&C-ie<$.storage&&(_+=C-ie),P.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=_,_+=$.storage}}}let E=_%C;return E>0&&(_+=C-E),T.__size=_,T.__cache={},this}function v(T){let S={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(S.boundary=4,S.storage=4):T.isVector2?(S.boundary=8,S.storage=8):T.isVector3||T.isColor?(S.boundary=16,S.storage=12):T.isVector4?(S.boundary=16,S.storage=16):T.isMatrix3?(S.boundary=48,S.storage=48):T.isMatrix4?(S.boundary=64,S.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),S}function m(T){let S=T.target;S.removeEventListener("dispose",m);let _=o.indexOf(S.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function d(){for(let T in s)n.deleteBuffer(s[T]);o=[],s={},r={}}return{bind:l,update:c,dispose:d}}var Ir=class{constructor(e={}){let{canvas:t=gd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),v=new Int32Array(4),m=null,d=null,T=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=vt,this.toneMapping=zi,this.toneMappingExposure=1;let _=this,C=!1,E=0,A=0,D=null,b=-1,y=null,R=new dt,P=new dt,I=null,B=new _e(0),W=0,k=t.width,$=t.height,V=1,te=null,ie=null,ue=new dt(0,0,k,$),Re=new dt(0,0,k,$),Ge=!1,X=new Rr,K=!1,me=!1,re=new it,we=new it,De=new L,Oe=new dt,ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ve=!1;function ut(){return D===null?V:1}let O=i;function Gt(M,F){return t.getContext(M,F)}try{let M={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${hl}`),t.addEventListener("webglcontextlost",j,!1),t.addEventListener("webglcontextrestored",ce,!1),t.addEventListener("webglcontextcreationerror",ae,!1),O===null){let F="webgl2";if(O=Gt(F,M),O===null)throw Gt(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let ke,ze,Te,nt,Se,w,x,z,Z,J,Y,xe,oe,de,We,Q,fe,Ee,Ae,pe,He,Ne,Qe,N;function se(){ke=new Cm(O),ke.init(),Ne=new o0(O,ke),ze=new Mm(O,ke,e,Ne),Te=new n0(O,ke),ze.reverseDepthBuffer&&f&&Te.buffers.depth.setReversed(!0),nt=new Pm(O),Se=new Wg,w=new r0(O,ke,Te,Se,ze,Ne,nt),x=new Tm(_),z=new Am(_),Z=new Od(O),Qe=new xm(O,Z),J=new Rm(O,Z,nt,Qe),Y=new Im(O,J,Z,nt),Ae=new Lm(O,ze,w),Q=new Sm(Se),xe=new Vg(_,x,z,ke,ze,Qe,Q),oe=new u0(_,Se),de=new Xg,We=new Kg(ke),Ee=new _m(_,x,z,Te,Y,p,l),fe=new t0(_,Y,ze),N=new d0(O,nt,ze,Te),pe=new bm(O,ke,nt),He=new Dm(O,ke,nt),nt.programs=xe.programs,_.capabilities=ze,_.extensions=ke,_.properties=Se,_.renderLists=de,_.shadowMap=fe,_.state=Te,_.info=nt}se();let q=new Ya(_,O);this.xr=q,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let M=ke.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=ke.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(M){M!==void 0&&(V=M,this.setSize(k,$,!1))},this.getSize=function(M){return M.set(k,$)},this.setSize=function(M,F,H=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=M,$=F,t.width=Math.floor(M*V),t.height=Math.floor(F*V),H===!0&&(t.style.width=M+"px",t.style.height=F+"px"),this.setViewport(0,0,M,F)},this.getDrawingBufferSize=function(M){return M.set(k*V,$*V).floor()},this.setDrawingBufferSize=function(M,F,H){k=M,$=F,V=H,t.width=Math.floor(M*H),t.height=Math.floor(F*H),this.setViewport(0,0,M,F)},this.getCurrentViewport=function(M){return M.copy(R)},this.getViewport=function(M){return M.copy(ue)},this.setViewport=function(M,F,H,G){M.isVector4?ue.set(M.x,M.y,M.z,M.w):ue.set(M,F,H,G),Te.viewport(R.copy(ue).multiplyScalar(V).round())},this.getScissor=function(M){return M.copy(Re)},this.setScissor=function(M,F,H,G){M.isVector4?Re.set(M.x,M.y,M.z,M.w):Re.set(M,F,H,G),Te.scissor(P.copy(Re).multiplyScalar(V).round())},this.getScissorTest=function(){return Ge},this.setScissorTest=function(M){Te.setScissorTest(Ge=M)},this.setOpaqueSort=function(M){te=M},this.setTransparentSort=function(M){ie=M},this.getClearColor=function(M){return M.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor.apply(Ee,arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha.apply(Ee,arguments)},this.clear=function(M=!0,F=!0,H=!0){let G=0;if(M){let U=!1;if(D!==null){let ee=D.texture.format;U=ee===Ml||ee===bl||ee===xl}if(U){let ee=D.texture.type,le=ee===bi||ee===on||ee===Ss||ee===Xn||ee===vl||ee===yl,ge=Ee.getClearColor(),ve=Ee.getClearAlpha(),Ce=ge.r,Le=ge.g,ye=ge.b;le?(g[0]=Ce,g[1]=Le,g[2]=ye,g[3]=ve,O.clearBufferuiv(O.COLOR,0,g)):(v[0]=Ce,v[1]=Le,v[2]=ye,v[3]=ve,O.clearBufferiv(O.COLOR,0,v))}else G|=O.COLOR_BUFFER_BIT}F&&(G|=O.DEPTH_BUFFER_BIT),H&&(G|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",j,!1),t.removeEventListener("webglcontextrestored",ce,!1),t.removeEventListener("webglcontextcreationerror",ae,!1),de.dispose(),We.dispose(),Se.dispose(),x.dispose(),z.dispose(),Y.dispose(),Qe.dispose(),N.dispose(),xe.dispose(),q.dispose(),q.removeEventListener("sessionstart",kl),q.removeEventListener("sessionend",zl),Yi.stop()};function j(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function ce(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let M=nt.autoReset,F=fe.enabled,H=fe.autoUpdate,G=fe.needsUpdate,U=fe.type;se(),nt.autoReset=M,fe.enabled=F,fe.autoUpdate=H,fe.needsUpdate=G,fe.type=U}function ae(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Pe(M){let F=M.target;F.removeEventListener("dispose",Pe),ht(F)}function ht(M){Et(M),Se.remove(M)}function Et(M){let F=Se.get(M).programs;F!==void 0&&(F.forEach(function(H){xe.releaseProgram(H)}),M.isShaderMaterial&&xe.releaseShaderCache(M))}this.renderBufferDirect=function(M,F,H,G,U,ee){F===null&&(F=ct);let le=U.isMesh&&U.matrixWorld.determinant()<0,ge=cu(M,F,H,G,U);Te.setMaterial(G,le);let ve=H.index,Ce=1;if(G.wireframe===!0){if(ve=J.getWireframeAttribute(H),ve===void 0)return;Ce=2}let Le=H.drawRange,ye=H.attributes.position,qe=Le.start*Ce,et=(Le.start+Le.count)*Ce;ee!==null&&(qe=Math.max(qe,ee.start*Ce),et=Math.min(et,(ee.start+ee.count)*Ce)),ve!==null?(qe=Math.max(qe,0),et=Math.min(et,ve.count)):ye!=null&&(qe=Math.max(qe,0),et=Math.min(et,ye.count));let st=et-qe;if(st<0||st===1/0)return;Qe.setup(U,G,ge,H,ve);let It,Xe=pe;if(ve!==null&&(It=Z.get(ve),Xe=He,Xe.setIndex(It)),U.isMesh)G.wireframe===!0?(Te.setLineWidth(G.wireframeLinewidth*ut()),Xe.setMode(O.LINES)):Xe.setMode(O.TRIANGLES);else if(U.isLine){let be=G.linewidth;be===void 0&&(be=1),Te.setLineWidth(be*ut()),U.isLineSegments?Xe.setMode(O.LINES):U.isLineLoop?Xe.setMode(O.LINE_LOOP):Xe.setMode(O.LINE_STRIP)}else U.isPoints?Xe.setMode(O.POINTS):U.isSprite&&Xe.setMode(O.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)Xe.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(ke.get("WEBGL_multi_draw"))Xe.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{let be=U._multiDrawStarts,ui=U._multiDrawCounts,Ye=U._multiDrawCount,Yt=ve?Z.get(ve).bytesPerElement:1,yn=Se.get(G).currentProgram.getUniforms();for(let Ot=0;Ot<Ye;Ot++)yn.setValue(O,"_gl_DrawID",Ot),Xe.render(be[Ot]/Yt,ui[Ot])}else if(U.isInstancedMesh)Xe.renderInstances(qe,st,U.count);else if(H.isInstancedBufferGeometry){let be=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,ui=Math.min(H.instanceCount,be);Xe.renderInstances(qe,st,ui)}else Xe.render(qe,st)};function Ze(M,F,H){M.transparent===!0&&M.side===Tt&&M.forceSinglePass===!1?(M.side=Nt,M.needsUpdate=!0,Bs(M,F,H),M.side=Hi,M.needsUpdate=!0,Bs(M,F,H),M.side=Tt):Bs(M,F,H)}this.compile=function(M,F,H=null){H===null&&(H=M),d=We.get(H),d.init(F),S.push(d),H.traverseVisible(function(U){U.isLight&&U.layers.test(F.layers)&&(d.pushLight(U),U.castShadow&&d.pushShadow(U))}),M!==H&&M.traverseVisible(function(U){U.isLight&&U.layers.test(F.layers)&&(d.pushLight(U),U.castShadow&&d.pushShadow(U))}),d.setupLights();let G=new Set;return M.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;let ee=U.material;if(ee)if(Array.isArray(ee))for(let le=0;le<ee.length;le++){let ge=ee[le];Ze(ge,H,U),G.add(ge)}else Ze(ee,H,U),G.add(ee)}),S.pop(),d=null,G},this.compileAsync=function(M,F,H=null){let G=this.compile(M,F,H);return new Promise(U=>{function ee(){if(G.forEach(function(le){Se.get(le).currentProgram.isReady()&&G.delete(le)}),G.size===0){U(M);return}setTimeout(ee,10)}ke.get("KHR_parallel_shader_compile")!==null?ee():setTimeout(ee,10)})};let Xt=null;function hi(M){Xt&&Xt(M)}function kl(){Yi.stop()}function zl(){Yi.start()}let Yi=new Mh;Yi.setAnimationLoop(hi),typeof self!="undefined"&&Yi.setContext(self),this.setAnimationLoop=function(M){Xt=M,q.setAnimationLoop(M),M===null?Yi.stop():Yi.start()},q.addEventListener("sessionstart",kl),q.addEventListener("sessionend",zl),this.render=function(M,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(F),F=q.getCamera()),M.isScene===!0&&M.onBeforeRender(_,M,F,D),d=We.get(M,S.length),d.init(F),S.push(d),we.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),X.setFromProjectionMatrix(we),me=this.localClippingEnabled,K=Q.init(this.clippingPlanes,me),m=de.get(M,T.length),m.init(),T.push(m),q.enabled===!0&&q.isPresenting===!0){let ee=_.xr.getDepthSensingMesh();ee!==null&&fo(ee,F,-1/0,_.sortObjects)}fo(M,F,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(te,ie),Ve=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,Ve&&Ee.addToRenderList(m,M),this.info.render.frame++,K===!0&&Q.beginShadows();let H=d.state.shadowsArray;fe.render(H,M,F),K===!0&&Q.endShadows(),this.info.autoReset===!0&&this.info.reset();let G=m.opaque,U=m.transmissive;if(d.setupLights(),F.isArrayCamera){let ee=F.cameras;if(U.length>0)for(let le=0,ge=ee.length;le<ge;le++){let ve=ee[le];Gl(G,U,M,ve)}Ve&&Ee.render(M);for(let le=0,ge=ee.length;le<ge;le++){let ve=ee[le];Hl(m,M,ve,ve.viewport)}}else U.length>0&&Gl(G,U,M,F),Ve&&Ee.render(M),Hl(m,M,F);D!==null&&(w.updateMultisampleRenderTarget(D),w.updateRenderTargetMipmap(D)),M.isScene===!0&&M.onAfterRender(_,M,F),Qe.resetDefaultState(),b=-1,y=null,S.pop(),S.length>0?(d=S[S.length-1],K===!0&&Q.setGlobalState(_.clippingPlanes,d.state.camera)):d=null,T.pop(),T.length>0?m=T[T.length-1]:m=null};function fo(M,F,H,G){if(M.visible===!1)return;if(M.layers.test(F.layers)){if(M.isGroup)H=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(F);else if(M.isLight)d.pushLight(M),M.castShadow&&d.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||X.intersectsSprite(M)){G&&Oe.setFromMatrixPosition(M.matrixWorld).applyMatrix4(we);let le=Y.update(M),ge=M.material;ge.visible&&m.push(M,le,ge,H,Oe.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||X.intersectsObject(M))){let le=Y.update(M),ge=M.material;if(G&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Oe.copy(M.boundingSphere.center)):(le.boundingSphere===null&&le.computeBoundingSphere(),Oe.copy(le.boundingSphere.center)),Oe.applyMatrix4(M.matrixWorld).applyMatrix4(we)),Array.isArray(ge)){let ve=le.groups;for(let Ce=0,Le=ve.length;Ce<Le;Ce++){let ye=ve[Ce],qe=ge[ye.materialIndex];qe&&qe.visible&&m.push(M,le,qe,H,Oe.z,ye)}}else ge.visible&&m.push(M,le,ge,H,Oe.z,null)}}let ee=M.children;for(let le=0,ge=ee.length;le<ge;le++)fo(ee[le],F,H,G)}function Hl(M,F,H,G){let U=M.opaque,ee=M.transmissive,le=M.transparent;d.setupLightsView(H),K===!0&&Q.setGlobalState(_.clippingPlanes,H),G&&Te.viewport(R.copy(G)),U.length>0&&Os(U,F,H),ee.length>0&&Os(ee,F,H),le.length>0&&Os(le,F,H),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function Gl(M,F,H,G){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[G.id]===void 0&&(d.state.transmissionRenderTarget[G.id]=new Lt(1,1,{generateMipmaps:!0,type:ke.has("EXT_color_buffer_half_float")||ke.has("EXT_color_buffer_float")?ii:bi,minFilter:rn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Be.workingColorSpace}));let ee=d.state.transmissionRenderTarget[G.id],le=G.viewport||R;ee.setSize(le.z,le.w);let ge=_.getRenderTarget();_.setRenderTarget(ee),_.getClearColor(B),W=_.getClearAlpha(),W<1&&_.setClearColor(16777215,.5),_.clear(),Ve&&Ee.render(H);let ve=_.toneMapping;_.toneMapping=zi;let Ce=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),d.setupLightsView(G),K===!0&&Q.setGlobalState(_.clippingPlanes,G),Os(M,H,G),w.updateMultisampleRenderTarget(ee),w.updateRenderTargetMipmap(ee),ke.has("WEBGL_multisampled_render_to_texture")===!1){let Le=!1;for(let ye=0,qe=F.length;ye<qe;ye++){let et=F[ye],st=et.object,It=et.geometry,Xe=et.material,be=et.group;if(Xe.side===Tt&&st.layers.test(G.layers)){let ui=Xe.side;Xe.side=Nt,Xe.needsUpdate=!0,Vl(st,H,G,It,Xe,be),Xe.side=ui,Xe.needsUpdate=!0,Le=!0}}Le===!0&&(w.updateMultisampleRenderTarget(ee),w.updateRenderTargetMipmap(ee))}_.setRenderTarget(ge),_.setClearColor(B,W),Ce!==void 0&&(G.viewport=Ce),_.toneMapping=ve}function Os(M,F,H){let G=F.isScene===!0?F.overrideMaterial:null;for(let U=0,ee=M.length;U<ee;U++){let le=M[U],ge=le.object,ve=le.geometry,Ce=G===null?le.material:G,Le=le.group;ge.layers.test(H.layers)&&Vl(ge,F,H,ve,Ce,Le)}}function Vl(M,F,H,G,U,ee){M.onBeforeRender(_,F,H,G,U,ee),M.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),U.onBeforeRender(_,F,H,G,M,ee),U.transparent===!0&&U.side===Tt&&U.forceSinglePass===!1?(U.side=Nt,U.needsUpdate=!0,_.renderBufferDirect(H,F,G,U,M,ee),U.side=Hi,U.needsUpdate=!0,_.renderBufferDirect(H,F,G,U,M,ee),U.side=Tt):_.renderBufferDirect(H,F,G,U,M,ee),M.onAfterRender(_,F,H,G,U,ee)}function Bs(M,F,H){F.isScene!==!0&&(F=ct);let G=Se.get(M),U=d.state.lights,ee=d.state.shadowsArray,le=U.state.version,ge=xe.getParameters(M,U.state,ee,F,H),ve=xe.getProgramCacheKey(ge),Ce=G.programs;G.environment=M.isMeshStandardMaterial?F.environment:null,G.fog=F.fog,G.envMap=(M.isMeshStandardMaterial?z:x).get(M.envMap||G.environment),G.envMapRotation=G.environment!==null&&M.envMap===null?F.environmentRotation:M.envMapRotation,Ce===void 0&&(M.addEventListener("dispose",Pe),Ce=new Map,G.programs=Ce);let Le=Ce.get(ve);if(Le!==void 0){if(G.currentProgram===Le&&G.lightsStateVersion===le)return ql(M,ge),Le}else ge.uniforms=xe.getUniforms(M),M.onBeforeCompile(ge,_),Le=xe.acquireProgram(ge,ve),Ce.set(ve,Le),G.uniforms=ge.uniforms;let ye=G.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(ye.clippingPlanes=Q.uniform),ql(M,ge),G.needsLights=uu(M),G.lightsStateVersion=le,G.needsLights&&(ye.ambientLightColor.value=U.state.ambient,ye.lightProbe.value=U.state.probe,ye.directionalLights.value=U.state.directional,ye.directionalLightShadows.value=U.state.directionalShadow,ye.spotLights.value=U.state.spot,ye.spotLightShadows.value=U.state.spotShadow,ye.rectAreaLights.value=U.state.rectArea,ye.ltc_1.value=U.state.rectAreaLTC1,ye.ltc_2.value=U.state.rectAreaLTC2,ye.pointLights.value=U.state.point,ye.pointLightShadows.value=U.state.pointShadow,ye.hemisphereLights.value=U.state.hemi,ye.directionalShadowMap.value=U.state.directionalShadowMap,ye.directionalShadowMatrix.value=U.state.directionalShadowMatrix,ye.spotShadowMap.value=U.state.spotShadowMap,ye.spotLightMatrix.value=U.state.spotLightMatrix,ye.spotLightMap.value=U.state.spotLightMap,ye.pointShadowMap.value=U.state.pointShadowMap,ye.pointShadowMatrix.value=U.state.pointShadowMatrix),G.currentProgram=Le,G.uniformsList=null,Le}function Wl(M){if(M.uniformsList===null){let F=M.currentProgram.getUniforms();M.uniformsList=Gn.seqWithValue(F.seq,M.uniforms)}return M.uniformsList}function ql(M,F){let H=Se.get(M);H.outputColorSpace=F.outputColorSpace,H.batching=F.batching,H.batchingColor=F.batchingColor,H.instancing=F.instancing,H.instancingColor=F.instancingColor,H.instancingMorph=F.instancingMorph,H.skinning=F.skinning,H.morphTargets=F.morphTargets,H.morphNormals=F.morphNormals,H.morphColors=F.morphColors,H.morphTargetsCount=F.morphTargetsCount,H.numClippingPlanes=F.numClippingPlanes,H.numIntersection=F.numClipIntersection,H.vertexAlphas=F.vertexAlphas,H.vertexTangents=F.vertexTangents,H.toneMapping=F.toneMapping}function cu(M,F,H,G,U){F.isScene!==!0&&(F=ct),w.resetTextureUnits();let ee=F.fog,le=G.isMeshStandardMaterial?F.environment:null,ge=D===null?_.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Qn,ve=(G.isMeshStandardMaterial?z:x).get(G.envMap||le),Ce=G.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Le=!!H.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),ye=!!H.morphAttributes.position,qe=!!H.morphAttributes.normal,et=!!H.morphAttributes.color,st=zi;G.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(st=_.toneMapping);let It=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Xe=It!==void 0?It.length:0,be=Se.get(G),ui=d.state.lights;if(K===!0&&(me===!0||M!==y)){let Vt=M===y&&G.id===b;Q.setState(G,M,Vt)}let Ye=!1;G.version===be.__version?(be.needsLights&&be.lightsStateVersion!==ui.state.version||be.outputColorSpace!==ge||U.isBatchedMesh&&be.batching===!1||!U.isBatchedMesh&&be.batching===!0||U.isBatchedMesh&&be.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&be.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&be.instancing===!1||!U.isInstancedMesh&&be.instancing===!0||U.isSkinnedMesh&&be.skinning===!1||!U.isSkinnedMesh&&be.skinning===!0||U.isInstancedMesh&&be.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&be.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&be.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&be.instancingMorph===!1&&U.morphTexture!==null||be.envMap!==ve||G.fog===!0&&be.fog!==ee||be.numClippingPlanes!==void 0&&(be.numClippingPlanes!==Q.numPlanes||be.numIntersection!==Q.numIntersection)||be.vertexAlphas!==Ce||be.vertexTangents!==Le||be.morphTargets!==ye||be.morphNormals!==qe||be.morphColors!==et||be.toneMapping!==st||be.morphTargetsCount!==Xe)&&(Ye=!0):(Ye=!0,be.__version=G.version);let Yt=be.currentProgram;Ye===!0&&(Yt=Bs(G,F,U));let yn=!1,Ot=!1,os=!1,rt=Yt.getUniforms(),si=be.uniforms;if(Te.useProgram(Yt.program)&&(yn=!0,Ot=!0,os=!0),G.id!==b&&(b=G.id,Ot=!0),yn||y!==M){Te.buffers.depth.getReversed()?(re.copy(M.projectionMatrix),yd(re),_d(re),rt.setValue(O,"projectionMatrix",re)):rt.setValue(O,"projectionMatrix",M.projectionMatrix),rt.setValue(O,"viewMatrix",M.matrixWorldInverse);let Di=rt.map.cameraPosition;Di!==void 0&&Di.setValue(O,De.setFromMatrixPosition(M.matrixWorld)),ze.logarithmicDepthBuffer&&rt.setValue(O,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&rt.setValue(O,"isOrthographic",M.isOrthographicCamera===!0),y!==M&&(y=M,Ot=!0,os=!0)}if(U.isSkinnedMesh){rt.setOptional(O,U,"bindMatrix"),rt.setOptional(O,U,"bindMatrixInverse");let Vt=U.skeleton;Vt&&(Vt.boneTexture===null&&Vt.computeBoneTexture(),rt.setValue(O,"boneTexture",Vt.boneTexture,w))}U.isBatchedMesh&&(rt.setOptional(O,U,"batchingTexture"),rt.setValue(O,"batchingTexture",U._matricesTexture,w),rt.setOptional(O,U,"batchingIdTexture"),rt.setValue(O,"batchingIdTexture",U._indirectTexture,w),rt.setOptional(O,U,"batchingColorTexture"),U._colorsTexture!==null&&rt.setValue(O,"batchingColorTexture",U._colorsTexture,w));let as=H.morphAttributes;if((as.position!==void 0||as.normal!==void 0||as.color!==void 0)&&Ae.update(U,H,Yt),(Ot||be.receiveShadow!==U.receiveShadow)&&(be.receiveShadow=U.receiveShadow,rt.setValue(O,"receiveShadow",U.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(si.envMap.value=ve,si.flipEnvMap.value=ve.isCubeTexture&&ve.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&F.environment!==null&&(si.envMapIntensity.value=F.environmentIntensity),Ot&&(rt.setValue(O,"toneMappingExposure",_.toneMappingExposure),be.needsLights&&hu(si,os),ee&&G.fog===!0&&oe.refreshFogUniforms(si,ee),oe.refreshMaterialUniforms(si,G,V,$,d.state.transmissionRenderTarget[M.id]),Gn.upload(O,Wl(be),si,w)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Gn.upload(O,Wl(be),si,w),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&rt.setValue(O,"center",U.center),rt.setValue(O,"modelViewMatrix",U.modelViewMatrix),rt.setValue(O,"normalMatrix",U.normalMatrix),rt.setValue(O,"modelMatrix",U.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let Vt=G.uniformsGroups;for(let Di=0,Pi=Vt.length;Di<Pi;Di++){let Xl=Vt[Di];N.update(Xl,Yt),N.bind(Xl,Yt)}}return Yt}function hu(M,F){M.ambientLightColor.needsUpdate=F,M.lightProbe.needsUpdate=F,M.directionalLights.needsUpdate=F,M.directionalLightShadows.needsUpdate=F,M.pointLights.needsUpdate=F,M.pointLightShadows.needsUpdate=F,M.spotLights.needsUpdate=F,M.spotLightShadows.needsUpdate=F,M.rectAreaLights.needsUpdate=F,M.hemisphereLights.needsUpdate=F}function uu(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(M,F,H){Se.get(M.texture).__webglTexture=F,Se.get(M.depthTexture).__webglTexture=H;let G=Se.get(M);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=H===void 0,G.__autoAllocateDepthBuffer||ke.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(M,F){let H=Se.get(M);H.__webglFramebuffer=F,H.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(M,F=0,H=0){D=M,E=F,A=H;let G=!0,U=null,ee=!1,le=!1;if(M){let ve=Se.get(M);if(ve.__useDefaultFramebuffer!==void 0)Te.bindFramebuffer(O.FRAMEBUFFER,null),G=!1;else if(ve.__webglFramebuffer===void 0)w.setupRenderTarget(M);else if(ve.__hasExternalTextures)w.rebindTextures(M,Se.get(M.texture).__webglTexture,Se.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let ye=M.depthTexture;if(ve.__boundDepthTexture!==ye){if(ye!==null&&Se.has(ye)&&(M.width!==ye.image.width||M.height!==ye.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(M)}}let Ce=M.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(le=!0);let Le=Se.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Le[F])?U=Le[F][H]:U=Le[F],ee=!0):M.samples>0&&w.useMultisampledRTT(M)===!1?U=Se.get(M).__webglMultisampledFramebuffer:Array.isArray(Le)?U=Le[H]:U=Le,R.copy(M.viewport),P.copy(M.scissor),I=M.scissorTest}else R.copy(ue).multiplyScalar(V).floor(),P.copy(Re).multiplyScalar(V).floor(),I=Ge;if(Te.bindFramebuffer(O.FRAMEBUFFER,U)&&G&&Te.drawBuffers(M,U),Te.viewport(R),Te.scissor(P),Te.setScissorTest(I),ee){let ve=Se.get(M.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+F,ve.__webglTexture,H)}else if(le){let ve=Se.get(M.texture),Ce=F||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,ve.__webglTexture,H||0,Ce)}b=-1},this.readRenderTargetPixels=function(M,F,H,G,U,ee,le){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ge=Se.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&le!==void 0&&(ge=ge[le]),ge){Te.bindFramebuffer(O.FRAMEBUFFER,ge);try{let ve=M.texture,Ce=ve.format,Le=ve.type;if(!ze.textureFormatReadable(Ce)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ze.textureTypeReadable(Le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=M.width-G&&H>=0&&H<=M.height-U&&O.readPixels(F,H,G,U,Ne.convert(Ce),Ne.convert(Le),ee)}finally{let ve=D!==null?Se.get(D).__webglFramebuffer:null;Te.bindFramebuffer(O.FRAMEBUFFER,ve)}}},this.readRenderTargetPixelsAsync=async function(M,F,H,G,U,ee,le){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ge=Se.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&le!==void 0&&(ge=ge[le]),ge){let ve=M.texture,Ce=ve.format,Le=ve.type;if(!ze.textureFormatReadable(Ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ze.textureTypeReadable(Le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=M.width-G&&H>=0&&H<=M.height-U){Te.bindFramebuffer(O.FRAMEBUFFER,ge);let ye=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,ye),O.bufferData(O.PIXEL_PACK_BUFFER,ee.byteLength,O.STREAM_READ),O.readPixels(F,H,G,U,Ne.convert(Ce),Ne.convert(Le),0);let qe=D!==null?Se.get(D).__webglFramebuffer:null;Te.bindFramebuffer(O.FRAMEBUFFER,qe);let et=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await vd(O,et,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,ye),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ee),O.deleteBuffer(ye),O.deleteSync(et),ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(M,F=null,H=0){M.isTexture!==!0&&(ys("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,M=arguments[1]);let G=Math.pow(2,-H),U=Math.floor(M.image.width*G),ee=Math.floor(M.image.height*G),le=F!==null?F.x:0,ge=F!==null?F.y:0;w.setTexture2D(M,0),O.copyTexSubImage2D(O.TEXTURE_2D,H,0,0,le,ge,U,ee),Te.unbindTexture()},this.copyTextureToTexture=function(M,F,H=null,G=null,U=0){M.isTexture!==!0&&(ys("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,M=arguments[1],F=arguments[2],U=arguments[3]||0,H=null);let ee,le,ge,ve,Ce,Le,ye,qe,et,st=M.isCompressedTexture?M.mipmaps[U]:M.image;H!==null?(ee=H.max.x-H.min.x,le=H.max.y-H.min.y,ge=H.isBox3?H.max.z-H.min.z:1,ve=H.min.x,Ce=H.min.y,Le=H.isBox3?H.min.z:0):(ee=st.width,le=st.height,ge=st.depth||1,ve=0,Ce=0,Le=0),G!==null?(ye=G.x,qe=G.y,et=G.z):(ye=0,qe=0,et=0);let It=Ne.convert(F.format),Xe=Ne.convert(F.type),be;F.isData3DTexture?(w.setTexture3D(F,0),be=O.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(w.setTexture2DArray(F,0),be=O.TEXTURE_2D_ARRAY):(w.setTexture2D(F,0),be=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,F.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,F.unpackAlignment);let ui=O.getParameter(O.UNPACK_ROW_LENGTH),Ye=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Yt=O.getParameter(O.UNPACK_SKIP_PIXELS),yn=O.getParameter(O.UNPACK_SKIP_ROWS),Ot=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,st.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,st.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,ve),O.pixelStorei(O.UNPACK_SKIP_ROWS,Ce),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Le);let os=M.isDataArrayTexture||M.isData3DTexture,rt=F.isDataArrayTexture||F.isData3DTexture;if(M.isRenderTargetTexture||M.isDepthTexture){let si=Se.get(M),as=Se.get(F),Vt=Se.get(si.__renderTarget),Di=Se.get(as.__renderTarget);Te.bindFramebuffer(O.READ_FRAMEBUFFER,Vt.__webglFramebuffer),Te.bindFramebuffer(O.DRAW_FRAMEBUFFER,Di.__webglFramebuffer);for(let Pi=0;Pi<ge;Pi++)os&&O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Se.get(M).__webglTexture,U,Le+Pi),M.isDepthTexture?(rt&&O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Se.get(F).__webglTexture,U,et+Pi),O.blitFramebuffer(ve,Ce,ee,le,ye,qe,ee,le,O.DEPTH_BUFFER_BIT,O.NEAREST)):rt?O.copyTexSubImage3D(be,U,ye,qe,et+Pi,ve,Ce,ee,le):O.copyTexSubImage2D(be,U,ye,qe,et+Pi,ve,Ce,ee,le);Te.bindFramebuffer(O.READ_FRAMEBUFFER,null),Te.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else rt?M.isDataTexture||M.isData3DTexture?O.texSubImage3D(be,U,ye,qe,et,ee,le,ge,It,Xe,st.data):F.isCompressedArrayTexture?O.compressedTexSubImage3D(be,U,ye,qe,et,ee,le,ge,It,st.data):O.texSubImage3D(be,U,ye,qe,et,ee,le,ge,It,Xe,st):M.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,U,ye,qe,ee,le,It,Xe,st.data):M.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,U,ye,qe,st.width,st.height,It,st.data):O.texSubImage2D(O.TEXTURE_2D,U,ye,qe,ee,le,It,Xe,st);O.pixelStorei(O.UNPACK_ROW_LENGTH,ui),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ye),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Yt),O.pixelStorei(O.UNPACK_SKIP_ROWS,yn),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Ot),U===0&&F.generateMipmaps&&O.generateMipmap(be),Te.unbindTexture()},this.copyTextureToTexture3D=function(M,F,H=null,G=null,U=0){return M.isTexture!==!0&&(ys("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,G=arguments[1]||null,M=arguments[2],F=arguments[3],U=arguments[4]||0),ys('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(M,F,H,G,U)},this.initRenderTarget=function(M){Se.get(M).__webglFramebuffer===void 0&&w.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?w.setTextureCube(M,0):M.isData3DTexture?w.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?w.setTexture2DArray(M,0):w.setTexture2D(M,0),Te.unbindTexture()},this.resetState=function(){E=0,A=0,D=null,Te.reset(),Qe.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Be._getDrawingBufferColorSpace(e),t.unpackColorSpace=Be._getUnpackColorSpace()}};var Nr=class extends ft{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ei,this.environmentIntensity=1,this.environmentRotation=new Ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},$a=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Pa,this.updateRanges=[],this.version=0,this.uuid=_i()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=_i()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=_i()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Rt=new L,Fr=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix4(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Rt.fromBufferAttribute(this,t),Rt.applyNormalMatrix(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Rt.fromBufferAttribute(this,t),Rt.transformDirection(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Kt(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=je(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=je(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=je(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=je(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=je(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Kt(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Kt(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Kt(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Kt(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=je(t,this.array),i=je(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=je(t,this.array),i=je(i,this.array),s=je(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=je(t,this.array),i=je(i,this.array),s=je(s,this.array),r=je(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new yt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ci=class extends wi{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new _e(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},In,ds=new L,Nn=new L,Fn=new L,Un=new he,fs=new he,Ah=new it,or=new L,ps=new L,ar=new L,Xc=new he,Vo=new he,Yc=new he,Ai=class extends ft{constructor(e=new ci){if(super(),this.isSprite=!0,this.type="Sprite",In===void 0){In=new pt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new $a(t,5);In.setIndex([0,1,2,0,2,3]),In.setAttribute("position",new Fr(i,3,0,!1)),In.setAttribute("uv",new Fr(i,2,3,!1))}this.geometry=In,this.material=e,this.center=new he(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Nn.setFromMatrixScale(this.matrixWorld),Ah.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Fn.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Nn.multiplyScalar(-Fn.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;lr(or.set(-.5,-.5,0),Fn,o,Nn,s,r),lr(ps.set(.5,-.5,0),Fn,o,Nn,s,r),lr(ar.set(.5,.5,0),Fn,o,Nn,s,r),Xc.set(0,0),Vo.set(1,0),Yc.set(1,1);let a=e.ray.intersectTriangle(or,ps,ar,!1,ds);if(a===null&&(lr(ps.set(-.5,.5,0),Fn,o,Nn,s,r),Vo.set(0,1),a=e.ray.intersectTriangle(or,ar,ps,!1,ds),a===null))return;let l=e.ray.origin.distanceTo(ds);l<e.near||l>e.far||t.push({distance:l,point:ds.clone(),uv:ki.getInterpolation(ds,or,ps,ar,Xc,Vo,Yc,new he),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function lr(n,e,t,i,s,r){Un.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(fs.x=r*Un.x-s*Un.y,fs.y=s*Un.x+r*Un.y):fs.copy(Un),n.copy(e),n.x+=fs.x,n.y+=fs.y,n.applyMatrix4(Ah)}var Za=class extends Ft{constructor(e=null,t=1,i=1,s,r,o,a,l,c=zt,h=zt,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var an=class extends yt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},On=new it,$c=new it,cr=[],Zc=new Si,f0=new it,ms=new tt,gs=new Ti,Ci=class extends tt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new an(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,f0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Si),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,On),Zc.copy(e.boundingBox).applyMatrix4(On),this.boundingBox.union(Zc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ti),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,On),gs.copy(e.boundingSphere).applyMatrix4(On),this.boundingSphere.union(gs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(ms.geometry=this.geometry,ms.material=this.material,ms.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gs.copy(this.boundingSphere),gs.applyMatrix4(i),e.ray.intersectsSphere(gs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,On),$c.multiplyMatrices(i,On),ms.matrixWorld=$c,ms.raycast(e,cr);for(let o=0,a=cr.length;o<a;o++){let l=cr[o];l.instanceId=r,l.object=this,t.push(l)}cr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new an(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Za(new Float32Array(s*this.count),s,this.count,_l,ai));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Zn=class extends wi{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new _e(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ur=new L,Or=new L,jc=new it,vs=new Gi,hr=new Ti,Wo=new L,Jc=new L,ja=class extends ft{constructor(e=new pt,t=new Zn){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Ur.fromBufferAttribute(t,s-1),Or.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Ur.distanceTo(Or);e.setAttribute("lineDistance",new Je(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),hr.copy(i.boundingSphere),hr.applyMatrix4(s),hr.radius+=r,e.ray.intersectsSphere(hr)===!1)return;jc.copy(s).invert(),vs.copy(e.ray).applyMatrix4(jc);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let v=p,m=g-1;v<m;v+=c){let d=h.getX(v),T=h.getX(v+1),S=ur(this,e,vs,l,d,T);S&&t.push(S)}if(this.isLineLoop){let v=h.getX(g-1),m=h.getX(p),d=ur(this,e,vs,l,v,m);d&&t.push(d)}}else{let p=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let v=p,m=g-1;v<m;v+=c){let d=ur(this,e,vs,l,v,v+1);d&&t.push(d)}if(this.isLineLoop){let v=ur(this,e,vs,l,g-1,p);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ur(n,e,t,i,s,r){let o=n.geometry.attributes.position;if(Ur.fromBufferAttribute(o,s),Or.fromBufferAttribute(o,r),t.distanceSqToSegment(Ur,Or,Wo,Jc)>i)return;Wo.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Wo);if(!(l<e.near||l>e.far))return{distance:l,point:Jc.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var Kc=new L,Qc=new L,Cs=class extends ja{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Kc.fromBufferAttribute(t,s),Qc.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Kc.distanceTo(Qc);e.setAttribute("lineDistance",new Je(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Rs=class extends wi{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new _e(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},eh=new it,Ja=new Gi,dr=new Ti,fr=new L,Br=class extends ft{constructor(e=new pt,t=new Rs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),dr.copy(i.boundingSphere),dr.applyMatrix4(s),dr.radius+=r,e.ray.intersectsSphere(dr)===!1)return;eh.copy(s).invert(),Ja.copy(e.ray).applyMatrix4(eh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let f=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=f,v=p;g<v;g++){let m=c.getX(g);fr.fromBufferAttribute(u,m),th(fr,m,l,s,e,t,this)}}else{let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=f,v=p;g<v;g++)fr.fromBufferAttribute(u,g),th(fr,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function th(n,e,t,i,s,r,o){let a=Ja.distanceSqToPoint(n);if(a<t){let l=new L;Ja.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Ri=class extends Ft{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var jn=class n extends pt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],p=[],g=0,v=[],m=i/2,d=0;T(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Je(u,3)),this.setAttribute("normal",new Je(f,3)),this.setAttribute("uv",new Je(p,2));function T(){let _=new L,C=new L,E=0,A=(t-e)/i;for(let D=0;D<=r;D++){let b=[],y=D/r,R=y*(t-e)+e;for(let P=0;P<=s;P++){let I=P/s,B=I*l+a,W=Math.sin(B),k=Math.cos(B);C.x=R*W,C.y=-y*i+m,C.z=R*k,u.push(C.x,C.y,C.z),_.set(W,A,k).normalize(),f.push(_.x,_.y,_.z),p.push(I,1-y),b.push(g++)}v.push(b)}for(let D=0;D<s;D++)for(let b=0;b<r;b++){let y=v[b][D],R=v[b+1][D],P=v[b+1][D+1],I=v[b][D+1];(e>0||b!==0)&&(h.push(y,R,I),E+=3),(t>0||b!==r-1)&&(h.push(R,P,I),E+=3)}c.addGroup(d,E,0),d+=E}function S(_){let C=g,E=new he,A=new L,D=0,b=_===!0?e:t,y=_===!0?1:-1;for(let P=1;P<=s;P++)u.push(0,m*y,0),f.push(0,y,0),p.push(.5,.5),g++;let R=g;for(let P=0;P<=s;P++){let B=P/s*l+a,W=Math.cos(B),k=Math.sin(B);A.x=b*k,A.y=m*y,A.z=b*W,u.push(A.x,A.y,A.z),f.push(0,y,0),E.x=W*.5+.5,E.y=k*.5*y+.5,p.push(E.x,E.y),g++}for(let P=0;P<s;P++){let I=C+P,B=R+P;_===!0?h.push(B,B+1,I):h.push(B+1,B,I),D+=3}c.addGroup(d,D,_===!0?1:2),d+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},kr=class n extends jn{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ka=class n extends pt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new Je(r,3)),this.setAttribute("normal",new Je(r.slice(),3)),this.setAttribute("uv",new Je(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(T){let S=new L,_=new L,C=new L;for(let E=0;E<t.length;E+=3)p(t[E+0],S),p(t[E+1],_),p(t[E+2],C),l(S,_,C,T)}function l(T,S,_,C){let E=C+1,A=[];for(let D=0;D<=E;D++){A[D]=[];let b=T.clone().lerp(_,D/E),y=S.clone().lerp(_,D/E),R=E-D;for(let P=0;P<=R;P++)P===0&&D===E?A[D][P]=b:A[D][P]=b.clone().lerp(y,P/R)}for(let D=0;D<E;D++)for(let b=0;b<2*(E-D)-1;b++){let y=Math.floor(b/2);b%2===0?(f(A[D][y+1]),f(A[D+1][y]),f(A[D][y])):(f(A[D][y+1]),f(A[D+1][y+1]),f(A[D+1][y]))}}function c(T){let S=new L;for(let _=0;_<r.length;_+=3)S.x=r[_+0],S.y=r[_+1],S.z=r[_+2],S.normalize().multiplyScalar(T),r[_+0]=S.x,r[_+1]=S.y,r[_+2]=S.z}function h(){let T=new L;for(let S=0;S<r.length;S+=3){T.x=r[S+0],T.y=r[S+1],T.z=r[S+2];let _=m(T)/2/Math.PI+.5,C=d(T)/Math.PI+.5;o.push(_,1-C)}g(),u()}function u(){for(let T=0;T<o.length;T+=6){let S=o[T+0],_=o[T+2],C=o[T+4],E=Math.max(S,_,C),A=Math.min(S,_,C);E>.9&&A<.1&&(S<.2&&(o[T+0]+=1),_<.2&&(o[T+2]+=1),C<.2&&(o[T+4]+=1))}}function f(T){r.push(T.x,T.y,T.z)}function p(T,S){let _=T*3;S.x=e[_+0],S.y=e[_+1],S.z=e[_+2]}function g(){let T=new L,S=new L,_=new L,C=new L,E=new he,A=new he,D=new he;for(let b=0,y=0;b<r.length;b+=9,y+=6){T.set(r[b+0],r[b+1],r[b+2]),S.set(r[b+3],r[b+4],r[b+5]),_.set(r[b+6],r[b+7],r[b+8]),E.set(o[y+0],o[y+1]),A.set(o[y+2],o[y+3]),D.set(o[y+4],o[y+5]),C.copy(T).add(S).add(_).divideScalar(3);let R=m(C);v(E,y+0,T,R),v(A,y+2,S,R),v(D,y+4,_,R)}}function v(T,S,_,C){C<0&&T.x===1&&(o[S]=T.x-1),_.x===0&&_.z===0&&(o[S]=C/2/Math.PI+.5)}function m(T){return Math.atan2(T.z,-T.x)}function d(T){return Math.atan2(-T.y,Math.sqrt(T.x*T.x+T.z*T.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var Vi=class n extends Ka{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Wi=class n extends pt{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=e,f=(t-e)/s,p=new L,g=new he;for(let v=0;v<=s;v++){for(let m=0;m<=i;m++){let d=r+m/i*o;p.x=u*Math.cos(d),p.y=u*Math.sin(d),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,h.push(g.x,g.y)}u+=f}for(let v=0;v<s;v++){let m=v*(i+1);for(let d=0;d<i;d++){let T=d+m,S=T,_=T+i+1,C=T+i+2,E=T+1;a.push(S,_,E),a.push(_,C,E)}}this.setIndex(a),this.setAttribute("position",new Je(l,3)),this.setAttribute("normal",new Je(c,3)),this.setAttribute("uv",new Je(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var ln=class n extends pt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new L,f=new L,p=[],g=[],v=[],m=[];for(let d=0;d<=i;d++){let T=[],S=d/i,_=0;d===0&&o===0?_=.5/t:d===i&&l===Math.PI&&(_=-.5/t);for(let C=0;C<=t;C++){let E=C/t;u.x=-e*Math.cos(s+E*r)*Math.sin(o+S*a),u.y=e*Math.cos(o+S*a),u.z=e*Math.sin(s+E*r)*Math.sin(o+S*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(E+_,1-S),T.push(c++)}h.push(T)}for(let d=0;d<i;d++)for(let T=0;T<t;T++){let S=h[d][T+1],_=h[d][T],C=h[d+1][T],E=h[d+1][T+1];(d!==0||o>0)&&p.push(S,_,E),(d!==i-1||l<Math.PI)&&p.push(_,C,E)}this.setIndex(p),this.setAttribute("position",new Je(g,3)),this.setAttribute("normal",new Je(v,3)),this.setAttribute("uv",new Je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var zr=class extends lt{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}};function pr(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function p0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Jn=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];i:{e:{let o;t:{n:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break i}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Qa=class extends Jn{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:jl,endingEnd:jl}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Jl:r=e,a=2*t-i;break;case Kl:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Jl:o=e,l=2*i-t;break;case Kl:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(i-t)/(s-t),v=g*g,m=v*g,d=-f*m+2*f*v-f*g,T=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*g+1,S=(-1-p)*m+(1.5+p)*v+.5*g,_=p*m-p*v;for(let C=0;C!==a;++C)r[C]=d*o[h+C]+T*o[c+C]+S*o[l+C]+_*o[u+C];return r}},el=class extends Jn{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},tl=class extends Jn{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ti=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=pr(t,this.TimeBufferType),this.values=pr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:pr(e.times,Array),values:pr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new tl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new el(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Qa(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case xr:t=this.InterpolantFactoryMethodDiscrete;break;case Da:t=this.InterpolantFactoryMethodLinear;break;case go:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xr;case this.InterpolantFactoryMethodLinear:return Da;case this.InterpolantFactoryMethodSmooth:return go}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&p0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===go,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*i,f=u-i,p=u+i;for(let g=0;g!==i;++g){let v=t[u+g];if(v!==t[f+g]||v!==t[p+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*i,f=o*i;for(let p=0;p!==i;++p)t[f+p]=t[u+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};ti.prototype.TimeBufferType=Float32Array;ti.prototype.ValueBufferType=Float32Array;ti.prototype.DefaultInterpolation=Da;var cn=class extends ti{constructor(e,t,i){super(e,t,i)}};cn.prototype.ValueTypeName="bool";cn.prototype.ValueBufferType=Array;cn.prototype.DefaultInterpolation=xr;cn.prototype.InterpolantFactoryMethodLinear=void 0;cn.prototype.InterpolantFactoryMethodSmooth=void 0;var il=class extends ti{};il.prototype.ValueTypeName="color";var nl=class extends ti{};nl.prototype.ValueTypeName="number";var sl=class extends Jn{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)ei.slerpFlat(r,0,o,c-a,o,c,l);return r}},Hr=class extends ti{InterpolantFactoryMethodLinear(e){return new sl(this.times,this.values,this.getValueSize(),e)}};Hr.prototype.ValueTypeName="quaternion";Hr.prototype.InterpolantFactoryMethodSmooth=void 0;var hn=class extends ti{constructor(e,t,i){super(e,t,i)}};hn.prototype.ValueTypeName="string";hn.prototype.ValueBufferType=Array;hn.prototype.DefaultInterpolation=xr;hn.prototype.InterpolantFactoryMethodLinear=void 0;hn.prototype.InterpolantFactoryMethodSmooth=void 0;var rl=class extends ti{};rl.prototype.ValueTypeName="vector";var ol=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},m0=new ol,al=class{constructor(e){this.manager=e!==void 0?e:m0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};al.DEFAULT_MATERIAL_NAME="__DEFAULT";var Kn=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=ih(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=ih();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function ih(){return performance.now()}var El="\\[\\]\\.:\\/",g0=new RegExp("["+El+"]","g"),wl="[^"+El+"]",v0="[^"+El.replace("\\.","")+"]",y0=/((?:WC+[\/:])*)/.source.replace("WC",wl),_0=/(WCOD+)?/.source.replace("WCOD",v0),x0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wl),b0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wl),M0=new RegExp("^"+y0+_0+x0+b0+"$"),S0=["material","materials","bones","map"],ll=class{constructor(e,t,i){let s=i||ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},ot=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(g0,"")}static parseTrackName(e){let t=M0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);S0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ot.Composite=ll;ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ot.prototype.GetterByBindingType=[ot.prototype._getValue_direct,ot.prototype._getValue_array,ot.prototype._getValue_arrayElement,ot.prototype._getValue_toArray];ot.prototype.SetterByBindingTypeAndVersioning=[[ot.prototype._setValue_direct,ot.prototype._setValue_direct_setNeedsUpdate,ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_array,ot.prototype._setValue_array_setNeedsUpdate,ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_arrayElement,ot.prototype._setValue_arrayElement_setNeedsUpdate,ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_fromArray,ot.prototype._setValue_fromArray_setNeedsUpdate,ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Av=new Float32Array(1);var nh=new it,Gr=class{constructor(e,t,i=0,s=1/0){this.ray=new Gi(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Es,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return nh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(nh),this}intersectObject(e,t=!0,i=[]){return cl(e,this,i,t),i.sort(sh),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)cl(e[s],this,i,t);return i.sort(sh),i}};function sh(n,e){return n.distance-e.distance}function cl(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)cl(r[o],e,t,!0)}}var Ds=class{constructor(e=1,t=0,i=0){return this.radius=e,this.phi=t,this.theta=i,this}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Ct(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Vr=class extends Mi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:hl}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=hl);var Ch={type:"change"},Cl={type:"start"},Dh={type:"end"},Yr=new Gi,Rh=new Jt,T0=Math.cos(70*yh.DEG2RAD),Mt=new L,Ut=2*Math.PI,Ke={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Al=1e-6,$r=class extends Vr{constructor(e,t=null){super(e,t),this.state=Ke.NONE,this.enabled=!0,this.target=new L,this.cursor=new L,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:un.ROTATE,MIDDLE:un.DOLLY,RIGHT:un.PAN},this.touches={ONE:dn.ROTATE,TWO:dn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new L,this._lastQuaternion=new ei,this._lastTargetPosition=new L,this._quat=new ei().setFromUnitVectors(e.up,new L(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ds,this._sphericalDelta=new Ds,this._scale=1,this._panOffset=new L,this._rotateStart=new he,this._rotateEnd=new he,this._rotateDelta=new he,this._panStart=new he,this._panEnd=new he,this._panDelta=new he,this._dollyStart=new he,this._dollyEnd=new he,this._dollyDelta=new he,this._dollyDirection=new L,this._mouse=new he,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=w0.bind(this),this._onPointerDown=E0.bind(this),this._onPointerUp=A0.bind(this),this._onContextMenu=N0.bind(this),this._onMouseWheel=D0.bind(this),this._onKeyDown=P0.bind(this),this._onTouchStart=L0.bind(this),this._onTouchMove=I0.bind(this),this._onMouseDown=C0.bind(this),this._onMouseMove=R0.bind(this),this._interceptControlDown=F0.bind(this),this._interceptControlUp=U0.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Ch),this.update(),this.state=Ke.NONE}update(e=null){let t=this.object.position;Mt.copy(t).sub(this.target),Mt.applyQuaternion(this._quat),this._spherical.setFromVector3(Mt),this.autoRotate&&this.state===Ke.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Ut:i>Math.PI&&(i-=Ut),s<-Math.PI?s+=Ut:s>Math.PI&&(s-=Ut),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Mt.setFromSpherical(this._spherical),Mt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Mt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Mt.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new L(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new L(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Mt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Yr.origin.copy(this.object.position),Yr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Yr.direction))<T0?this.object.lookAt(this.target):(Rh.setFromNormalAndCoplanarPoint(this.object.up,this.target),Yr.intersectPlane(Rh,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Al||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Al||this._lastTargetPosition.distanceToSquared(this.target)>Al?(this.dispatchEvent(Ch),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Ut/60*this.autoRotateSpeed*e:Ut/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Mt.setFromMatrixColumn(t,0),Mt.multiplyScalar(-e),this._panOffset.add(Mt)}_panUp(e,t){this.screenSpacePanning===!0?Mt.setFromMatrixColumn(t,1):(Mt.setFromMatrixColumn(t,0),Mt.crossVectors(this.object.up,Mt)),Mt.multiplyScalar(e),this._panOffset.add(Mt)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Mt.copy(s).sub(this.target);let r=Mt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=e-i.left,r=t-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Ut*this._rotateDelta.x/t.clientHeight),this._rotateUp(Ut*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(Ut*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-Ut*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(Ut*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-Ut*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Ut*this._rotateDelta.x/t.clientHeight),this._rotateUp(Ut*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new he,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function E0(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function w0(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function A0(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Dh),this.state=Ke.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function C0(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case un.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Ke.DOLLY;break;case un.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Ke.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Ke.ROTATE}break;case un.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Ke.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Ke.PAN}break;default:this.state=Ke.NONE}this.state!==Ke.NONE&&this.dispatchEvent(Cl)}function R0(n){switch(this.state){case Ke.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Ke.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Ke.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function D0(n){this.enabled===!1||this.enableZoom===!1||this.state!==Ke.NONE||(n.preventDefault(),this.dispatchEvent(Cl),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Dh))}function P0(n){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(n)}function L0(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case dn.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=Ke.TOUCH_ROTATE;break;case dn.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=Ke.TOUCH_PAN;break;default:this.state=Ke.NONE}break;case 2:switch(this.touches.TWO){case dn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Ke.TOUCH_DOLLY_PAN;break;case dn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Ke.TOUCH_DOLLY_ROTATE;break;default:this.state=Ke.NONE}break;default:this.state=Ke.NONE}this.state!==Ke.NONE&&this.dispatchEvent(Cl)}function I0(n){switch(this._trackPointer(n),this.state){case Ke.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Ke.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Ke.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Ke.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Ke.NONE}}function N0(n){this.enabled!==!1&&n.preventDefault()}function F0(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function U0(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Zr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Ht=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},O0=new As(-1,1,1,-1,0,1),Rl=class extends pt{constructor(){super(),this.setAttribute("position",new Je([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Je([0,2,0,0,2,0],2))}},B0=new Rl,Xi=class{constructor(e){this._mesh=new tt(B0,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,O0)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var jr=class extends Ht{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof lt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=qi.clone(e.uniforms),this.material=new lt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Xi(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Ls=class extends Ht{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Jr=class extends Ht{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Kr=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new he);this._width=i.width,this._height=i.height,t=new Lt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ii}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new jr(Zr),this.copyPass.material.blending=li,this.clock=new Kn}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Ls!==void 0&&(o instanceof Ls?i=!0:o instanceof Jr&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new he);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Qr=class extends Ht{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new _e}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var Ph={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new _e(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var is=class n extends Ht{constructor(e,t,i,s){super(),this.strength=t!==void 0?t:1,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new he(e.x,e.y):new he(256,256),this.clearColor=new _e(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Lt(r,o,{type:ii}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let f=new Lt(r,o,{type:ii});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let p=new Lt(r,o,{type:ii});p.texture.name="UnrealBloomPass.v"+u,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),o=Math.round(o/2)}let a=Ph;this.highPassUniforms=qi.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new lt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new he(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Zr;this.copyUniforms=qi.clone(h.uniforms),this.blendMaterial=new lt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:at,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new _e,this.oldClearAlpha=1,this.basic=new _t,this.fsQuad=new Xi(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new he(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeperableBlurMaterial(e){let t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new lt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new he(.5,.5)},direction:{value:new he(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new lt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};is.BlurDirectionX=new he(1,0);is.BlurDirectionY=new he(0,1);var Lh={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var eo=class extends Ht{constructor(){super();let e=Lh;this.uniforms=qi.clone(e.uniforms),this.material=new zr({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Xi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Be.getTransfer(this._outputColorSpace)===$e&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ul?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===dl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===fl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ps?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===pl?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ml&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var k0=new Set(["project","projects","\u043F\u0440\u043E\u0435\u043A\u0442","\u043F\u0440\u043E\u0435\u043A\u0442\u044B"]),z0=new Set(["project","projects","\u043F\u0440\u043E\u0435\u043A\u0442","\u043F\u0440\u043E\u0435\u043A\u0442\u044B"]),H0={star:.09,gas_giant:.47,planet:.6,asteroid:.75};function G0(n,e,t,i,s){switch(n){case"celestial":return pn(H0[i],.78,.52+.18*s);case"recency":{let r=.62-.59*s;return pn(r,.82,.42+.24*s)}case"monochrome":{let r=.38+.3*s;return pn(.6,.08+.12*s,r)}case"folder":default:return e?pn(.085,.85,.6+.08*s):pn(t?Dl(t):.56,.62+.14*s,.56+.12*s)}}function Dl(n){let e=0;for(let t=0;t<n.length;t++)e=e*31+n.charCodeAt(t)|0;return(e>>>0)%360/360}function pn(n,e=.82,t=.62){let i=e*Math.min(t,1-t),s=l=>{let c=(l+n*12)%12;return t-i*Math.max(-1,Math.min(c-3,9-c,1))},r=Math.round(s(0)*255),o=Math.round(s(8)*255),a=Math.round(s(4)*255);return r<<16|o<<8|a}function V0(n){let e=n.split("/");return e.length>1?e[0]:""}function ns(n,e){if(Array.isArray(e))for(let t of e)typeof t=="string"&&n.add(t.replace(/^#/,"").toLowerCase());else if(typeof e=="string")for(let t of e.split(/[,\s]+/))t&&n.add(t.replace(/^#/,"").toLowerCase())}function Ih(n,e){var o,a,l,c,h;if(e.path.toLowerCase().split("/").slice(0,-1).some(u=>k0.has(u)))return!0;let i=n.metadataCache.getFileCache(e),s=new Set;if(i!=null&&i.tags)for(let u of i.tags)s.add(u.tag.replace(/^#/,"").toLowerCase());ns(s,(o=i==null?void 0:i.frontmatter)==null?void 0:o.tags),ns(s,(a=i==null?void 0:i.frontmatter)==null?void 0:a.tag);for(let u of s)if(z0.has(u.split("/")[0]))return!0;let r=(h=(l=i==null?void 0:i.frontmatter)==null?void 0:l.type)!=null?h:(c=i==null?void 0:i.frontmatter)==null?void 0:c.kind;return typeof r=="string"&&r.toLowerCase()==="project"}function to(n,e,t=!0,i="folder"){var A,D,b,y,R;let s=n.vault.getMarkdownFiles(),r=n.metadataCache.resolvedLinks,o=0,a=new Set,l=new Map;for(let P of s){Ih(n,P)&&o++;let I=n.metadataCache.getFileCache(P),B=new Set;if(I!=null&&I.tags)for(let W of I.tags)B.add(W.tag.replace(/^#/,"").toLowerCase());ns(B,(A=I==null?void 0:I.frontmatter)==null?void 0:A.tags),ns(B,(D=I==null?void 0:I.frontmatter)==null?void 0:D.tag);for(let W of B){a.add(W);let k=l.get(W);k||(k=[],l.set(W,k)),k.push(P.path)}}let c=new Map,h=0;for(let[P,I]of Object.entries(r))for(let[B,W]of Object.entries(I))c.set(P,((b=c.get(P))!=null?b:0)+W),c.set(B,((y=c.get(B))!=null?y:0)+W),h++;let u=[...s].sort((P,I)=>{var k,$;let B=(k=c.get(P.path))!=null?k:0,W=($=c.get(I.path))!=null?$:0;return W!==B?W-B:I.stat.mtime-P.stat.mtime}),f=Math.max(1,Math.floor(e)),p=u.slice(0,f),g=new Map;p.forEach((P,I)=>g.set(P.path,I));let v=s.reduce((P,I)=>Math.max(P,I.stat.mtime),0),m=p.map(P=>{var Ge,X,K;let I=V0(P.path),B=Ih(n,P),W=(Ge=c.get(P.path))!=null?Ge:0,k=Math.max(0,(v-P.stat.mtime)/864e5),$=Math.max(0,Math.min(1,1-k/45)),V=n.metadataCache.getFileCache(P),te=new Set;if(V!=null&&V.tags)for(let me of V.tags)te.add(me.tag.replace(/^#/,"").toLowerCase());ns(te,(X=V==null?void 0:V.frontmatter)==null?void 0:X.tags),ns(te,(K=V==null?void 0:V.frontmatter)==null?void 0:K.tag);let ie,ue;B?(ie="gas_giant",ue=.36+Math.min(.32,Math.log2(1+W)*.075)+$*.05):W>=10?(ie="star",ue=.42+Math.min(.42,Math.log2(1+W)*.085)+$*.06):W>=4?(ie="gas_giant",ue=.3+Math.min(.24,Math.log2(1+W)*.06)+$*.04):W>=2?(ie="planet",ue=.22+Math.min(.18,Math.log2(1+W)*.05)+$*.03):(ie="asteroid",ue=.14+$*.03);let Re=G0(i,B,I,ie,$);return{path:P.path,title:P.basename,kind:B?"project":"note",celestialType:ie,folder:I||"\xB7",degree:W,recency:$,color:Re,size:ue,tags:[...te].sort(),x:0,y:0,z:0}}),d=t?[...l.entries()].filter(([P,I])=>I.length>=2).sort((P,I)=>I[1].length-P[1].length).slice(0,30):[];for(let[P,I]of d){let B=m.length,W=I.length;g.set(`tag:${P}`,B);let k=.48+Math.min(.75,Math.log2(1+W)*.14);m.push({path:`tag:${P}`,title:`#${P}`,kind:"tag",celestialType:"star",folder:"tags",degree:W,recency:.85,color:pn(Dl(P),.95,.68),size:k,tags:[P],x:0,y:0,z:0})}let T=[],S=new Set;for(let[P,I]of Object.entries(r)){let B=g.get(P);if(B!==void 0)for(let W of Object.keys(I)){let k=g.get(W);if(k===void 0||k===B)continue;let $=B<k?`${B}:${k}`:`${k}:${B}`;S.has($)||(S.add($),T.push({source:B,target:k}))}}if(t)for(let[P,I]of d){let B=g.get(`tag:${P}`);if(B!==void 0)for(let W of I){let k=g.get(W);if(k===void 0)continue;let $=k<B?`${k}:${B}`:`${B}:${k}`;S.has($)||(S.add($),T.push({source:k,target:B}))}}let _=new Map;for(let P of m)P.folder!=="\xB7"&&_.set(P.folder,((R=_.get(P.folder))!=null?R:0)+1);let C=[..._.entries()].map(([P,I])=>({name:P,count:I,color:pn(Dl(P),.7,.66)})).sort((P,I)=>I.count-P.count).slice(0,6),E=m.filter(P=>P.degree>0&&P.kind!=="tag").slice(0,8).map(P=>({title:P.title,path:P.path,degree:P.degree}));return{nodes:m,links:T,totalNotes:s.length,totalProjects:o,totalLinks:h,totalTags:a.size,folders:C,topHubs:E}}function W0(n,e){if(e.local&&!e.local.has(n.path)||e.hideOrphans&&n.kind!=="tag"&&n.degree===0)return!1;let t=e.search.trim().toLowerCase();if(t&&!`${n.title}
${n.path}
${n.tags.join(" ")}`.toLowerCase().includes(t))return!1;let i=e.folders.size===0||e.folders.has(n.folder),s=e.types.size===0||e.types.has(n.celestialType),r=e.tags.size===0||n.tags.some(c=>e.tags.has(c));if(e.mode==="include")return i&&s&&r;let o=e.folders.size>0&&e.folders.has(n.folder),a=e.types.size>0&&e.types.has(n.celestialType),l=e.tags.size>0&&n.tags.some(c=>e.tags.has(c));return!(o||a||l)}function Pl(n,e){let t=new Set;for(let o=0;o<n.nodes.length;o++)W0(n.nodes[o],e)&&t.add(o);let i=new Map,s=[];for(let o=0;o<n.nodes.length;o++)t.has(o)&&(i.set(o,s.length),s.push(n.nodes[o]));let r=[];for(let o of n.links)t.has(o.source)&&t.has(o.target)&&r.push({source:i.get(o.source),target:i.get(o.target)});return{...n,nodes:s,links:r}}function Nh(n,e,t){var h;let i=n.nodes.findIndex(u=>u.path===e);if(i<0)return null;let s=new Map,r=(u,f)=>{let p=s.get(u);p?p.push(f):s.set(u,[f])};for(let u of n.links)r(u.source,u.target),r(u.target,u.source);let o=new Set([n.nodes[i].path]),a=new Set([i]),l=[i],c=Math.max(0,Math.floor(t));for(let u=0;u<c;u++){let f=[];for(let p of l)for(let g of(h=s.get(p))!=null?h:[])a.has(g)||(a.add(g),f.push(g),o.add(n.nodes[g].path));l=f}return o}function q0(n){let e=n>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var Fh=(n,e,t)=>Math.imul(n,73856093)^Math.imul(e,19349663)^Math.imul(t,83492791)|0;function Ll(n,e,t={}){var v,m,d,T,S;let i=n.length;if(i===0)return;let s=(v=t.iterations)!=null?v:i>600?70:100,r=(m=t.minRadius)!=null?m:12,o=(d=t.maxRadius)!=null?d:38,a=(T=t.cellSize)!=null?T:6,l=(S=t.activityBias)!=null?S:0,c=q0(523124044),h=Math.PI*(3-Math.sqrt(5));for(let _=0;_<i;_++){let C=n[_],E=1-2*((_+.5)/i),A=Math.sqrt(Math.max(0,1-E*E)),D=_*h,b=l>0?(1-(C.recency||0))*9*l:0,y=(C.kind==="project"?r:r+5)+b,R=Math.min(o-2,y+c()*Math.max(2,o-y-4));C.x=Math.cos(D)*A*R,C.y=E*R*.75,C.z=Math.sin(D)*A*R}let u=new Float32Array(i),f=new Float32Array(i),p=new Float32Array(i),g=new Map;for(let _=0;_<s;_++){g.clear();for(let C=0;C<i;C++){let E=n[C],A=Math.floor(E.x/a),D=Math.floor(E.y/a),b=Math.floor(E.z/a),y=Fh(A,D,b),R=g.get(y);R?R.push(C):g.set(y,[C])}for(let C=0;C<i;C++){let E=n[C],A=Math.floor(E.x/a),D=Math.floor(E.y/a),b=Math.floor(E.z/a);for(let y=-1;y<=1;y++)for(let R=-1;R<=1;R++)for(let P=-1;P<=1;P++){let I=g.get(Fh(A+y,D+R,b+P));if(I)for(let B=0;B<I.length;B++){let W=I[B];if(W<=C)continue;let k=n[W],$=k.x-E.x,V=k.y-E.y,te=k.z-E.z,ie=$*$+V*V+te*te;if(ie>a*a*4)continue;ie<.05&&($=c()-.5,V=c()-.5,te=c()-.5,ie=.05);let ue=1/Math.sqrt(ie),Re=(9+4*(E.size+k.size))/(ie+2),Ge=$*ue*Re,X=V*ue*Re,K=te*ue*Re;u[C]-=Ge,f[C]-=X,p[C]-=K,u[W]+=Ge,f[W]+=X,p[W]+=K}}}for(let C of e){let E=n[C.source],A=n[C.target];if(!E||!A)continue;let D=A.x-E.x,b=A.y-E.y,y=A.z-E.z,R=Math.sqrt(D*D+b*b+y*y)||.001,P=5.5+E.size+A.size,I=(R-P)*.022,B=1/R,W=D*B*I,k=b*B*I,$=y*B*I;u[C.source]+=W,f[C.source]+=k,p[C.source]+=$,u[C.target]-=W,f[C.target]-=k,p[C.target]-=$}for(let C=0;C<i;C++){let E=n[C];if(u[C]*=.86,f[C]*=.86,p[C]*=.86,u[C]-=E.x*.0035,f[C]-=E.y*.0035,p[C]-=E.z*.0035,l>0){let b=1-(E.recency||0),y=r+4+b*(o-r-8),R=Math.sqrt(E.x*E.x+E.z*E.z)||.001,P=(y-R)*.006*l;u[C]+=E.x/R*P,p[C]+=E.z/R*P}let A=Math.sqrt(E.x*E.x+E.y*E.y+E.z*E.z)||.001;if(A>o){let b=(A-o)*.03;u[C]-=E.x/A*b,f[C]-=E.y/A*b,p[C]-=E.z/A*b}else if(A<r){let b=(r-A)*.03;u[C]+=E.x/A*b,f[C]+=E.y/A*b,p[C]+=E.z/A*b}let D=1.4;E.x+=Math.max(-D,Math.min(D,u[C])),E.y+=Math.max(-D,Math.min(D,f[C])),E.z+=Math.max(-D,Math.min(D,p[C]))}}for(let _ of n){_.y*=.7;let C=Math.sqrt(_.x*_.x+_.z*_.z)||.001;if(C<r){let E=r/C;_.x*=E,_.z*=E}}}var X0=`
varying vec3 vPos;
void main() {
	vPos = position;
	gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,Y0=`
precision highp float;

uniform float uTime;
uniform float uSpeed;
uniform float uInner;
uniform float uOuter;
uniform float uAlpha;
uniform vec3 uColorHot;
uniform vec3 uColorMid;
uniform vec3 uColorCold;

varying vec3 vPos;

float hash(vec2 p) {
	p = fract(p * vec2(123.34, 456.21));
	p += dot(p, p + 45.32);
	return fract(p.x * p.y);
}

float noise(vec2 p) {
	vec2 i = floor(p);
	vec2 f = fract(p);
	f = f * f * (3.0 - 2.0 * f);
	float a = hash(i);
	float b = hash(i + vec2(1.0, 0.0));
	float c = hash(i + vec2(0.0, 1.0));
	float d = hash(i + vec2(1.0, 1.0));
	return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm(vec2 p) {
	float v = 0.0;
	float amp = 0.5;
	for (int i = 0; i < 4; i++) {
		v += amp * noise(p);
		p *= 2.07;
		amp *= 0.5;
	}
	return v;
}

void main() {
	float r = length(vPos.xy);
	float a = atan(vPos.y, vPos.x);
	float t = (r - uInner) / max(uOuter - uInner, 0.001);
	if (t < 0.0 || t > 1.0) discard;

	// Differential rotation: the inner edge spins noticeably faster.
	float speed = 1.7 / pow(max(r, 0.001), 1.15);
	float ang = a + uTime * uSpeed * speed * 2.4;

	float n = fbm(vec2(ang * 2.6, r * 1.35 - uTime * uSpeed * 0.12));
	float fine = fbm(vec2(ang * 9.0, r * 5.0 + uTime * uSpeed * 0.3));
	float streaks = pow(clamp(n * 0.75 + fine * 0.45, 0.0, 1.0), 1.7);

	float heat = pow(1.0 - t, 1.15);
	vec3 col = mix(uColorCold, uColorMid, smoothstep(0.15, 0.65, heat));
	col = mix(col, uColorHot, smoothstep(0.72, 1.0, heat));

	// Relativistic beaming: one side of the ring looks brighter.
	float beam = 0.7 + 0.5 * pow(0.5 + 0.5 * cos(a - 0.9), 2.2);

	float edge = smoothstep(0.0, 0.05, t) * (1.0 - smoothstep(0.5, 1.0, t));
	float alpha = (0.12 + 0.9 * streaks) * edge * (0.45 + 0.9 * heat) * beam * uAlpha;

	gl_FragColor = vec4(col * (0.35 + 0.85 * heat), alpha);
}
`,Il={gargantua:{hot:[1,.92,.82],mid:[1,.55,.18],cold:[.55,.12,.05],haloColor:14674431,speedMult:1},pulsar:{hot:[.9,.96,1],mid:[.18,.65,1],cold:[.04,.18,.55],haloColor:9098495,speedMult:1.5},singularity:{hot:[.98,.92,1],mid:[.72,.22,.95],cold:[.28,.04,.45],haloColor:14325503,speedMult:.8}};function $0(){let e=createEl("canvas");e.width=256,e.height=256;let t=e.getContext("2d");if(t){let r=t.createRadialGradient(128,128,76.8,128,128,128);r.addColorStop(0,"rgba(255,255,255,0)"),r.addColorStop(.52,"rgba(170,210,255,0.04)"),r.addColorStop(.74,"rgba(255,244,224,0.65)"),r.addColorStop(.82,"rgba(140,190,255,0.22)"),r.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=r,t.fillRect(0,0,256,256)}let i=new Ri(e);return i.colorSpace=vt,i}function Z0(){let e=createEl("canvas");e.width=64,e.height=64;let t=e.getContext("2d");if(t){let r=t.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(.32,"rgba(255,255,255,0.9)"),r.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=r,t.fillRect(0,0,64,64)}let i=new Ri(e);return i.colorSpace=vt,i}function j0(n,e){let t=new Float32Array(n*3),i=new Float32Array(n*3),s=new _e;for(let l=0;l<n;l++){let c=150+Math.random()*170,h=Math.random()*Math.PI*2,u=Math.acos(2*Math.random()-1);t[l*3]=c*Math.sin(u)*Math.cos(h),t[l*3+1]=c*Math.cos(u)*.8,t[l*3+2]=c*Math.sin(u)*Math.sin(h);let f=Math.random();f>.9?s.setHex(16767392):f>.76?s.setHex(11127039):s.setHex(16777215);let p=.45+Math.random()*.55;i[l*3]=s.r*p,i[l*3+1]=s.g*p,i[l*3+2]=s.b*p}let r=new pt;r.setAttribute("position",new yt(t,3)),r.setAttribute("color",new yt(i,3));let o=new Rs({size:2.4,sizeAttenuation:!1,map:e,vertexColors:!0,transparent:!0,opacity:.75,depthWrite:!1,blending:at}),a=new Br(r,o);return a.frustumCulled=!1,a}var io=class{constructor(e="gargantua"){this.group=new gt;this.materials=[];this.extras=new gt;this.companion=null;this.debris=null;this.nebulaGroup=null;this.starCount=2600;this.themeSpeedMult=1;let t=new gt;t.rotation.x=.1,t.rotation.z=.16,this.tilt=t,this.group.add(t);let r=this.createDisk(2.2,11.5,1,1);t.add(r);let o=this.createDisk(3,22,.22,.55);o.scale.setScalar(1.02),t.add(o),this.core=new tt(new ln(2,48,48),new _t({color:0})),t.add(this.core),this.haloTexture=$0(),this.halo=new Ai(new ci({map:this.haloTexture,color:14674431,transparent:!0,opacity:.75,depthWrite:!1,blending:at})),this.halo.scale.setScalar(6.8),t.add(this.halo),this.starsTexture=Z0(),this.stars=j0(this.starCount,this.starsTexture),this.starsMaterial=this.stars.material,this.group.add(this.stars),this.group.add(this.extras),this.buildCompanion(),this.buildDebris(),this.buildNebulae(),this.setTheme(e)}setExtras(e){this.extras.visible=e}buildCompanion(){let e=new gt,t=new tt(new ln(.5,20,14),new _t({color:13625087}));e.add(t);let i=new Ai(new ci({map:this.starsTexture,color:10471679,transparent:!0,opacity:.85,depthWrite:!1,blending:at}));i.scale.setScalar(4.6),e.add(i),this.companion=e,this.extras.add(e)}buildDebris(){let t=new Vi(.09,0),i=new _t({color:12167567,transparent:!0,opacity:.72}),s=new Ci(t,i,160);s.instanceMatrix.setUsage(fn),s.frustumCulled=!1;let r=new ft;for(let o=0;o<160;o++){let a=Math.random()*Math.PI*2,l=8+Math.random()*6;r.position.set(Math.cos(a)*l,(Math.random()-.5)*.8,Math.sin(a)*l),r.rotation.set(Math.random()*3,Math.random()*3,Math.random()*3),r.scale.setScalar(.5+Math.random()*1.6),r.updateMatrix(),s.setMatrixAt(o,r.matrix)}s.instanceMatrix.needsUpdate=!0,this.debris=s,this.tilt.add(s)}buildNebulae(){let e=new gt,t=[9067519,4179967,16743001,6029249];for(let i=0;i<6;i++){let s=new Ai(new ci({map:this.starsTexture,color:t[i%t.length],transparent:!0,opacity:.05,depthWrite:!1,blending:at})),r=i/6*Math.PI*2+.4,o=72+i%3*24;s.position.set(Math.cos(r)*o,(i%2-.5)*32,Math.sin(r)*o);let a=58+i%4*14;s.scale.set(a,a*.72,1),e.add(s)}this.nebulaGroup=e,this.extras.add(e)}setStarDensity(e){let t=Math.max(0,Math.min(1,e));this.stars.visible=t>.01,this.stars.geometry.setDrawRange(0,Math.round(this.starCount*t)),this.starsMaterial.opacity=.75*Math.min(1,.35+t*.65)}setTilt(e){let t=Math.max(0,e);this.tilt.rotation.x=.1*t,this.tilt.rotation.z=.16*t}setTheme(e){let t=Object.prototype.hasOwnProperty.call(Il,e)?e:"gargantua",i=Il[t];this.themeSpeedMult=i.speedMult;for(let s of this.materials){let r=s.uniforms.uColorHot.value,o=s.uniforms.uColorMid.value,a=s.uniforms.uColorCold.value;r.setRGB(...i.hot),o.setRGB(...i.mid),a.setRGB(...i.cold)}this.halo.material.color.setHex(i.haloColor)}createDisk(e,t,i,s){let r=new Wi(e,t,320,8),o=Il.gargantua,a=new lt({vertexShader:X0,fragmentShader:Y0,uniforms:{uTime:{value:0},uSpeed:{value:s},uInner:{value:e},uOuter:{value:t},uAlpha:{value:i},uColorHot:{value:new _e(...o.hot)},uColorMid:{value:new _e(...o.mid)},uColorCold:{value:new _e(...o.cold)}},transparent:!0,depthWrite:!1,blending:at,side:Tt});this.materials.push(a);let l=new tt(r,a);return l.rotation.x=-Math.PI/2,l.frustumCulled=!1,l}update(e,t=1){for(let s of this.materials)s.uniforms.uTime.value=e*this.themeSpeedMult*t;let i=1+Math.sin(e*.7)*.012;if(this.halo.scale.setScalar(6.8*i),this.companion){let s=e*.12,r=18;this.companion.position.set(Math.cos(s)*r,Math.sin(s*.7)*2.6,Math.sin(s)*r),this.companion.rotation.y=-s}this.debris&&(this.debris.rotation.y=e*.06),this.nebulaGroup&&(this.nebulaGroup.rotation.y=e*.004)}dispose(){this.group.traverse(e=>{let t=e;t.geometry&&t.geometry.dispose();let i=t.material;Array.isArray(i)?i.forEach(s=>s.dispose()):i&&i.dispose()}),this.haloTexture.dispose(),this.starsTexture.dispose()}};var Uh=`
attribute float aCelestialType;
attribute float aSeed;

varying vec3 vNormal;
varying vec3 vViewPosition;
varying vec3 vLocalPos;
varying float vType;
varying float vSeed;
varying vec3 vColor;

// Simplex-style pseudo noise for vertex displacement
float hash3(vec3 p) {
	p = fract(p * 0.3183099 + 0.1);
	p *= 17.0;
	return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}

float noise3(vec3 p) {
	vec3 i = floor(p);
	vec3 f = fract(p);
	f = f * f * (3.0 - 2.0 * f);
	return mix(
		mix(mix(hash3(i + vec3(0,0,0)), hash3(i + vec3(1,0,0)), f.x),
		    mix(hash3(i + vec3(0,1,0)), hash3(i + vec3(1,1,0)), f.x), f.y),
		mix(mix(hash3(i + vec3(0,0,1)), hash3(i + vec3(1,0,1)), f.x),
		    mix(hash3(i + vec3(0,1,1)), hash3(i + vec3(1,1,1)), f.x), f.y), f.z
	);
}

void main() {
	vType = aCelestialType;
	vSeed = aSeed;
	vColor = instanceColor;
	vLocalPos = position;

	vec3 displacedPos = position;

	// For asteroids (type 0): deform vertices into an irregular craggy rock
	if (aCelestialType < 0.5) {
		float crag = noise3(position * 2.5 + aSeed * 10.0);
		displacedPos += normal * (crag * 0.32 - 0.16);
	}

	vec4 worldPosition = instanceMatrix * vec4(displacedPos, 1.0);
	vec4 mvPosition = modelViewMatrix * worldPosition;

	vNormal = normalize(mat3(instanceMatrix) * normal);
	vViewPosition = -mvPosition.xyz;

	gl_Position = projectionMatrix * mvPosition;
}
`,Oh=`
precision highp float;

uniform float uTime;

varying vec3 vNormal;
varying vec3 vViewPosition;
varying vec3 vLocalPos;
varying float vType;
varying float vSeed;
varying vec3 vColor;

float hash21(vec2 p) {
	p = fract(p * vec2(234.34, 435.345));
	p += dot(p, p + 34.23);
	return fract(p.x * p.y);
}

float noise2(vec2 p) {
	vec2 i = floor(p);
	vec2 f = fract(p);
	f = f * f * (3.0 - 2.0 * f);
	return mix(
		mix(hash21(i + vec2(0.0, 0.0)), hash21(i + vec2(1.0, 0.0)), f.x),
		mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x),
		f.y
	);
}

float fbm2(vec2 p) {
	float v = 0.0;
	float a = 0.5;
	for (int i = 0; i < 4; i++) {
		v += a * noise2(p);
		p *= 2.1;
		a *= 0.5;
	}
	return v;
}

void main() {
	vec3 N = normalize(vNormal);
	vec3 V = normalize(vViewPosition);
	float NdotV = max(0.0, dot(N, V));
	float fresnel = pow(1.0 - NdotV, 2.5);

	// Normalised local 3D coords for spherical mapping
	vec3 p = normalize(vLocalPos);
	vec2 uv = vec2(atan(p.z, p.x) / 6.2831853 + 0.5, p.y * 0.5 + 0.5);

	vec3 finalColor = vColor;

	// TYPE 3: STAR (Sun / Tag)
	if (vType > 2.5) {
		// Boiling convective solar plasma
		float plasma1 = fbm2(uv * 12.0 + vec2(uTime * 0.15, -uTime * 0.12) + vSeed * 7.0);
		float plasma2 = fbm2(uv * 24.0 - vec2(-uTime * 0.22, uTime * 0.18) + vSeed * 3.0);
		float plasma = mix(plasma1, plasma2, 0.5);

		// Limb darkening: center is ultra hot, edges are deeper amber/red
		float limb = pow(NdotV, 0.45);
		vec3 hotCenter = vec3(1.2, 1.15, 0.95);
		vec3 midColor = vColor * 1.35;
		vec3 rimColor = vColor * vec3(0.85, 0.45, 0.2);

		vec3 starCol = mix(rimColor, midColor, limb);
		starCol = mix(starCol, hotCenter, pow(plasma, 2.2) * limb);

		// Corona limb glow
		starCol += (vColor * 0.8) * fresnel;
		finalColor = starCol;
	}
	// TYPE 2: GAS GIANT (Project / Hub)
	else if (vType > 1.5) {
		// Jupiter/Saturn-like atmospheric bands with turbulent eddy currents
		float bandCoord = uv.y * 32.0;
		float turbulence = fbm2(vec2(uv.x * 6.0 + uTime * 0.05, uv.y * 8.0) + vSeed * 5.0) * 2.8;
		float bandVal = sin(bandCoord + turbulence);

		// Great storm spot
		vec2 stormCenter = vec2(fract(vSeed * 0.77), 0.38);
		float stormDist = length((uv - stormCenter) * vec2(2.5, 5.0));
		float storm = smoothstep(0.35, 0.0, stormDist);

		vec3 bandColorA = vColor * 1.15;
		vec3 bandColorB = vColor * vec3(0.65, 0.72, 0.85);
		vec3 bandColor = mix(bandColorA, bandColorB, bandVal * 0.5 + 0.5);

		if (storm > 0.01) {
			vec3 stormColor = mix(vec3(0.95, 0.4, 0.25), vec3(1.0, 0.8, 0.6), storm);
			bandColor = mix(bandColor, stormColor, storm * 0.85);
		}

		// Subtle atmospheric limb darkening
		bandColor *= (0.45 + 0.55 * pow(NdotV, 0.7));
		finalColor = bandColor;
	}
	// TYPE 1: TERRESTRIAL PLANET (Regular Note)
	else if (vType > 0.5) {
		// Continents, oceans, and polar ice
		float elevation = fbm2(uv * 8.0 + vSeed * 11.0);
		bool isOcean = elevation < 0.48;

		vec3 oceanColor = mix(vec3(0.06, 0.18, 0.42), vec3(0.08, 0.32, 0.55), elevation * 2.0);
		vec3 landColor = mix(vColor * 0.85, vColor * 1.25, (elevation - 0.48) * 2.0);

		vec3 surface = isOcean ? oceanColor : landColor;

		// Polar ice caps
		float polar = smoothstep(0.82, 0.94, abs(p.y));
		if (polar > 0.0) {
			surface = mix(surface, vec3(0.92, 0.96, 1.0), polar);
		}

		// Specular sunlight highlight on oceans
		vec3 lightDir = normalize(vec3(0.6, 0.7, 0.8));
		vec3 H = normalize(lightDir + V);
		float spec = pow(max(0.0, dot(N, H)), 24.0);
		if (isOcean && polar < 0.2) {
			surface += vec3(0.4, 0.5, 0.7) * spec;
		}

		// Atmospheric Rayleigh scattering rim (soft blue/cyan haze)
		vec3 atmosphereColor = vec3(0.35, 0.65, 1.0);
		surface = mix(surface, atmosphereColor, fresnel * 0.65);

		// Diffuse shading
		float diff = max(0.25, dot(N, lightDir) * 0.75 + 0.25);
		finalColor = surface * diff;
	}
	// TYPE 0: ASTEROID (Orphan / Leaf Note)
	else {
		// Craggy, cratered basaltic rock
		float rockNoise = fbm2(uv * 18.0 + vSeed * 13.0);
		vec3 rockColor = mix(vec3(0.22, 0.24, 0.28), vec3(0.45, 0.47, 0.52), rockNoise);
		rockColor = mix(rockColor, vColor * 0.6, 0.35);

		vec3 lightDir = normalize(vec3(0.5, 0.8, 0.5));
		float diff = max(0.15, dot(N, lightDir));
		finalColor = rockColor * diff;
	}

	gl_FragColor = vec4(finalColor, 1.0);
}
`;var Bh=`
varying vec2 vUv;
varying vec3 vWorldPos;
varying vec3 vColor;

void main() {
	vUv = uv;
	vColor = instanceColor;
	vec4 worldPosition = instanceMatrix * vec4(position, 1.0);
	vWorldPos = worldPosition.xyz;
	gl_Position = projectionMatrix * modelViewMatrix * worldPosition;
}
`,kh=`
precision highp float;

varying vec2 vUv;
varying vec3 vWorldPos;
varying vec3 vColor;

void main() {
	// RingGeometry UV maps x to radius (0=inner, 1=outer), y to angle (0..1)
	float r = vUv.x;

	// Cassini division: prominent dark gap between main rings around r = 0.62..0.66
	float cassini = smoothstep(0.61, 0.625, r) * (1.0 - smoothstep(0.645, 0.66, r));
	if (cassini > 0.8) {
		discard;
	}

	// Concentric density ringlets
	float ringlets = sin(r * 140.0) * 0.15 + sin(r * 45.0) * 0.25 + 0.6;

	// Fade softly at inner and outer edges
	float edgeFade = smoothstep(0.0, 0.08, r) * (1.0 - smoothstep(0.92, 1.0, r));
	float alpha = edgeFade * (1.0 - cassini * 0.9) * 0.42 * ringlets;

	if (alpha < 0.01) discard;

	vec3 ringColor = mix(vColor, vec3(0.85, 0.88, 0.95), 0.35) * ringlets;
	gl_FragColor = vec4(ringColor, alpha);
}
`;var J0=1.9,K0=.34,Q0=.35,Is=class{constructor(e,t,i,s=!0,r=.12){this.group=new gt;this.ringMesh=null;this.gasGiantIndices=[];this.dummy=new ft;this.ringDummy=new ft;this.hovered=-1;this.focalIndex=-1;this.fallingIndex=-1;this.folderFilter=null;this.highlightLines=null;this.orbitalMotion=!0;this.nodes=e,this.linkList=t,this.baseScale=i,this.orbitalMotion=s;let o=e.length;this.phases=new Float32Array(o),this.initialX=new Float32Array(o),this.initialY=new Float32Array(o),this.initialZ=new Float32Array(o),this.radii=new Float32Array(o),this.azimuths=new Float32Array(o),this.angSpeeds=new Float32Array(o),this.currentPositions=new Float32Array(o*3);for(let g=0;g<o;g++){this.phases[g]=Math.random()*Math.PI*2;let v=e[g];this.initialX[g]=v.x,this.initialY[g]=v.y,this.initialZ[g]=v.z;let m=Math.hypot(v.x,v.z);this.radii[g]=m,this.azimuths[g]=Math.atan2(v.z,v.x),this.angSpeeds[g]=.16/Math.pow(1+m/16,1.35),this.currentPositions[g*3]=v.x,this.currentPositions[g*3+1]=v.y,this.currentPositions[g*3+2]=v.z,v.celestialType==="gas_giant"&&this.gasGiantIndices.push(g)}let a=new Vi(1,4),l=new Float32Array(o),c=new Float32Array(o);for(let g=0;g<o;g++){let v=e[g].celestialType;l[g]=v==="star"?3:v==="gas_giant"?2:v==="planet"?1:0,c[g]=(g*137.5+42)%100}a.setAttribute("aCelestialType",new an(l,1)),a.setAttribute("aSeed",new an(c,1)),this.celestialMaterial=new lt({vertexShader:Uh,fragmentShader:Oh,uniforms:{uTime:{value:0}}}),this.mesh=new Ci(a,this.celestialMaterial,Math.max(1,o)),this.mesh.instanceMatrix.setUsage(fn),this.mesh.frustumCulled=!1,this.mesh.count=o;let h=new _e;for(let g=0;g<o;g++)h.setHex(e[g].color),e[g].celestialType==="star"&&h.multiplyScalar(1.25),this.mesh.setColorAt(g,h);if(this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0),this.group.add(this.mesh),this.gasGiantIndices.length>0){let g=new Wi(1.3,2.3,48);g.rotateX(Math.PI/2);let v=new lt({vertexShader:Bh,fragmentShader:kh,side:Tt,transparent:!0,depthWrite:!1,blending:at});this.ringMesh=new Ci(g,v,this.gasGiantIndices.length),this.ringMesh.instanceMatrix.setUsage(fn),this.ringMesh.frustumCulled=!1,this.ringMesh.count=this.gasGiantIndices.length;let m=new _e;for(let d=0;d<this.gasGiantIndices.length;d++){let T=this.gasGiantIndices[d];m.setHex(e[T].color).offsetHSL(.04,.1,.05),this.ringMesh.setColorAt(d,m)}this.ringMesh.instanceColor&&(this.ringMesh.instanceColor.needsUpdate=!0),this.group.add(this.ringMesh)}let u=new Float32Array(t.length*6),f=new pt;f.setAttribute("position",new yt(u,3));let p=new Zn({color:7310847,transparent:!0,opacity:Math.max(0,Math.min(1,r)),depthWrite:!1,blending:at});this.edges=new Cs(f,p),this.edges.frustumCulled=!1,this.group.add(this.edges),this.writeEdges()}writeEdges(){let e=this.edges.geometry.getAttribute("position"),t=e.array,i=this.currentPositions;for(let s=0;s<this.linkList.length;s++){let r=this.linkList[s],o=r.source*3,a=r.target*3,l=s*6;t[l]=i[o],t[l+1]=i[o+1],t[l+2]=i[o+2],t[l+3]=i[a],t[l+4]=i[a+1],t[l+5]=i[a+2]}e.needsUpdate=!0}setFocalNode(e){this.focalIndex=e}getFocalNode(){return this.focalIndex}setFallingNode(e){this.fallingIndex=e}getFallingNode(){return this.fallingIndex}localPosition(e,t){if(e<0||e>=this.nodes.length)return t.set(0,0,0);let i=e*3;return t.set(this.currentPositions[i],this.currentPositions[i+1],this.currentPositions[i+2])}nodeScaleAt(e,t){if(e===this.fallingIndex)return 1e-4;let i=this.nodes[e];if(!i)return .001;let s=i.size*this.baseScale;return this.folderFilter&&i.folder!==this.folderFilter&&(s*=K0),e===this.hovered&&(s*=J0),e===this.focalIndex&&(s*=1.4),i.celestialType==="star"&&(s*=1+.08*Math.sin(t*2.2+this.phases[e])),Math.max(.001,s)}update(e){this.celestialMaterial.uniforms.uTime.value=e;let t=this.nodes.length,i=this.currentPositions,s=0,r=0,o=0;for(let a=0;a<t;a++){let l=Math.sin(e*.55+this.phases[a])*Q0,c,h=this.initialY[a]+l,u;if(this.orbitalMotion){let f=this.azimuths[a]+this.angSpeeds[a]*e,p=this.radii[a];c=p*Math.cos(f),u=p*Math.sin(f)}else c=this.initialX[a],u=this.initialZ[a];i[a*3]=c,i[a*3+1]=h,i[a*3+2]=u,a===this.focalIndex&&(s=c,r=h,o=u)}if(this.focalIndex>=0)for(let a=0;a<t;a++)i[a*3]-=s,i[a*3+1]-=r,i[a*3+2]-=o;for(let a=0;a<t;a++){let l=a*3;this.dummy.position.set(i[l],i[l+1],i[l+2]),this.dummy.scale.setScalar(this.nodeScaleAt(a,e)),this.dummy.updateMatrix(),this.mesh.setMatrixAt(a,this.dummy.matrix)}if(this.mesh.instanceMatrix.needsUpdate=!0,this.ringMesh&&this.gasGiantIndices.length>0){for(let a=0;a<this.gasGiantIndices.length;a++){let l=this.gasGiantIndices[a],c=l*3,h=this.nodeScaleAt(l,e);this.ringDummy.position.set(i[c],i[c+1],i[c+2]),this.ringDummy.scale.setScalar(h),this.ringDummy.rotation.set(.35,.2,.1),this.ringDummy.updateMatrix(),this.ringMesh.setMatrixAt(a,this.ringDummy.matrix)}this.ringMesh.instanceMatrix.needsUpdate=!0}(this.orbitalMotion||this.focalIndex>=0)&&this.writeEdges()}setHovered(e){e!==this.hovered&&(this.hovered=e,this.refreshHighlight())}getHovered(){return this.hovered}setFolderFilter(e){this.folderFilter=e}setNodeScale(e){this.baseScale=Math.max(.05,e)}setLinkOpacity(e){this.edges.material.opacity=Math.max(0,Math.min(1,e))}refreshHighlight(){if(this.highlightLines&&(this.group.remove(this.highlightLines),this.highlightLines.geometry.dispose(),this.highlightLines.material.dispose(),this.highlightLines=null),this.hovered<0)return;let e=this.currentPositions,t=[],i=this.hovered*3,s=e[i],r=e[i+1],o=e[i+2];for(let c of this.linkList){let h=-1;if(c.source===this.hovered?h=c.target:c.target===this.hovered&&(h=c.source),h<0)continue;let u=h*3;t.push(s,r,o,e[u],e[u+1],e[u+2])}if(t.length===0)return;let a=new pt;a.setAttribute("position",new Je(t,3));let l=new Zn({color:11126015,transparent:!0,opacity:.65,depthWrite:!1,blending:at});this.highlightLines=new Cs(a,l),this.highlightLines.frustumCulled=!1,this.group.add(this.highlightLines)}worldPosition(e,t,i){if(e<0||e>=this.nodes.length)return i.set(0,0,0);let s=e*3;return i.set(this.currentPositions[s],this.currentPositions[s+1],this.currentPositions[s+2]),i.applyMatrix4(this.group.matrixWorld)}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.ringMesh&&(this.ringMesh.geometry.dispose(),this.ringMesh.material.dispose()),this.edges.geometry.dispose(),this.edges.material.dispose(),this.highlightLines&&(this.highlightLines.geometry.dispose(),this.highlightLines.material.dispose())}};var Nl=26,zh=.42,ev=.012,Fl=new _e("#ffcf7a"),tv=new _e("#fff2d0"),iv=new _e("#8f2a12"),Ns=null;function nv(){if(Ns)return Ns;let n=createEl("canvas");n.width=64,n.height=64;let e=n.getContext("2d");if(e){let t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.35,"rgba(255,236,200,0.55)"),t.addColorStop(1,"rgba(255,180,90,0)"),e.fillStyle=t,e.fillRect(0,0,64,64)}return Ns=new Ri(n),Ns.colorSpace=vt,Ns}var no=class{constructor(e,t=.72){this.group=new gt;this.progress=0;this.sinceSpawn=0;this.trailIndex=0;this.sprites=[];this.ages=[];this.color=new _e;this.startColor=new _e;this.currentPos=new L;this.firedArrive=!1;this.duration=Math.max(.2,t),this.startPosition=e.position.clone(),this.startRadius=Math.hypot(e.position.x,e.position.z),this.startTheta=Math.atan2(e.position.z,e.position.x),this.startY=e.position.y,this.horizonRadius=2.4,this.theta=this.startTheta,this.color.setHex(e.color),this.startColor.setHex(e.color);let i=nv();for(let s=0;s<Nl;s++){let r=new Ai(new ci({map:i,color:Fl,transparent:!0,opacity:0,blending:at,depthWrite:!1}));r.scale.setScalar(.001),r.position.copy(e.position),this.sprites.push(r),this.ages.push(zh),this.group.add(r)}this.head=new tt(new ln(.8,20,14),new _t({color:Fl,transparent:!0})),this.head.position.copy(this.startPosition),this.group.add(this.head),this.halo=new Ai(new ci({map:i,color:Fl,transparent:!0,blending:at,depthWrite:!1})),this.halo.position.copy(this.startPosition),this.group.add(this.halo),this.ring=new tt(new Wi(1.6,2,64),new _t({color:new _e("#ffe9c0"),transparent:!0,opacity:0,side:Tt,blending:at,depthWrite:!1})),this.ring.rotation.x=-Math.PI/2,this.group.add(this.ring)}get bloomBoost(){return this.progress<.72?0:(this.progress-.72)/.28}get finished(){return this.progress>=1}takeArrive(){return this.firedArrive||this.progress<.86?!1:(this.firedArrive=!0,!0)}update(e){if(this.finished)return;let t=Math.min(e,.08);this.progress=Math.min(1,this.progress+t/this.duration);let i=this.progress,s=this.horizonRadius+(this.startRadius-this.horizonRadius)*Math.pow(1-i,1.45),r=900/Math.max(s*s,1e-4)*(t/this.duration);this.theta+=Math.min(r,1.2);let o=this.startY*Math.pow(1-i,1.9),a=this.currentPos.set(s*Math.cos(this.theta),o,s*Math.sin(this.theta));this.color.copy(this.startColor).lerp(tv,Math.min(1,i*2.2)),i>.55&&this.color.lerp(iv,(i-.55)/.45*.75),this.head.position.copy(a),this.head.rotation.y=-Math.atan2(a.z,a.x)+Math.PI/2,this.head.scale.set(1+6*Math.pow(i,3),Math.max(.35,1-.4*i),Math.max(.35,1-.4*i)),this.head.material.color.copy(this.color),this.halo.position.copy(a);let l=4.2+2.6*i;if(this.halo.scale.set(l,l,1),this.halo.material.color.copy(this.color),this.halo.material.opacity=.9,this.sinceSpawn+=t/this.duration,this.sinceSpawn>=ev){this.sinceSpawn=0;let h=this.trailIndex;this.trailIndex=(this.trailIndex+1)%Nl,this.sprites[h].position.copy(a),this.sprites[h].material.color.copy(this.color),this.ages[h]=0}for(let h=0;h<Nl;h++){this.ages[h]+=t;let u=1-this.ages[h]/zh;if(u<=0){this.sprites[h].material.opacity=0,this.sprites[h].scale.setScalar(.001);continue}this.sprites[h].material.opacity=.75*u,this.sprites[h].scale.setScalar(1.4+2.6*(1-u))}let c=this.ring.material;if(i>.72){let h=(i-.72)/.28;this.ring.visible=!0,this.ring.scale.setScalar(1+7*h),c.opacity=.8*(1-h)}else this.ring.visible=!1}dispose(){this.head.geometry.dispose(),this.head.material.dispose(),this.halo.material.dispose(),this.ring.geometry.dispose(),this.ring.material.dispose();for(let e of this.sprites)e.material.dispose()}};var sv="#b78bff",rv="#eaf2ff",ov="#ffd9a0",Fs=null;function av(){if(Fs)return Fs;let n=createEl("canvas");n.width=128,n.height=128;let e=n.getContext("2d");if(e){let t=e.createLinearGradient(0,0,0,128);t.addColorStop(0,"rgba(215,232,255,0.95)"),t.addColorStop(.4,"rgba(150,170,255,0.32)"),t.addColorStop(1,"rgba(90,60,180,0)"),e.fillStyle=t,e.fillRect(0,0,128,128)}return Fs=new Ri(n),Fs.colorSpace=vt,Fs}var lv=new L(0,1,0),so=class{constructor(){this.group=new gt;this.halos=[];this.cores=[];this.dir=new L;this.feed=null;this.power=0;this.group.visible=!1;let e=new _t({map:av(),color:sv,transparent:!0,opacity:.45,side:Tt,blending:at,depthWrite:!1}),t=new _t({color:rv,transparent:!0,opacity:.7,blending:at,depthWrite:!1});for(let i of[1,-1]){let s=new tt(new kr(3.2,30,28,1,!0),e);s.position.y=i*30/2,i<0&&(s.rotation.x=Math.PI),this.halos.push(s),this.group.add(s);let r=new tt(new jn(.16,.16,26,12,1,!0),t);r.position.y=i*26/2,this.cores.push(r),this.group.add(r)}}setPower(e){this.power=Math.max(0,Math.min(1,e)),this.group.visible=this.power>.02;let t=.55+.45*this.power;for(let i of this.halos)i.scale.set(.6+.4*this.power,t,.6+.4*this.power);for(let i of this.cores)i.scale.set(1,t,1)}setFeed(e){if(!e||e.length()<.001){this.feed&&(this.group.remove(this.feed),this.feed.geometry.dispose(),this.feed.material.dispose(),this.feed=null);return}this.feed||(this.feed=new tt(new jn(.07,.07,1,8,1,!0),new _t({color:ov,transparent:!0,opacity:.32,blending:at,depthWrite:!1})),this.group.add(this.feed));let t=e.length();this.feed.position.copy(e).multiplyScalar(.5),this.feed.scale.set(1,t,1),this.feed.quaternion.setFromUnitVectors(lv,this.dir.copy(e).normalize())}update(e){if(!this.group.visible)return;let t=1+.05*Math.sin(e*1.7);for(let i of this.cores)i.scale.x=i.scale.z=t;this.feed&&(this.feed.material.opacity=.24+.12*this.power)}dispose(){for(let e of this.halos)e.geometry.dispose();for(let e of this.cores)e.geometry.dispose();this.halos.length&&this.halos[0].material.dispose(),this.cores.length&&this.cores[0].material.dispose(),this.feed&&(this.feed.geometry.dispose(),this.feed.material.dispose())}};var Us=class{constructor(e,t=120){this.group=new gt;this.dummy=new ft;this.links=e,this.count=Math.min(t,Math.max(10,Math.floor(e.length*.4)));let i=new Vi(.18,1),s=new _t({color:10209279,transparent:!0,opacity:.9,depthWrite:!1,blending:at});this.mesh=new Ci(i,s,Math.max(1,this.count)),this.mesh.instanceMatrix.setUsage(fn),this.mesh.frustumCulled=!1,this.mesh.count=this.links.length>0?this.count:0,this.pulses=new Array(this.count);let r=new _e;for(let o=0;o<this.count;o++){let a=this.links.length>0?Math.floor(Math.random()*this.links.length):0;this.pulses[o]={linkIndex:a,progress:Math.random(),speed:.35+Math.random()*.45,size:.8+Math.random()*.6,reverse:Math.random()>.5};let l=Math.random()>.3?.58+Math.random()*.08:.12+Math.random()*.05;r.setHSL(l,.9,.75),this.mesh.setColorAt(o,r)}this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0),this.group.add(this.mesh)}update(e,t){var r,o,a,l,c,h;if(this.links.length===0||!this.mesh)return;let i=t.currentPositions,s=this.links.length;for(let u=0;u<this.count;u++){let f=this.pulses[u];f.progress+=f.speed*e,f.progress>=1&&(f.progress=0,f.linkIndex=Math.floor(Math.random()*s),f.speed=.35+Math.random()*.45,f.reverse=Math.random()>.5);let p=this.links[f.linkIndex];if(!p)continue;let g=(f.reverse?p.target:p.source)*3,v=(f.reverse?p.source:p.target)*3,m=(r=i[g])!=null?r:0,d=(o=i[g+1])!=null?o:0,T=(a=i[g+2])!=null?a:0,S=(l=i[v])!=null?l:0,_=(c=i[v+1])!=null?c:0,C=(h=i[v+2])!=null?h:0,E=f.progress,A=m+(S-m)*E,D=d+(_-d)*E,b=T+(C-T)*E,y=Math.sin(E*Math.PI),R=f.size*Math.max(.001,y);this.dummy.position.set(A,D,b),this.dummy.scale.setScalar(R),this.dummy.updateMatrix(),this.mesh.setMatrixAt(u,this.dummy.matrix)}this.mesh.instanceMatrix.needsUpdate=!0}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose()}};var mn=require("obsidian");var tu=require("obsidian");var cv={locale:"en-US",ribbonOpen:"Note Galaxy: open the 3D graph",commandOpen:"Open 3D graph",commandOpenDashboard:"Open galaxy dashboard",commandRebuild:"Rebuild 3D graph",viewTitle:"Note Galaxy",dashboardTitle:"Galaxy Dashboard",greetingMorning:"Good morning",greetingDay:"Good afternoon",greetingEvening:"Good evening",greetingNight:"Good night",eyebrow:"NOTE GALAXY",statNotes:"notes",statProjects:"projects",statLinks:"links",statTags:"tags",sectionFolders:"Constellations",sectionRecent:"Recent",chipAll:"all",emptyRecent:"Nothing here yet \u2014 create your first note.",tabOverview:"Overview",tabHubs:"Hubs",tabRecent:"Recent",sectionHubs:"Major hubs",hint:"Drag to orbit \xB7 scroll to zoom \xB7 click a star to open a note",toolbarRebuild:"Rebuild graph",toolbarReset:"Reset view",toolbarDashboard:"Dashboard",actionMakeCenter:"Set as system center",actionResetCenter:"Reset galactic core",settingLanguage:"Language",settingLanguageDesc:"Interface language. \u201CAuto\u201D follows the Obsidian language.",languageAuto:"Auto",settingCoreTheme:"Celestial core",settingCoreThemeDesc:"Visual theme of the central black hole and accretion disk.",themeGargantua:"Gargantua (Amber)",themePulsar:"Pulsar (Cyan)",themeSingularity:"Singularity (Ultraviolet)",settingName:"Name for the greeting",settingNameDesc:"Shown as \u201CGood evening, \u2026\u201D. Leave empty to show the greeting only.",settingNamePlaceholder:"Emir",settingDashboard:"Dashboard",settingDashboardDesc:"Panel with greeting, stats and recent notes.",settingLabels:"Note labels",settingLabelsDesc:"Show titles of the most connected notes in space.",settingBloom:"Glow (bloom)",settingBloomDesc:"Strength of the halo around stars and the disk.",settingDisk:"Disk speed",settingDiskDesc:"How fast the accretion disk swirls.",settingStars:"Star size",settingStarsDesc:"Scale of note dots.",settingOrbit:"Galaxy rotation",settingOrbitDesc:"0 keeps the note cloud still.",settingMaxNodes:"Maximum notes",settingMaxNodesDesc:"How many of the most connected notes to render in 3D.",settingTransition:"Open-note animation",settingTransitionDesc:"The note spirals into the horizon as the file opens.",settingQuasar:"Quasar jets",settingQuasarDesc:"The most connected note powers jets above the black hole.",settingActivity:"Recent notes orbit closer",settingActivityDesc:"Freshly edited notes sit near the disk, stale ones drift outward.",settingAdaptive:"Adaptive quality",settingAdaptiveDesc:"Ease glow and detail automatically when frames drop.",settingIncludeTags:"Include tags as stars",settingIncludeTagsDesc:"Render popular tags as shining stellar bodies attracting notes.",settingOrbitalMotion:"Keplerian orbital motion",settingOrbitalMotionDesc:"Inner planets orbit faster than outer planets according to Kepler's laws.",settingPulses:"Light pulses along links",settingPulsesDesc:"Animate glowing photons traveling between connected notes.",bodyStar:"Star",bodyGasGiant:"Gas Giant",bodyPlanet:"Planet",bodyAsteroid:"Asteroid",contextLost:"3D context was lost \u2014 restoring the view\u2026",filterTitle:"Filters",filterReset:"Reset filters",filterAll:"All",filterFolders:"Folders",filterTags:"Tags",filterTypes:"Types",filterMode:"Filter mode",filterModeInclude:"Show only selected",filterModeExclude:"Hide selected",filterByFolder:"Folder",filterByTag:"Tag",filterByType:"Celestial type",filterModeDesc:"Include shows only chosen categories; Exclude hides them.",filterSearchPlaceholder:"Search notes\u2026",filterOrphans:"Hide unlinked",menuOpen:"Open note",menuOpenNewTab:"Open in new tab",menuLocalGraph:"Local graph",menuCopyLink:"Copy link",menuCopyPath:"Copy path",localGraphLabel:"Local graph",localGraphDepth:"Depth",localGraphExit:"Whole graph",changelogTitle:"What\u2019s new",changelogClose:"Close",changelogVersion:"Version",changelogItems:["New cosmic companions around the core: an orbiting companion star, a debris ring and drifting nebulae","New setting \u201CCore companions\u201D to show or hide them"],settingsGroupGeneral:"General",settingsGroupAppearance:"Appearance",settingsGroupMotion:"Motion & effects",settingsGroupFilters:"Filters",settingColorMode:"Note color scheme",settingColorModeDesc:"How note colors are chosen: by folder, by celestial type, by recency or monochrome.",colorModeFolder:"Folder",colorModeCelestial:"Celestial type",colorModeRecency:"Recency",colorModeMonochrome:"Monochrome",settingLinkOpacity:"Link brightness",settingLinkOpacityDesc:"Opacity of the lines between linked notes.",settingLabelCount:"Label count",settingLabelCountDesc:"How many note titles to show in space (0 hides all).",settingStarDensity:"Background stars",settingStarDensityDesc:"Density of the distant starfield around the galaxy.",settingPulseSpeed:"Pulse speed",settingPulseSpeedDesc:"How fast light pulses travel along links.",settingCameraFov:"Camera field of view",settingCameraFovDesc:"Wider values show more of the galaxy; lower values feel closer.",settingTransitionDuration:"Open-note animation speed",settingTransitionDurationDesc:"Duration of the spiral into the horizon when a note opens.",settingAutoRotate:"Auto-rotate camera",settingAutoRotateDesc:"Slowly orbit the camera around the galaxy when idle.",settingAutoRotateSpeed:"Auto-rotate speed",settingAutoRotateSpeedDesc:"Rotation speed when auto-rotate is on.",settingCoreTilt:"Core tilt",settingCoreTiltDesc:"Tilt of the black hole and accretion disk. 0 = flat, 1 = default.",settingCoreExtras:"Core companions",settingCoreExtrasDesc:"Companion star, debris ring and nebulae around the black hole.",settingBloomRadius:"Glow spread",settingBloomRadiusDesc:"How far the bloom halo spreads from bright objects.",settingDashboardPosition:"Dashboard position",settingDashboardPositionDesc:"Which side of the graph the dashboard panel opens on.",positionLeft:"Left",positionRight:"Right",settingFilterPanel:"Filter panel",settingFilterPanelDesc:"Show the folder/tag/type filter panel on the graph view.",resetSettings:"Reset settings",resetSettingsDesc:"Restore every Note Galaxy setting to its default value.",quoteTitle:"Wisdom of the Day",quoteNext:"Next quote",quoteCopied:"Copied to clipboard",quoteCatAll:"All",quoteCatQuranSunnah:"Quran & Sunnah",quoteCatBible:"Scripture",quoteCatScience:"Science & Mind",quoteCatVault:"My Notes",quoteEmptyVault:"No quotes found in notes (add quotes to 'Quotes.md' or with #quote tag)",whenJustNow:"just now",whenMinutes:n=>`${n} min`,whenHours:n=>`${n} h`,whenDays:n=>`${n} d`,whenMonths:n=>`${n} mo`,noteCount:n=>`${n} ${n===1?"note":"notes"}`,linkCount:n=>`${n} ${n===1?"link":"links"}`},Hh=cv;function Gh(n,e,t,i){let s=n%10,r=n%100;return s===1&&r!==11?`${n} ${e}`:s>=2&&s<=4&&(r<12||r>14)?`${n} ${t}`:`${n} ${i}`}var hv={locale:"ru-RU",ribbonOpen:"Note Galaxy: \u043E\u0442\u043A\u0440\u044B\u0442\u044C 3D-\u0433\u0440\u0430\u0444",commandOpen:"\u041E\u0442\u043A\u0440\u044B\u0442\u044C 3D-\u0433\u0440\u0430\u0444",commandOpenDashboard:"\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0434\u0430\u0448\u0431\u043E\u0440\u0434 \u0433\u0430\u043B\u0430\u043A\u0442\u0438\u043A\u0438",commandRebuild:"\u041F\u0435\u0440\u0435\u0441\u0442\u0440\u043E\u0438\u0442\u044C 3D-\u0433\u0440\u0430\u0444",viewTitle:"Note Galaxy",dashboardTitle:"\u0414\u0430\u0448\u0431\u043E\u0440\u0434 \u0413\u0430\u043B\u0430\u043A\u0442\u0438\u043A\u0438",greetingMorning:"\u0414\u043E\u0431\u0440\u043E\u0435 \u0443\u0442\u0440\u043E",greetingDay:"\u0414\u043E\u0431\u0440\u044B\u0439 \u0434\u0435\u043D\u044C",greetingEvening:"\u0414\u043E\u0431\u0440\u044B\u0439 \u0432\u0435\u0447\u0435\u0440",greetingNight:"\u0414\u043E\u0431\u0440\u043E\u0439 \u043D\u043E\u0447\u0438",eyebrow:"NOTE GALAXY",statNotes:"\u0437\u0430\u043C\u0435\u0442\u043A\u0438",statProjects:"\u043F\u0440\u043E\u0435\u043A\u0442\u044B",statLinks:"\u0441\u0432\u044F\u0437\u0438",statTags:"\u0442\u0435\u0433\u0438",sectionFolders:"\u0421\u043E\u0437\u0432\u0435\u0437\u0434\u0438\u044F",sectionRecent:"\u041D\u0435\u0434\u0430\u0432\u043D\u0438\u0435",chipAll:"\u0432\u0441\u0435",emptyRecent:"\u041F\u043E\u043A\u0430 \u043F\u0443\u0441\u0442\u043E \u2014 \u0441\u043E\u0437\u0434\u0430\u0439\u0442\u0435 \u043F\u0435\u0440\u0432\u0443\u044E \u0437\u0430\u043C\u0435\u0442\u043A\u0443.",tabOverview:"\u041E\u0431\u0437\u043E\u0440",tabHubs:"\u0425\u0430\u0431\u044B",tabRecent:"\u041D\u0435\u0434\u0430\u0432\u043D\u0438\u0435",sectionHubs:"\u0413\u043B\u0430\u0432\u043D\u044B\u0435 \u0445\u0430\u0431\u044B",hint:"\u0422\u044F\u043D\u0438\u0442\u0435 \u2014 \u043E\u0440\u0431\u0438\u0442\u0430 \xB7 \u043A\u043E\u043B\u0435\u0441\u043E \u2014 \u043C\u0430\u0441\u0448\u0442\u0430\u0431 \xB7 \u043A\u043B\u0438\u043A \u043F\u043E \u0437\u0432\u0435\u0437\u0434\u0435 \u2014 \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u0437\u0430\u043C\u0435\u0442\u043A\u0443",toolbarRebuild:"\u041F\u0435\u0440\u0435\u0441\u0442\u0440\u043E\u0438\u0442\u044C \u0433\u0440\u0430\u0444",toolbarReset:"\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u0432\u0438\u0434",toolbarDashboard:"\u0414\u0430\u0448\u0431\u043E\u0440\u0434",actionMakeCenter:"\u0421\u0434\u0435\u043B\u0430\u0442\u044C \u0446\u0435\u043D\u0442\u0440\u043E\u043C \u0441\u0438\u0441\u0442\u0435\u043C\u044B",actionResetCenter:"\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u043A \u0447\u0451\u0440\u043D\u043E\u0439 \u0434\u044B\u0440\u0435",settingLanguage:"\u042F\u0437\u044B\u043A",settingLanguageDesc:"\u042F\u0437\u044B\u043A \u0438\u043D\u0442\u0435\u0440\u0444\u0435\u0439\u0441\u0430. \xAB\u0410\u0432\u0442\u043E\xBB \u2014 \u043A\u0430\u043A \u0432 Obsidian.",languageAuto:"\u0410\u0432\u0442\u043E",settingCoreTheme:"\u041A\u043E\u0441\u043C\u0438\u0447\u0435\u0441\u043A\u043E\u0435 \u044F\u0434\u0440\u043E",settingCoreThemeDesc:"\u0412\u0438\u0437\u0443\u0430\u043B\u044C\u043D\u044B\u0439 \u0441\u0442\u0438\u043B\u044C \u0446\u0435\u043D\u0442\u0440\u0430\u043B\u044C\u043D\u043E\u0439 \u0447\u0451\u0440\u043D\u043E\u0439 \u0434\u044B\u0440\u044B \u0438 \u0430\u043A\u043A\u0440\u0435\u0446\u0438\u043E\u043D\u043D\u043E\u0433\u043E \u0434\u0438\u0441\u043A\u0430.",themeGargantua:"\u0413\u0430\u0440\u0433\u0430\u043D\u0442\u044E\u0430 (\u044F\u043D\u0442\u0430\u0440\u043D\u044B\u0439)",themePulsar:"\u041F\u0443\u043B\u044C\u0441\u0430\u0440 (\u0433\u043E\u043B\u0443\u0431\u043E\u0439)",themeSingularity:"\u0421\u0438\u043D\u0433\u0443\u043B\u044F\u0440\u043D\u043E\u0441\u0442\u044C (\u0443\u043B\u044C\u0442\u0440\u0430\u0444\u0438\u043E\u043B\u0435\u0442)",settingName:"\u0418\u043C\u044F \u0434\u043B\u044F \u043F\u0440\u0438\u0432\u0435\u0442\u0441\u0442\u0432\u0438\u044F",settingNameDesc:"\u041F\u043E\u0434\u0441\u0442\u0430\u0432\u043B\u044F\u0435\u0442\u0441\u044F \u0432 \xAB\u0414\u043E\u0431\u0440\u044B\u0439 \u0432\u0435\u0447\u0435\u0440, \u2026\xBB. \u041F\u0443\u0441\u0442\u043E \u2014 \u0442\u043E\u043B\u044C\u043A\u043E \u043F\u043E\u0436\u0435\u043B\u0430\u043D\u0438\u0435.",settingNamePlaceholder:"\u042D\u043C\u0438\u0440",settingDashboard:"\u0414\u0430\u0448\u0431\u043E\u0440\u0434",settingDashboardDesc:"\u041F\u0430\u043D\u0435\u043B\u044C \u0441 \u043F\u0440\u0438\u0432\u0435\u0442\u0441\u0442\u0432\u0438\u0435\u043C, \u0441\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u043E\u0439 \u0438 \u043D\u0435\u0434\u0430\u0432\u043D\u0438\u043C\u0438 \u0437\u0430\u043C\u0435\u0442\u043A\u0430\u043C\u0438.",settingLabels:"\u041F\u043E\u0434\u043F\u0438\u0441\u0438 \u0437\u0430\u043C\u0435\u0442\u043E\u043A",settingLabelsDesc:"\u041F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0442\u044C \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u044F \u0441\u0430\u043C\u044B\u0445 \u0441\u0432\u044F\u0437\u0430\u043D\u043D\u044B\u0445 \u0437\u0430\u043C\u0435\u0442\u043E\u043A \u043F\u0440\u044F\u043C\u043E \u0432 \u043A\u043E\u0441\u043C\u043E\u0441\u0435.",settingBloom:"\u0421\u0432\u0435\u0447\u0435\u043D\u0438\u0435 (bloom)",settingBloomDesc:"\u0421\u0438\u043B\u0430 \u043E\u0440\u0435\u043E\u043B\u0430 \u0432\u043E\u043A\u0440\u0443\u0433 \u0437\u0432\u0451\u0437\u0434 \u0438 \u0434\u0438\u0441\u043A\u0430.",settingDisk:"\u0421\u043A\u043E\u0440\u043E\u0441\u0442\u044C \u0434\u0438\u0441\u043A\u0430",settingDiskDesc:"\u041A\u0430\u043A \u0431\u044B\u0441\u0442\u0440\u043E \u0437\u0430\u043A\u0440\u0443\u0447\u0438\u0432\u0430\u0435\u0442\u0441\u044F \u0430\u043A\u043A\u0440\u0435\u0446\u0438\u043E\u043D\u043D\u044B\u0439 \u0434\u0438\u0441\u043A.",settingStars:"\u0420\u0430\u0437\u043C\u0435\u0440 \u0437\u0432\u0451\u0437\u0434",settingStarsDesc:"\u041C\u0430\u0441\u0448\u0442\u0430\u0431 \u0442\u043E\u0447\u0435\u043A-\u0437\u0430\u043C\u0435\u0442\u043E\u043A.",settingOrbit:"\u0421\u043A\u043E\u0440\u043E\u0441\u0442\u044C \u0432\u0440\u0430\u0449\u0435\u043D\u0438\u044F \u0433\u0430\u043B\u0430\u043A\u0442\u0438\u043A\u0438",settingOrbitDesc:"0 \u2014 \u043E\u0431\u043B\u0430\u043A\u043E \u0437\u0430\u043C\u0435\u0442\u043E\u043A \u0441\u0442\u043E\u0438\u0442 \u043D\u0430 \u043C\u0435\u0441\u0442\u0435.",settingMaxNodes:"\u041C\u0430\u043A\u0441\u0438\u043C\u0443\u043C \u0437\u0430\u043C\u0435\u0442\u043E\u043A",settingMaxNodesDesc:"\u0421\u043A\u043E\u043B\u044C\u043A\u043E \u0441\u0430\u043C\u044B\u0445 \u0441\u0432\u044F\u0437\u0430\u043D\u043D\u044B\u0445 \u0437\u0430\u043C\u0435\u0442\u043E\u043A \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0442\u044C \u0432 3D.",settingTransition:"\u0410\u043D\u0438\u043C\u0430\u0446\u0438\u044F \u043E\u0442\u043A\u0440\u044B\u0442\u0438\u044F \u0437\u0430\u043C\u0435\u0442\u043A\u0438",settingTransitionDesc:"\u0417\u0430\u043C\u0435\u0442\u043A\u0430 \u0443\u0445\u043E\u0434\u0438\u0442 \u043F\u043E \u0441\u043F\u0438\u0440\u0430\u043B\u0438 \u0432 \u0433\u043E\u0440\u0438\u0437\u043E\u043D\u0442, \u043A\u043E\u0433\u0434\u0430 \u0444\u0430\u0439\u043B \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F.",settingQuasar:"\u0414\u0436\u0435\u0442\u044B \u043A\u0432\u0430\u0437\u0430\u0440\u0430",settingQuasarDesc:"\u0421\u0430\u043C\u0430\u044F \u0441\u0432\u044F\u0437\u0430\u043D\u043D\u0430\u044F \u0437\u0430\u043C\u0435\u0442\u043A\u0430 \u043F\u0438\u0442\u0430\u0435\u0442 \u0434\u0436\u0435\u0442\u044B \u043D\u0430\u0434 \u0447\u0451\u0440\u043D\u043E\u0439 \u0434\u044B\u0440\u043E\u0439.",settingActivity:"\u0421\u0432\u0435\u0436\u0438\u0435 \u0437\u0430\u043C\u0435\u0442\u043A\u0438 \u0431\u043B\u0438\u0436\u0435 \u043A \u0446\u0435\u043D\u0442\u0440\u0443",settingActivityDesc:"\u041D\u0435\u0434\u0430\u0432\u043D\u043E \u0438\u0437\u043C\u0435\u043D\u0451\u043D\u043D\u044B\u0435 \u0437\u0430\u043C\u0435\u0442\u043A\u0438 \u0432\u0441\u0442\u0430\u044E\u0442 \u0431\u043B\u0438\u0436\u0435 \u043A \u0434\u0438\u0441\u043A\u0443, \u0441\u0442\u0430\u0440\u044B\u0435 \u0443\u043F\u043B\u044B\u0432\u0430\u044E\u0442 \u043D\u0430\u0440\u0443\u0436\u0443.",settingAdaptive:"\u0410\u0434\u0430\u043F\u0442\u0438\u0432\u043D\u043E\u0435 \u043A\u0430\u0447\u0435\u0441\u0442\u0432\u043E",settingAdaptiveDesc:"\u0410\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0438 \u0441\u043D\u0438\u0436\u0430\u0442\u044C \u0441\u0432\u0435\u0447\u0435\u043D\u0438\u0435 \u0438 \u0434\u0435\u0442\u0430\u043B\u0438 \u043F\u0440\u0438 \u043F\u0440\u043E\u0441\u0430\u0434\u043A\u0430\u0445 \u043A\u0430\u0434\u0440\u043E\u0432.",settingIncludeTags:"\u041E\u0442\u043E\u0431\u0440\u0430\u0436\u0430\u0442\u044C \u0442\u0435\u0433\u0438 \u043A\u0430\u043A \u0437\u0432\u0451\u0437\u0434\u044B",settingIncludeTagsDesc:"\u041E\u0442\u043E\u0431\u0440\u0430\u0436\u0430\u0442\u044C \u043F\u043E\u043F\u0443\u043B\u044F\u0440\u043D\u044B\u0435 \u0442\u0435\u0433\u0438 \u0432 \u0432\u0438\u0434\u0435 \u0441\u0438\u044F\u044E\u0449\u0438\u0445 \u0437\u0432\u0451\u0437\u0434, \u043F\u0440\u0438\u0442\u044F\u0433\u0438\u0432\u0430\u044E\u0449\u0438\u0445 \u0437\u0430\u043C\u0435\u0442\u043A\u0438.",settingOrbitalMotion:"\u041A\u0435\u043F\u043B\u0435\u0440\u043E\u0432\u0441\u043A\u043E\u0435 \u043E\u0440\u0431\u0438\u0442\u0430\u043B\u044C\u043D\u043E\u0435 \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u0435",settingOrbitalMotionDesc:"\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0435 \u043F\u043B\u0430\u043D\u0435\u0442\u044B \u043E\u0431\u0440\u0430\u0449\u0430\u044E\u0442\u0441\u044F \u0431\u044B\u0441\u0442\u0440\u0435\u0435 \u0432\u043D\u0435\u0448\u043D\u0438\u0445 \u043F\u043E \u0437\u0430\u043A\u043E\u043D\u0430\u043C \u041A\u0435\u043F\u043B\u0435\u0440\u0430.",settingPulses:"\u0421\u0432\u0435\u0442\u043E\u0432\u044B\u0435 \u0438\u043C\u043F\u0443\u043B\u044C\u0441\u044B \u0441\u0432\u044F\u0437\u0435\u0439",settingPulsesDesc:"\u0410\u043D\u0438\u043C\u0430\u0446\u0438\u044F \u0444\u043E\u0442\u043E\u043D\u043E\u0432, \u043F\u0435\u0440\u0435\u043C\u0435\u0449\u0430\u044E\u0449\u0438\u0445\u0441\u044F \u043C\u0435\u0436\u0434\u0443 \u0441\u0432\u044F\u0437\u0430\u043D\u043D\u044B\u043C\u0438 \u0437\u0430\u043C\u0435\u0442\u043A\u0430\u043C\u0438.",bodyStar:"\u0417\u0432\u0435\u0437\u0434\u0430",bodyGasGiant:"\u0413\u0430\u0437\u043E\u0432\u044B\u0439 \u0433\u0438\u0433\u0430\u043D\u0442",bodyPlanet:"\u041F\u043B\u0430\u043D\u0435\u0442\u0430",bodyAsteroid:"\u0410\u0441\u0442\u0435\u0440\u043E\u0438\u0434",contextLost:"3D-\u043A\u043E\u043D\u0442\u0435\u043A\u0441\u0442 \u043F\u043E\u0442\u0435\u0440\u044F\u043D \u2014 \u0432\u043E\u0441\u0441\u0442\u0430\u043D\u0430\u0432\u043B\u0438\u0432\u0430\u044E \u0432\u0438\u0434\u2026",filterTitle:"\u0424\u0438\u043B\u044C\u0442\u0440\u044B",filterReset:"\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u0444\u0438\u043B\u044C\u0442\u0440\u044B",filterAll:"\u0412\u0441\u0435",filterFolders:"\u041F\u0430\u043F\u043A\u0438",filterTags:"\u0422\u0435\u0433\u0438",filterTypes:"\u0422\u0438\u043F\u044B \u0442\u0435\u043B",filterMode:"\u0420\u0435\u0436\u0438\u043C \u0444\u0438\u043B\u044C\u0442\u0440\u0430",filterModeInclude:"\u041F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0442\u044C \u0442\u043E\u043B\u044C\u043A\u043E \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u043E\u0435",filterModeExclude:"\u0421\u043A\u0440\u044B\u0442\u044C \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u043E\u0435",filterByFolder:"\u041F\u0430\u043F\u043A\u0430",filterByTag:"\u0422\u0435\u0433",filterByType:"\u0422\u0438\u043F \u043D\u0435\u0431\u0435\u0441\u043D\u043E\u0433\u043E \u0442\u0435\u043B\u0430",filterModeDesc:"\xAB\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C\xBB \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u0442 \u0442\u043E\u043B\u044C\u043A\u043E \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u043E\u0435, \xAB\u0418\u0441\u043A\u043B\u044E\u0447\u0438\u0442\u044C\xBB \u0441\u043A\u0440\u044B\u0432\u0430\u0435\u0442 \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u043E\u0435.",filterSearchPlaceholder:"\u041F\u043E\u0438\u0441\u043A \u0437\u0430\u043C\u0435\u0442\u043E\u043A\u2026",filterOrphans:"\u0411\u0435\u0437 \u0441\u0432\u044F\u0437\u0435\u0439",menuOpen:"\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0437\u0430\u043C\u0435\u0442\u043A\u0443",menuOpenNewTab:"\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0432 \u043D\u043E\u0432\u043E\u0439 \u0432\u043A\u043B\u0430\u0434\u043A\u0435",menuLocalGraph:"\u041B\u043E\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0433\u0440\u0430\u0444",menuCopyLink:"\u041A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0441\u0441\u044B\u043B\u043A\u0443",menuCopyPath:"\u041A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u043F\u0443\u0442\u044C",localGraphLabel:"\u041B\u043E\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0433\u0440\u0430\u0444",localGraphDepth:"\u0413\u043B\u0443\u0431\u0438\u043D\u0430",localGraphExit:"\u0412\u0435\u0441\u044C \u0433\u0440\u0430\u0444",changelogTitle:"\u0427\u0442\u043E \u043D\u043E\u0432\u043E\u0433\u043E",changelogClose:"\u0417\u0430\u043A\u0440\u044B\u0442\u044C",changelogVersion:"\u0412\u0435\u0440\u0441\u0438\u044F",changelogItems:["\u0412\u043E\u043A\u0440\u0443\u0433 \u044F\u0434\u0440\u0430 \u043F\u043E\u044F\u0432\u0438\u043B\u0438\u0441\u044C \u043A\u043E\u0441\u043C\u0438\u0447\u0435\u0441\u043A\u0438\u0435 \u0441\u043F\u0443\u0442\u043D\u0438\u043A\u0438: \u043E\u0440\u0431\u0438\u0442\u0430\u043B\u044C\u043D\u0430\u044F \u0437\u0432\u0435\u0437\u0434\u0430-\u043A\u043E\u043C\u043F\u0430\u043D\u044C\u043E\u043D, \u043A\u043E\u043B\u044C\u0446\u043E \u043E\u0431\u043B\u043E\u043C\u043A\u043E\u0432 \u0438 \u0434\u0440\u0435\u0439\u0444\u0443\u044E\u0449\u0438\u0435 \u0442\u0443\u043C\u0430\u043D\u043D\u043E\u0441\u0442\u0438","\u041D\u043E\u0432\u0430\u044F \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430 \xAB\u0421\u043F\u0443\u0442\u043D\u0438\u043A\u0438 \u044F\u0434\u0440\u0430\xBB \u0434\u043B\u044F \u0438\u0445 \u043F\u043E\u043A\u0430\u0437\u0430 \u0438\u043B\u0438 \u0441\u043A\u0440\u044B\u0442\u0438\u044F"],settingsGroupGeneral:"\u041E\u0431\u0449\u0435\u0435",settingsGroupAppearance:"\u0412\u043D\u0435\u0448\u043D\u0438\u0439 \u0432\u0438\u0434",settingsGroupMotion:"\u0414\u0432\u0438\u0436\u0435\u043D\u0438\u0435 \u0438 \u044D\u0444\u0444\u0435\u043A\u0442\u044B",settingsGroupFilters:"\u0424\u0438\u043B\u044C\u0442\u0440\u044B",settingColorMode:"\u0421\u0445\u0435\u043C\u0430 \u0446\u0432\u0435\u0442\u0430 \u0437\u0430\u043C\u0435\u0442\u043E\u043A",settingColorModeDesc:"\u041A\u0430\u043A \u0432\u044B\u0431\u0438\u0440\u0430\u0435\u0442\u0441\u044F \u0446\u0432\u0435\u0442 \u0437\u0430\u043C\u0435\u0442\u043A\u0438: \u043F\u043E \u043F\u0430\u043F\u043A\u0435, \u0442\u0438\u043F\u0443 \u0442\u0435\u043B\u0430, \u0441\u0432\u0435\u0436\u0435\u0441\u0442\u0438 \u0438\u043B\u0438 \u043E\u0434\u043D\u043E\u0446\u0432\u0435\u0442\u043D\u043E.",colorModeFolder:"\u041F\u043E \u043F\u0430\u043F\u043A\u0430\u043C",colorModeCelestial:"\u041F\u043E \u0442\u0438\u043F\u0443 \u0442\u0435\u043B\u0430",colorModeRecency:"\u041F\u043E \u0441\u0432\u0435\u0436\u0435\u0441\u0442\u0438",colorModeMonochrome:"\u041E\u0434\u043D\u043E\u0446\u0432\u0435\u0442\u043D\u0430\u044F",settingLinkOpacity:"\u042F\u0440\u043A\u043E\u0441\u0442\u044C \u0441\u0432\u044F\u0437\u0435\u0439",settingLinkOpacityDesc:"\u041D\u0435\u043F\u0440\u043E\u0437\u0440\u0430\u0447\u043D\u043E\u0441\u0442\u044C \u043B\u0438\u043D\u0438\u0439 \u043C\u0435\u0436\u0434\u0443 \u0441\u0432\u044F\u0437\u0430\u043D\u043D\u044B\u043C\u0438 \u0437\u0430\u043C\u0435\u0442\u043A\u0430\u043C\u0438.",settingLabelCount:"\u041A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E \u043F\u043E\u0434\u043F\u0438\u0441\u0435\u0439",settingLabelCountDesc:"\u0421\u043A\u043E\u043B\u044C\u043A\u043E \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0439 \u0437\u0430\u043C\u0435\u0442\u043E\u043A \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0442\u044C \u0432 \u043A\u043E\u0441\u043C\u043E\u0441\u0435 (0 \u2014 \u0441\u043A\u0440\u044B\u0442\u044C \u0432\u0441\u0435).",settingStarDensity:"\u0424\u043E\u043D\u043E\u0432\u044B\u0435 \u0437\u0432\u0451\u0437\u0434\u044B",settingStarDensityDesc:"\u041F\u043B\u043E\u0442\u043D\u043E\u0441\u0442\u044C \u0434\u0430\u043B\u0451\u043A\u043E\u0433\u043E \u0437\u0432\u0451\u0437\u0434\u043D\u043E\u0433\u043E \u043F\u043E\u043B\u044F \u0432\u043E\u043A\u0440\u0443\u0433 \u0433\u0430\u043B\u0430\u043A\u0442\u0438\u043A\u0438.",settingPulseSpeed:"\u0421\u043A\u043E\u0440\u043E\u0441\u0442\u044C \u0438\u043C\u043F\u0443\u043B\u044C\u0441\u043E\u0432",settingPulseSpeedDesc:"\u041A\u0430\u043A \u0431\u044B\u0441\u0442\u0440\u043E \u0441\u0432\u0435\u0442\u043E\u0432\u044B\u0435 \u0438\u043C\u043F\u0443\u043B\u044C\u0441\u044B \u0431\u0435\u0433\u0443\u0442 \u043F\u043E \u0441\u0432\u044F\u0437\u044F\u043C.",settingCameraFov:"\u0423\u0433\u043E\u043B \u043E\u0431\u0437\u043E\u0440\u0430 \u043A\u0430\u043C\u0435\u0440\u044B",settingCameraFovDesc:"\u0411\u043E\u043B\u044C\u0448\u0435 \u2014 \u0432\u0438\u0434\u043D\u043E \u0431\u043E\u043B\u044C\u0448\u0435 \u0433\u0430\u043B\u0430\u043A\u0442\u0438\u043A\u0438; \u043C\u0435\u043D\u044C\u0448\u0435 \u2014 \u043E\u0449\u0443\u0449\u0435\u043D\u0438\u0435 \u0431\u043B\u0438\u0436\u0435.",settingTransitionDuration:"\u0421\u043A\u043E\u0440\u043E\u0441\u0442\u044C \u0430\u043D\u0438\u043C\u0430\u0446\u0438\u0438 \u043E\u0442\u043A\u0440\u044B\u0442\u0438\u044F",settingTransitionDurationDesc:"\u0414\u043B\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C \u0441\u043F\u0438\u0440\u0430\u043B\u0438 \u0432 \u0433\u043E\u0440\u0438\u0437\u043E\u043D\u0442 \u043F\u0440\u0438 \u043E\u0442\u043A\u0440\u044B\u0442\u0438\u0438 \u0437\u0430\u043C\u0435\u0442\u043A\u0438.",settingAutoRotate:"\u0410\u0432\u0442\u043E\u043F\u043E\u0432\u043E\u0440\u043E\u0442 \u043A\u0430\u043C\u0435\u0440\u044B",settingAutoRotateDesc:"\u041C\u0435\u0434\u043B\u0435\u043D\u043D\u043E \u043E\u0431\u043B\u0435\u0442\u0430\u0442\u044C \u0433\u0430\u043B\u0430\u043A\u0442\u0438\u043A\u0443 \u043A\u0430\u043C\u0435\u0440\u043E\u0439 \u0432 \u043F\u0440\u043E\u0441\u0442\u043E\u0435.",settingAutoRotateSpeed:"\u0421\u043A\u043E\u0440\u043E\u0441\u0442\u044C \u0430\u0432\u0442\u043E\u043F\u043E\u0432\u043E\u0440\u043E\u0442\u0430",settingAutoRotateSpeedDesc:"\u0421\u043A\u043E\u0440\u043E\u0441\u0442\u044C \u0432\u0440\u0430\u0449\u0435\u043D\u0438\u044F, \u043A\u043E\u0433\u0434\u0430 \u0430\u0432\u0442\u043E\u043F\u043E\u0432\u043E\u0440\u043E\u0442 \u0432\u043A\u043B\u044E\u0447\u0451\u043D.",settingCoreTilt:"\u041D\u0430\u043A\u043B\u043E\u043D \u044F\u0434\u0440\u0430",settingCoreTiltDesc:"\u041D\u0430\u043A\u043B\u043E\u043D \u0447\u0451\u0440\u043D\u043E\u0439 \u0434\u044B\u0440\u044B \u0438 \u0434\u0438\u0441\u043A\u0430. 0 \u2014 \u0440\u043E\u0432\u043D\u043E, 1 \u2014 \u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E.",settingCoreExtras:"\u0421\u043F\u0443\u0442\u043D\u0438\u043A\u0438 \u044F\u0434\u0440\u0430",settingCoreExtrasDesc:"\u0417\u0432\u0435\u0437\u0434\u0430-\u043A\u043E\u043C\u043F\u0430\u043D\u044C\u043E\u043D, \u043A\u043E\u043B\u044C\u0446\u043E \u043E\u0431\u043B\u043E\u043C\u043A\u043E\u0432 \u0438 \u0442\u0443\u043C\u0430\u043D\u043D\u043E\u0441\u0442\u0438 \u0432\u043E\u043A\u0440\u0443\u0433 \u0447\u0451\u0440\u043D\u043E\u0439 \u0434\u044B\u0440\u044B.",settingBloomRadius:"\u0420\u0430\u0437\u043B\u0451\u0442 \u0441\u0432\u0435\u0447\u0435\u043D\u0438\u044F",settingBloomRadiusDesc:"\u041D\u0430\u0441\u043A\u043E\u043B\u044C\u043A\u043E \u0448\u0438\u0440\u043E\u043A\u043E \u0440\u0430\u0441\u0445\u043E\u0434\u0438\u0442\u0441\u044F \u043E\u0440\u0435\u043E\u043B \u0432\u043E\u043A\u0440\u0443\u0433 \u044F\u0440\u043A\u0438\u0445 \u043E\u0431\u044A\u0435\u043A\u0442\u043E\u0432.",settingDashboardPosition:"\u041F\u043E\u0437\u0438\u0446\u0438\u044F \u0434\u0430\u0448\u0431\u043E\u0440\u0434\u0430",settingDashboardPositionDesc:"\u0421 \u043A\u0430\u043A\u043E\u0439 \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u0433\u0440\u0430\u0444\u0430 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u043F\u0430\u043D\u0435\u043B\u044C \u0434\u0430\u0448\u0431\u043E\u0440\u0434\u0430.",positionLeft:"\u0421\u043B\u0435\u0432\u0430",positionRight:"\u0421\u043F\u0440\u0430\u0432\u0430",settingFilterPanel:"\u041F\u0430\u043D\u0435\u043B\u044C \u0444\u0438\u043B\u044C\u0442\u0440\u043E\u0432",settingFilterPanelDesc:"\u041F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0442\u044C \u043D\u0430 \u0433\u0440\u0430\u0444\u0435 \u043F\u0430\u043D\u0435\u043B\u044C \u0444\u0438\u043B\u044C\u0442\u0440\u043E\u0432 \u043F\u043E \u043F\u0430\u043F\u043A\u0430\u043C, \u0442\u0435\u0433\u0430\u043C \u0438 \u0442\u0438\u043F\u0430\u043C.",resetSettings:"\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438",resetSettingsDesc:"\u0412\u0435\u0440\u043D\u0443\u0442\u044C \u0432\u0441\u0435 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 Note Galaxy \u043A \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u044F\u043C \u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E.",quoteTitle:"\u041C\u0443\u0434\u0440\u043E\u0441\u0442\u044C \u0434\u043D\u044F",quoteNext:"\u0414\u0440\u0443\u0433\u0430\u044F \u0446\u0438\u0442\u0430\u0442\u0430",quoteCopied:"\u0421\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u043E \u0432 \u0431\u0443\u0444\u0435\u0440",quoteCatAll:"\u0412\u0441\u0435",quoteCatQuranSunnah:"\u041A\u043E\u0440\u0430\u043D \u0438 \u0421\u0443\u043D\u043D\u0430",quoteCatBible:"\u041F\u0438\u0441\u0430\u043D\u0438\u0435",quoteCatScience:"\u041D\u0430\u0443\u043A\u0430 \u0438 \u0440\u0430\u0437\u0443\u043C",quoteCatVault:"\u041C\u043E\u0438 \u0437\u0430\u043C\u0435\u0442\u043A\u0438",quoteEmptyVault:"\u0412 \u0437\u0430\u043C\u0435\u0442\u043A\u0430\u0445 \u043F\u043E\u043A\u0430 \u043D\u0435\u0442 \u0446\u0438\u0442\u0430\u0442 (\u0434\u043E\u0431\u0430\u0432\u044C\u0442\u0435 \u0438\u0445 \u0432 \xAB\u0426\u0438\u0442\u0430\u0442\u044B.md\xBB \u0438\u043B\u0438 \u0441 \u0442\u0435\u0433\u043E\u043C #\u0446\u0438\u0442\u0430\u0442\u0430)",whenJustNow:"\u0442\u043E\u043B\u044C\u043A\u043E \u0447\u0442\u043E",whenMinutes:n=>`${n} \u043C\u0438\u043D`,whenHours:n=>`${n} \u0447`,whenDays:n=>`${n} \u0434\u043D`,whenMonths:n=>`${n} \u043C\u0435\u0441`,noteCount:n=>Gh(n,"\u0437\u0430\u043C\u0435\u0442\u043A\u0430","\u0437\u0430\u043C\u0435\u0442\u043A\u0438","\u0437\u0430\u043C\u0435\u0442\u043E\u043A"),linkCount:n=>Gh(n,"\u0441\u0432\u044F\u0437\u044C","\u0441\u0432\u044F\u0437\u0438","\u0441\u0432\u044F\u0437\u0435\u0439")},Vh=hv;function Wh(n,e,t,i){let s=n%10,r=n%100;return s===1&&r!==11?`${n} ${e}`:s>=2&&s<=4&&(r<12||r>14)?`${n} ${t}`:`${n} ${i}`}var uv={locale:"uk-UA",ribbonOpen:"Note Galaxy: \u0432\u0456\u0434\u043A\u0440\u0438\u0442\u0438 3D-\u0433\u0440\u0430\u0444",commandOpen:"\u0412\u0456\u0434\u043A\u0440\u0438\u0442\u0438 3D-\u0433\u0440\u0430\u0444",commandOpenDashboard:"\u0412\u0456\u0434\u043A\u0440\u0438\u0442\u0438 \u0434\u0430\u0448\u0431\u043E\u0440\u0434 \u0433\u0430\u043B\u0430\u043A\u0442\u0438\u043A\u0438",commandRebuild:"\u041F\u0435\u0440\u0435\u0431\u0443\u0434\u0443\u0432\u0430\u0442\u0438 3D-\u0433\u0440\u0430\u0444",viewTitle:"Note Galaxy",dashboardTitle:"\u0414\u0430\u0448\u0431\u043E\u0440\u0434 \u0413\u0430\u043B\u0430\u043A\u0442\u0438\u043A\u0438",greetingMorning:"\u0414\u043E\u0431\u0440\u043E\u0433\u043E \u0440\u0430\u043D\u043A\u0443",greetingDay:"\u0414\u043E\u0431\u0440\u043E\u0433\u043E \u0434\u043D\u044F",greetingEvening:"\u0414\u043E\u0431\u0440\u043E\u0433\u043E \u0432\u0435\u0447\u043E\u0440\u0430",greetingNight:"\u0414\u043E\u0431\u0440\u043E\u0457 \u043D\u043E\u0447\u0456",eyebrow:"NOTE GALAXY",statNotes:"\u0437\u0430\u043C\u0456\u0442\u043A\u0438",statProjects:"\u043F\u0440\u043E\u0454\u043A\u0442\u0438",statLinks:"\u0437\u0432'\u044F\u0437\u043A\u0438",statTags:"\u0442\u0435\u0433\u0438",sectionFolders:"\u0421\u0443\u0437\u0456\u0440'\u044F",sectionRecent:"\u041D\u0435\u0449\u043E\u0434\u0430\u0432\u043D\u0456",chipAll:"\u0443\u0441\u0456",emptyRecent:"\u041F\u043E\u043A\u0438 \u043F\u043E\u0440\u043E\u0436\u043D\u044C\u043E \u2014 \u0441\u0442\u0432\u043E\u0440\u0456\u0442\u044C \u043F\u0435\u0440\u0448\u0443 \u0437\u0430\u043C\u0456\u0442\u043A\u0443.",tabOverview:"\u041E\u0433\u043B\u044F\u0434",tabHubs:"\u0425\u0430\u0431\u0438",tabRecent:"\u041D\u0435\u0434\u0430\u0432\u043D\u0456",sectionHubs:"\u0413\u043E\u043B\u043E\u0432\u043D\u0456 \u0445\u0430\u0431\u0438",hint:"\u0422\u044F\u0433\u043D\u0456\u0442\u044C \u2014 \u043E\u0440\u0431\u0456\u0442\u0430 \xB7 \u043A\u043E\u043B\u0435\u0441\u043E \u2014 \u043C\u0430\u0441\u0448\u0442\u0430\u0431 \xB7 \u043A\u043B\u0456\u043A \u043F\u043E \u0437\u0456\u0440\u0446\u0456 \u2014 \u0432\u0456\u0434\u043A\u0440\u0438\u0442\u0438 \u0437\u0430\u043C\u0456\u0442\u043A\u0443",toolbarRebuild:"\u041F\u0435\u0440\u0435\u0431\u0443\u0434\u0443\u0432\u0430\u0442\u0438 \u0433\u0440\u0430\u0444",toolbarReset:"\u0421\u043A\u0438\u043D\u0443\u0442\u0438 \u0432\u0438\u0434",toolbarDashboard:"\u041F\u0430\u043D\u0435\u043B\u044C",actionMakeCenter:"\u0417\u0440\u043E\u0431\u0438\u0442\u0438 \u0446\u0435\u043D\u0442\u0440\u043E\u043C \u0441\u0438\u0441\u0442\u0435\u043C\u0438",actionResetCenter:"\u0421\u043A\u0438\u043D\u0443\u0442\u0438 \u0434\u043E \u0447\u043E\u0440\u043D\u043E\u0457 \u0434\u0456\u0440\u0438",settingLanguage:"\u041C\u043E\u0432\u0430",settingLanguageDesc:"\u041C\u043E\u0432\u0430 \u0456\u043D\u0442\u0435\u0440\u0444\u0435\u0439\u0441\u0443. \xAB\u0410\u0432\u0442\u043E\xBB \u2014 \u044F\u043A \u0432 Obsidian.",languageAuto:"\u0410\u0432\u0442\u043E",settingCoreTheme:"\u041A\u043E\u0441\u043C\u0456\u0447\u043D\u0435 \u044F\u0434\u0440\u043E",settingCoreThemeDesc:"\u0412\u0456\u0437\u0443\u0430\u043B\u044C\u043D\u0438\u0439 \u0441\u0442\u0438\u043B\u044C \u0446\u0435\u043D\u0442\u0440\u0430\u043B\u044C\u043D\u043E\u0457 \u0447\u043E\u0440\u043D\u043E\u0457 \u0434\u0456\u0440\u0438 \u0442\u0430 \u0430\u043A\u0440\u0435\u0446\u0456\u0439\u043D\u043E\u0433\u043E \u0434\u0438\u0441\u043A\u0430.",themeGargantua:"\u0490\u0430\u0440\u0491\u0430\u043D\u0442\u044E\u0430 (\u0431\u0443\u0440\u0448\u0442\u0438\u043D\u043E\u0432\u0438\u0439)",themePulsar:"\u041F\u0443\u043B\u044C\u0441\u0430\u0440 (\u0431\u043B\u0430\u043A\u0438\u0442\u043D\u0438\u0439)",themeSingularity:"\u0421\u0438\u043D\u0433\u0443\u043B\u044F\u0440\u043D\u0456\u0441\u0442\u044C (\u0443\u043B\u044C\u0442\u0440\u0430\u0444\u0456\u043E\u043B\u0435\u0442)",settingName:"\u0406\u043C'\u044F \u0434\u043B\u044F \u043F\u0440\u0438\u0432\u0456\u0442\u0430\u043D\u043D\u044F",settingNameDesc:"\u041F\u0456\u0434\u0441\u0442\u0430\u0432\u043B\u044F\u0454\u0442\u044C\u0441\u044F \u0432 \xAB\u0414\u043E\u0431\u0440\u043E\u0433\u043E \u0432\u0435\u0447\u043E\u0440\u0430, \u2026\xBB. \u041F\u043E\u0440\u043E\u0436\u043D\u044C\u043E \u2014 \u043B\u0438\u0448\u0435 \u043F\u0440\u0438\u0432\u0456\u0442\u0430\u043D\u043D\u044F.",settingNamePlaceholder:"\u0415\u043C\u0456\u0440",settingDashboard:"\u041F\u0430\u043D\u0435\u043B\u044C",settingDashboardDesc:"\u041F\u0430\u043D\u0435\u043B\u044C \u0456\u0437 \u043F\u0440\u0438\u0432\u0456\u0442\u0430\u043D\u043D\u044F\u043C, \u0441\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u043E\u044E \u0442\u0430 \u043D\u0435\u0449\u043E\u0434\u0430\u0432\u043D\u0456\u043C\u0438 \u0437\u0430\u043C\u0456\u0442\u043A\u0430\u043C\u0438.",settingLabels:"\u041F\u0456\u0434\u043F\u0438\u0441\u0438 \u0437\u0430\u043C\u0456\u0442\u043E\u043A",settingLabelsDesc:"\u041F\u043E\u043A\u0430\u0437\u0443\u0432\u0430\u0442\u0438 \u043D\u0430\u0437\u0432\u0438 \u043D\u0430\u0439\u0431\u0456\u043B\u044C\u0448 \u043F\u043E\u0432'\u044F\u0437\u0430\u043D\u0438\u0445 \u0437\u0430\u043C\u0456\u0442\u043E\u043A \u0443 \u043F\u0440\u043E\u0441\u0442\u043E\u0440\u0456.",settingBloom:"\u0421\u0432\u0456\u0442\u0456\u043D\u043D\u044F (bloom)",settingBloomDesc:"\u0421\u0438\u043B\u0430 \u043E\u0440\u0435\u043E\u043B\u0443 \u043D\u0430\u0432\u043A\u043E\u043B\u043E \u0437\u0456\u0440\u043E\u043A \u0456 \u0434\u0438\u0441\u043A\u0430.",settingDisk:"\u0428\u0432\u0438\u0434\u043A\u0456\u0441\u0442\u044C \u0434\u0438\u0441\u043A\u0430",settingDiskDesc:"\u042F\u043A \u0448\u0432\u0438\u0434\u043A\u043E \u043E\u0431\u0435\u0440\u0442\u0430\u0454\u0442\u044C\u0441\u044F \u0430\u043A\u0440\u0435\u0446\u0456\u0439\u043D\u0438\u0439 \u0434\u0438\u0441\u043A.",settingStars:"\u0420\u043E\u0437\u043C\u0456\u0440 \u0437\u0456\u0440\u043E\u043A",settingStarsDesc:"\u041C\u0430\u0441\u0448\u0442\u0430\u0431 \u0442\u043E\u0447\u043E\u043A-\u0437\u0430\u043C\u0456\u0442\u043E\u043A.",settingOrbit:"\u041E\u0431\u0435\u0440\u0442\u0430\u043D\u043D\u044F \u0433\u0430\u043B\u0430\u043A\u0442\u0438\u043A\u0438",settingOrbitDesc:"0 \u2014 \u0445\u043C\u0430\u0440\u0430 \u0437\u0430\u043C\u0456\u0442\u043E\u043A \u0441\u0442\u043E\u0457\u0442\u044C \u043D\u0430 \u043C\u0456\u0441\u0446\u0456.",settingMaxNodes:"\u041C\u0430\u043A\u0441\u0438\u043C\u0443\u043C \u0437\u0430\u043C\u0456\u0442\u043E\u043A",settingMaxNodesDesc:"\u0421\u043A\u0456\u043B\u044C\u043A\u0438 \u043D\u0430\u0439\u0431\u0456\u043B\u044C\u0448 \u043F\u043E\u0432'\u044F\u0437\u0430\u043D\u0438\u0445 \u0437\u0430\u043C\u0456\u0442\u043E\u043A \u043F\u043E\u043A\u0430\u0437\u0443\u0432\u0430\u0442\u0438 \u0432 3D.",settingTransition:"\u0410\u043D\u0456\u043C\u0430\u0446\u0456\u044F \u0432\u0456\u0434\u043A\u0440\u0438\u0442\u0442\u044F \u0437\u0430\u043C\u0456\u0442\u043A\u0438",settingTransitionDesc:"\u0417\u0430\u043C\u0456\u0442\u043A\u0430 \u0439\u0434\u0435 \u0441\u043F\u0456\u0440\u0430\u043B\u043B\u044E \u0432 \u0433\u043E\u0440\u0438\u0437\u043E\u043D\u0442, \u043A\u043E\u043B\u0438 \u0444\u0430\u0439\u043B \u0432\u0456\u0434\u043A\u0440\u0438\u0432\u0430\u0454\u0442\u044C\u0441\u044F.",settingQuasar:"\u0414\u0436\u0435\u0442\u0438 \u043A\u0432\u0430\u0437\u0430\u0440\u0430",settingQuasarDesc:"\u041D\u0430\u0439\u043F\u043E\u0432'\u044F\u0437\u0430\u043D\u0456\u0448\u0430 \u0437\u0430\u043C\u0456\u0442\u043A\u0430 \u0436\u0438\u0432\u0438\u0442\u044C \u0434\u0436\u0435\u0442\u0438 \u043D\u0430\u0434 \u0447\u043E\u0440\u043D\u043E\u044E \u0434\u0456\u0440\u043E\u044E.",settingActivity:"\u0421\u0432\u0456\u0436\u0456 \u0437\u0430\u043C\u0456\u0442\u043A\u0438 \u0431\u043B\u0438\u0436\u0447\u0435 \u0434\u043E \u0446\u0435\u043D\u0442\u0440\u0443",settingActivityDesc:"\u041D\u0435\u0449\u043E\u0434\u0430\u0432\u043D\u043E \u0437\u043C\u0456\u043D\u0435\u043D\u0456 \u0437\u0430\u043C\u0456\u0442\u043A\u0438 \u0441\u0442\u0430\u044E\u0442\u044C \u0431\u043B\u0438\u0437\u044C\u043A\u043E \u0434\u043E \u0434\u0438\u0441\u043A\u0430, \u0441\u0442\u0430\u0440\u0456 \u0432\u0456\u0434\u0434\u0430\u043B\u044F\u044E\u0442\u044C\u0441\u044F.",settingAdaptive:"\u0410\u0434\u0430\u043F\u0442\u0438\u0432\u043D\u0430 \u044F\u043A\u0456\u0441\u0442\u044C",settingAdaptiveDesc:"\u0410\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u043D\u043E \u0437\u043C\u0435\u043D\u0448\u0443\u0432\u0430\u0442\u0438 \u0441\u044F\u0439\u0432\u043E \u0439 \u0434\u0435\u0442\u0430\u043B\u0456 \u043F\u0440\u0438 \u043F\u0440\u043E\u0441\u0456\u0434\u0430\u043D\u043D\u0456 \u043A\u0430\u0434\u0440\u0456\u0432.",settingIncludeTags:"\u0412\u0456\u0434\u043E\u0431\u0440\u0430\u0436\u0430\u0442\u0438 \u0442\u0435\u0433\u0438 \u044F\u043A \u0437\u043E\u0440\u0456",settingIncludeTagsDesc:"\u0412\u0456\u0434\u043E\u0431\u0440\u0430\u0436\u0430\u0442\u0438 \u043F\u043E\u043F\u0443\u043B\u044F\u0440\u043D\u0456 \u0442\u0435\u0433\u0438 \u0443 \u0432\u0438\u0433\u043B\u044F\u0434\u0456 \u0441\u044F\u044E\u0447\u0438\u0445 \u0437\u0456\u0440, \u0449\u043E \u043F\u0440\u0438\u0442\u044F\u0433\u0443\u044E\u0442\u044C \u043D\u043E\u0442\u0430\u0442\u043A\u0438.",settingOrbitalMotion:"\u041A\u0435\u043F\u043B\u0435\u0440\u0456\u0432\u0441\u044C\u043A\u0438\u0439 \u043E\u0440\u0431\u0456\u0442\u0430\u043B\u044C\u043D\u0438\u0439 \u0440\u0443\u0445",settingOrbitalMotionDesc:"\u0412\u043D\u0443\u0442\u0440\u0456\u0448\u043D\u0456 \u043F\u043B\u0430\u043D\u0435\u0442\u0438 \u043E\u0431\u0435\u0440\u0442\u0430\u044E\u0442\u044C\u0441\u044F \u0448\u0432\u0438\u0434\u0448\u0435 \u0437\u0430 \u0437\u043E\u0432\u043D\u0456\u0448\u043D\u0456 \u0437\u0430 \u0437\u0430\u043A\u043E\u043D\u0430\u043C\u0438 \u041A\u0435\u043F\u043B\u0435\u0440\u0430.",settingPulses:"\u0421\u0432\u0456\u0442\u043B\u043E\u0432\u0456 \u0456\u043C\u043F\u0443\u043B\u044C\u0441\u0438 \u0437\u0432'\u044F\u0437\u043A\u0456\u0432",settingPulsesDesc:"\u0410\u043D\u0456\u043C\u0430\u0446\u0456\u044F \u0444\u043E\u0442\u043E\u043D\u0456\u0432, \u0449\u043E \u0440\u0443\u0445\u0430\u044E\u0442\u044C\u0441\u044F \u043C\u0456\u0436 \u043F\u043E\u0432'\u044F\u0437\u0430\u043D\u0438\u043C\u0438 \u043D\u043E\u0442\u0430\u0442\u043A\u0430\u043C\u0438.",bodyStar:"\u0417\u043E\u0440\u044F",bodyGasGiant:"\u0413\u0430\u0437\u043E\u0432\u0438\u0439 \u0433\u0456\u0433\u0430\u043D\u0442",bodyPlanet:"\u041F\u043B\u0430\u043D\u0435\u0442\u0430",bodyAsteroid:"\u0410\u0441\u0442\u0435\u0440\u043E\u0457\u0434",contextLost:"3D-\u043A\u043E\u043D\u0442\u0435\u043A\u0441\u0442 \u0432\u0442\u0440\u0430\u0447\u0435\u043D\u043E \u2014 \u0432\u0456\u0434\u043D\u043E\u0432\u043B\u044E\u044E \u0432\u0438\u0433\u043B\u044F\u0434\u2026",quoteTitle:"\u041C\u0443\u0434\u0440\u0456\u0441\u0442\u044C \u0434\u043D\u044F",quoteNext:"\u0406\u043D\u0448\u0430 \u0446\u0438\u0442\u0430\u0442\u0430",quoteCopied:"\u0421\u043A\u043E\u043F\u0456\u0439\u043E\u0432\u0430\u043D\u043E \u0432 \u0431\u0443\u0444\u0435\u0440",quoteCatAll:"\u0412\u0441\u0456",quoteCatQuranSunnah:"\u041A\u043E\u0440\u0430\u043D \u0456 \u0421\u0443\u043D\u043D\u0430",quoteCatBible:"\u041F\u0438\u0441\u0430\u043D\u043D\u044F",quoteCatScience:"\u041D\u0430\u0443\u043A\u0430 \u0456 \u0440\u043E\u0437\u0443\u043C",quoteCatVault:"\u041C\u043E\u0457 \u043D\u043E\u0442\u0430\u0442\u043A\u0438",quoteEmptyVault:"\u0423 \u043D\u043E\u0442\u0430\u0442\u043A\u0430\u0445 \u043F\u043E\u043A\u0438 \u043D\u0435\u043C\u0430\u0454 \u0446\u0438\u0442\u0430\u0442 (\u0434\u043E\u0434\u0430\u0439\u0442\u0435 \u0457\u0445 \u0443 \xAB\u0426\u0438\u0442\u0430\u0442\u0438.md\xBB \u0430\u0431\u043E \u0437 \u0442\u0435\u0433\u043E\u043C #\u0446\u0438\u0442\u0430\u0442\u0430)",whenJustNow:"\u0449\u043E\u0439\u043D\u043E",whenMinutes:n=>`${n} \u0445\u0432`,whenHours:n=>`${n} \u0433\u043E\u0434`,whenDays:n=>`${n} \u0434\u043D`,whenMonths:n=>`${n} \u043C\u0456\u0441`,filterTitle:"Filters",filterReset:"Reset filters",filterAll:"All",filterFolders:"Folders",filterTags:"Tags",filterTypes:"Types",filterMode:"Filter mode",filterModeInclude:"Show only selected",filterModeExclude:"Hide selected",filterByFolder:"Folder",filterByTag:"Tag",filterByType:"Celestial type",filterModeDesc:"Include shows only chosen categories; Exclude hides them.",filterSearchPlaceholder:"Search notes\u2026",filterOrphans:"Hide unlinked",menuOpen:"Open note",menuOpenNewTab:"Open in new tab",menuLocalGraph:"Local graph",menuCopyLink:"Copy link",menuCopyPath:"Copy path",localGraphLabel:"Local graph",localGraphDepth:"Depth",localGraphExit:"Whole graph",changelogTitle:"What\u2019s new",changelogClose:"Close",changelogVersion:"Version",changelogItems:["New cosmic companions around the core: an orbiting companion star, a debris ring and drifting nebulae","New setting \u201CCore companions\u201D to show or hide them"],settingsGroupGeneral:"General",settingsGroupAppearance:"Appearance",settingsGroupMotion:"Motion & effects",settingsGroupFilters:"Filters",settingColorMode:"Note color scheme",settingColorModeDesc:"How note colors are chosen: by folder, by celestial type, by recency or monochrome.",colorModeFolder:"Folder",colorModeCelestial:"Celestial type",colorModeRecency:"Recency",colorModeMonochrome:"Monochrome",settingLinkOpacity:"Link brightness",settingLinkOpacityDesc:"Opacity of the lines between linked notes.",settingLabelCount:"Label count",settingLabelCountDesc:"How many note titles to show in space (0 hides all).",settingStarDensity:"Background stars",settingStarDensityDesc:"Density of the distant starfield around the galaxy.",settingPulseSpeed:"Pulse speed",settingPulseSpeedDesc:"How fast light pulses travel along links.",settingCameraFov:"Camera field of view",settingCameraFovDesc:"Wider values show more of the galaxy; lower values feel closer.",settingTransitionDuration:"Open-note animation speed",settingTransitionDurationDesc:"Duration of the spiral into the horizon when a note opens.",settingAutoRotate:"Auto-rotate camera",settingAutoRotateDesc:"Slowly orbit the camera around the galaxy when idle.",settingAutoRotateSpeed:"Auto-rotate speed",settingAutoRotateSpeedDesc:"Rotation speed when auto-rotate is on.",settingCoreTilt:"Core tilt",settingCoreTiltDesc:"Tilt of the black hole and accretion disk. 0 = flat, 1 = default.",settingCoreExtras:"Core companions",settingCoreExtrasDesc:"Companion star, debris ring and nebulae around the black hole.",settingBloomRadius:"Glow spread",settingBloomRadiusDesc:"How far the bloom halo spreads from bright objects.",settingDashboardPosition:"Dashboard position",settingDashboardPositionDesc:"Which side of the graph the dashboard panel opens on.",positionLeft:"Left",positionRight:"Right",settingFilterPanel:"Filter panel",settingFilterPanelDesc:"Show the folder/tag/type filter panel on the graph view.",resetSettings:"Reset settings",resetSettingsDesc:"Restore every Note Galaxy setting to its default value.",noteCount:n=>Wh(n,"\u0437\u0430\u043C\u0456\u0442\u043A\u0430","\u0437\u0430\u043C\u0456\u0442\u043A\u0438","\u0437\u0430\u043C\u0456\u0442\u043E\u043A"),linkCount:n=>Wh(n,"\u0437\u0432'\u044F\u0437\u043E\u043A","\u0437\u0432'\u044F\u0437\u043A\u0438","\u0437\u0432'\u044F\u0437\u043A\u0456\u0432")},qh=uv;var dv={locale:"de-DE",ribbonOpen:"Note Galaxy: 3D-Graph \xF6ffnen",commandOpen:"3D-Graph \xF6ffnen",commandOpenDashboard:"Galaxie-Dashboard \xF6ffnen",commandRebuild:"3D-Graph neu aufbauen",viewTitle:"Note Galaxy",dashboardTitle:"Galaxie-Dashboard",greetingMorning:"Guten Morgen",greetingDay:"Guten Tag",greetingEvening:"Guten Abend",greetingNight:"Gute Nacht",eyebrow:"NOTE GALAXY",statNotes:"Notizen",statProjects:"Projekte",statLinks:"Verbindungen",statTags:"Tags",sectionFolders:"Konstellationen",sectionRecent:"Zuletzt",chipAll:"alle",emptyRecent:"Noch nichts hier \u2014 erstelle deine erste Notiz.",tabOverview:"\xDCbersicht",tabHubs:"Hubs",tabRecent:"Zuletzt",sectionHubs:"Wichtige Hubs",hint:"Ziehen \u2014 Orbit \xB7 Scrollen \u2014 Zoom \xB7 Stern anklicken \u2014 Notiz \xF6ffnen",toolbarRebuild:"Graph neu aufbauen",toolbarReset:"Ansicht zur\xFCcksetzen",toolbarDashboard:"Dashboard",actionMakeCenter:"Als Systemzentrum festlegen",actionResetCenter:"Galaktischen Kern zur\xFCcksetzen",settingLanguage:"Sprache",settingLanguageDesc:"Sprache der Oberfl\xE4che. \u201EAuto\u201C folgt der Obsidian-Sprache.",languageAuto:"Auto",settingCoreTheme:"Kosmischer Kern",settingCoreThemeDesc:"Visueller Stil des zentralen Schwarzen Lochs und der Akkretionsscheibe.",themeGargantua:"Gargantua (Bernstein)",themePulsar:"Pulsar (Cyan)",themeSingularity:"Singularit\xE4t (Ultraviolett)",settingName:"Name f\xFCr die Begr\xFC\xDFung",settingNameDesc:"Erscheint als \u201EGuten Abend, \u2026\u201C. Leer lassen, um nur die Begr\xFC\xDFung zu zeigen.",settingNamePlaceholder:"Emir",settingDashboard:"Dashboard",settingDashboardDesc:"Panel mit Begr\xFC\xDFung, Statistik und letzten Notizen.",settingLabels:"Notizbeschriftungen",settingLabelsDesc:"Titel der am st\xE4rksten verkn\xFCpften Notizen im Raum anzeigen.",settingBloom:"Leuchten (Bloom)",settingBloomDesc:"St\xE4rke des Scheins um Sterne und Scheibe.",settingDisk:"Scheibengeschwindigkeit",settingDiskDesc:"Wie schnell die Akkretionsscheibe rotiert.",settingStars:"Sternengr\xF6\xDFe",settingStarsDesc:"Gr\xF6\xDFe der Notizpunkte.",settingOrbit:"Galaxienrotation",settingOrbitDesc:"0 h\xE4lt die Notizwolke still.",settingMaxNodes:"Maximale Notizen",settingMaxNodesDesc:"Wie viele der am st\xE4rksten verkn\xFCpften Notizen in 3D erscheinen.",settingTransition:"Animation beim \xD6ffnen",settingTransitionDesc:"Die Notiz spiralt in den Horizont, w\xE4hrend die Datei ge\xF6ffnet wird.",settingQuasar:"Quasar-Jets",settingQuasarDesc:"Die am st\xE4rksten verkn\xFCpfte Notiz speist die Jets \xFCber dem schwarzen Loch.",settingActivity:"Neue Notizen n\xE4her am Zentrum",settingActivityDesc:"K\xFCrzlich bearbeitete Notizen liegen nahe an der Scheibe, \xE4ltere driften nach au\xDFen.",settingAdaptive:"Adaptive Qualit\xE4t",settingAdaptiveDesc:"Leuchtkraft und Details bei Einbr\xFCchen automatisch reduzieren.",settingIncludeTags:"Tags als Sterne anzeigen",settingIncludeTagsDesc:"Beliebte Tags als leuchtende Sterne darstellen, die Notizen anziehen.",settingOrbitalMotion:"Keplersche Orbitalbewegung",settingOrbitalMotionDesc:"Innere Planeten kreisen nach Keplers Gesetzen schneller als \xE4u\xDFere.",settingPulses:"Lichtimpulse entlang der Links",settingPulsesDesc:"Lichtteilchen zwischen verbundenen Notizen animieren.",bodyStar:"Stern",bodyGasGiant:"Gasriese",bodyPlanet:"Planet",bodyAsteroid:"Asteroid",contextLost:"3D-Kontext verloren \u2014 Ansicht wird wiederhergestellt\u2026",quoteTitle:"Weisheit des Tages",quoteNext:"N\xE4chstes Zitat",quoteCopied:"In Zwischenablage kopiert",quoteCatAll:"Alle",quoteCatQuranSunnah:"Koran & Sunna",quoteCatBible:"Schrift",quoteCatScience:"Wissenschaft & Geist",quoteCatVault:"Meine Notizen",quoteEmptyVault:"Keine Zitate in Notizen gefunden (in 'Zitate.md' oder mit #quote Tag hinzuf\xFCgen)",whenJustNow:"gerade eben",whenMinutes:n=>`${n} Min.`,whenHours:n=>`${n} Std.`,whenDays:n=>`${n} T.`,whenMonths:n=>`${n} Mon.`,filterTitle:"Filters",filterReset:"Reset filters",filterAll:"All",filterFolders:"Folders",filterTags:"Tags",filterTypes:"Types",filterMode:"Filter mode",filterModeInclude:"Show only selected",filterModeExclude:"Hide selected",filterByFolder:"Folder",filterByTag:"Tag",filterByType:"Celestial type",filterModeDesc:"Include shows only chosen categories; Exclude hides them.",filterSearchPlaceholder:"Search notes\u2026",filterOrphans:"Hide unlinked",menuOpen:"Open note",menuOpenNewTab:"Open in new tab",menuLocalGraph:"Local graph",menuCopyLink:"Copy link",menuCopyPath:"Copy path",localGraphLabel:"Local graph",localGraphDepth:"Depth",localGraphExit:"Whole graph",changelogTitle:"What\u2019s new",changelogClose:"Close",changelogVersion:"Version",changelogItems:["New cosmic companions around the core: an orbiting companion star, a debris ring and drifting nebulae","New setting \u201CCore companions\u201D to show or hide them"],settingsGroupGeneral:"General",settingsGroupAppearance:"Appearance",settingsGroupMotion:"Motion & effects",settingsGroupFilters:"Filters",settingColorMode:"Note color scheme",settingColorModeDesc:"How note colors are chosen: by folder, by celestial type, by recency or monochrome.",colorModeFolder:"Folder",colorModeCelestial:"Celestial type",colorModeRecency:"Recency",colorModeMonochrome:"Monochrome",settingLinkOpacity:"Link brightness",settingLinkOpacityDesc:"Opacity of the lines between linked notes.",settingLabelCount:"Label count",settingLabelCountDesc:"How many note titles to show in space (0 hides all).",settingStarDensity:"Background stars",settingStarDensityDesc:"Density of the distant starfield around the galaxy.",settingPulseSpeed:"Pulse speed",settingPulseSpeedDesc:"How fast light pulses travel along links.",settingCameraFov:"Camera field of view",settingCameraFovDesc:"Wider values show more of the galaxy; lower values feel closer.",settingTransitionDuration:"Open-note animation speed",settingTransitionDurationDesc:"Duration of the spiral into the horizon when a note opens.",settingAutoRotate:"Auto-rotate camera",settingAutoRotateDesc:"Slowly orbit the camera around the galaxy when idle.",settingAutoRotateSpeed:"Auto-rotate speed",settingAutoRotateSpeedDesc:"Rotation speed when auto-rotate is on.",settingCoreTilt:"Core tilt",settingCoreTiltDesc:"Tilt of the black hole and accretion disk. 0 = flat, 1 = default.",settingCoreExtras:"Core companions",settingCoreExtrasDesc:"Companion star, debris ring and nebulae around the black hole.",settingBloomRadius:"Glow spread",settingBloomRadiusDesc:"How far the bloom halo spreads from bright objects.",settingDashboardPosition:"Dashboard position",settingDashboardPositionDesc:"Which side of the graph the dashboard panel opens on.",positionLeft:"Left",positionRight:"Right",settingFilterPanel:"Filter panel",settingFilterPanelDesc:"Show the folder/tag/type filter panel on the graph view.",resetSettings:"Reset settings",resetSettingsDesc:"Restore every Note Galaxy setting to its default value.",noteCount:n=>`${n} ${n===1?"Notiz":"Notizen"}`,linkCount:n=>`${n} ${n===1?"Verbindung":"Verbindungen"}`},Xh=dv;var fv={locale:"es-ES",ribbonOpen:"Note Galaxy: abrir el grafo 3D",commandOpen:"Abrir grafo 3D",commandOpenDashboard:"Abrir panel de galaxia",commandRebuild:"Reconstruir grafo 3D",viewTitle:"Note Galaxy",dashboardTitle:"Panel de Galaxia",greetingMorning:"Buenos d\xEDas",greetingDay:"Buenas tardes",greetingEvening:"Buenas noches",greetingNight:"Buenas noches",eyebrow:"NOTE GALAXY",statNotes:"notas",statProjects:"proyectos",statLinks:"enlaces",statTags:"etiquetas",sectionFolders:"Constelaciones",sectionRecent:"Recientes",chipAll:"todas",emptyRecent:"A\xFAn no hay nada: crea tu primera nota.",tabOverview:"Resumen",tabHubs:"Nodos",tabRecent:"Recientes",sectionHubs:"Nodos principales",hint:"Arrastra \u2014 \xF3rbita \xB7 rueda \u2014 zoom \xB7 clic en una estrella \u2014 abrir nota",toolbarRebuild:"Reconstruir grafo",toolbarReset:"Restablecer vista",toolbarDashboard:"Panel",actionMakeCenter:"Fijar como centro del sistema",actionResetCenter:"Restablecer n\xFAcleo gal\xE1ctico",settingLanguage:"Idioma",settingLanguageDesc:"Idioma de la interfaz. \xABAuto\xBB sigue el idioma de Obsidian.",languageAuto:"Auto",settingCoreTheme:"N\xFAcleo c\xF3smico",settingCoreThemeDesc:"Estilo visual del agujero negro central y del disco de acreci\xF3n.",themeGargantua:"Gargant\xFAa (\xC1mbar)",themePulsar:"P\xFAlsar (Cian)",themeSingularity:"Singularidad (Ultravioleta)",settingName:"Nombre para el saludo",settingNameDesc:"Se muestra como \xABBuenas noches, \u2026\xBB. D\xE9jalo vac\xEDo para mostrar solo el saludo.",settingNamePlaceholder:"Emir",settingDashboard:"Panel",settingDashboardDesc:"Panel con saludo, estad\xEDsticas y notas recientes.",settingLabels:"Nombres de notas",settingLabelsDesc:"Mostrar los t\xEDtulos de las notas m\xE1s conectadas en el espacio.",settingBloom:"Brillo (bloom)",settingBloomDesc:"Intensidad del halo alrededor de estrellas y disco.",settingDisk:"Velocidad del disco",settingDiskDesc:"Con qu\xE9 rapidez gira el disco de acreci\xF3n.",settingStars:"Tama\xF1o de estrellas",settingStarsDesc:"Escala de los puntos de notas.",settingOrbit:"Rotaci\xF3n de la galaxia",settingOrbitDesc:"0 deja quieta la nube de notas.",settingMaxNodes:"M\xE1ximo de notas",settingMaxNodesDesc:"Cu\xE1ntas de las notas m\xE1s conectadas mostrar en 3D.",settingTransition:"Animaci\xF3n al abrir",settingTransitionDesc:"La nota espirala hacia el horizonte mientras se abre el archivo.",settingQuasar:"Jets de qu\xE1sar",settingQuasarDesc:"La nota m\xE1s conectada alimenta los jets sobre el agujero negro.",settingActivity:"Notas recientes m\xE1s cerca",settingActivityDesc:"Las notas editadas hace poco quedan cerca del disco; las antiguas se alejan.",settingAdaptive:"Calidad adaptativa",settingAdaptiveDesc:"Reduce el brillo y el detalle autom\xE1ticamente si bajan los fotogramas.",settingIncludeTags:"Incluir etiquetas como estrellas",settingIncludeTagsDesc:"Representar etiquetas populares como estrellas brillantes que atraen notas.",settingOrbitalMotion:"Movimiento orbital kepleriano",settingOrbitalMotionDesc:"Los planetas interiores orbitan m\xE1s r\xE1pido seg\xFAn las leyes de Kepler.",settingPulses:"Pulsos de luz en enlaces",settingPulsesDesc:"Animar fotones luminosos viajando entre notas conectadas.",bodyStar:"Estrella",bodyGasGiant:"Gigante gaseoso",bodyPlanet:"Planeta",bodyAsteroid:"Asteroide",contextLost:"Se perdi\xF3 el contexto 3D \u2014 restaurando la vista\u2026",quoteTitle:"Sabidur\xEDa del d\xEDa",quoteNext:"Siguiente cita",quoteCopied:"Copiado al portapapeles",quoteCatAll:"Todo",quoteCatQuranSunnah:"Cor\xE1n y Sunna",quoteCatBible:"Escrituras",quoteCatScience:"Ciencia y mente",quoteCatVault:"Mis notas",quoteEmptyVault:"No se encontraron citas en las notas (agr\xE9guelas en 'Citas.md' o con #quote)",whenJustNow:"ahora mismo",whenMinutes:n=>`${n} min`,whenHours:n=>`${n} h`,whenDays:n=>`${n} d`,whenMonths:n=>`${n} mes`,filterTitle:"Filters",filterReset:"Reset filters",filterAll:"All",filterFolders:"Folders",filterTags:"Tags",filterTypes:"Types",filterMode:"Filter mode",filterModeInclude:"Show only selected",filterModeExclude:"Hide selected",filterByFolder:"Folder",filterByTag:"Tag",filterByType:"Celestial type",filterModeDesc:"Include shows only chosen categories; Exclude hides them.",filterSearchPlaceholder:"Search notes\u2026",filterOrphans:"Hide unlinked",menuOpen:"Open note",menuOpenNewTab:"Open in new tab",menuLocalGraph:"Local graph",menuCopyLink:"Copy link",menuCopyPath:"Copy path",localGraphLabel:"Local graph",localGraphDepth:"Depth",localGraphExit:"Whole graph",changelogTitle:"What\u2019s new",changelogClose:"Close",changelogVersion:"Version",changelogItems:["New cosmic companions around the core: an orbiting companion star, a debris ring and drifting nebulae","New setting \u201CCore companions\u201D to show or hide them"],settingsGroupGeneral:"General",settingsGroupAppearance:"Appearance",settingsGroupMotion:"Motion & effects",settingsGroupFilters:"Filters",settingColorMode:"Note color scheme",settingColorModeDesc:"How note colors are chosen: by folder, by celestial type, by recency or monochrome.",colorModeFolder:"Folder",colorModeCelestial:"Celestial type",colorModeRecency:"Recency",colorModeMonochrome:"Monochrome",settingLinkOpacity:"Link brightness",settingLinkOpacityDesc:"Opacity of the lines between linked notes.",settingLabelCount:"Label count",settingLabelCountDesc:"How many note titles to show in space (0 hides all).",settingStarDensity:"Background stars",settingStarDensityDesc:"Density of the distant starfield around the galaxy.",settingPulseSpeed:"Pulse speed",settingPulseSpeedDesc:"How fast light pulses travel along links.",settingCameraFov:"Camera field of view",settingCameraFovDesc:"Wider values show more of the galaxy; lower values feel closer.",settingTransitionDuration:"Open-note animation speed",settingTransitionDurationDesc:"Duration of the spiral into the horizon when a note opens.",settingAutoRotate:"Auto-rotate camera",settingAutoRotateDesc:"Slowly orbit the camera around the galaxy when idle.",settingAutoRotateSpeed:"Auto-rotate speed",settingAutoRotateSpeedDesc:"Rotation speed when auto-rotate is on.",settingCoreTilt:"Core tilt",settingCoreTiltDesc:"Tilt of the black hole and accretion disk. 0 = flat, 1 = default.",settingCoreExtras:"Core companions",settingCoreExtrasDesc:"Companion star, debris ring and nebulae around the black hole.",settingBloomRadius:"Glow spread",settingBloomRadiusDesc:"How far the bloom halo spreads from bright objects.",settingDashboardPosition:"Dashboard position",settingDashboardPositionDesc:"Which side of the graph the dashboard panel opens on.",positionLeft:"Left",positionRight:"Right",settingFilterPanel:"Filter panel",settingFilterPanelDesc:"Show the folder/tag/type filter panel on the graph view.",resetSettings:"Reset settings",resetSettingsDesc:"Restore every Note Galaxy setting to its default value.",noteCount:n=>`${n} ${n===1?"nota":"notas"}`,linkCount:n=>`${n} ${n===1?"enlace":"enlaces"}`},Yh=fv;var pv={locale:"fr-FR",ribbonOpen:"Note Galaxy : ouvrir le graphe 3D",commandOpen:"Ouvrir le graphe 3D",commandOpenDashboard:"Ouvrir le tableau de bord",commandRebuild:"Reconstruire le graphe 3D",viewTitle:"Note Galaxy",dashboardTitle:"Tableau de Bord Galaxie",greetingMorning:"Bonjour",greetingDay:"Bon apr\xE8s-midi",greetingEvening:"Bonsoir",greetingNight:"Bonne nuit",eyebrow:"NOTE GALAXY",statNotes:"notes",statProjects:"projets",statLinks:"liens",statTags:"tags",sectionFolders:"Constellations",sectionRecent:"R\xE9centes",chipAll:"toutes",emptyRecent:"Rien pour l'instant \u2014 cr\xE9ez votre premi\xE8re note.",tabOverview:"Aper\xE7u",tabHubs:"P\xF4les",tabRecent:"R\xE9cents",sectionHubs:"P\xF4les majeurs",hint:"Glisser \u2014 orbite \xB7 molette \u2014 zoom \xB7 clic sur une \xE9toile \u2014 ouvrir la note",toolbarRebuild:"Reconstruire le graphe",toolbarReset:"R\xE9initialiser la vue",toolbarDashboard:"Tableau de bord",actionMakeCenter:"D\xE9finir comme centre du syst\xE8me",actionResetCenter:"R\xE9initialiser le noyau galactique",settingLanguage:"Langue",settingLanguageDesc:"Langue de l'interface. \xAB Auto \xBB suit la langue d'Obsidian.",languageAuto:"Auto",settingCoreTheme:"C\u0153ur cosmique",settingCoreThemeDesc:"Style visuel du trou noir central et du disque d'accr\xE9tion.",themeGargantua:"Gargantua (Ambre)",themePulsar:"Pulsar (Cyan)",themeSingularity:"Singularit\xE9 (Ultraviolet)",settingName:"Nom pour le salut",settingNameDesc:"Affich\xE9 comme \xAB Bonsoir, \u2026 \xBB. Laissez vide pour n'afficher que le salut.",settingNamePlaceholder:"Emir",settingDashboard:"Tableau de bord",settingDashboardDesc:"Panneau avec salut, statistiques et notes r\xE9centes.",settingLabels:"Libell\xE9s des notes",settingLabelsDesc:"Afficher les titres des notes les plus connect\xE9es dans l'espace.",settingBloom:"\xC9clat (bloom)",settingBloomDesc:"Intensit\xE9 du halo autour des \xE9toiles et du disque.",settingDisk:"Vitesse du disque",settingDiskDesc:"Vitesse de rotation du disque d'accr\xE9tion.",settingStars:"Taille des \xE9toiles",settingStarsDesc:"\xC9chelle des points de notes.",settingOrbit:"Rotation de la galaxie",settingOrbitDesc:"0 fige le nuage de notes.",settingMaxNodes:"Notes maximum",settingMaxNodesDesc:"Combien de notes parmi les plus connect\xE9es afficher en 3D.",settingTransition:"Animation d'ouverture",settingTransitionDesc:"La note spirale vers l'horizon \xE0 l'ouverture du fichier.",settingQuasar:"Jets de quasar",settingQuasarDesc:"La note la plus reli\xE9e alimente les jets au-dessus du trou noir.",settingActivity:"Notes r\xE9centes plus proches",settingActivityDesc:"Les notes modifi\xE9es r\xE9cemment se placent pr\xE8s du disque, les anciennes d\xE9rivent vers l'ext\xE9rieur.",settingAdaptive:"Qualit\xE9 adaptative",settingAdaptiveDesc:"R\xE9duit automatiquement l'\xE9clat et les d\xE9tails quand les images chutent.",settingIncludeTags:"Inclure les \xE9tiquettes comme \xE9toiles",settingIncludeTagsDesc:"Afficher les \xE9tiquettes populaires sous forme d'\xE9toiles lumineuses.",settingOrbitalMotion:"Mouvement orbital k\xE9pl\xE9rien",settingOrbitalMotionDesc:"Les plan\xE8tes int\xE9rieures orbitent plus vite selon les lois de Kepler.",settingPulses:"Impulsions lumineuses des liens",settingPulsesDesc:"Animer des photons lumineux voyageant entre les notes connect\xE9es.",bodyStar:"\xC9toile",bodyGasGiant:"G\xE9ante gazeuse",bodyPlanet:"Plan\xE8te",bodyAsteroid:"Ast\xE9ro\xEFde",contextLost:"Contexte 3D perdu \u2014 restauration de la vue\u2026",quoteTitle:"Sagesse du jour",quoteNext:"Citation suivante",quoteCopied:"Copi\xE9 dans le presse-papiers",quoteCatAll:"Tout",quoteCatQuranSunnah:"Coran & Sunna",quoteCatBible:"\xC9critures",quoteCatScience:"Science & Esprit",quoteCatVault:"Mes notes",quoteEmptyVault:"Aucune citation trouv\xE9e dans les notes (ajoutez-en dans 'Citations.md' ou avec #quote)",whenJustNow:"\xE0 l'instant",whenMinutes:n=>`${n} min`,whenHours:n=>`${n} h`,whenDays:n=>`${n} j`,whenMonths:n=>`${n} mois`,filterTitle:"Filters",filterReset:"Reset filters",filterAll:"All",filterFolders:"Folders",filterTags:"Tags",filterTypes:"Types",filterMode:"Filter mode",filterModeInclude:"Show only selected",filterModeExclude:"Hide selected",filterByFolder:"Folder",filterByTag:"Tag",filterByType:"Celestial type",filterModeDesc:"Include shows only chosen categories; Exclude hides them.",filterSearchPlaceholder:"Search notes\u2026",filterOrphans:"Hide unlinked",menuOpen:"Open note",menuOpenNewTab:"Open in new tab",menuLocalGraph:"Local graph",menuCopyLink:"Copy link",menuCopyPath:"Copy path",localGraphLabel:"Local graph",localGraphDepth:"Depth",localGraphExit:"Whole graph",changelogTitle:"What\u2019s new",changelogClose:"Close",changelogVersion:"Version",changelogItems:["New cosmic companions around the core: an orbiting companion star, a debris ring and drifting nebulae","New setting \u201CCore companions\u201D to show or hide them"],settingsGroupGeneral:"General",settingsGroupAppearance:"Appearance",settingsGroupMotion:"Motion & effects",settingsGroupFilters:"Filters",settingColorMode:"Note color scheme",settingColorModeDesc:"How note colors are chosen: by folder, by celestial type, by recency or monochrome.",colorModeFolder:"Folder",colorModeCelestial:"Celestial type",colorModeRecency:"Recency",colorModeMonochrome:"Monochrome",settingLinkOpacity:"Link brightness",settingLinkOpacityDesc:"Opacity of the lines between linked notes.",settingLabelCount:"Label count",settingLabelCountDesc:"How many note titles to show in space (0 hides all).",settingStarDensity:"Background stars",settingStarDensityDesc:"Density of the distant starfield around the galaxy.",settingPulseSpeed:"Pulse speed",settingPulseSpeedDesc:"How fast light pulses travel along links.",settingCameraFov:"Camera field of view",settingCameraFovDesc:"Wider values show more of the galaxy; lower values feel closer.",settingTransitionDuration:"Open-note animation speed",settingTransitionDurationDesc:"Duration of the spiral into the horizon when a note opens.",settingAutoRotate:"Auto-rotate camera",settingAutoRotateDesc:"Slowly orbit the camera around the galaxy when idle.",settingAutoRotateSpeed:"Auto-rotate speed",settingAutoRotateSpeedDesc:"Rotation speed when auto-rotate is on.",settingCoreTilt:"Core tilt",settingCoreTiltDesc:"Tilt of the black hole and accretion disk. 0 = flat, 1 = default.",settingCoreExtras:"Core companions",settingCoreExtrasDesc:"Companion star, debris ring and nebulae around the black hole.",settingBloomRadius:"Glow spread",settingBloomRadiusDesc:"How far the bloom halo spreads from bright objects.",settingDashboardPosition:"Dashboard position",settingDashboardPositionDesc:"Which side of the graph the dashboard panel opens on.",positionLeft:"Left",positionRight:"Right",settingFilterPanel:"Filter panel",settingFilterPanelDesc:"Show the folder/tag/type filter panel on the graph view.",resetSettings:"Reset settings",resetSettingsDesc:"Restore every Note Galaxy setting to its default value.",noteCount:n=>`${n} note${n>1?"s":""}`,linkCount:n=>`${n} lien${n>1?"s":""}`},$h=pv;var mv={locale:"it-IT",ribbonOpen:"Note Galaxy: apri il grafo 3D",commandOpen:"Apri grafo 3D",commandOpenDashboard:"Apri dashboard galassia",commandRebuild:"Ricostruisci grafo 3D",viewTitle:"Note Galaxy",dashboardTitle:"Dashboard Galassia",greetingMorning:"Buongiorno",greetingDay:"Buon pomeriggio",greetingEvening:"Buonasera",greetingNight:"Buonanotte",eyebrow:"NOTE GALAXY",statNotes:"note",statProjects:"progetti",statLinks:"collegamenti",statTags:"tag",sectionFolders:"Costellazioni",sectionRecent:"Recenti",chipAll:"tutte",emptyRecent:"Ancora nulla \u2014 crea la tua prima nota.",tabOverview:"Panoramica",tabHubs:"Hub",tabRecent:"Recenti",sectionHubs:"Hub principali",hint:"Trascina \u2014 orbita \xB7 rotella \u2014 zoom \xB7 clic su una stella \u2014 apri la nota",toolbarRebuild:"Ricostruisci grafo",toolbarReset:"Reimposta vista",toolbarDashboard:"Dashboard",actionMakeCenter:"Imposta come centro del sistema",actionResetCenter:"Ripristina nucleo galattico",settingLanguage:"Lingua",settingLanguageDesc:"Lingua dell'interfaccia. \xABAuto\xBB segue la lingua di Obsidian.",languageAuto:"Auto",settingCoreTheme:"Nucleo cosmico",settingCoreThemeDesc:"Stile visivo del buco nero centrale e del disco di accrescimento.",themeGargantua:"Gargantua (Ambra)",themePulsar:"Pulsar (Ciano)",themeSingularity:"Singolarit\xE0 (Ultravioletto)",settingName:"Nome per il saluto",settingNameDesc:"Mostrato come \xABBuonasera, \u2026\xBB. Lascia vuoto per mostrare solo il saluto.",settingNamePlaceholder:"Emir",settingDashboard:"Dashboard",settingDashboardDesc:"Pannello con saluto, statistiche e note recenti.",settingLabels:"Nomi delle note",settingLabelsDesc:"Mostra i titoli delle note pi\xF9 collegate nello spazio.",settingBloom:"Bagliore (bloom)",settingBloomDesc:"Intensit\xE0 dell'alone attorno a stelle e disco.",settingDisk:"Velocit\xE0 del disco",settingDiskDesc:"Quanto velocemente ruota il disco di accrescimento.",settingStars:"Dimensione stelle",settingStarsDesc:"Scala dei punti delle note.",settingOrbit:"Rotazione della galassia",settingOrbitDesc:"0 mantiene ferma la nuvola di note.",settingMaxNodes:"Note massime",settingMaxNodesDesc:"Quante delle note pi\xF9 collegate mostrare in 3D.",settingTransition:"Animazione di apertura",settingTransitionDesc:"La nota spirale verso l'orizzonte mentre il file si apre.",settingQuasar:"Getti del quasar",settingQuasarDesc:"La nota pi\xF9 collegata alimenta i getti sopra il buco nero.",settingActivity:"Note recenti pi\xF9 vicine",settingActivityDesc:"Le note modificate di recente si avvicinano al disco, le altre derivano verso l'esterno.",settingAdaptive:"Qualit\xE0 adaptativa",settingAdaptiveDesc:"Riduce automaticamente bagliore e dettagli quando i frame calano.",settingIncludeTags:"Includi tag come stelle",settingIncludeTagsDesc:"Rappresenta i tag popolari come stelle brillanti che attraggono le note.",settingOrbitalMotion:"Moto orbitale kepleriano",settingOrbitalMotionDesc:"I pianeti interni orbitano pi\xF9 velocemente secondo le leggi di Keplero.",settingPulses:"Impulsi luminosi sui collegamenti",settingPulsesDesc:"Anima fotoni luminosi che viaggiano tra le note collegate.",bodyStar:"Stella",bodyGasGiant:"Gigante gassoso",bodyPlanet:"Pianeta",bodyAsteroid:"Asteroide",contextLost:"Contesto 3D perso \u2014 ripristino della vista\u2026",quoteTitle:"Saggezza del giorno",quoteNext:"Prossima citazione",quoteCopied:"Copiato negli appunti",quoteCatAll:"Tutto",quoteCatQuranSunnah:"Corano e Sunna",quoteCatBible:"Scritture",quoteCatScience:"Scienza e mente",quoteCatVault:"Le mie note",quoteEmptyVault:"Nessuna citazione trovata nelle note (aggiungile a 'Citazioni.md' o con #quote)",whenJustNow:"adesso",whenMinutes:n=>`${n} min`,whenHours:n=>`${n} h`,whenDays:n=>`${n} g`,whenMonths:n=>`${n} mesi`,filterTitle:"Filters",filterReset:"Reset filters",filterAll:"All",filterFolders:"Folders",filterTags:"Tags",filterTypes:"Types",filterMode:"Filter mode",filterModeInclude:"Show only selected",filterModeExclude:"Hide selected",filterByFolder:"Folder",filterByTag:"Tag",filterByType:"Celestial type",filterModeDesc:"Include shows only chosen categories; Exclude hides them.",filterSearchPlaceholder:"Search notes\u2026",filterOrphans:"Hide unlinked",menuOpen:"Open note",menuOpenNewTab:"Open in new tab",menuLocalGraph:"Local graph",menuCopyLink:"Copy link",menuCopyPath:"Copy path",localGraphLabel:"Local graph",localGraphDepth:"Depth",localGraphExit:"Whole graph",changelogTitle:"What\u2019s new",changelogClose:"Close",changelogVersion:"Version",changelogItems:["New cosmic companions around the core: an orbiting companion star, a debris ring and drifting nebulae","New setting \u201CCore companions\u201D to show or hide them"],settingsGroupGeneral:"General",settingsGroupAppearance:"Appearance",settingsGroupMotion:"Motion & effects",settingsGroupFilters:"Filters",settingColorMode:"Note color scheme",settingColorModeDesc:"How note colors are chosen: by folder, by celestial type, by recency or monochrome.",colorModeFolder:"Folder",colorModeCelestial:"Celestial type",colorModeRecency:"Recency",colorModeMonochrome:"Monochrome",settingLinkOpacity:"Link brightness",settingLinkOpacityDesc:"Opacity of the lines between linked notes.",settingLabelCount:"Label count",settingLabelCountDesc:"How many note titles to show in space (0 hides all).",settingStarDensity:"Background stars",settingStarDensityDesc:"Density of the distant starfield around the galaxy.",settingPulseSpeed:"Pulse speed",settingPulseSpeedDesc:"How fast light pulses travel along links.",settingCameraFov:"Camera field of view",settingCameraFovDesc:"Wider values show more of the galaxy; lower values feel closer.",settingTransitionDuration:"Open-note animation speed",settingTransitionDurationDesc:"Duration of the spiral into the horizon when a note opens.",settingAutoRotate:"Auto-rotate camera",settingAutoRotateDesc:"Slowly orbit the camera around the galaxy when idle.",settingAutoRotateSpeed:"Auto-rotate speed",settingAutoRotateSpeedDesc:"Rotation speed when auto-rotate is on.",settingCoreTilt:"Core tilt",settingCoreTiltDesc:"Tilt of the black hole and accretion disk. 0 = flat, 1 = default.",settingCoreExtras:"Core companions",settingCoreExtrasDesc:"Companion star, debris ring and nebulae around the black hole.",settingBloomRadius:"Glow spread",settingBloomRadiusDesc:"How far the bloom halo spreads from bright objects.",settingDashboardPosition:"Dashboard position",settingDashboardPositionDesc:"Which side of the graph the dashboard panel opens on.",positionLeft:"Left",positionRight:"Right",settingFilterPanel:"Filter panel",settingFilterPanelDesc:"Show the folder/tag/type filter panel on the graph view.",resetSettings:"Reset settings",resetSettingsDesc:"Restore every Note Galaxy setting to its default value.",noteCount:n=>`${n} ${n===1?"nota":"note"}`,linkCount:n=>`${n} ${n===1?"collegamento":"collegamenti"}`},Zh=mv;var gv={locale:"pt-BR",ribbonOpen:"Note Galaxy: abrir o grafo 3D",commandOpen:"Abrir grafo 3D",commandOpenDashboard:"Abrir painel da gal\xE1xia",commandRebuild:"Reconstruir grafo 3D",viewTitle:"Note Galaxy",dashboardTitle:"Painel da Gal\xE1xia",greetingMorning:"Bom dia",greetingDay:"Boa tarde",greetingEvening:"Boa noite",greetingNight:"Boa noite",eyebrow:"NOTE GALAXY",statNotes:"notas",statProjects:"projetos",statLinks:"conex\xF5es",statTags:"tags",sectionFolders:"Constela\xE7\xF5es",sectionRecent:"Recentes",chipAll:"todas",emptyRecent:"Nada por aqui ainda \u2014 crie sua primeira nota.",tabOverview:"Vis\xE3o geral",tabHubs:"Conex\xF5es",tabRecent:"Recentes",sectionHubs:"Principais conex\xF5es",hint:"Arraste \u2014 \xF3rbita \xB7 rolagem \u2014 zoom \xB7 clique numa estrela \u2014 abrir nota",toolbarRebuild:"Reconstruir grafo",toolbarReset:"Redefinir vis\xE3o",toolbarDashboard:"Painel",actionMakeCenter:"Definir como centro do sistema",actionResetCenter:"Redefinir n\xFAcleo gal\xE1ctico",settingLanguage:"Idioma",settingLanguageDesc:"Idioma da interface. \xABAuto\xBB segue o idioma do Obsidian.",languageAuto:"Auto",settingCoreTheme:"N\xFAcleo c\xF3smico",settingCoreThemeDesc:"Estilo visual do buraco negro central e do disco de acre\xE7\xE3o.",themeGargantua:"Garg\xE2ntua (\xC2mbar)",themePulsar:"Pulsar (Ciano)",themeSingularity:"Singularidade (Ultravioleta)",settingName:"Nome para a sauda\xE7\xE3o",settingNameDesc:"Exibido como \xABBoa noite, \u2026\xBB. Deixe vazio para mostrar apenas a sauda\xE7\xE3o.",settingNamePlaceholder:"Emir",settingDashboard:"Painel",settingDashboardDesc:"Painel com sauda\xE7\xE3o, estat\xEDsticas e notas recentes.",settingLabels:"Nomes das notas",settingLabelsDesc:"Mostrar os t\xEDtulos das notas mais conectadas no espa\xE7o.",settingBloom:"Brilho (bloom)",settingBloomDesc:"Intensidade do halo ao redor das estrelas e do disco.",settingDisk:"Velocidade do disco",settingDiskDesc:"Qu\xE3o r\xE1pido o disco de acre\xE7\xE3o gira.",settingStars:"Tamanho das estrelas",settingStarsDesc:"Escala dos pontos das notas.",settingOrbit:"Rota\xE7\xE3o da gal\xE1xia",settingOrbitDesc:"0 mant\xE9m a nuvem de notas parada.",settingMaxNodes:"M\xE1ximo de notas",settingMaxNodesDesc:"Quantas das notas mais conectadas mostrar em 3D.",settingTransition:"Anima\xE7\xE3o de abertura",settingTransitionDesc:"A nota espirala para o horizonte enquanto o arquivo abre.",settingQuasar:"Jatos de quasar",settingQuasarDesc:"A nota mais conectada alimenta os jatos acima do buraco negro.",settingActivity:"Notas recentes mais pr\xF3ximas",settingActivityDesc:"Notas editadas h\xE1 pouco ficam perto do disco; as antigas derivam para fora.",settingAdaptive:"Qualidade adaptativa",settingAdaptiveDesc:"Reduz brilho e detalhe automaticamente quando os quadros caem.",settingIncludeTags:"Incluir tags como estrelas",settingIncludeTagsDesc:"Renderizar tags populares como estrelas brilhantes atraindo notas.",settingOrbitalMotion:"Movimento orbital kepleriano",settingOrbitalMotionDesc:"Planetas internos orbitam mais r\xE1pido de acordo com as leis de Kepler.",settingPulses:"Pulsos de luz nas conex\xF5es",settingPulsesDesc:"Animar f\xF3tons luminosos viajando entre notas conectadas.",bodyStar:"Estrela",bodyGasGiant:"Gigante gasoso",bodyPlanet:"Planeta",bodyAsteroid:"Asteroide",contextLost:"Contexto 3D perdido \u2014 restaurando a visualiza\xE7\xE3o\u2026",quoteTitle:"Sabedoria do dia",quoteNext:"Pr\xF3xima cita\xE7\xE3o",quoteCopied:"Copiado para a \xE1rea de transfer\xEAncia",quoteCatAll:"Tudo",quoteCatQuranSunnah:"Alcor\xE3o e Sunnah",quoteCatBible:"Escrituras",quoteCatScience:"Ci\xEAncia e mente",quoteCatVault:"Minhas notas",quoteEmptyVault:"Nenhuma cita\xE7\xE3o encontrada nas notas (adicione em 'Cita\xE7\xF5es.md' ou com #quote)",whenJustNow:"agora mesmo",whenMinutes:n=>`${n} min`,whenHours:n=>`${n} h`,whenDays:n=>`${n} d`,whenMonths:n=>`${n} ${n===1?"m\xEAs":"meses"}`,filterTitle:"Filters",filterReset:"Reset filters",filterAll:"All",filterFolders:"Folders",filterTags:"Tags",filterTypes:"Types",filterMode:"Filter mode",filterModeInclude:"Show only selected",filterModeExclude:"Hide selected",filterByFolder:"Folder",filterByTag:"Tag",filterByType:"Celestial type",filterModeDesc:"Include shows only chosen categories; Exclude hides them.",filterSearchPlaceholder:"Search notes\u2026",filterOrphans:"Hide unlinked",menuOpen:"Open note",menuOpenNewTab:"Open in new tab",menuLocalGraph:"Local graph",menuCopyLink:"Copy link",menuCopyPath:"Copy path",localGraphLabel:"Local graph",localGraphDepth:"Depth",localGraphExit:"Whole graph",changelogTitle:"What\u2019s new",changelogClose:"Close",changelogVersion:"Version",changelogItems:["New cosmic companions around the core: an orbiting companion star, a debris ring and drifting nebulae","New setting \u201CCore companions\u201D to show or hide them"],settingsGroupGeneral:"General",settingsGroupAppearance:"Appearance",settingsGroupMotion:"Motion & effects",settingsGroupFilters:"Filters",settingColorMode:"Note color scheme",settingColorModeDesc:"How note colors are chosen: by folder, by celestial type, by recency or monochrome.",colorModeFolder:"Folder",colorModeCelestial:"Celestial type",colorModeRecency:"Recency",colorModeMonochrome:"Monochrome",settingLinkOpacity:"Link brightness",settingLinkOpacityDesc:"Opacity of the lines between linked notes.",settingLabelCount:"Label count",settingLabelCountDesc:"How many note titles to show in space (0 hides all).",settingStarDensity:"Background stars",settingStarDensityDesc:"Density of the distant starfield around the galaxy.",settingPulseSpeed:"Pulse speed",settingPulseSpeedDesc:"How fast light pulses travel along links.",settingCameraFov:"Camera field of view",settingCameraFovDesc:"Wider values show more of the galaxy; lower values feel closer.",settingTransitionDuration:"Open-note animation speed",settingTransitionDurationDesc:"Duration of the spiral into the horizon when a note opens.",settingAutoRotate:"Auto-rotate camera",settingAutoRotateDesc:"Slowly orbit the camera around the galaxy when idle.",settingAutoRotateSpeed:"Auto-rotate speed",settingAutoRotateSpeedDesc:"Rotation speed when auto-rotate is on.",settingCoreTilt:"Core tilt",settingCoreTiltDesc:"Tilt of the black hole and accretion disk. 0 = flat, 1 = default.",settingCoreExtras:"Core companions",settingCoreExtrasDesc:"Companion star, debris ring and nebulae around the black hole.",settingBloomRadius:"Glow spread",settingBloomRadiusDesc:"How far the bloom halo spreads from bright objects.",settingDashboardPosition:"Dashboard position",settingDashboardPositionDesc:"Which side of the graph the dashboard panel opens on.",positionLeft:"Left",positionRight:"Right",settingFilterPanel:"Filter panel",settingFilterPanelDesc:"Show the folder/tag/type filter panel on the graph view.",resetSettings:"Reset settings",resetSettingsDesc:"Restore every Note Galaxy setting to its default value.",noteCount:n=>`${n} ${n===1?"nota":"notas"}`,linkCount:n=>`${n} ${n===1?"conex\xE3o":"conex\xF5es"}`},jh=gv;function Jh(n,e,t,i){let s=n%10,r=n%100;return n===1?`${n} ${e}`:s>=2&&s<=4&&(r<12||r>14)?`${n} ${t}`:`${n} ${i}`}var vv={locale:"pl-PL",ribbonOpen:"Note Galaxy: otw\xF3rz graf 3D",commandOpen:"Otw\xF3rz graf 3D",commandOpenDashboard:"Otw\xF3rz panel galaktyki",commandRebuild:"Przebuduj graf 3D",viewTitle:"Note Galaxy",dashboardTitle:"Panel Galaktyki",greetingMorning:"Dzie\u0144 dobry",greetingDay:"Dzie\u0144 dobry",greetingEvening:"Dobry wiecz\xF3r",greetingNight:"Dobrej nocy",eyebrow:"NOTE GALAXY",statNotes:"notatki",statProjects:"projekty",statLinks:"po\u0142\u0105czenia",statTags:"tagi",sectionFolders:"Konstelacje",sectionRecent:"Ostatnie",chipAll:"wszystkie",emptyRecent:"Jeszcze nic tu nie ma \u2014 utw\xF3rz pierwsz\u0105 notatk\u0119.",tabOverview:"Przegl\u0105d",tabHubs:"W\u0119z\u0142y",tabRecent:"Ostatnie",sectionHubs:"G\u0142\xF3wne w\u0119z\u0142y",hint:"Przeci\u0105gnij \u2014 orbita \xB7 k\xF3\u0142ko \u2014 zoom \xB7 kliknij gwiazd\u0119 \u2014 otw\xF3rz notatk\u0119",toolbarRebuild:"Przebuduj graf",toolbarReset:"Przywr\xF3\u0107 widok",toolbarDashboard:"Panel",actionMakeCenter:"Ustaw jako centrum uk\u0142adu",actionResetCenter:"Zresetuj j\u0105dro galaktyki",settingLanguage:"J\u0119zyk",settingLanguageDesc:"J\u0119zyk interfejsu. \u201EAuto\u201D pod\u0105\u017Ca za j\u0119zykiem Obsidiana.",languageAuto:"Auto",settingCoreTheme:"Kosmiczne j\u0105dro",settingCoreThemeDesc:"Styl wizualny centralnej czarnej dziury i dysku akrecyjnego.",themeGargantua:"Gargantua (Bursztyn)",themePulsar:"Pulsar (Cyjan)",themeSingularity:"Osobliwo\u015B\u0107 (Ultrafiolet)",settingName:"Imi\u0119 do powitania",settingNameDesc:"Wy\u015Bwietlane jako \u201EDobry wiecz\xF3r, \u2026\u201D. Puste \u2014 tylko powitanie.",settingNamePlaceholder:"Emir",settingDashboard:"Panel",settingDashboardDesc:"Panel z powitaniem, statystykami i ostatnimi notatkami.",settingLabels:"Nazwy notatek",settingLabelsDesc:"Pokazuj tytu\u0142y najlepiej po\u0142\u0105czonych notatek w przestrzeni.",settingBloom:"Po\u015Bwiata (bloom)",settingBloomDesc:"Si\u0142a aureoli wok\xF3\u0142 gwiazd i dysku.",settingDisk:"Pr\u0119dko\u015B\u0107 dysku",settingDiskDesc:"Jak szybko wiruje dysk akrecyjny.",settingStars:"Rozmiar gwiazd",settingStarsDesc:"Skala kropek notatek.",settingOrbit:"Obr\xF3t galaktyki",settingOrbitDesc:"0 zatrzymuje chmur\u0119 notatek.",settingMaxNodes:"Maksymalnie notatek",settingMaxNodesDesc:"Ile najlepiej po\u0142\u0105czonych notatek pokazywa\u0107 w 3D.",settingTransition:"Animacja otwarcia",settingTransitionDesc:"Notatka spiralnie wpada do horyzontu podczas otwierania pliku.",settingQuasar:"D\u017Cety kwazara",settingQuasarDesc:"D\u017Cety nad czarn\u0105 dziur\u0105 nap\u0119dza najbardziej po\u0142\u0105czona notatka.",settingActivity:"\u015Awie\u017Ce notatki bli\u017Cej \u015Brodka",settingActivityDesc:"Ostatnio edytowane notatki trafiaj\u0105 bli\u017Cej dysku, stare dryfuj\u0105 na zewn\u0105trz.",settingAdaptive:"Jako\u015B\u0107 adaptacyjna",settingAdaptiveDesc:"Automatycznie obni\u017Ca po\u015Bwiat\u0119 i detale, gdy spada liczba klatek.",settingIncludeTags:"Uwzgl\u0119dnij tagi jako gwiazdy",settingIncludeTagsDesc:"Wy\u015Bwietlaj popularne tagi jako \u015Bwiec\u0105ce gwiazdy przyci\u0105gaj\u0105ce notatki.",settingOrbitalMotion:"Ruch orbitalny Keplera",settingOrbitalMotionDesc:"Planety wewn\u0119trzne kr\u0105\u017C\u0105 szybciej zgodnie z prawami Keplera.",settingPulses:"Impulsy \u015Bwietlne na \u0142\u0105czach",settingPulsesDesc:"Animuj fotony w\u0119druj\u0105ce mi\u0119dzy po\u0142\u0105czonymi notatkami.",bodyStar:"Gwiazda",bodyGasGiant:"Gazowy olbrzym",bodyPlanet:"Planeta",bodyAsteroid:"Asteroida",contextLost:"Utracono kontekst 3D \u2014 przywracam widok\u2026",quoteTitle:"M\u0105dro\u015B\u0107 dnia",quoteNext:"Kolejny cytat",quoteCopied:"Skopiowano do schowka",quoteCatAll:"Wszystko",quoteCatQuranSunnah:"Koran i Sunna",quoteCatBible:"Pismo",quoteCatScience:"Nauka i rozum",quoteCatVault:"Moje notatki",quoteEmptyVault:"Brak cytat\xF3w w notatkach (dodaj je w 'Cytaty.md' lub z tagiem #quote)",whenJustNow:"przed chwil\u0105",whenMinutes:n=>`${n} min`,whenHours:n=>`${n} godz.`,whenDays:n=>`${n} dn.`,whenMonths:n=>`${n} mies.`,filterTitle:"Filters",filterReset:"Reset filters",filterAll:"All",filterFolders:"Folders",filterTags:"Tags",filterTypes:"Types",filterMode:"Filter mode",filterModeInclude:"Show only selected",filterModeExclude:"Hide selected",filterByFolder:"Folder",filterByTag:"Tag",filterByType:"Celestial type",filterModeDesc:"Include shows only chosen categories; Exclude hides them.",filterSearchPlaceholder:"Search notes\u2026",filterOrphans:"Hide unlinked",menuOpen:"Open note",menuOpenNewTab:"Open in new tab",menuLocalGraph:"Local graph",menuCopyLink:"Copy link",menuCopyPath:"Copy path",localGraphLabel:"Local graph",localGraphDepth:"Depth",localGraphExit:"Whole graph",changelogTitle:"What\u2019s new",changelogClose:"Close",changelogVersion:"Version",changelogItems:["New cosmic companions around the core: an orbiting companion star, a debris ring and drifting nebulae","New setting \u201CCore companions\u201D to show or hide them"],settingsGroupGeneral:"General",settingsGroupAppearance:"Appearance",settingsGroupMotion:"Motion & effects",settingsGroupFilters:"Filters",settingColorMode:"Note color scheme",settingColorModeDesc:"How note colors are chosen: by folder, by celestial type, by recency or monochrome.",colorModeFolder:"Folder",colorModeCelestial:"Celestial type",colorModeRecency:"Recency",colorModeMonochrome:"Monochrome",settingLinkOpacity:"Link brightness",settingLinkOpacityDesc:"Opacity of the lines between linked notes.",settingLabelCount:"Label count",settingLabelCountDesc:"How many note titles to show in space (0 hides all).",settingStarDensity:"Background stars",settingStarDensityDesc:"Density of the distant starfield around the galaxy.",settingPulseSpeed:"Pulse speed",settingPulseSpeedDesc:"How fast light pulses travel along links.",settingCameraFov:"Camera field of view",settingCameraFovDesc:"Wider values show more of the galaxy; lower values feel closer.",settingTransitionDuration:"Open-note animation speed",settingTransitionDurationDesc:"Duration of the spiral into the horizon when a note opens.",settingAutoRotate:"Auto-rotate camera",settingAutoRotateDesc:"Slowly orbit the camera around the galaxy when idle.",settingAutoRotateSpeed:"Auto-rotate speed",settingAutoRotateSpeedDesc:"Rotation speed when auto-rotate is on.",settingCoreTilt:"Core tilt",settingCoreTiltDesc:"Tilt of the black hole and accretion disk. 0 = flat, 1 = default.",settingCoreExtras:"Core companions",settingCoreExtrasDesc:"Companion star, debris ring and nebulae around the black hole.",settingBloomRadius:"Glow spread",settingBloomRadiusDesc:"How far the bloom halo spreads from bright objects.",settingDashboardPosition:"Dashboard position",settingDashboardPositionDesc:"Which side of the graph the dashboard panel opens on.",positionLeft:"Left",positionRight:"Right",settingFilterPanel:"Filter panel",settingFilterPanelDesc:"Show the folder/tag/type filter panel on the graph view.",resetSettings:"Reset settings",resetSettingsDesc:"Restore every Note Galaxy setting to its default value.",noteCount:n=>Jh(n,"notatka","notatki","notatek"),linkCount:n=>Jh(n,"po\u0142\u0105czenie","po\u0142\u0105czenia","po\u0142\u0105cze\u0144")},Kh=vv;var yv={locale:"zh-CN",ribbonOpen:"Note Galaxy\uFF1A\u6253\u5F00 3D \u56FE\u8C31",commandOpen:"\u6253\u5F00 3D \u56FE\u8C31",commandOpenDashboard:"\u6253\u5F00\u661F\u7CFB\u4EEA\u8868\u76D8",commandRebuild:"\u91CD\u5EFA 3D \u56FE\u8C31",viewTitle:"Note Galaxy",dashboardTitle:"\u661F\u7CFB\u4EEA\u8868\u76D8",greetingMorning:"\u65E9\u4E0A\u597D",greetingDay:"\u4E0B\u5348\u597D",greetingEvening:"\u665A\u4E0A\u597D",greetingNight:"\u665A\u5B89",eyebrow:"NOTE GALAXY",statNotes:"\u7B14\u8BB0",statProjects:"\u9879\u76EE",statLinks:"\u94FE\u63A5",statTags:"\u6807\u7B7E",sectionFolders:"\u661F\u5EA7",sectionRecent:"\u6700\u8FD1",chipAll:"\u5168\u90E8",emptyRecent:"\u8FD9\u91CC\u8FD8\u7A7A\u7740\u2014\u2014\u521B\u5EFA\u4F60\u7684\u7B2C\u4E00\u6761\u7B14\u8BB0\u3002",tabOverview:"\u6982\u89C8",tabHubs:"\u6838\u5FC3",tabRecent:"\u6700\u8FD1",sectionHubs:"\u4E3B\u8981\u6838\u5FC3",hint:"\u62D6\u52A8\u2014\u2014\u73AF\u7ED5 \xB7 \u6EDA\u8F6E\u2014\u2014\u7F29\u653E \xB7 \u70B9\u51FB\u661F\u70B9\u2014\u2014\u6253\u5F00\u7B14\u8BB0",toolbarRebuild:"\u91CD\u5EFA\u56FE\u8C31",toolbarReset:"\u91CD\u7F6E\u89C6\u56FE",toolbarDashboard:"\u4EEA\u8868\u76D8",actionMakeCenter:"\u8BBE\u4E3A\u7CFB\u7EDF\u4E2D\u5FC3",actionResetCenter:"\u91CD\u7F6E\u94F6\u6CB3\u6838\u5FC3",settingLanguage:"\u8BED\u8A00",settingLanguageDesc:"\u754C\u9762\u8BED\u8A00\u3002\u300C\u81EA\u52A8\u300D\u8DDF\u968F Obsidian \u7684\u8BED\u8A00\u3002",languageAuto:"\u81EA\u52A8",settingCoreTheme:"\u5B87\u5B99\u6838\u5FC3",settingCoreThemeDesc:"\u4E2D\u5FC3\u9ED1\u6D1E\u4E0E\u5438\u79EF\u76D8\u7684\u89C6\u89C9\u98CE\u683C\u3002",themeGargantua:"\u5361\u5188\u56FE\u96C5\uFF08\u7425\u73C0\uFF09",themePulsar:"\u8109\u51B2\u661F\uFF08\u9752\u8272\uFF09",themeSingularity:"\u5947\u70B9\uFF08\u7D2B\u5916\uFF09",settingName:"\u95EE\u5019\u8BED\u4E2D\u7684\u540D\u5B57",settingNameDesc:"\u663E\u793A\u4E3A\u300C\u665A\u4E0A\u597D\uFF0C\u2026\u2026\u300D\u3002\u7559\u7A7A\u5219\u53EA\u663E\u793A\u95EE\u5019\u8BED\u3002",settingNamePlaceholder:"Emir",settingDashboard:"\u4EEA\u8868\u76D8",settingDashboardDesc:"\u5305\u542B\u95EE\u5019\u3001\u7EDF\u8BA1\u548C\u6700\u8FD1\u7B14\u8BB0\u7684\u9762\u677F\u3002",settingLabels:"\u7B14\u8BB0\u540D\u79F0",settingLabelsDesc:"\u5728\u7A7A\u95F4\u4E2D\u663E\u793A\u8FDE\u63A5\u6700\u591A\u7684\u7B14\u8BB0\u6807\u9898\u3002",settingBloom:"\u8F89\u5149\uFF08bloom\uFF09",settingBloomDesc:"\u661F\u661F\u548C\u5438\u79EF\u76D8\u5468\u56F4\u5149\u6655\u7684\u5F3A\u5EA6\u3002",settingDisk:"\u5438\u79EF\u76D8\u901F\u5EA6",settingDiskDesc:"\u5438\u79EF\u76D8\u65CB\u8F6C\u7684\u5FEB\u6162\u3002",settingStars:"\u661F\u70B9\u5927\u5C0F",settingStarsDesc:"\u7B14\u8BB0\u70B9\u7684\u7F29\u653E\u3002",settingOrbit:"\u661F\u7CFB\u65CB\u8F6C",settingOrbitDesc:"0 \u8868\u793A\u7B14\u8BB0\u4E91\u9759\u6B62\u4E0D\u52A8\u3002",settingMaxNodes:"\u6700\u5927\u7B14\u8BB0\u6570",settingMaxNodesDesc:"\u5728 3D \u4E2D\u663E\u793A\u591A\u5C11\u6761\u8FDE\u63A5\u6700\u591A\u7684\u7B14\u8BB0\u3002",settingTransition:"\u6253\u5F00\u7B14\u8BB0\u52A8\u753B",settingTransitionDesc:"\u6253\u5F00\u6587\u4EF6\u65F6,\u7B14\u8BB0\u6CBF\u87BA\u65CB\u5760\u5165\u4E8B\u4EF6\u89C6\u754C\u3002",settingQuasar:"\u7C7B\u661F\u4F53\u55B7\u6D41",settingQuasarDesc:"\u8FDE\u63A5\u6700\u591A\u7684\u7B14\u8BB0\u4E3A\u9ED1\u6D1E\u4E0A\u65B9\u7684\u55B7\u6D41\u4F9B\u80FD\u3002",settingActivity:"\u8FD1\u671F\u7B14\u8BB0\u66F4\u9760\u8FD1\u4E2D\u5FC3",settingActivityDesc:"\u6700\u8FD1\u7F16\u8F91\u7684\u7B14\u8BB0\u505C\u5728\u5438\u79EF\u76D8\u9644\u8FD1,\u4E45\u672A\u7F16\u8F91\u7684\u6F02\u5411\u5916\u5708\u3002",settingAdaptive:"\u81EA\u9002\u5E94\u753B\u8D28",settingAdaptiveDesc:"\u5E27\u7387\u4E0B\u964D\u65F6\u81EA\u52A8\u964D\u4F4E\u8F89\u5149\u4E0E\u7EC6\u8282\u3002",settingIncludeTags:"\u5C06\u6807\u7B7E\u663E\u793A\u4E3A\u6052\u661F",settingIncludeTagsDesc:"\u5C06\u70ED\u95E8\u6807\u7B7E\u6E32\u67D3\u4E3A\u5438\u5F15\u7B14\u8BB0\u7684\u53D1\u5149\u6052\u661F\u3002",settingOrbitalMotion:"\u5F00\u666E\u52D2\u8F68\u9053\u8FD0\u52A8",settingOrbitalMotionDesc:"\u5185\u4FA7\u884C\u661F\u6839\u636E\u5F00\u666E\u52D2\u5B9A\u5F8B\u6BD4\u5916\u4FA7\u884C\u661F\u516C\u8F6C\u66F4\u5FEB\u3002",settingPulses:"\u8FDE\u63A5\u5149\u8109\u51B2",settingPulsesDesc:"\u5728\u5173\u8054\u7B14\u8BB0\u4E4B\u95F4\u6D41\u52A8\u663E\u793A\u53D1\u5149\u5149\u5B50\u52A8\u753B\u3002",bodyStar:"\u6052\u661F",bodyGasGiant:"\u6C14\u6001\u5DE8\u884C\u661F",bodyPlanet:"\u884C\u661F",bodyAsteroid:"\u5C0F\u884C\u661F",contextLost:"3D \u4E0A\u4E0B\u6587\u5DF2\u4E22\u5931 \u2014 \u6B63\u5728\u6062\u590D\u89C6\u56FE\u2026",quoteTitle:"\u4ECA\u65E5\u7BB4\u8A00",quoteNext:"\u4E0B\u4E00\u53E5",quoteCopied:"\u5DF2\u590D\u5236\u5230\u526A\u8D34\u677F",quoteCatAll:"\u5168\u90E8",quoteCatQuranSunnah:"\u53E4\u5170\u7ECF\u4E0E\u5723\u8BAD",quoteCatBible:"\u7ECF\u6587",quoteCatScience:"\u79D1\u5B66\u4E0E\u63A2\u7D22",quoteCatVault:"\u6211\u7684\u7B14\u8BB0",quoteEmptyVault:"\u7B14\u8BB0\u4E2D\u6682\u65E0\u5F15\u7528\uFF08\u5728\u201CQuotes.md\u201D\u6216\u4F7F\u7528 #quote \u6807\u7B7E\u6DFB\u52A0\uFF09",whenJustNow:"\u521A\u521A",whenMinutes:n=>`${n} \u5206\u949F`,whenHours:n=>`${n} \u5C0F\u65F6`,whenDays:n=>`${n} \u5929`,whenMonths:n=>`${n} \u4E2A\u6708`,filterTitle:"Filters",filterReset:"Reset filters",filterAll:"All",filterFolders:"Folders",filterTags:"Tags",filterTypes:"Types",filterMode:"Filter mode",filterModeInclude:"Show only selected",filterModeExclude:"Hide selected",filterByFolder:"Folder",filterByTag:"Tag",filterByType:"Celestial type",filterModeDesc:"Include shows only chosen categories; Exclude hides them.",filterSearchPlaceholder:"Search notes\u2026",filterOrphans:"Hide unlinked",menuOpen:"Open note",menuOpenNewTab:"Open in new tab",menuLocalGraph:"Local graph",menuCopyLink:"Copy link",menuCopyPath:"Copy path",localGraphLabel:"Local graph",localGraphDepth:"Depth",localGraphExit:"Whole graph",changelogTitle:"What\u2019s new",changelogClose:"Close",changelogVersion:"Version",changelogItems:["New cosmic companions around the core: an orbiting companion star, a debris ring and drifting nebulae","New setting \u201CCore companions\u201D to show or hide them"],settingsGroupGeneral:"General",settingsGroupAppearance:"Appearance",settingsGroupMotion:"Motion & effects",settingsGroupFilters:"Filters",settingColorMode:"Note color scheme",settingColorModeDesc:"How note colors are chosen: by folder, by celestial type, by recency or monochrome.",colorModeFolder:"Folder",colorModeCelestial:"Celestial type",colorModeRecency:"Recency",colorModeMonochrome:"Monochrome",settingLinkOpacity:"Link brightness",settingLinkOpacityDesc:"Opacity of the lines between linked notes.",settingLabelCount:"Label count",settingLabelCountDesc:"How many note titles to show in space (0 hides all).",settingStarDensity:"Background stars",settingStarDensityDesc:"Density of the distant starfield around the galaxy.",settingPulseSpeed:"Pulse speed",settingPulseSpeedDesc:"How fast light pulses travel along links.",settingCameraFov:"Camera field of view",settingCameraFovDesc:"Wider values show more of the galaxy; lower values feel closer.",settingTransitionDuration:"Open-note animation speed",settingTransitionDurationDesc:"Duration of the spiral into the horizon when a note opens.",settingAutoRotate:"Auto-rotate camera",settingAutoRotateDesc:"Slowly orbit the camera around the galaxy when idle.",settingAutoRotateSpeed:"Auto-rotate speed",settingAutoRotateSpeedDesc:"Rotation speed when auto-rotate is on.",settingCoreTilt:"Core tilt",settingCoreTiltDesc:"Tilt of the black hole and accretion disk. 0 = flat, 1 = default.",settingCoreExtras:"Core companions",settingCoreExtrasDesc:"Companion star, debris ring and nebulae around the black hole.",settingBloomRadius:"Glow spread",settingBloomRadiusDesc:"How far the bloom halo spreads from bright objects.",settingDashboardPosition:"Dashboard position",settingDashboardPositionDesc:"Which side of the graph the dashboard panel opens on.",positionLeft:"Left",positionRight:"Right",settingFilterPanel:"Filter panel",settingFilterPanelDesc:"Show the folder/tag/type filter panel on the graph view.",resetSettings:"Reset settings",resetSettingsDesc:"Restore every Note Galaxy setting to its default value.",noteCount:n=>`${n} \u6761\u7B14\u8BB0`,linkCount:n=>`${n} \u6761\u94FE\u63A5`},Qh=yv;var _v={locale:"ja-JP",ribbonOpen:"Note Galaxy\uFF1A3D\u30B0\u30E9\u30D5\u3092\u958B\u304F",commandOpen:"3D\u30B0\u30E9\u30D5\u3092\u958B\u304F",commandOpenDashboard:"\u9280\u6CB3\u30C0\u30C3\u30B7\u30E5\u30DC\u30FC\u30C9\u3092\u958B\u304F",commandRebuild:"3D\u30B0\u30E9\u30D5\u3092\u518D\u69CB\u7BC9",viewTitle:"Note Galaxy",dashboardTitle:"\u9280\u6CB3\u30C0\u30C3\u30B7\u30E5\u30DC\u30FC\u30C9",greetingMorning:"\u304A\u306F\u3088\u3046\u3054\u3056\u3044\u307E\u3059",greetingDay:"\u3053\u3093\u306B\u3061\u306F",greetingEvening:"\u3053\u3093\u3070\u3093\u306F",greetingNight:"\u304A\u3084\u3059\u307F\u306A\u3055\u3044",eyebrow:"NOTE GALAXY",statNotes:"\u30CE\u30FC\u30C8",statProjects:"\u30D7\u30ED\u30B8\u30A7\u30AF\u30C8",statLinks:"\u30EA\u30F3\u30AF",statTags:"\u30BF\u30B0",sectionFolders:"\u661F\u5EA7",sectionRecent:"\u6700\u8FD1",chipAll:"\u3059\u3079\u3066",emptyRecent:"\u307E\u3060\u4F55\u3082\u3042\u308A\u307E\u305B\u3093 \u2014 \u6700\u521D\u306E\u30CE\u30FC\u30C8\u3092\u4F5C\u6210\u3057\u307E\u3057\u3087\u3046\u3002",tabOverview:"\u6982\u8981",tabHubs:"\u62E0\u70B9",tabRecent:"\u6700\u8FD1",sectionHubs:"\u4E3B\u8981\u306A\u62E0\u70B9",hint:"\u30C9\u30E9\u30C3\u30B0 \u2014 \u5468\u56DE \xB7 \u30DB\u30A4\u30FC\u30EB \u2014 \u30BA\u30FC\u30E0 \xB7 \u661F\u3092\u30AF\u30EA\u30C3\u30AF \u2014 \u30CE\u30FC\u30C8\u3092\u958B\u304F",toolbarRebuild:"\u30B0\u30E9\u30D5\u3092\u518D\u69CB\u7BC9",toolbarReset:"\u8996\u70B9\u3092\u30EA\u30BB\u30C3\u30C8",toolbarDashboard:"\u30C0\u30C3\u30B7\u30E5\u30DC\u30FC\u30C9",actionMakeCenter:"\u30B7\u30B9\u30C6\u30E0\u306E\u4E2D\u5FC3\u306B\u8A2D\u5B9A",actionResetCenter:"\u9280\u6CB3\u6838\u3092\u30EA\u30BB\u30C3\u30C8",settingLanguage:"\u8A00\u8A9E",settingLanguageDesc:"\u30A4\u30F3\u30BF\u30FC\u30D5\u30A7\u30FC\u30B9\u306E\u8A00\u8A9E\u3002\u300C\u81EA\u52D5\u300D\u306F Obsidian \u306E\u8A00\u8A9E\u306B\u5408\u308F\u305B\u307E\u3059\u3002",languageAuto:"\u81EA\u52D5",settingCoreTheme:"\u5B87\u5B99\u6838",settingCoreThemeDesc:"\u4E2D\u5FC3\u30D6\u30E9\u30C3\u30AF\u30DB\u30FC\u30EB\u3068\u964D\u7740\u5186\u76E4\u306E\u30D3\u30B8\u30E5\u30A2\u30EB\u30C6\u30FC\u30DE\u3002",themeGargantua:"\u30AC\u30EB\u30AC\u30F3\u30C1\u30E5\u30A2\uFF08\u7425\u73C0\uFF09",themePulsar:"\u30D1\u30EB\u30B5\u30FC\uFF08\u30B7\u30A2\u30F3\uFF09",themeSingularity:"\u7279\u7570\u70B9\uFF08\u7D2B\u5916\u7DDA\uFF09",settingName:"\u6328\u62F6\u306B\u4F7F\u3046\u540D\u524D",settingNameDesc:"\u300C\u3053\u3093\u3070\u3093\u306F\u3001\u2026\u300D\u306E\u3088\u3046\u306B\u8868\u793A\u3055\u308C\u307E\u3059\u3002\u7A7A\u6B04\u306A\u3089\u6328\u62F6\u306E\u307F\u3002",settingNamePlaceholder:"Emir",settingDashboard:"\u30C0\u30C3\u30B7\u30E5\u30DC\u30FC\u30C9",settingDashboardDesc:"\u6328\u62F6\u30FB\u7D71\u8A08\u30FB\u6700\u8FD1\u306E\u30CE\u30FC\u30C8\u3092\u8868\u793A\u3059\u308B\u30D1\u30CD\u30EB\u3002",settingLabels:"\u30CE\u30FC\u30C8\u306E\u30E9\u30D9\u30EB",settingLabelsDesc:"\u6700\u3082\u591A\u304F\u30EA\u30F3\u30AF\u3055\u308C\u305F\u30CE\u30FC\u30C8\u306E\u30BF\u30A4\u30C8\u30EB\u3092\u7A7A\u9593\u306B\u8868\u793A\u3057\u307E\u3059\u3002",settingBloom:"\u30B0\u30ED\u30FC\uFF08bloom\uFF09",settingBloomDesc:"\u661F\u3068\u5186\u76E4\u306E\u5468\u56F2\u306E\u5149\u306E\u5F37\u3055\u3002",settingDisk:"\u5186\u76E4\u306E\u901F\u5EA6",settingDiskDesc:"\u964D\u7740\u5186\u76E4\u304C\u56DE\u8EE2\u3059\u308B\u901F\u3055\u3002",settingStars:"\u661F\u306E\u30B5\u30A4\u30BA",settingStarsDesc:"\u30CE\u30FC\u30C8\u306E\u70B9\u306E\u5927\u304D\u3055\u3002",settingOrbit:"\u9280\u6CB3\u306E\u56DE\u8EE2",settingOrbitDesc:"0 \u306B\u3059\u308B\u3068\u30CE\u30FC\u30C8\u306E\u96F2\u304C\u9759\u6B62\u3057\u307E\u3059\u3002",settingMaxNodes:"\u6700\u5927\u30CE\u30FC\u30C8\u6570",settingMaxNodesDesc:"3D \u306B\u8868\u793A\u3059\u308B\u3001\u30EA\u30F3\u30AF\u306E\u591A\u3044\u30CE\u30FC\u30C8\u306E\u6570\u3002",settingTransition:"\u30CE\u30FC\u30C8\u3092\u958B\u304F\u30A2\u30CB\u30E1\u30FC\u30B7\u30E7\u30F3",settingTransitionDesc:"\u30D5\u30A1\u30A4\u30EB\u3092\u958B\u304F\u3068\u3001\u30CE\u30FC\u30C8\u304C\u6E26\u3092\u5DFB\u3044\u3066\u5730\u5E73\u3078\u843D\u3061\u307E\u3059\u3002",settingQuasar:"\u30AF\u30A7\u30FC\u30B5\u30FC\u306E\u30B8\u30A7\u30C3\u30C8",settingQuasarDesc:"\u6700\u3082\u30EA\u30F3\u30AF\u306E\u591A\u3044\u30CE\u30FC\u30C8\u304C\u3001\u30D6\u30E9\u30C3\u30AF\u30DB\u30FC\u30EB\u306E\u4E0A\u90E8\u306E\u30B8\u30A7\u30C3\u30C8\u3092\u8F1D\u304B\u305B\u307E\u3059\u3002",settingActivity:"\u6700\u8FD1\u66F4\u65B0\u3057\u305F\u30CE\u30FC\u30C8\u3092\u5185\u5074\u306B",settingActivityDesc:"\u6700\u8FD1\u66F4\u65B0\u3057\u305F\u30CE\u30FC\u30C8\u306F\u5186\u76E4\u306E\u8FD1\u304F\u3078\u3001\u53E4\u3044\u30CE\u30FC\u30C8\u306F\u5916\u5074\u3078\u6D41\u308C\u307E\u3059\u3002",settingAdaptive:"\u81EA\u52D5\u753B\u8CEA\u8ABF\u6574",settingAdaptiveDesc:"\u30D5\u30EC\u30FC\u30E0\u304C\u843D\u3061\u305F\u3068\u304D\u3001\u767A\u5149\u3068\u30C7\u30A3\u30C6\u30FC\u30EB\u3092\u81EA\u52D5\u3067\u6291\u3048\u307E\u3059\u3002",settingIncludeTags:"\u30BF\u30B0\u3092\u6052\u661F\u3068\u3057\u3066\u8868\u793A",settingIncludeTagsDesc:"\u4EBA\u6C17\u306E\u30BF\u30B0\u3092\u30CE\u30FC\u30C8\u3092\u5F15\u304D\u5BC4\u305B\u308B\u8F1D\u304F\u6052\u661F\u3068\u3057\u3066\u63CF\u753B\u3057\u307E\u3059\u3002",settingOrbitalMotion:"\u30B1\u30D7\u30E9\u30FC\u8ECC\u9053\u904B\u52D5",settingOrbitalMotionDesc:"\u30B1\u30D7\u30E9\u30FC\u306E\u6CD5\u5247\u306B\u5F93\u3044\u3001\u5185\u5074\u306E\u60D1\u661F\u307B\u3069\u901F\u304F\u516C\u8EE2\u3057\u307E\u3059\u3002",settingPulses:"\u30EA\u30F3\u30AF\u306E\u5149\u30D1\u30EB\u30B9",settingPulsesDesc:"\u63A5\u7D9A\u3055\u308C\u305F\u30CE\u30FC\u30C8\u9593\u3092\u5149\u5B50\u304C\u79FB\u52D5\u3059\u308B\u30A2\u30CB\u30E1\u30FC\u30B7\u30E7\u30F3\u3092\u8868\u793A\u3057\u307E\u3059\u3002",bodyStar:"\u6052\u661F",bodyGasGiant:"\u5DE8\u5927\u30AC\u30B9\u60D1\u661F",bodyPlanet:"\u60D1\u661F",bodyAsteroid:"\u5C0F\u60D1\u661F",contextLost:"3D \u30B3\u30F3\u30C6\u30AD\u30B9\u30C8\u304C\u5931\u308F\u308C\u307E\u3057\u305F \u2014 \u30D3\u30E5\u30FC\u3092\u5FA9\u5143\u4E2D\u2026",quoteTitle:"\u4ECA\u65E5\u306E\u540D\u8A00",quoteNext:"\u6B21\u306E\u540D\u8A00",quoteCopied:"\u30AF\u30EA\u30C3\u30D7\u30DC\u30FC\u30C9\u306B\u30B3\u30D4\u30FC\u3057\u307E\u3057\u305F",quoteCatAll:"\u3059\u3079\u3066",quoteCatQuranSunnah:"\u30B3\u30FC\u30E9\u30F3\u3068\u30B9\u30F3\u30CA",quoteCatBible:"\u8056\u66F8\u30FB\u683C\u8A00",quoteCatScience:"\u79D1\u5B66\u3068\u63A2\u6C42",quoteCatVault:"\u30DE\u30A4\u30CE\u30FC\u30C8",quoteEmptyVault:"\u30CE\u30FC\u30C8\u5185\u306B\u5F15\u7528\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\uFF08\u300CQuotes.md\u300D\u307E\u305F\u306F #quote \u30BF\u30B0\u3067\u8FFD\u52A0\uFF09",whenJustNow:"\u305F\u3063\u305F\u4ECA",whenMinutes:n=>`${n} \u5206`,whenHours:n=>`${n} \u6642\u9593`,whenDays:n=>`${n} \u65E5`,whenMonths:n=>`${n} \u304B\u6708`,filterTitle:"Filters",filterReset:"Reset filters",filterAll:"All",filterFolders:"Folders",filterTags:"Tags",filterTypes:"Types",filterMode:"Filter mode",filterModeInclude:"Show only selected",filterModeExclude:"Hide selected",filterByFolder:"Folder",filterByTag:"Tag",filterByType:"Celestial type",filterModeDesc:"Include shows only chosen categories; Exclude hides them.",filterSearchPlaceholder:"Search notes\u2026",filterOrphans:"Hide unlinked",menuOpen:"Open note",menuOpenNewTab:"Open in new tab",menuLocalGraph:"Local graph",menuCopyLink:"Copy link",menuCopyPath:"Copy path",localGraphLabel:"Local graph",localGraphDepth:"Depth",localGraphExit:"Whole graph",changelogTitle:"What\u2019s new",changelogClose:"Close",changelogVersion:"Version",changelogItems:["New cosmic companions around the core: an orbiting companion star, a debris ring and drifting nebulae","New setting \u201CCore companions\u201D to show or hide them"],settingsGroupGeneral:"General",settingsGroupAppearance:"Appearance",settingsGroupMotion:"Motion & effects",settingsGroupFilters:"Filters",settingColorMode:"Note color scheme",settingColorModeDesc:"How note colors are chosen: by folder, by celestial type, by recency or monochrome.",colorModeFolder:"Folder",colorModeCelestial:"Celestial type",colorModeRecency:"Recency",colorModeMonochrome:"Monochrome",settingLinkOpacity:"Link brightness",settingLinkOpacityDesc:"Opacity of the lines between linked notes.",settingLabelCount:"Label count",settingLabelCountDesc:"How many note titles to show in space (0 hides all).",settingStarDensity:"Background stars",settingStarDensityDesc:"Density of the distant starfield around the galaxy.",settingPulseSpeed:"Pulse speed",settingPulseSpeedDesc:"How fast light pulses travel along links.",settingCameraFov:"Camera field of view",settingCameraFovDesc:"Wider values show more of the galaxy; lower values feel closer.",settingTransitionDuration:"Open-note animation speed",settingTransitionDurationDesc:"Duration of the spiral into the horizon when a note opens.",settingAutoRotate:"Auto-rotate camera",settingAutoRotateDesc:"Slowly orbit the camera around the galaxy when idle.",settingAutoRotateSpeed:"Auto-rotate speed",settingAutoRotateSpeedDesc:"Rotation speed when auto-rotate is on.",settingCoreTilt:"Core tilt",settingCoreTiltDesc:"Tilt of the black hole and accretion disk. 0 = flat, 1 = default.",settingCoreExtras:"Core companions",settingCoreExtrasDesc:"Companion star, debris ring and nebulae around the black hole.",settingBloomRadius:"Glow spread",settingBloomRadiusDesc:"How far the bloom halo spreads from bright objects.",settingDashboardPosition:"Dashboard position",settingDashboardPositionDesc:"Which side of the graph the dashboard panel opens on.",positionLeft:"Left",positionRight:"Right",settingFilterPanel:"Filter panel",settingFilterPanelDesc:"Show the folder/tag/type filter panel on the graph view.",resetSettings:"Reset settings",resetSettingsDesc:"Restore every Note Galaxy setting to its default value.",noteCount:n=>`${n} \u4EF6\u306E\u30CE\u30FC\u30C8`,linkCount:n=>`${n} \u4EF6\u306E\u30EA\u30F3\u30AF`},eu=_v;var iu={en:Hh,ru:Vh,uk:qh,de:Xh,es:Yh,fr:$h,it:Zh,"pt-BR":jh,pl:Kh,"zh-CN":Qh,ja:eu},ro=[{code:"en",label:"English"},{code:"ru",label:"\u0420\u0443\u0441\u0441\u043A\u0438\u0439"},{code:"uk",label:"\u0423\u043A\u0440\u0430\u0457\u043D\u0441\u044C\u043A\u0430"},{code:"de",label:"Deutsch"},{code:"es",label:"Espa\xF1ol"},{code:"fr",label:"Fran\xE7ais"},{code:"it",label:"Italiano"},{code:"pt-BR",label:"Portugu\xEAs (Brasil)"},{code:"pl",label:"Polski"},{code:"zh-CN",label:"\u7B80\u4F53\u4E2D\u6587"},{code:"ja",label:"\u65E5\u672C\u8A9E"}],oo="en";function xv(n){return n in iu}function bv(n){let e=n.trim().toLowerCase().replace(/_/g,"-");if(!e)return null;if(xv(e))return e;for(let i of ro)if(i.code.toLowerCase()===e)return i.code;let t=e.split("-")[0];for(let i of ro)if(i.code.toLowerCase().split("-")[0]===t)return i.code;return null}function Mv(n){var t;if(n!=="auto")return n;let e="";try{e=(0,tu.getLanguage)()}catch{e=""}return!e&&typeof navigator!="undefined"&&(e=navigator.language||"en"),(t=bv(e))!=null?t:"en"}function ao(n){return oo=Mv(n),oo}function nu(){return oo}function Ue(){return iu[oo]}var su=[{id:"q-21-33",text:"\u0418 \u041E\u043D \u2014 \u0422\u043E\u0442, \u041A\u0442\u043E \u0441\u043E\u0442\u0432\u043E\u0440\u0438\u043B \u043D\u043E\u0447\u044C \u0438 \u0434\u0435\u043D\u044C, \u0441\u043E\u043B\u043D\u0446\u0435 \u0438 \u043B\u0443\u043D\u0443. \u0412\u0441\u0435 \u043F\u043B\u044B\u0432\u0443\u0442 \u043F\u043E \u043E\u0440\u0431\u0438\u0442\u0430\u043C.",source:"\u041A\u043E\u0440\u0430\u043D",category:"quran_sunnah",reference:"\u0421\u0443\u0440\u0430 \u0410\u043B\u044C-\u0410\u043D\u0431\u0438\u0439\u0430 (21:33)"},{id:"q-20-114",text:"\u0418 \u0433\u043E\u0432\u043E\u0440\u0438: \xAB\u0413\u043E\u0441\u043F\u043E\u0434\u0438! \u041F\u0440\u0438\u0443\u043C\u043D\u043E\u0436\u044C \u043C\u043D\u0435 \u0437\u043D\u0430\u043D\u0438\u0435\xBB.",source:"\u041A\u043E\u0440\u0430\u043D",category:"quran_sunnah",reference:"\u0421\u0443\u0440\u0430 \u0422\u0430 \u0425\u0430 (20:114)"},{id:"q-3-190",text:"\u0412\u043E\u0438\u0441\u0442\u0438\u043D\u0443, \u0432 \u0441\u043E\u0442\u0432\u043E\u0440\u0435\u043D\u0438\u0438 \u043D\u0435\u0431\u0435\u0441 \u0438 \u0437\u0435\u043C\u043B\u0438, \u0438 \u0432 \u0441\u043C\u0435\u043D\u0435 \u043D\u043E\u0447\u0438 \u0438 \u0434\u043D\u044F \u2014 \u0437\u043D\u0430\u043C\u0435\u043D\u0438\u044F \u0434\u043B\u044F \u043E\u0431\u043B\u0430\u0434\u0430\u044E\u0449\u0438\u0445 \u0440\u0430\u0437\u0443\u043C\u043E\u043C.",source:"\u041A\u043E\u0440\u0430\u043D",category:"quran_sunnah",reference:"\u0421\u0443\u0440\u0430 \u0410\u043B\u044C \u0418\u043C\u0440\u0430\u043D (3:190)"},{id:"q-6-97",text:"\u041E\u043D \u2014 \u0422\u043E\u0442, \u041A\u0442\u043E \u0441\u043E\u0442\u0432\u043E\u0440\u0438\u043B \u0434\u043B\u044F \u0432\u0430\u0441 \u0437\u0432\u0451\u0437\u0434\u044B, \u0447\u0442\u043E\u0431\u044B \u0432\u044B \u043D\u0430\u0445\u043E\u0434\u0438\u043B\u0438 \u043F\u043E \u043D\u0438\u043C \u043F\u0443\u0442\u044C \u0432\u043E \u043C\u0440\u0430\u043A\u0435 \u0441\u0443\u0448\u0438 \u0438 \u043C\u043E\u0440\u044F.",source:"\u041A\u043E\u0440\u0430\u043D",category:"quran_sunnah",reference:"\u0421\u0443\u0440\u0430 \u0410\u043B\u044C-\u0410\u043D'\u0430\u043C (6:97)"},{id:"q-51-7",text:"\u041A\u043B\u044F\u043D\u0443\u0441\u044C \u043D\u0435\u0431\u043E\u043C, \u043F\u043E\u043B\u043D\u044B\u043C \u0437\u0432\u0451\u0437\u0434\u043D\u044B\u0445 \u043F\u0443\u0442\u0435\u0439 \u0438 \u0441\u043F\u043B\u0435\u0442\u0435\u043D\u0438\u0439.",source:"\u041A\u043E\u0440\u0430\u043D",category:"quran_sunnah",reference:"\u0421\u0443\u0440\u0430 \u0410\u0437-\u0417\u0430\u0440\u0438\u0439\u0430\u0442 (51:7)"},{id:"q-67-3",text:"\u0422\u043E\u0442, \u041A\u0442\u043E \u0441\u043E\u0437\u0434\u0430\u043B \u0441\u0435\u043C\u044C \u043D\u0435\u0431\u0435\u0441 \u043E\u0434\u043D\u043E \u043D\u0430\u0434 \u0434\u0440\u0443\u0433\u0438\u043C. \u0422\u044B \u043D\u0435 \u0443\u0432\u0438\u0434\u0438\u0448\u044C \u0432 \u0442\u0432\u043E\u0440\u0435\u043D\u0438\u0438 \u041C\u0438\u043B\u043E\u0441\u0442\u0438\u0432\u043E\u0433\u043E \u043D\u0438\u043A\u0430\u043A\u043E\u0439 \u043D\u0435\u0441\u043E\u0440\u0430\u0437\u043C\u0435\u0440\u043D\u043E\u0441\u0442\u0438.",source:"\u041A\u043E\u0440\u0430\u043D",category:"quran_sunnah",reference:"\u0421\u0443\u0440\u0430 \u0410\u043B\u044C-\u041C\u0443\u043B\u044C\u043A (67:3)"},{id:"q-6-96",text:"\u041E\u043D \u0440\u0430\u0441\u043A\u0440\u044B\u0432\u0430\u0435\u0442 \u0443\u0442\u0440\u0435\u043D\u043D\u044E\u044E \u0437\u0430\u0440\u044E. \u041E\u043D \u0441\u043E\u0442\u0432\u043E\u0440\u0438\u043B \u043D\u043E\u0447\u044C \u0434\u043B\u044F \u043F\u043E\u043A\u043E\u044F, \u0430 \u0441\u043E\u043B\u043D\u0446\u0435 \u0438 \u043B\u0443\u043D\u0443 \u2014 \u0434\u043B\u044F \u0438\u0441\u0447\u0438\u0441\u043B\u0435\u043D\u0438\u044F \u0432\u0440\u0435\u043C\u0435\u043D\u0438.",source:"\u041A\u043E\u0440\u0430\u043D",category:"quran_sunnah",reference:"\u0421\u0443\u0440\u0430 \u0410\u043B\u044C-\u0410\u043D'\u0430\u043C (6:96)"},{id:"q-55-5",text:"\u0421\u043E\u043B\u043D\u0446\u0435 \u0438 \u043B\u0443\u043D\u0430 \u0434\u0432\u0438\u0436\u0443\u0442\u0441\u044F \u0441\u043E\u0433\u043B\u0430\u0441\u043D\u043E \u0441\u0442\u0440\u043E\u0433\u043E\u043C\u0443 \u0440\u0430\u0441\u0447\u0435\u0442\u0443.",source:"\u041A\u043E\u0440\u0430\u043D",category:"quran_sunnah",reference:"\u0421\u0443\u0440\u0430 \u0410\u0440-\u0420\u0430\u0445\u043C\u0430\u043D (55:5)"},{id:"s-1",text:"\u041F\u043E\u0438\u0441\u043A \u0437\u043D\u0430\u043D\u0438\u044F \u2014 \u043E\u0431\u044F\u0437\u0430\u043D\u043D\u043E\u0441\u0442\u044C \u043A\u0430\u0436\u0434\u043E\u0433\u043E \u043C\u0443\u0441\u0443\u043B\u044C\u043C\u0430\u043D\u0438\u043D\u0430.",source:"\u0425\u0430\u0434\u0438\u0441",category:"quran_sunnah",reference:"\u0421\u0443\u043D\u0430\u043D \u0418\u0431\u043D \u041C\u0430\u0434\u0436\u0430"},{id:"s-2",text:"\u041C\u0443\u0434\u0440\u043E\u0441\u0442\u044C \u2014 \u044D\u0442\u043E \u0443\u0442\u0435\u0440\u044F\u043D\u043D\u043E\u0435 \u0434\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u0435 \u0432\u0435\u0440\u0443\u044E\u0449\u0435\u0433\u043E: \u0433\u0434\u0435 \u0431\u044B \u043E\u043D \u0435\u0451 \u043D\u0438 \u043D\u0430\u0448\u0451\u043B, \u043E\u043D \u0438\u043C\u0435\u0435\u0442 \u043D\u0430 \u043D\u0435\u0451 \u043D\u0430\u0438\u0431\u043E\u043B\u044C\u0448\u0435\u0435 \u043F\u0440\u0430\u0432\u043E.",source:"\u0425\u0430\u0434\u0438\u0441",category:"quran_sunnah",reference:"\u0414\u0436\u0430\u043C\u0438 \u0430\u0442-\u0422\u0438\u0440\u043C\u0438\u0437\u0438"},{id:"s-3",text:"\u0422\u043E\u043C\u0443, \u043A\u0442\u043E \u0432\u0441\u0442\u0430\u043B \u043D\u0430 \u043F\u0443\u0442\u044C \u0432 \u043F\u043E\u0438\u0441\u043A\u0430\u0445 \u0437\u043D\u0430\u043D\u0438\u044F, \u0410\u043B\u043B\u0430\u0445 \u043E\u0431\u043B\u0435\u0433\u0447\u0438\u0442 \u043F\u0443\u0442\u044C \u0432 \u0420\u0430\u0439.",source:"\u0425\u0430\u0434\u0438\u0441",category:"quran_sunnah",reference:"\u0421\u0430\u0445\u0438\u0445 \u041C\u0443\u0441\u043B\u0438\u043C"},{id:"s-4",text:"\u0423\u0447\u0451\u043D\u044B\u0435 \u2014 \u043D\u0430\u0441\u043B\u0435\u0434\u043D\u0438\u043A\u0438 \u043F\u0440\u043E\u0440\u043E\u043A\u043E\u0432, \u0430 \u043F\u0440\u043E\u0440\u043E\u043A\u0438 \u043E\u0441\u0442\u0430\u0432\u043B\u044F\u044E\u0442 \u0432 \u043D\u0430\u0441\u043B\u0435\u0434\u0441\u0442\u0432\u043E \u043D\u0435 \u0434\u0438\u043D\u0430\u0440\u044B, \u0430 \u0437\u043D\u0430\u043D\u0438\u0435.",source:"\u0425\u0430\u0434\u0438\u0441",category:"quran_sunnah",reference:"\u0421\u0443\u043D\u0430\u043D \u0410\u0431\u0443 \u0414\u0430\u0432\u0443\u0434\u0430"},{id:"b-1",text:"\u041D\u0435\u0431\u0435\u0441\u0430 \u043F\u0440\u043E\u043F\u043E\u0432\u0435\u0434\u0443\u044E\u0442 \u0441\u043B\u0430\u0432\u0443 \u0411\u043E\u0436\u0438\u044E, \u0438 \u043E \u0434\u0435\u043B\u0430\u0445 \u0440\u0443\u043A \u0415\u0433\u043E \u0432\u0435\u0449\u0430\u0435\u0442 \u0442\u0432\u0435\u0440\u0434\u044C.",source:"\u0411\u0438\u0431\u043B\u0438\u044F",category:"bible",reference:"\u041F\u0441\u0430\u043B\u043E\u043C 18:2"},{id:"b-2",text:"\u0413\u043B\u0430\u0432\u043D\u043E\u0435 \u2014 \u043C\u0443\u0434\u0440\u043E\u0441\u0442\u044C: \u043F\u0440\u0438\u043E\u0431\u0440\u0435\u0442\u0430\u0439 \u043C\u0443\u0434\u0440\u043E\u0441\u0442\u044C, \u0438 \u0432\u0441\u0435\u043C \u0438\u043C\u0435\u043D\u0438\u0435\u043C \u0442\u0432\u043E\u0438\u043C \u043F\u0440\u0438\u043E\u0431\u0440\u0435\u0442\u0430\u0439 \u0440\u0430\u0437\u0443\u043C.",source:"\u0411\u0438\u0431\u043B\u0438\u044F",category:"bible",reference:"\u041F\u0440\u0438\u0442\u0447\u0438 4:7"},{id:"b-3",text:"\u041E\u043D \u0438\u0441\u0447\u0438\u0441\u043B\u044F\u0435\u0442 \u043A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E \u0437\u0432\u0435\u0437\u0434; \u0432\u0441\u0435\u0445 \u0438\u0445 \u043D\u0430\u0437\u044B\u0432\u0430\u0435\u0442 \u0438\u043C\u0435\u043D\u0430\u043C\u0438 \u0438\u0445.",source:"\u0411\u0438\u0431\u043B\u0438\u044F",category:"bible",reference:"\u041F\u0441\u0430\u043B\u043E\u043C 146:4"},{id:"b-4",text:"\u041F\u043E\u0434\u043D\u0438\u043C\u0438\u0442\u0435 \u0433\u043B\u0430\u0437\u0430 \u0432\u0430\u0448\u0438 \u043D\u0430 \u0432\u044B\u0441\u043E\u0442\u0443 \u043D\u0435\u0431\u0435\u0441 \u0438 \u043F\u043E\u0441\u043C\u043E\u0442\u0440\u0438\u0442\u0435, \u043A\u0442\u043E \u0441\u043E\u0442\u0432\u043E\u0440\u0438\u043B \u0438\u0445? \u041E\u043D \u0432\u0441\u0435\u0445 \u0438\u0445 \u043D\u0430\u0437\u044B\u0432\u0430\u0435\u0442 \u043F\u043E \u0438\u043C\u0435\u043D\u0438.",source:"\u0411\u0438\u0431\u043B\u0438\u044F",category:"bible",reference:"\u041A\u043D\u0438\u0433\u0430 \u043F\u0440\u043E\u0440\u043E\u043A\u0430 \u0418\u0441\u0430\u0438\u0438 40:26"},{id:"b-5",text:"\u0421\u0435\u0440\u0434\u0446\u0435 \u0440\u0430\u0437\u0443\u043C\u043D\u043E\u0433\u043E \u043F\u0440\u0438\u043E\u0431\u0440\u0435\u0442\u0430\u0435\u0442 \u0437\u043D\u0430\u043D\u0438\u0435, \u0438 \u0443\u0445\u043E \u043C\u0443\u0434\u0440\u044B\u0445 \u0438\u0449\u0435\u0442 \u0437\u043D\u0430\u043D\u0438\u044F.",source:"\u0411\u0438\u0431\u043B\u0438\u044F",category:"bible",reference:"\u041F\u0440\u0438\u0442\u0447\u0438 18:15"},{id:"b-6",text:"\u0418 \u0440\u0430\u0437\u0443\u043C\u043D\u044B\u0435 \u0431\u0443\u0434\u0443\u0442 \u0441\u0438\u044F\u0442\u044C, \u043A\u0430\u043A \u0441\u0432\u0435\u0442\u0438\u043B\u0430 \u043D\u0430 \u0442\u0432\u0435\u0440\u0434\u0438, \u0438 \u043E\u0431\u0440\u0430\u0442\u0438\u0432\u0448\u0438\u0435 \u043C\u043D\u043E\u0433\u0438\u0445 \u043A \u043F\u0440\u0430\u0432\u0434\u0435 \u2014 \u043A\u0430\u043A \u0437\u0432\u0435\u0437\u0434\u044B, \u0432\u043E\u0432\u0435\u043A\u0438, \u043D\u0430\u0432\u0441\u0435\u0433\u0434\u0430.",source:"\u0411\u0438\u0431\u043B\u0438\u044F",category:"bible",reference:"\u041A\u043D\u0438\u0433\u0430 \u043F\u0440\u043E\u0440\u043E\u043A\u0430 \u0414\u0430\u043D\u0438\u0438\u043B\u0430 12:3"},{id:"sci-1",text:"\u041C\u044B \u2014 \u0441\u043F\u043E\u0441\u043E\u0431 \u0434\u043B\u044F \u043A\u043E\u0441\u043C\u043E\u0441\u0430 \u043F\u043E\u0437\u043D\u0430\u0442\u044C \u0441\u0430\u043C\u043E\u0433\u043E \u0441\u0435\u0431\u044F.",source:"\u041A\u0430\u0440\u043B \u0421\u0430\u0433\u0430\u043D",category:"science",reference:"\u041A\u043E\u0441\u043C\u043E\u0441"},{id:"sci-2",text:"\u0421\u0430\u043C\u043E\u0435 \u043D\u0435\u043F\u043E\u0441\u0442\u0438\u0436\u0438\u043C\u043E\u0435 \u0432 \u044D\u0442\u043E\u043C \u043C\u0438\u0440\u0435 \u2014 \u044D\u0442\u043E \u0442\u043E, \u0447\u0442\u043E \u043E\u043D \u043F\u043E\u0441\u0442\u0438\u0436\u0438\u043C.",source:"\u0410\u043B\u044C\u0431\u0435\u0440\u0442 \u042D\u0439\u043D\u0448\u0442\u0435\u0439\u043D",category:"science"},{id:"sci-3",text:"\u0417\u043D\u0430\u043D\u0438\u0435 \u2014 \u044D\u0442\u043E \u0441\u043E\u043A\u0440\u043E\u0432\u0438\u0449\u043D\u0438\u0446\u0430, \u0430 \u043A\u043B\u044E\u0447 \u043A \u043D\u0435\u0439 \u2014 \u0432\u043E\u043F\u0440\u043E\u0448\u0430\u043D\u0438\u0435 \u0438 \u043D\u0430\u0431\u043B\u044E\u0434\u0435\u043D\u0438\u0435.",source:"\u0410\u0431\u0443 \u0420\u0430\u0439\u0445\u0430\u043D \u0430\u043B\u044C-\u0411\u0438\u0440\u0443\u043D\u0438",category:"science"},{id:"sci-4",text:"\u0422\u043E\u0442, \u043A\u0442\u043E \u0438\u0449\u0435\u0442 \u0438\u0441\u0442\u0438\u043D\u0443, \u043D\u0435 \u0434\u043E\u043B\u0436\u0435\u043D \u043F\u043E\u043B\u0430\u0433\u0430\u0442\u044C\u0441\u044F \u043D\u0430 \u0430\u0432\u0442\u043E\u0440\u0438\u0442\u0435\u0442\u044B, \u0430 \u043E\u0431\u044F\u0437\u0430\u043D \u043F\u043E\u0434\u0432\u0435\u0440\u0433\u0430\u0442\u044C \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0435 \u0434\u043E\u043A\u0430\u0437\u0430\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u0430 \u0438 \u043B\u043E\u0433\u0438\u043A\u0443.",source:"\u0418\u0431\u043D \u0430\u043B\u044C-\u0425\u0430\u0439\u0441\u0430\u043C (\u0410\u043B\u044C\u0445\u0430\u0437\u0435\u043D)",category:"science"},{id:"sci-5",text:"\u0414\u0432\u0435 \u0432\u0435\u0449\u0438 \u043D\u0430\u043F\u043E\u043B\u043D\u044F\u044E\u0442 \u0434\u0443\u0448\u0443 \u043D\u043E\u0432\u044B\u043C \u0443\u0434\u0438\u0432\u043B\u0435\u043D\u0438\u0435\u043C: \u0437\u0432\u0435\u0437\u0434\u043D\u043E\u0435 \u043D\u0435\u0431\u043E \u043D\u0430\u0434\u043E \u043C\u043D\u043E\u0439 \u0438 \u043D\u0440\u0430\u0432\u0441\u0442\u0432\u0435\u043D\u043D\u044B\u0439 \u0437\u0430\u043A\u043E\u043D \u0432\u043E \u043C\u043D\u0435.",source:"\u0418\u043C\u043C\u0430\u043D\u0443\u0438\u043B \u041A\u0430\u043D\u0442",category:"science",reference:"\u041A\u0440\u0438\u0442\u0438\u043A\u0430 \u043F\u0440\u0430\u043A\u0442\u0438\u0447\u0435\u0441\u043A\u043E\u0433\u043E \u0440\u0430\u0437\u0443\u043C\u0430"},{id:"sci-6",text:"\u041A\u043D\u0438\u0433\u0430 \u043F\u0440\u0438\u0440\u043E\u0434\u044B \u043D\u0430\u043F\u0438\u0441\u0430\u043D\u0430 \u043D\u0430 \u044F\u0437\u044B\u043A\u0435 \u043C\u0430\u0442\u0435\u043C\u0430\u0442\u0438\u043A\u0438.",source:"\u0413\u0430\u043B\u0438\u043B\u0435\u043E \u0413\u0430\u043B\u0438\u043B\u0435\u0439",category:"science"},{id:"sci-7",text:"\u0412\u0440\u0435\u043C\u044F \u2014 \u044D\u0442\u043E \u0442\u043E, \u0447\u0442\u043E \u043D\u0435 \u0434\u0430\u0435\u0442 \u0432\u0441\u0435\u043C \u0441\u043E\u0431\u044B\u0442\u0438\u044F\u043C \u0441\u043B\u0443\u0447\u0438\u0442\u044C\u0441\u044F \u0441\u0440\u0430\u0437\u0443, \u0430 \u043F\u0440\u043E\u0441\u0442\u0440\u0430\u043D\u0441\u0442\u0432\u043E \u2014 \u0442\u043E, \u0447\u0442\u043E \u043D\u0435 \u0434\u0430\u0435\u0442 \u0438\u043C \u0441\u043B\u0443\u0447\u0438\u0442\u044C\u0441\u044F \u0432 \u043E\u0434\u043D\u043E\u043C \u043C\u0435\u0441\u0442\u0435.",source:"\u0414\u0436\u043E\u043D \u0410\u0440\u0447\u0438\u0431\u0430\u043B\u044C\u0434 \u0423\u0438\u043B\u0435\u0440",category:"science"},{id:"sci-8",text:"\u041C\u044B \u0441\u0442\u043E\u0438\u043C \u043D\u0430 \u043F\u043B\u0435\u0447\u0430\u0445 \u0433\u0438\u0433\u0430\u043D\u0442\u043E\u0432, \u0447\u0442\u043E\u0431\u044B \u0432\u0438\u0434\u0435\u0442\u044C \u0434\u0430\u043B\u044C\u0448\u0435 \u0433\u043E\u0440\u0438\u0437\u043E\u043D\u0442\u0430.",source:"\u0418\u0441\u0430\u0430\u043A \u041D\u044C\u044E\u0442\u043E\u043D",category:"science"}];async function lo(n){let e=[],t=n.vault.getMarkdownFiles(),i=new Set;for(let s of t){let r=s.basename.toLowerCase();if(r==="\u0446\u0438\u0442\u0430\u0442\u044B"||r==="quotes"||r==="quote"||r.includes("\u0446\u0438\u0442\u0430\u0442")){i.add(s);continue}let o=n.metadataCache.getFileCache(s);if(o!=null&&o.tags)for(let a of o.tags){let l=a.tag.toLowerCase();if(l==="#\u0446\u0438\u0442\u0430\u0442\u0430"||l==="#quote"||l==="#quotes"||l.startsWith("#\u0446\u0438\u0442\u0430\u0442")){i.add(s);break}}}for(let s of i)try{let o=(await n.vault.read(s)).split(/\r?\n/),a="";for(let l=0;l<o.length;l++){let c=o[l].trim();if(c.startsWith(">")){let h=c.replace(/^>+\s*/,"").trim();h&&(a?a+=" "+h:a=h)}else if(a&&(Ul(a,s.basename,e),a=""),(c.startsWith("-")||c.startsWith("*"))&&c.includes('"')){let h=c.replace(/^[-*]\s*/,"").trim();Ul(h,s.basename,e)}}a&&Ul(a,s.basename,e)}catch{}return e}function Ul(n,e,t){var o;if(!n||n.length<10)return;let i=n.split(/\s+[—–-]\s+/),s=i[0].trim(),r=((o=i[1])==null?void 0:o.trim())||e;s=s.replace(/^["«'“]+|["»'”]+$/g,"").trim(),s.length>=8&&t.push({id:`vault-${t.length+1}`,text:s,source:r,category:"vault",reference:e})}function ru(n,e,t){var a;let i=n==="vault"?e:n==="all"?[...su,...e]:su.filter(l=>l.category===n);if(i.length===0)return null;let s=i.length>1&&t?i.filter(l=>l.id!==t):i,r=s.length>0?s:i,o=Math.floor(Math.random()*r.length);return(a=r[o])!=null?a:null}function Me(n,e,t){let i=createEl(n,e?{cls:e}:{});return t!==void 0&&(i.textContent=t),i}function Sv(n){return`#${n.toString(16).padStart(6,"0")}`}function Tv(n){let e=Ue();return n>=5&&n<12?e.greetingMorning:n>=12&&n<18?e.greetingDay:n>=18&&n<23?e.greetingEvening:e.greetingNight}var ss=class{constructor(e,t){this.handlers=t;this.cardLabels=[];this.activeTab="overview";this.activeFolder=null;this.activeQuoteCategory="all";this.currentQuote=null;this.vaultQuotes=[];this.folders=[];this.recent=[];this.hubs=[];this.dataName="";let i=Ue();this.root=Me("div","ng-dashboard"),e.appendChild(this.root);let s=Me("div","ng-head");this.eyebrowEl=Me("div","ng-eyebrow",i.eyebrow),this.greetingEl=Me("div","ng-greeting"),this.subEl=Me("div","ng-sub"),s.append(this.eyebrowEl,this.greetingEl,this.subEl),this.root.appendChild(s);let r=Me("div","ng-meta");this.clockEl=Me("div","ng-clock"),this.dateEl=Me("div","ng-date"),r.append(this.clockEl,this.dateEl),this.root.appendChild(r);let o=Me("div","ng-tabs");this.tabOverviewBtn=Me("button","ng-tab-btn is-active",i.tabOverview),this.tabHubsBtn=Me("button","ng-tab-btn",i.tabHubs),this.tabRecentBtn=Me("button","ng-tab-btn",i.tabRecent),this.tabOverviewBtn.addEventListener("click",()=>this.setTab("overview")),this.tabHubsBtn.addEventListener("click",()=>this.setTab("hubs")),this.tabRecentBtn.addEventListener("click",()=>this.setTab("recent")),o.append(this.tabOverviewBtn,this.tabHubsBtn,this.tabRecentBtn),this.root.appendChild(o),this.cardsEl=Me("div","ng-cards");let a=p=>{let g=Me("div","ng-card"),v=Me("span","ng-num","0"),m=Me("span","ng-lbl",p);return g.append(v,m),this.cardsEl.appendChild(g),this.cardLabels.push(m),v};this.statNotes=a(i.statNotes),this.statProjects=a(i.statProjects),this.statLinks=a(i.statLinks),this.statTags=a(i.statTags),this.root.appendChild(this.cardsEl),this.quoteCardEl=Me("div","ng-quote-card");let l=Me("div","ng-quote-header"),c=Me("div","ng-quote-title-box"),h=Me("span","ng-quote-icon");(0,mn.setIcon)(h,"sparkles"),this.quoteTitleEl=Me("span","ng-quote-title",i.quoteTitle),c.append(h,this.quoteTitleEl);let u=Me("div","ng-quote-actions");this.quoteNextBtn=Me("button","ng-quote-btn",""),this.quoteNextBtn.title=i.quoteNext,this.quoteNextBtn.setAttribute("aria-label",i.quoteNext),(0,mn.setIcon)(this.quoteNextBtn,"refresh-cw"),this.quoteNextBtn.addEventListener("click",()=>this.nextQuote()),this.quoteCopyBtn=Me("button","ng-quote-btn",""),this.quoteCopyBtn.title=i.quoteCopied,this.quoteCopyBtn.setAttribute("aria-label",i.quoteCopied),(0,mn.setIcon)(this.quoteCopyBtn,"copy"),this.quoteCopyBtn.addEventListener("click",()=>this.copyQuote()),u.append(this.quoteNextBtn,this.quoteCopyBtn),l.append(c,u),this.quoteCatsEl=Me("div","ng-quote-cats"),this.renderQuoteCategories(),this.quoteTextEl=Me("div","ng-quote-text");let f=Me("div","ng-quote-footer");this.quoteSourceEl=Me("span","ng-quote-source"),this.quoteRefEl=Me("span","ng-quote-ref"),f.append(this.quoteSourceEl,this.quoteRefEl),this.quoteCardEl.append(l,this.quoteCatsEl,this.quoteTextEl,f),this.root.appendChild(this.quoteCardEl),this.folderSection=Me("div","ng-section"),this.folderTitleEl=Me("div","ng-section-title",i.sectionFolders),this.foldersEl=Me("div","ng-chips"),this.folderSection.append(this.folderTitleEl,this.foldersEl),this.root.appendChild(this.folderSection),this.hubsSection=Me("div","ng-section is-hidden"),this.hubsTitleEl=Me("div","ng-section-title",i.sectionHubs),this.hubsEl=Me("div","ng-recent"),this.hubsSection.append(this.hubsTitleEl,this.hubsEl),this.root.appendChild(this.hubsSection),this.recentSection=Me("div","ng-section is-hidden"),this.recentTitleEl=Me("div","ng-section-title",i.sectionRecent),this.recentEl=Me("div","ng-recent"),this.recentSection.append(this.recentTitleEl,this.recentEl),this.root.appendChild(this.recentSection),this.hintEl=Me("div","ng-hint",i.hint),this.root.appendChild(this.hintEl),this.updateClock(),this.clockTimer=window.setInterval(()=>this.updateClock(),2e4),this.nextQuote()}setTab(e){this.activeTab=e,this.tabOverviewBtn.classList.toggle("is-active",e==="overview"),this.tabHubsBtn.classList.toggle("is-active",e==="hubs"),this.tabRecentBtn.classList.toggle("is-active",e==="recent");let t=e==="overview",i=e==="hubs",s=e==="recent";this.cardsEl.classList.toggle("is-hidden",!t),this.quoteCardEl.classList.toggle("is-hidden",!t),this.folderSection.classList.toggle("is-hidden",!t),this.hintEl.classList.toggle("is-hidden",!t),this.hubsSection.classList.toggle("is-hidden",!i),this.recentSection.classList.toggle("is-hidden",!s)}renderQuoteCategories(){this.quoteCatsEl.empty();let e=Ue(),t=[["all",e.quoteCatAll],["quran_sunnah",e.quoteCatQuranSunnah],["bible",e.quoteCatBible],["science",e.quoteCatScience]];this.vaultQuotes.length>0&&t.push(["vault",e.quoteCatVault]);for(let[i,s]of t){let r=Me("button","ng-quote-cat-btn",s);r.classList.toggle("is-active",this.activeQuoteCategory===i),r.addEventListener("click",()=>{this.activeQuoteCategory=i,this.renderQuoteCategories(),this.nextQuote()}),this.quoteCatsEl.appendChild(r)}}nextQuote(){var t;let e=ru(this.activeQuoteCategory,this.vaultQuotes,(t=this.currentQuote)==null?void 0:t.id);this.currentQuote=e,this.renderQuote()}renderQuote(){let e=Ue();if(!this.currentQuote){this.activeQuoteCategory==="vault"?(this.quoteTextEl.textContent=e.quoteEmptyVault,this.quoteSourceEl.textContent="",this.quoteRefEl.textContent=""):(this.quoteTextEl.textContent="",this.quoteSourceEl.textContent="",this.quoteRefEl.textContent="");return}this.quoteTextEl.textContent=`\xAB${this.currentQuote.text}\xBB`,this.quoteSourceEl.textContent=this.currentQuote.source,this.quoteRefEl.textContent=this.currentQuote.reference?`\xB7 ${this.currentQuote.reference}`:""}copyQuote(){if(!this.currentQuote)return;let e=`\xAB${this.currentQuote.text}\xBB \u2014 ${this.currentQuote.source}${this.currentQuote.reference?` (${this.currentQuote.reference})`:""}`;navigator.clipboard.writeText(e),(0,mn.setIcon)(this.quoteCopyBtn,"check"),this.quoteCopyBtn.classList.add("is-success"),window.setTimeout(()=>{(0,mn.setIcon)(this.quoteCopyBtn,"copy"),this.quoteCopyBtn.classList.remove("is-success")},1400)}updateClock(){let e=Ue(),t=new Date;this.clockEl.textContent=t.toLocaleTimeString(e.locale,{hour:"2-digit",minute:"2-digit"}),this.dateEl.textContent=t.toLocaleDateString(e.locale,{weekday:"long",day:"numeric",month:"long"});let i=Tv(t.getHours());this.greetingEl.textContent=this.dataName?`${i}, ${this.dataName}`:i}setVisible(e){this.root.classList.toggle("is-hidden",!e)}setPosition(e){this.root.classList.toggle("ng-dashboard-right",e==="right")}isVisible(){return!this.root.classList.contains("is-hidden")}relocalize(){let e=Ue();this.eyebrowEl.textContent=e.eyebrow,this.tabOverviewBtn.textContent=e.tabOverview,this.tabHubsBtn.textContent=e.tabHubs,this.tabRecentBtn.textContent=e.tabRecent,this.quoteTitleEl.textContent=e.quoteTitle,this.quoteNextBtn.title=e.quoteNext,this.quoteCopyBtn.title=e.quoteCopied,this.folderTitleEl.textContent=e.sectionFolders,this.hubsTitleEl.textContent=e.sectionHubs,this.recentTitleEl.textContent=e.sectionRecent,this.hintEl.textContent=e.hint;let t=[e.statNotes,e.statProjects,e.statLinks,e.statTags];this.cardLabels.forEach((i,s)=>{var r;i.textContent=(r=t[s])!=null?r:""}),this.renderQuoteCategories(),this.renderQuote(),this.updateClock(),this.renderFolders(),this.renderHubs(),this.renderRecent(this.recent)}update(e){var i;let t=Ue();if(this.dataName=e.userName,this.updateClock(),this.subEl.textContent=`${t.noteCount(e.notes)} \xB7 ${t.linkCount(e.links)}`,this.statNotes.textContent=String(e.notes),this.statProjects.textContent=String(e.projects),this.statLinks.textContent=String(e.links),this.statTags.textContent=String(e.tags),e.vaultQuotes){let s=this.vaultQuotes.length;this.vaultQuotes=e.vaultQuotes,s===0&&e.vaultQuotes.length>0&&this.renderQuoteCategories()}this.currentQuote||this.nextQuote(),this.folders=e.folders,this.recent=e.recent,this.hubs=(i=e.hubs)!=null?i:[],this.renderFolders(),this.renderHubs(),this.renderRecent(e.recent)}renderFolders(){this.foldersEl.empty();let e=Me("button","ng-chip",Ue().chipAll);e.classList.toggle("is-active",this.activeFolder===null),e.addEventListener("click",()=>{this.activeFolder=null,this.handlers.onFolder(null),this.renderFolders()}),this.foldersEl.appendChild(e);for(let t of this.folders){let i=Me("button","ng-chip");i.classList.toggle("is-active",this.activeFolder===t.name);let s=Me("span","ng-dot");s.setCssStyles({background:Sv(t.color)});let r=Me("span","ng-chip-label",t.name),o=Me("span","ng-chip-count",String(t.count));i.append(s,r,o),i.title=`${t.name} \u2014 ${t.count}`,i.addEventListener("click",()=>{this.activeFolder=this.activeFolder===t.name?null:t.name,this.handlers.onFolder(this.activeFolder),this.renderFolders()}),this.foldersEl.appendChild(i)}}renderHubs(){if(this.hubsEl.empty(),this.hubs.length===0){this.hubsEl.appendChild(Me("div","ng-empty",Ue().emptyRecent));return}for(let e of this.hubs){let t=Me("button","ng-recent-item"),i=Me("span","ng-recent-title",e.title),s=Me("span","ng-recent-when",Ue().linkCount(e.degree));t.append(i,s),t.title=e.path,t.addEventListener("click",()=>this.handlers.onOpenNote(e.path)),this.hubsEl.appendChild(t)}}renderRecent(e){if(this.recentEl.empty(),e.length===0){this.recentEl.appendChild(Me("div","ng-empty",Ue().emptyRecent));return}for(let t of e){let i=Me("button","ng-recent-item"),s=Me("span","ng-recent-title",t.title),r=Me("span","ng-recent-when",t.when);i.append(s,r),i.title=t.path,i.addEventListener("click",()=>this.handlers.onOpenNote(t.path)),this.recentEl.appendChild(i)}}destroy(){window.clearInterval(this.clockTimer),this.root.remove()}};function ou(n,e,t){let i=createEl("button",{cls:"ng-tool",title:e,attr:{"aria-label":e}});return(0,mn.setIcon)(i,n),i.addEventListener("click",t),i}var qt="note-galaxy-view";function Ol(n){let e=Ue(),t=Date.now()-n,i=Math.floor(t/6e4);if(i<1)return e.whenJustNow;if(i<60)return e.whenMinutes(i);let s=Math.floor(i/60);if(s<24)return e.whenHours(s);let r=Math.floor(s/24);return r<30?e.whenDays(r):e.whenMonths(Math.floor(r/30))}var ni=class extends gn.ItemView{constructor(t,i){super(t);this.notes=null;this.pulses=null;this.jets=null;this.infall=null;this.infallPath=null;this.noticeEl=null;this.quality=1;this.hubIndex=-1;this.handleContextLost=t=>{var i;t.preventDefault(),window.cancelAnimationFrame(this.raf),(i=this.root)==null||i.addClass("is-context-lost")};this.handleContextRestored=()=>{this.restoreContext()};this.frameAvg=0;this.framesSinceCheck=0;this.labels=[];this.toolbarButtons=[];this.activeFolder=null;this.lastGraph=null;this.lastBuildKey="";this.filterPanel=null;this.filterChipContainer=null;this.filterFolders=new Set;this.filterTags=new Set;this.filterTypes=new Set;this.filterVisible=!1;this.filterSearch="";this.hideOrphans=!1;this.searchInput=null;this.searchCountEl=null;this.searchMatchIndex=-1;this.searchTimer=0;this.localRootPath=null;this.localDepth=1;this.localBadgeEl=null;this.fly=null;this.changelogEl=null;this.clock=new Kn;this.raycaster=new Gr;this.pointer=new he;this.tmpVec=new L;this.tmpNdc=new L;this.time=0;this.raf=0;this.lastRaycast=0;this.rebuildTimer=0;this.downPoint=null;this.resizeObserver=null;this.plugin=i}getViewType(){return qt}getDisplayText(){return Ue().viewTitle}getIcon(){return"orbit"}async onOpen(){this.plugin.refreshLanguage(),this.contentEl.empty(),this.contentEl.addClass("ng-host"),this.root=this.contentEl.createDiv({cls:"ng-root"}),this.canvas=this.root.createEl("canvas",{cls:"ng-canvas"}),this.canvas.setAttribute("tabindex","0"),this.labelLayer=this.root.createDiv({cls:"ng-labels"}),this.hoverEl=this.labelLayer.createDiv({cls:"ng-label ng-label-hover is-hidden"}),this.noticeEl=this.root.createDiv({cls:"ng-notice",text:Ue().contextLost}),this.dashboard=new ss(this.root,{onOpenNote:t=>this.openNote(t),onRefresh:()=>this.rebuild(),onReset:()=>this.resetView(),onToggle:()=>this.toggleDashboard(),onFolder:t=>{var i;this.activeFolder=t,(i=this.notes)==null||i.setFolderFilter(t)}}),this.dashboard.setVisible(this.plugin.settings.showDashboard),this.dashboard.setPosition(this.plugin.settings.dashboardPosition),this.buildToolbar(),this.buildFilterPanel(),this.buildLocalBadge(),this.initScene(),this.rebuild(),this.showChangelogIfNeeded(),this.attachEvents(),this.startLoop()}initScene(){let t=new Ir({canvas:this.canvas,antialias:!0,powerPreference:"high-performance"});t.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75)),t.toneMapping=Ps,t.toneMappingExposure=1,t.setClearColor(197642,1),this.renderer=t,this.scene=new Nr,this.camera=new Pt(this.plugin.settings.cameraFov,1,.1,600),this.camera.position.set(6,30,68),this.controls=new $r(this.camera,this.canvas),this.controls.enableDamping=!0,this.controls.dampingFactor=.06,this.controls.enablePan=!1,this.controls.rotateSpeed=.55,this.controls.zoomSpeed=.7,this.controls.minDistance=9,this.controls.maxDistance=130,this.controls.autoRotate=this.plugin.settings.autoRotate,this.controls.autoRotateSpeed=this.plugin.settings.autoRotateSpeed,this.controls.target.set(0,0,0),this.blackhole=new io(this.plugin.settings.coreTheme),this.blackhole.setTilt(this.plugin.settings.coreTilt),this.blackhole.setStarDensity(this.plugin.settings.starDensity),this.blackhole.setExtras(this.plugin.settings.coreExtras),this.scene.add(this.blackhole.group),this.jets=new so,this.scene.add(this.jets.group),this.composer=new Kr(t),this.composer.addPass(new Qr(this.scene,this.camera)),this.bloom=new is(new he(1,1),this.plugin.settings.bloom,this.plugin.settings.bloomRadius,.62),this.composer.addPass(this.bloom),this.composer.addPass(new eo),this.resize()}buildToolbar(){let t=this.root.createDiv({cls:"ng-toolbar"}),i=[["refresh-cw",()=>Ue().toolbarRebuild,()=>this.rebuild()],["crosshair",()=>Ue().toolbarReset,()=>this.resetView()],["sun",()=>this.notes&&this.notes.getFocalNode()>=0?Ue().actionResetCenter:Ue().actionMakeCenter,()=>this.toggleFocalHovered()],["layout-dashboard",()=>Ue().commandOpenDashboard,()=>void this.plugin.activateDashboardView()],["filter",()=>Ue().filterTitle,()=>this.toggleFilterPanel()]];for(let[s,r,o]of i){let a=ou(s,r(),o);this.toolbarButtons.push({el:a,title:r}),t.appendChild(a)}}buildFilterPanel(){let t=Ue();this.filterPanel=this.root.createDiv({cls:"ng-filter-panel is-hidden"});let i=this.filterPanel.createDiv({cls:"ng-filter-header"});i.createSpan({cls:"ng-filter-title",text:t.filterTitle}),i.createEl("button",{cls:"ng-filter-reset",text:t.filterReset}).addEventListener("click",()=>this.clearFilters()),this.searchInput=this.filterPanel.createEl("input",{cls:"ng-filter-search",attr:{type:"search",placeholder:t.filterSearchPlaceholder,spellcheck:"false"}}),this.searchInput.value=this.filterSearch,this.searchInput.addEventListener("input",()=>{var h,u;let c=(u=(h=this.searchInput)==null?void 0:h.value)!=null?u:"";this.searchTimer&&window.clearTimeout(this.searchTimer),this.searchTimer=window.setTimeout(()=>{this.searchTimer=0,this.filterSearch=c,this.searchMatchIndex=-1,this.applyFilters(),this.updateSearchCount()},180)}),this.searchInput.addEventListener("keydown",c=>{c.key==="Enter"&&(c.preventDefault(),this.focusNextSearchMatch())}),this.searchCountEl=this.filterPanel.createSpan({cls:"ng-filter-search-count"});let r=this.filterPanel.createDiv({cls:"ng-filter-row"});r.createSpan({cls:"ng-filter-label",text:t.filterMode});let o=r.createEl("button",{cls:"ng-chip ng-chip-toggle"}),a=()=>{let c=this.plugin.settings.filterMode==="include";o.textContent=c?t.filterModeInclude:t.filterModeExclude,o.classList.toggle("is-active",!c)};a(),o.addEventListener("click",()=>{let c=this.plugin.settings.filterMode==="include"?"exclude":"include";this.plugin.settings.filterMode=c,this.plugin.saveSettings(),a(),this.applyFilters()});let l=r.createEl("button",{cls:"ng-chip ng-chip-toggle",text:t.filterOrphans});l.classList.toggle("is-active",this.hideOrphans),l.addEventListener("click",()=>{this.hideOrphans=!this.hideOrphans,l.classList.toggle("is-active",this.hideOrphans),this.applyFilters()}),this.filterChipContainer=this.filterPanel.createDiv({cls:"ng-filter-chips"}),this.root.appendChild(this.filterPanel),this.filterPanel.classList.toggle("is-hidden",!this.plugin.settings.showFilterPanel)}toggleFilterPanel(){this.filterVisible=!this.filterVisible,this.filterPanel&&this.filterPanel.classList.toggle("is-hidden",!this.filterVisible),this.filterVisible&&this.lastGraph&&this.updateFilterPanel(this.lastGraph)}clearFilters(){if(this.filterFolders.clear(),this.filterTags.clear(),this.filterTypes.clear(),this.filterSearch="",this.hideOrphans=!1,this.searchInput&&(this.searchInput.value=""),this.filterPanel)for(let t of Array.from(this.filterPanel.querySelectorAll(".ng-chip-toggle")))t.textContent===Ue().filterOrphans&&t.classList.remove("is-active");this.applyFilters(),this.updateFilterPanel(this.lastGraph)}buildLocalBadge(){this.localBadgeEl=this.root.createDiv({cls:"ng-local-badge is-hidden"})}updateLocalBadge(){var l,c;let t=this.localBadgeEl;if(!t)return;if(!this.localRootPath){t.addClass("is-hidden"),t.empty();return}t.removeClass("is-hidden"),t.empty();let i=Ue(),s=(l=this.lastGraph)==null?void 0:l.nodes.find(h=>h.path===this.localRootPath);t.createSpan({cls:"ng-local-title",text:`${i.localGraphLabel}: ${(c=s==null?void 0:s.title)!=null?c:this.localRootPath}`});let r=t.createEl("button",{cls:"ng-local-btn",text:"\u2212"});r.setAttribute("aria-label","-"),r.addEventListener("click",()=>this.setLocalDepth(this.localDepth-1)),t.createSpan({cls:"ng-local-depth",text:`${i.localGraphDepth} ${this.localDepth}`});let o=t.createEl("button",{cls:"ng-local-btn",text:"+"});o.setAttribute("aria-label","+"),o.addEventListener("click",()=>this.setLocalDepth(this.localDepth+1)),t.createEl("button",{cls:"ng-local-exit",text:i.localGraphExit}).addEventListener("click",()=>this.exitLocalGraph())}enterLocalGraph(t){this.localRootPath=t,this.localDepth=1,this.applyFilters(),this.updateLocalBadge()}exitLocalGraph(){this.localRootPath=null,this.applyFilters(),this.updateLocalBadge()}setLocalDepth(t){this.localDepth=Math.max(0,Math.min(4,Math.round(t))),this.applyFilters(),this.updateLocalBadge()}computeLocalPaths(){return!this.localRootPath||!this.lastGraph?null:Nh(this.lastGraph,this.localRootPath,this.localDepth)}focusNextSearchMatch(){if(!this.notes||!this.filterSearch.trim())return;let t=this.notes.nodes.length;t!==0&&(this.searchMatchIndex=(this.searchMatchIndex+1)%t,this.notes.setHovered(this.searchMatchIndex),this.notes.worldPosition(this.searchMatchIndex,this.time,this.tmpVec),this.flyTo(this.tmpVec.clone()),this.updateSearchCount())}updateSearchCount(){var s,r;if(!this.searchCountEl)return;let t=(r=(s=this.notes)==null?void 0:s.nodes.length)!=null?r:0;if(!this.filterSearch||t===0){this.searchCountEl.textContent="";return}let i=this.searchMatchIndex>=0?this.searchMatchIndex+1:0;this.searchCountEl.textContent=`${i}/${t}`}flyTo(t){if(!this.controls)return;let i=this.controls.target.clone(),s=this.camera.position.clone().sub(i),r=Math.min(55,Math.max(30,s.length()));s.normalize().multiplyScalar(r),this.controls.enableDamping=!1,this.fly={fromTarget:i,toTarget:t.clone(),fromPos:this.camera.position.clone(),toPos:t.clone().add(s),t:0}}updateFilterPanel(t){var c;if(!this.filterChipContainer||!t)return;this.filterChipContainer.empty();let i=Ue(),s=(h,u,f,p)=>{if(u.length===0)return;let g=this.filterChipContainer.createDiv({cls:"ng-filter-section"});g.createSpan({cls:"ng-filter-section-title",text:h});let v=g.createDiv({cls:"ng-chips"}),m=v.createEl("button",{cls:"ng-chip",text:i.filterAll});m.classList.toggle("is-active",f.size===0),m.addEventListener("click",()=>{f.clear(),p(""),this.applyFilters(),this.updateFilterPanel(t)}),v.appendChild(m);for(let{label:d,value:T,count:S}of u){let _=v.createEl("button",{cls:"ng-chip"}),C=f.has(T);_.classList.toggle("is-active",C),_.textContent=d,_.createEl("span",{cls:"ng-chip-count",text:` (${S})`}),_.title=`${d} \u2014 ${S}`,_.addEventListener("click",()=>{C?f.delete(T):f.add(T),p(T),this.applyFilters(),this.updateFilterPanel(t)}),v.appendChild(_)}},r=t.folders.map(h=>({label:h.name,value:h.name,count:h.count}));s(i.filterFolders,r,this.filterFolders,h=>{});let o=[{label:i.bodyStar,value:"star",count:t.nodes.filter(h=>h.celestialType==="star").length},{label:i.bodyGasGiant,value:"gas_giant",count:t.nodes.filter(h=>h.celestialType==="gas_giant").length},{label:i.bodyPlanet,value:"planet",count:t.nodes.filter(h=>h.celestialType==="planet").length},{label:i.bodyAsteroid,value:"asteroid",count:t.nodes.filter(h=>h.celestialType==="asteroid").length}].filter(h=>h.count>0);s(i.filterTypes,o,this.filterTypes,h=>{});let a=new Map;for(let h of t.nodes)if(h.kind!=="tag")for(let u of h.tags)a.set(u,((c=a.get(u))!=null?c:0)+1);let l=[...a.entries()].sort((h,u)=>u[1]-h[1]).slice(0,30).map(([h,u])=>({label:`#${h}`,value:h,count:u}));s(i.filterTags,l,this.filterTags,h=>{})}applyFilters(){if(!this.lastGraph)return;this.searchMatchIndex=-1;let t={folders:this.filterFolders,tags:this.filterTags,types:this.filterTypes,mode:this.plugin.settings.filterMode,search:this.filterSearch,hideOrphans:this.hideOrphans,local:this.computeLocalPaths()},i=Pl(this.lastGraph,t);this.notes&&(this.scene.remove(this.notes.group),this.notes.dispose(),this.notes=null),Ll(i.nodes,i.links,{minRadius:16,maxRadius:42,activityBias:this.plugin.settings.activityLayout?1:0}),this.notes=new Is(i.nodes,i.links,this.plugin.settings.nodeScale,this.plugin.settings.orbitalMotion,this.plugin.settings.linkOpacity),this.notes.setFolderFilter(this.activeFolder),this.scene.add(this.notes.group),this.pulses&&(this.scene.remove(this.pulses.group),this.pulses.dispose(),this.pulses=null),this.plugin.settings.linkPulses&&(this.pulses=new Us(i.links),this.scene.add(this.pulses.group)),this.updateJets(),this.buildLabels(),this.refreshDashboard(i),this.updateFilterPanel(this.lastGraph),this.updateLocalBadge(),this.updateSearchCount()}showChangelogIfNeeded(){let t=this.plugin.manifest.version;this.plugin.settings.lastSeenVersion!==t&&this.showChangelogModal(t)}showChangelogModal(t){let i=Ue();this.changelogEl&&this.changelogEl.remove();let s=this.root.createDiv({cls:"ng-changelog-overlay"});this.changelogEl=s;let r=s.createDiv({cls:"ng-changelog-card"}),o=r.createDiv({cls:"ng-changelog-header"});o.createSpan({cls:"ng-changelog-title",text:i.changelogTitle}),o.createSpan({cls:"ng-changelog-version",text:`${i.changelogVersion} ${t}`});let a=o.createEl("button",{cls:"ng-changelog-close",text:"\xD7"});a.title=i.changelogClose,a.setAttribute("aria-label",i.changelogClose),a.addEventListener("click",()=>this.closeChangelog());let l=r.createDiv({cls:"ng-changelog-body"});for(let c of i.changelogItems)l.createDiv({cls:"ng-changelog-item",text:c});s.addEventListener("click",c=>{c.target===s&&this.closeChangelog()}),this.root.appendChild(s)}closeChangelog(){this.changelogEl&&(this.changelogEl.remove(),this.changelogEl=null,this.plugin.settings.lastSeenVersion=this.plugin.manifest.version,this.plugin.saveSettings())}attachEvents(){this.registerDomEvent(this.canvas,"pointermove",t=>this.handlePointerMove(t)),this.registerDomEvent(this.canvas,"pointerdown",t=>{this.canvas.focus(),this.canvas.classList.add("is-dragging"),this.downPoint={x:t.clientX,y:t.clientY},this.fly&&(this.fly=null,this.controls.enableDamping=!0)}),this.registerDomEvent(this.canvas,"pointerup",t=>this.handlePointerUp(t)),this.registerDomEvent(this.canvas,"keydown",t=>this.handleKeyDown(t)),this.registerDomEvent(this.canvas,"pointerleave",()=>{var t;this.canvas.classList.remove("is-dragging"),(t=this.notes)==null||t.setHovered(-1),this.canvas.toggleClass("is-hover-node",!1)}),this.registerDomEvent(this.canvas,"contextmenu",t=>{t.preventDefault();let i=this.pickNodeAt(t.clientX,t.clientY);if(i<0){this.resetView();return}this.showNodeMenu(i,t)}),this.canvas.addEventListener("webglcontextlost",this.handleContextLost),this.canvas.addEventListener("webglcontextrestored",this.handleContextRestored),this.resizeObserver=new ResizeObserver(()=>this.resize()),this.resizeObserver.observe(this.root),this.registerEvent(this.app.metadataCache.on("resolved",()=>{this.rebuildTimer&&window.clearTimeout(this.rebuildTimer),this.rebuildTimer=window.setTimeout(()=>{this.rebuildTimer=0,this.rebuild()},2500)}))}resize(){if(!this.root)return;let t=this.root.clientWidth||800,i=this.root.clientHeight||600;this.renderer.setSize(t,i,!1),this.composer.setSize(t,i),this.camera.aspect=t/i,this.camera.updateProjectionMatrix()}buildKey(){let t=this.plugin.settings;return`${t.colorMode}|${t.maxNodes}|${t.includeTags}|${t.activityLayout}`}rebuild(){if(!this.scene)return;let t=to(this.app,this.plugin.settings.maxNodes,this.plugin.settings.includeTags,this.plugin.settings.colorMode);this.lastBuildKey=this.buildKey(),this.lastGraph=t,this.localRootPath&&!t.nodes.some(r=>r.path===this.localRootPath)&&(this.localRootPath=null);let i={folders:this.filterFolders,tags:this.filterTags,types:this.filterTypes,mode:this.plugin.settings.filterMode,search:this.filterSearch,hideOrphans:this.hideOrphans,local:this.computeLocalPaths()},s=Pl(t,i);Ll(s.nodes,s.links,{minRadius:16,maxRadius:42,activityBias:this.plugin.settings.activityLayout?1:0}),this.hubIndex=-1;for(let r=0;r<s.nodes.length;r++)(this.hubIndex<0||s.nodes[r].degree>s.nodes[this.hubIndex].degree)&&(this.hubIndex=r);this.notes&&(this.scene.remove(this.notes.group),this.notes.dispose(),this.notes=null),this.notes=new Is(s.nodes,s.links,this.plugin.settings.nodeScale,this.plugin.settings.orbitalMotion,this.plugin.settings.linkOpacity),this.notes.setFolderFilter(this.activeFolder),this.scene.add(this.notes.group),this.pulses&&(this.scene.remove(this.pulses.group),this.pulses.dispose(),this.pulses=null),this.plugin.settings.linkPulses&&(this.pulses=new Us(s.links),this.scene.add(this.pulses.group)),this.updateJets(),this.buildLabels(),this.refreshDashboard(s),this.updateFilterPanel(t),this.updateLocalBadge()}updateJets(){if(!this.jets)return;let t=this.lastGraph;if(!this.plugin.settings.quasar||!t||t.nodes.length===0){this.jets.setPower(0),this.jets.setFeed(null);return}let i=this.hubIndex;(i<0||i>=t.nodes.length)&&(i=0);let s=t.nodes[i];if(!s||s.degree<3){this.jets.setPower(0),this.jets.setFeed(null);return}this.jets.setPower(Math.min(1,Math.log2(1+s.degree)/8)),this.notes?(this.notes.worldPosition(i,this.time,this.tmpVec),this.jets.setFeed(this.tmpVec)):this.jets.setFeed(new L(s.x,s.y,s.z))}prefersReducedMotion(){return typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches}restoreContext(){var t,i,s;this.root&&(window.cancelAnimationFrame(this.raf),(t=this.infall)==null||t.dispose(),this.infall=null,this.infallPath=null,(i=this.jets)==null||i.dispose(),this.jets=null,(s=this.notes)==null||s.dispose(),this.notes=null,this.controls.dispose(),this.composer.dispose(),this.blackhole.dispose(),this.renderer.dispose(),this.quality=1,this.initScene(),this.rebuild(),this.startLoop(),this.root.removeClass("is-context-lost"))}buildLabels(){for(let s of this.labels)s.el.remove();if(this.labels=[],!this.notes||!this.plugin.settings.showLabels)return;let t=Math.max(0,Math.floor(this.plugin.settings.labelCount));if(t===0)return;let i=this.notes.nodes.map((s,r)=>({index:r,degree:s.degree})).sort((s,r)=>r.degree-s.degree).slice(0,t);for(let{index:s}of i){let r=this.labelLayer.createDiv({cls:"ng-label",text:this.notes.nodes[s].title});this.labels.push({index:s,el:r})}}refreshDashboard(t){let i=[...this.app.vault.getMarkdownFiles()].sort((s,r)=>r.stat.mtime-s.stat.mtime).slice(0,8).map(s=>({title:s.basename,path:s.path,when:Ol(s.stat.mtime)}));lo(this.app).then(s=>{this.dashboard.update({userName:this.plugin.settings.userName,notes:t.totalNotes,projects:t.totalProjects,links:t.totalLinks,tags:t.totalTags,folders:t.folders,hubs:t.topHubs,recent:i,vaultQuotes:s})})}trackFrameRate(t){if(!this.plugin.settings.adaptiveQuality){this.quality!==1&&this.setQuality(1);return}this.frameAvg=this.frameAvg===0?t:this.frameAvg*.92+t*.08,!(++this.framesSinceCheck<90)&&(this.framesSinceCheck=0,this.frameAvg>.033&&this.quality>.5?this.setQuality(.5):this.frameAvg<.02&&this.quality<1&&this.setQuality(1))}setQuality(t){this.quality=t,this.frameAvg=0,this.framesSinceCheck=0,this.renderer.setPixelRatio(t<1?1:Math.min(window.devicePixelRatio||1,1.75)),this.resize()}startLoop(){this.clock.start();let t=()=>{var s,r;this.raf=window.requestAnimationFrame(t);let i=Math.min(this.clock.getDelta(),.08);if(!document.hidden){if(this.time+=i,this.blackhole.update(this.time,this.plugin.settings.diskSpeed),this.notes&&(this.notes.group.rotation.y+=i*this.plugin.settings.orbitSpeed*.06,this.notes.update(this.time),this.notes.group.updateMatrixWorld(),this.updateLabels()),this.pulses&&this.notes&&this.pulses.update(i*this.plugin.settings.pulseSpeed,this.notes),this.infall&&(this.infall.update(i),this.infall.takeArrive()&&this.infallPath&&this.openNote(this.infallPath),this.infall.finished&&((s=this.notes)==null||s.group.remove(this.infall.group),this.infall.dispose(),this.infall=null,this.infallPath=null,(r=this.notes)==null||r.setFallingNode(-1))),this.jets&&(this.jets.update(this.time),this.plugin.settings.quasar&&this.notes&&this.lastGraph&&this.updateJets()),this.bloom.strength=this.plugin.settings.bloom*this.quality+(this.infall?this.infall.bloomBoost*.15:0),this.bloom.enabled=this.quality>=1&&this.bloom.strength>.01,this.trackFrameRate(i),this.fly){this.fly.t=Math.min(1,this.fly.t+i/.7);let o=1-Math.pow(1-this.fly.t,3);this.controls.target.lerpVectors(this.fly.fromTarget,this.fly.toTarget,o),this.camera.position.lerpVectors(this.fly.fromPos,this.fly.toPos,o),this.fly.t>=1&&(this.fly=null,this.controls.enableDamping=!0)}this.controls.update(),this.composer.render()}};this.raf=window.requestAnimationFrame(t)}updateLabels(){if(!this.notes)return;let t=this.canvas.clientWidth,i=this.canvas.clientHeight;if(t===0||i===0)return;let s=this.camera.position;for(let h of this.labels){let u=this.notes.worldPosition(h.index,this.time,this.tmpVec),f=u.distanceTo(s),p=this.tmpNdc.copy(u).project(this.camera);if(p.z>1||p.z<-1||f>90){h.el.setCssStyles({opacity:"0"});continue}let g=(p.x*.5+.5)*t,v=(-p.y*.5+.5)*i;h.el.setCssStyles({transform:`translate(-50%, -50%) translate(${g.toFixed(1)}px, ${v.toFixed(1)}px)`,opacity:String(Math.max(.18,Math.min(.95,1.3-f/85)))})}let r=this.notes.getHovered();if(r<0){this.hoverEl.addClass("is-hidden");return}let o=this.notes.worldPosition(r,this.time,this.tmpVec),a=this.tmpNdc.copy(o).project(this.camera);if(a.z>1||a.z<-1){this.hoverEl.addClass("is-hidden");return}let l=(a.x*.5+.5)*t,c=(-a.y*.5+.5)*i;this.hoverEl.textContent=this.notes.nodes[r].title,this.hoverEl.setCssStyles({transform:`translate(-50%, -50%) translate(${l.toFixed(1)}px, ${c.toFixed(1)}px)`}),this.hoverEl.removeClass("is-hidden")}handleKeyDown(t){var r,o;if(t.defaultPrevented||t.ctrlKey||t.metaKey||t.altKey)return;let i=t.key;if(i==="Escape"){if(this.changelogEl){this.closeChangelog(),t.preventDefault();return}if(this.filterSearch||this.searchInput&&this.searchInput.value){this.searchInput&&(this.searchInput.value=""),this.filterSearch="",this.applyFilters(),t.preventDefault();return}this.filterVisible&&(this.toggleFilterPanel(),t.preventDefault());return}if(i==="/"){t.preventDefault(),this.filterVisible||this.toggleFilterPanel(),(r=this.searchInput)==null||r.focus(),(o=this.searchInput)==null||o.select();return}let s=i.toLowerCase();s==="r"?(t.preventDefault(),this.rebuild()):s==="f"&&(t.preventDefault(),this.resetView())}handlePointerMove(t){let i=performance.now();if(i-this.lastRaycast<45||(this.lastRaycast=i,!this.notes))return;let s=this.canvas.getBoundingClientRect();this.pointer.set((t.clientX-s.left)/s.width*2-1,-((t.clientY-s.top)/s.height)*2+1),this.raycaster.setFromCamera(this.pointer,this.camera);let r=this.raycaster.intersectObject(this.notes.mesh,!1),o=r.length>0?r[0].instanceId:void 0,a=typeof o=="number"?o:-1;this.notes.setHovered(a),this.canvas.toggleClass("is-hover-node",a>=0)}handlePointerUp(t){let i=this.downPoint;if(this.canvas.classList.remove("is-dragging"),this.downPoint=null,!i||!this.notes||Math.hypot(t.clientX-i.x,t.clientY-i.y)>5)return;let s=this.pickNodeAt(t.clientX,t.clientY),r=s>=0?s:this.notes.getHovered();if(r<0)return;let o=this.notes.nodes[r];if(o){if(o.kind==="tag"){this.focusNode(o.path);return}if(this.plugin.settings.transition&&!this.prefersReducedMotion()&&!this.infall){let a=this.notes.localPosition(r,this.tmpVec);this.notes.setFallingNode(r),this.infall=new no({position:a.clone(),color:o.color},this.plugin.settings.transitionDuration),this.notes.group.add(this.infall.group),this.infallPath=o.path;return}this.openNote(o.path)}}openNote(t){let i=this.app.vault.getAbstractFileByPath(t);i instanceof gn.TFile&&this.app.workspace.getLeaf(!1).openFile(i)}openNoteInNewTab(t){let i=this.app.vault.getAbstractFileByPath(t);i instanceof gn.TFile&&this.app.workspace.getLeaf(!0).openFile(i)}pickNodeAt(t,i){if(!this.notes)return-1;let s=this.canvas.getBoundingClientRect();this.pointer.set((t-s.left)/s.width*2-1,-((i-s.top)/s.height)*2+1),this.raycaster.setFromCamera(this.pointer,this.camera);let r=this.raycaster.intersectObject(this.notes.mesh,!1);return r.length>0&&typeof r[0].instanceId=="number"?r[0].instanceId:-1}toggleFocalNode(t){if(this.notes){if(this.notes.getFocalNode()===t){this.resetView();return}this.notes.setFocalNode(t),this.controls.target.set(0,0,0),this.controls.update()}}showNodeMenu(t,i){var a,l;let s=(a=this.notes)==null?void 0:a.nodes[t];if(!s)return;let r=Ue(),o=new gn.Menu;if(s.kind!=="tag"){o.addItem(h=>h.setTitle(r.menuOpen).setIcon("file-text").onClick(()=>this.openNote(s.path))),o.addItem(h=>h.setTitle(r.menuOpenNewTab).setIcon("file-plus").onClick(()=>this.openNoteInNewTab(s.path))),o.addSeparator();let c=((l=this.notes)==null?void 0:l.getFocalNode())===t;o.addItem(h=>h.setTitle(c?r.actionResetCenter:r.actionMakeCenter).setIcon("sun").onClick(()=>this.toggleFocalNode(t))),o.addItem(h=>h.setTitle(r.menuLocalGraph).setIcon("git-fork").onClick(()=>this.enterLocalGraph(s.path)))}o.addSeparator(),o.addItem(c=>c.setTitle(r.menuCopyLink).setIcon("link").onClick(()=>{var u;let h=s.kind==="tag"?`#${(u=s.tags[0])!=null?u:s.title.replace(/^#/,"")}`:`[[${s.title}]]`;navigator.clipboard.writeText(h)})),s.kind!=="tag"&&o.addItem(c=>c.setTitle(r.menuCopyPath).setIcon("copy").onClick(()=>{navigator.clipboard.writeText(s.path)})),o.showAtMouseEvent(i)}resetView(){var t,i,s;this.fly=null,this.controls&&(this.controls.enableDamping=!0),(t=this.notes)==null||t.setFocalNode(-1),(i=this.notes)==null||i.setFallingNode(-1),this.infall&&((s=this.notes)==null||s.group.remove(this.infall.group),this.infall.dispose(),this.infall=null,this.infallPath=null),this.camera.position.set(6,30,68),this.controls.target.set(0,0,0),this.controls.update()}setActiveFolder(t){var i;this.activeFolder=t,(i=this.notes)==null||i.setFolderFilter(t)}focusNode(t){if(!this.notes)return;let i=this.notes.nodes.findIndex(s=>s.path===t);i<0||(this.notes.setHovered(i),this.notes.worldPosition(i,this.time,this.tmpVec),this.controls.target.copy(this.tmpVec),this.controls.update())}toggleFocalHovered(){if(!this.notes)return;if(this.notes.getFocalNode()>=0){this.resetView();return}let i=this.notes.getHovered();i>=0&&(this.notes.setFocalNode(i),this.controls.target.set(0,0,0),this.controls.update())}toggleDashboard(){let t=!this.dashboard.isVisible();this.dashboard.setVisible(t),this.plugin.settings.showDashboard=t,this.plugin.saveSettings()}applySettings(){var s,r,o,a,l;if(!this.root)return;let t=this.plugin.settings;(s=this.blackhole)==null||s.setTheme(t.coreTheme),(r=this.blackhole)==null||r.setTilt(t.coreTilt),(o=this.blackhole)==null||o.setStarDensity(t.starDensity),(a=this.blackhole)==null||a.setExtras(t.coreExtras),this.camera&&(this.camera.fov=t.cameraFov,this.camera.updateProjectionMatrix()),this.controls&&(this.controls.autoRotate=t.autoRotate,this.controls.autoRotateSpeed=t.autoRotateSpeed),this.bloom&&(this.bloom.strength=t.bloom*this.quality,this.bloom.radius=t.bloomRadius,this.bloom.enabled=this.quality>=1&&this.bloom.strength>.01),this.notes&&(this.notes.setNodeScale(t.nodeScale),this.notes.setLinkOpacity(t.linkOpacity),this.notes.orbitalMotion=t.orbitalMotion),this.pulses&&(this.pulses.group.visible=t.linkPulses),this.dashboard.setVisible(t.showDashboard),this.dashboard.setPosition(t.dashboardPosition),this.dashboard.relocalize(),this.filterPanel&&this.filterPanel.classList.toggle("is-hidden",!t.showFilterPanel||!this.filterVisible),this.noticeEl&&(this.noticeEl.textContent=Ue().contextLost),this.lastGraph&&this.refreshDashboard(this.lastGraph),this.updateJets(),this.scene&&this.lastBuildKey!==this.buildKey()&&this.rebuild();for(let c of this.toolbarButtons){let h=c.title();c.el.title=h,c.el.setAttribute("aria-label",h)}this.buildLabels();let i=this.leaf;(l=i.updateHeader)==null||l.call(i)}async onClose(){var t,i,s,r,o,a,l,c,h,u,f,p,g;window.cancelAnimationFrame(this.raf),(t=this.canvas)==null||t.removeEventListener("webglcontextlost",this.handleContextLost),(i=this.canvas)==null||i.removeEventListener("webglcontextrestored",this.handleContextRestored),this.rebuildTimer&&window.clearTimeout(this.rebuildTimer),(s=this.resizeObserver)==null||s.disconnect(),this.resizeObserver=null,(r=this.controls)==null||r.dispose(),(o=this.composer)==null||o.dispose(),(a=this.notes)==null||a.dispose(),this.notes=null,(l=this.pulses)==null||l.dispose(),this.pulses=null,(c=this.infall)==null||c.dispose(),this.infall=null,this.infallPath=null,(h=this.jets)==null||h.dispose(),this.jets=null,(u=this.blackhole)==null||u.dispose(),(f=this.dashboard)==null||f.destroy(),(p=this.renderer)==null||p.dispose(),(g=this.renderer)==null||g.forceContextLoss(),this.contentEl.removeClass("ng-host"),this.contentEl.empty()}};var co=require("obsidian");var vn="note-galaxy-dashboard",rs=class extends co.ItemView{constructor(e,t){super(e),this.plugin=t}getViewType(){return vn}getDisplayText(){return Ue().dashboardTitle}getIcon(){return"layout-dashboard"}async onOpen(){this.plugin.refreshLanguage(),this.contentEl.empty(),this.contentEl.addClass("ng-host","ng-dashboard-host"),this.dashboard=new ss(this.contentEl,{onOpenNote:e=>this.handleNoteClick(e),onRefresh:()=>void this.refresh(),onReset:()=>this.focusGraphView(),onToggle:()=>{},onFolder:e=>this.filterFolderInGraph(e)}),this.dashboard.setVisible(!0),this.refresh(),this.registerEvent(this.app.metadataCache.on("resolved",()=>void this.refresh()))}handleNoteClick(e){if(e.startsWith("tag:")){this.highlightTagInGraph(e);return}let t=this.app.vault.getAbstractFileByPath(e);t instanceof co.TFile&&(this.focusNodeInGraph(e),this.app.workspace.getLeaf(!1).openFile(t))}focusGraphView(){for(let e of this.app.workspace.getLeavesOfType(qt))e.view instanceof ni&&e.view.resetView()}focusNodeInGraph(e){for(let t of this.app.workspace.getLeavesOfType(qt))t.view instanceof ni&&t.view.focusNode(e)}filterFolderInGraph(e){for(let t of this.app.workspace.getLeavesOfType(qt))t.view instanceof ni&&t.view.setActiveFolder(e)}highlightTagInGraph(e){for(let t of this.app.workspace.getLeavesOfType(qt))t.view instanceof ni&&t.view.focusNode(e)}async refresh(e){if(!this.dashboard)return;let t=e!=null?e:to(this.app,this.plugin.settings.maxNodes,this.plugin.settings.includeTags,this.plugin.settings.colorMode),i=[...this.app.vault.getMarkdownFiles()].sort((r,o)=>o.stat.mtime-r.stat.mtime).slice(0,8).map(r=>({title:r.basename,path:r.path,when:Ol(r.stat.mtime)})),s=await lo(this.app);this.dashboard.update({userName:this.plugin.settings.userName,notes:t.totalNotes,projects:t.totalProjects,links:t.totalLinks,tags:t.totalTags,folders:t.folders,hubs:t.topHubs,recent:i,vaultQuotes:s})}relocalize(){var t,i;(t=this.dashboard)==null||t.relocalize(),this.refresh();let e=this.leaf;(i=e.updateHeader)==null||i.call(e)}async onClose(){var e;(e=this.dashboard)==null||e.destroy(),this.contentEl.removeClass("ng-host","ng-dashboard-host"),this.contentEl.empty()}};var au=require("obsidian");var Bl={language:"auto",coreTheme:"gargantua",coreTilt:1,coreExtras:!0,userName:"",showDashboard:!1,dashboardPosition:"left",colorMode:"folder",showLabels:!0,labelCount:60,linkOpacity:.12,starDensity:1,transition:!0,transitionDuration:.72,quasar:!0,activityLayout:!0,adaptiveQuality:!0,includeTags:!0,orbitalMotion:!0,linkPulses:!0,pulseSpeed:1,autoRotate:!1,autoRotateSpeed:.8,cameraFov:55,bloom:.32,bloomRadius:.35,diskSpeed:1,nodeScale:1,orbitSpeed:.6,maxNodes:1200,filterFolders:[],filterTags:[],filterTypes:[],filterMode:"include",showFilterPanel:!0,lastSeenVersion:""},ho=class extends au.PluginSettingTab{constructor(e,t){super(e,t),this.plugin=t}getSettingDefinitions(){let e=Ue(),t={auto:e.languageAuto};for(let i of ro)t[i.code]=i.label;return[{type:"group",heading:e.settingsGroupGeneral,items:[{name:e.settingLanguage,desc:e.settingLanguageDesc,control:{key:"language",type:"dropdown",options:t}},{name:e.settingName,desc:e.settingNameDesc,control:{key:"userName",type:"text",placeholder:e.settingNamePlaceholder}},{name:e.settingDashboard,desc:e.settingDashboardDesc,control:{key:"showDashboard",type:"toggle"}},{name:e.settingDashboardPosition,desc:e.settingDashboardPositionDesc,control:{key:"dashboardPosition",type:"dropdown",options:{left:e.positionLeft,right:e.positionRight}}}]},{type:"group",heading:e.settingsGroupAppearance,items:[{name:e.settingCoreTheme,desc:e.settingCoreThemeDesc,control:{key:"coreTheme",type:"dropdown",options:{gargantua:e.themeGargantua,pulsar:e.themePulsar,singularity:e.themeSingularity}}},{name:e.settingCoreTilt,desc:e.settingCoreTiltDesc,control:{key:"coreTilt",type:"slider",min:0,max:2,step:.05}},{name:e.settingCoreExtras,desc:e.settingCoreExtrasDesc,control:{key:"coreExtras",type:"toggle"}},{name:e.settingColorMode,desc:e.settingColorModeDesc,control:{key:"colorMode",type:"dropdown",options:{folder:e.colorModeFolder,celestial:e.colorModeCelestial,recency:e.colorModeRecency,monochrome:e.colorModeMonochrome}}},{name:e.settingStars,desc:e.settingStarsDesc,control:{key:"nodeScale",type:"slider",min:.4,max:2.2,step:.05}},{name:e.settingLabels,desc:e.settingLabelsDesc,control:{key:"showLabels",type:"toggle"}},{name:e.settingLabelCount,desc:e.settingLabelCountDesc,control:{key:"labelCount",type:"slider",min:0,max:120,step:5}},{name:e.settingLinkOpacity,desc:e.settingLinkOpacityDesc,control:{key:"linkOpacity",type:"slider",min:0,max:.8,step:.02}},{name:e.settingBloom,desc:e.settingBloomDesc,control:{key:"bloom",type:"slider",min:0,max:2,step:.05}},{name:e.settingBloomRadius,desc:e.settingBloomRadiusDesc,control:{key:"bloomRadius",type:"slider",min:0,max:1,step:.05}},{name:e.settingStarDensity,desc:e.settingStarDensityDesc,control:{key:"starDensity",type:"slider",min:0,max:1,step:.05}}]},{type:"group",heading:e.settingsGroupMotion,items:[{name:e.settingDisk,desc:e.settingDiskDesc,control:{key:"diskSpeed",type:"slider",min:0,max:3,step:.05}},{name:e.settingOrbit,desc:e.settingOrbitDesc,control:{key:"orbitSpeed",type:"slider",min:0,max:2,step:.05}},{name:e.settingOrbitalMotion,desc:e.settingOrbitalMotionDesc,control:{key:"orbitalMotion",type:"toggle"}},{name:e.settingCameraFov,desc:e.settingCameraFovDesc,control:{key:"cameraFov",type:"slider",min:40,max:85,step:1}},{name:e.settingAutoRotate,desc:e.settingAutoRotateDesc,control:{key:"autoRotate",type:"toggle"}},{name:e.settingAutoRotateSpeed,desc:e.settingAutoRotateSpeedDesc,control:{key:"autoRotateSpeed",type:"slider",min:.1,max:3,step:.1}},{name:e.settingTransition,desc:e.settingTransitionDesc,control:{key:"transition",type:"toggle"}},{name:e.settingTransitionDuration,desc:e.settingTransitionDurationDesc,control:{key:"transitionDuration",type:"slider",min:.2,max:2,step:.05}},{name:e.settingPulses,desc:e.settingPulsesDesc,control:{key:"linkPulses",type:"toggle"}},{name:e.settingPulseSpeed,desc:e.settingPulseSpeedDesc,control:{key:"pulseSpeed",type:"slider",min:0,max:3,step:.1}},{name:e.settingQuasar,desc:e.settingQuasarDesc,control:{key:"quasar",type:"toggle"}},{name:e.settingActivity,desc:e.settingActivityDesc,control:{key:"activityLayout",type:"toggle"}},{name:e.settingAdaptive,desc:e.settingAdaptiveDesc,control:{key:"adaptiveQuality",type:"toggle"}},{name:e.settingMaxNodes,desc:e.settingMaxNodesDesc,control:{key:"maxNodes",type:"slider",min:100,max:3e3,step:100}}]},{type:"group",heading:e.settingsGroupFilters,items:[{name:e.settingIncludeTags,desc:e.settingIncludeTagsDesc,control:{key:"includeTags",type:"toggle"}},{name:e.filterMode,desc:e.filterModeDesc,control:{key:"filterMode",type:"dropdown",options:{include:e.filterModeInclude,exclude:e.filterModeExclude}}},{name:e.settingFilterPanel,desc:e.settingFilterPanelDesc,control:{key:"showFilterPanel",type:"toggle"}}]},{name:e.resetSettings,desc:e.resetSettingsDesc,action:()=>{this.plugin.settings=Object.assign({},Bl,{filterFolders:[],filterTags:[],filterTypes:[]}),this.plugin.saveSettings().then(()=>{this.plugin.applyLanguage(),this.plugin.applySettingsToViews(),this.update()})}}]}async setControlValue(e,t){let i=this.plugin.settings;switch(e){case"language":i.language=t;break;case"coreTheme":i.coreTheme=t!=null?t:"gargantua";break;case"colorMode":i.colorMode=t;break;case"dashboardPosition":i.dashboardPosition=t==="right"?"right":"left";break;case"userName":i.userName=String(t!=null?t:"").trim();break;case"showDashboard":i.showDashboard=!!t;break;case"showLabels":i.showLabels=!!t;break;case"transition":i.transition=!!t;break;case"quasar":i.quasar=!!t;break;case"activityLayout":i.activityLayout=!!t;break;case"adaptiveQuality":i.adaptiveQuality=!!t;break;case"includeTags":i.includeTags=!!t;break;case"orbitalMotion":i.orbitalMotion=!!t;break;case"linkPulses":i.linkPulses=!!t;break;case"autoRotate":i.autoRotate=!!t;break;case"coreExtras":i.coreExtras=!!t;break;case"bloom":case"bloomRadius":case"diskSpeed":case"nodeScale":case"orbitSpeed":case"starDensity":case"coreTilt":case"linkOpacity":case"pulseSpeed":case"cameraFov":case"transitionDuration":case"autoRotateSpeed":i[e]=Number(t);break;case"labelCount":i.labelCount=Math.round(Number(t));break;case"maxNodes":i.maxNodes=Math.round(Number(t));break;case"filterMode":i.filterMode=t;break;case"showFilterPanel":i.showFilterPanel=!!t;break;case"lastSeenVersion":i.lastSeenVersion=String(t!=null?t:"");break;default:break}try{await this.plugin.saveSettings(),e==="language"?(this.plugin.applyLanguage(),this.update()):this.plugin.applySettingsToViews()}catch(s){console.error("Note Galaxy: failed to save settings",s)}}};var uo=class extends lu.Plugin{constructor(){super(...arguments);this.ribbonEl=null}async onload(){await this.loadSettings(),ao(this.settings.language),this.registerView(qt,t=>new ni(t,this)),this.registerView(vn,t=>new rs(t,this)),this.ribbonEl=this.addRibbonIcon("orbit",Ue().ribbonOpen,()=>{this.activateView()}),this.registerCommands(),this.addSettingTab(new ho(this.app,this))}registerCommands(){for(let t of["open","open-dashboard","rebuild"])typeof this.removeCommand=="function"&&this.removeCommand(t);this.addCommand({id:"open",name:Ue().commandOpen,callback:()=>{this.activateView()}}),this.addCommand({id:"open-dashboard",name:Ue().commandOpenDashboard,callback:()=>{this.activateDashboardView()}}),this.addCommand({id:"rebuild",name:Ue().commandRebuild,callback:()=>{for(let t of this.app.workspace.getLeavesOfType(qt)){let i=t.view;i instanceof ni&&i.rebuild()}for(let t of this.app.workspace.getLeavesOfType(vn)){let i=t.view;i instanceof rs&&i.refresh()}}})}onunload(){}applyLanguage(){if(ao(this.settings.language),this.registerCommands(),this.ribbonEl){let t=Ue().ribbonOpen;this.ribbonEl.setAttribute("aria-label",t),this.ribbonEl.setAttribute("title",t)}this.applySettingsToViews()}refreshLanguage(){if(this.settings.language!=="auto")return;let t=nu(),i=ao(this.settings.language);t!==i&&(this.registerCommands(),this.applySettingsToViews())}async activateView(){let{workspace:t}=this.app,i=t.getLeavesOfType(qt)[0];i||(i=t.getLeaf("tab"),await i.setViewState({type:qt,active:!0})),await t.revealLeaf(i)}async activateDashboardView(){var s;let{workspace:t}=this.app,i=t.getLeavesOfType(vn)[0];i||(i=(s=t.getRightLeaf(!1))!=null?s:t.getLeaf("tab"),await i.setViewState({type:vn,active:!0})),await t.revealLeaf(i)}applySettingsToViews(){for(let t of this.app.workspace.getLeavesOfType(qt)){let i=t.view;i instanceof ni&&i.applySettings()}for(let t of this.app.workspace.getLeavesOfType(vn)){let i=t.view;i instanceof rs&&i.relocalize()}}async loadSettings(){let t=await this.loadData();this.settings=Object.assign({},Bl,t)}async saveSettings(){await this.saveData(this.settings)}};
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

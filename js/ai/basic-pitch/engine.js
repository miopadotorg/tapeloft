// Basic Pitch (c) Spotify and TensorFlow.js (c) Google, both Apache 2.0. See LICENSE.txt. Built by tools/build-basic-pitch.sh.
var nP=Object.create;var ly=Object.defineProperty;var sP=Object.getOwnPropertyDescriptor;var aP=Object.getOwnPropertyNames;var iP=Object.getPrototypeOf,uP=Object.prototype.hasOwnProperty;var ef=(r=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(r,{get:(t,e)=>(typeof require<"u"?require:t)[e]}):r)(function(r){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+r+'" is not supported')});var Oe=(r,t)=>()=>{try{return t||r((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}},Gt=(r,t)=>{for(var e in t)ly(r,e,{get:t[e],enumerable:!0})},pP=(r,t,e,o)=>{if(t&&typeof t=="object"||typeof t=="function")for(let n of aP(t))!uP.call(r,n)&&n!==e&&ly(r,n,{get:()=>t[n],enumerable:!(o=sP(t,n))||o.enumerable});return r};var cp=(r,t,e)=>(e=r!=null?nP(iP(r)):{},pP(t||!r||!r.__esModule?ly(e,"default",{value:r,enumerable:!0}):e,r));var u0=Oe((P7,i0)=>{i0.exports=fe;var Qr=null;try{Qr=new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([0,97,115,109,1,0,0,0,1,13,2,96,0,1,127,96,4,127,127,127,127,1,127,3,7,6,0,1,1,1,1,1,6,6,1,127,1,65,0,11,7,50,6,3,109,117,108,0,1,5,100,105,118,95,115,0,2,5,100,105,118,95,117,0,3,5,114,101,109,95,115,0,4,5,114,101,109,95,117,0,5,8,103,101,116,95,104,105,103,104,0,0,10,191,1,6,4,0,35,0,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,126,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,127,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,128,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,129,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,130,34,4,66,32,135,167,36,0,32,4,167,11])),{}).exports}catch{}function fe(r,t,e){this.low=r|0,this.high=t|0,this.unsigned=!!e}fe.prototype.__isLong__;Object.defineProperty(fe.prototype,"__isLong__",{value:!0});function vr(r){return(r&&r.__isLong__)===!0}fe.isLong=vr;var ZC={},JC={};function ji(r,t){var e,o,n;return t?(r>>>=0,(n=0<=r&&r<256)&&(o=JC[r],o)?o:(e=de(r,(r|0)<0?-1:0,!0),n&&(JC[r]=e),e)):(r|=0,(n=-128<=r&&r<128)&&(o=ZC[r],o)?o:(e=de(r,r<0?-1:0,!1),n&&(ZC[r]=e),e))}fe.fromInt=ji;function Zr(r,t){if(isNaN(r))return t?Ki:Jr;if(t){if(r<0)return Ki;if(r>=o0)return a0}else{if(r<=-e0)return Sr;if(r+1>=e0)return s0}return r<0?Zr(-r,t).neg():de(r%Cp|0,r/Cp|0,t)}fe.fromNumber=Zr;function de(r,t,e){return new fe(r,t,e)}fe.fromBits=de;var pf=Math.pow;function Sy(r,t,e){if(r.length===0)throw Error("empty string");if(r==="NaN"||r==="Infinity"||r==="+Infinity"||r==="-Infinity")return Jr;if(typeof t=="number"?(e=t,t=!1):t=!!t,e=e||10,e<2||36<e)throw RangeError("radix");var o;if((o=r.indexOf("-"))>0)throw Error("interior hyphen");if(o===0)return Sy(r.substring(1),t,e).neg();for(var n=Zr(pf(e,8)),s=Jr,a=0;a<r.length;a+=8){var i=Math.min(8,r.length-a),p=parseInt(r.substring(a,a+i),e);if(i<8){var u=Zr(pf(e,i));s=s.mul(u).add(Zr(p))}else s=s.mul(n),s=s.add(Zr(p))}return s.unsigned=t,s}fe.fromString=Sy;function No(r,t){return typeof r=="number"?Zr(r,t):typeof r=="string"?Sy(r,t):de(r.low,r.high,typeof t=="boolean"?t:r.unsigned)}fe.fromValue=No;var t0=65536,VP=1<<24,Cp=t0*t0,o0=Cp*Cp,e0=o0/2,r0=ji(VP),Jr=ji(0);fe.ZERO=Jr;var Ki=ji(0,!0);fe.UZERO=Ki;var Ip=ji(1);fe.ONE=Ip;var n0=ji(1,!0);fe.UONE=n0;var Cy=ji(-1);fe.NEG_ONE=Cy;var s0=de(-1,2147483647,!1);fe.MAX_VALUE=s0;var a0=de(-1,-1,!0);fe.MAX_UNSIGNED_VALUE=a0;var Sr=de(0,-2147483648,!1);fe.MIN_VALUE=Sr;var it=fe.prototype;it.toInt=function(){return this.unsigned?this.low>>>0:this.low};it.toNumber=function(){return this.unsigned?(this.high>>>0)*Cp+(this.low>>>0):this.high*Cp+(this.low>>>0)};it.toString=function(t){if(t=t||10,t<2||36<t)throw RangeError("radix");if(this.isZero())return"0";if(this.isNegative())if(this.eq(Sr)){var e=Zr(t),o=this.div(e),n=o.mul(e).sub(this);return o.toString(t)+n.toInt().toString(t)}else return"-"+this.neg().toString(t);for(var s=Zr(pf(t,6),this.unsigned),a=this,i="";;){var p=a.div(s),u=a.sub(p.mul(s)).toInt()>>>0,c=u.toString(t);if(a=p,a.isZero())return c+i;for(;c.length<6;)c="0"+c;i=""+c+i}};it.getHighBits=function(){return this.high};it.getHighBitsUnsigned=function(){return this.high>>>0};it.getLowBits=function(){return this.low};it.getLowBitsUnsigned=function(){return this.low>>>0};it.getNumBitsAbs=function(){if(this.isNegative())return this.eq(Sr)?64:this.neg().getNumBitsAbs();for(var t=this.high!=0?this.high:this.low,e=31;e>0&&(t&1<<e)==0;e--);return this.high!=0?e+33:e+1};it.isZero=function(){return this.high===0&&this.low===0};it.eqz=it.isZero;it.isNegative=function(){return!this.unsigned&&this.high<0};it.isPositive=function(){return this.unsigned||this.high>=0};it.isOdd=function(){return(this.low&1)===1};it.isEven=function(){return(this.low&1)===0};it.equals=function(t){return vr(t)||(t=No(t)),this.unsigned!==t.unsigned&&this.high>>>31===1&&t.high>>>31===1?!1:this.high===t.high&&this.low===t.low};it.eq=it.equals;it.notEquals=function(t){return!this.eq(t)};it.neq=it.notEquals;it.ne=it.notEquals;it.lessThan=function(t){return this.comp(t)<0};it.lt=it.lessThan;it.lessThanOrEqual=function(t){return this.comp(t)<=0};it.lte=it.lessThanOrEqual;it.le=it.lessThanOrEqual;it.greaterThan=function(t){return this.comp(t)>0};it.gt=it.greaterThan;it.greaterThanOrEqual=function(t){return this.comp(t)>=0};it.gte=it.greaterThanOrEqual;it.ge=it.greaterThanOrEqual;it.compare=function(t){if(vr(t)||(t=No(t)),this.eq(t))return 0;var e=this.isNegative(),o=t.isNegative();return e&&!o?-1:!e&&o?1:this.unsigned?t.high>>>0>this.high>>>0||t.high===this.high&&t.low>>>0>this.low>>>0?-1:1:this.sub(t).isNegative()?-1:1};it.comp=it.compare;it.negate=function(){return!this.unsigned&&this.eq(Sr)?Sr:this.not().add(Ip)};it.neg=it.negate;it.add=function(t){vr(t)||(t=No(t));var e=this.high>>>16,o=this.high&65535,n=this.low>>>16,s=this.low&65535,a=t.high>>>16,i=t.high&65535,p=t.low>>>16,u=t.low&65535,c=0,l=0,m=0,f=0;return f+=s+u,m+=f>>>16,f&=65535,m+=n+p,l+=m>>>16,m&=65535,l+=o+i,c+=l>>>16,l&=65535,c+=e+a,c&=65535,de(m<<16|f,c<<16|l,this.unsigned)};it.subtract=function(t){return vr(t)||(t=No(t)),this.add(t.neg())};it.sub=it.subtract;it.multiply=function(t){if(this.isZero())return Jr;if(vr(t)||(t=No(t)),Qr){var e=Qr.mul(this.low,this.high,t.low,t.high);return de(e,Qr.get_high(),this.unsigned)}if(t.isZero())return Jr;if(this.eq(Sr))return t.isOdd()?Sr:Jr;if(t.eq(Sr))return this.isOdd()?Sr:Jr;if(this.isNegative())return t.isNegative()?this.neg().mul(t.neg()):this.neg().mul(t).neg();if(t.isNegative())return this.mul(t.neg()).neg();if(this.lt(r0)&&t.lt(r0))return Zr(this.toNumber()*t.toNumber(),this.unsigned);var o=this.high>>>16,n=this.high&65535,s=this.low>>>16,a=this.low&65535,i=t.high>>>16,p=t.high&65535,u=t.low>>>16,c=t.low&65535,l=0,m=0,f=0,d=0;return d+=a*c,f+=d>>>16,d&=65535,f+=s*c,m+=f>>>16,f&=65535,f+=a*u,m+=f>>>16,f&=65535,m+=n*c,l+=m>>>16,m&=65535,m+=s*u,l+=m>>>16,m&=65535,m+=a*p,l+=m>>>16,m&=65535,l+=o*c+n*u+s*p+a*i,l&=65535,de(f<<16|d,l<<16|m,this.unsigned)};it.mul=it.multiply;it.divide=function(t){if(vr(t)||(t=No(t)),t.isZero())throw Error("division by zero");if(Qr){if(!this.unsigned&&this.high===-2147483648&&t.low===-1&&t.high===-1)return this;var e=(this.unsigned?Qr.div_u:Qr.div_s)(this.low,this.high,t.low,t.high);return de(e,Qr.get_high(),this.unsigned)}if(this.isZero())return this.unsigned?Ki:Jr;var o,n,s;if(this.unsigned){if(t.unsigned||(t=t.toUnsigned()),t.gt(this))return Ki;if(t.gt(this.shru(1)))return n0;s=Ki}else{if(this.eq(Sr)){if(t.eq(Ip)||t.eq(Cy))return Sr;if(t.eq(Sr))return Ip;var a=this.shr(1);return o=a.div(t).shl(1),o.eq(Jr)?t.isNegative()?Ip:Cy:(n=this.sub(t.mul(o)),s=o.add(n.div(t)),s)}else if(t.eq(Sr))return this.unsigned?Ki:Jr;if(this.isNegative())return t.isNegative()?this.neg().div(t.neg()):this.neg().div(t).neg();if(t.isNegative())return this.div(t.neg()).neg();s=Jr}for(n=this;n.gte(t);){o=Math.max(1,Math.floor(n.toNumber()/t.toNumber()));for(var i=Math.ceil(Math.log(o)/Math.LN2),p=i<=48?1:pf(2,i-48),u=Zr(o),c=u.mul(t);c.isNegative()||c.gt(n);)o-=p,u=Zr(o,this.unsigned),c=u.mul(t);u.isZero()&&(u=Ip),s=s.add(u),n=n.sub(c)}return s};it.div=it.divide;it.modulo=function(t){if(vr(t)||(t=No(t)),Qr){var e=(this.unsigned?Qr.rem_u:Qr.rem_s)(this.low,this.high,t.low,t.high);return de(e,Qr.get_high(),this.unsigned)}return this.sub(this.div(t).mul(t))};it.mod=it.modulo;it.rem=it.modulo;it.not=function(){return de(~this.low,~this.high,this.unsigned)};it.and=function(t){return vr(t)||(t=No(t)),de(this.low&t.low,this.high&t.high,this.unsigned)};it.or=function(t){return vr(t)||(t=No(t)),de(this.low|t.low,this.high|t.high,this.unsigned)};it.xor=function(t){return vr(t)||(t=No(t)),de(this.low^t.low,this.high^t.high,this.unsigned)};it.shiftLeft=function(t){return vr(t)&&(t=t.toInt()),(t&=63)===0?this:t<32?de(this.low<<t,this.high<<t|this.low>>>32-t,this.unsigned):de(0,this.low<<t-32,this.unsigned)};it.shl=it.shiftLeft;it.shiftRight=function(t){return vr(t)&&(t=t.toInt()),(t&=63)===0?this:t<32?de(this.low>>>t|this.high<<32-t,this.high>>t,this.unsigned):de(this.high>>t-32,this.high>=0?0:-1,this.unsigned)};it.shr=it.shiftRight;it.shiftRightUnsigned=function(t){if(vr(t)&&(t=t.toInt()),t&=63,t===0)return this;var e=this.high;if(t<32){var o=this.low;return de(o>>>t|e<<32-t,e>>>t,this.unsigned)}else return t===32?de(e,0,this.unsigned):de(e>>>t-32,0,this.unsigned)};it.shru=it.shiftRightUnsigned;it.shr_u=it.shiftRightUnsigned;it.toSigned=function(){return this.unsigned?de(this.low,this.high,!1):this};it.toUnsigned=function(){return this.unsigned?this:de(this.low,this.high,!0)};it.toBytes=function(t){return t?this.toBytesLE():this.toBytesBE()};it.toBytesLE=function(){var t=this.high,e=this.low;return[e&255,e>>>8&255,e>>>16&255,e>>>24,t&255,t>>>8&255,t>>>16&255,t>>>24]};it.toBytesBE=function(){var t=this.high,e=this.low;return[t>>>24,t>>>16&255,t>>>8&255,t&255,e>>>24,e>>>16&255,e>>>8&255,e&255]};fe.fromBytes=function(t,e,o){return o?fe.fromBytesLE(t,e):fe.fromBytesBE(t,e)};fe.fromBytesLE=function(t,e){return new fe(t[0]|t[1]<<8|t[2]<<16|t[3]<<24,t[4]|t[5]<<8|t[6]<<16|t[7]<<24,e)};fe.fromBytesBE=function(t,e){return new fe(t[4]<<24|t[5]<<16|t[6]<<8|t[7],t[0]<<24|t[1]<<16|t[2]<<8|t[3],e)}});var O0=Oe((F0,xb)=>{(function(r,t,e){function o(i){var p=this,u=a();p.next=function(){var c=2091639*p.s0+p.c*23283064365386963e-26;return p.s0=p.s1,p.s1=p.s2,p.s2=c-(p.c=c|0)},p.c=1,p.s0=u(" "),p.s1=u(" "),p.s2=u(" "),p.s0-=u(i),p.s0<0&&(p.s0+=1),p.s1-=u(i),p.s1<0&&(p.s1+=1),p.s2-=u(i),p.s2<0&&(p.s2+=1),u=null}function n(i,p){return p.c=i.c,p.s0=i.s0,p.s1=i.s1,p.s2=i.s2,p}function s(i,p){var u=new o(i),c=p&&p.state,l=u.next;return l.int32=function(){return u.next()*4294967296|0},l.double=function(){return l()+(l()*2097152|0)*11102230246251565e-32},l.quick=l,c&&(typeof c=="object"&&n(c,u),l.state=function(){return n(u,{})}),l}function a(){var i=4022871197,p=function(u){u=String(u);for(var c=0;c<u.length;c++){i+=u.charCodeAt(c);var l=.02519603282416938*i;i=l>>>0,l-=i,l*=i,i=l>>>0,l-=i,i+=l*4294967296}return(i>>>0)*23283064365386963e-26};return p}t&&t.exports?t.exports=s:e&&e.amd?e(function(){return s}):this.alea=s})(F0,typeof xb=="object"&&xb,typeof define=="function"&&define)});var M0=Oe((P0,yb)=>{(function(r,t,e){function o(a){var i=this,p="";i.x=0,i.y=0,i.z=0,i.w=0,i.next=function(){var c=i.x^i.x<<11;return i.x=i.y,i.y=i.z,i.z=i.w,i.w^=i.w>>>19^c^c>>>8},a===(a|0)?i.x=a:p+=a;for(var u=0;u<p.length+64;u++)i.x^=p.charCodeAt(u)|0,i.next()}function n(a,i){return i.x=a.x,i.y=a.y,i.z=a.z,i.w=a.w,i}function s(a,i){var p=new o(a),u=i&&i.state,c=function(){return(p.next()>>>0)/4294967296};return c.double=function(){do var l=p.next()>>>11,m=(p.next()>>>0)/4294967296,f=(l+m)/(1<<21);while(f===0);return f},c.int32=p.next,c.quick=c,u&&(typeof u=="object"&&n(u,p),c.state=function(){return n(p,{})}),c}t&&t.exports?t.exports=s:e&&e.amd?e(function(){return s}):this.xor128=s})(P0,typeof yb=="object"&&yb,typeof define=="function"&&define)});var B0=Oe((L0,bb)=>{(function(r,t,e){function o(a){var i=this,p="";i.next=function(){var c=i.x^i.x>>>2;return i.x=i.y,i.y=i.z,i.z=i.w,i.w=i.v,(i.d=i.d+362437|0)+(i.v=i.v^i.v<<4^(c^c<<1))|0},i.x=0,i.y=0,i.z=0,i.w=0,i.v=0,a===(a|0)?i.x=a:p+=a;for(var u=0;u<p.length+64;u++)i.x^=p.charCodeAt(u)|0,u==p.length&&(i.d=i.x<<10^i.x>>>4),i.next()}function n(a,i){return i.x=a.x,i.y=a.y,i.z=a.z,i.w=a.w,i.v=a.v,i.d=a.d,i}function s(a,i){var p=new o(a),u=i&&i.state,c=function(){return(p.next()>>>0)/4294967296};return c.double=function(){do var l=p.next()>>>11,m=(p.next()>>>0)/4294967296,f=(l+m)/(1<<21);while(f===0);return f},c.int32=p.next,c.quick=c,u&&(typeof u=="object"&&n(u,p),c.state=function(){return n(p,{})}),c}t&&t.exports?t.exports=s:e&&e.amd?e(function(){return s}):this.xorwow=s})(L0,typeof bb=="object"&&bb,typeof define=="function"&&define)});var W0=Oe((V0,wb)=>{(function(r,t,e){function o(a){var i=this;i.next=function(){var u=i.x,c=i.i,l,m,f;return l=u[c],l^=l>>>7,m=l^l<<24,l=u[c+1&7],m^=l^l>>>10,l=u[c+3&7],m^=l^l>>>3,l=u[c+4&7],m^=l^l<<7,l=u[c+7&7],l=l^l<<13,m^=l^l<<9,u[c]=m,i.i=c+1&7,m};function p(u,c){var l,m,f=[];if(c===(c|0))m=f[0]=c;else for(c=""+c,l=0;l<c.length;++l)f[l&7]=f[l&7]<<15^c.charCodeAt(l)+f[l+1&7]<<13;for(;f.length<8;)f.push(0);for(l=0;l<8&&f[l]===0;++l);for(l==8?m=f[7]=-1:m=f[l],u.x=f,u.i=0,l=256;l>0;--l)u.next()}p(i,a)}function n(a,i){return i.x=a.x.slice(),i.i=a.i,i}function s(a,i){a==null&&(a=+new Date);var p=new o(a),u=i&&i.state,c=function(){return(p.next()>>>0)/4294967296};return c.double=function(){do var l=p.next()>>>11,m=(p.next()>>>0)/4294967296,f=(l+m)/(1<<21);while(f===0);return f},c.int32=p.next,c.quick=c,u&&(u.x&&n(u,p),c.state=function(){return n(p,{})}),c}t&&t.exports?t.exports=s:e&&e.amd?e(function(){return s}):this.xorshift7=s})(V0,typeof wb=="object"&&wb,typeof define=="function"&&define)});var G0=Oe((z0,Ib)=>{(function(r,t,e){function o(a){var i=this;i.next=function(){var u=i.w,c=i.X,l=i.i,m,f;return i.w=u=u+1640531527|0,f=c[l+34&127],m=c[l=l+1&127],f^=f<<13,m^=m<<17,f^=f>>>15,m^=m>>>12,f=c[l]=f^m,i.i=l,f+(u^u>>>16)|0};function p(u,c){var l,m,f,d,h,g=[],x=128;for(c===(c|0)?(m=c,c=null):(c=c+"\0",m=0,x=Math.max(x,c.length)),f=0,d=-32;d<x;++d)c&&(m^=c.charCodeAt((d+32)%c.length)),d===0&&(h=m),m^=m<<10,m^=m>>>15,m^=m<<4,m^=m>>>13,d>=0&&(h=h+1640531527|0,l=g[d&127]^=m+h,f=l==0?f+1:0);for(f>=128&&(g[(c&&c.length||0)&127]=-1),f=127,d=512;d>0;--d)m=g[f+34&127],l=g[f=f+1&127],m^=m<<13,l^=l<<17,m^=m>>>15,l^=l>>>12,g[f]=m^l;u.w=h,u.X=g,u.i=f}p(i,a)}function n(a,i){return i.i=a.i,i.w=a.w,i.X=a.X.slice(),i}function s(a,i){a==null&&(a=+new Date);var p=new o(a),u=i&&i.state,c=function(){return(p.next()>>>0)/4294967296};return c.double=function(){do var l=p.next()>>>11,m=(p.next()>>>0)/4294967296,f=(l+m)/(1<<21);while(f===0);return f},c.int32=p.next,c.quick=c,u&&(u.X&&n(u,p),c.state=function(){return n(p,{})}),c}t&&t.exports?t.exports=s:e&&e.amd?e(function(){return s}):this.xor4096=s})(z0,typeof Ib=="object"&&Ib,typeof define=="function"&&define)});var H0=Oe((U0,Cb)=>{(function(r,t,e){function o(a){var i=this,p="";i.next=function(){var c=i.b,l=i.c,m=i.d,f=i.a;return c=c<<25^c>>>7^l,l=l-m|0,m=m<<24^m>>>8^f,f=f-c|0,i.b=c=c<<20^c>>>12^l,i.c=l=l-m|0,i.d=m<<16^l>>>16^f,i.a=f-c|0},i.a=0,i.b=0,i.c=-1640531527,i.d=1367130551,a===Math.floor(a)?(i.a=a/4294967296|0,i.b=a|0):p+=a;for(var u=0;u<p.length+20;u++)i.b^=p.charCodeAt(u)|0,i.next()}function n(a,i){return i.a=a.a,i.b=a.b,i.c=a.c,i.d=a.d,i}function s(a,i){var p=new o(a),u=i&&i.state,c=function(){return(p.next()>>>0)/4294967296};return c.double=function(){do var l=p.next()>>>11,m=(p.next()>>>0)/4294967296,f=(l+m)/(1<<21);while(f===0);return f},c.int32=p.next,c.quick=c,u&&(typeof u=="object"&&n(u,p),c.state=function(){return n(p,{})}),c}t&&t.exports?t.exports=s:e&&e.amd?e(function(){return s}):this.tychei=s})(U0,typeof Cb=="object"&&Cb,typeof define=="function"&&define)});var q0=Oe(()=>{});var j0=Oe((K0,Cf)=>{(function(r,t,e){var o=256,n=6,s=52,a="random",i=e.pow(o,n),p=e.pow(2,s),u=p*2,c=o-1,l;function m(w,I,N){var E=[];I=I==!0?{entropy:!0}:I||{};var $=g(h(I.entropy?[w,b(t)]:w??x(),3),E),A=new f(E),F=function(){for(var O=A.g(n),M=i,L=0;O<p;)O=(O+L)*o,M*=o,L=A.g(1);for(;O>=u;)O/=2,M/=2,L>>>=1;return(O+L)/M};return F.int32=function(){return A.g(4)|0},F.quick=function(){return A.g(4)/4294967296},F.double=F,g(b(A.S),t),(I.pass||N||function(O,M,L,V){return V&&(V.S&&d(V,A),O.state=function(){return d(A,{})}),L?(e[a]=O,M):O})(F,$,"global"in I?I.global:this==e,I.state)}function f(w){var I,N=w.length,E=this,$=0,A=E.i=E.j=0,F=E.S=[];for(N||(w=[N++]);$<o;)F[$]=$++;for($=0;$<o;$++)F[$]=F[A=c&A+w[$%N]+(I=F[$])],F[A]=I;(E.g=function(O){for(var M,L=0,V=E.i,G=E.j,z=E.S;O--;)M=z[V=c&V+1],L=L*o+z[c&(z[V]=z[G=c&G+M])+(z[G]=M)];return E.i=V,E.j=G,L})(o)}function d(w,I){return I.i=w.i,I.j=w.j,I.S=w.S.slice(),I}function h(w,I){var N=[],E=typeof w,$;if(I&&E=="object")for($ in w)try{N.push(h(w[$],I-1))}catch{}return N.length?N:E=="string"?w:w+"\0"}function g(w,I){for(var N=w+"",E,$=0;$<N.length;)I[c&$]=c&(E^=I[c&$]*19)+N.charCodeAt($++);return b(I)}function x(){try{var w;return l&&(w=l.randomBytes)?w=w(o):(w=new Uint8Array(o),(r.crypto||r.msCrypto).getRandomValues(w)),b(w)}catch{var I=r.navigator,N=I&&I.plugins;return[+new Date,r,N,r.screen,b(t)]}}function b(w){return String.fromCharCode.apply(0,w)}if(g(e.random(),t),typeof Cf=="object"&&Cf.exports){Cf.exports=m;try{l=q0()}catch{}}else typeof define=="function"&&define.amd?define(function(){return m}):e["seed"+a]=m})(typeof self<"u"?self:K0,[],Math)});var Sb=Oe((Ect,X0)=>{var WL=O0(),zL=M0(),GL=B0(),UL=W0(),HL=G0(),qL=H0(),Iu=j0();Iu.alea=WL;Iu.xor128=zL;Iu.xorwow=GL;Iu.xorshift7=UL;Iu.xor4096=HL;Iu.tychei=qL;X0.exports=Iu});var wv=Oe(()=>{});var Iv=Oe(()=>{});var bm=Oe(()=>{});var GI=Oe(()=>{});var _F=Oe(()=>{});var EF=Oe(()=>{});var $F=Oe(()=>{});var AF=Oe((ng,HI)=>{var UI=(()=>{var r=typeof document<"u"&&document.currentScript?document.currentScript.src:void 0;return typeof __filename<"u"&&(r=r||__filename),(function(t){t=t||{};function e(){return Z.buffer!=At&&ge(Z.buffer),ne}function o(){return Z.buffer!=At&&ge(Z.buffer),te}function n(){return Z.buffer!=At&&ge(Z.buffer),se}function s(){return Z.buffer!=At&&ge(Z.buffer),wr}function a(){return Z.buffer!=At&&ge(Z.buffer),Se}function i(){return Z.buffer!=At&&ge(Z.buffer),Rr}function p(){return Z.buffer!=At&&ge(Z.buffer),Ue}var u=typeof t<"u"?t:{},c,l;u.ready=new Promise(function(D,W){c=D,l=W});var m;typeof process<"u"&&process.listeners&&(m={uncaughtException:process.listeners("uncaughtException"),unhandledRejection:process.listeners("unhandledRejection")});var f=Object.assign({},u),d=[],h="./this.program",g=(D,W)=>{throw W},x=typeof window=="object",b=typeof importScripts=="function",w=typeof process=="object"&&typeof process.versions=="object"&&typeof process.versions.node=="string",I=u.ENVIRONMENT_IS_PTHREAD||!1,N="";function E(D){return u.locateFile?u.locateFile(D,N):N+D}var $,A,F,O;function M(D){if(D instanceof mi)return;q("exiting due to exception: "+D)}if(w){b?N=bm().dirname(N)+"/":N=__dirname+"/";var L,V;typeof ef=="function"&&(L=GI(),V=bm()),$=(W,ot)=>(W=V.normalize(W),L.readFileSync(W,ot?void 0:"utf8")),F=W=>{var ot=$(W,!0);return ot.buffer||(ot=new Uint8Array(ot)),ot},A=(W,ot,ut)=>{W=V.normalize(W),L.readFile(W,function(It,Kt){It?ut(It):ot(Kt.buffer)})},process.argv.length>1&&(h=process.argv[1].replace(/\\/g,"/")),d=process.argv.slice(2),process.on("uncaughtException",function(W){if(!(W instanceof mi))throw W}),process.on("unhandledRejection",function(W){throw W}),g=(W,ot)=>{if(ho())throw process.exitCode=W,ot;M(ot),process.exit(W)},u.inspect=function(){return"[Emscripten Module object]"};let D;try{D=_F()}catch(W){throw console.error('The "worker_threads" module is not supported in this node.js build - perhaps a newer version is needed?'),W}global.Worker=D.Worker}else(x||b)&&(b?N=self.location.href:typeof document<"u"&&document.currentScript&&(N=document.currentScript.src),typeof r<"u"&&r&&(N=r),N.indexOf("blob:")!==0?N=N.substr(0,N.replace(/[?#].*/,"").lastIndexOf("/")+1):N="",w||($=D=>{var W=new XMLHttpRequest;return W.open("GET",D,!1),W.send(null),W.responseText},b&&(F=D=>{var W=new XMLHttpRequest;return W.open("GET",D,!1),W.responseType="arraybuffer",W.send(null),new Uint8Array(W.response)}),A=(D,W,ot)=>{var ut=new XMLHttpRequest;ut.open("GET",D,!0),ut.responseType="arraybuffer",ut.onload=()=>{if(ut.status==200||ut.status==0&&ut.response){W(ut.response);return}ot()},ut.onerror=ot,ut.send(null)}),O=D=>document.title=D);w&&typeof performance>"u"&&(global.performance=EF().performance);var G=console.log.bind(console),z=console.warn.bind(console);w&&(G=D=>L.writeSync(1,D+`
`),z=D=>L.writeSync(2,D+`
`));var H=u.print||G,q=u.printErr||z;Object.assign(u,f),f=null,u.arguments&&(d=u.arguments),u.thisProgram&&(h=u.thisProgram),u.quit&&(g=u.quit);var K=4,X=Atomics.load,Q=Atomics.store,tt=Atomics.compareExchange,nt;u.wasmBinary&&(nt=u.wasmBinary);var Y=u.noExitRuntime||!0;typeof WebAssembly!="object"&&op("no native wasm support detected");var Z,st,at=!1,ct;function xt(D,W){D||op(W)}var bt=typeof TextDecoder<"u"?new TextDecoder("utf8"):void 0;function Tt(D,W,ot){for(var ut=W+ot,It=W;D[It]&&!(It>=ut);)++It;if(It-W>16&&D.buffer&&bt)return bt.decode(D.buffer instanceof SharedArrayBuffer?D.slice(W,It):D.subarray(W,It));for(var Kt="";W<It;){var Nt=D[W++];if(!(Nt&128)){Kt+=String.fromCharCode(Nt);continue}var Rt=D[W++]&63;if((Nt&224)==192){Kt+=String.fromCharCode((Nt&31)<<6|Rt);continue}var Ae=D[W++]&63;if((Nt&240)==224?Nt=(Nt&15)<<12|Rt<<6|Ae:Nt=(Nt&7)<<18|Rt<<12|Ae<<6|D[W++]&63,Nt<65536)Kt+=String.fromCharCode(Nt);else{var Pr=Nt-65536;Kt+=String.fromCharCode(55296|Pr>>10,56320|Pr&1023)}}return Kt}function Ft(D,W){return D?Tt(o(),D,W):""}function Jt(D,W,ot,ut){if(!(ut>0))return 0;for(var It=ot,Kt=ot+ut-1,Nt=0;Nt<D.length;++Nt){var Rt=D.charCodeAt(Nt);if(Rt>=55296&&Rt<=57343){var Ae=D.charCodeAt(++Nt);Rt=65536+((Rt&1023)<<10)|Ae&1023}if(Rt<=127){if(ot>=Kt)break;W[ot++]=Rt}else if(Rt<=2047){if(ot+1>=Kt)break;W[ot++]=192|Rt>>6,W[ot++]=128|Rt&63}else if(Rt<=65535){if(ot+2>=Kt)break;W[ot++]=224|Rt>>12,W[ot++]=128|Rt>>6&63,W[ot++]=128|Rt&63}else{if(ot+3>=Kt)break;W[ot++]=240|Rt>>18,W[ot++]=128|Rt>>12&63,W[ot++]=128|Rt>>6&63,W[ot++]=128|Rt&63}}return W[ot]=0,ot-It}function ee(D,W,ot){return Jt(D,o(),W,ot)}var At,ne,te,se,me,wr,Se,Rr,Ue;I&&(At=u.buffer);function ge(D){At=D,u.HEAP8=ne=new Int8Array(D),u.HEAP16=se=new Int16Array(D),u.HEAP32=wr=new Int32Array(D),u.HEAPU8=te=new Uint8Array(D),u.HEAPU16=me=new Uint16Array(D),u.HEAPU32=Se=new Uint32Array(D),u.HEAPF32=Rr=new Float32Array(D),u.HEAPF64=Ue=new Float64Array(D)}var He=u.INITIAL_MEMORY||16777216;if(I)Z=u.wasmMemory,At=u.buffer;else if(u.wasmMemory)Z=u.wasmMemory;else if(Z=new WebAssembly.Memory({initial:He/65536,maximum:32768,shared:!0}),!(Z.buffer instanceof SharedArrayBuffer))throw q("requested a shared WebAssembly.Memory but the returned buffer is not a SharedArrayBuffer, indicating that while the browser has SharedArrayBuffer it does not have WebAssembly threads support - you may need to set a flag"),w&&console.log("(on node you may need: --experimental-wasm-threads --experimental-wasm-bulk-memory and also use a recent version)"),Error("bad memory");Z&&(At=Z.buffer),He=At.byteLength,ge(At);var qe,Dr=[],Fr=[],Je=[],gs=!1;function ho(){return Y}function Ca(){if(u.preRun)for(typeof u.preRun=="function"&&(u.preRun=[u.preRun]);u.preRun.length;)cc(u.preRun.shift());hc(Dr)}function Me(){gs=!0,!I&&hc(Fr)}function xs(){if(!I){if(u.postRun)for(typeof u.postRun=="function"&&(u.postRun=[u.postRun]);u.postRun.length;)_C(u.postRun.shift());hc(Je)}}function cc(D){Dr.unshift(D)}function lc(D){Fr.unshift(D)}function _C(D){Je.unshift(D)}var Sa=0,rp=null,ys=null;function EC(D){Sa++,u.monitorRunDependencies&&u.monitorRunDependencies(Sa)}function $C(D){if(Sa--,u.monitorRunDependencies&&u.monitorRunDependencies(Sa),Sa==0&&(rp!==null&&(clearInterval(rp),rp=null),ys)){var W=ys;ys=null,W()}}function op(D){I?postMessage({cmd:"onAbort",arg:D}):u.onAbort&&u.onAbort(D),D="Aborted("+D+")",q(D),at=!0,ct=1,D+=". Build with -sASSERTIONS for more info.";var W=new WebAssembly.RuntimeError(D);throw l(W),W}var _g="data:application/octet-stream;base64,";function $m(D){return D.startsWith(_g)}function mc(D){return D.startsWith("file://")}var nr;nr="tfjs-backend-wasm-threaded-simd.wasm",$m(nr)||(nr=E(nr));function Am(D){try{if(D==nr&&nt)return new Uint8Array(nt);if(F)return F(D);throw"both async and sync fetching of the wasm failed"}catch(W){op(W)}}function Eg(){if(!nt&&(x||b)){if(typeof fetch=="function"&&!mc(nr))return fetch(nr,{credentials:"same-origin"}).then(function(D){if(!D.ok)throw"failed to load wasm binary file at '"+nr+"'";return D.arrayBuffer()}).catch(function(){return Am(nr)});if(A)return new Promise(function(D,W){A(nr,function(ot){D(new Uint8Array(ot))},W)})}return Promise.resolve().then(function(){return Am(nr)})}function $g(){var D={env:Gm,wasi_snapshot_preview1:Gm};function W(Nt,Rt){var Ae=Nt.exports;if(u.asm=Ae,Vg(u.asm._emscripten_tls_init),qe=u.asm.__indirect_function_table,lc(u.asm.__wasm_call_ctors),st=Rt,!I){var Pr=Et.unusedWorkers.length;Et.unusedWorkers.forEach(function(ws){Et.loadWasmModuleToWorker(ws,function(){--Pr||$C("wasm-instantiate")})})}}I||EC("wasm-instantiate");function ot(Nt){W(Nt.instance,Nt.module)}function ut(Nt){return Eg().then(function(Rt){return WebAssembly.instantiate(Rt,D)}).then(function(Rt){return Rt}).then(Nt,function(Rt){q("failed to asynchronously prepare wasm: "+Rt),op(Rt)})}function It(){return!nt&&typeof WebAssembly.instantiateStreaming=="function"&&!$m(nr)&&!mc(nr)&&!w&&typeof fetch=="function"?fetch(nr,{credentials:"same-origin"}).then(function(Nt){var Rt=WebAssembly.instantiateStreaming(Nt,D);return Rt.then(ot,function(Ae){return q("wasm streaming compile failed: "+Ae),q("falling back to ArrayBuffer instantiation"),ut(ot)})}):ut(ot)}if(u.instantiateWasm)try{var Kt=u.instantiateWasm(D,W);return Kt}catch(Nt){q("Module.instantiateWasm callback failed with error: "+Nt),l(Nt)}return It().catch(l),{}}var Ag,AC,Rg={};function mi(D){this.name="ExitStatus",this.message="Program terminated with exit("+D+")",this.status=D}function Dg(D){var W=Et.pthreads[D];delete Et.pthreads[D],W.terminate(),uy(D),Et.runningWorkers.splice(Et.runningWorkers.indexOf(W),1),W.pthread_ptr=0}function Fg(D){var W=Et.pthreads[D];W.postMessage({cmd:"cancel"})}function fc(D){var W=Et.pthreads[D];xt(W),Et.returnWorkerToPool(W)}function Rm(D){var W=Et.getNewWorker();if(!W)return 6;Et.runningWorkers.push(W),Et.pthreads[D.pthread_ptr]=W,W.pthread_ptr=D.pthread_ptr;var ot={cmd:"run",start_routine:D.startRoutine,arg:D.arg,pthread_ptr:D.pthread_ptr};return W.runPthread=()=>{ot.time=performance.now(),W.postMessage(ot,D.transferList)},W.loaded&&(W.runPthread(),delete W.runPthread),0}var Dm={varargs:void 0,get:function(){Dm.varargs+=4;var D=s()[Dm.varargs-4>>2];return D},getStr:function(D){var W=Ft(D);return W}};function dc(D){if(I)return va(1,1,D);ct=D,ho()||(Et.terminateAllThreads(),u.onExit&&u.onExit(D),at=!0),g(D,new mi(D))}function RC(D,W){if(ct=D,!W&&I)throw Om(D),"unwind";dc(D)}var Fm=RC;function Og(D){if(D instanceof mi||D=="unwind")return ct;g(1,D)}var Et={unusedWorkers:[],runningWorkers:[],tlsInitFunctions:[],pthreads:{},init:function(){I?Et.initWorker():Et.initMainThread()},initMainThread:function(){for(var D=8;D--;)Et.allocateUnusedWorker()},initWorker:function(){Y=!1},setExitStatus:function(D){ct=D},terminateAllThreads:function(){for(var D of Object.values(Et.pthreads))Et.returnWorkerToPool(D);for(var D of Et.unusedWorkers)D.terminate();Et.unusedWorkers=[]},returnWorkerToPool:function(D){var W=D.pthread_ptr;delete Et.pthreads[W],Et.unusedWorkers.push(D),Et.runningWorkers.splice(Et.runningWorkers.indexOf(D),1),D.pthread_ptr=0,uy(W)},receiveObjectTransfer:function(D){},threadInitTLS:function(){Et.tlsInitFunctions.forEach(D=>D())},loadWasmModuleToWorker:function(D,W){D.onmessage=ot=>{var ut=ot.data,It=ut.cmd;if(D.pthread_ptr&&(Et.currentProxiedOperationCallerThread=D.pthread_ptr),ut.targetThread&&ut.targetThread!=Xm()){var Kt=Et.pthreads[ut.targetThread];Kt?Kt.postMessage(ut,ut.transferList):q('Internal error! Worker sent a message "'+It+'" to target pthread '+ut.targetThread+", but that thread no longer exists!"),Et.currentProxiedOperationCallerThread=void 0;return}It==="processProxyingQueue"?gc(ut.queue):It==="spawnThread"?Rm(ut):It==="cleanupThread"?fc(ut.thread):It==="killThread"?Dg(ut.thread):It==="cancelThread"?Fg(ut.thread):It==="loaded"?(D.loaded=!0,W&&W(D),D.runPthread&&(D.runPthread(),delete D.runPthread)):It==="print"?H("Thread "+ut.threadId+": "+ut.text):It==="printErr"?q("Thread "+ut.threadId+": "+ut.text):It==="alert"?alert("Thread "+ut.threadId+": "+ut.text):ut.target==="setimmediate"?D.postMessage(ut):It==="onAbort"?u.onAbort&&u.onAbort(ut.arg):It&&q("worker sent an unknown command "+It),Et.currentProxiedOperationCallerThread=void 0},D.onerror=ot=>{var ut="worker sent an error!";throw q(ut+" "+ot.filename+":"+ot.lineno+": "+ot.message),ot},w&&(D.on("message",function(ot){D.onmessage({data:ot})}),D.on("error",function(ot){D.onerror(ot)}),D.on("detachedExit",function(){})),D.postMessage({cmd:"load",urlOrBlob:u.mainScriptUrlOrBlob||r,wasmMemory:Z,wasmModule:st})},allocateUnusedWorker:function(){var D=E("tfjs-backend-wasm-threaded-simd.worker.js");Et.unusedWorkers.push(new Worker(D))},getNewWorker:function(){return Et.unusedWorkers.length==0&&(Et.allocateUnusedWorker(),Et.loadWasmModuleToWorker(Et.unusedWorkers[0])),Et.unusedWorkers.pop()}};u.PThread=Et;function hc(D){for(;D.length>0;)D.shift()(u)}function Pg(D){var W=py(),ot=D();return Ym(W),ot}function DC(D){return D}function FC(D){var W=/\b_Z[\w\d_]+/g;return D.replace(W,function(ot){var ut=ot;return ot===ut?ot:ut+" ["+ot+"]"})}function Mg(){var D=Xm(),W=s()[D+44>>2],ot=s()[D+48>>2],ut=W-ot;WC(W,ut),Ym(W)}u.establishStackSpace=Mg;function Om(D){if(I)return va(2,0,D);try{Fm(D)}catch(W){Og(W)}}var np=[];function Lg(D){var W=np[D];return W||(D>=np.length&&(np.length=D+1),np[D]=W=qe.get(D)),W}function Bg(D,W){var ot=Lg(D)(W);ho()?Et.setExitStatus(ot):VC(ot)}u.invokeEntryPoint=Bg;function OC(){var D=new Error;if(!D.stack){try{throw new Error}catch(W){D=W}if(!D.stack)return"(no stack trace available)"}return D.stack.toString()}function Vg(D){Et.tlsInitFunctions.push(D)}function Wg(D,W){e().set(D,W)}function zg(D){MC(D,!b,1,!x),Et.threadInitTLS()}function Gg(D){I?postMessage({cmd:"cleanupThread",thread:D}):fc(D)}function Pm(D,W,ot,ut){return I?va(3,1,D,W,ot,ut):Mm(D,W,ot,ut)}function Mm(D,W,ot,ut){if(typeof SharedArrayBuffer>"u")return q("Current environment does not support SharedArrayBuffer, pthreads are not available!"),6;var It=[],Kt=0;if(I&&(It.length===0||Kt))return Pm(D,W,ot,ut);if(Kt)return Kt;var Nt={startRoutine:ot,pthread_ptr:D,arg:ut,transferList:It};return I?(Nt.cmd="spawnThread",postMessage(Nt,It),0):Rm(Nt)}function Ug(){return 2097152}var Hg=!0;function qg(){return Hg}function gc(D){Atomics.store(s(),D>>2,1),Xm()&&BC(D),Atomics.compareExchange(s(),D>>2,1,0)}u.executeNotifiedProxyingQueue=gc;function Kg(D,W,ot,ut){if(D==W)setTimeout(()=>gc(ut));else if(I)postMessage({targetThread:D,cmd:"processProxyingQueue",queue:ut});else{var It=Et.pthreads[D];if(!It)return;It.postMessage({cmd:"processProxyingQueue",queue:ut})}return 1}function jg(D,W,ot){return-1}function Xg(){op("")}function fi(D){fi.shown||(fi.shown={}),fi.shown[D]||(fi.shown[D]=1,w&&(D="warning: "+D),q(D))}function Yg(){w||b||fi("Blocking on the main thread is very dangerous, see https://emscripten.org/docs/porting/pthreads.html#blocking-on-the-main-browser-thread")}function Qg(){return Date.now()}function Lm(){return 2147483648}function Zg(){return Lm()}var sp;w?sp=()=>{var D=process.hrtime();return D[0]*1e3+D[1]/1e6}:I?sp=()=>performance.now()-u.__performance_now_clock_drift:sp=()=>performance.now();function Jg(D,W,ot){o().copyWithin(D,W,W+ot)}function tx(){return w?$F().cpus().length:navigator.hardwareConcurrency}function va(D,W){var ot=arguments.length-2,ut=arguments;return Pg(()=>{for(var It=ot,Kt=Qm(It*8),Nt=Kt>>3,Rt=0;Rt<ot;Rt++){var Ae=ut[2+Rt];p()[Nt+Rt]=Ae}return LC(D,It,Kt,W)})}var xc=[];function ex(D,W,ot){xc.length=W;for(var ut=ot>>3,It=0;It<W;It++)xc[It]=p()[ut+It];var Kt=D<0,Nt=Kt?Rg[-D-1]:px[D];return Nt.apply(null,xc)}function rx(D){try{return Z.grow(D-At.byteLength+65535>>>16),ge(Z.buffer),1}catch{}}function ox(D){var W=o().length;if(D=D>>>0,D<=W)return!1;var ot=Lm();if(D>ot)return!1;let ut=(Ae,Pr)=>Ae+(Pr-Ae%Pr)%Pr;for(var It=1;It<=4;It*=2){var Kt=W*(1+.2/It);Kt=Math.min(Kt,D+100663296);var Nt=Math.min(ot,ut(Math.max(D,Kt),65536)),Rt=rx(Nt);if(Rt)return!0}return!1}function nx(){throw"unwind"}function Bm(D){return I?va(4,1,D):52}function Vm(D,W,ot,ut,It){return I?va(5,1,D,W,ot,ut,It):70}var sx=[null,[],[]];function ax(D,W){var ot=sx[D];W===0||W===10?((D===1?H:q)(Tt(ot,0)),ot.length=0):ot.push(W)}function Wm(D,W,ot,ut){if(I)return va(6,1,D,W,ot,ut);for(var It=0,Kt=0;Kt<ot;Kt++){var Nt=a()[W>>2],Rt=a()[W+4>>2];W+=8;for(var Ae=0;Ae<Rt;Ae++)ax(D,o()[Nt+Ae]);It+=Rt}return a()[ut>>2]=It,0}function zm(D){var W=u["_"+D];return W}function ix(D,W,ot,ut,It){var Kt={string:Ir=>{var pp=0;if(Ir!=null&&Ir!==0){var UC=(Ir.length<<2)+1;pp=Qm(UC),ee(Ir,pp,UC)}return pp},array:Ir=>{var pp=Qm(Ir.length);return Wg(Ir,pp),pp}};function Nt(Ir){return W==="string"?Ft(Ir):W==="boolean"?!!Ir:Ir}var Rt=zm(D),Ae=[],Pr=0;if(ut)for(var ws=0;ws<ut.length;ws++){var GC=Kt[ot[ws]];GC?(Pr===0&&(Pr=py()),Ae[ws]=GC(ut[ws])):Ae[ws]=ut[ws]}var cy=Rt.apply(null,Ae);function oP(Ir){return Pr!==0&&Ym(Pr),Nt(Ir)}return cy=oP(cy),cy}function ux(D,W,ot,ut){ot=ot||[];var It=ot.every(Nt=>Nt==="number"||Nt==="boolean"),Kt=W!=="string";return Kt&&It&&!ut?zm(D):function(){return ix(D,W,ot,arguments,ut)}}Et.init();var px=[null,dc,Om,Pm,Bm,Vm,Wm],Gm={__emscripten_init_main_thread_js:zg,__emscripten_thread_cleanup:Gg,__pthread_create_js:Mm,_emscripten_default_pthread_stack_size:Ug,_emscripten_get_now_is_monotonic:qg,_emscripten_notify_task_queue:Kg,_emscripten_set_offscreencanvas_size:jg,abort:Xg,emscripten_check_blocking_allowed:Yg,emscripten_date_now:Qg,emscripten_get_heap_max:Zg,emscripten_get_now:sp,emscripten_memcpy_big:Jg,emscripten_num_logical_cores:tx,emscripten_receive_on_main_thread_js:ex,emscripten_resize_heap:ox,emscripten_unwind_to_js_event_loop:nx,exit:Fm,fd_close:Bm,fd_seek:Vm,fd_write:Wm,memory:Z||u.wasmMemory},PC=$g(),cx=u.___wasm_call_ctors=function(){return(cx=u.___wasm_call_ctors=u.asm.__wasm_call_ctors).apply(null,arguments)},lx=u._init=function(){return(lx=u._init=u.asm.init).apply(null,arguments)},mx=u._init_with_threads_count=function(){return(mx=u._init_with_threads_count=u.asm.init_with_threads_count).apply(null,arguments)},fx=u._get_threads_count=function(){return(fx=u._get_threads_count=u.asm.get_threads_count).apply(null,arguments)},dx=u._register_tensor=function(){return(dx=u._register_tensor=u.asm.register_tensor).apply(null,arguments)},hx=u._dispose_data=function(){return(hx=u._dispose_data=u.asm.dispose_data).apply(null,arguments)},gx=u._dispose=function(){return(gx=u._dispose=u.asm.dispose).apply(null,arguments)},xx=u._Abs=function(){return(xx=u._Abs=u.asm.Abs).apply(null,arguments)},yx=u._Add=function(){return(yx=u._Add=u.asm.Add).apply(null,arguments)},bx=u._AddN=function(){return(bx=u._AddN=u.asm.AddN).apply(null,arguments)},wx=u._All=function(){return(wx=u._All=u.asm.All).apply(null,arguments)},Ix=u._Any=function(){return(Ix=u._Any=u.asm.Any).apply(null,arguments)},Cx=u._ArgMax=function(){return(Cx=u._ArgMax=u.asm.ArgMax).apply(null,arguments)},Sx=u._AvgPool=function(){return(Sx=u._AvgPool=u.asm.AvgPool).apply(null,arguments)},vx=u._BatchMatMul=function(){return(vx=u._BatchMatMul=u.asm.BatchMatMul).apply(null,arguments)},Tx=u._Ceil=function(){return(Tx=u._Ceil=u.asm.Ceil).apply(null,arguments)},Nx=u._ClipByValue=function(){return(Nx=u._ClipByValue=u.asm.ClipByValue).apply(null,arguments)},kx=u._Conv2D=function(){return(kx=u._Conv2D=u.asm.Conv2D).apply(null,arguments)},_x=u._Conv2DBackpropInput=function(){return(_x=u._Conv2DBackpropInput=u.asm.Conv2DBackpropInput).apply(null,arguments)},Ex=u._Cos=function(){return(Ex=u._Cos=u.asm.Cos).apply(null,arguments)},$x=u._Cosh=function(){return($x=u._Cosh=u.asm.Cosh).apply(null,arguments)},Ax=u._CropAndResize=function(){return(Ax=u._CropAndResize=u.asm.CropAndResize).apply(null,arguments)},Rx=u._Cumprod=function(){return(Rx=u._Cumprod=u.asm.Cumprod).apply(null,arguments)},Dx=u._Cumsum=function(){return(Dx=u._Cumsum=u.asm.Cumsum).apply(null,arguments)},Fx=u._DepthToSpace=function(){return(Fx=u._DepthToSpace=u.asm.DepthToSpace).apply(null,arguments)},Ox=u._DepthwiseConv2dNative=function(){return(Ox=u._DepthwiseConv2dNative=u.asm.DepthwiseConv2dNative).apply(null,arguments)},Px=u._Elu=function(){return(Px=u._Elu=u.asm.Elu).apply(null,arguments)},Mx=u._Equal=function(){return(Mx=u._Equal=u.asm.Equal).apply(null,arguments)},Lx=u._Exp=function(){return(Lx=u._Exp=u.asm.Exp).apply(null,arguments)},Bx=u._FlipLeftRight=function(){return(Bx=u._FlipLeftRight=u.asm.FlipLeftRight).apply(null,arguments)},Vx=u._Floor=function(){return(Vx=u._Floor=u.asm.Floor).apply(null,arguments)},Wx=u._FloorDiv=function(){return(Wx=u._FloorDiv=u.asm.FloorDiv).apply(null,arguments)},zx=u._FusedBatchNorm=function(){return(zx=u._FusedBatchNorm=u.asm.FusedBatchNorm).apply(null,arguments)},Gx=u._FusedConv2D=function(){return(Gx=u._FusedConv2D=u.asm.FusedConv2D).apply(null,arguments)},Ux=u._FusedDepthwiseConv2D=function(){return(Ux=u._FusedDepthwiseConv2D=u.asm.FusedDepthwiseConv2D).apply(null,arguments)},Hx=u._Gather=function(){return(Hx=u._Gather=u.asm.Gather).apply(null,arguments)},qx=u._GatherNd=function(){return(qx=u._GatherNd=u.asm.GatherNd).apply(null,arguments)},Kx=u._Greater=function(){return(Kx=u._Greater=u.asm.Greater).apply(null,arguments)},jx=u._GreaterEqual=function(){return(jx=u._GreaterEqual=u.asm.GreaterEqual).apply(null,arguments)},Xx=u._LeakyRelu=function(){return(Xx=u._LeakyRelu=u.asm.LeakyRelu).apply(null,arguments)},Yx=u._Less=function(){return(Yx=u._Less=u.asm.Less).apply(null,arguments)},Qx=u._LessEqual=function(){return(Qx=u._LessEqual=u.asm.LessEqual).apply(null,arguments)},Zx=u._Log=function(){return(Zx=u._Log=u.asm.Log).apply(null,arguments)},Jx=u._LogicalAnd=function(){return(Jx=u._LogicalAnd=u.asm.LogicalAnd).apply(null,arguments)},ty=u._LogicalNot=function(){return(ty=u._LogicalNot=u.asm.LogicalNot).apply(null,arguments)},ey=u._LogicalOr=function(){return(ey=u._LogicalOr=u.asm.LogicalOr).apply(null,arguments)},ry=u._LogicalXor=function(){return(ry=u._LogicalXor=u.asm.LogicalXor).apply(null,arguments)},oy=u._Max=function(){return(oy=u._Max=u.asm.Max).apply(null,arguments)},Um=u._MaxPool=function(){return(Um=u._MaxPool=u.asm.MaxPool).apply(null,arguments)},Hm=u._Maximum=function(){return(Hm=u._Maximum=u.asm.Maximum).apply(null,arguments)},yc=u._Mean=function(){return(yc=u._Mean=u.asm.Mean).apply(null,arguments)},ny=u._Min=function(){return(ny=u._Min=u.asm.Min).apply(null,arguments)},sy=u._Minimum=function(){return(sy=u._Minimum=u.asm.Minimum).apply(null,arguments)},ap=u._MirrorPad=function(){return(ap=u._MirrorPad=u.asm.MirrorPad).apply(null,arguments)},qm=u._Multiply=function(){return(qm=u._Multiply=u.asm.Multiply).apply(null,arguments)},ip=u._Neg=function(){return(ip=u._Neg=u.asm.Neg).apply(null,arguments)},up=u._NonMaxSuppressionV3=function(){return(up=u._NonMaxSuppressionV3=u.asm.NonMaxSuppressionV3).apply(null,arguments)},ay=u._NonMaxSuppressionV4=function(){return(ay=u._NonMaxSuppressionV4=u.asm.NonMaxSuppressionV4).apply(null,arguments)},U=u._NonMaxSuppressionV5=function(){return(U=u._NonMaxSuppressionV5=u.asm.NonMaxSuppressionV5).apply(null,arguments)},rt=u._NotEqual=function(){return(rt=u._NotEqual=u.asm.NotEqual).apply(null,arguments)},wt=u._OneHot=function(){return(wt=u._OneHot=u.asm.OneHot).apply(null,arguments)},zt=u._PadV2=function(){return(zt=u._PadV2=u.asm.PadV2).apply(null,arguments)},xe=u._Pow=function(){return(xe=u._Pow=u.asm.Pow).apply(null,arguments)},ye=u._Prelu=function(){return(ye=u._Prelu=u.asm.Prelu).apply(null,arguments)},Vt=u._Prod=function(){return(Vt=u._Prod=u.asm.Prod).apply(null,arguments)},Bt=u._RealDiv=function(){return(Bt=u._RealDiv=u.asm.RealDiv).apply(null,arguments)},$e=u._Relu=function(){return($e=u._Relu=u.asm.Relu).apply(null,arguments)},Or=u._Relu6=function(){return(Or=u._Relu6=u.asm.Relu6).apply(null,arguments)},bs=u._ResizeBilinear=function(){return(bs=u._ResizeBilinear=u.asm.ResizeBilinear).apply(null,arguments)},Km=u._ResizeNearestNeighbor=function(){return(Km=u._ResizeNearestNeighbor=u.asm.ResizeNearestNeighbor).apply(null,arguments)},bc=u._Reverse=function(){return(bc=u._Reverse=u.asm.Reverse).apply(null,arguments)},iy=u._RotateWithOffset=function(){return(iy=u._RotateWithOffset=u.asm.RotateWithOffset).apply(null,arguments)},sr=u._Round=function(){return(sr=u._Round=u.asm.Round).apply(null,arguments)},Ta=u._Rsqrt=function(){return(Ta=u._Rsqrt=u.asm.Rsqrt).apply(null,arguments)},jm=u._ScatterNd=function(){return(jm=u._ScatterNd=u.asm.ScatterNd).apply(null,arguments)},TO=u._SelectV2=function(){return(TO=u._SelectV2=u.asm.SelectV2).apply(null,arguments)},NO=u._Sigmoid=function(){return(NO=u._Sigmoid=u.asm.Sigmoid).apply(null,arguments)},kO=u._Sin=function(){return(kO=u._Sin=u.asm.Sin).apply(null,arguments)},_O=u._Softmax=function(){return(_O=u._Softmax=u.asm.Softmax).apply(null,arguments)},EO=u._SparseFillEmptyRows=function(){return(EO=u._SparseFillEmptyRows=u.asm.SparseFillEmptyRows).apply(null,arguments)},$O=u._SparseReshape=function(){return($O=u._SparseReshape=u.asm.SparseReshape).apply(null,arguments)},AO=u._SparseSegmentReduction=function(){return(AO=u._SparseSegmentReduction=u.asm.SparseSegmentReduction).apply(null,arguments)},RO=u._Sqrt=function(){return(RO=u._Sqrt=u.asm.Sqrt).apply(null,arguments)},DO=u._Square=function(){return(DO=u._Square=u.asm.Square).apply(null,arguments)},FO=u._SquaredDifference=function(){return(FO=u._SquaredDifference=u.asm.SquaredDifference).apply(null,arguments)},OO=u._Step=function(){return(OO=u._Step=u.asm.Step).apply(null,arguments)},PO=u._StridedSlice=function(){return(PO=u._StridedSlice=u.asm.StridedSlice).apply(null,arguments)},MO=u._Sub=function(){return(MO=u._Sub=u.asm.Sub).apply(null,arguments)},LO=u._Sum=function(){return(LO=u._Sum=u.asm.Sum).apply(null,arguments)},BO=u._Tan=function(){return(BO=u._Tan=u.asm.Tan).apply(null,arguments)},VO=u._Tanh=function(){return(VO=u._Tanh=u.asm.Tanh).apply(null,arguments)},WO=u._Tile=function(){return(WO=u._Tile=u.asm.Tile).apply(null,arguments)},zO=u._TopK=function(){return(zO=u._TopK=u.asm.TopK).apply(null,arguments)},GO=u._Transform=function(){return(GO=u._Transform=u.asm.Transform).apply(null,arguments)},UO=u._Transpose=function(){return(UO=u._Transpose=u.asm.Transpose).apply(null,arguments)},HO=u.__FusedMatMul=function(){return(HO=u.__FusedMatMul=u.asm._FusedMatMul).apply(null,arguments)},qO=u._malloc=function(){return(qO=u._malloc=u.asm.malloc).apply(null,arguments)},KO=u._free=function(){return(KO=u._free=u.asm.free).apply(null,arguments)},jO=u.__emscripten_tls_init=function(){return(jO=u.__emscripten_tls_init=u.asm._emscripten_tls_init).apply(null,arguments)},Xm=u._pthread_self=function(){return(Xm=u._pthread_self=u.asm.pthread_self).apply(null,arguments)},XO=u.___errno_location=function(){return(XO=u.___errno_location=u.asm.__errno_location).apply(null,arguments)},MC=u.__emscripten_thread_init=function(){return(MC=u.__emscripten_thread_init=u.asm._emscripten_thread_init).apply(null,arguments)},YO=u.__emscripten_thread_crashed=function(){return(YO=u.__emscripten_thread_crashed=u.asm._emscripten_thread_crashed).apply(null,arguments)},QO=u._emscripten_main_thread_process_queued_calls=function(){return(QO=u._emscripten_main_thread_process_queued_calls=u.asm.emscripten_main_thread_process_queued_calls).apply(null,arguments)},ZO=u._emscripten_main_browser_thread_id=function(){return(ZO=u._emscripten_main_browser_thread_id=u.asm.emscripten_main_browser_thread_id).apply(null,arguments)},LC=u._emscripten_run_in_main_runtime_thread_js=function(){return(LC=u._emscripten_run_in_main_runtime_thread_js=u.asm.emscripten_run_in_main_runtime_thread_js).apply(null,arguments)},JO=u._emscripten_dispatch_to_thread_=function(){return(JO=u._emscripten_dispatch_to_thread_=u.asm.emscripten_dispatch_to_thread_).apply(null,arguments)},BC=u.__emscripten_proxy_execute_task_queue=function(){return(BC=u.__emscripten_proxy_execute_task_queue=u.asm._emscripten_proxy_execute_task_queue).apply(null,arguments)},uy=u.__emscripten_thread_free_data=function(){return(uy=u.__emscripten_thread_free_data=u.asm._emscripten_thread_free_data).apply(null,arguments)},VC=u.__emscripten_thread_exit=function(){return(VC=u.__emscripten_thread_exit=u.asm._emscripten_thread_exit).apply(null,arguments)},WC=u._emscripten_stack_set_limits=function(){return(WC=u._emscripten_stack_set_limits=u.asm.emscripten_stack_set_limits).apply(null,arguments)},py=u.stackSave=function(){return(py=u.stackSave=u.asm.stackSave).apply(null,arguments)},Ym=u.stackRestore=function(){return(Ym=u.stackRestore=u.asm.stackRestore).apply(null,arguments)},Qm=u.stackAlloc=function(){return(Qm=u.stackAlloc=u.asm.stackAlloc).apply(null,arguments)},tP=u.dynCall_iijjiiii=function(){return(tP=u.dynCall_iijjiiii=u.asm.dynCall_iijjiiii).apply(null,arguments)},eP=u.dynCall_jiji=function(){return(eP=u.dynCall_jiji=u.asm.dynCall_jiji).apply(null,arguments)};u.keepRuntimeAlive=ho,u.wasmMemory=Z,u.cwrap=ux,u.ExitStatus=mi,u.PThread=Et;var Zm;ys=function D(){Zm||zC(),Zm||(ys=D)};function zC(D){if(D=D||d,Sa>0)return;if(I){c(u),Me(),postMessage({cmd:"loaded"});return}if(Ca(),Sa>0)return;function W(){Zm||(Zm=!0,u.calledRun=!0,!at&&(Me(),c(u),u.onRuntimeInitialized&&u.onRuntimeInitialized(),xs()))}u.setStatus?(u.setStatus("Running..."),setTimeout(function(){setTimeout(function(){u.setStatus("")},1),W()},1)):W()}if(u.preInit)for(typeof u.preInit=="function"&&(u.preInit=[u.preInit]);u.preInit.length>0;)u.preInit.pop()();zC();var Jm;m&&(Jm={uncaughtException:process.listeners("uncaughtException").filter(function(D){return!m.uncaughtException.indexOf(D)>-1}),unhandledRejection:process.listeners("unhandledRejection").filter(function(D){return!m.unhandledRejection.indexOf(D)>-1})});var tf;if(typeof WasmBackendModule<"u")tf=WasmBackendModule;else if(typeof t<"u")tf=t;else throw new Error("Could not find wasm module in post.js");if(Jm){var rP=tf._dispose;tf._dispose=function(){rP(),Jm.uncaughtException.forEach(function(D){process.removeListener("uncaughtException",D)}),Jm.unhandledRejection.forEach(function(D){process.removeListener("unhandledRejection",D)})}}return t.ready})})();typeof ng=="object"&&typeof HI=="object"?HI.exports=UI:typeof define=="function"&&define.amd?define([],function(){return UI}):typeof ng=="object"&&(ng.WasmBackendModuleThreadedSimd=UI)});var DF=Oe((oCe,RF)=>{RF.exports.wasmWorkerContents=`"use strict";var Module={};var ENVIRONMENT_IS_NODE=typeof process=="object"&&typeof process.versions=="object"&&typeof process.versions.node=="string";if(ENVIRONMENT_IS_NODE){var nodeWorkerThreads=require("worker_threads");var parentPort=nodeWorkerThreads.parentPort;parentPort.on("message",data=>onmessage({data:data}));var fs=require("fs");Object.assign(global,{self:global,require:require,Module:Module,location:{href:__filename},Worker:nodeWorkerThreads.Worker,importScripts:function(f){(0,eval)(fs.readFileSync(f,"utf8"))},postMessage:function(msg){parentPort.postMessage(msg)},performance:global.performance||{now:function(){return Date.now()}}})}var initializedJS=false;var pendingNotifiedProxyingQueues=[];function threadPrintErr(){var text=Array.prototype.slice.call(arguments).join(" ");if(ENVIRONMENT_IS_NODE){fs.writeSync(2,text+"
");return}console.error(text)}function threadAlert(){var text=Array.prototype.slice.call(arguments).join(" ");postMessage({cmd:"alert",text:text,threadId:Module["_pthread_self"]()})}var err=threadPrintErr;self.alert=threadAlert;Module["instantiateWasm"]=(info,receiveInstance)=>{var instance=new WebAssembly.Instance(Module["wasmModule"],info);receiveInstance(instance);Module["wasmModule"]=null;return instance.exports};self.onunhandledrejection=e=>{throw e.reason??e};self.onmessage=e=>{try{if(e.data.cmd==="load"){Module["wasmModule"]=e.data.wasmModule;Module["wasmMemory"]=e.data.wasmMemory;Module["buffer"]=Module["wasmMemory"].buffer;Module["ENVIRONMENT_IS_PTHREAD"]=true;if(typeof e.data.urlOrBlob=="string"){importScripts(e.data.urlOrBlob)}else{var objectUrl=URL.createObjectURL(e.data.urlOrBlob);importScripts(objectUrl);URL.revokeObjectURL(objectUrl)}WasmBackendModuleThreadedSimd(Module).then(function(instance){Module=instance})}else if(e.data.cmd==="run"){Module["__performance_now_clock_drift"]=performance.now()-e.data.time;Module["__emscripten_thread_init"](e.data.pthread_ptr,0,0,1);Module["establishStackSpace"]();Module["PThread"].receiveObjectTransfer(e.data);Module["PThread"].threadInitTLS();if(!initializedJS){pendingNotifiedProxyingQueues.forEach(queue=>{Module["executeNotifiedProxyingQueue"](queue)});pendingNotifiedProxyingQueues=[];initializedJS=true}try{Module["invokeEntryPoint"](e.data.start_routine,e.data.arg)}catch(ex){if(ex!="unwind"){if(ex instanceof Module["ExitStatus"]){if(Module["keepRuntimeAlive"]()){}else{Module["__emscripten_thread_exit"](ex.status)}}else{throw ex}}}}else if(e.data.cmd==="cancel"){if(Module["_pthread_self"]()){Module["__emscripten_thread_exit"](-1)}}else if(e.data.target==="setimmediate"){}else if(e.data.cmd==="processProxyingQueue"){if(initializedJS){Module["executeNotifiedProxyingQueue"](e.data.queue)}else{pendingNotifiedProxyingQueues.push(e.data.queue)}}else if(e.data.cmd){err("worker.js received unknown command "+e.data.cmd);err(e.data)}}catch(ex){if(Module["__emscripten_thread_crashed"]){Module["__emscripten_thread_crashed"]()}throw ex}};`});var FF=Oe((sg,KI)=>{var qI=(()=>{var r=typeof document<"u"&&document.currentScript?document.currentScript.src:void 0;return typeof __filename<"u"&&(r=r||__filename),(function(t){t=t||{};var e=typeof t<"u"?t:{},o,n;e.ready=new Promise(function(U,rt){o=U,n=rt});var s;typeof process<"u"&&process.listeners&&(s={uncaughtException:process.listeners("uncaughtException"),unhandledRejection:process.listeners("unhandledRejection")});var a=Object.assign({},e),i=[],p="./this.program",u=(U,rt)=>{throw rt},c=typeof window=="object",l=typeof importScripts=="function",m=typeof process=="object"&&typeof process.versions=="object"&&typeof process.versions.node=="string",f="";function d(U){return e.locateFile?e.locateFile(U,f):f+U}var h,g,x,b;function w(U){if(U instanceof rp)return;$("exiting due to exception: "+U)}if(m){l?f=bm().dirname(f)+"/":f=__dirname+"/";var I,N;typeof ef=="function"&&(I=GI(),N=bm()),h=(U,rt)=>(U=N.normalize(U),I.readFileSync(U,rt?void 0:"utf8")),x=U=>{var rt=h(U,!0);return rt.buffer||(rt=new Uint8Array(rt)),rt},g=(U,rt,wt)=>{U=N.normalize(U),I.readFile(U,function(zt,xe){zt?wt(zt):rt(xe.buffer)})},process.argv.length>1&&(p=process.argv[1].replace(/\\/g,"/")),i=process.argv.slice(2),process.on("uncaughtException",function(U){if(!(U instanceof rp))throw U}),process.on("unhandledRejection",function(U){throw U}),u=(U,rt)=>{if(te())throw process.exitCode=U,rt;w(rt),process.exit(U)},e.inspect=function(){return"[Emscripten Module object]"}}else(c||l)&&(l?f=self.location.href:typeof document<"u"&&document.currentScript&&(f=document.currentScript.src),r&&(f=r),f.indexOf("blob:")!==0?f=f.substr(0,f.replace(/[?#].*/,"").lastIndexOf("/")+1):f="",h=U=>{var rt=new XMLHttpRequest;return rt.open("GET",U,!1),rt.send(null),rt.responseText},l&&(x=U=>{var rt=new XMLHttpRequest;return rt.open("GET",U,!1),rt.responseType="arraybuffer",rt.send(null),new Uint8Array(rt.response)}),g=(U,rt,wt)=>{var zt=new XMLHttpRequest;zt.open("GET",U,!0),zt.responseType="arraybuffer",zt.onload=()=>{if(zt.status==200||zt.status==0&&zt.response){rt(zt.response);return}wt()},zt.onerror=wt,zt.send(null)},b=U=>document.title=U);var E=e.print||console.log.bind(console),$=e.printErr||console.warn.bind(console);Object.assign(e,a),a=null,e.arguments&&(i=e.arguments),e.thisProgram&&(p=e.thisProgram),e.quit&&(u=e.quit);var A=4,F;e.wasmBinary&&(F=e.wasmBinary);var O=e.noExitRuntime||!0;typeof WebAssembly!="object"&&Je("no native wasm support detected");var M,L=!1,V;function G(U,rt){U||Je(rt)}var z=typeof TextDecoder<"u"?new TextDecoder("utf8"):void 0;function H(U,rt,wt){for(var zt=rt+wt,xe=rt;U[xe]&&!(xe>=zt);)++xe;if(xe-rt>16&&U.buffer&&z)return z.decode(U.subarray(rt,xe));for(var ye="";rt<xe;){var Vt=U[rt++];if(!(Vt&128)){ye+=String.fromCharCode(Vt);continue}var Bt=U[rt++]&63;if((Vt&224)==192){ye+=String.fromCharCode((Vt&31)<<6|Bt);continue}var $e=U[rt++]&63;if((Vt&240)==224?Vt=(Vt&15)<<12|Bt<<6|$e:Vt=(Vt&7)<<18|Bt<<12|$e<<6|U[rt++]&63,Vt<65536)ye+=String.fromCharCode(Vt);else{var Or=Vt-65536;ye+=String.fromCharCode(55296|Or>>10,56320|Or&1023)}}return ye}function q(U,rt){return U?H(nt,U,rt):""}function K(U,rt,wt,zt){if(!(zt>0))return 0;for(var xe=wt,ye=wt+zt-1,Vt=0;Vt<U.length;++Vt){var Bt=U.charCodeAt(Vt);if(Bt>=55296&&Bt<=57343){var $e=U.charCodeAt(++Vt);Bt=65536+((Bt&1023)<<10)|$e&1023}if(Bt<=127){if(wt>=ye)break;rt[wt++]=Bt}else if(Bt<=2047){if(wt+1>=ye)break;rt[wt++]=192|Bt>>6,rt[wt++]=128|Bt&63}else if(Bt<=65535){if(wt+2>=ye)break;rt[wt++]=224|Bt>>12,rt[wt++]=128|Bt>>6&63,rt[wt++]=128|Bt&63}else{if(wt+3>=ye)break;rt[wt++]=240|Bt>>18,rt[wt++]=128|Bt>>12&63,rt[wt++]=128|Bt>>6&63,rt[wt++]=128|Bt&63}}return rt[wt]=0,wt-xe}function X(U,rt,wt){return K(U,nt,rt,wt)}var Q,tt,nt,Y,Z,st,at,ct,xt;function bt(U){Q=U,e.HEAP8=tt=new Int8Array(U),e.HEAP16=Y=new Int16Array(U),e.HEAP32=st=new Int32Array(U),e.HEAPU8=nt=new Uint8Array(U),e.HEAPU16=Z=new Uint16Array(U),e.HEAPU32=at=new Uint32Array(U),e.HEAPF32=ct=new Float32Array(U),e.HEAPF64=xt=new Float64Array(U)}var Tt=e.INITIAL_MEMORY||16777216,Ft,Jt=[],ee=[],At=[],ne=!1;function te(){return O}function se(){if(e.preRun)for(typeof e.preRun=="function"&&(e.preRun=[e.preRun]);e.preRun.length;)Se(e.preRun.shift());ys(Jt)}function me(){ne=!0,ys(ee)}function wr(){if(e.postRun)for(typeof e.postRun=="function"&&(e.postRun=[e.postRun]);e.postRun.length;)Ue(e.postRun.shift());ys(At)}function Se(U){Jt.unshift(U)}function Rr(U){ee.unshift(U)}function Ue(U){At.unshift(U)}var ge=0,He=null,qe=null;function Dr(U){ge++,e.monitorRunDependencies&&e.monitorRunDependencies(ge)}function Fr(U){if(ge--,e.monitorRunDependencies&&e.monitorRunDependencies(ge),ge==0&&(He!==null&&(clearInterval(He),He=null),qe)){var rt=qe;qe=null,rt()}}function Je(U){e.onAbort&&e.onAbort(U),U="Aborted("+U+")",$(U),L=!0,V=1,U+=". Build with -sASSERTIONS for more info.";var rt=new WebAssembly.RuntimeError(U);throw n(rt),rt}var gs="data:application/octet-stream;base64,";function ho(U){return U.startsWith(gs)}function Ca(U){return U.startsWith("file://")}var Me;Me="tfjs-backend-wasm.wasm",ho(Me)||(Me=d(Me));function xs(U){try{if(U==Me&&F)return new Uint8Array(F);if(x)return x(U);throw"both async and sync fetching of the wasm failed"}catch(rt){Je(rt)}}function cc(){if(!F&&(c||l)){if(typeof fetch=="function"&&!Ca(Me))return fetch(Me,{credentials:"same-origin"}).then(function(U){if(!U.ok)throw"failed to load wasm binary file at '"+Me+"'";return U.arrayBuffer()}).catch(function(){return xs(Me)});if(g)return new Promise(function(U,rt){g(Me,function(wt){U(new Uint8Array(wt))},rt)})}return Promise.resolve().then(function(){return xs(Me)})}function lc(){var U={env:dc,wasi_snapshot_preview1:dc};function rt(Vt,Bt){var $e=Vt.exports;e.asm=$e,M=e.asm.memory,bt(M.buffer),Ft=e.asm.__indirect_function_table,Rr(e.asm.__wasm_call_ctors),Fr("wasm-instantiate")}Dr("wasm-instantiate");function wt(Vt){rt(Vt.instance)}function zt(Vt){return cc().then(function(Bt){return WebAssembly.instantiate(Bt,U)}).then(function(Bt){return Bt}).then(Vt,function(Bt){$("failed to asynchronously prepare wasm: "+Bt),Je(Bt)})}function xe(){return!F&&typeof WebAssembly.instantiateStreaming=="function"&&!ho(Me)&&!Ca(Me)&&!m&&typeof fetch=="function"?fetch(Me,{credentials:"same-origin"}).then(function(Vt){var Bt=WebAssembly.instantiateStreaming(Vt,U);return Bt.then(wt,function($e){return $("wasm streaming compile failed: "+$e),$("falling back to ArrayBuffer instantiation"),zt(wt)})}):zt(wt)}if(e.instantiateWasm)try{var ye=e.instantiateWasm(U,rt);return ye}catch(Vt){$("Module.instantiateWasm callback failed with error: "+Vt),n(Vt)}return xe().catch(n),{}}var _C,Sa;function rp(U){this.name="ExitStatus",this.message="Program terminated with exit("+U+")",this.status=U}function ys(U){for(;U.length>0;)U.shift()(e)}function EC(U){return U}function $C(U){var rt=/\b_Z[\w\d_]+/g;return U.replace(rt,function(wt){var zt=wt;return wt===zt?wt:zt+" ["+wt+"]"})}function op(){var U=new Error;if(!U.stack){try{throw new Error}catch(rt){U=rt}if(!U.stack)return"(no stack trace available)"}return U.stack.toString()}function _g(U,rt){tt.set(U,rt)}function $m(){Je("")}function mc(){return 2147483648}function nr(){return mc()}function Am(U,rt,wt){nt.copyWithin(U,rt,rt+wt)}function Eg(U){try{return M.grow(U-Q.byteLength+65535>>>16),bt(M.buffer),1}catch{}}function $g(U){var rt=nt.length;U=U>>>0;var wt=mc();if(U>wt)return!1;let zt=($e,Or)=>$e+(Or-$e%Or)%Or;for(var xe=1;xe<=4;xe*=2){var ye=rt*(1+.2/xe);ye=Math.min(ye,U+100663296);var Vt=Math.min(wt,zt(Math.max(U,ye),65536)),Bt=Eg(Vt);if(Bt)return!0}return!1}var Ag={varargs:void 0,get:function(){Ag.varargs+=4;var U=st[Ag.varargs-4>>2];return U},getStr:function(U){var rt=q(U);return rt}};function AC(U){return 52}function Rg(U,rt,wt,zt,xe){return 70}var mi=[null,[],[]];function Dg(U,rt){var wt=mi[U];rt===0||rt===10?((U===1?E:$)(H(wt,0)),wt.length=0):wt.push(rt)}function Fg(U,rt,wt,zt){for(var xe=0,ye=0;ye<wt;ye++){var Vt=at[rt>>2],Bt=at[rt+4>>2];rt+=8;for(var $e=0;$e<Bt;$e++)Dg(U,nt[Vt+$e]);xe+=Bt}return at[zt>>2]=xe,0}function fc(U){var rt=e["_"+U];return rt}function Rm(U,rt,wt,zt,xe){var ye={string:sr=>{var Ta=0;if(sr!=null&&sr!==0){var jm=(sr.length<<2)+1;Ta=yc(jm),X(sr,Ta,jm)}return Ta},array:sr=>{var Ta=yc(sr.length);return _g(sr,Ta),Ta}};function Vt(sr){return rt==="string"?q(sr):rt==="boolean"?!!sr:sr}var Bt=fc(U),$e=[],Or=0;if(zt)for(var bs=0;bs<zt.length;bs++){var Km=ye[wt[bs]];Km?(Or===0&&(Or=Um()),$e[bs]=Km(zt[bs])):$e[bs]=zt[bs]}var bc=Bt.apply(null,$e);function iy(sr){return Or!==0&&Hm(Or),Vt(sr)}return bc=iy(bc),bc}function Dm(U,rt,wt,zt){wt=wt||[];var xe=wt.every(Vt=>Vt==="number"||Vt==="boolean"),ye=rt!=="string";return ye&&xe&&!zt?fc(U):function(){return Rm(U,rt,wt,arguments,zt)}}var dc={abort:$m,emscripten_get_heap_max:nr,emscripten_memcpy_big:Am,emscripten_resize_heap:$g,fd_close:AC,fd_seek:Rg,fd_write:Fg},RC=lc(),Fm=e.___wasm_call_ctors=function(){return(Fm=e.___wasm_call_ctors=e.asm.__wasm_call_ctors).apply(null,arguments)},Og=e._init=function(){return(Og=e._init=e.asm.init).apply(null,arguments)},Et=e._init_with_threads_count=function(){return(Et=e._init_with_threads_count=e.asm.init_with_threads_count).apply(null,arguments)},hc=e._get_threads_count=function(){return(hc=e._get_threads_count=e.asm.get_threads_count).apply(null,arguments)},Pg=e._register_tensor=function(){return(Pg=e._register_tensor=e.asm.register_tensor).apply(null,arguments)},DC=e._dispose_data=function(){return(DC=e._dispose_data=e.asm.dispose_data).apply(null,arguments)},FC=e._dispose=function(){return(FC=e._dispose=e.asm.dispose).apply(null,arguments)},Mg=e._Abs=function(){return(Mg=e._Abs=e.asm.Abs).apply(null,arguments)},Om=e._Add=function(){return(Om=e._Add=e.asm.Add).apply(null,arguments)},np=e._AddN=function(){return(np=e._AddN=e.asm.AddN).apply(null,arguments)},Lg=e._All=function(){return(Lg=e._All=e.asm.All).apply(null,arguments)},Bg=e._Any=function(){return(Bg=e._Any=e.asm.Any).apply(null,arguments)},OC=e._ArgMax=function(){return(OC=e._ArgMax=e.asm.ArgMax).apply(null,arguments)},Vg=e._AvgPool=function(){return(Vg=e._AvgPool=e.asm.AvgPool).apply(null,arguments)},Wg=e._BatchMatMul=function(){return(Wg=e._BatchMatMul=e.asm.BatchMatMul).apply(null,arguments)},zg=e._Ceil=function(){return(zg=e._Ceil=e.asm.Ceil).apply(null,arguments)},Gg=e._ClipByValue=function(){return(Gg=e._ClipByValue=e.asm.ClipByValue).apply(null,arguments)},Pm=e._Conv2D=function(){return(Pm=e._Conv2D=e.asm.Conv2D).apply(null,arguments)},Mm=e._Conv2DBackpropInput=function(){return(Mm=e._Conv2DBackpropInput=e.asm.Conv2DBackpropInput).apply(null,arguments)},Ug=e._Cos=function(){return(Ug=e._Cos=e.asm.Cos).apply(null,arguments)},Hg=e._Cosh=function(){return(Hg=e._Cosh=e.asm.Cosh).apply(null,arguments)},qg=e._CropAndResize=function(){return(qg=e._CropAndResize=e.asm.CropAndResize).apply(null,arguments)},gc=e._Cumprod=function(){return(gc=e._Cumprod=e.asm.Cumprod).apply(null,arguments)},Kg=e._Cumsum=function(){return(Kg=e._Cumsum=e.asm.Cumsum).apply(null,arguments)},jg=e._DepthToSpace=function(){return(jg=e._DepthToSpace=e.asm.DepthToSpace).apply(null,arguments)},Xg=e._DepthwiseConv2dNative=function(){return(Xg=e._DepthwiseConv2dNative=e.asm.DepthwiseConv2dNative).apply(null,arguments)},fi=e._Elu=function(){return(fi=e._Elu=e.asm.Elu).apply(null,arguments)},Yg=e._Equal=function(){return(Yg=e._Equal=e.asm.Equal).apply(null,arguments)},Qg=e._Exp=function(){return(Qg=e._Exp=e.asm.Exp).apply(null,arguments)},Lm=e._FlipLeftRight=function(){return(Lm=e._FlipLeftRight=e.asm.FlipLeftRight).apply(null,arguments)},Zg=e._Floor=function(){return(Zg=e._Floor=e.asm.Floor).apply(null,arguments)},sp=e._FloorDiv=function(){return(sp=e._FloorDiv=e.asm.FloorDiv).apply(null,arguments)},Jg=e._FusedBatchNorm=function(){return(Jg=e._FusedBatchNorm=e.asm.FusedBatchNorm).apply(null,arguments)},tx=e._FusedConv2D=function(){return(tx=e._FusedConv2D=e.asm.FusedConv2D).apply(null,arguments)},va=e._FusedDepthwiseConv2D=function(){return(va=e._FusedDepthwiseConv2D=e.asm.FusedDepthwiseConv2D).apply(null,arguments)},xc=e._Gather=function(){return(xc=e._Gather=e.asm.Gather).apply(null,arguments)},ex=e._GatherNd=function(){return(ex=e._GatherNd=e.asm.GatherNd).apply(null,arguments)},rx=e._Greater=function(){return(rx=e._Greater=e.asm.Greater).apply(null,arguments)},ox=e._GreaterEqual=function(){return(ox=e._GreaterEqual=e.asm.GreaterEqual).apply(null,arguments)},nx=e._LeakyRelu=function(){return(nx=e._LeakyRelu=e.asm.LeakyRelu).apply(null,arguments)},Bm=e._Less=function(){return(Bm=e._Less=e.asm.Less).apply(null,arguments)},Vm=e._LessEqual=function(){return(Vm=e._LessEqual=e.asm.LessEqual).apply(null,arguments)},sx=e._Log=function(){return(sx=e._Log=e.asm.Log).apply(null,arguments)},ax=e._LogicalAnd=function(){return(ax=e._LogicalAnd=e.asm.LogicalAnd).apply(null,arguments)},Wm=e._LogicalNot=function(){return(Wm=e._LogicalNot=e.asm.LogicalNot).apply(null,arguments)},zm=e._LogicalOr=function(){return(zm=e._LogicalOr=e.asm.LogicalOr).apply(null,arguments)},ix=e._LogicalXor=function(){return(ix=e._LogicalXor=e.asm.LogicalXor).apply(null,arguments)},ux=e._Max=function(){return(ux=e._Max=e.asm.Max).apply(null,arguments)},px=e._MaxPool=function(){return(px=e._MaxPool=e.asm.MaxPool).apply(null,arguments)},Gm=e._Maximum=function(){return(Gm=e._Maximum=e.asm.Maximum).apply(null,arguments)},PC=e._Mean=function(){return(PC=e._Mean=e.asm.Mean).apply(null,arguments)},cx=e._Min=function(){return(cx=e._Min=e.asm.Min).apply(null,arguments)},lx=e._Minimum=function(){return(lx=e._Minimum=e.asm.Minimum).apply(null,arguments)},mx=e._MirrorPad=function(){return(mx=e._MirrorPad=e.asm.MirrorPad).apply(null,arguments)},fx=e._Multiply=function(){return(fx=e._Multiply=e.asm.Multiply).apply(null,arguments)},dx=e._Neg=function(){return(dx=e._Neg=e.asm.Neg).apply(null,arguments)},hx=e._NonMaxSuppressionV3=function(){return(hx=e._NonMaxSuppressionV3=e.asm.NonMaxSuppressionV3).apply(null,arguments)},gx=e._NonMaxSuppressionV4=function(){return(gx=e._NonMaxSuppressionV4=e.asm.NonMaxSuppressionV4).apply(null,arguments)},xx=e._NonMaxSuppressionV5=function(){return(xx=e._NonMaxSuppressionV5=e.asm.NonMaxSuppressionV5).apply(null,arguments)},yx=e._NotEqual=function(){return(yx=e._NotEqual=e.asm.NotEqual).apply(null,arguments)},bx=e._OneHot=function(){return(bx=e._OneHot=e.asm.OneHot).apply(null,arguments)},wx=e._PadV2=function(){return(wx=e._PadV2=e.asm.PadV2).apply(null,arguments)},Ix=e._Pow=function(){return(Ix=e._Pow=e.asm.Pow).apply(null,arguments)},Cx=e._Prelu=function(){return(Cx=e._Prelu=e.asm.Prelu).apply(null,arguments)},Sx=e._Prod=function(){return(Sx=e._Prod=e.asm.Prod).apply(null,arguments)},vx=e._RealDiv=function(){return(vx=e._RealDiv=e.asm.RealDiv).apply(null,arguments)},Tx=e._Relu=function(){return(Tx=e._Relu=e.asm.Relu).apply(null,arguments)},Nx=e._Relu6=function(){return(Nx=e._Relu6=e.asm.Relu6).apply(null,arguments)},kx=e._ResizeBilinear=function(){return(kx=e._ResizeBilinear=e.asm.ResizeBilinear).apply(null,arguments)},_x=e._ResizeNearestNeighbor=function(){return(_x=e._ResizeNearestNeighbor=e.asm.ResizeNearestNeighbor).apply(null,arguments)},Ex=e._Reverse=function(){return(Ex=e._Reverse=e.asm.Reverse).apply(null,arguments)},$x=e._RotateWithOffset=function(){return($x=e._RotateWithOffset=e.asm.RotateWithOffset).apply(null,arguments)},Ax=e._Round=function(){return(Ax=e._Round=e.asm.Round).apply(null,arguments)},Rx=e._Rsqrt=function(){return(Rx=e._Rsqrt=e.asm.Rsqrt).apply(null,arguments)},Dx=e._ScatterNd=function(){return(Dx=e._ScatterNd=e.asm.ScatterNd).apply(null,arguments)},Fx=e._SelectV2=function(){return(Fx=e._SelectV2=e.asm.SelectV2).apply(null,arguments)},Ox=e._Sigmoid=function(){return(Ox=e._Sigmoid=e.asm.Sigmoid).apply(null,arguments)},Px=e._Sin=function(){return(Px=e._Sin=e.asm.Sin).apply(null,arguments)},Mx=e._Softmax=function(){return(Mx=e._Softmax=e.asm.Softmax).apply(null,arguments)},Lx=e._SparseFillEmptyRows=function(){return(Lx=e._SparseFillEmptyRows=e.asm.SparseFillEmptyRows).apply(null,arguments)},Bx=e._SparseReshape=function(){return(Bx=e._SparseReshape=e.asm.SparseReshape).apply(null,arguments)},Vx=e._SparseSegmentReduction=function(){return(Vx=e._SparseSegmentReduction=e.asm.SparseSegmentReduction).apply(null,arguments)},Wx=e._Sqrt=function(){return(Wx=e._Sqrt=e.asm.Sqrt).apply(null,arguments)},zx=e._Square=function(){return(zx=e._Square=e.asm.Square).apply(null,arguments)},Gx=e._SquaredDifference=function(){return(Gx=e._SquaredDifference=e.asm.SquaredDifference).apply(null,arguments)},Ux=e._Step=function(){return(Ux=e._Step=e.asm.Step).apply(null,arguments)},Hx=e._StridedSlice=function(){return(Hx=e._StridedSlice=e.asm.StridedSlice).apply(null,arguments)},qx=e._Sub=function(){return(qx=e._Sub=e.asm.Sub).apply(null,arguments)},Kx=e._Sum=function(){return(Kx=e._Sum=e.asm.Sum).apply(null,arguments)},jx=e._Tan=function(){return(jx=e._Tan=e.asm.Tan).apply(null,arguments)},Xx=e._Tanh=function(){return(Xx=e._Tanh=e.asm.Tanh).apply(null,arguments)},Yx=e._Tile=function(){return(Yx=e._Tile=e.asm.Tile).apply(null,arguments)},Qx=e._TopK=function(){return(Qx=e._TopK=e.asm.TopK).apply(null,arguments)},Zx=e._Transform=function(){return(Zx=e._Transform=e.asm.Transform).apply(null,arguments)},Jx=e._Transpose=function(){return(Jx=e._Transpose=e.asm.Transpose).apply(null,arguments)},ty=e.__FusedMatMul=function(){return(ty=e.__FusedMatMul=e.asm._FusedMatMul).apply(null,arguments)},ey=e._malloc=function(){return(ey=e._malloc=e.asm.malloc).apply(null,arguments)},ry=e._free=function(){return(ry=e._free=e.asm.free).apply(null,arguments)},oy=e.___errno_location=function(){return(oy=e.___errno_location=e.asm.__errno_location).apply(null,arguments)},Um=e.stackSave=function(){return(Um=e.stackSave=e.asm.stackSave).apply(null,arguments)},Hm=e.stackRestore=function(){return(Hm=e.stackRestore=e.asm.stackRestore).apply(null,arguments)},yc=e.stackAlloc=function(){return(yc=e.stackAlloc=e.asm.stackAlloc).apply(null,arguments)},ny=e.dynCall_iijjiiii=function(){return(ny=e.dynCall_iijjiiii=e.asm.dynCall_iijjiiii).apply(null,arguments)},sy=e.dynCall_jiji=function(){return(sy=e.dynCall_jiji=e.asm.dynCall_jiji).apply(null,arguments)};e.cwrap=Dm;var ap;qe=function U(){ap||qm(),ap||(qe=U)};function qm(U){if(U=U||i,ge>0||(se(),ge>0))return;function rt(){ap||(ap=!0,e.calledRun=!0,!L&&(me(),o(e),e.onRuntimeInitialized&&e.onRuntimeInitialized(),wr()))}e.setStatus?(e.setStatus("Running..."),setTimeout(function(){setTimeout(function(){e.setStatus("")},1),rt()},1)):rt()}if(e.preInit)for(typeof e.preInit=="function"&&(e.preInit=[e.preInit]);e.preInit.length>0;)e.preInit.pop()();qm();var ip;s&&(ip={uncaughtException:process.listeners("uncaughtException").filter(function(U){return!s.uncaughtException.indexOf(U)>-1}),unhandledRejection:process.listeners("unhandledRejection").filter(function(U){return!s.unhandledRejection.indexOf(U)>-1})});var up;if(typeof t<"u")up=t;else if(typeof WasmBackendModuleThreadedSimd<"u")up=WasmBackendModuleThreadedSimd;else throw new Error("Could not find wasm module in post.js");if(ip){var ay=up._dispose;up._dispose=function(){ay(),ip.uncaughtException.forEach(function(U){process.removeListener("uncaughtException",U)}),ip.unhandledRejection.forEach(function(U){process.removeListener("unhandledRejection",U)})}}return t.ready})})();typeof sg=="object"&&typeof KI=="object"?KI.exports=qI:typeof define=="function"&&define.amd?define([],function(){return qI}):typeof sg=="object"&&(sg.WasmBackendModule=qI)});var Wo=class{constructor(t,e){this.backend=t,this.dataMover=e,this.data=new WeakMap,this.dataIdsCount=0}get(t){return this.data.has(t)||this.dataMover.moveData(this.backend,t),this.data.get(t)}set(t,e){this.dataIdsCount++,this.data.set(t,e)}has(t){return this.data.has(t)}delete(t){return this.dataIdsCount--,this.data.delete(t)}numDataIds(){return this.dataIdsCount}},jr=class{refCount(t){return Mr("refCount")}incRef(t){return Mr("incRef")}timerAvailable(){return!0}time(t){return Mr("time")}read(t){return Mr("read")}readSync(t){return Mr("readSync")}readToGPU(t,e){return Mr("readToGPU")}numDataIds(){return Mr("numDataIds")}disposeData(t,e){return Mr("disposeData")}write(t,e,o){return Mr("write")}move(t,e,o,n,s){return Mr("move")}memory(){return Mr("memory")}floatPrecision(){return Mr("floatPrecision")}epsilon(){return this.floatPrecision()===32?1e-7:1e-4}dispose(){return Mr("dispose")}};function Mr(r){throw new Error(`'${r}' not yet implemented or not found in the registry. This kernel may not be supported by the tfjs backend you have chosen`)}function HC(r){let t=r.length,e=0;for(;t>0;)e=Math.random()*t|0,t--,rf(r,t,e)}function cP(r,t){if(r.length!==t.length)throw new Error(`Array sizes must match to be shuffled together First array length was ${r.length}Second array length was ${t.length}`);let e=r.length,o=0;for(;e>0;)o=Math.random()*e|0,e--,rf(r,e,o),rf(t,e,o)}function lp(r,t,e){return Math.max(r,Math.min(t,e))}function lP(r){return r%2===0?r:r+1}function rf(r,t,e){let o=r[t];r[t]=r[e],r[e]=o}function mP(r){let t=0;for(let e=0;e<r.length;e++)t+=r[e];return t}function fP(r,t){let e=Math.random();return t*e+(1-e)*r}function dP(r,t){let e=0;for(let o=0;o<r.length;o++){let n=Number(r[o])-Number(t[o]);e+=n*n}return e}function _(r,t){if(!r)throw new Error(typeof t=="string"?t:t())}function ae(r,t,e=""){_(Cr(r,t),()=>e+` Shapes ${r} and ${t} must match`)}function Lr(r){_(r!=null,()=>"The input to the tensor constructor must be a non-null value.")}function go(r,t=[],e=!1){if(t==null&&(t=[]),Array.isArray(r)||Re(r)&&!e)for(let o=0;o<r.length;++o)go(r[o],t,e);else t.push(r);return t}function Mt(r){if(r.length===0)return 1;let t=r[0];for(let e=1;e<r.length;e++)t*=r[e];return t}function hP(r){return r.length===0}function Cr(r,t){if(r===t)return!0;if(r==null||t==null||r.length!==t.length)return!1;for(let e=0;e<r.length;e++)if(r[e]!==t[e])return!1;return!0}function Is(r){return r%1===0}function gP(r){if(Math.tanh!=null)return Math.tanh(r);if(r===1/0)return 1;if(r===-1/0)return-1;{let t=Math.exp(2*r);return(t-1)/(t+1)}}function xP(r){let t=Math.ceil(Math.sqrt(r));return[t,Math.ceil(r/t)]}function yP(r){let t=new Uint32Array(r);for(let e=0;e<r;++e)t[e]=e;return HC(t),t}function hi(r,t){return t<=r.length?r:r+" ".repeat(t-r.length)}function bP(r,t=n=>0,e,o=setTimeout){return new Promise((n,s)=>{let a=0,i=()=>{if(r()){n();return}a++;let p=t(a);if(e!=null&&a>=e){s();return}o(i,p)};i()})}function wP(r,t){let e=1,o=-1;for(let s=0;s<r.length;++s)if(r[s]>=0)e*=r[s];else if(r[s]===-1){if(o!==-1)throw Error(`Shapes can only have 1 implicit size. Found -1 at dim ${o} and dim ${s}`);o=s}else if(r[s]<0)throw Error(`Shapes can not be < 0. Found ${r[s]} at dim ${s}`);if(o===-1){if(t>0&&t!==e)throw Error(`Size(${t}) must match the product of shape ${r}`);return r}if(e===0)throw Error(`Cannot infer the missing size in [${r}] when there are 0 elements`);if(t%e!==0)throw Error(`The implicit shape can't be a fractional number. Got ${t} / ${e}`);let n=r.slice();return n[o]=t/e,n}function Na(r,t){let e=t.length;return r=r==null?t.map((o,n)=>n):[].concat(r),_(r.every(o=>o>=-e&&o<e),()=>`All values in axis param must be in range [-${e}, ${e}) but got axis ${r}`),_(r.every(o=>Is(o)),()=>`All values in axis param must be integers but got axis ${r}`),r.map(o=>o<0?e+o:o)}function my(r,t){let e=[],o=[],n=t!=null&&Array.isArray(t)&&t.length===0,s=t==null||n?null:Na(t,r).sort(),a=0;for(let i=0;i<r.length;++i){if(s!=null){if(s[a]===i&&r[i]!==1)throw new Error(`Can't squeeze axis ${i} since its dim '${r[i]}' is not 1`);(s[a]==null||s[a]>i)&&r[i]===1&&(e.push(r[i]),o.push(i)),s[a]<=i&&a++}r[i]!==1&&(e.push(r[i]),o.push(i))}return{newShape:e,keptDims:o}}function fy(r,t){let e=null;if(r==null||r==="float32")e=new Float32Array(t);else if(r==="int32")e=new Int32Array(t);else if(r==="bool")e=new Uint8Array(t);else throw new Error(`Unknown data type ${r}`);return e}function dy(r,t){let e=null;if(r==null||r==="float32")e=new Float32Array(t);else if(r==="int32")e=new Int32Array(t);else if(r==="bool")e=new Uint8Array(t);else if(r==="string")e=new Array(t);else throw new Error(`Unknown data type ${r}`);return e}function hy(r,t){for(let e=0;e<r.length;e++){let o=r[e];if(isNaN(o)||!isFinite(o))throw Error(`A tensor of type ${t} being uploaded contains ${o}.`)}}function gy(r){return r==="bool"||r==="complex64"||r==="float32"||r==="int32"||r==="string"}function IP(r,t){return!(t==="complex64"||t==="float32"&&r!=="complex64"||t==="int32"&&r!=="float32"&&r!=="complex64"||t==="bool"&&r==="bool")}function Re(r){return r instanceof Float32Array||r instanceof Int32Array||r instanceof Uint8Array||r instanceof Uint8ClampedArray}function of(r){if(r==="float32"||r==="int32")return 4;if(r==="complex64")return 8;if(r==="bool")return 1;throw new Error(`Unknown dtype ${r}`)}function xy(r){if(r==null)return 0;let t=0;return r.forEach(e=>t+=e.length),t}function xo(r){return typeof r=="string"||r instanceof String}function qC(r){return typeof r=="boolean"}function KC(r){return typeof r=="number"}function mp(r){return Array.isArray(r)?mp(r[0]):r instanceof Float32Array?"float32":r instanceof Int32Array||r instanceof Uint8Array||r instanceof Uint8ClampedArray?"int32":KC(r)?"float32":xo(r)?"string":qC(r)?"bool":"float32"}function zo(r){return!!(r&&r.constructor&&r.call&&r.apply)}function fp(r,t){for(let e=t;e<r;++e)if(r%e===0)return e;return r}function Go(r){let t=r.length;if(t<2)return[];let e=new Array(t-1);e[t-2]=r[t-1];for(let o=t-3;o>=0;--o)e[o]=e[o+1]*r[o+1];return e}function jC(r,t,e,o=!1){let n=new Array;if(t.length===1){let s=t[0]*(o?2:1);for(let a=0;a<s;a++)n[a]=e[r+a]}else{let s=t[0],a=t.slice(1),i=a.reduce((p,u)=>p*u)*(o?2:1);for(let p=0;p<s;p++)n[p]=jC(r+p*i,a,e,o)}return n}function di(r,t,e=!1){if(r.length===0)return t[0];let o=r.reduce((n,s)=>n*s)*(e?2:1);if(o===0)return[];if(o!==t.length)throw new Error(`[${r}] does not match the input size ${t.length}${e?" for a complex tensor":""}.`);return jC(0,r,t,e)}function wc(r,t){let e=dp(r,t);for(let o=0;o<e.length;o++)e[o]=1;return e}function dp(r,t){if(t==null||t==="float32"||t==="complex64")return new Float32Array(r);if(t==="int32")return new Int32Array(r);if(t==="bool")return new Uint8Array(r);throw new Error(`Unknown data type ${t}`)}function CP(r,t){let e=r.reduce((o,n)=>o*n,1);if(t==null||t==="float32")return di(r,new Float32Array(e));if(t==="int32")return di(r,new Int32Array(e));if(t==="bool")return di(r,new Uint8Array(e));throw new Error(`Unknown data type ${t}`)}function Ic(r){r.forEach(t=>{_(Number.isInteger(t)&&t>=0,()=>`Tensor must have a shape comprised of positive integers but got shape [${r}].`)})}function SP(r,t,e){if(t===0)return 0;if(t===1)return r[0];let o=r[r.length-1];for(let n=0;n<r.length-1;++n)o+=e[n]*r[n];return o}function vP(r,t,e){if(t===0)return[];if(t===1)return[r];let o=new Array(t);for(let n=0;n<o.length-1;++n)o[n]=Math.floor(r/e[n]),r-=o[n]*e[n];return o[o.length-1]=r,o}function Cc(r){return r&&r.then&&typeof r.then=="function"}var XC="tfjsflags",hp=class{constructor(t){this.global=t,this.flags={},this.flagRegistry={},this.urlFlags={},this.getQueryParams=NP,this.populateURLFlags()}setPlatform(t,e){this.platform!=null&&(P().getBool("IS_TEST")||P().getBool("PROD")||console.warn(`Platform ${this.platformName} has already been set. Overwriting the platform with ${t}.`)),this.platformName=t,this.platform=e}registerFlag(t,e,o){if(this.flagRegistry[t]={evaluationFn:e,setHook:o},this.urlFlags[t]!=null){let n=this.urlFlags[t];P().getBool("IS_TEST")||P().getBool("PROD")||console.warn(`Setting feature override from URL ${t}: ${n}.`),this.set(t,n)}}async getAsync(t){return t in this.flags?this.flags[t]:(this.flags[t]=await this.evaluateFlag(t),this.flags[t])}get(t){if(t in this.flags)return this.flags[t];let e=this.evaluateFlag(t);if(Cc(e))throw new Error(`Flag ${t} cannot be synchronously evaluated. Please use getAsync() instead.`);return this.flags[t]=e,this.flags[t]}getNumber(t){return this.get(t)}getBool(t){return this.get(t)}getFlags(){return this.flags}get features(){return this.flags}set(t,e){if(this.flagRegistry[t]==null)throw new Error(`Cannot set flag ${t} as it has not been registered.`);this.flags[t]=e,this.flagRegistry[t].setHook!=null&&this.flagRegistry[t].setHook(e)}evaluateFlag(t){if(this.flagRegistry[t]==null)throw new Error(`Cannot evaluate flag '${t}': no evaluation function found.`);return this.flagRegistry[t].evaluationFn()}setFlags(t){this.flags=Object.assign({},t)}reset(){this.flags={},this.urlFlags={},this.populateURLFlags()}populateURLFlags(){if(typeof this.global>"u"||typeof this.global.location>"u"||typeof this.global.location.search>"u")return;let t=this.getQueryParams(this.global.location.search);XC in t&&t[XC].split(",").forEach(o=>{let[n,s]=o.split(":");this.urlFlags[n]=_P(n,s)})}};function NP(r){let t={};return r.replace(/[?&]([^=?&]+)(?:=([^&]*))?/g,(e,...o)=>(kP(t,o[0],o[1]),o.join("="))),t}function kP(r,t,e){r[decodeURIComponent(t)]=decodeURIComponent(e||"")}function _P(r,t){if(t=t.toLowerCase(),t==="true"||t==="false")return t==="true";if(`${+t}`===t)return+t;throw new Error(`Could not parse value flag value ${t} for flag ${r}.`)}function P(){return nf}var nf=null;function YC(r){nf=r}var yy;function by(){if(yy==null){let r;if(typeof window<"u")r=window;else if(typeof global<"u")r=global;else if(typeof process<"u")r=process;else if(typeof self<"u")r=self;else throw new Error("Could not find a global object");yy=r}return yy}function EP(){let r=by();return r._tfGlobals==null&&(r._tfGlobals=new Map),r._tfGlobals}function Sc(r,t){let e=EP();if(e.has(r))return e.get(r);{let o=t();return e.set(r,o),e.get(r)}}var Cs="Abs",ka="Acos",_a="Acosh",yo="Add",Uo="AddN",Ss="All",vs="Any",Ho="ArgMax",gi="ArgMin",Ea="Asin",$a="Asinh",Aa="Atan",Ra="Atanh",Da="Atan2",qo="AvgPool",vc="AvgPoolGrad",xi="AvgPool3D",Tc="AvgPool3DGrad",Ko="BatchMatMul",Ts="BatchToSpaceND",yi="Bincount",$P="BroadcastTo",bi="BroadcastArgs",bo="Cast",jo="Ceil",wo="ClipByValue",wi="Complex",Ii="ComplexAbs",Ns="Concat",Xo="Conv2D",Ci="Conv2DBackpropFilter",Yo="Conv2DBackpropInput",Si="Conv3D",Nc="Conv3DBackpropFilterV2",vi="Conv3DBackpropInputV2",ks="Cos",Qo="Cosh",Zo="Cumprod",Jo="Cumsum",tn="CropAndResize",Ti="DenseBincount",en="DepthToSpace",rn="DepthwiseConv2dNative",Ni="DepthwiseConv2dNativeBackpropFilter",ki="DepthwiseConv2dNativeBackpropInput",_i="Diag",Ei="Dilation2D",sf="Dilation2DBackpropInput",af="Dilation2DBackpropFilter",on="RealDiv",$i="Einsum",_s="Elu",kc="EluGrad",Ai="Erf",nn="Equal",Es="Exp",$s="ExpandDims",Fa="Expm1",gp="FFT",As="Fill",sn="FlipLeftRight",an="Floor",un="FloorDiv",pn="FusedBatchNorm",Rs="GatherV2",cn="GatherNd",ln="Greater",mn="GreaterEqual",Io="Identity",Ri="IFFT",Di="Imag",Oa="IsFinite",Pa="IsInf",Ma="IsNan",fn="LeakyRelu",dn="Less",hn="LessEqual",Fi="LinSpace",Ds="Log",La="Log1p",gn="LogicalAnd",xn="LogicalNot",yn="LogicalOr",wy="LogicalXor",AP="LogSoftmax",RP="LowerBound",xp="LRN",_c="LRNGrad",Fs="Max",bn="Maximum",wn="MaxPool",Ec="MaxPoolGrad",Oi="MaxPool3D",$c="MaxPool3DGrad",Pi="MaxPoolWithArgmax",In="Mean",Os="Min",Cn="Minimum",Sn="MirrorPad",Mi="Mod",Li="Multinomial",vn="Multiply",Ba="Neg",Tn="NotEqual",Nn="NonMaxSuppressionV3",kn="NonMaxSuppressionV4",_n="NonMaxSuppressionV5",Ps="OnesLike",En="OneHot",Ms="Pack",$n="PadV2",DP="Pool",Ls="Pow",An="Prelu",Rn="Prod",Bi="RaggedGather",Vi="RaggedTensorToTensor",Bs="Range",Wi="Real",Va="Reciprocal",Dn="Relu",Vs="Reshape",Fn="ResizeNearestNeighbor",Ac="ResizeNearestNeighborGrad",On="ResizeBilinear",Rc="ResizeBilinearGrad",Pn="Relu6",Mn="Reverse",Ln="Round",Bn="Rsqrt",Vn="ScatterNd",zi="SearchSorted",Ws="Select",Wa="Selu",zs="Slice",Gs="Sin",za="Sinh",Ga="Sign",Wn="Sigmoid",Ua="Softplus",zn="Sqrt",Us="Sum",Hs="SpaceToBatchND",qs="SplitV",Gn="Softmax",Ks="SparseFillEmptyRows",Un="SparseReshape",js="SparseSegmentMean",Xs="SparseSegmentSum",Gi="SparseToDense",Hn="SquaredDifference",Ui="Square",qn="StridedSlice",Ys="StringNGrams",Qs="StringSplit",Zs="StringToHashBucketFast",Js="Sub",ta="Tan",Kn="Tanh",Xr="Tile",jn="TopK",Xn="Transform",Yr="Transpose",Hi="Unique",ea="Unpack",qi="UnsortedSegmentSum",FP="UpperBound",ra="ZerosLike",Co="Step",yp="FromPixels",Yn="RotateWithOffset",So="_FusedMatMul",vo="FusedConv2D",To="FusedDepthwiseConv2D";function Qn(...r){P().getBool("IS_TEST")||P().getBool("PROD")||console.warn(...r)}function OP(...r){P().getBool("IS_TEST")||P().getBool("PROD")||console.log(...r)}var bp=Sc("kernelRegistry",()=>new Map),Dc=Sc("gradRegistry",()=>new Map);function wp(r,t){let e=Iy(r,t);return bp.get(e)}function uf(r){return Dc.get(r)}function Fc(r){let t=bp.entries(),e=[];for(;;){let{done:o,value:n}=t.next();if(o)break;let[s,a]=n,[i]=s.split("_");i===r&&e.push(a)}return e}function Ha(r){let{kernelName:t,backendName:e}=r,o=Iy(t,e);bp.has(o)&&Qn(`The kernel '${t}' for backend '${e}' is already registered`),bp.set(o,r)}function PP(r){let{kernelName:t}=r;Dc.has(t)&&P().getBool("DEBUG")&&Qn(`Overriding the gradient for '${t}'`),Dc.set(t,r)}function MP(r,t){let e=Iy(r,t);if(!bp.has(e))throw new Error(`The kernel '${r}' for backend '${t}' is not registered`);bp.delete(e)}function LP(r){if(!Dc.has(r))throw new Error(`The gradient '${r}' for backend is not registered`);Dc.delete(r)}function BP(r,t){Fc(r).forEach(o=>{let n=Object.assign({},o,{backendName:t});Ha(n)})}function Iy(r,t){return`${t}_${r}`}var y={};Gt(y,{arraysEqual:()=>Cr,assert:()=>_,assertNonNegativeIntegerDimensions:()=>Ic,assertNonNull:()=>Lr,assertShapesMatch:()=>ae,bytesFromStringArray:()=>xy,bytesPerElement:()=>of,checkConversionForErrors:()=>hy,clamp:()=>lp,computeStrides:()=>Go,createScalarValue:()=>qP,createShuffledIndices:()=>yP,decodeString:()=>vp,distSquared:()=>dP,encodeString:()=>Ka,fetch:()=>jP,fingerPrint64:()=>HP,flatten:()=>go,getArrayFromDType:()=>dy,getTypedArrayFromDType:()=>fy,hasEncodingLoss:()=>IP,hexToLong:()=>Oc,indexToLoc:()=>vP,inferDtype:()=>mp,inferFromImplicitShape:()=>wP,isBoolean:()=>qC,isFunction:()=>zo,isInt:()=>Is,isNumber:()=>KC,isPromise:()=>Cc,isScalarShape:()=>hP,isString:()=>xo,isTypedArray:()=>Re,isValidDtype:()=>gy,locToIndex:()=>SP,makeOnesTypedArray:()=>wc,makeZerosNestedTypedArray:()=>CP,makeZerosTypedArray:()=>dp,nearestDivisor:()=>fp,nearestLargerEven:()=>lP,now:()=>Qi,parseAxisParam:()=>Na,randUniform:()=>fP,repeatedTry:()=>bP,rightPad:()=>hi,shuffle:()=>HC,shuffleCombo:()=>cP,sizeFromShape:()=>Mt,sizeToSquarishShape:()=>xP,squeezeShape:()=>my,sum:()=>mP,swap:()=>rf,tanh:()=>gP,toNestedArray:()=>di,toTypedArray:()=>Sp});var Ty=cp(u0());var Yi=Ty.default||Ty;function Oc(r){return Yi.fromString(r,!0,16)}var c0=Oc("c3a5c85c97cb3127"),Xi=Oc("b492b66fbe98f273"),ar=Oc("9ae16a3b2f90404f");function vy(r){return r.xor(r.shru(47))}function l0(r,t,e){let o=r.slice(t,t+e);return Yi.fromBytes(Array.from(o),!0,!0)}function pe(r,t){return l0(r,t,8)}function p0(r,t){return l0(r,t,4)}function Le(r,t){return t===0?r:r.shru(t).or(r.shl(64-t))}function qa(r,t,e=Oc("9ddfea08eb382d69")){let o=r.xor(t).mul(e);o=o.xor(o.shru(47));let n=t.xor(o).mul(e);return n=n.xor(n.shru(47)),n=n.mul(e),n}function WP(r,t,e,o,n,s){n=n.add(r),s=Le(s.add(n).add(o),21);let a=n;return n=n.add(t),n=n.add(e),s=s.add(Le(n,44)),[n.add(o),s.add(a)]}function cf(r,t,e,o){return WP(pe(r,t),pe(r,t+8),pe(r,t+16),pe(r,t+24),e,o)}function zP(r,t=r.length){if(t>=8){let e=ar.add(t*2),o=pe(r,0).add(ar),n=pe(r,t-8),s=Le(n,37).mul(e).add(o),a=Le(o,25).add(n).mul(e);return qa(s,a,e)}if(t>=4){let e=ar.add(t*2),o=p0(r,0);return qa(o.shl(3).add(t),p0(r,t-4),e)}if(t>0){let e=r[0],o=r[t>>1],n=r[t-1],s=e+(o<<8),a=t+(n<<2);return vy(ar.mul(s).xor(c0.mul(a))).mul(ar)}return ar}function GP(r,t=r.length){let e=ar.add(t*2),o=pe(r,0).mul(Xi),n=pe(r,8),s=pe(r,t-8).mul(e),a=pe(r,t-16).mul(ar);return qa(Le(o.add(n),43).add(Le(s,30)).add(a),o.add(Le(n.add(ar),18)).add(s),e)}function UP(r,t=r.length){let e=ar.add(t*2),o=pe(r,0).mul(ar),n=pe(r,8),s=pe(r,t-8).mul(e),a=pe(r,t-16).mul(ar),i=Le(o.add(n),43).add(Le(s,30)).add(a),p=qa(i,o.add(Le(n.add(ar),18)).add(s),e),u=pe(r,16).mul(e),c=pe(r,24),l=i.add(pe(r,t-32)).mul(e),m=p.add(pe(r,t-24)).mul(e);return qa(Le(u.add(c),43).add(Le(l,30)).add(m),u.add(Le(c.add(o),18)).add(l),e)}function HP(r,t=r.length){let e=Yi.fromNumber(81,!0);if(t<=32)return t<=16?zP(r,t):GP(r,t);if(t<=64)return UP(r,t);let o=e,n=e.mul(Xi).add(113),s=vy(n.mul(ar).add(113)).mul(ar),a=[Yi.UZERO,Yi.UZERO],i=[Yi.UZERO,Yi.UZERO];o=o.mul(ar).add(pe(r,0));let p=0,u=(t-1>>6)*64,c=u+(t-1&63)-63;do o=Le(o.add(n).add(a[0]).add(pe(r,p+8)),37).mul(Xi),n=Le(n.add(a[1]).add(pe(r,p+48)),42).mul(Xi),o=o.xor(i[1]),n=n.add(a[0]).add(pe(r,p+40)),s=Le(s.add(i[0]),33).mul(Xi),a=cf(r,p,a[1].mul(Xi),o.add(i[0])),i=cf(r,p+32,s.add(i[1]),n.add(pe(r,p+16))),[s,o]=[o,s],p+=64;while(p!==u);let l=Xi.add(s.and(255).shl(1));return p=c,i[0]=i[0].add(t-1&63),a[0]=a[0].add(i[0]),i[0]=i[0].add(a[0]),o=Le(o.add(n).add(a[0]).add(pe(r,p+8)),37).mul(l),n=Le(n.add(a[1]).add(pe(r,p+48)),42).mul(l),o=o.xor(i[1].mul(9)),n=n.add(a[0].mul(9).add(pe(r,p+40))),s=Le(s.add(i[0]),33).mul(l),a=cf(r,p,a[1].mul(l),o.add(i[0])),i=cf(r,p+32,s.add(i[1]),n.add(pe(r,p+16))),[s,o]=[o,s],qa(qa(a[0],i[0],l).add(vy(n).mul(c0)).add(s),qa(a[1],i[1],l).add(o),l)}function qP(r,t){return t==="string"?Ka(r):Sp([r],t)}function KP(r,t){return r instanceof Float32Array&&t==="float32"||r instanceof Int32Array&&t==="int32"||r instanceof Uint8Array&&t==="bool"}function Sp(r,t){if(t==="string")throw new Error("Cannot convert a string[] to a TypedArray");if(Array.isArray(r)&&(r=go(r)),P().getBool("DEBUG")&&hy(r,t),KP(r,t))return r;if(t==null||t==="float32"||t==="complex64")return new Float32Array(r);if(t==="int32")return new Int32Array(r);if(t==="bool"){let e=new Uint8Array(r.length);for(let o=0;o<e.length;++o)Math.round(r[o])!==0&&(e[o]=1);return e}else throw new Error(`Unknown data type ${t}`)}function Qi(){return P().platform.now()}function jP(r,t){return P().platform.fetch(r,t)}function Ka(r,t="utf-8"){return t=t||"utf-8",P().platform.encode(r,t)}function vp(r,t="utf-8"){return t=t||"utf-8",P().platform.decode(r,t)}var lf=class{constructor(t,e){this.backendTimer=t,this.logger=e,e==null&&(this.logger=new Ny)}profileKernel(t,e,o){let n,s=()=>{n=o()},a,i=Qi();if(this.backendTimer.timerAvailable())a=this.backendTimer.time(s);else{s();for(let u of n)u.dataSync();a=Promise.resolve({kernelMs:Qi()-i})}if(P().getBool("CHECK_COMPUTATION_FOR_ERRORS"))for(let u=0;u<n.length;u++){let c=n[u];c.data().then(l=>{XP(l,c.dtype,t)})}return{kernelName:t,outputs:n,inputs:e,timeMs:a.then(u=>u.kernelMs),extraInfo:a.then(u=>u.getExtraProfileInfo!=null?u.getExtraProfileInfo():"")}}logKernelProfile(t){let{kernelName:e,outputs:o,timeMs:n,inputs:s,extraInfo:a}=t;o.forEach(i=>{Promise.all([i.data(),n,a]).then(p=>{this.logger.logKernelProfile(e,i,p[0],p[1],s,p[2])})})}};function XP(r,t,e){if(t!=="float32")return!1;for(let o=0;o<r.length;o++){let n=r[o];if(isNaN(n)||!isFinite(n))return console.warn(`Found ${n} in the result of '${e}'`),!0}return!1}var Ny=class{logKernelProfile(t,e,o,n,s,a){let i=typeof n=="number"?hi(`${n}ms`,9):n.error,p=hi(t,25),u=e.rank,c=e.size,l=hi(e.shape.toString(),14),m="";for(let f in s){let d=s[f];if(d!=null){let h=d.shape||e.shape,g=h.length;m+=`${f}: ${g}D ${g>0?h:""} `}}console.log(`%c${p}	%c${i}	%c${u}D ${l}	%c${c}	%c${m}	%c${a}`,"font-weight:bold","color:red","color:blue","color: orange","color: green","color: steelblue")}};function m0(r,t,e){let o={},n={};for(let p=0;p<t.length;p++)o[t[p].id]=!0;for(let p=0;p<r.length;p++){let u=r[p],c=u.inputs;for(let l in c){let m=c[l],f=!1;for(let d=0;d<t.length;d++)if(o[m.id]){u.outputs.forEach(h=>o[h.id]=!0),f=!0,n[u.id]=!0;break}if(f)break}}let s={};s[e.id]=!0;let a={};for(let p=r.length-1;p>=0;p--){let u=r[p],c=u.inputs;for(let l=0;l<u.outputs.length;l++)if(s[u.outputs[l].id]){for(let m in c)s[c[m].id]=!0,a[u.id]=!0;break}}let i=[];for(let p=0;p<r.length;p++){let u=r[p];if(n[u.id]&&a[u.id]){let c={};for(let m in u.inputs){let f=u.inputs[m];o[f.id]&&(c[m]=f)}let l=Object.assign({},u);l.inputs=c,l.outputs=u.outputs,i.push(l)}}return i}function f0(r,t,e,o){for(let n=t.length-1;n>=0;n--){let s=t[n],a=[];if(s.outputs.forEach(p=>{let u=r[p.id];u!=null?a.push(u):a.push(null)}),s.gradient==null)throw new Error(`Cannot compute gradient: gradient function not found for ${s.kernelName}.`);let i=s.gradient(a);for(let p in s.inputs){if(!(p in i))throw new Error(`Cannot backprop through input ${p}. Available gradients found: ${Object.keys(i)}.`);let u=e(()=>i[p]());if(u.dtype!=="float32")throw new Error(`Error in gradient for op ${s.kernelName}. The gradient of input ${p} must have 'float32' dtype, but has '${u.dtype}'`);let c=s.inputs[p];if(!Cr(u.shape,c.shape))throw new Error(`Error in gradient for op ${s.kernelName}. The gradient of input '${p}' has shape '${u.shape}', which does not match the shape of the input '${c.shape}'`);if(r[c.id]==null)r[c.id]=u;else{let l=r[c.id];r[c.id]=o(l,u),l.dispose()}}}}var d0=20,Pc=3,ky=7;function h0(r,t,e,o){let n=Go(t),s=YP(r,t,e,n),a=t.length,i=mf(r,t,e,n,s),p=["Tensor"];return o&&(p.push(`  dtype: ${e}`),p.push(`  rank: ${a}`),p.push(`  shape: [${t}]`),p.push("  values:")),p.push(i.map(u=>"    "+u).join(`
`)),p.join(`
`)}function YP(r,t,e,o){let n=Mt(t),s=o[o.length-1],a=new Array(s).fill(0),i=t.length,p=e==="complex64"?Lc(r):r;if(i>1)for(let u=0;u<n/s;u++){let c=u*s;for(let l=0;l<s;l++)a[l]=Math.max(a[l],Mc(p[c+l],0,e).length)}return a}function Mc(r,t,e){let o;return Array.isArray(r)?o=`${parseFloat(r[0].toFixed(ky))} + ${parseFloat(r[1].toFixed(ky))}j`:xo(r)?o=`'${r}'`:e==="bool"?o=g0(r):o=parseFloat(r.toFixed(ky)).toString(),hi(o,t)}function g0(r){return r===0?"false":"true"}function mf(r,t,e,o,n,s=!0){let a=e==="complex64"?2:1,i=t[0],p=t.length;if(p===0){if(e==="complex64"){let h=Lc(r);return[Mc(h[0],0,e)]}return e==="bool"?[g0(r[0])]:[r[0].toString()]}if(p===1){if(i>d0){let g=Pc*a,x=Array.from(r.slice(0,g)),b=Array.from(r.slice((i-Pc)*a,i*a));return e==="complex64"&&(x=Lc(x),b=Lc(b)),["["+x.map((w,I)=>Mc(w,n[I],e)).join(", ")+", ..., "+b.map((w,I)=>Mc(w,n[i-Pc+I],e)).join(", ")+"]"]}return["["+(e==="complex64"?Lc(r):Array.from(r)).map((g,x)=>Mc(g,n[x],e)).join(", ")+"]"]}let u=t.slice(1),c=o.slice(1),l=o[0]*a,m=[];if(i>d0){for(let h=0;h<Pc;h++){let g=h*l,x=g+l;m.push(...mf(r.slice(g,x),u,e,c,n,!1))}m.push("...");for(let h=i-Pc;h<i;h++){let g=h*l,x=g+l;m.push(...mf(r.slice(g,x),u,e,c,n,h===i-1))}}else for(let h=0;h<i;h++){let g=h*l,x=g+l;m.push(...mf(r.slice(g,x),u,e,c,n,h===i-1))}let f=p===2?",":"";m[0]="["+m[0]+f;for(let h=1;h<m.length-1;h++)m[h]=" "+m[h]+f;let d=`,
`;for(let h=2;h<p;h++)d+=`
`;return m[m.length-1]=" "+m[m.length-1]+"]"+(s?"":d),m}function Lc(r){let t=[];for(let e=0;e<r.length;e+=2)t.push([r[e],r[e+1]]);return t}var Xt=class{constructor(t,e,o){if(this.dtype=e,this.shape=t.slice(),this.size=Mt(t),o!=null){let n=o.length;_(n===this.size,()=>`Length of values '${n}' does not match the size inferred by the shape '${this.size}'.`)}if(e==="complex64")throw new Error("complex64 dtype TensorBuffers are not supported. Please create a TensorBuffer for the real and imaginary parts separately and call tf.complex(real, imag).");this.values=o||dy(e,this.size),this.strides=Go(t)}set(t,...e){e.length===0&&(e=[0]),_(e.length===this.rank,()=>`The number of provided coordinates (${e.length}) must match the rank (${this.rank})`);let o=this.locToIndex(e);this.values[o]=t}get(...t){t.length===0&&(t=[0]);let e=0;for(let n of t){if(n<0||n>=this.shape[e]){let s=`Requested out of range element at ${t}.   Buffer shape=${this.shape}`;throw new Error(s)}e++}let o=t[t.length-1];for(let n=0;n<t.length-1;++n)o+=this.strides[n]*t[n];return this.values[o]}locToIndex(t){if(this.rank===0)return 0;if(this.rank===1)return t[0];let e=t[t.length-1];for(let o=0;o<t.length-1;++o)e+=this.strides[o]*t[o];return e}indexToLoc(t){if(this.rank===0)return[];if(this.rank===1)return[t];let e=new Array(this.shape.length);for(let o=0;o<e.length-1;++o)e[o]=Math.floor(t/this.strides[o]),t-=e[o]*this.strides[o];return e[e.length-1]=t,e}get rank(){return this.shape.length}toTensor(){return ko().makeTensor(this.values,this.shape,this.dtype)}},ko=null,Tp=null,QP=null;function x0(r){ko=r}function y0(r){Tp=r}function b0(r){QP=r}var Ut=class{constructor(t,e,o,n){this.kept=!1,this.isDisposedInternal=!1,this.shape=t.slice(),this.dtype=e||"float32",this.size=Mt(t),this.strides=Go(t),this.dataId=o,this.id=n,this.rankType=this.rank<5?this.rank.toString():"higher"}get rank(){return this.shape.length}async buffer(){let t=await this.data();return Tp.buffer(this.shape,this.dtype,t)}bufferSync(){return Tp.buffer(this.shape,this.dtype,this.dataSync())}async array(){let t=await this.data();return di(this.shape,t,this.dtype==="complex64")}arraySync(){return di(this.shape,this.dataSync(),this.dtype==="complex64")}async data(){this.throwIfDisposed();let t=ko().read(this.dataId);if(this.dtype==="string"){let e=await t;try{return e.map(o=>vp(o))}catch{throw new Error("Failed to decode the string bytes into utf-8. To get the original bytes, call tensor.bytes().")}}return t}dataToGPU(t){return this.throwIfDisposed(),ko().readToGPU(this.dataId,t)}dataSync(){this.throwIfDisposed();let t=ko().readSync(this.dataId);if(this.dtype==="string")try{return t.map(e=>vp(e))}catch{throw new Error("Failed to decode the string bytes into utf-8. To get the original bytes, call tensor.bytes().")}return t}async bytes(){this.throwIfDisposed();let t=await ko().read(this.dataId);return this.dtype==="string"?t:new Uint8Array(t.buffer)}dispose(){this.isDisposed||(ko().disposeTensor(this),this.isDisposedInternal=!0)}get isDisposed(){return this.isDisposedInternal}throwIfDisposed(){if(this.isDisposed)throw new Error("Tensor is disposed.")}print(t=!1){return Tp.print(this,t)}clone(){return this.throwIfDisposed(),Tp.clone(this)}toString(t=!1){let e=this.dataSync();return h0(e,this.shape,this.dtype,t)}cast(t){return this.throwIfDisposed(),Tp.cast(this,t)}variable(t=!0,e,o){return this.throwIfDisposed(),ko().makeVariable(this,t,e,o)}};Object.defineProperty(Ut,Symbol.hasInstance,{value:r=>!!r&&r.data!=null&&r.dataSync!=null&&r.throwIfDisposed!=null});function R(){return Sc("Tensor",()=>Ut)}R();var Zn=class extends Ut{constructor(t,e,o,n){super(t.shape,t.dtype,t.dataId,n),this.trainable=e,this.name=o}assign(t){if(t.dtype!==this.dtype)throw new Error(`dtype of the new value (${t.dtype}) and previous value (${this.dtype}) must match`);if(!Cr(t.shape,this.shape))throw new Error(`shape of the new value (${t.shape}) and previous value (${this.shape}) must match`);ko().disposeTensor(this),this.dataId=t.dataId,ko().incRef(this,null)}dispose(){ko().disposeVariable(this),this.isDisposedInternal=!0}};Object.defineProperty(Zn,Symbol.hasInstance,{value:r=>r instanceof Ut&&r.assign!=null&&r.assign instanceof Function});var Dy={};Gt(Dy,{assertTypesMatch:()=>Ry,getTensorsInContainer:()=>Bc,isTensorInList:()=>JP,makeTypesMatch:()=>kt});var ff;(function(r){r.R0="R0",r.R1="R1",r.R2="R2",r.R3="R3",r.R4="R4",r.R5="R5",r.R6="R6"})(ff||(ff={}));var _y;(function(r){r.float32="float32",r.int32="int32",r.bool="int32",r.complex64="complex64"})(_y||(_y={}));var Ey;(function(r){r.float32="float32",r.int32="int32",r.bool="bool",r.complex64="complex64"})(Ey||(Ey={}));var $y;(function(r){r.float32="float32",r.int32="float32",r.bool="float32",r.complex64="complex64"})($y||($y={}));var Ay;(function(r){r.float32="complex64",r.int32="complex64",r.bool="complex64",r.complex64="complex64"})(Ay||(Ay={}));var ZP={float32:$y,int32:_y,bool:Ey,complex64:Ay};function Ie(r,t){if(r==="string"||t==="string"){if(r==="string"&&t==="string")return"string";throw new Error(`Can not upcast ${r} with ${t}`)}return ZP[r][t]}function ja(r){return Ie(r,"int32")}function kt(r,t){if(r.dtype===t.dtype)return[r,t];let e=Ie(r.dtype,t.dtype);return[r.cast(e),t.cast(e)]}function Ry(r,t){_(r.dtype===t.dtype,()=>`The dtypes of the first(${r.dtype}) and second(${t.dtype}) input must match`)}function JP(r,t){return t.some(e=>e.id===r.id)}function Bc(r){let t=[];return w0(r,t,new Set),t}function w0(r,t,e){if(r==null)return;if(r instanceof Ut){t.push(r);return}if(!tM(r))return;let o=r;for(let n in o){let s=o[n];e.has(s)||(e.add(s),w0(s,t,e))}}function tM(r){return Array.isArray(r)||typeof r=="object"}function Fy(r){return r.kernelName!=null}var df=class{constructor(){this.registeredVariables={},this.nextTapeNodeId=0,this.numBytes=0,this.numTensors=0,this.numStringTensors=0,this.numDataBuffers=0,this.gradientDepth=0,this.kernelDepth=0,this.scopeStack=[],this.numDataMovesStack=[],this.nextScopeId=0,this.tensorInfo=new WeakMap,this.profiling=!1,this.activeProfile={newBytes:0,newTensors:0,peakBytes:0,kernels:[],result:null,get kernelNames(){return Array.from(new Set(this.kernels.map(t=>t.name)))}}}dispose(){for(let t in this.registeredVariables)this.registeredVariables[t].dispose()}},Vc=class r{constructor(t){this.ENV=t,this.registry={},this.registryFactory={},this.pendingBackendInitId=0,this.state=new df}async ready(){if(this.pendingBackendInit!=null)return this.pendingBackendInit.then(()=>{});if(this.backendInstance!=null)return;let t=this.getSortedBackends();for(let e=0;e<t.length;e++){let o=t[e];if(await this.initializeBackend(o).success){await this.setBackend(o);return}}throw new Error("Could not initialize any backends, all backend initializations failed.")}get backend(){if(this.pendingBackendInit!=null)throw new Error(`Backend '${this.backendName}' has not yet been initialized. Make sure to await tf.ready() or await tf.setBackend() before calling other methods`);if(this.backendInstance==null){let{name:t,asyncInit:e}=this.initializeBackendsAndReturnBest();if(e)throw new Error(`The highest priority backend '${t}' has not yet been initialized. Make sure to await tf.ready() or await tf.setBackend() before calling other methods`);this.setBackend(t)}return this.backendInstance}backendNames(){return Object.keys(this.registryFactory)}findBackend(t){if(!(t in this.registry))if(t in this.registryFactory){let{asyncInit:e}=this.initializeBackend(t);if(e)return null}else return null;return this.registry[t]}findBackendFactory(t){return t in this.registryFactory?this.registryFactory[t].factory:null}registerBackend(t,e,o=1){return t in this.registryFactory?(Qn(`${t} backend was already registered. Reusing existing backend factory.`),!1):(this.registryFactory[t]={factory:e,priority:o},!0)}async setBackend(t){if(this.registryFactory[t]==null)throw new Error(`Backend name '${t}' not found in registry`);if(this.backendName=t,this.registry[t]==null){this.backendInstance=null;let{success:e,asyncInit:o}=this.initializeBackend(t);if(!(o?await e:e))return!1}return this.backendInstance=this.registry[t],this.setupRegisteredKernels(),this.profiler=new lf(this.backendInstance),!0}setupRegisteredKernels(){Fc(this.backendName).forEach(e=>{e.setupFunc!=null&&e.setupFunc(this.backendInstance)})}disposeRegisteredKernels(t){Fc(t).forEach(o=>{o.disposeFunc!=null&&o.disposeFunc(this.registry[t])})}initializeBackend(t){let e=this.registryFactory[t];if(e==null)throw new Error(`Cannot initialize backend ${t}, no registration found.`);try{let o=e.factory();if(o&&!(o instanceof jr)&&typeof o.then=="function"){let n=++this.pendingBackendInitId,s=o.then(a=>n<this.pendingBackendInitId?!1:(this.registry[t]=a,this.pendingBackendInit=null,!0)).catch(a=>(n<this.pendingBackendInitId||(this.pendingBackendInit=null,Qn(`Initialization of backend ${t} failed`),Qn(a.stack||a.message)),!1));return this.pendingBackendInit=s,{success:s,asyncInit:!0}}else return this.registry[t]=o,{success:!0,asyncInit:!1}}catch(o){return Qn(`Initialization of backend ${t} failed`),Qn(o.stack||o.message),{success:!1,asyncInit:!1}}}removeBackend(t){if(!(t in this.registryFactory))throw new Error(`${t} backend not found in registry`);this.backendName===t&&this.pendingBackendInit!=null&&this.pendingBackendInitId++,t in this.registry&&(this.disposeRegisteredKernels(t),this.registry[t].dispose(),delete this.registry[t]),delete this.registryFactory[t],this.backendName===t&&(this.pendingBackendInit=null,this.backendName=null,this.backendInstance=null)}getSortedBackends(){if(Object.keys(this.registryFactory).length===0)throw new Error("No backend found in registry.");return Object.keys(this.registryFactory).sort((t,e)=>this.registryFactory[e].priority-this.registryFactory[t].priority)}initializeBackendsAndReturnBest(){let t=this.getSortedBackends();for(let e=0;e<t.length;e++){let o=t[e],{success:n,asyncInit:s}=this.initializeBackend(o);if(s||n)return{name:o,asyncInit:s}}throw new Error("Could not initialize any backends, all backend initializations failed.")}moveData(t,e){let o=this.state.tensorInfo.get(e),n=o.backend,s=this.readSync(e),a=n.refCount(e);n.disposeData(e,!0),o.backend=t,t.move(e,s,o.shape,o.dtype,a),this.shouldCheckForMemLeaks()&&this.state.numDataMovesStack[this.state.numDataMovesStack.length-1]++}tidy(t,e){let o=null;if(e==null){if(typeof t!="function")throw new Error("Please provide a function to tidy()");e=t}else{if(typeof t!="string"&&!(t instanceof String))throw new Error("When calling with two arguments, the first argument to tidy() must be a string");if(typeof e!="function")throw new Error("When calling with two arguments, the 2nd argument to tidy() must be a function");o=t}let n;return this.scopedRun(()=>this.startScope(o),()=>this.endScope(n),()=>(n=e(),n instanceof Promise&&console.error("Cannot return a Promise inside of tidy."),n))}scopedRun(t,e,o){t();try{let n=o();return e(),n}catch(n){throw e(),n}}nextTensorId(){return r.nextTensorId++}nextVariableId(){return r.nextVariableId++}clone(t){let e=k.runKernel(Io,{x:t}),o={x:t},n=a=>({x:()=>{let i="float32",p={x:a},u={dtype:i};return k.runKernel(bo,p,u)}}),s=[];return this.addTapeNode(this.state.activeScope.name,o,[e],n,s,{}),e}runKernel(t,e,o){if(this.backendName==null&&this.backend,!(wp(t,this.backendName)!=null))throw new Error(`Kernel '${t}' not registered for backend '${this.backendName}'`);return this.runKernelFunc({kernelName:t,inputs:e,attrs:o})}shouldCheckForMemLeaks(){return this.ENV.getBool("IS_TEST")}checkKernelForMemLeak(t,e,o){let n=this.backend.numDataIds(),s=0;o.forEach(p=>{s+=p.dtype==="complex64"?3:1});let a=this.state.numDataMovesStack[this.state.numDataMovesStack.length-1],i=n-e-s-a;if(i>0)throw new Error(`Backend '${this.backendName}' has an internal memory leak (${i} data ids) after running '${t}'`)}runKernelFunc(t){let e,o=[],n=this.isTapeOn(),s=this.state.numBytes,a=this.state.numTensors;this.shouldCheckForMemLeaks()&&this.state.numDataMovesStack.push(0);let i;this.backendName==null&&this.backend;let p,u=Fy(t)?t.kernelName:this.state.activeScope!=null?this.state.activeScope.name:"";if(Fy(t)){let{kernelName:d,inputs:h,attrs:g}=t;this.backendName==null&&this.backend;let x=wp(d,this.backendName);_(x!=null,()=>`Cannot find registered kernel '${d}' for backend '${this.backendName}'`),i=()=>{let b=this.backend.numDataIds();p=x.kernelFunc({inputs:h,attrs:g,backend:this.backend});let w=Array.isArray(p)?p:[p];this.shouldCheckForMemLeaks()&&this.checkKernelForMemLeak(d,b,w);let I=w.map(N=>N.rank!=null?N:this.makeTensorFromTensorInfo(N));if(n){let N=this.getTensorsForGradient(d,h,I);o=this.saveTensorsForBackwardMode(N)}return I}}else{let{forwardFunc:d}=t,h=g=>{n&&(o=g.map(x=>this.keep(this.clone(x))))};i=()=>{let g=this.backend.numDataIds();p=this.tidy(()=>d(this.backend,h));let x=Array.isArray(p)?p:[p];return this.shouldCheckForMemLeaks()&&this.checkKernelForMemLeak(u,g,x),x}}let{inputs:c,attrs:l}=t,m=Fy(t)?null:t.backwardsFunc,f;return this.scopedRun(()=>this.state.kernelDepth++,()=>this.state.kernelDepth--,()=>{!this.ENV.getBool("DEBUG")&&!this.state.profiling?e=i():(f=this.profiler.profileKernel(u,c,()=>i()),this.ENV.getBool("DEBUG")&&this.profiler.logKernelProfile(f),e=f.outputs)}),n&&this.addTapeNode(u,c,e,m,o,l),this.state.profiling&&this.state.activeProfile.kernels.push({name:u,bytesAdded:this.state.numBytes-s,totalBytesSnapshot:this.state.numBytes,tensorsAdded:this.state.numTensors-a,totalTensorsSnapshot:this.state.numTensors,inputShapes:Object.keys(c).map(d=>c[d]!=null?c[d].shape:null),outputShapes:e.map(d=>d.shape),kernelTimeMs:f.timeMs,extraInfo:f.extraInfo}),Array.isArray(p)?e:e[0]}saveTensorsForBackwardMode(t){return t.map(o=>this.keep(this.clone(o)))}getTensorsForGradient(t,e,o){let n=uf(t);if(n!=null){let s=n.inputsToSave||[],a=n.outputsToSave||[],i;n.saveAllInputs?(_(Array.isArray(e),()=>"saveAllInputs is true, expected inputs to be an array."),i=Object.keys(e).map(u=>e[u])):i=s.map(u=>e[u]);let p=o.filter((u,c)=>a[c]);return i.concat(p)}return[]}makeTensor(t,e,o,n){if(t==null)throw new Error("Values passed to engine.makeTensor() are null");o=o||"float32",n=n||this.backend;let s=t;o==="string"&&xo(t[0])&&(s=t.map(p=>Ka(p)));let a=n.write(s,e,o),i=new Ut(e,o,a,this.nextTensorId());if(this.trackTensor(i,n),o==="string"){let p=this.state.tensorInfo.get(a),u=xy(s);this.state.numBytes+=u-p.bytes,p.bytes=u}return i}makeTensorFromDataId(t,e,o,n){o=o||"float32";let s={dataId:t,shape:e,dtype:o};return this.makeTensorFromTensorInfo(s,n)}makeTensorFromTensorInfo(t,e){let{dataId:o,shape:n,dtype:s}=t,a=new Ut(n,s,o,this.nextTensorId());return this.trackTensor(a,e),a}makeVariable(t,e=!0,o,n){o=o||this.nextVariableId().toString(),n!=null&&n!==t.dtype&&(t=t.cast(n));let s=new Zn(t,e,o,this.nextTensorId());if(this.state.registeredVariables[s.name]!=null)throw new Error(`Variable with name ${s.name} was already registered`);return this.state.registeredVariables[s.name]=s,this.incRef(s,this.backend),s}trackTensor(t,e){this.state.numTensors++,t.dtype==="string"&&this.state.numStringTensors++;let o=0;t.dtype!=="complex64"&&t.dtype!=="string"&&(o=t.size*of(t.dtype)),this.state.numBytes+=o,this.state.tensorInfo.has(t.dataId)||(this.state.numDataBuffers++,this.state.tensorInfo.set(t.dataId,{backend:e||this.backend,dtype:t.dtype,shape:t.shape,bytes:o})),t instanceof Zn||this.track(t)}incRef(t,e){this.trackTensor(t,e),this.backend.incRef(t.dataId)}removeDataId(t,e){this.state.tensorInfo.has(t)&&this.state.tensorInfo.get(t).backend===e&&(this.state.tensorInfo.delete(t),this.state.numDataBuffers--)}disposeTensor(t){if(!this.state.tensorInfo.has(t.dataId))return;let e=this.state.tensorInfo.get(t.dataId);if(this.state.numTensors--,t.dtype==="string"&&(this.state.numStringTensors--,this.state.numBytes-=e.bytes),t.dtype!=="complex64"&&t.dtype!=="string"){let o=t.size*of(t.dtype);this.state.numBytes-=o}e.backend.disposeData(t.dataId)&&this.removeDataId(t.dataId,e.backend)}disposeVariables(){for(let t in this.state.registeredVariables){let e=this.state.registeredVariables[t];this.disposeVariable(e)}}disposeVariable(t){this.disposeTensor(t),this.state.registeredVariables[t.name]!=null&&delete this.state.registeredVariables[t.name]}memory(){let t=this.backend.memory();return t.numTensors=this.state.numTensors,t.numDataBuffers=this.state.numDataBuffers,t.numBytes=this.state.numBytes,this.state.numStringTensors>0&&(t.unreliable=!0,t.reasons==null&&(t.reasons=[]),t.reasons.push("Memory usage by string tensors is approximate (2 bytes per character)")),t}async profile(t){this.state.profiling=!0;let e=this.state.numBytes,o=this.state.numTensors;this.state.activeProfile.kernels=[],this.state.activeProfile.result=await t(),this.state.profiling=!1,this.state.activeProfile.peakBytes=Math.max(...this.state.activeProfile.kernels.map(n=>n.totalBytesSnapshot)),this.state.activeProfile.newBytes=this.state.numBytes-e,this.state.activeProfile.newTensors=this.state.numTensors-o;for(let n of this.state.activeProfile.kernels)n.kernelTimeMs=await n.kernelTimeMs,n.extraInfo=await n.extraInfo;return this.state.activeProfile}isTapeOn(){return this.state.gradientDepth>0&&this.state.kernelDepth===0}addTapeNode(t,e,o,n,s,a){let i={id:this.state.nextTapeNodeId++,kernelName:t,inputs:e,outputs:o,saved:s},p=uf(t);p!=null&&(n=p.gradFunc),n!=null&&(i.gradient=u=>(u=u.map((c,l)=>{if(c==null){let m=o[l],f=dp(m.size,m.dtype);return this.makeTensor(f,m.shape,m.dtype)}return c}),n(u.length>1?u:u[0],s,a))),this.state.activeTape.push(i)}keep(t){return t.kept=!0,t}startTape(){this.state.gradientDepth===0&&(this.state.activeTape=[]),this.state.gradientDepth++}endTape(){this.state.gradientDepth--}startScope(t){let e={track:[],name:"unnamed scope",id:this.state.nextScopeId++};t&&(e.name=t),this.state.scopeStack.push(e),this.state.activeScope=e}endScope(t){let e=Bc(t),o=new Set(e.map(s=>s.id));for(let s=0;s<this.state.activeScope.track.length;s++){let a=this.state.activeScope.track[s];!a.kept&&!o.has(a.id)&&a.dispose()}let n=this.state.scopeStack.pop();this.state.activeScope=this.state.scopeStack.length===0?null:this.state.scopeStack[this.state.scopeStack.length-1],e.forEach(s=>{!s.kept&&s.scopeId===n.id&&this.track(s)})}gradients(t,e,o,n=!1){if(_(e.length>0,()=>"gradients() received an empty list of xs."),o!=null&&o.dtype!=="float32")throw new Error(`dy must have 'float32' dtype, but has '${o.dtype}'`);let s=this.scopedRun(()=>this.startTape(),()=>this.endTape(),()=>this.tidy("forward",t));_(s instanceof Ut,()=>"The result y returned by f() must be a tensor.");let a=m0(this.state.activeTape,e,s);if(!n&&a.length===0&&e.length>0)throw new Error("Cannot compute gradient of y=f(x) with respect to x. Make sure that the f you passed encloses all operations that lead from x to y.");return this.tidy("backward",()=>{let i={};i[s.id]=o??eM(s.shape),f0(i,a,u=>this.tidy(u),rM);let p=e.map(u=>i[u.id]);return this.state.gradientDepth===0&&(this.state.activeTape.forEach(u=>{for(let c of u.saved)c.dispose()}),this.state.activeTape=null),{value:s,grads:p}})}customGrad(t){return _(zo(t),()=>"The f passed in customGrad(f) must be a function."),(...e)=>{_(e.every(i=>i instanceof Ut),()=>"The args passed in customGrad(f)(x1, x2,...) must all be tensors");let o,n={};e.forEach((i,p)=>{n[p]=i});let s=(i,p)=>(o=t(...e,p),_(o.value instanceof Ut,()=>"The function f passed in customGrad(f) must return an object where `obj.value` is a tensor"),_(zo(o.gradFunc),()=>"The function f passed in customGrad(f) must return an object where `obj.gradFunc` is a function."),o.value),a=(i,p)=>{let u=o.gradFunc(i,p),c=Array.isArray(u)?u:[u];_(c.length===e.length,()=>"The function f passed in customGrad(f) must return an object where `obj.gradFunc` is a function that returns the same number of tensors as inputs passed to f(...)."),_(c.every(m=>m instanceof Ut),()=>"The function f passed in customGrad(f) must return an object where `obj.gradFunc` is a function that returns a list of only tensors.");let l={};return c.forEach((m,f)=>{l[f]=()=>m}),l};return this.runKernelFunc({forwardFunc:s,backwardsFunc:a,inputs:n})}}readSync(t){return this.state.tensorInfo.get(t).backend.readSync(t)}read(t){return this.state.tensorInfo.get(t).backend.read(t)}readToGPU(t,e){return this.state.tensorInfo.get(t).backend.readToGPU(t,e)}async time(t){let e=Qi(),o=await this.backend.time(t);return o.wallMs=Qi()-e,o}track(t){return this.state.activeScope!=null&&(t.scopeId=this.state.activeScope.id,this.state.activeScope.track.push(t)),t}get registeredVariables(){return this.state.registeredVariables}reset(){this.pendingBackendInitId++,this.state.dispose(),this.ENV.reset(),this.state=new df;for(let t in this.registry)this.disposeRegisteredKernels(t),this.registry[t].dispose(),delete this.registry[t];this.backendName=null,this.backendInstance=null,this.pendingBackendInit=null}};Vc.nextTensorId=0;Vc.nextVariableId=0;function eM(r){let t=wc(Mt(r),"float32");return k.makeTensor(t,r,"float32")}function Oy(){let r=by();if(r._tfengine==null){let t=new hp(r);r._tfengine=new Vc(t)}return YC(r._tfengine.ENV),x0(()=>r._tfengine),r._tfengine}var k=Oy();function rM(r,t){let e={a:r,b:t};return k.runKernel("Add",e)}function Ke(r,t){let e=r;if(Re(r))return t==="string"?[]:[r.length];if(!Array.isArray(r))return[];let o=[];for(;Array.isArray(e)||Re(e)&&t!=="string";)o.push(e.length),e=e[0];return Array.isArray(r)&&P().getBool("TENSORLIKE_CHECK_SHAPE_CONSISTENCY")&&C0(r,o,[]),o}function C0(r,t,e){if(e=e||[],!Array.isArray(r)&&!Re(r)){_(t.length===0,()=>`Element arr[${e.join("][")}] is a primitive, but should be an array/TypedArray of ${t[0]} elements`);return}_(t.length>0,()=>`Element arr[${e.join("][")}] should be a primitive, but is an array of ${r.length} elements`),_(r.length===t[0],()=>`Element arr[${e.join("][")}] should have ${t[0]} elements, but has ${r.length} elements`);let o=t.slice(1);for(let n=0;n<r.length;++n)C0(r[n],o,e.concat(n))}function I0(r,t,e,o){if(r!=="string_or_numeric"){if(r==null)throw new Error("Expected dtype cannot be null.");if(r!=="numeric"&&r!==t||r==="numeric"&&t==="string")throw new Error(`Argument '${e}' passed to '${o}' must be ${r} tensor, but got ${t} tensor`)}}function S(r,t,e,o="numeric"){if(r instanceof Ut)return I0(o,r.dtype,t,e),r;let n=mp(r);if(n!=="string"&&["bool","int32","float32"].indexOf(o)>=0&&(n=o),I0(o,n,t,e),r==null||!Re(r)&&!Array.isArray(r)&&typeof r!="number"&&typeof r!="boolean"&&typeof r!="string"){let p=r==null?"null":r.constructor.name;throw new Error(`Argument '${t}' passed to '${e}' must be a Tensor or TensorLike, but got '${p}'`)}let s=Ke(r,n);!Re(r)&&!Array.isArray(r)&&(r=[r]);let i=n!=="string"?Sp(r,n):go(r,[],!0);return k.makeTensor(i,s,n)}function oa(r,t,e,o="numeric"){if(!Array.isArray(r))throw new Error(`Argument ${t} passed to ${e} must be a \`Tensor[]\` or \`TensorLike[]\``);return r.map((s,a)=>S(s,`${t}[${a}]`,e,o))}var hf="__op";function T(r){let t=Object.keys(r);if(t.length!==1)throw new Error(`Please provide an object with a single key (operation name) mapping to a function. Got an object with ${t.length} keys.`);let e=t[0],o=r[e];e.endsWith("_")&&(e=e.substring(0,e.length-1)),e=e+hf;let n=(...s)=>{k.startScope(e);try{let a=o(...s);return Cc(a)&&console.error("Cannot return a Promise inside of tidy."),k.endScope(a),a}catch(a){throw k.endScope(null),a}};return Object.defineProperty(n,"name",{value:e,configurable:!0}),n}function oM(r){let t=S(r,"x","abs");if(t.dtype==="complex64"){let e={x:t};return k.runKernel(Ii,e)}else{let e={x:t};return k.runKernel("Abs",e)}}var ke=T({abs_:oM});function nM(r){let e={x:S(r,"x","acos")};return k.runKernel(ka,e)}var Wc=T({acos_:nM});function sM(r){let e={x:S(r,"x","acosh")};return k.runKernel(_a,e)}var zc=T({acosh_:sM});function aM(r,t){let e=S(r,"a","add"),o=S(t,"b","add");[e,o]=kt(e,o);let n={a:e,b:o};return k.runKernel("Add",n)}var lt=T({add_:aM});function iM(r){_(Array.isArray(r),()=>"The argument passed to tf.addN() must be a list of tensors"),_(r.length>=1,()=>`Must pass at least one tensor to tf.addN(), but got ${r.length}`);let t=r.map((n,s)=>S(n,`tensors${s}`,"addN")),e=t[0];t.forEach(n=>{if(n.dtype!==e.dtype)throw new Error("All tensors passed to tf.addN() must have the same dtype")}),t.forEach(n=>{if(!Cr(n.shape,e.shape))throw new Error("All tensors passed to tf.addN() must have the same shape")});let o=t;return k.runKernel(Uo,o)}var Py=T({addN_:iM});function uM(r,t=null,e=!1){let n={x:S(r,"x","all","bool")},s={axis:t,keepDims:e};return k.runKernel("All",n,s)}var Gc=T({all_:uM});function pM(r,t=null,e=!1){let n={x:S(r,"x","any","bool")},s={axis:t,keepDims:e};return k.runKernel("Any",n,s)}var Uc=T({any_:pM});function cM(r,t=0){let o={x:S(r,"x","argMax")},n={axis:t};return k.runKernel(Ho,o,n)}var Hc=T({argMax_:cM});function lM(r,t=0){let o={x:S(r,"x","argMin")},n={axis:t};return k.runKernel(gi,o,n)}var qc=T({argMin_:lM});function mM(r){let e={x:S(r,"x","asin")};return k.runKernel(Ea,e)}var Kc=T({asin_:mM});function fM(r){let e={x:S(r,"x","asinh")};return k.runKernel($a,e)}var jc=T({asinh_:fM});function dM(r){let e={x:S(r,"x","atan")};return k.runKernel(Aa,e)}var Xc=T({atan_:dM});function hM(r,t){let e=S(r,"a","atan2"),o=S(t,"b","atan2");[e,o]=kt(e,o);let n={a:e,b:o};return k.runKernel(Da,n)}var Yc=T({atan2_:hM});function gM(r){let e={x:S(r,"x","atanh")};return k.runKernel(Ra,e)}var Qc=T({atanh_:gM});function xM(r,t){let e=S(r,"x","cast");if(!gy(t))throw new Error(`Failed to cast to unknown dtype ${t}`);if(t==="string"&&e.dtype!=="string"||t!=="string"&&e.dtype==="string")throw new Error("Only strings can be casted to strings");let o={x:e},n={dtype:t};return k.runKernel(bo,o,n)}var Ct=T({cast_:xM});function yM(r,t,e,o,n="NHWC",s){let a=r[3],i=[...t,a],p=v0(n);return tu(r,i,e,s,o,null,null,p)}function Ly(r,t,e,o,n,s,a="channelsLast"){let[i,p]=gf(t),u;if(a==="channelsLast")u=[i,p,r[3],r[3]];else if(a==="channelsFirst")u=[i,p,r[1],r[1]];else throw new Error(`Unknown dataFormat ${a}`);return tu(r,u,e,o,n,s,!1,a)}function bM(r,t,e,o,n,s,a="NDHWC"){let[i,p,u]=My(t),c,l;if(a==="NDHWC")l="channelsLast",c=[i,p,u,r[4],r[4]];else if(a==="NCDHW")l="channelsFirst",c=[i,p,u,r[1],r[1]];else throw new Error(`Unknown dataFormat ${a}`);return S0(r,c,e,o,n,!1,l,s)}function tu(r,t,e,o,n,s,a=!1,i="channelsLast"){let[p,u,c,l]=[-1,-1,-1,-1];if(i==="channelsLast")[p,u,c,l]=r;else if(i==="channelsFirst")[p,l,u,c]=r;else throw new Error(`Unknown dataFormat ${i}`);let[m,f,,d]=t,[h,g]=gf(e),[x,b]=gf(o),w=Np(m,x),I=Np(f,b),{padInfo:N,outHeight:E,outWidth:$}=CM(n,u,c,h,g,w,I,s,i),A=a?d*l:d,F;return i==="channelsFirst"?F=[p,A,E,$]:i==="channelsLast"&&(F=[p,E,$,A]),{batchSize:p,dataFormat:i,inHeight:u,inWidth:c,inChannels:l,outHeight:E,outWidth:$,outChannels:A,padInfo:N,strideHeight:h,strideWidth:g,filterHeight:m,filterWidth:f,effectiveFilterHeight:w,effectiveFilterWidth:I,dilationHeight:x,dilationWidth:b,inShape:r,outShape:F,filterShape:t}}function S0(r,t,e,o,n,s=!1,a="channelsLast",i){let[p,u,c,l,m]=[-1,-1,-1,-1,-1];if(a==="channelsLast")[p,u,c,l,m]=r;else if(a==="channelsFirst")[p,m,u,c,l]=r;else throw new Error(`Unknown dataFormat ${a}`);let[f,d,h,,g]=t,[x,b,w]=My(e),[I,N,E]=My(o),$=Np(f,I),A=Np(d,N),F=Np(h,E),{padInfo:O,outDepth:M,outHeight:L,outWidth:V}=SM(n,u,c,l,x,b,w,$,A,F,i),G=s?g*m:g,z;return a==="channelsFirst"?z=[p,G,M,L,V]:a==="channelsLast"&&(z=[p,M,L,V,G]),{batchSize:p,dataFormat:a,inDepth:u,inHeight:c,inWidth:l,inChannels:m,outDepth:M,outHeight:L,outWidth:V,outChannels:G,padInfo:O,strideDepth:x,strideHeight:b,strideWidth:w,filterDepth:f,filterHeight:d,filterWidth:h,effectiveFilterDepth:$,effectiveFilterHeight:A,effectiveFilterWidth:F,dilationDepth:I,dilationHeight:N,dilationWidth:E,inShape:r,outShape:z,filterShape:t}}function wM(r,t,e,o,n){o==null&&(o=By(r,t,e));let s=r[0],a=r[1],i=Zi((s-t+2*o)/e+1,n),p=Zi((a-t+2*o)/e+1,n);return[i,p]}function IM(r,t,e,o,n,s){n==null&&(n=By(r,t,o));let a=r[0],i=r[1],p=r[2],u=Zi((a-t+2*n)/o+1,s),c=Zi((i-t+2*n)/o+1,s),l=Zi((p-t+2*n)/o+1,s);return[u,c,l,e]}function By(r,t,e,o=1){let n=Np(t,o);return Math.floor((r[0]*(e-1)-e+n)/2)}function gf(r){return typeof r=="number"?[r,r,r]:r.length===2?[r[0],r[1],1]:r}function My(r){return typeof r=="number"?[r,r,r]:r}function Np(r,t){return t<=1?r:r+(r-1)*(t-1)}function CM(r,t,e,o,n,s,a,i,p){let u,c,l;if(typeof r=="number"){u={top:r,bottom:r,left:r,right:r,type:r===0?"VALID":"NUMBER"};let f=wM([t,e],s,o,r,i);c=f[0],l=f[1]}else if(r==="same"){c=Math.ceil(t/o),l=Math.ceil(e/n);let m=Math.max(0,(c-1)*o+s-t),f=Math.max(0,(l-1)*n+a-e),d=Math.floor(m/2),h=m-d,g=Math.floor(f/2),x=f-g;u={top:d,bottom:h,left:g,right:x,type:"SAME"}}else if(r==="valid")u={top:0,bottom:0,left:0,right:0,type:"VALID"},c=Math.ceil((t-s+1)/o),l=Math.ceil((e-a+1)/n);else if(typeof r=="object"){let m=p==="channelsLast"?r[1][0]:r[2][0],f=p==="channelsLast"?r[1][1]:r[2][1],d=p==="channelsLast"?r[2][0]:r[3][0],h=p==="channelsLast"?r[2][1]:r[3][1];u={top:m,bottom:f,left:d,right:h,type:m===0&&f===0&&d===0&&h===0?"VALID":"EXPLICIT"},c=Zi((t-s+m+f)/o+1,i),l=Zi((e-a+d+h)/n+1,i)}else throw Error(`Unknown padding parameter: ${r}`);return{padInfo:u,outHeight:c,outWidth:l}}function SM(r,t,e,o,n,s,a,i,p,u,c){let l,m,f,d;if(typeof r=="number"){l={top:r,bottom:r,left:r,right:r,front:r,back:r,type:r===0?"VALID":"NUMBER"};let g=IM([t,e,o,1],i,1,n,r,c);m=g[0],f=g[1],d=g[2]}else if(r==="same"){m=Math.ceil(t/n),f=Math.ceil(e/s),d=Math.ceil(o/a);let h=(m-1)*n+i-t,g=(f-1)*s+p-e,x=(d-1)*a+u-o,b=Math.floor(h/2),w=h-b,I=Math.floor(g/2),N=g-I,E=Math.floor(x/2),$=x-E;l={top:I,bottom:N,left:E,right:$,front:b,back:w,type:"SAME"}}else if(r==="valid")l={top:0,bottom:0,left:0,right:0,front:0,back:0,type:"VALID"},m=Math.ceil((t-i+1)/n),f=Math.ceil((e-p+1)/s),d=Math.ceil((o-u+1)/a);else throw Error(`Unknown padding parameter: ${r}`);return{padInfo:l,outDepth:m,outHeight:f,outWidth:d}}function Zi(r,t){if(!t)return Math.trunc(r);switch(t){case"round":return Math.round(r);case"ceil":return Math.ceil(r);case"floor":return Math.floor(r);default:throw new Error(`Unknown roundingMode ${t}`)}}function Ji(r){let[t,e,o]=gf(r);return t===1&&e===1&&o===1}function tr(r,t){return Ji(r)||Ji(t)}function v0(r){if(r==="NHWC")return"channelsLast";if(r==="NCHW")return"channelsFirst";throw new Error(`Unknown dataFormat ${r}`)}function ve(r,t,e){if(e!=null){if(typeof t=="string")throw Error(`Error in ${r}: pad must be an integer when using dimRoundingMode ${e} but got pad ${t}.`);if(typeof t=="number")_(Is(t),()=>`Error in ${r}: pad must be an integer when using dimRoundingMode ${e} but got pad ${t}.`);else if(typeof t=="object")t.forEach(o=>{o.forEach(n=>{_(Is(n),()=>`Error in ${r}: pad must be an integer when using dimRoundingMode ${e} but got pad ${n}.`)})});else throw Error(`Error in ${r}: Unknown padding parameter: ${t}`)}}function vM(r,t){let o={x:S(r,"x","reshape","string_or_numeric")},n={shape:t};return k.runKernel(Vs,o,n)}var B=T({reshape_:vM});function TM(r,t,e,o,n){let s=S(r,"x","avgPool","float32"),a=1;_(tr(e,a),()=>`Error in avgPool: Either strides or dilations must be 1. Got strides ${e} and dilations '${a}'`);let i=s,p=!1;s.rank===3&&(p=!0,i=B(s,[1,s.shape[0],s.shape[1],s.shape[2]])),_(i.rank===4,()=>`Error in avgPool: x must be rank 4 but got rank ${i.rank}.`),ve("avgPool",o,n);let u={x:i},c={filterSize:t,strides:e,pad:o,dimRoundingMode:n},l=k.runKernel(qo,u,c);return l=Ct(l,s.dtype),p?B(l,[l.shape[1],l.shape[2],l.shape[3]]):l}var eu=T({avgPool_:TM});function NM(r,t,e,o,n,s="NDHWC"){let a=S(r,"x","avgPool3d","float32"),i=a,p=!1;a.rank===4&&(p=!0,i=B(a,[1,a.shape[0],a.shape[1],a.shape[2],a.shape[3]])),_(i.rank===5,()=>`Error in avgPool3d: x must be rank 5 but got rank ${i.rank}.`),_(s==="NDHWC",()=>`Error in avgPool3d: Only NDHWC is currently supported, but got dataFormat of ${s}`),ve("avgPool3d",o,n);let u={x:i},c={filterSize:t,strides:e,pad:o,dimRoundingMode:n,dataFormat:s},l=k.runKernel(xi,u,c);return l=Ct(l,i.dtype),p?B(l,[l.shape[1],l.shape[2],l.shape[3],l.shape[4]]):l}var Vy=T({avgPool3d_:NM});function kM(r){let e={x:S(r,"x","clone","string_or_numeric")};return k.runKernel(Io,e)}var dr=T({clone_:kM});function _M(r,t=0){_(r.length>=1,()=>"Pass at least one tensor to concat");let e=oa(r,"tensors","concat","string_or_numeric");if(e[0].dtype==="complex64"&&e.forEach(s=>{if(s.dtype!=="complex64")throw new Error(`Cannot concatenate complex64 tensors with a tensor
          with dtype ${s.dtype}. `)}),e.length===1)return dr(e[0]);let o=e,n={axis:t};return k.runKernel(Ns,o,n)}var oe=T({concat_:_M});function EM(r,t,e=!1,o=!1){let n=S(r,"a","matMul"),s=S(t,"b","matMul");[n,s]=kt(n,s);let a={a:n,b:s},i={transposeA:e,transposeB:o};return k.runKernel(Ko,a,i)}var Lt=T({matMul_:EM});function $M(r,t){let e=S(r,"a","mul"),o=S(t,"b","mul");[e,o]=kt(e,o);let n={a:e,b:o};return k.runKernel(vn,n)}var et=T({mul_:$M});function AM(r){let e={x:S(r,"x","sigmoid","float32")};return k.runKernel(Wn,e)}var Br=T({sigmoid_:AM});function RM(r,t,e){let o=S(r,"x","slice","string_or_numeric");if(o.rank===0)throw new Error("Slicing scalar is not possible");let n={x:o},s={begin:t,size:e};return k.runKernel(zs,n,s)}var $t=T({slice_:RM});function DM(r){let e={x:S(r,"x","tanh","float32")};return k.runKernel(Kn,e)}var Xa=T({tanh_:DM});function FM(r,t,e,o,n,s){let a=S(r,"forgetBias","basicLSTMCell"),i=S(t,"lstmKernel","basicLSTMCell"),p=S(e,"lstmBias","basicLSTMCell"),u=S(o,"data","basicLSTMCell"),c=S(n,"c","basicLSTMCell"),l=S(s,"h","basicLSTMCell"),m=oe([u,l],1),f=Lt(m,i),d=lt(f,p),h=d.shape[0],g=d.shape[1]/4,x=[h,g],b=$t(d,[0,0],x),w=$t(d,[0,g],x),I=$t(d,[0,g*2],x),N=$t(d,[0,g*3],x),E=lt(et(Br(b),Xa(w)),et(c,Br(lt(a,I)))),$=et(Xa(E),Br(N));return[E,$]}var Wy=T({basicLSTMCell_:FM});function OM(r,t,e){let o=S(r,"x","batchToSpaceND"),n=t.reduce((i,p)=>i*p);_(o.rank>=1+t.length,()=>`input rank is ${o.rank} but should be > than blockShape.length ${t.length}`),_(e.length===t.length,()=>`crops.length is ${e.length} but should be equal to blockShape.length  ${t.length}`),_(o.shape[0]%n===0,()=>`input tensor batch is ${o.shape[0]} but is not divisible by the product of the elements of blockShape ${t.join(" * ")} === ${n}`);let s={x:o},a={blockShape:t,crops:e};return k.runKernel(Ts,s,a)}var ru=T({batchToSpaceND_:OM});function T0(r){let t;return r.rank===0||r.rank===1?t=B(r,[1,1,1,r.size]):r.rank===2?t=B(r,[1,1,r.shape[0],r.shape[1]]):r.rank===3?t=B(r,[1,r.shape[0],r.shape[1],r.shape[2]]):t=r,t}function PM(r,t,e,o,n,s){s==null&&(s=.001);let a=S(r,"x","batchNorm"),i=S(t,"mean","batchNorm"),p=S(e,"variance","batchNorm"),u;n!=null&&(u=S(n,"scale","batchNorm"));let c;o!=null&&(c=S(o,"offset","batchNorm")),_(i.rank===p.rank,()=>"Batch normalization gradient requires mean and variance to have equal ranks."),_(c==null||i.rank===c.rank,()=>"Batch normalization gradient requires mean and offset to have equal ranks."),_(u==null||i.rank===u.rank,()=>"Batch normalization gradient requires mean and scale to have equal ranks.");let m={x:T0(a),scale:u,offset:c,mean:i,variance:p},f={varianceEpsilon:s},d=k.runKernel(pn,m,f);return B(d,a.shape)}var _o=T({batchNorm_:PM});function MM(r,t,e,o,n,s){let a=S(r,"x","batchNorm"),i=S(t,"mean","batchNorm"),p=S(e,"variance","batchNorm"),u;n!=null&&(u=S(n,"scale","batchNorm"));let c;return o!=null&&(c=S(o,"offset","batchNorm")),_(a.rank===2,()=>`Error in batchNorm2D: x must be rank 2 but got rank ${a.rank}.`),_(i.rank===2||i.rank===1,()=>`Error in batchNorm2D: mean must be rank 2 or rank 1 but got rank ${i.rank}.`),_(p.rank===2||p.rank===1,()=>`Error in batchNorm2D: variance must be rank 2 or rank 1 but got rank ${p.rank}.`),u!=null&&_(u.rank===2||u.rank===1,()=>`Error in batchNorm2D: scale must be rank 2 or rank 1 but got rank ${u.rank}.`),c!=null&&_(c.rank===2||c.rank===1,()=>`Error in batchNorm2D: offset must be rank 2 or rank 1 but got rank ${c.rank}.`),_o(a,i,p,c,u,s)}var zy=T({batchNorm2d_:MM});function LM(r,t,e,o,n,s){let a=S(r,"x","batchNorm"),i=S(t,"mean","batchNorm"),p=S(e,"variance","batchNorm"),u;n!=null&&(u=S(n,"scale","batchNorm"));let c;return o!=null&&(c=S(o,"offset","batchNorm")),_(a.rank===3,()=>`Error in batchNorm3D: x must be rank 3 but got rank ${a.rank}.`),_(i.rank===3||i.rank===1,()=>`Error in batchNorm3D: mean must be rank 3 or rank 1 but got rank ${i.rank}.`),_(p.rank===3||p.rank===1,()=>`Error in batchNorm3D: variance must be rank 3 or rank 1 but got rank ${p.rank}.`),u!=null&&_(u.rank===3||u.rank===1,()=>`Error in batchNorm3D: scale must be rank 3 or rank 1 but got rank ${u.rank}.`),c!=null&&_(c.rank===3||c.rank===1,()=>`Error in batchNorm3D: offset must be rank 3 or rank 1 but got rank ${c.rank}.`),_o(a,i,p,c,u,s)}var Gy=T({batchNorm3d_:LM});function BM(r,t,e,o,n,s){let a=S(r,"x","batchNorm"),i=S(t,"mean","batchNorm"),p=S(e,"variance","batchNorm"),u;n!=null&&(u=S(n,"scale","batchNorm"));let c;return o!=null&&(c=S(o,"offset","batchNorm")),_(a.rank===4,()=>`Error in batchNorm4D: x must be rank 4 but got rank ${a.rank}.`),_(i.rank===4||i.rank===1,()=>`Error in batchNorm4D: mean must be rank 4 or rank 1 but got rank ${i.rank}.`),_(p.rank===4||p.rank===1,()=>`Error in batchNorm4D: variance must be rank 4 or rank 1 but got rank ${p.rank}.`),u!=null&&_(u.rank===4||u.rank===1,()=>`Error in batchNorm4D: scale must be rank 4 or rank 1 but got rank ${u.rank}.`),c!=null&&_(c.rank===4||c.rank===1,()=>`Error in batchNorm4D: offset must be rank 4 or rank 1 but got rank ${c.rank}.`),_o(a,i,p,c,u,s)}var Uy=T({batchNorm4d_:BM});function VM(r,t,e){let o=S(r,"x","bincount"),n=S(t,"weights","bincount");_(o.dtype==="int32",()=>`Error in bincount: input dtype must be int32, but got ${o.dtype}`),_(e>=0,()=>`size must be non-negative, but got ${e}.`),_(n.size===o.size||n.size===0,()=>`Error in bincount: weights must have the same size as input or0-length, but got input shape: ${o.shape}, weights shape: ${n.shape}.`);let s={x:o,weights:n},a={size:e};return k.runKernel(yi,s,a)}var Zc=T({bincount_:VM});function WM(r,t){let e=S(r,"s0","broadcastArgs","int32"),o=S(t,"s1","broadcastArgs","int32");if(e.rank!==1)throw new Error(`broadcastArgs(): first input must be a vector (rank=1). Has rank ${e.rank}`);if(o.rank!==1)throw new Error(`broadcastArgs(): second input must be a vector (rank=1). Has rank ${o.rank}`);let n={s0:e,s1:o};return k.runKernel(bi,n)}var Hy=T({broadcastArgs_:WM});function zM(r,t){let e=S(r,"broadcastTo","x"),o=e.shape;if(t.some(u=>!(u>0)||u%1!==0))throw new Error(`broadcastTo(): Invalid broadcast shape [${t}].`);if(t.length<e.rank)throw new Error(`broadcastTo(): shape.length=${t.length} < input.rank=${e.rank}.`);if(t.length>e.rank){let u=e.shape.slice();for(;u.length<t.length;)u.unshift(1);e=B(e,u)}let n=e.shape,s=Array.from(t);for(let u=t.length-1;u>=0;u--)if(n[u]===t[u])s[u]=1;else if(e.shape[u]!==1)throw new Error(`broadcastTo(): [${o}] cannot be broadcast to [${t}].`);if(s.map((u,c)=>u>1?c:-1).filter(u=>u>=0).length===0)return dr(e);let i={x:e},p={reps:s};return k.runKernel(Xr,i,p)}var Eo=T({broadcastTo_:zM});function pt(r,t="float32",e){return t=t||"float32",Ic(r),new Xt(r,t,e)}function GM(r){let e={x:S(r,"x","ceil","float32")};return k.runKernel(jo,e)}var Jc=T({ceil_:GM});function $o(r,t,e){let o={shape:r,value:t,dtype:e};return k.runKernel(As,{},o)}function UM(r,t,e){let o=S(r,"x","clipByValue");if(_(t<=e,()=>`Error in clip: min (${t}) must be less than or equal to max (${e}).`),t===e)return $o(o.shape,t,o.dtype);let n={x:o},s={clipValueMin:t,clipValueMax:e};return k.runKernel(wo,n,s)}var tl=T({clipByValue_:UM});function HM(r,t){let e=S(r,"real","complex"),o=S(t,"imag","complex");ae(e.shape,o.shape,`real and imag shapes, ${e.shape} and ${o.shape}, must match in call to tf.complex().`);let n={real:e,imag:o};return k.runKernel(wi,n)}var ir=T({complex_:HM});function qM(r){return oe(r,0)}var el=T({concat1d_:qM});function KM(r,t){return oe(r,t)}var qy=T({concat2d_:KM});function jM(r,t){return oe(r,t)}var Ky=T({concat3d_:jM});function XM(r,t){return oe(r,t)}var jy=T({concat4d_:XM});function YM(r,t,e,o,n="NHWC",s=[1,1],a){let i=S(r,"x","conv2d","float32"),p=S(t,"filter","conv2d","float32"),u=i,c=!1;i.rank===3&&(c=!0,u=B(i,[1,i.shape[0],i.shape[1],i.shape[2]])),_(u.rank===4,()=>`Error in conv2d: input must be rank 4, but got rank ${u.rank}.`),_(p.rank===4,()=>`Error in conv2d: filter must be rank 4, but got rank ${p.rank}.`),ve("conv2d",o,a);let l=n==="NHWC"?u.shape[3]:u.shape[1];_(l===p.shape[2],()=>`Error in conv2d: depth of input (${l}) must match input depth for filter ${p.shape[2]}.`),_(tr(e,s),()=>`Error in conv2D: Either strides or dilations must be 1. Got strides ${e} and dilations '${s}'`);let m={x:u,filter:p},f={strides:e,pad:o,dataFormat:n,dilations:s,dimRoundingMode:a},d=k.runKernel(Xo,m,f);return c?B(d,[d.shape[1],d.shape[2],d.shape[3]]):d}var Ao=T({conv2d_:YM});function QM(r,t,e,o,n="NWC",s=1,a){let i=S(r,"x","conv1d"),p=S(t,"filter","conv1d"),u=i,c=!1;i.rank===2&&(c=!0,u=B(i,[1,i.shape[0],i.shape[1]])),_(u.rank===3,()=>`Error in conv1d: input must be rank 3, but got rank ${u.rank}.`),_(p.rank===3,()=>`Error in conv1d: filter must be rank 3, but got rank ${p.rank}.`),ve("conv1d",o,a),_(u.shape[2]===p.shape[1],()=>`Error in conv1d: depth of input (${u.shape[2]}) must match input depth for filter ${p.shape[1]}.`),_(tr(e,s),()=>`Error in conv1D: Either stride or dilation must be 1. Got stride ${e} and dilation '${s}'`),_(n==="NWC",()=>`Error in conv1d: got dataFormat of ${n} but only NWC is currently supported.`);let l=B(p,[1,p.shape[0],p.shape[1],p.shape[2]]),m=B(u,[u.shape[0],1,u.shape[1],u.shape[2]]),g=Ao(m,l,[1,e],o,"NHWC",[1,s],a);return c?B(g,[g.shape[2],g.shape[3]]):B(g,[g.shape[0],g.shape[2],g.shape[3]])}var rl=T({conv1d_:QM});function ZM(r,t,e,o,n,s="NHWC",a){_(r.length===t.rank,()=>`Length of inShape (${r.length}) and rank of dy (${t.rank}) must match`);let i=r,p=t,u=!1;t.rank===3&&(u=!0,p=B(t,[1,t.shape[0],t.shape[1],t.shape[2]]),i=[1,r[0],r[1],r[2]]),_(i.length===4,()=>`Error in conv2dDerInput: inShape must be length 4, but got length ${i.length}.`),_(p.rank===4,()=>`Error in conv2dDerInput: dy must be rank 4, but got rank ${p.rank}`),_(e.rank===4,()=>`Error in conv2dDerInput: filter must be rank 4, but got rank ${e.rank}`);let c=s==="NHWC"?i[3]:i[1],l=s==="NHWC"?p.shape[3]:p.shape[1];_(c===e.shape[2],()=>`Error in conv2dDerInput: depth of input (${c}) must match input depth for filter ${e.shape[2]}.`),_(l===e.shape[3],()=>`Error in conv2dDerInput: depth of output (${l}) must match output depth for filter ${e.shape[3]}.`),ve("conv2dDerInput",n,a);let m={dy:p,filter:e},f={strides:o,pad:n,dataFormat:s,dimRoundingMode:a,inputShape:i},d=k.runKernel(Yo,m,f);return u?B(d,[d.shape[1],d.shape[2],d.shape[3]]):d}var xf=T({conv2DBackpropInput_:ZM});function JM(r,t,e,o,n,s){let a=S(r,"x","conv2dTranspose"),i=S(t,"filter","conv2dTranspose");return xf(e,a,i,o,n,"NHWC",s)}var ol=T({conv2dTranspose_:JM});function t3(r,t,e,o,n="NDHWC",s=[1,1,1]){let a=S(r,"x","conv3d"),i=S(t,"filter","conv3d"),p=a,u=!1;a.rank===4&&(u=!0,p=B(a,[1,a.shape[0],a.shape[1],a.shape[2],a.shape[3]])),_(p.rank===5,()=>`Error in conv3d: input must be rank 5, but got rank ${p.rank}.`),_(i.rank===5,()=>`Error in conv3d: filter must be rank 5, but got rank ${i.rank}.`),_(p.shape[4]===i.shape[3],()=>`Error in conv3d: depth of input (${p.shape[4]}) must match input depth for filter ${i.shape[3]}.`),_(tr(e,s),()=>`Error in conv3D: Either strides or dilations must be 1. Got strides ${e} and dilations '${s}'`),_(n==="NDHWC",()=>`Error in conv3d: got dataFormat of ${n} but only NDHWC is currently supported.`);let c={x:p,filter:i},l={strides:e,pad:o,dataFormat:n,dilations:s},m=k.runKernel(Si,c,l);return u?B(m,[m.shape[1],m.shape[2],m.shape[3],m.shape[4]]):m}var Xy=T({conv3d_:t3});function e3(r,t,e,o,n){_(r.length===t.rank,()=>`Length of inShape (${r.length}) and rank of dy (${t.rank}) must match`);let s=r,a=t,i=!1;t.rank===4&&(i=!0,a=B(t,[1,t.shape[0],t.shape[1],t.shape[2],t.shape[3]]),s=[1,r[0],r[1],r[2],r[3]]);let p=s[4],u=a.shape[4];_(s.length===5,()=>`Error in conv3dDerInput: inShape must be length 5, but got length ${s.length}.`),_(a.rank===5,()=>`Error in conv3dDerInput: dy must be rank 5, but got rank ${a.rank}`),_(e.rank===5,()=>`Error in conv3dDerInput: filter must be rank 5, but got rank ${e.rank}`),_(p===e.shape[3],()=>`Error in conv3dDerInput: depth of input (${p}) must match input depth for filter ${e.shape[3]}.`),_(u===e.shape[4],()=>`Error in conv3dDerInput: depth of output (${u}) must match output depth for filter ${e.shape[4]}.`);let c={dy:a,filter:e},l={pad:n,strides:o,inputShape:s},m=k.runKernel(vi,c,l);return i?B(m,[m.shape[1],m.shape[2],m.shape[3],m.shape[4]]):m}var N0=T({conv3DBackpropInput_:e3});function r3(r,t,e,o,n){let s=S(r,"x","conv3dTranspose"),a=S(t,"filter","conv3dTranspose");return N0(e,s,a,o,n)}var Yy=T({conv3dTranspose_:r3});function o3(r){let e={x:S(r,"x","cos","float32")};return k.runKernel("Cos",e)}var nl=T({cos_:o3});function n3(r){let e={x:S(r,"x","cosh","float32")};return k.runKernel(Qo,e)}var sl=T({cosh_:n3});function s3(r,t=0,e=!1,o=!1){let s={x:S(r,"x","cumprod")},a={axis:t,exclusive:e,reverse:o};return k.runKernel(Zo,s,a)}var al=T({cumprod_:s3});function a3(r,t=0,e=!1,o=!1){let s={x:S(r,"x","cumsum")},a={axis:t,exclusive:e,reverse:o};return k.runKernel(Jo,s,a)}var il=T({cumsum_:a3});function i3(r,t,e,o=!1){let n=S(r,"x","denseBincount"),s=S(t,"weights","denseBincount");_(n.dtype==="int32",()=>`Error in denseBincount: input dtype must be int32, but got ${n.dtype}`),_(n.rank<=2,()=>`Error in denseBincount: input must be at most rank 2, but got rank ${n.rank}.`),_(e>=0,()=>`size must be non-negative, but got ${e}.`),_(s.size===n.size||s.size===0,()=>`Error in denseBincount: weights must have the same shape as x or 0-length, but got x shape: ${n.shape}, weights shape: ${s.shape}.`);let a={x:n,weights:s},i={size:e,binaryOutput:o};return k.runKernel(Ti,a,i)}var Qy=T({denseBincount_:i3});function u3(r,t,e="NHWC"){let o=S(r,"x","depthToSpace","float32"),n=e==="NHWC"?o.shape[1]:o.shape[2],s=e==="NHWC"?o.shape[2]:o.shape[3],a=e==="NHWC"?o.shape[3]:o.shape[1];_(t>1,()=>`blockSize should be > 1 for depthToSpace, but was: ${t}`),_(n*t>=0,()=>`Negative dimension size caused by overflow when multiplying
    ${n} and ${t}  for depthToSpace with input shape
    ${o.shape}`),_(s*t>=0,()=>`Negative dimension size caused by overflow when multiplying
    ${s} and ${t} for depthToSpace with input shape
        ${o.shape}`),_(a%(t*t)===0,()=>`Dimension size must be evenly divisible by ${t*t} but is ${a} for depthToSpace with input shape ${o.shape}`);let i={x:o},p={blockSize:t,dataFormat:e};return k.runKernel(en,i,p)}var ul=T({depthToSpace_:u3});function p3(r,t,e,o,n="NHWC",s=[1,1],a){let i=S(r,"x","depthwiseConv2d","float32"),p=S(t,"filter","depthwiseConv2d","float32"),u=i,c=!1;i.rank===3&&(c=!0,u=B(i,[1,i.shape[0],i.shape[1],i.shape[2]])),_(u.rank===4,()=>`Error in depthwiseConv2d: input must be rank 4, but got rank ${u.rank}.`),_(p.rank===4,()=>`Error in depthwiseConv2d: filter must be rank 4, but got rank ${p.rank}.`);let l=n==="NHWC"?u.shape[3]:u.shape[1];_(l===p.shape[2],()=>`Error in depthwiseConv2d: number of input channels (${l}) must match the inChannels dimension in filter ${p.shape[2]}.`),ve("depthwiseConv2d",o,a);let m={x:u,filter:p},f={strides:e,pad:o,dataFormat:n,dilations:s,dimRoundingMode:a},d=k.runKernel(rn,m,f);return c?B(d,[d.shape[1],d.shape[2],d.shape[3]]):d}var na=T({depthwiseConv2d_:p3});function c3(r){let e={x:S(r,"x","diag")};return k.runKernel(_i,e)}var Zy=T({diag_:c3});function l3(r,t,e,o,n=[1,1],s="NHWC"){let a=S(r,"x","dilation2d"),i=S(t,"filter","dilation2d");_(a.rank===3||a.rank===4,()=>`Error in dilation2d: input must be rank 3 or 4, but got rank ${a.rank}.`),_(i.rank===3,()=>`Error in dilation2d: filter must be rank 3, but got rank ${i.rank}.`),_(s==="NHWC",()=>`Error in dilation2d: Only NHWC is currently supported, but got dataFormat of ${s}`);let p=a,u=!1;a.rank===3&&(p=B(a,[1,a.shape[0],a.shape[1],a.shape[2]]),u=!0);let c={x:p,filter:i},l={strides:e,pad:o,dilations:n},m=k.runKernel(Ei,c,l);return u?B(m,[m.shape[1],m.shape[2],m.shape[3]]):m}var pl=T({dilation2d_:l3});function m3(r,t){let e=S(r,"a","floorDiv"),o=S(t,"b","floorDiv");[e,o]=kt(e,o);let n={a:e,b:o};return k.runKernel(un,n)}var ou=T({floorDiv_:m3});function f3(r,t){let e=S(r,"a","div"),o=S(t,"b","div");if([e,o]=kt(e,o),e.dtype==="int32"&&o.dtype==="int32")return ou(e,o);let n={a:e,b:o},s={};return k.runKernel(on,n,s)}var Ot=T({div_:f3});var hr={};Gt(hr,{assertAndGetBroadcastShape:()=>jt,getBroadcastDims:()=>k0,getReductionAxes:()=>yf});function k0(r,t){let e=r.length,o=[];for(let n=0;n<e;n++){let s=e-1-n,a=r[s]||1;(t[t.length-1-n]||1)>1&&a===1&&o.unshift(s)}return o}function yf(r,t){let e=[];for(let o=0;o<t.length;o++){let n=r[r.length-o-1],s=t.length-o-1,a=t[s];(n==null||n===1&&a>1)&&e.unshift(s)}return e}function jt(r,t){let e=[],o=Math.max(r.length,t.length);for(let n=0;n<o;n++){let s=r[r.length-n-1];s==null&&(s=1);let a=t[t.length-n-1];if(a==null&&(a=1),s===1)e.unshift(a);else if(a===1)e.unshift(s);else if(s!==a){let i=`Operands could not be broadcast together with shapes ${r} and ${t}.`;throw Error(i)}else e.unshift(s)}return e}function d3(r,t){let e=S(r,"a","equal","string_or_numeric"),o=S(t,"b","equal","string_or_numeric");[e,o]=kt(e,o),jt(e.shape,o.shape);let n={a:e,b:o};return k.runKernel(nn,n)}var nu=T({equal_:d3});function h3(r,t,e){let o=S(t,"a","where"),n=S(e,"b","where"),s=S(r,"condition","where","bool"),a=jt(jt(s.shape,o.shape),n.shape),i=Eo(s,a),p=Eo(o,a),u=Eo(n,a),c={condition:i,t:p,e:u};return k.runKernel(Ws,c)}var Tr=T({where_:h3});function g3(r){let e={x:S(r,"x","zerosLike")};return k.runKernel(ra,e)}var Ce=T({zerosLike_:g3});function x3(r,t){let e=S(r,"a","div"),o=S(t,"b","div");[e,o]=kt(e,o);let n=Ot(e,o),s=Ce(n),a=nu(o,s);return Tr(a,s,n)}var cl=T({divNoNan_:x3});function y3(r,t){let e=S(r,"t1","dot"),o=S(t,"t2","dot");_((e.rank===1||e.rank===2)&&(o.rank===1||o.rank===2),()=>`Error in dot: inputs must all be rank 1 or 2, but got ranks ${e.rank} and ${o.rank}.`);let n=e.rank===1?e.size:e.shape[1],s=o.rank===1?o.size:o.shape[0];if(_(n===s,()=>`Error in dot: inner dimensions of inputs must match, but got ${n} and ${s}.`),e.rank===1&&o.rank===1){let a=B(e,[1,-1]),i=B(o,[-1,1]),p=Lt(a,i);return B(p,[])}else if(e.rank===1&&o.rank===2){let a=B(e,[1,-1]),i=B(o,[o.shape[0],o.shape[1]]),p=Lt(a,i);return B(p,[p.size])}else if(e.rank===2&&o.rank===1){let a=B(o,[-1,1]),i=Lt(e,a);return B(i,[i.size])}else{let a=B(o,[o.shape[0],o.shape[1]]);return Lt(e,a)}}var ll=T({dot_:y3});function b3(r,...t){let e=t.map((n,s)=>S(n,`tensors${s}`,"einsum")),o={equation:r};return k.runKernel($i,e,o)}var Jy=T({einsum_:b3});function w3(r){let e={x:S(r,"x","elu","float32")};return k.runKernel("Elu",e)}var su=T({elu_:w3});function I3(r){let t=S(r,"x","erf");_(t.dtype==="int32"||t.dtype==="float32",()=>"Input dtype must be `int32` or `float32`."),t.dtype==="int32"&&(t=Ct(t,"float32"));let e={x:t};return k.runKernel("Erf",e)}var ml=T({erf_:I3});function tb(r,t){for(let e=0;e<r.length;++e)if(r[r.length-e-1]!==t-1-e)return!1;return!0}function _0(r,t,e){let o=r.length+t.length,n=[],s=0,a=0;for(let i=0;i<o;i++)e.indexOf(i)===-1?n.push(r[s++]):n.push(t[a++]);return n}function C3(r,t){let e=[],o=r.length;for(let s=0;s<o;s++)t.indexOf(s)===-1&&e.push(r[s]);let n=t.map(s=>r[s]);return[e,n]}function sa(r,t){let e=t.map(o=>1);return _0(r,e,t)}function S3(r,t,e){_(tb(t,e),()=>`${r} supports only inner-most axes for now. Got axes ${t} and rank-${e} input.`)}function v3(r,t){if(tb(r,t))return null;let e=[];for(let o=0;o<t;++o)r.indexOf(o)===-1&&e.push(o);return r.forEach(o=>e.push(o)),e}function T3(r){return r.map((t,e)=>[e,t]).sort((t,e)=>t[1]-e[1]).map(t=>t[0])}function N3(r,t){let e=[];for(let o=t-r;o<t;++o)e.push(o);return e}function _3(r,t=null,e=!1){let n={x:S(r,"x","max")},s={reductionIndices:t,keepDims:e};return k.runKernel("Max",n,s)}var Vr=T({max_:_3});function E3(r,t=null,e=!1){let n={x:S(r,"x","min")},s={axis:t,keepDims:e};return k.runKernel("Min",n,s)}var Ya=T({min_:E3});function $3(r,t){let e=S(r,"base","pow"),o=S(t,"exp","pow");[e,o]=kt(e,o);let n={a:e,b:o};return k.runKernel("Pow",n)}var to=T({pow_:$3});function ur(r,t,e,o){if(o==null&&(o=mp(r)),o==="complex64")throw new Error("Cannot construct a complex64 tensor directly. Please use tf.complex(real, imag).");if(!Re(r)&&!Array.isArray(r)&&typeof r!="number"&&typeof r!="boolean"&&typeof r!="string")throw new Error("values passed to tensor(values) must be a number/boolean/string or an array of numbers/booleans/strings, or a TypedArray");if(t!=null){Ic(t);let n=Mt(t),s=Mt(e);_(n===s,()=>`Based on the provided shape, [${t}], the tensor should have ${n} values but has ${s}`);for(let a=0;a<e.length;++a){let i=e[a],p=a===e.length-1?i!==Mt(t.slice(a)):!0;_(e[a]===t[a]||!p,()=>`Error creating a new Tensor. Inferred shape (${e}) does not match the provided shape (${t}). `)}}return!Re(r)&&!Array.isArray(r)&&(r=[r]),t=t||e,r=o!=="string"?Sp(r,o):go(r,[],!0),k.makeTensor(r,t,o)}function dt(r,t){if((Re(r)&&t!=="string"||Array.isArray(r))&&t!=="complex64")throw new Error("Error creating a new Scalar: value must be a primitive (number|boolean|string)");if(t==="string"&&Re(r)&&!(r instanceof Uint8Array))throw new Error("When making a scalar from encoded string, the value must be `Uint8Array`.");return ur(r,[],[],t)}function A3(r){let e={x:S(r,"x","sqrt","float32")};return k.runKernel(zn,e)}var je=T({sqrt_:A3});function R3(r){let t=S(r,"x","square"),e={};return k.runKernel("Square",{x:t},e)}var _e=T({square_:R3});function D3(r,t=null,e=!1){let o=S(r,"x","sum");o.dtype==="bool"&&(o=Ct(o,"int32"));let n={x:o},s={axis:t,keepDims:e};return k.runKernel("Sum",n,s)}var Wt=T({sum_:D3});function F3(r,t="euclidean",e=null,o=!1){r=S(r,"x","norm");let n=E0(r,t,e),s=n.shape;if(o){let a=Na(e,r.shape);s=sa(n.shape,a)}return B(n,s)}function E0(r,t,e=null){if(r.rank===0)return ke(r);if(r.rank!==1&&e===null)return E0(B(r,[-1]),t,e);if(r.rank===1||typeof e=="number"||Array.isArray(e)&&e.length===1){if(t===1)return Wt(ke(r),e);if(t===1/0)return Vr(ke(r),e);if(t===-1/0)return Ya(ke(r),e);if(t==="euclidean"||t===2)return je(Wt(to(ke(r),dt(2,"int32")),e));throw new Error(`Error in norm: invalid ord value: ${t}`)}if(Array.isArray(e)&&e.length===2){if(t===1)return Vr(Wt(ke(r),e[0]),e[1]-1);if(t===1/0)return Vr(Wt(ke(r),e[1]),e[0]);if(t===-1/0)return Ya(Wt(ke(r),e[1]),e[0]);if(t==="fro"||t==="euclidean")return je(Wt(_e(r),e));throw new Error(`Error in norm: invalid ord value: ${t}`)}throw new Error(`Error in norm: invalid axis: ${e}`)}var ts=T({norm_:F3});function O3(r,t=null,e=!1){return ts(r,"euclidean",t,e)}var fl=T({euclideanNorm_:O3});function P3(r){let e={x:S(r,"x","exp")};return k.runKernel("Exp",e)}var gr=T({exp_:P3});function M3(r,t=0){let e=S(r,"x","expandDims","string_or_numeric");_(t<=e.rank,()=>"Axis must be <= rank of the tensor");let o={input:e},n={dim:t};return k.runKernel($s,o,n)}var Nr=T({expandDims_:M3});function L3(r){let e={x:S(r,"x","expm1")};return k.runKernel(Fa,e)}var dl=T({expm1_:L3});function B3(r,t){let e=S(r,"x","tile","string_or_numeric");_(e.rank===t.length,()=>`Error in transpose: rank of input ${e.rank} must match length of reps ${t}.`);let o={x:e},n={reps:t};return k.runKernel(Xr,o,n)}var Ro=T({tile_:B3});function V3(r,t,e,o="float32"){t==null&&(t=r);let n=pt([r,t],o),s=r<=t?r:t;for(let i=0;i<s;++i)n.set(1,i,i);let a=B(n.toTensor(),[r,t]);if(e==null)return a;if(e.length===1)return Ro(Nr(a,0),[e[0],1,1]);if(e.length===2)return Ro(Nr(Nr(a,0),0),[e[0],e[1],1,1]);if(e.length===3)return Ro(Nr(Nr(Nr(a,0),0),0),[e[0],e[1],e[2],1,1]);throw new Error(`eye() currently supports only 1D and 2D batchShapes, but received ${e.length}D.`)}var hl=T({eye_:V3});function W3(r){let e={x:S(r,"x","floor","float32")};return k.runKernel(an,e)}var au=T({floor_:W3});function z3(r,t,e=0,o=0){let n=S(r,"x","gather"),s=S(t,"indices","gather","int32"),a={x:n,indices:s},i={axis:e,batchDims:o};return k.runKernel(Rs,a,i)}var iu=T({gather_:z3});function G3(r,t){let e=S(r,"a","greater","string_or_numeric"),o=S(t,"b","greater","string_or_numeric");[e,o]=kt(e,o),jt(e.shape,o.shape);let n={a:e,b:o};return k.runKernel(ln,n)}var es=T({greater_:G3});function U3(r,t){let e=S(r,"a","greaterEqual","string_or_numeric"),o=S(t,"b","greaterEqual","string_or_numeric");[e,o]=kt(e,o),jt(e.shape,o.shape);let n={a:e,b:o};return k.runKernel(mn,n)}var uu=T({greaterEqual_:U3});function H3(r){let e={input:S(r,"input","imag")};return k.runKernel(Di,e)}var aa=T({imag_:H3});function q3(r){let e={x:S(r,"x","isFinite")};return k.runKernel(Oa,e)}var gl=T({isFinite_:q3});function K3(r){let e={x:S(r,"x","isInf")};return k.runKernel(Pa,e)}var xl=T({isInf_:K3});function j3(r){let e={x:S(r,"x","isNaN")};return k.runKernel(Ma,e)}var yl=T({isNaN_:j3});function X3(r,t=.2){let o={x:S(r,"x","leakyRelu")},n={alpha:t};return k.runKernel(fn,o,n)}var pu=T({leakyRelu_:X3});function Y3(r,t){let e=S(r,"a","less","string_or_numeric"),o=S(t,"b","less","string_or_numeric");[e,o]=kt(e,o),jt(e.shape,o.shape);let n={a:e,b:o};return k.runKernel(dn,n)}var bl=T({less_:Y3});function Q3(r,t){let e=S(r,"a","lessEqual","string_or_numeric"),o=S(t,"b","lessEqual","string_or_numeric");[e,o]=kt(e,o),jt(e.shape,o.shape);let n={a:e,b:o};return k.runKernel(hn,n)}var ia=T({lessEqual_:Q3});function eb(r,t,e){if(e<=0)throw new Error("The number of values should be positive.");let o={start:r,stop:t,num:e};return k.runKernel(Fi,{},o)}function Z3(r,t=5,e=1,o=1,n=.5){let s=S(r,"x","localResponseNormalization");_(s.rank===4||s.rank===3,()=>`Error in localResponseNormalization: x must be rank 3 or 4 but got
               rank ${s.rank}.`),_(Is(t),()=>`Error in localResponseNormalization: depthRadius must be an integer but got depthRadius ${t}.`);let a=s,i=!1;s.rank===3&&(i=!0,a=B(s,[1,s.shape[0],s.shape[1],s.shape[2]]));let p={x:a},u={depthRadius:t,bias:e,alpha:o,beta:n},c=k.runKernel("LRN",p,u);return i?B(c,[c.shape[1],c.shape[2],c.shape[3]]):c}var wl=T({localResponseNormalization_:Z3});function J3(r){let e={x:S(r,"x","log","float32")};return k.runKernel("Log",e)}var eo=T({log_:J3});function tL(r){let e={x:S(r,"x","log1p")};return k.runKernel(La,e)}var cu=T({log1p_:tL});function $0(r){return _(zo(r),()=>"The f passed in grad(f) must be a function"),(t,e)=>{let o=S(t,"x","tf.grad","string_or_numeric"),n=e!=null?S(e,"dy","tf.grad"):null;return k.tidy(()=>{let{value:s,grads:a}=k.gradients(()=>r(o),[o],n);return n!=null&&ae(s.shape,n.shape,"The shape of dy passed in grad(f)(x, dy) must match the shape returned by f(x)"),wf(a),a[0]})}}function A0(r){return _(zo(r),()=>"The f passed in grads(f) must be a function"),(t,e)=>{_(Array.isArray(t),()=>"The args passed in grads(f)(args) must be an array of `Tensor`s or `TensorLike`s");let o=oa(t,"args","tf.grads","string_or_numeric"),n=e!=null?S(e,"dy","tf.grads"):null;return k.tidy(()=>{let{value:s,grads:a}=k.gradients(()=>r(...o),o,n);return n!=null&&ae(s.shape,n.shape,"The shape of dy passed in grads(f)([x1,...], dy) must match the shape returned by f([x1,...])"),wf(a),a})}}function R0(r){return _(zo(r),()=>"The f passed in valueAndGrad(f) must be a function"),(t,e)=>{_(t instanceof Ut,()=>"The x passed in valueAndGrad(f)(x) must be a tensor"),_(e==null||e instanceof Ut,()=>"The dy passed in valueAndGrad(f)(x, dy) must be a tensor");let{grads:o,value:n}=k.gradients(()=>r(t),[t],e);return wf(o),{grad:o[0],value:n}}}function D0(r){return _(zo(r),()=>"The f passed in valueAndGrads(f) must be a function"),(t,e)=>{_(Array.isArray(t)&&t.every(n=>n instanceof Ut),()=>"The args passed in valueAndGrads(f)(args) must be array of tensors"),_(e==null||e instanceof Ut,()=>"The dy passed in valueAndGrads(f)(args, dy) must be a tensor");let o=k.gradients(()=>r(...t),t,e);return e!=null&&ae(o.value.shape,e.shape,"The shape of dy passed in valueAndGrads(f)([x1,...], dy) must match the shape returned by f([x1,...])"),wf(o.grads),o}}function bf(r,t){_(zo(r),()=>"The f passed in variableGrads(f) must be a function"),_(t==null||Array.isArray(t)&&t.every(u=>u instanceof Zn),()=>"The varList passed in variableGrads(f, varList) must be an array of variables");let e=t!=null;if(!e){t=[];for(let u in k.registeredVariables)t.push(k.registeredVariables[u])}let o=e?t.filter(u=>!u.trainable):null,n=t.length;t=t.filter(u=>u.trainable),_(t.length>0,()=>`variableGrads() expects at least one of the input variables to be trainable, but none of the ${n} variables is trainable.`);let s=!0,{value:a,grads:i}=k.gradients(r,t,null,s);_(i.some(u=>u!=null),()=>"Cannot find a connection between any variable and the result of the loss function y=f(x). Please make sure the operations that use variables are inside the function f passed to minimize()."),_(a.rank===0,()=>`The f passed in variableGrads(f) must return a scalar, but it returned a rank-${a.rank} tensor`);let p={};return t.forEach((u,c)=>{i[c]!=null&&(p[u.name]=i[c])}),o?.forEach(u=>p[u.name]=null),{value:a,grads:p}}function er(r){return k.customGrad(r)}function wf(r){if(r.filter(e=>e==null).length>0)throw new Error(`Cannot compute gradient of y=f(x) with respect to x. Make sure that
    the f you passed encloses all operations that lead from x to y.`)}function eL(r){let e={x:S(r,"x","neg")};return k.runKernel("Neg",e)}var Be=T({neg_:eL});function rL(r){let e={x:S(r,"x","softplus")};return k.runKernel(Ua,e)}var lu=T({softplus_:rL});function oL(r){let t=S(r,"x","logSigmoid");return er(o=>({value:Be(lu(Be(o))),gradFunc:a=>et(a,Br(Be(o)))}))(t)}var Il=T({logSigmoid_:oL});function nL(r,t){let e=S(r,"a","sub"),o=S(t,"b","sub");[e,o]=kt(e,o);let n={a:e,b:o};return k.runKernel("Sub",n)}var ht=T({sub_:nL});function sL(r,t=-1){let e=S(r,"logits","logSoftmax");if(t===-1&&(t=e.rank-1),t!==e.rank-1)throw Error(`Log Softmax along a non-last dimension is not yet supported. Logits was rank ${e.rank} and axis was ${t}`);return er((n,s)=>{let i=Vr(n,t,!0),p=ht(n,i),u=ht(Ct(p,"float32"),eo(Wt(gr(p),t,!0)));return s([u]),{value:u,gradFunc:(l,m)=>{let[f]=m,d=!0,h=gr(f);return ht(l,et(Wt(l,t,d),h))}}})(e)}var Cl=T({logSoftmax_:sL});function aL(r,t=null,e=!1){let o=S(r,"x","logSumExp"),n=Na(t,o.shape),s=Vr(o,n,!0),a=ht(o,s),i=gr(a),p=Wt(i,n),u=eo(p),c=lt(B(s,u.shape),u);if(e){let l=sa(c.shape,n);return B(c,l)}return c}var mu=T({logSumExp_:aL});function iL(r,t){let e=S(r,"a","logicalAnd","bool"),o=S(t,"b","logicalAnd","bool");jt(e.shape,o.shape);let n={a:e,b:o};return k.runKernel(gn,n)}var rs=T({logicalAnd_:iL});function uL(r){let e={x:S(r,"x","logicalNot","bool")};return k.runKernel(xn,e)}var fu=T({logicalNot_:uL});function pL(r,t){let e=S(r,"a","logicalOr","bool"),o=S(t,"b","logicalOr","bool");jt(e.shape,o.shape);let n={a:e,b:o};return k.runKernel(yn,n)}var du=T({logicalOr_:pL});function cL(r,t){let e=S(r,"a","logicalXor","bool"),o=S(t,"b","logicalXor","bool");return jt(e.shape,o.shape),rs(du(r,t),fu(rs(r,t)))}var Sl=T({logicalXor_:cL});var If=2147483648;function lL(r,t,e="left"){let o=S(r,"sortedSequence","searchSorted"),n=S(t,"values","searchSorted"),s=o.shape[o.shape.length-1],a=n.shape[n.shape.length-1],i=B(o,[-1,s]),p=B(n,[-1,a]);if(i.rank<2)throw new Error("Sorted input argument must be at least 2-dimensional");if(i.shape[0]!==p.shape[0])throw new Error("Leading dimension of 'sortedSequence' and 'values' must match.");if(Mt(p.shape)>=If)throw new Error(`values tensor size must less than ${If}`);if(i.shape[1]>=If)throw new Error(`trailing dim_size must less than ${If} for int32 output type, was ${i.shape[1]}`);let u={sortedSequence:i,values:p},c={side:e};return k.runKernel(zi,u,c)}var kp=T({searchSorted_:lL});function rb(r,t){return kp(r,t,"left")}function mL(r,t,e,o,n){let s=S(r,"x","maxPool"),a=1,i=s,p=!1;s.rank===3&&(p=!0,i=B(s,[1,s.shape[0],s.shape[1],s.shape[2]])),_(i.rank===4,()=>`Error in maxPool: input must be rank 4 but got rank ${i.rank}.`),_(tr(e,a),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${e} and dilations '${a}'`),ve("maxPool",o,n);let u={x:i},c={filterSize:t,strides:e,pad:o,dimRoundingMode:n},l=k.runKernel(wn,u,c);return p?B(l,[l.shape[1],l.shape[2],l.shape[3]]):l}var hu=T({maxPool_:mL});function fL(r,t=[1,1,1],e,o,n,s="NDHWC"){let a=S(r,"x","maxPool3d"),i=a,p=!1;a.rank===4&&(p=!0,i=B(a,[1,a.shape[0],a.shape[1],a.shape[2],a.shape[3]])),_(i.rank===5,()=>`Error in maxPool3d: x must be rank 5 but got rank ${i.rank}.`),_(s==="NDHWC",()=>`Error in maxPool3d: Only NDHWC is currently supported, but got dataFormat of ${s}`),ve("maxPool3d",o,n);let u={x:i},c={filterSize:t,strides:e,pad:o,dimRoundingMode:n,dataFormat:s},l=k.runKernel(Oi,u,c);return p?B(l,[l.shape[1],l.shape[2],l.shape[3],l.shape[4]]):l}var ob=T({maxPool3d_:fL});function dL(r,t,e,o,n=!1){let a={x:S(r,"x","maxPoolWithArgmax")},i={filterSize:t,strides:e,pad:o,includeBatchInIndex:n},p=k.runKernel(Pi,a,i);return{result:p[0],indexes:p[1]}}var nb=T({maxPoolWithArgmax_:dL});function hL(r,t){let e=S(r,"a","maximum"),o=S(t,"b","maximum");[e,o]=kt(e,o),e.dtype==="bool"&&(e=Ct(e,"int32"),o=Ct(o,"int32")),jt(e.shape,o.shape);let n={a:e,b:o};return k.runKernel(bn,n)}var gu=T({maximum_:hL});function gL(r,t=null,e=!1){let n={x:S(r,"x","mean")},s={axis:t,keepDims:e};return k.runKernel(In,n,s)}var os=T({mean_:gL});function xr(r,t="float32"){if(t==="complex64"){let o=xr(r,"float32"),n=xr(r,"float32");return ir(o,n)}let e=dp(Mt(r),t);return k.makeTensor(e,r,t)}function Do(r,t="float32"){if(t==="complex64"){let o=Do(r,"float32"),n=xr(r,"float32");return ir(o,n)}let e=wc(Mt(r),t);return k.makeTensor(e,r,t)}function sb(r,t,{indexing:e="xy"}={}){if(e!=="xy"&&e!=="ij")throw new TypeError(`${e} is not a valid third argument to meshgrid`);if(r===void 0)return[];let o=S(r,"x","meshgrid",r instanceof Ut?r.dtype:"float32");if(t===void 0)return[o];let n=S(t,"y","meshgrid",t instanceof Ut?t.dtype:"float32"),s=Mt(o.shape),a=Mt(n.shape);return e==="xy"?(o=B(o,[1,-1]),n=B(n,[-1,1]),[Lt(Do([a,1],o.dtype),o),Lt(n,Do([1,s],n.dtype))]):(o=B(o,[-1,1]),n=B(n,[1,-1]),[Lt(o,Do([1,a],o.dtype)),Lt(Do([s,1],n.dtype),n)])}function xL(r,t){let e=S(r,"a","minimum"),o=S(t,"b","minimum");[e,o]=kt(e,o),e.dtype==="bool"&&(e=Ct(e,"int32"),o=Ct(o,"int32")),jt(e.shape,o.shape);let n={a:e,b:o};return k.runKernel(Cn,n)}var xu=T({minimum_:xL});function yL(r,t,e){_(e==="reflect"||e==="symmetric",()=>`Invalid mode. Mode must be either reflect or symmetric. Got ${e}.`);let o=S(r,"x","mirrorPad");if(o.rank===0)throw new Error("mirrorPad(scalar) is not defined. Pass non-scalar to mirrorPad");_(t.length===o.rank,()=>`Padding doesn't match input. Must be ${o.rank}. Got ${t.length}.`);let n=e==="reflect"?1:0;for(let i=0;i<o.rank;i++)_(t[i].length===2,()=>"Invalid number of paddings. Must be length of 2 each."),_(t[i][0]>=0&&t[i][0]<=o.shape[i]-n&&t[i][1]>=0&&t[i][1]<=o.shape[i]-n,()=>`Padding in dimension ${i} cannot be greater than or equal to ${o.shape[i]-n} or less than 0 for input of shape ${o.shape}`);let s={paddings:t,mode:e},a={x:o};return k.runKernel(Sn,a,s)}var vl=T({mirrorPad_:yL});function bL(r,t){let e=S(r,"a","mod"),o=S(t,"b","mod");[e,o]=kt(e,o);let n={a:e,b:o};return k.runKernel("Mod",n)}var Tl=T({mod_:bL});function wL(r,t=null,e=!1){r=S(r,"x","moments");let o=Na(t,r.shape),n=os(r,o,e),s=n.shape;e||(s=sa(n.shape,o));let a=_e(ht(Ct(r,"float32"),B(n,s))),i=os(a,o,e);return{mean:n,variance:i}}var ab=T({moments_:wL});function IL(r,t,e,o){let n=S(t,"data","multiRNNCell"),s=oa(e,"c","multiRNNCell"),a=oa(o,"h","multiRNNCell"),i=n,p=[];for(let l=0;l<r.length;l++){let m=r[l](i,s[l],a[l]);p.push(m[0]),p.push(m[1]),i=m[1]}let u=[],c=[];for(let l=0;l<p.length;l+=2)u.push(p[l]),c.push(p[l+1]);return[u,c]}var ib=T({multiRNNCell_:IL});function CL(r,t,e,o=!1){let n=S(r,"logits","multinomial"),s=n.size,a=n.rank;if(s<2)throw new Error(`Error in multinomial: you need at least 2 outcomes, but got ${s}.`);if(a>2)throw new Error(`Rank of probabilities must be 1 or 2, but is ${a}`);e=e||Math.random();let p={logits:a===1?B(n,[1,-1]):n},u={numSamples:t,seed:e,normalized:o},c=k.runKernel(Li,p,u);return a===1?B(c,[c.size]):c}var ub=T({multinomial_:CL});function SL(r,t){let e=S(r,"a","notEqual","string_or_numeric"),o=S(t,"b","notEqual","string_or_numeric");[e,o]=kt(e,o),jt(e.shape,o.shape);let n={a:e,b:o};return k.runKernel(Tn,n)}var yu=T({notEqual_:SL});function vL(r,t,e=1,o=0,n="int32"){if(t<2)throw new Error(`Error in oneHot: depth must be >=2, but it is ${t}`);let a={indices:S(r,"indices","oneHot","int32")},i={dtype:n,depth:t,onValue:e,offValue:o};return k.runKernel(En,a,i)}var Qa=T({oneHot_:vL});function TL(r){let e={x:S(r,"x","onesLike")};return k.runKernel(Ps,e)}var Nl=T({onesLike_:TL});function NL(r,t){let e=S(r,"v1","outerProduct"),o=S(t,"v2","outerProduct");_(e.rank===1&&o.rank===1,()=>`Error in outerProduct: inputs must be rank 1, but got ranks ${e.rank} and ${o.rank}.`);let n=B(e,[-1,1]),s=B(o,[1,-1]);return Lt(n,s)}var pb=T({outerProduct_:NL});function kL(r,t,e=0){let o=S(r,"x","pad");if(o.rank===0)throw new Error("pad(scalar) is not defined. Pass non-scalar to pad");let n={paddings:t,constantValue:e},s={x:o};return k.runKernel($n,s,n)}var Wr=T({pad_:kL});function _L(r,t,e=0){return _(t.length===2,()=>"Invalid number of paddings. Must be length of 2."),Wr(r,[t],e)}var cb=T({pad1d_:_L});function EL(r,t,e=0){return _(t.length===2&&t[0].length===2&&t[1].length===2,()=>"Invalid number of paddings. Must be length of 2 each."),Wr(r,t,e)}var lb=T({pad2d_:EL});function $L(r,t,e=0){return _(t.length===3&&t[0].length===2&&t[1].length===2&&t[2].length===2,()=>"Invalid number of paddings. Must be length of 2 each."),Wr(r,t,e)}var mb=T({pad3d_:$L});function AL(r,t,e=0){return _(t.length===4&&t[0].length===2&&t[1].length===2&&t[2].length===2&&t[3].length===2,()=>"Invalid number of paddings. Must be length of 2 each."),Wr(r,t,e)}var fb=T({pad4d_:AL});function RL(r,t,e){let o=S(r,"x","spaceToBatchND");_(o.rank>=1+t.length,()=>`input rank ${o.rank} should be > than [blockShape] ${t.length}`),_(e.length===t.length,()=>`paddings.shape[0] ${e.length} must be equal to [blockShape] ${t.length}`),_(o.shape.reduce((a,i,p)=>p>0&&p<=t.length?a&&(i+e[p-1][0]+e[p-1][1])%t[p-1]===0:a,!0),()=>`input spatial dimensions ${o.shape.slice(1)} with paddings ${e.toString()} must be divisible by blockShapes ${t.toString()}`);let n={x:o},s={blockShape:t,paddings:e};return k.runKernel(Hs,n,s)}var bu=T({spaceToBatchND_:RL});function DL(r,t,e,o,n,s,a){n==null&&(n=[1,1]),s==null&&(s=1),o===0&&(o="valid");let i=S(r,"x","maxPool"),p=i,u=!1;i.rank===3&&(u=!0,p=B(i,[1,i.shape[0],i.shape[1],i.shape[2]])),_(tr(s,n),()=>`Error in pool: Either strides or dilations must be 1. Got strides ${s} and dilations '${n}'`);let c=Ly(p.shape,t,s,n,o),l=[c.dilationHeight,c.dilationWidth],m;o==="same"?m=OL([c.filterHeight,c.filterWidth],l):m=[[0,0],[0,0]];let f=l[0]===1&&l[1]===1,[d,h]=FL([c.inHeight,c.inWidth],l,m),g=f?o:"valid",x=f?p:bu(p,l,d),w=(e==="avg"?()=>eu(x,t,s,g,a):()=>hu(x,t,s,g,a))(),I=f?w:ru(w,l,h);return u?B(I,[I.shape[1],I.shape[2],I.shape[3]]):I}function FL(r,t,e){let o=e.map(c=>c[0]),n=e.map(c=>c[1]),s=r.concat(o,n),a=t.map((c,l)=>(c-s[l]%c)%c),i=n.map((c,l)=>c+a[l]),p=t.map((c,l)=>[o[l],i[l]]),u=t.map((c,l)=>[0,a[l]]);return[p,u]}function OL(r,t){let o=r.map((a,i)=>a+(a-1)*(t[i]-1)).map(a=>a-1),n=o.map(a=>Math.floor(a/2)),s=o.map((a,i)=>a-n[i]);return o.map((a,i)=>[n[i],s[i]])}var kl=T({pool_:DL});function PL(r,t){let e=S(r,"x","prelu"),o=S(t,"alpha","prelu"),n={x:e,alpha:o};return k.runKernel(An,n)}var wu=T({prelu_:PL});function _l(r,t=!1){console.log(r.toString(t))}function ML(r,t=null,e=!1){let o=S(r,"x","prod");o.dtype==="bool"&&(o=Ct(o,"int32"));let n={x:o},s={axis:t,keepDims:e};return k.runKernel(Rn,n,s)}var El=T({prod_:ML});function LL(r,t,e,o){let n=r.map((c,l)=>S(c,`tensors${l}`,"raggedGather","int32")),s=S(t,"paramsDenseValues","raggedGather"),a=S(e,"indices","raggedGather","int32"),i={paramsNestedSplits:n,paramsDenseValues:s,indices:a},p={outputRaggedRank:o},u=k.runKernel(Bi,i,p);return{outputNestedSplits:u.slice(0,u.length-1),outputDenseValues:u[u.length-1]}}var db=T({raggedGather_:LL});function BL(r,t,e,o,n){let s=S(r,"shape","raggedTensorToTensor","int32"),a=S(t,"values","raggedTensorToTensor"),i=S(e,"defaultValue","raggedTensorToTensor",a.dtype),p=o.map((l,m)=>S(l,`tensors${m}`,"raggedTensorToTensor","int32")),u={shape:s,values:a,defaultValue:i,rowPartitionTensors:p},c={rowPartitionTypes:n};return k.runKernel(Vi,u,c)}var hb=T({raggedTensorToTensor_:BL});function VL(r,t,e){let o=Mt(r),n=null;if(e==null||e==="float32")n=new Float32Array(o);else if(e==="int32")n=new Int32Array(o);else if(e==="bool")n=new Uint8Array(o);else throw new Error(`Unknown data type ${e}`);for(let s=0;s<o;s++)n[s]=t();return k.makeTensor(n,r,e)}var gb=T({rand_:VL});var Tf=cp(Sb());var kb={};Gt(kb,{TEST_EPSILON_FLOAT16:()=>Y0,createVideoElement:()=>tB,encodeStrings:()=>Q0,expectArrayBuffersEqual:()=>JL,expectArraysClose:()=>jL,expectArraysEqual:()=>YL,expectNumbersClose:()=>QL,expectPromiseToFail:()=>XL,expectValuesInRange:()=>ZL,play:()=>eB,testEpsilon:()=>Tb});var KL=.001,Y0=.1;function jL(r,t,e){return e==null&&(e=Tb()),vb(r,t,(o,n)=>Nb(o,n,e))}function Tb(){return k.backend.floatPrecision()===32?KL:Y0}function vb(r,t,e){let o=!0;if((Re(r)||Re(t))&&(o=!1),Re(r)&&Re(t)&&(o=!0),o){let a=r.constructor.name,i=t.constructor.name;if(a!==i)throw new Error(`Arrays are of different type. Actual: ${a}. Expected: ${i}`)}if(Array.isArray(r)&&Array.isArray(t)){let a=Ke(r),i=Ke(t);if(!Cr(a,i))throw new Error(`Arrays have different shapes. Actual: [${a}]. Expected: [${i}]`)}let n=Re(r)?r:go(r),s=Re(t)?t:go(t);if(n.length!==s.length)throw new Error(`Arrays have different lengths actual: ${n.length} vs expected: ${s.length}.
Actual:   ${n}.
Expected: ${s}.`);for(let a=0;a<s.length;++a){let i=n[a],p=s[a];if(!e(i,p))throw new Error(`Arrays differ: actual[${a}] = ${i}, expected[${a}] = ${p}.
Actual:   ${n}.
Expected: ${s}.`)}typeof expect<"u"&&expect().nothing()}function XL(r,t){r().then(()=>t.fail(),()=>t()),typeof expect<"u"&&expect().nothing()}function YL(r,t){let e=typeof t=="string"||typeof t=="number"||typeof t=="boolean"?[t]:t;return xo(r)||xo(r[0])||xo(t)||xo(t[0])?vb(r,e,(o,n)=>o==n):vb(r,t,(o,n)=>Nb(o,n,0))}function QL(r,t,e){if(e==null&&(e=Tb()),!Nb(r,t,e))throw new Error(`Numbers differ: actual === ${r}, expected === ${t}`);typeof expect<"u"&&expect().nothing()}function Nb(r,t,e){return!isFinite(r)&&!isFinite(t)?!0:!(isNaN(r)||isNaN(t)||Math.abs(r-t)>e)}function ZL(r,t,e){for(let o=0;o<r.length;o++)if(r[o]<t||r[o]>e)throw new Error(`Value out of range:${r[o]} low: ${t}, high: ${e}`)}function JL(r,t){let e=new Float32Array(r),o=new Float32Array(t);if(e.length!==o.length)throw new Error(`Expected ArrayBuffer to be of length ${o.length}, but it was ${e.length}`);for(let n=0;n<o.length;n++)if(e[n]!==o[n])throw new Error(`Expected ArrayBuffer value at ${n} to be ${o[n]} but got ${e[n]} instead`)}function Q0(r){for(let t=0;t<r.length;t++){let e=r[t];Array.isArray(e)?Q0(e):r[t]=Ka(e)}return r}function tB(r){let t=document.createElement("video");return"playsInline"in t&&(t.playsInline=!0),t.muted=!0,t.loop=!0,t.style.position="fixed",t.style.left="0px",t.style.top="0px",t.preload="auto",t.appendChild(r),new Promise(e=>{t.addEventListener("loadeddata",o=>e(t)),t.load()})}async function eB(r){await r.play(),"requestVideoFrameCallback"in r&&await new Promise(t=>{r.requestVideoFrameCallback(t)})}var Cu=class{constructor(t,e,o,n,s){this.mean=t,this.stdDev=e,this.dtype=o,this.nextVal=NaN,this.truncated=n,this.truncated&&(this.upper=this.mean+this.stdDev*2,this.lower=this.mean-this.stdDev*2);let a=s||Math.random();this.random=Tf.alea(a.toString())}nextValue(){if(!isNaN(this.nextVal)){let n=this.nextVal;return this.nextVal=NaN,n}let t,e,o=!1;for(;!o;){let n,s,a;do n=2*this.random()-1,s=2*this.random()-1,a=n*n+s*s;while(a>=1||a===0);let i=Math.sqrt(-2*Math.log(a)/a);t=this.mean+this.stdDev*n*i,e=this.mean+this.stdDev*s*i,(!this.truncated||this.isValidTruncated(t))&&(o=!0)}return(!this.truncated||this.isValidTruncated(e))&&(this.nextVal=this.convertValue(e)),this.convertValue(t)}convertValue(t){return this.dtype==null||this.dtype==="float32"?t:Math.round(t)}isValidTruncated(t){return t<=this.upper&&t>=this.lower}},Sf=class{constructor(t,e,o,n){this.alpha=t,this.beta=1/e,this.dtype=o;let s=n||Math.random();this.randu=Tf.alea(s.toString()),this.randn=new Cu(0,1,o,!1,this.randu()),t<1?this.d=t+2/3:this.d=t-1/3,this.c=1/Math.sqrt(9*this.d)}nextValue(){let t,e,o,n,s,a;for(;;){do n=this.randn.nextValue(),a=1+this.c*n;while(a<=0);if(a*=a*a,t=n*n,e=1-.331*t*t,o=.5*t+this.d*(1-a+Math.log(a)),s=this.randu(),s<e||Math.log(s)<o)break}return a=1/this.beta*this.d*a,this.alpha<1&&(a*=Math.pow(this.randu(),1/this.alpha)),this.convertValue(a)}convertValue(t){return this.dtype==="float32"?t:Math.round(t)}},vf=class{constructor(t=0,e=1,o,n){if(this.canReturnFloat=()=>this.dtype==null||this.dtype==="float32",this.min=t,this.range=e-t,this.dtype=o,n==null&&(n=Math.random()),typeof n=="number"&&(n=n.toString()),!this.canReturnFloat()&&this.range<=1)throw new Error(`The difference between ${t} - ${e} <= 1 and dtype is not float`);this.random=Tf.alea(n)}convertValue(t){return this.canReturnFloat()?t:Math.round(t)}nextValue(){return this.convertValue(this.min+this.range*this.random())}};function rB(r,t,e=1,o="float32",n){if(e==null&&(e=1),o==null&&(o="float32"),o!=="float32"&&o!=="int32")throw new Error(`Unsupported data type ${o}`);let s=new Sf(t,e,o,n),a=pt(r,o);for(let i=0;i<a.values.length;i++)a.values[i]=s.nextValue();return a.toTensor()}var _b=T({randomGamma_:rB});function oB(r,t=0,e=1,o,n){if(o!=null&&o==="bool")throw new Error(`Unsupported data type ${o}`);let s=new Cu(t,e,o,!1,n),a=pt(r,o);for(let i=0;i<a.values.length;i++)a.values[i]=s.nextValue();return a.toTensor()}var $l=T({randomNormal_:oB});function nB(r,t,e){if(t!=null&&t==="bool")throw new Error(`Unsupported data type ${t}`);return $l(r,0,1,t,e)}var Eb=T({randomStandardNormal_:nB});function sB(r,t=0,e=1,o="float32",n){let s=pt(r,o),a=new vf(t,e,null,n);for(let i=0;i<s.values.length;i++)s.values[i]=a.nextValue();return s.toTensor()}var Al=T({randomUniform_:sB});function ua(r,t,e=1,o="float32"){if(e===0)throw new Error("Cannot have a step of zero");let n={start:r,stop:t,step:e,dtype:o};return k.runKernel(Bs,{},n)}function aB(r){let e={input:S(r,"input","real")};return k.runKernel(Wi,e)}var ns=T({real_:aB});function iB(r){let e={x:S(r,"x","reciprocal")};return k.runKernel(Va,e)}var Rl=T({reciprocal_:iB});function uB(r){let e={x:S(r,"x","relu")};return k.runKernel(Dn,e)}var Fo=T({relu_:uB});function pB(r){let e={x:S(r,"x","relu6")};return k.runKernel(Pn,e)}var Su=T({relu6_:pB});function cB(r,t){let o={x:S(r,"x","reverse")},n={dims:t};return k.runKernel(Mn,o,n)}var pr=T({reverse_:cB});function lB(r){let t=S(r,"x","reverse");return _(t.rank===1,()=>`Error in reverse1D: x must be rank 1 but got rank ${t.rank}.`),pr(t,0)}var $b=T({reverse1d_:lB});function mB(r,t){let e=S(r,"x","reverse");return _(e.rank===2,()=>`Error in reverse2D: x must be rank 2 but got rank ${e.rank}.`),pr(e,t)}var Ab=T({reverse2d_:mB});function fB(r,t){let e=S(r,"x","reverse");return _(e.rank===3,()=>`Error in reverse3D: x must be rank 3 but got rank ${e.rank}.`),pr(e,t)}var Rb=T({reverse3d_:fB});function dB(r,t){let e=S(r,"x","reverse");return _(e.rank===4,()=>`Error in reverse4D: x must be rank 4 but got rank ${e.rank}.`),pr(e,t)}var Db=T({reverse4d_:dB});function hB(r){let e={x:S(r,"x","round")};return k.runKernel(Ln,e)}var vu=T({round_:hB});function gB(r){let e={x:S(r,"x","rsqrt","float32")};return k.runKernel(Bn,e)}var Dl=T({rsqrt_:gB});function xB(r){let e={x:S(r,"x","selu")};return k.runKernel(Wa,e)}var Fl=T({selu_:xB});function yB(r,t,e,o,n,s=[1,1],a="NHWC"){let i=S(r,"x","separableConv2d"),p=S(t,"depthwiseFilter","separableConv2d"),u=S(e,"pointwiseFilter","separableConv2d"),c=i,l=!1;if(i.rank===3&&(l=!0,c=B(i,[1,i.shape[0],i.shape[1],i.shape[2]])),a==="NCHW")throw new Error("separableConv2d currently does not support dataFormat NCHW; only NHWC is supported");_(c.rank===4,()=>`Error in separableConv2d: input must be rank 4, but got rank ${c.rank}.`),_(p.rank===4,()=>`Error in separableConv2d: depthwise filter must be rank 4, but got rank ${p.rank}.`),_(u.rank===4,()=>`Error in separableConv2d: pointwise filter must be rank 4, but got rank ${p.rank}.`),_(u.shape[0]===1,()=>`Error in separableConv2d: the first dimension of pointwise filter  must be 1, but got ${u.shape[0]}.`),_(u.shape[1]===1,()=>`Error in separableConv2d: the second dimension of pointwise filter must be 1, but got ${u.shape[1]}.`);let m=p.shape[2],f=p.shape[3];_(u.shape[2]===m*f,()=>`Error in separableConv2d: the third dimension of pointwise filter must be ${m*f}, but got ${u.shape[2]}.`);let d=na(c,p,o,n,a,s),g=Ao(d,u,1,"valid",a);return l?B(g,[g.shape[1],g.shape[2],g.shape[3]]):g}var Ol=T({separableConv2d_:yB});async function bB(r,t){let e=S(r,"x","setdiff1d"),o=S(t,"y","setdiff1d");_(e.dtype===o.dtype,()=>`x and y should have the same dtype, but got x (${e.dtype}) and y (${o.dtype}).`),_(e.rank===1,()=>`x should be 1D tensor, but got x (${e.shape}).`),_(o.rank===1,()=>`y should be 1D tensor, but got y (${o.shape}).`);let n=await e.data(),s=await o.data(),a=new Set(s),i=0;for(let c=0;c<n.length;c++)a.has(n[c])||i++;let p=new Xt([i],e.dtype),u=new Xt([i],"int32");for(let c=0,l=0;c<n.length;c++)a.has(n[c])||(p.values[l]=n[c],u.values[l]=c,l++);return[p.toTensor(),u.toTensor()]}var Fb=bB;function wB(r){let e={x:S(r,"x","sign")};return k.runKernel(Ga,e)}var Pl=T({sign_:wB});function IB(r){let e={x:S(r,"x","sin","float32")};return k.runKernel("Sin",e)}var Ml=T({sin_:IB});function CB(r){let e={x:S(r,"x","sinh")};return k.runKernel(za,e)}var Ll=T({sinh_:CB});function SB(r,t,e){let o=S(r,"x","slice1d");return _(o.rank===1,()=>`slice1d expects a rank-1 tensor, but got a rank-${o.rank} tensor`),$t(o,[t],[e])}var Ob=T({slice1d_:SB});function vB(r,t,e){let o=S(r,"x","slice2d");return _(o.rank===2,()=>`slice2d expects a rank-2 tensor, but got a rank-${o.rank} tensor`),$t(o,t,e)}var Pb=T({slice2d_:vB});function TB(r,t,e){let o=S(r,"x","slice3d");return _(o.rank===3,()=>`slice3d expects a rank-3 tensor, but got a rank-${o.rank} tensor`),$t(o,t,e)}var Mb=T({slice3d_:TB});function NB(r,t,e){let o=S(r,"x","slice4d");return _(o.rank===4,()=>`slice4d expects a rank-4 tensor, but got a rank-${o.rank} tensor`),$t(o,t,e)}var Lb=T({slice4d_:NB});function kB(r,t=-1){let e=S(r,"logits","softmax","float32");if(t===-1&&(t=e.rank-1),t!==e.rank-1)throw Error(`Softmax along a non-last dimension is not yet supported. Logits was rank ${e.rank} and dim was ${t}`);let o={logits:e},n={dim:t};return k.runKernel(Gn,o,n)}var Bl=T({softmax_:kB});function _B(r){_(r.dtype==="complex64",()=>`The dtype for tf.spectral.fft() must be complex64 but got ${r.dtype}.`);let t={input:r};return k.runKernel("FFT",t)}var pa=T({fft_:_B});function EB(r){_(r.dtype==="complex64",()=>`The dtype for tf.spectral.ifft() must be complex64 but got ${r.dtype}.`);let t={input:r};return k.runKernel(Ri,t)}var ss=T({ifft_:EB});function $B(r){let t=r.shape[r.shape.length-1],e=r.size/t,o;if(t<=2){let n=B(r,[e,t]);o=ss(n)}else{let n=[e,2*(t-1)],s=B(ns(r),[e,t]),a=B(aa(r),[e,t]),i=pr($t(s,[0,1],[e,t-2]),1),p=et(pr($t(a,[0,1],[e,t-2]),1),dt(-1)),u=oe([s,i],1),c=oe([a,p],1),l=B(ir(u,c),[n[0],n[1]]);o=ss(l)}if(o=ns(o),r.rank===3&&r.shape[0]!==0){let n=o,s=r.shape[0];o=B(o,[s,o.shape[0]/s,o.shape[1]]),n.dispose()}return o}var Tu=T({irfft_:$B});function AB(r,t,e=0){let n={x:S(r,"x","split")},s={numOrSizeSplits:t,axis:e};return k.runKernel(qs,n,s)}var ro=T({split_:AB});function RB(r,t){_(r.dtype==="float32",()=>`The dtype for rfft() must be real value but got ${r.dtype}`);let e=r.shape[r.shape.length-1],o=r.size/e,n;if(t!=null&&t<e){let d=r.shape.map(g=>0),h=r.shape.map(g=>g);h[r.shape.length-1]=t,n=$t(r,d,h),e=t}else if(t!=null&&t>e){let d=r.shape.map(h=>h);d[r.shape.length-1]=t-e,n=oe([r,xr(d)],r.shape.length-1),e=t}else n=r;let s=Ce(n),a=B(ir(n,s),[o,e]),i=pa(a),p=Math.floor(e/2)+1,u=ns(i),c=aa(i),l=ro(u,[p,e-p],u.shape.length-1),m=ro(c,[p,e-p],c.shape.length-1),f=n.shape.slice();return f[n.shape.length-1]=p,B(ir(l[0],m[0]),f)}var ca=T({rfft_:RB});function DB(r,t){let e=S(r,"a","squaredDifference"),o=S(t,"b","squaredDifference");[e,o]=kt(e,o),jt(e.shape,o.shape);let n={a:e,b:o},s={};return k.runKernel(Hn,n,s)}var Nu=T({squaredDifference_:DB});function FB(r,t){let e=S(r,"x","squeeze","string_or_numeric");return B(e,my(e.shape,t).newShape)}var la=T({squeeze_:FB});function OB(r,t=0){let e=oa(r,"tensors","stack","string_or_numeric");_(e.length>=1,()=>"Pass at least one tensor to tf.stack"),e.length>0&&_(t<=e[0].rank,()=>"Axis must be <= rank of the tensor");let o=e,n={axis:t};return k.runKernel(Ms,o,n)}var Ve=T({stack_:OB});function PB(r,t=0){let o={x:S(r,"x","step")},n={alpha:t};return k.runKernel(Co,o,n)}var ku=T({step_:PB});function MB(r,t,e,o,n=0,s=0,a=0,i=0,p=0){let c={x:S(r,"x","stridedSlice","string_or_numeric")},l={begin:t,end:e,strides:o,beginMask:n,endMask:s,ellipsisMask:a,newAxisMask:i,shrinkAxisMask:p};return k.runKernel(qn,c,l)}var Vl=T({stridedSlice_:MB});function LB(r){let e={x:S(r,"x","tan","float32")};return k.runKernel("Tan",e)}var Wl=T({tan_:LB});function We(r,t,e){let o=Ke(r,e);return ur(r,t,o,e)}function Xe(r,t){Lr(r);let e=Ke(r,t);if(e.length!==1)throw new Error("tensor1d() requires values to be a flat/TypedArray");return ur(r,null,e,t)}function ma(r,t,e){if(Lr(r),t!=null&&t.length!==2)throw new Error("tensor2d() requires shape to have two numbers");let o=Ke(r,e);if(o.length!==2&&o.length!==1)throw new Error("tensor2d() requires values to be number[][] or flat/TypedArray");if(o.length===1&&t==null)throw new Error("tensor2d() requires shape to be provided when `values` are a flat/TypedArray");return ur(r,t,o,e)}function zl(r,t,e){if(Lr(r),t!=null&&t.length!==3)throw new Error("tensor3d() requires shape to have three numbers");let o=Ke(r,e);if(o.length!==3&&o.length!==1)throw new Error("tensor3d() requires values to be number[][][] or flat/TypedArray");if(o.length===1&&t==null)throw new Error("tensor3d() requires shape to be provided when `values` are a flat array");return ur(r,t,o,e)}function Bb(r,t,e){if(Lr(r),t!=null&&t.length!==4)throw new Error("tensor4d() requires shape to have four numbers");let o=Ke(r,e);if(o.length!==4&&o.length!==1)throw new Error("tensor4d() requires values to be number[][][][] or flat/TypedArray");if(o.length===1&&t==null)throw new Error("tensor4d() requires shape to be provided when `values` are a flat array");return ur(r,t,o,e)}function Vb(r,t,e){if(Lr(r),t!=null&&t.length!==5)throw new Error("tensor5d() requires shape to have five numbers");let o=Ke(r,e);if(o.length!==5&&o.length!==1)throw new Error("tensor5d() requires values to be number[][][][][] or flat/TypedArray");if(o.length===1&&t==null)throw new Error("tensor5d() requires shape to be provided when `values` are a flat array");return ur(r,t,o,e)}function Wb(r,t,e){if(Lr(r),t!=null&&t.length!==6)throw new Error("tensor6d() requires shape to have six numbers");let o=Ke(r,e);if(o.length!==6&&o.length!==1)throw new Error("tensor6d() requires values to be number[][][][][][] or flat/TypedArray");if(o.length===1&&t==null)throw new Error("tensor6d() requires shape to be provided when `values` are a flat array");return t=t||o,ur(r,t,o,e)}function BB(r,t=1,e=!0){let o=S(r,"x","topk");if(o.rank===0)throw new Error("topk() expects the input to be of rank 1 or higher");let n=o.shape[o.shape.length-1];if(t<0)throw new Error(`'k' passed to topk() must be >= 0 but got ${t}`);if(t>n)throw new Error(`'k' passed to topk() must be <= the last dimension (${n}) but got ${t}`);let s={x:o},a={k:t,sorted:e},[i,p]=k.runKernel(jn,s,a);return{values:i,indices:p}}var Gl=T({topk_:BB});function VB(r,t=0,e=1,o,n){if(o!=null&&o==="bool")throw new Error("Unsupported data type $ { dtype }");let s=new Cu(t,e,o,!0,n),a=pt(r,o);for(let i=0;i<a.values.length;i++)a.values[i]=s.nextValue();return a.toTensor()}var zb=T({truncatedNormal_:VB});function WB(r,t=0){let e=S(r,"x","unique","string_or_numeric");_(e.rank>0,()=>"The input tensor must be at least 1D");let o={x:e},n={axis:t},[s,a]=k.runKernel(Hi,o,n);return{values:s,indices:a}}var Ul=T({unique_:WB});function zB(r,t,e){let o=S(r,"x","unsortedSegmentSum"),n=S(t,"segmentIds","unsortedSegmentSum","int32");_(Is(e),()=>"numSegments must be of dtype int");let s={x:o,segmentIds:n},a={numSegments:e};return k.runKernel(qi,s,a)}var Hl=T({unsortedSegmentSum_:zB});function GB(r,t=0){let e=S(r,"x","unstack","string_or_numeric");_(t>=-e.shape.length&&t<e.shape.length,()=>`Axis = ${t} is not in [-${e.shape.length}, ${e.shape.length})`);let o={value:e},n={axis:t};return k.runKernel(ea,o,n)}var cr=T({unstack_:GB});function Gb(r,t){return kp(r,t,"right")}function Ub(r,t=!0,e,o){return k.makeVariable(r,t,e,o)}function Nf(r,t){let e=[];for(let s=0;s<t.length;s++)t[s]&&e.push(s);let o=pt(r,"int32"),n=pt([e.length,r.length],"int32");for(let s=0;s<e.length;s++){let a=o.indexToLoc(e[s]),i=s*r.length;n.values.set(a,i)}return n.toTensor()}async function UB(r){let t=S(r,"condition","whereAsync","bool"),e=await t.data(),o=Nf(t.shape,e);return r!==t&&t.dispose(),o}var ql=UB;async function HB(r,t,e){let o=S(r,"tensor","boolMask"),n=S(t,"mask","boolMask","bool"),s=e??0,a=n.rank,i=o.shape;_(a>0,()=>"mask cannot be scalar"),ae(i.slice(s,s+a),n.shape,"mask's shape must match the first K dimensions of tensor's shape,");let p=1;for(let h=s;h<s+a;h++)p*=i[h];let u=i.slice(0,s).concat([p],i.slice(s+a)),c=B(o,u),l=B(n,[-1]),m=await ql(l),f=la(m,[1]),d=iu(c,f,s);return r!==o&&o.dispose(),t!==n&&n.dispose(),f.dispose(),c.dispose(),l.dispose(),m.dispose(),d}var Z0=HB;function qB(){P().set("PROD",!0)}function KB(){P().set("DEBUG",!0)}function jB(){P().set("DEPRECATION_WARNINGS_ENABLED",!1),console.warn("TensorFlow.js deprecation warnings have been disabled.")}function Hb(r){P().getBool("DEPRECATION_WARNINGS_ENABLED")&&console.warn(r+" You can disable deprecation warnings with tf.disableDeprecationWarnings().")}b0(Hb);function XB(){k.disposeVariables()}function zr(){return k}function YB(){return k.memory()}function QB(r){return k.profile(r)}function St(r,t){return k.tidy(r,t)}function Te(r){Bc(r).forEach(e=>e.dispose())}function kr(r){return k.keep(r)}function ZB(r){return k.time(r)}function JB(r){return k.setBackend(r)}function tV(){return k.ready()}function eV(){return k.backendName}function rV(r){k.removeBackend(r)}function oV(r){return k.findBackend(r)}function nV(r){return k.findBackendFactory(r)}function _u(r,t,e=1){return k.registerBackend(r,t,e)}function sV(){return k.backend}function aV(r,t){P().setPlatform(r,t)}function iV(r,t,e){let o=S(r,"x","transpose");if(t==null&&(t=o.shape.map((a,i)=>i).reverse()),_(o.rank===t.length,()=>`Error in transpose: rank of input ${o.rank} must match length of perm ${t}.`),t.forEach(a=>{_(a>=0&&a<o.rank,()=>`All entries in 'perm' must be between 0 and ${o.rank-1} but got ${t}`)}),o.rank<=1)return o.clone();let n={x:o},s={perm:t};return o.dtype==="complex64"?St(()=>{let a=ns(o),i=aa(o);return a=k.runKernel(Yr,{x:a},s),i=k.runKernel(Yr,{x:i},s),e&&(i=Be(i)),ir(a,i)}):k.runKernel(Yr,n,s)}var fa=T({transpose_:iV});function uV(r,t,e,o,n=!0){let s=S(r,"v","movingAverage"),a=S(t,"x","movingAverage"),i=S(e,"decay","movingAverage");Ry(s,a),_(Cr(s.shape,a.shape),()=>"Shape mismatch in v and x");let p=dt(1),u=ht(p,i),c=et(ht(a,s),u);if(n){_(o!=null,()=>"When using zeroDebias: true, step is required.");let l=S(o,"step","movingAverage");c=Ot(c,ht(p,to(i,l)))}return lt(s,c)}var J0=T({movingAverage_:uV});var _p={};Gt(_p,{calculateShapes:()=>tS,validateInput:()=>kf,validateUpdateShape:()=>qb});function qb(r,t,e){let o=t.rank>1?t.shape[t.rank-1]:1,n=t.rank>1?t.rank-1:1,s=`Must have updates.shape = indices.shape[:batchDim] + shape[sliceDim:], got updates.shape: ${e.shape}, indices.shape: ${t.shape}, shape: ${r}, sliceDim: ${o}, and batchDim: ${n}.`;if(e.rank<n)throw new Error(s+` update.rank < ${n}. `);if(r.length<o+(e.rank-n))throw new Error(s+` Output shape length < ${o+(e.rank-n)}`);if(e.rank!==n+r.length-o)throw new Error(s+` update.rank != ${n+r.length-o}`);for(let a=0;a<n;++a)if(e.shape[a]!==t.shape[a])throw new Error(s+` updates.shape[${a}] (${e.shape[a]}) != indices.shape[${a}] (${t.shape[a]}).`);for(let a=0;a<e.rank-n;++a)if(e.shape[a+n]!==r[a+o])throw new Error(s+` updates.shape[${a+n}] (${e.shape[a+n]}) != shape[${a+n}] (${r[a+n]})`)}function kf(r,t,e){if(t.rank<1)throw new Error(`tf.scatterND() expects the indices to be rank 1 or higher, but the rank was ${t.rank}.`);if(r.rank<1)throw new Error(`tf.scatterND() expects the updates to be rank 1 or higher, but the rank was ${r.rank}.`);if(t.dtype!=="int32")throw new Error(`The dtype of 'indices' should be int32, but got dtype: ${t.dtype}`);if(e.length<1)throw new Error(`Output rank must be greater or equal to 1, but got shape: ${e}`);if(e.length===0){if(t.size===0)throw new Error(`Indices specified for empty output. indices shape: ${t.shape}`);if(r.size===0)throw new Error(`Updates specified for empty output. updates shape: ${r.shape}`)}qb(e,t,r)}function tS(r,t,e){let o=t.shape.length,n=o>1?t.shape[o-1]:1,s=e.length,a=1;for(let l=n;l<s;++l)a*=e[l];let i=n<1?1:n,p=Mt(t.shape)/i,u=[...Go(e.slice(0,n)),1],c=Mt(e);return{sliceRank:n,numUpdates:p,sliceSize:a,strides:u,outputSize:c}}function pV(r,t,e){let o=S(r,"indices","scatterND","int32"),n=S(t,"updates","scatterND");kf(n,o,e);let s={indices:o,updates:n},a={shape:e};return k.runKernel(Vn,s,a)}var eS=T({scatterND_:pV});function rS(r,t,e,o){if(r.dtype!=="int32")throw new Error(`tf.sparseToDense() expects the indices to be int32 type, but the dtype was ${r.dtype}.`);if(r.rank>2)throw new Error(`sparseIndices should be a scalar, vector, or matrix, but got shape ${r.shape}.`);let n=r.rank>0?r.shape[0]:1,s=r.rank>1?r.shape[1]:1;if(e.length!==s)throw new Error(`outputShape has incorrect number of elements:, ${e.length}, should be: ${s}.`);let a=t.size;if(!(t.rank===0||t.rank===1&&a===n))throw new Error(`sparseValues has incorrect shape ${t.shape}, should be [] or [${n}]`);if(t.dtype!==o.dtype)throw new Error("sparseValues.dtype must match defaultValues.dtype")}function lV(r,t,e,o=0){let n=S(r,"sparseIndices","sparseToDense","int32"),s=S(t,"sparseValues","sparseToDense","string_or_numeric"),a=S(o,"defaultValue","sparseToDense",s.dtype);rS(n,s,e,a);let i={sparseIndices:n,sparseValues:s,defaultValue:a},p={outputShape:e};return k.runKernel(Gi,i,p)}var oS=T({sparseToDense_:lV});function mV(r,t){let e=S(t,"indices","gatherND","int32"),n={params:S(r,"x","gatherND","string_or_numeric"),indices:e};return k.runKernel(cn,n)}var nS=T({gatherND_:mV});function sS(r,t){if(t==null)return r.shape.slice();if(Cr(r.shape,t))return t;if(r.shape.length===t.length){let e=[];for(let o=0;o<r.shape.length;o++)t[o]==null&&r.shape[o]!=null?e.push(r.shape[o]):e.push(t[o]);return e}return t}function fV(r,t,e,o){let n=S(r,"x","dropout");if(_(n.dtype==="float32",()=>`x has to be a floating point tensor since it's going to be scaled, but got a ${n.dtype} tensor instead.`),_(t>=0&&t<1,()=>`rate must be a float in the range [0, 1), but got ${t}.`),t===0)return r instanceof Ut?n.clone():n;let s=sS(n,e),a=1-t,i=Ot(au(lt(Al(s,0,1,"float32",o),a)),a);return et(n,i)}var aS=T({dropout_:fV});function _f(r){return Math.floor(Math.pow(2,Math.ceil(Math.log(r)/Math.log(2))))}function Ep(r,t,e){let o=1-r%2,n=new Float32Array(r);for(let s=0;s<r;++s){let a=2*Math.PI*s/(r+o-1);n[s]=t-e*Math.cos(a)}return Xe(n,"float32")}async function dV(r,t,e=1){let o=S(r,"predictions","inTopK"),n=S(t,"targets","inTopK");_(o.rank>1,()=>`inTopK() expects the predictions to be of rank 2 or higher, but got ${o.rank}`),_(o.rank-1===n.rank,()=>`predictions rank should be 1 larger than targets rank, but got predictions rank ${o.rank} and targets rank ${n.rank}`),ae(o.shape.slice(0,o.shape.length-1),n.shape,"predictions's shape should be align with the targets' shape, except the last dimension.");let s=o.shape[o.shape.length-1];_(e>0&&e<=s,()=>`'k' passed to inTopK() must be > 0 && <= the predictions last dimension (${s}), but got ${e}`);let a=await o.data(),i=await n.data(),[p,u]=[a.length/s,s],c=fy("bool",p);for(let l=0;l<p;l++){let m=l*u,f=a.subarray(m,m+u),d=[];for(let h=0;h<f.length;h++)d.push({value:f[h],index:h});d.sort((h,g)=>g.value-h.value),c[l]=0;for(let h=0;h<e;h++)if(d[h].index===i[l]){c[l]=1;break}}return r!==o&&o.dispose(),t!==n&&n.dispose(),We(c,n.shape,"bool")}var iS=dV;var Ef={};Gt(Ef,{conv2d:()=>pS,depthwiseConv2d:()=>mS,matMul:()=>fS});function hV(r,t,e,o,n,s="NHWC",a){let i=r;r.rank===3&&(i=B(r,[1,r.shape[0],r.shape[1],r.shape[2]]));let p=t;p.rank===3&&(p=B(t,[1,t.shape[0],t.shape[1],t.shape[2]])),_(i.rank===4,()=>`Error in conv2dDerFilter: input must be rank 4, but got shape ${i.shape}.`),_(p.rank===4,()=>`Error in conv2dDerFilter: dy must be rank 4, but got shape ${p.shape}.`),_(e.length===4,()=>`Error in conv2dDerFilter: filterShape must be length 4, but got ${e}.`);let u=s==="NHWC"?i.shape[3]:i.shape[1],c=s==="NHWC"?p.shape[3]:p.shape[1];_(u===e[2],()=>`Error in conv2dDerFilter: depth of input ${u}) must match input depth in filter (${e[2]}.`),_(c===e[3],()=>`Error in conv2dDerFilter: depth of dy (${c}) must match output depth for filter (${e[3]}).`),ve("conv2dDerFilter",n,a);let l={x:i,dy:p},m={strides:o,pad:n,dataFormat:s,dimRoundingMode:a,filterShape:e};return k.runKernel(Ci,l,m)}var uS=T({conv2DBackpropFilter_:hV});function Eu(r,t,e){if(e==null||e==="linear")return r;if(e==="relu")return et(r,ku(t));throw new Error(`Cannot compute gradient for fused activation ${e}.`)}function $u(r,t){let e=t,o=yf(r.shape,t.shape);return o.length>0&&(e=Wt(e,o)),B(e,r.shape)}function Au(r,t,e,o){if(t==="linear")return r;if(t==="relu")return Fo(r);if(t==="elu")return su(r);if(t==="relu6")return Su(r);if(t==="prelu")return wu(r,e);if(t==="leakyrelu")return pu(r,o);if(t==="sigmoid")return Br(r);throw new Error(`Unknown fused activation ${t}.`)}var Ru=(r,t)=>!(r>0)||t==="linear";function gV({x:r,filter:t,strides:e,pad:o,dataFormat:n="NHWC",dilations:s=[1,1],dimRoundingMode:a,bias:i,activation:p="linear",preluActivationWeights:u,leakyreluAlpha:c}){if(p=p||"linear",Ru(k.state.gradientDepth,p)===!1){_(n==="NHWC",()=>`Error in fused conv2d: got dataFormat of ${n} but only NHWC is currently supported for the case of gradient depth is 0 and the activation is not linear.`);let E=Ao(r,t,e,o,n,s,a);return i!=null&&(E=lt(E,i)),Au(E,p,u,c)}let l=S(r,"x","conv2d","float32"),m=S(t,"filter","conv2d","float32"),f=l,d=!1;l.rank===3&&(d=!0,f=B(l,[1,l.shape[0],l.shape[1],l.shape[2]])),_(f.rank===4,()=>`Error in fused conv2d: input must be rank 4, but got rank ${f.rank}.`),_(m.rank===4,()=>`Error in fused conv2d: filter must be rank 4, but got rank ${m.rank}.`),ve("fused conv2d",o,a);let h=n==="NHWC"?f.shape[3]:f.shape[1];_(m.shape[2]===h,()=>`Error in conv2d: depth of input (${h}) must match input depth for filter ${m.shape[2]}.`),_(tr(e,s),()=>`Error in conv2D: Either strides or dilations must be 1. Got strides ${e} and dilations '${s}'`);let g=tu(f.shape,m.shape,e,s,o,a),x;i!=null&&(x=S(i,"bias","fused conv2d"),[x]=kt(x,l),n==="NHWC"?jt(g.outShape,x.shape):(_(x.shape.length<=1,()=>`Error in fused conv2d: only supports scalar or 1-D Tensor bias for NCHW format but got the bias of rank-${x.shape.length}.`),_(x.shape.length===0||x.shape[0]===g.outChannels||x.shape[0]===1,()=>`Error in fused conv2d: bias shape (${x.shape}) is not compatible with the number of output channels (${g.outChannels})`)));let b;if(u!=null){let E=u.shape;if(_(E.length<=1||E.length===3,()=>`Error in fused conv2d: only supports scalar, 1-D Tensor or 3-D Tensor PReLU activation weights but got a tensor of rank-${E.length}.`),E.length===1)_(E[0]===1||E[0]===g.outChannels,()=>`Error in fused conv2d: PReLU activation weights (${E}) is not compatible with the number of output channels (${g.outChannels}).`);else if(E.length===3)try{jt(E,g.outShape)}catch{let A=`Error in fused conv2d: PReLU activation weights (${E}) is not compatible with the output shape of the conv2d (${g.outShape}).`;throw Error(A)}b=S(u,"prelu weights","fused conv2d")}let w=(E,$)=>{_(n==="NHWC",()=>`Error in gradient of fused conv2D: got dataFormat of ${n} but only NHWC is currently supported.`);let[A,F,O,M]=$,L=Eu(E,O,p);_(Ji(s),()=>`Error in gradient of fused conv2D: dilation rates greater than 1 are not yet supported in gradients. Got dilations '${s}'`);let V=xf(F.shape,L,A,e,o),G=uS(F,L,A.shape,e,o),z=[V,G];if(M!=null){let H=$u(M,L);z.push(H)}return z},I={x:f,filter:m,bias:x,preluActivationWeights:b},N={strides:e,pad:o,dataFormat:n,dilations:s,dimRoundingMode:a,activation:p,leakyreluAlpha:c};return i==null?er(($,A,F)=>{let O=k.runKernel(vo,I,N);return F([A,$,O]),d&&(O=B(O,[O.shape[1],O.shape[2],O.shape[3]])),{value:O,gradFunc:w}})(f,m):er(($,A,F,O)=>{let M=k.runKernel(vo,I,N);return O([A,$,M,F]),d&&(M=B(M,[M.shape[1],M.shape[2],M.shape[3]])),{value:M,gradFunc:w}})(f,m,x)}var pS=T({fusedConv2d_:gV});function xV(r,t,e,o,n,s=[1,1],a){let i=r;r.rank===3&&(i=B(r,[1,r.shape[0],r.shape[1],r.shape[2]]));let p=t;p.rank===3&&(p=B(t,[1,t.shape[0],t.shape[1],t.shape[2]]));let u={x:i,dy:p},c={strides:o,pad:n,dimRoundingMode:a,dilations:s,filterShape:e};return k.runKernel(Ni,u,c)}var cS=T({depthwiseConv2dNativeBackpropFilter_:xV});function yV(r,t,e,o,n,s=[1,1],a){let i=t,p=!1;t.rank===3&&(p=!0,i=B(t,[1,t.shape[0],t.shape[1],t.shape[2]]));let u={dy:i,filter:e},c={strides:o,pad:n,dimRoundingMode:a,dilations:s,inputShape:r},l=k.runKernel(ki,u,c);return p?B(l,[l.shape[1],l.shape[2],l.shape[3]]):l}var lS=T({depthwiseConv2dNativeBackpropInput_:yV});function bV({x:r,filter:t,strides:e,pad:o,dataFormat:n="NHWC",dilations:s=[1,1],dimRoundingMode:a,bias:i,activation:p="linear",preluActivationWeights:u,leakyreluAlpha:c}){if(Ru(k.state.gradientDepth,p)===!1){let N=na(r,t,e,o,n,s,a);return i!=null&&(N=lt(N,i)),Au(N,p,u,c)}let l=S(r,"x","depthwiseConv2d","float32"),m=S(t,"filter","depthwiseConv2d","float32"),f=l,d=!1;l.rank===3&&(d=!0,f=B(l,[1,l.shape[0],l.shape[1],l.shape[2]])),_(f.rank===4,()=>`Error in fused depthwiseConv2d: input must be rank 4, but got rank ${f.rank}.`),_(m.rank===4,()=>`Error in fused depthwiseConv2d: filter must be rank 4, but got rank ${m.rank}.`),_(f.shape[3]===m.shape[2],()=>`Error in fused depthwiseConv2d: number of input channels (${f.shape[3]}) must match the inChannels dimension in filter ${m.shape[2]}.`),s==null&&(s=[1,1]),_(tr(e,s),()=>`Error in fused depthwiseConv2d: Either strides or dilations must be 1. Got strides ${e} and dilations '${s}'`),ve("fused depthwiseConv2d",o,a);let h=tu(f.shape,m.shape,e,s,o,a,!0),g;i!=null&&(g=S(i,"bias","fused conv2d"),[g]=kt(g,l),jt(h.outShape,g.shape));let x;u!=null&&(x=S(u,"prelu weights","fused depthwiseConv2d"));let b=(N,E)=>{_(Ji(s),()=>`Error in gradient of fused depthwiseConv2d: dilation rates greater than 1 are not yet supported. Got dilations '${s}'`);let[$,A,F,O]=E,M=Eu(N,F,p),L=lS(A.shape,M,$,e,o,s,a),V=cS(A,M,$.shape,e,o,s,a);if(O!=null){let G=$u(g,M);return[L,V,G]}return[L,V]},w={x:f,filter:m,bias:g,preluActivationWeights:x},I={strides:e,pad:o,dataFormat:n,dilations:s,dimRoundingMode:a,activation:p,leakyreluAlpha:c};return i==null?er((E,$,A)=>{let F=k.runKernel(To,w,I);return A([$,E,F]),d&&(F=B(F,[F.shape[1],F.shape[2],F.shape[3]])),{value:F,gradFunc:b}})(f,m):er((E,$,A,F)=>{let O=k.runKernel(To,w,I);return F([$,E,O,A]),d&&(O=B(O,[O.shape[1],O.shape[2],O.shape[3]])),{value:O,gradFunc:b}})(f,m,g)}var mS=T({fusedDepthwiseConv2d_:bV});function wV({a:r,b:t,transposeA:e=!1,transposeB:o=!1,bias:n,activation:s="linear",preluActivationWeights:a,leakyreluAlpha:i=.2}){if(Ru(k.state.gradientDepth,s)===!1){let M=Lt(r,t,e,o);return n!=null&&(M=lt(M,n)),Au(M,s,a,i)}let p=S(r,"a","fused matMul"),u=S(t,"b","fused matMul");[p,u]=kt(p,u);let c=e?p.shape[p.rank-2]:p.shape[p.rank-1],l=o?u.shape[u.rank-1]:u.shape[u.rank-2],m=e?p.shape[p.rank-1]:p.shape[p.rank-2],f=o?u.shape[u.rank-2]:u.shape[u.rank-1],d=p.shape.slice(0,-2),h=u.shape.slice(0,-2),g=Mt(d),x=Mt(h);_(c===l,()=>`Error in fused matMul: inner shapes (${c}) and (${l}) of Tensors with shapes ${p.shape} and ${u.shape} and transposeA=${e} and transposeB=${o} must match.`);let w=jt(p.shape.slice(0,-2),u.shape.slice(0,-2)).concat([m,f]),I=e?B(p,[g,c,m]):B(p,[g,m,c]),N=o?B(u,[x,f,l]):B(u,[x,l,f]),E;n!=null&&(E=S(n,"bias","fused matMul"),[E]=kt(E,p),jt(w,E.shape));let $;a!=null&&($=S(a,"prelu weights","fused matMul"));let A=(M,L)=>{let[V,G,z,H]=L,q=Eu(B(M,z.shape),z,s),K,X;if(!e&&!o?(K=Lt(q,G,!1,!0),X=Lt(V,q,!0,!1)):!e&&o?(K=Lt(q,G,!1,!1),X=Lt(q,V,!0,!1)):e&&!o?(K=Lt(G,q,!1,!0),X=Lt(V,q,!1,!1)):(K=Lt(G,q,!0,!0),X=Lt(q,V,!0,!0)),n!=null){let Q=$u(H,q);return[K,X,Q]}else return[K,X]},F={a:I,b:N,bias:E,preluActivationWeights:$},O={transposeA:e,transposeB:o,activation:s,leakyreluAlpha:i};return n==null?er((L,V,G)=>{let z=k.runKernel(So,F,O);return G([L,V,z]),{value:B(z,w),gradFunc:A}})(I,N):er((L,V,G,z)=>{let H=k.runKernel(So,F,O);return z([L,V,H,G]),{value:B(H,w),gradFunc:A}})(I,N,E)}var fS=T({fusedMatMul_:wV});function IV(r){return Ep(r,.54,.46)}var dS=T({hammingWindow_:IV});function CV(r){return Ep(r,.5,.5)}var $f=T({hannWindow_:CV});function SV(r,t,e,o=!1,n=0){let s=0,a=[];for(;s+t<=r.size;)a.push($t(r,s,t)),s+=e;if(o)for(;s<r.size;){let i=s+t-r.size,p=oe([$t(r,s,t-i),$o([i],n)]);a.push(p),s+=e}return a.length===0?ma([],[0,t]):B(oe(a),[a.length,t])}var Af=T({frame_:SV});function vV(r,t,e,o,n=$f){o==null&&(o=_f(t));let s=Af(r,t,e),a=et(s,n(t));return ca(a,o)}var hS=T({stft_:vV});function TV(r,t,e,o,n="bilinear",s=0){let a=S(r,"image","cropAndResize"),i=S(t,"boxes","cropAndResize","float32"),p=S(e,"boxInd","cropAndResize","int32"),u=i.shape[0];_(a.rank===4,()=>`Error in cropAndResize: image must be rank 4,but got rank ${a.rank}.`),_(i.rank===2&&i.shape[1]===4,()=>`Error in cropAndResize: boxes must be have size [${u},4] but had shape ${i.shape}.`),_(p.rank===1&&p.shape[0]===u,()=>`Error in cropAndResize: boxInd must be have size [${u}] but had shape ${i.shape}.`),_(o.length===2,()=>`Error in cropAndResize: cropSize must be of length 2, but got length ${o.length}.`),_(o[0]>=1&&o[1]>=1,()=>`cropSize must be atleast [1,1], but was ${o}`),_(n==="bilinear"||n==="nearest",()=>`method must be bilinear or nearest, but was ${n}`);let c={image:a,boxes:i,boxInd:p},l={method:n,extrapolationValue:s,cropSize:o};return k.runKernel(tn,c,l)}var gS=T({cropAndResize_:TV});function NV(r){let t=S(r,"image","flipLeftRight","float32");_(t.rank===4,()=>`Error in flipLeftRight: image must be rank 4,but got rank ${t.rank}.`);let e={image:t};return k.runKernel(sn,e,{})}var xS=T({flipLeftRight_:NV});function kV(r){let t=S(r,"image","grayscaleToRGB"),e=t.rank-1,o=t.shape[e];_(t.rank>=2,()=>`Error in grayscaleToRGB: images must be at least rank 2, but got rank ${t.rank}.`),_(o===1,()=>`Error in grayscaleToRGB: last dimension of a grayscale image should be size 1, but got size ${o}.`);let n=new Array(t.rank);return n.fill(1,0,e),n[e]=3,Ro(t,n)}var yS=T({grayscaleToRGB_:kV});function _V(r,t,e=0,o=.5){let n=S(r,"image","rotateWithOffset","float32");_(n.rank===4,()=>`Error in rotateWithOffset: image must be rank 4,but got rank ${n.rank}.`);let s={image:n},a={radians:t,fillValue:e,center:o};return k.runKernel(Yn,s,a)}var bS=T({rotateWithOffset_:_V});function oo(r,t,e,o,n,s){o==null&&(o=.5),n==null&&(n=Number.NEGATIVE_INFINITY),s==null&&(s=0);let a=r.shape[0];return e=Math.min(e,a),_(0<=o&&o<=1,()=>`iouThreshold must be in [0, 1], but was '${o}'`),_(r.rank===2,()=>`boxes must be a 2D tensor, but was of rank '${r.rank}'`),_(r.shape[1]===4,()=>`boxes must have 4 columns, but 2nd dimension was ${r.shape[1]}`),_(t.rank===1,()=>"scores must be a 1D tensor"),_(t.shape[0]===a,()=>`scores has incompatible shape with boxes. Expected ${a}, but was ${t.shape[0]}`),_(0<=s&&s<=1,()=>`softNmsSigma must be in [0, 1], but was '${s}'`),{maxOutputSize:e,iouThreshold:o,scoreThreshold:n,softNmsSigma:s}}function EV(r,t,e,o=.5,n=Number.NEGATIVE_INFINITY){let s=S(r,"boxes","nonMaxSuppression","float32"),a=S(t,"scores","nonMaxSuppression","float32"),i=oo(s,a,e,o,n);e=i.maxOutputSize,o=i.iouThreshold,n=i.scoreThreshold;let p={maxOutputSize:e,iouThreshold:o,scoreThreshold:n};return k.runKernel(Nn,{boxes:s,scores:a},p)}var wS=T({nonMaxSuppression_:EV});function IS(r,t,e){let o=$V(r,t,e),n=o<0?-(o+1):o;r.splice(n,0,t)}function $V(r,t,e){return RV(r,t,e||AV)}function AV(r,t){return r>t?1:r<t?-1:0}function RV(r,t,e){let o=0,n=r.length,s=0,a=!1;for(;o<n;){s=o+(n-o>>>1);let i=e(t,r[s]);i>0?o=s+1:(n=s,a=!i)}return a?o:-o-1}function Rf(r,t,e,o,n){return Kb(r,t,e,o,n,0)}function Df(r,t,e,o,n,s){return Kb(r,t,e,o,n,0,!1,s,!0)}function Ff(r,t,e,o,n,s){return Kb(r,t,e,o,n,s,!0)}function Kb(r,t,e,o,n,s,a=!1,i=!1,p=!1){let u=[];for(let g=0;g<t.length;g++)t[g]>n&&u.push({score:t[g],boxIndex:g,suppressBeginIndex:0});u.sort(CS);let c=s>0?-.5/s:0,l=[],m=[];for(;l.length<e&&u.length>0;){let g=u.pop(),{score:x,boxIndex:b,suppressBeginIndex:w}=g;if(x<n)break;let I=!1;for(let N=l.length-1;N>=w;--N){let E=DV(r,b,l[N]);if(E>=o){I=!0;break}if(g.score=g.score*FV(o,c,E),g.score<=n)break}g.suppressBeginIndex=l.length,I||(g.score===x?(l.push(b),m.push(g.score)):g.score>n&&IS(u,g,CS))}let f=l.length,d=e-f;i&&d>0&&(l.push(...new Array(d).fill(0)),m.push(...new Array(d).fill(0)));let h={selectedIndices:l};return a&&(h.selectedScores=m),p&&(h.validOutputs=f),h}function DV(r,t,e){let o=r.subarray(t*4,t*4+4),n=r.subarray(e*4,e*4+4),s=Math.min(o[0],o[2]),a=Math.min(o[1],o[3]),i=Math.max(o[0],o[2]),p=Math.max(o[1],o[3]),u=Math.min(n[0],n[2]),c=Math.min(n[1],n[3]),l=Math.max(n[0],n[2]),m=Math.max(n[1],n[3]),f=(i-s)*(p-a),d=(l-u)*(m-c);if(f<=0||d<=0)return 0;let h=Math.max(s,u),g=Math.max(a,c),x=Math.min(i,l),b=Math.min(p,m),w=Math.max(x-h,0)*Math.max(b-g,0);return w/(f+d-w)}function FV(r,t,e){let o=Math.exp(t*e*e);return e<=r?o:0}function CS(r,t){return r.score-t.score||r.score===t.score&&t.boxIndex-r.boxIndex}async function OV(r,t,e,o=.5,n=Number.NEGATIVE_INFINITY){let s=S(r,"boxes","nonMaxSuppressionAsync"),a=S(t,"scores","nonMaxSuppressionAsync"),i=oo(s,a,e,o,n);e=i.maxOutputSize,o=i.iouThreshold,n=i.scoreThreshold;let p=await Promise.all([s.data(),a.data()]),u=p[0],c=p[1],{selectedIndices:l}=Rf(u,c,e,o,n);return s!==r&&s.dispose(),a!==t&&a.dispose(),Xe(l,"int32")}var SS=OV;function PV(r,t,e,o=.5,n=Number.NEGATIVE_INFINITY,s=0){let a=S(r,"boxes","nonMaxSuppression"),i=S(t,"scores","nonMaxSuppression"),p=oo(a,i,e,o,n,s);e=p.maxOutputSize,o=p.iouThreshold,n=p.scoreThreshold,s=p.softNmsSigma;let u={boxes:a,scores:i},c={maxOutputSize:e,iouThreshold:o,scoreThreshold:n,softNmsSigma:s},l=k.runKernel(_n,u,c);return{selectedIndices:l[0],selectedScores:l[1]}}var vS=T({nonMaxSuppressionWithScore_:PV});async function MV(r,t,e,o=.5,n=Number.NEGATIVE_INFINITY,s=0){let a=S(r,"boxes","nonMaxSuppressionAsync"),i=S(t,"scores","nonMaxSuppressionAsync"),p=oo(a,i,e,o,n,s);e=p.maxOutputSize,o=p.iouThreshold,n=p.scoreThreshold,s=p.softNmsSigma;let u=await Promise.all([a.data(),i.data()]),c=u[0],l=u[1],{selectedIndices:m,selectedScores:f}=Ff(c,l,e,o,n,s);return a!==r&&a.dispose(),i!==t&&i.dispose(),{selectedIndices:Xe(m,"int32"),selectedScores:Xe(f)}}var TS=MV;function LV(r,t,e,o=.5,n=Number.NEGATIVE_INFINITY,s=!1){let a=S(r,"boxes","nonMaxSuppression"),i=S(t,"scores","nonMaxSuppression"),p=oo(a,i,e,o,n,null),u=p.maxOutputSize,c=p.iouThreshold,l=p.scoreThreshold,m={boxes:a,scores:i},f={maxOutputSize:u,iouThreshold:c,scoreThreshold:l,padToMaxOutputSize:s},d=k.runKernel(kn,m,f);return{selectedIndices:d[0],validOutputs:d[1]}}var NS=T({nonMaxSuppressionPadded_:LV});async function BV(r,t,e,o=.5,n=Number.NEGATIVE_INFINITY,s=!1){let a=S(r,"boxes","nonMaxSuppressionAsync"),i=S(t,"scores","nonMaxSuppressionAsync"),p=oo(a,i,e,o,n,null),u=p.maxOutputSize,c=p.iouThreshold,l=p.scoreThreshold,[m,f]=await Promise.all([a.data(),i.data()]),{selectedIndices:d,validOutputs:h}=Df(m,f,u,c,l,s);return a!==r&&a.dispose(),i!==t&&i.dispose(),{selectedIndices:Xe(d,"int32"),validOutputs:dt(h,"int32")}}var kS=BV;function VV(r,t,e=!1,o=!1){let n=S(r,"images","resizeBilinear");_(n.rank===3||n.rank===4,()=>`Error in resizeBilinear: x must be rank 3 or 4, but got rank ${n.rank}.`),_(t.length===2,()=>`Error in resizeBilinear: new shape must 2D, but got shape ${t}.`),_(o===!1||e===!1,()=>"Error in resizeBilinear: If halfPixelCenters is true, alignCorners must be false.");let s=n,a=!1;n.rank===3&&(a=!0,s=B(n,[1,n.shape[0],n.shape[1],n.shape[2]]));let[]=t,i={images:s},p={alignCorners:e,halfPixelCenters:o,size:t},u=k.runKernel(On,i,p);return a?B(u,[u.shape[1],u.shape[2],u.shape[3]]):u}var Of=T({resizeBilinear_:VV});function WV(r,t,e=!1,o=!1){let n=S(r,"images","resizeNearestNeighbor");_(n.rank===3||n.rank===4,()=>`Error in resizeNearestNeighbor: x must be rank 3 or 4, but got rank ${n.rank}.`),_(t.length===2,()=>`Error in resizeNearestNeighbor: new shape must 2D, but got shape ${t}.`),_(n.dtype==="float32"||n.dtype==="int32",()=>"`images` must have `int32` or `float32` as dtype"),_(o===!1||e===!1,()=>"Error in resizeNearestNeighbor: If halfPixelCenters is true, alignCorners must be false.");let s=n,a=!1;n.rank===3&&(a=!0,s=B(n,[1,n.shape[0],n.shape[1],n.shape[2]]));let[]=t,i={images:s},p={alignCorners:e,halfPixelCenters:o,size:t},u=k.runKernel(Fn,i,p);return a?B(u,[u.shape[1],u.shape[2],u.shape[3]]):u}var Pf=T({resizeNearestNeighbor_:WV});function zV(r,t="binary",e=!1,o=.5){let n=S(r,"image","threshold"),s=.2989,a=.587,i=.114,p=n.shape[0]*n.shape[1],u=et(Xe([o]),255),c,l,m,f;if(_(n.rank===3,()=>`Error in threshold: image must be rank 3,but got rank ${n.rank}.`),_(n.shape[2]===3||n.shape[2]===1,()=>`Error in threshold: image color channel must be equal to 3 or 1but got ${n.shape[2]}.`),_(n.dtype==="int32"||n.dtype==="float32",()=>`Error in dtype: image dtype must be int32 or float32,but got dtype ${n.dtype}.`),_(t==="otsu"||t==="binary",()=>`Method must be binary or otsu, but was ${t}`),n.shape[2]===3){[c,l,m]=ro(n,[1,1,1],-1);let g=et(c,s),x=et(l,a),b=et(m,i);f=lt(lt(g,x),b)}else f=r;if(t==="otsu"){let g=Zc(Ct(vu(f),"int32"),We([]),256);u=GV(g,p)}let d=e?ia(f,u):es(f,u);return Ct(et(d,255),"int32")}function GV(r,t){let e=Xe([-1]),o=Xe([0]),n=Xe([0]),s,a,i,p,u,c;for(let l=0;l<r.size-1;l++){s=$t(r,0,l+1),a=$t(r,l+1),u=Ot(Wt(s),t),c=Ot(Wt(a),t);let m=Wt(et(s,ua(0,s.size)));i=Ot(m,Wt(s));let f=$o(a.shape,s.size),d=lt(ua(0,a.size),f),h=et(a,d);p=Ot(Wt(h),Wt(a));let g=ht(i,p),x=ht(i,p),b=et(u,c);n=et(et(b,g),x);let w=es(n,o);o=Tr(w,n,o),e=Tr(w,Xe([l]),e)}return e}var _S=T({threshold_:zV});function UV(r,t,e="nearest",o="constant",n=0,s){let a=S(r,"image","transform","float32"),i=S(t,"transforms","transform","float32");_(a.rank===4,()=>`Error in transform: image must be rank 4,but got rank ${a.rank}.`),_(i.rank===2&&(i.shape[0]===a.shape[0]||i.shape[0]===1)&&i.shape[1]===8,()=>"Error in transform: Input transform should be batch x 8 or 1 x 8"),_(s==null||s.length===2,()=>`Error in transform: outputShape must be [height, width] or null, but got ${s}.`);let p={image:a,transforms:i},u={interpolation:e,fillMode:o,fillValue:n,outputShape:s};return k.runKernel(Xn,p,u)}var ES=T({transform_:UV});function HV(r,t,e){_(t%1===0,()=>`bandPart(): numLower must be an integer, got ${t}.`),_(e%1===0,()=>`bandPart(): numUpper must be an integer, got ${e}.`);let o=S(r,"a","bandPart");_(o.rank>=2,()=>`bandPart(): Rank must be at least 2, got ${o.rank}.`);let n=o.shape,[s,a]=o.shape.slice(-2);if(!(t<=s))throw new Error(`bandPart(): numLower (${t}) must not be greater than the number of rows (${s}).`);if(!(e<=a))throw new Error(`bandPart(): numUpper (${e}) must not be greater than the number of columns (${a}).`);t<0&&(t=s),e<0&&(e=a);let i=B(ua(0,s,1,"int32"),[-1,1]),p=ua(0,a,1,"int32"),u=ht(i,p),c=rs(ia(u,dt(+t,"int32")),uu(u,dt(-e,"int32"))),l=xr([s,a],o.dtype);return B(Ve(cr(B(o,[-1,s,a])).map(m=>Tr(c,m,l))),n)}var $S=T({bandPart_:HV});function qV(r){let t;if(Array.isArray(r)){t=!1,_(r!=null&&r.length>0,()=>"Gram-Schmidt process: input must not be null, undefined, or empty");let n=r[0].shape[0];for(let s=1;s<r.length;++s)_(r[s].shape[0]===n,()=>`Gram-Schmidt: Non-unique lengths found in the input vectors: (${r[s].shape[0]} vs. ${n})`)}else t=!0,r=ro(r,r.shape[0],0).map(n=>la(n,[0]));_(r.length<=r[0].shape[0],()=>`Gram-Schmidt: Number of vectors (${r.length}) exceeds number of dimensions (${r[0].shape[0]}).`);let e=[],o=r;for(let n=0;n<r.length;++n)e.push(k.tidy(()=>{let s=o[n];if(n>0)for(let a=0;a<n;++a){let i=et(Wt(et(e[a],s)),e[a]);s=ht(s,i)}return Ot(s,ts(s,"euclidean"))}));return t?Ve(e,0):e}var AS=T({gramSchmidt_:qV});function KV(r,t=!1){if(_(r.rank>=2,()=>`qr() requires input tensor to have a rank >= 2, but got rank ${r.rank}`),r.rank===2)return RS(r,t);{let e=r.shape.slice(0,r.shape.length-2).reduce((p,u)=>p*u),o=cr(B(r,[e,r.shape[r.shape.length-2],r.shape[r.shape.length-1]]),0),n=[],s=[];o.forEach(p=>{let[u,c]=RS(p,t);n.push(u),s.push(c)});let a=B(Ve(n,0),r.shape),i=B(Ve(s,0),r.shape);return[a,i]}}function RS(r,t=!1){return k.tidy(()=>{_(r.shape.length===2,()=>`qr2d() requires a 2D Tensor, but got a ${r.shape.length}D Tensor.`);let e=r.shape[0],o=r.shape[1],n=hl(e),s=dr(r),a=ma([[1]],[1,1]),i=dr(a),p=e>=o?o:e;for(let u=0;u<p;++u){let c=s,l=i,m=n;[i,s,n]=k.tidy(()=>{let f=$t(s,[u,u],[e-u,1]),d=ts(f),h=$t(s,[u,u],[1,1]),g=Tr(es(h,0),ma([[-1]]),ma([[1]])),x=ht(h,et(g,d)),b=Ot(f,x);b.shape[0]===1?i=dr(a):i=oe([a,$t(b,[1,0],[b.shape[0]-1,b.shape[1]])],0);let w=Be(Ot(Lt(g,x),d)),I=$t(s,[u,0],[e-u,o]),N=et(w,i),E=fa(i);if(u===0)s=ht(I,Lt(N,Lt(E,I)));else{let F=ht(I,Lt(N,Lt(E,I)));s=oe([$t(s,[0,0],[u,o]),F],0)}let $=fa(N),A=$t(n,[0,u],[e,n.shape[1]-u]);if(u===0)n=ht(A,Lt(Lt(A,i),$));else{let F=ht(A,Lt(Lt(A,i),$));n=oe([$t(n,[0,0],[e,u]),F],1)}return[i,s,n]}),Te([c,l,m])}return!t&&e>o&&(n=$t(n,[0,0],[e,o]),s=$t(s,[0,0],[o,o])),[n,s]})}var DS=T({qr_:KV});var he;(function(r){r[r.NONE=0]="NONE",r[r.MEAN=1]="MEAN",r[r.SUM=2]="SUM",r[r.SUM_BY_NONZERO_WEIGHTS=3]="SUM_BY_NONZERO_WEIGHTS"})(he||(he={}));function jV(r,t,e=he.SUM_BY_NONZERO_WEIGHTS){let o=S(r,"losses","computeWeightedLoss"),n=null;t!=null&&(n=S(t,"weights","computeWeightedLoss"));let s=n==null?o:et(o,n);if(e===he.NONE)return s;if(e===he.SUM)return Wt(s);if(e===he.MEAN){if(n==null)return os(s);{let a=o.size/n.size,i=Ot(Wt(s),Wt(n));return a>1?Ot(i,dt(a)):i}}if(e===he.SUM_BY_NONZERO_WEIGHTS){if(n==null)return Ot(Wt(s),dt(o.size));{let a=et(n,Do(o.shape)),i=Ct(Wt(yu(a,dt(0))),"float32");return Ot(Wt(s),i)}}throw Error(`Unknown reduction: ${e}`)}var Ye=T({computeWeightedLoss_:jV});function XV(r,t,e,o=he.SUM_BY_NONZERO_WEIGHTS){let n=S(r,"labels","absoluteDifference"),s=S(t,"predictions","absoluteDifference"),a=null;e!=null&&(a=S(e,"weights","absoluteDifference")),ae(n.shape,s.shape,"Error in absoluteDifference: ");let i=ke(ht(n,s));return Ye(i,a,o)}var FS=T({absoluteDifference_:XV});function YV(r,t,e,o,n=he.SUM_BY_NONZERO_WEIGHTS){let s=S(r,"labels","cosineDistance"),a=S(t,"predictions","cosineDistance"),i=null;o!=null&&(i=S(o,"weights","cosineDistance")),ae(s.shape,a.shape,"Error in cosineDistance: ");let p=dt(1),u=ht(p,Wt(et(s,a),e,!0));return Ye(u,i,n)}var OS=T({cosineDistance_:YV});function QV(r,t,e,o=he.SUM_BY_NONZERO_WEIGHTS){let n=S(r,"labels","hingeLoss"),s=S(t,"predictions","hingeLoss"),a=null;e!=null&&(a=S(e,"weights","hingeLoss")),ae(n.shape,s.shape,"Error in hingeLoss: ");let i=dt(1);n=ht(et(dt(2),n),i);let p=Fo(ht(i,et(n,s)));return Ye(p,a,o)}var PS=T({hingeLoss_:QV});function ZV(r,t,e,o=1,n=he.SUM_BY_NONZERO_WEIGHTS){let s=S(r,"labels","huberLoss"),a=S(t,"predictions","huberLoss"),i=null;e!=null&&(i=S(e,"weights","huberLoss")),ae(s.shape,a.shape,"Error in huberLoss: ");let p=dt(o),u=ke(ht(a,s)),c=xu(u,p),l=ht(u,c),m=lt(et(dt(.5),_e(c)),et(p,l));return Ye(m,i,n)}var MS=T({huberLoss_:ZV});function JV(r,t,e,o=1e-7,n=he.SUM_BY_NONZERO_WEIGHTS){let s=S(r,"labels","logLoss"),a=S(t,"predictions","logLoss"),i=null;e!=null&&(i=S(e,"weights","logLoss")),ae(s.shape,a.shape,"Error in logLoss: ");let p=dt(1),u=dt(o),c=Be(et(s,eo(lt(a,u)))),l=et(ht(p,s),eo(lt(ht(p,a),u))),m=ht(c,l);return Ye(m,i,n)}var LS=T({logLoss_:JV});function tW(r,t,e,o=he.SUM_BY_NONZERO_WEIGHTS){let n=S(r,"labels","meanSquaredError"),s=S(t,"predictions","meanSquaredError"),a=null;e!=null&&(a=S(e,"weights","meanSquaredError")),ae(n.shape,s.shape,"Error in meanSquaredError: ");let i=Nu(n,s);return Ye(i,a,o)}var BS=T({meanSquaredError_:tW});function eW(r,t){let e=S(r,"labels","sigmoidCrossEntropyWithLogits"),o=S(t,"logits","sigmoidCrossEntropyWithLogits");ae(e.shape,o.shape,"Error in sigmoidCrossEntropyWithLogits: ");let n=Fo(o),s=et(o,e),a=cu(gr(Be(ke(o))));return lt(ht(n,s),a)}function rW(r,t,e,o=0,n=he.SUM_BY_NONZERO_WEIGHTS){let s=S(r,"multiClassLabels","sigmoidCrossEntropy"),a=S(t,"logits","sigmoidCrossEntropy"),i=null;if(e!=null&&(i=S(e,"weights","sigmoidCrossEntropy")),ae(s.shape,a.shape,"Error in sigmoidCrossEntropy: "),o>0){let u=dt(o),c=dt(1),l=dt(.5);s=lt(et(s,ht(c,u)),et(l,u))}let p=eW(s,a);return Ye(p,i,n)}var VS=T({sigmoidCrossEntropy_:rW});function oW(r,t,e=-1){if(e===-1&&(e=t.rank-1),e!==t.rank-1)throw Error(`Softmax cross entropy along a non-last dimension is not yet supported. Labels / logits was rank ${t.rank} and dim was ${e}`);return er((n,s,a)=>{let p=mu(s,[e],!0),u=ht(Ct(s,"float32"),p);a([n,u]);let c=Be(et(u,n));return{value:Wt(c,[e]),gradFunc:(f,d)=>{let[h,g]=d,x=sa(f.shape,[e]);return[et(B(f,x),ht(Ct(h,"float32"),gr(g))),et(B(f,x),ht(gr(g),Ct(h,"float32")))]}}})(r,t)}function nW(r,t,e,o=0,n=he.SUM_BY_NONZERO_WEIGHTS){let s=S(r,"onehotLabels","softmaxCrossEntropy"),a=S(t,"logits","softmaxCrossEntropy"),i=null;if(e!=null&&(i=S(e,"weights","softmaxCrossEntropy")),ae(s.shape,a.shape,"Error in softmaxCrossEntropy: "),o>0){let u=dt(o),c=dt(1),l=dt(s.shape[1]);s=lt(et(s,ht(c,u)),Ot(u,l))}let p=oW(s,a);return Ye(p,i,n)}var WS=T({softmaxCrossEntropy_:nW});function sW(r,t,e,o){let n=S(r,"indices","sparseFillEmptyRows","int32"),s=S(t,"values","sparseFillEmptyRows"),a=S(e,"denseShape","sparseFillEmptyRows","int32"),i=S(o,"defaultValue","sparseFillEmptyRows",s.dtype);if(n.rank!==2)throw new Error(`Indices should be Tensor2D but received shape
        ${n.shape}`);if(s.rank!==1)throw new Error(`Values should be Tensor1D but received shape ${s.shape}`);if(a.rank!==1)throw new Error(`Dense shape should be Tensor1D but received shape ${a.shape}`);if(i.rank!==0)throw new Error(`Default value should be a scalar but received shape ${i.shape}`);let p={indices:n,values:s,denseShape:a,defaultValue:i},u=k.runKernel(Ks,p);return{outputIndices:u[0],outputValues:u[1],emptyRowIndicator:u[2],reverseIndexMap:u[3]}}var zS=T({sparseFillEmptyRows_:sW});function aW(r,t,e){let o=S(r,"inputIndices","sparseReshape","int32"),n=S(t,"inputShape","sparseReshape","int32"),s=S(e,"newShape","sparseReshape","int32");if(o.rank!==2)throw new Error(`Input indices should be Tensor2D but received shape
        ${o.shape}`);if(n.rank!==1)throw new Error(`Input shape should be Tensor1D but received shape ${n.shape}`);if(s.rank!==1)throw new Error(`New shape should be Tensor1D but received shape ${s.shape}`);let a={inputIndices:o,inputShape:n,newShape:s},i=k.runKernel(Un,a);return{outputIndices:i[0],outputShape:i[1]}}var GS=T({sparseReshape_:aW});function iW(r,t,e){let o=S(r,"data","sparseSegmentMean"),n=S(t,"indices","sparseSegmentMean","int32"),s=S(e,"segmentIds","sparseSegmentMean","int32");if(o.rank<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(n.rank!==1)throw new Error(`Indices should be Tensor1D but received shape
          ${n.shape}`);if(s.rank!==1)throw new Error(`Segment ids should be Tensor1D but received shape
          ${s.shape}`);let a={data:o,indices:n,segmentIds:s};return k.runKernel(js,a)}var US=T({sparseSegmentMean_:iW});function uW(r,t,e){let o=S(r,"data","sparseSegmentSum"),n=S(t,"indices","sparseSegmentSum","int32"),s=S(e,"segmentIds","sparseSegmentSum","int32");if(o.rank<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(n.rank!==1)throw new Error(`Indices should be Tensor1D but received shape
         ${n.shape}`);if(s.rank!==1)throw new Error(`Segment ids should be Tensor1D but received shape
         ${s.shape}`);let a={data:o,indices:n,segmentIds:s};return k.runKernel(Xs,a)}var HS=T({sparseSegmentSum_:uW});function pW(r,t,e,o,n,s,a,i){let p=S(r,"data","stringNGrams","string");if(p.dtype!=="string")throw new Error("Data must be of datatype string");if(p.shape.length!==1)throw new Error(`Data must be a vector, saw: ${p.shape}`);let u=S(t,"dataSplits","stringNGrams");if(u.dtype!=="int32")throw new Error("Data splits must be of datatype int32");let c={separator:e,nGramWidths:o,leftPad:n,rightPad:s,padWidth:a,preserveShortSequences:i},l={data:p,dataSplits:u},m=k.runKernel(Ys,l,c);return{nGrams:m[0],nGramsSplits:m[1]}}var qS=T({stringNGrams_:pW});function cW(r,t,e=!0){let o=S(r,"input","stringSplit","string"),n=S(t,"delimiter","stringSplit","string");if(o.rank!==1)throw new Error(`Input should be Tensor1D but received shape ${o.shape}`);if(n.rank!==0)throw new Error(`Delimiter should be a scalar but received shape ${n.shape}`);let s={skipEmpty:e},a={input:o,delimiter:n},i=k.runKernel(Qs,a,s);return{indices:i[0],values:i[1],shape:i[2]}}var KS=T({stringSplit_:cW});function lW(r,t){let e=S(r,"input","stringToHashBucketFast","string"),o={numBuckets:t};if(t<=0)throw new Error("Number of buckets must be at least 1");let n={input:e};return k.runKernel(Zs,n,o)}var jS=T({stringToHashBucketFast_:lW});var XS={fft:pa,ifft:ss,rfft:ca,irfft:Tu},Mf={hammingWindow:dS,hannWindow:$f,frame:Af,stft:hS},YS={flipLeftRight:xS,grayscaleToRGB:yS,resizeNearestNeighbor:Pf,resizeBilinear:Of,rotateWithOffset:bS,cropAndResize:gS,nonMaxSuppression:wS,nonMaxSuppressionAsync:SS,nonMaxSuppressionWithScore:vS,nonMaxSuppressionWithScoreAsync:TS,nonMaxSuppressionPadded:NS,nonMaxSuppressionPaddedAsync:kS,threshold:_S,transform:ES},QS={bandPart:$S,gramSchmidt:AS,qr:DS},ZS={absoluteDifference:FS,computeWeightedLoss:Ye,cosineDistance:OS,hingeLoss:PS,huberLoss:MS,logLoss:LS,meanSquaredError:BS,sigmoidCrossEntropy:VS,softmaxCrossEntropy:WS},JS={sparseFillEmptyRows:zS,sparseReshape:GS,sparseSegmentMean:US,sparseSegmentSum:HS},tv={stringNGrams:qS,stringSplit:KS,stringToHashBucketFast:jS};R().prototype.abs=function(){return this.throwIfDisposed(),ke(this)};R().prototype.acos=function(){return this.throwIfDisposed(),Wc(this)};R().prototype.acosh=function(){return this.throwIfDisposed(),zc(this)};R().prototype.add=function(r){return this.throwIfDisposed(),lt(this,r)};R().prototype.all=function(r,t){return this.throwIfDisposed(),Gc(this,r,t)};R().prototype.any=function(r,t){return this.throwIfDisposed(),Uc(this,r,t)};R().prototype.argMax=function(r){return this.throwIfDisposed(),Hc(this,r)};R().prototype.argMin=function(r){return this.throwIfDisposed(),qc(this,r)};R().prototype.asScalar=function(){return this.throwIfDisposed(),_(this.size===1,()=>"The array must have only 1 element."),B(this,[])};R().prototype.asType=function(r){return this.throwIfDisposed(),Ct(this,r)};R().prototype.as1D=function(){return this.throwIfDisposed(),B(this,[this.size])};R().prototype.as2D=function(r,t){return this.throwIfDisposed(),B(this,[r,t])};R().prototype.as3D=function(r,t,e){return this.throwIfDisposed(),B(this,[r,t,e])};R().prototype.as4D=function(r,t,e,o){return this.throwIfDisposed(),B(this,[r,t,e,o])};R().prototype.as5D=function(r,t,e,o,n){return this.throwIfDisposed(),B(this,[r,t,e,o,n])};R().prototype.asin=function(){return this.throwIfDisposed(),Kc(this)};R().prototype.asinh=function(){return this.throwIfDisposed(),jc(this)};R().prototype.atan=function(){return this.throwIfDisposed(),Xc(this)};R().prototype.atan2=function(r){return this.throwIfDisposed(),Yc(this,r)};R().prototype.atanh=function(){return this.throwIfDisposed(),Qc(this)};R().prototype.avgPool=function(r,t,e,o){return this.throwIfDisposed(),eu(this,r,t,e,o)};R().prototype.batchToSpaceND=function(r,t){return this.throwIfDisposed(),ru(this,r,t)};R().prototype.batchNorm=function(r,t,e,o,n){return this.throwIfDisposed(),_o(this,r,t,e,o,n)};R().prototype.broadcastTo=function(r){return this.throwIfDisposed(),Eo(this,r)};R().prototype.cast=function(r){return this.throwIfDisposed(),Ct(this,r)};R().prototype.ceil=function(){return this.throwIfDisposed(),Jc(this)};R().prototype.clipByValue=function(r,t){return this.throwIfDisposed(),tl(this,r,t)};R().prototype.concat=function(r,t){return this.throwIfDisposed(),r instanceof Ut&&(r=[r]),oe([this,...r],t)};R().prototype.conv1d=function(r,t,e,o,n,s){return this.throwIfDisposed(),rl(this,r,t,e,o,n,s)};R().prototype.conv2dTranspose=function(r,t,e,o,n){return this.throwIfDisposed(),ol(this,r,t,e,o,n)};R().prototype.conv2d=function(r,t,e,o,n,s){return this.throwIfDisposed(),Ao(this,r,t,e,o,n,s)};R().prototype.cos=function(){return this.throwIfDisposed(),nl(this)};R().prototype.cosh=function(){return this.throwIfDisposed(),sl(this)};R().prototype.cumprod=function(r,t,e){return this.throwIfDisposed(),al(this,r,t,e)};R().prototype.cumsum=function(r,t,e){return this.throwIfDisposed(),il(this,r,t,e)};R().prototype.depthToSpace=function(r,t){return this.throwIfDisposed(),ul(this,r,t)};R().prototype.depthwiseConv2d=function(r,t,e,o,n,s){return this.throwIfDisposed(),na(this,r,t,e,o,n,s)};R().prototype.dilation2d=function(r,t,e,o,n){return this.throwIfDisposed(),pl(this,r,t,e,o,n)};R().prototype.divNoNan=function(r){return this.throwIfDisposed(),cl(this,r)};R().prototype.div=function(r){return this.throwIfDisposed(),Ot(this,r)};R().prototype.dot=function(r){return this.throwIfDisposed(),ll(this,r)};R().prototype.elu=function(){return this.throwIfDisposed(),su(this)};R().prototype.equal=function(r){return this.throwIfDisposed(),nu(this,r)};R().prototype.erf=function(){return this.throwIfDisposed(),ml(this)};R().prototype.euclideanNorm=function(r,t){return this.throwIfDisposed(),fl(this,r,t)};R().prototype.exp=function(){return this.throwIfDisposed(),gr(this)};R().prototype.expandDims=function(r){return this.throwIfDisposed(),Nr(this,r)};R().prototype.expm1=function(){return this.throwIfDisposed(),dl(this)};R().prototype.fft=function(){return this.throwIfDisposed(),pa(this)};R().prototype.flatten=function(){return this.throwIfDisposed(),B(this,[this.size])};R().prototype.floor=function(){return this.throwIfDisposed(),au(this)};R().prototype.floorDiv=function(r){return this.throwIfDisposed(),ou(this,r)};R().prototype.gather=function(r,t){return this.throwIfDisposed(),iu(this,r,t)};R().prototype.greaterEqual=function(r){return this.throwIfDisposed(),uu(this,r)};R().prototype.greater=function(r){return this.throwIfDisposed(),es(this,r)};R().prototype.ifft=function(){return this.throwIfDisposed(),ss(this)};R().prototype.irfft=function(){return this.throwIfDisposed(),Tu(this)};R().prototype.isFinite=function(){return this.throwIfDisposed(),gl(this)};R().prototype.isInf=function(){return this.throwIfDisposed(),xl(this)};R().prototype.isNaN=function(){return this.throwIfDisposed(),yl(this)};R().prototype.leakyRelu=function(r){return this.throwIfDisposed(),pu(this,r)};R().prototype.lessEqual=function(r){return this.throwIfDisposed(),ia(this,r)};R().prototype.less=function(r){return this.throwIfDisposed(),bl(this,r)};R().prototype.localResponseNormalization=function(r,t,e,o){return this.throwIfDisposed(),wl(this,r,t,e,o)};R().prototype.logSigmoid=function(){return this.throwIfDisposed(),Il(this)};R().prototype.logSoftmax=function(r){return this.throwIfDisposed(),Cl(this,r)};R().prototype.logSumExp=function(r,t){return this.throwIfDisposed(),mu(this,r,t)};R().prototype.log=function(){return this.throwIfDisposed(),eo(this)};R().prototype.log1p=function(){return this.throwIfDisposed(),cu(this)};R().prototype.logicalAnd=function(r){return this.throwIfDisposed(),rs(this,r)};R().prototype.logicalNot=function(){return this.throwIfDisposed(),fu(this)};R().prototype.logicalOr=function(r){return this.throwIfDisposed(),du(this,r)};R().prototype.logicalXor=function(r){return this.throwIfDisposed(),Sl(this,r)};R().prototype.matMul=function(r,t,e){return this.throwIfDisposed(),Lt(this,r,t,e)};R().prototype.maxPool=function(r,t,e,o){return this.throwIfDisposed(),hu(this,r,t,e,o)};R().prototype.max=function(r,t){return this.throwIfDisposed(),Vr(this,r,t)};R().prototype.maximum=function(r){return this.throwIfDisposed(),gu(this,r)};R().prototype.mean=function(r,t){return this.throwIfDisposed(),os(this,r,t)};R().prototype.min=function(r,t){return this.throwIfDisposed(),Ya(this,r,t)};R().prototype.minimum=function(r){return this.throwIfDisposed(),xu(this,r)};R().prototype.mirrorPad=function(r,t){return this.throwIfDisposed(),vl(this,r,t)};R().prototype.mod=function(r){return this.throwIfDisposed(),Tl(this,r)};R().prototype.mul=function(r){return this.throwIfDisposed(),et(this,r)};R().prototype.neg=function(){return this.throwIfDisposed(),Be(this)};R().prototype.norm=function(r,t,e){return this.throwIfDisposed(),ts(this,r,t,e)};R().prototype.notEqual=function(r){return this.throwIfDisposed(),yu(this,r)};R().prototype.oneHot=function(r,t=1,e=0){return this.throwIfDisposed(),Qa(this,r,t,e)};R().prototype.onesLike=function(){return this.throwIfDisposed(),Nl(this)};R().prototype.pad=function(r,t){return this.throwIfDisposed(),Wr(this,r,t)};R().prototype.pool=function(r,t,e,o,n,s){return this.throwIfDisposed(),kl(this,r,t,e,o,n,s)};R().prototype.pow=function(r){return this.throwIfDisposed(),to(this,r)};R().prototype.prelu=function(r){return this.throwIfDisposed(),wu(this,r)};R().prototype.prod=function(r,t){return this.throwIfDisposed(),El(this,r,t)};R().prototype.reciprocal=function(){return this.throwIfDisposed(),Rl(this)};R().prototype.relu=function(){return this.throwIfDisposed(),Fo(this)};R().prototype.relu6=function(){return this.throwIfDisposed(),Su(this)};R().prototype.reshapeAs=function(r){return this.throwIfDisposed(),B(this,r.shape)};R().prototype.reshape=function(r){return this.throwIfDisposed(),B(this,r)};R().prototype.resizeBilinear=function(r,t,e){return this.throwIfDisposed(),Of(this,r,t,e)};R().prototype.resizeNearestNeighbor=function(r,t,e){return this.throwIfDisposed(),Pf(this,r,t,e)};R().prototype.reverse=function(r){return this.throwIfDisposed(),pr(this,r)};R().prototype.rfft=function(){return this.throwIfDisposed(),ca(this)};R().prototype.round=function(){return this.throwIfDisposed(),vu(this)};R().prototype.rsqrt=function(){return this.throwIfDisposed(),Dl(this)};R().prototype.selu=function(){return this.throwIfDisposed(),Fl(this)};R().prototype.separableConv2d=function(r,t,e,o,n,s){return this.throwIfDisposed(),Ol(this,r,t,e,o,n,s)};R().prototype.sigmoid=function(){return this.throwIfDisposed(),Br(this)};R().prototype.sign=function(){return this.throwIfDisposed(),Pl(this)};R().prototype.sin=function(){return this.throwIfDisposed(),Ml(this)};R().prototype.sinh=function(){return this.throwIfDisposed(),Ll(this)};R().prototype.slice=function(r,t){return this.throwIfDisposed(),$t(this,r,t)};R().prototype.softmax=function(r){return this.throwIfDisposed(),Bl(this,r)};R().prototype.softplus=function(){return this.throwIfDisposed(),lu(this)};R().prototype.spaceToBatchND=function(r,t){return this.throwIfDisposed(),bu(this,r,t)};R().prototype.split=function(r,t){return this.throwIfDisposed(),ro(this,r,t)};R().prototype.sqrt=function(){return this.throwIfDisposed(),je(this)};R().prototype.square=function(){return this.throwIfDisposed(),_e(this)};R().prototype.squaredDifference=function(r){return this.throwIfDisposed(),Nu(this,r)};R().prototype.squeeze=function(r){return this.throwIfDisposed(),la(this,r)};R().prototype.stack=function(r,t){this.throwIfDisposed();let e=r instanceof Ut?[this,r]:[this,...r];return Ve(e,t)};R().prototype.step=function(r){return this.throwIfDisposed(),ku(this,r)};R().prototype.stridedSlice=function(r,t,e,o,n,s,a,i){return this.throwIfDisposed(),Vl(this,r,t,e,o,n,s,a,i)};R().prototype.sub=function(r){return this.throwIfDisposed(),ht(this,r)};R().prototype.sum=function(r,t){return this.throwIfDisposed(),Wt(this,r,t)};R().prototype.tan=function(){return this.throwIfDisposed(),Wl(this)};R().prototype.tanh=function(){return this.throwIfDisposed(),Xa(this)};R().prototype.tile=function(r){return this.throwIfDisposed(),Ro(this,r)};R().prototype.toBool=function(){return this.throwIfDisposed(),Ct(this,"bool")};R().prototype.toFloat=function(){return this.throwIfDisposed(),Ct(this,"float32")};R().prototype.toInt=function(){return this.throwIfDisposed(),Ct(this,"int32")};R().prototype.topk=function(r,t){return this.throwIfDisposed(),Gl(this,r,t)};R().prototype.transpose=function(r){return this.throwIfDisposed(),fa(this,r)};R().prototype.unique=function(r){return this.throwIfDisposed(),Ul(this,r)};R().prototype.unsortedSegmentSum=function(r,t){return this.throwIfDisposed(),Hl(this,r,t)};R().prototype.unstack=function(r){return this.throwIfDisposed(),cr(this,r)};R().prototype.where=function(r,t){return this.throwIfDisposed(),Tr(r,this,t)};R().prototype.zerosLike=function(){return this.throwIfDisposed(),Ce(this)};var da={};Gt(da,{isBrowser:()=>Xb,isMobile:()=>dW,mockIsMobile:()=>fW});function mW(){return typeof navigator<"u"&&navigator!=null}var jb;function fW(r){jb=r}function dW(r){if(jb!==void 0)return jb;if(r||mW()){if(r||(r=navigator),r.product==="ReactNative")return!0;let t=r.userAgent||r.vendor||(typeof window<"u"?window.opera:"");if(!t){let e=r;return e.userAgentData&&e.userAgentData.mobile}return/(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino/i.test(t)||/1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i.test(t.substr(0,4))}return!1}function Xb(){return typeof window<"u"&&window.document!=null||typeof WorkerGlobalScope<"u"}var _r=P();_r.registerFlag("DEBUG",()=>!1,r=>{r&&console.warn("Debugging mode is ON. The output of every math call will be downloaded to CPU and checked for NaNs. This significantly impacts performance.")});_r.registerFlag("IS_BROWSER",()=>Xb());_r.registerFlag("IS_NODE",()=>typeof process<"u"&&typeof process.versions<"u"&&typeof process.versions.node<"u");_r.registerFlag("IS_CHROME",()=>typeof navigator<"u"&&navigator!=null&&navigator.userAgent!=null&&/Chrome/.test(navigator.userAgent)&&/Google Inc/.test(navigator.vendor));_r.registerFlag("PROD",()=>!1);_r.registerFlag("TENSORLIKE_CHECK_SHAPE_CONSISTENCY",()=>_r.getBool("DEBUG"));_r.registerFlag("DEPRECATION_WARNINGS_ENABLED",()=>!0);_r.registerFlag("IS_TEST",()=>!1);_r.registerFlag("CHECK_COMPUTATION_FOR_ERRORS",()=>!0);_r.registerFlag("WRAP_TO_IMAGEBITMAP",()=>!1);_r.registerFlag("ENGINE_COMPILE_ONLY",()=>!1);_r.registerFlag("CANVAS2D_WILL_READ_FREQUENTLY_FOR_GPU",()=>!1);_r.registerFlag("USE_SETTIMEOUTCUSTOM",()=>!1);var Kl={float32:4,float16:2,int32:4,uint16:2,uint8:1,bool:1,complex64:8};var Lf=4;async function rv(r,t){let e=[],o=[],n=Array.isArray(r)?r.map(a=>a.name):Object.keys(r);for(let a=0;a<n.length;++a){let i=n[a],p=Array.isArray(r)?r[a].tensor:r[i];if(p.dtype!=="float32"&&p.dtype!=="int32"&&p.dtype!=="bool"&&p.dtype!=="string"&&p.dtype!=="complex64")throw new Error(`Unsupported dtype in weight '${i}': ${p.dtype}`);let u={name:i,shape:p.shape,dtype:p.dtype};if(p.dtype==="string"){let c=new Promise(async l=>{let m=await p.bytes(),f=m.reduce((g,x)=>g+x.length,0)+Lf*m.length,d=new Uint8Array(f),h=0;for(let g=0;g<m.length;g++){let x=m[g],b=new Uint8Array(new Uint32Array([x.length]).buffer);d.set(b,h),h+=Lf,d.set(x,h),h+=x.length}l(d)});o.push(c)}else o.push(p.data());t!=null&&(u.group=t),e.push(u)}let s=await Promise.all(o);return{data:hW(s),specs:e}}function Bf(r,t){let e={},o,n=0;for(let s of t){let a=s.name,i=s.dtype,p=s.shape,u=Mt(p),c;if("quantization"in s){let l=s.quantization;if(l.dtype==="uint8"||l.dtype==="uint16"){if(!("min"in l&&"scale"in l))throw new Error(`Weight ${s.name} with quantization ${l.dtype} doesn't have corresponding metadata min and scale.`)}else if(l.dtype==="float16"){if(i!=="float32")throw new Error(`Weight ${s.name} is quantized with ${l.dtype} which only supports weights of type float32 not ${i}.`)}else throw new Error(`Weight ${s.name} has unknown quantization dtype ${l.dtype}. Supported quantization dtypes are: 'uint8', 'uint16', and 'float16'.`);let m=Kl[l.dtype],f=r.slice(n,n+u*m),d=l.dtype==="uint8"?new Uint8Array(f):new Uint16Array(f);if(i==="float32")if(l.dtype==="uint8"||l.dtype==="uint16"){c=new Float32Array(d.length);for(let h=0;h<d.length;h++){let g=d[h];c[h]=g*l.scale+l.min}}else if(l.dtype==="float16")o===void 0&&(o=bW()),c=o(d);else throw new Error(`Unsupported quantization type ${l.dtype} for weight type float32.`);else if(i==="int32"){if(l.dtype!=="uint8"&&l.dtype!=="uint16")throw new Error(`Unsupported quantization type ${l.dtype} for weight type int32.`);c=new Int32Array(d.length);for(let h=0;h<d.length;h++){let g=d[h];c[h]=Math.round(g*l.scale+l.min)}}else throw new Error(`Unsupported dtype in weight '${a}': ${i}`);n+=u*m}else if(i==="string"){let l=Mt(s.shape);c=[];for(let m=0;m<l;m++){let f=new Uint32Array(r.slice(n,n+Lf))[0];n+=Lf;let d=new Uint8Array(r.slice(n,n+f));c.push(d),n+=f}}else{let l=Kl[i],m=r.slice(n,n+u*l);if(i==="float32")c=new Float32Array(m);else if(i==="int32")c=new Int32Array(m);else if(i==="bool")c=new Uint8Array(m);else if(i==="complex64"){c=new Float32Array(m);let f=new Float32Array(c.length/2),d=new Float32Array(c.length/2);for(let x=0;x<f.length;x++)f[x]=c[x*2],d[x]=c[x*2+1];let h=We(f,p,"float32"),g=We(d,p,"float32");e[a]=ir(h,g),h.dispose(),g.dispose()}else throw new Error(`Unsupported dtype in weight '${a}': ${i}`);n+=u*l}i!=="complex64"&&(e[a]=We(c,p,i))}return e}function hW(r){if(r===null)throw new Error(`Invalid input value: ${JSON.stringify(r)}`);let t=0,e=[];r.forEach(s=>{if(t+=s.byteLength,e.push(s.byteLength===s.buffer.byteLength?s:new s.constructor(s)),!(s instanceof Float32Array||s instanceof Int32Array||s instanceof Uint8Array))throw new Error(`Unsupported TypedArray subtype: ${s.constructor.name}`)});let o=new Uint8Array(t),n=0;return e.forEach(s=>{o.set(new Uint8Array(s.buffer),n),n+=s.byteLength}),o.buffer}var Yb=typeof Buffer<"u"&&(typeof Blob>"u"||typeof atob>"u"||typeof btoa>"u");function ev(r){return Yb?Buffer.byteLength(r):new Blob([r]).size}function ov(r){if(Yb)return Buffer.from(r).toString("base64");let t=new Uint8Array(r),e="";for(let o=0,n=t.length;o<n;o++)e+=String.fromCharCode(t[o]);return btoa(e)}function nv(r){if(Yb){let o=Buffer.from(r,"base64");return o.buffer.slice(o.byteOffset,o.byteOffset+o.byteLength)}let t=atob(r),e=new Uint8Array(t.length);for(let o=0;o<t.length;++o)e.set([t.charCodeAt(o)],o);return e.buffer}function $p(r){if(r.length===1)return r[0];let t=0;r.forEach(n=>{t+=n.byteLength});let e=new Uint8Array(t),o=0;return r.forEach(n=>{e.set(new Uint8Array(n),o),o+=n.byteLength}),e.buffer}function Qb(r){for(r=r.trim();r.endsWith("/");)r=r.slice(0,r.length-1);let e=r.split("/");return e[e.length-1]}function Vf(r,t){let e={modelTopology:r.modelTopology,format:r.format,generatedBy:r.generatedBy,convertedBy:r.convertedBy,weightsManifest:t};return r.signature!=null&&(e.signature=r.signature),r.userDefinedMetadata!=null&&(e.userDefinedMetadata=r.userDefinedMetadata),r.modelInitializer!=null&&(e.modelInitializer=r.modelInitializer),r.trainingConfig!=null&&(e.trainingConfig=r.trainingConfig),e}function Zb(r,t,e){let o={modelTopology:r.modelTopology,format:r.format,generatedBy:r.generatedBy,convertedBy:r.convertedBy};if(r.trainingConfig!=null&&(o.trainingConfig=r.trainingConfig),r.weightsManifest!=null){if(!t)throw new Error("modelJSON has weightsManifest but weightSpecs is null");if(!e)throw new Error("modelJSON has weightsManifest but weightData is null");o.weightSpecs=t,o.weightData=e}return r.signature!=null&&(o.signature=r.signature),r.userDefinedMetadata!=null&&(o.userDefinedMetadata=r.userDefinedMetadata),r.modelInitializer!=null&&(o.modelInitializer=r.modelInitializer),o}async function Ap(r,t){let e,o;return r.weightsManifest!=null&&([e,o]=await t(r.weightsManifest)),Zb(r,e,o)}function as(r){if(r.modelTopology instanceof ArrayBuffer)throw new Error("Expected JSON model topology, received ArrayBuffer.");return{dateSaved:new Date,modelTopologyType:"JSON",modelTopologyBytes:r.modelTopology==null?0:ev(JSON.stringify(r.modelTopology)),weightSpecsBytes:r.weightSpecs==null?0:ev(JSON.stringify(r.weightSpecs)),weightDataBytes:r.weightData==null?0:r.weightData.byteLength}}function Wf(r){let t=[];for(let e of r)t.push(...e.weights);return t}function gW(){let r=e=>{let o=e<<13,n=0;for(;(o&8388608)===0;)n-=8388608,o<<=1;return o&=-8388609,n+=947912704,o|n},t=new Uint32Array(2048);t[0]=0;for(let e=1;e<1024;e++)t[e]=r(e);for(let e=1024;e<2048;e++)t[e]=939524096+(e-1024<<13);return t}function xW(){let r=new Uint32Array(64);r[0]=0,r[31]=1199570944,r[32]=2147483648,r[63]=3347054592;for(let t=1;t<31;t++)r[t]=t<<23;for(let t=33;t<63;t++)r[t]=2147483648+(t-32<<23);return r}function yW(){let r=new Uint32Array(64);for(let t=0;t<64;t++)r[t]=1024;return r[0]=r[32]=0,r}function bW(){let r=gW(),t=xW(),e=yW();return o=>{let n=new ArrayBuffer(4*o.length),s=new Uint32Array(n);for(let a=0;a<o.length;a++){let i=o[a],p=r[e[i>>10]+(i&1023)]+t[i>>10];s[a]=p}return new Float32Array(n)}}var Pe=class r{constructor(){this.saveRouters=[],this.loadRouters=[]}static getInstance(){return r.instance==null&&(r.instance=new r),r.instance}static registerSaveRouter(t){r.getInstance().saveRouters.push(t)}static registerLoadRouter(t){r.getInstance().loadRouters.push(t)}static getSaveHandlers(t){return r.getHandlers(t,"save")}static getLoadHandlers(t,e){return r.getHandlers(t,"load",e)}static getHandlers(t,e,o){let n=[];return(e==="load"?r.getInstance().loadRouters:r.getInstance().saveRouters).forEach(a=>{let i=a(t,o);i!==null&&n.push(i)}),n}},sv=r=>Pe.registerSaveRouter(r),av=r=>Pe.registerLoadRouter(r),iv=r=>Pe.getSaveHandlers(r),uv=(r,t)=>Pe.getLoadHandlers(r,t);var Jb="tensorflowjs",tw=1,Du="models_store",Za="model_info_store";function pv(){if(!P().getBool("IS_BROWSER"))throw new Error("Failed to obtain IndexedDB factory because the current environmentis not a web browser.");let r=typeof window>"u"?self:window,t=r.indexedDB||r.mozIndexedDB||r.webkitIndexedDB||r.msIndexedDB||r.shimIndexedDB;if(t==null)throw new Error("The current browser does not appear to support IndexedDB.");return t}function ew(r){let t=r.result;t.createObjectStore(Du,{keyPath:"modelPath"}),t.createObjectStore(Za,{keyPath:"modelPath"})}var is=class{constructor(t){if(this.indexedDB=pv(),t==null||!t)throw new Error("For IndexedDB, modelPath must not be null, undefined or empty.");this.modelPath=t}async save(t){if(t.modelTopology instanceof ArrayBuffer)throw new Error("BrowserLocalStorage.save() does not support saving model topology in binary formats yet.");return this.databaseAction(this.modelPath,t)}async load(){return this.databaseAction(this.modelPath)}databaseAction(t,e){return new Promise((o,n)=>{let s=this.indexedDB.open(Jb,tw);s.onupgradeneeded=()=>ew(s),s.onsuccess=()=>{let a=s.result;if(e==null){let i=a.transaction(Du,"readonly"),u=i.objectStore(Du).get(this.modelPath);u.onsuccess=()=>{if(u.result==null)return a.close(),n(new Error(`Cannot find model with path '${this.modelPath}' in IndexedDB.`));o(u.result.modelArtifacts)},u.onerror=c=>(a.close(),n(u.error)),i.oncomplete=()=>a.close()}else{let i=as(e),p=a.transaction(Za,"readwrite"),u=p.objectStore(Za),c=u.put({modelPath:this.modelPath,modelArtifactsInfo:i}),l;c.onsuccess=()=>{l=a.transaction(Du,"readwrite");let f=l.objectStore(Du).put({modelPath:this.modelPath,modelArtifacts:e,modelArtifactsInfo:i});f.onsuccess=()=>o({modelArtifactsInfo:i}),f.onerror=d=>{u=p.objectStore(Za);let h=u.delete(this.modelPath);h.onsuccess=()=>(a.close(),n(f.error)),h.onerror=g=>(a.close(),n(f.error))}},c.onerror=m=>(a.close(),n(c.error)),p.oncomplete=()=>{l==null?a.close():l.oncomplete=()=>a.close()}}},s.onerror=a=>n(s.error)})}};is.URL_SCHEME="indexeddb://";var cv=r=>P().getBool("IS_BROWSER")&&!Array.isArray(r)&&r.startsWith(is.URL_SCHEME)?wW(r.slice(is.URL_SCHEME.length)):null;Pe.registerSaveRouter(cv);Pe.registerLoadRouter(cv);function wW(r){return new is(r)}function IW(r){return r.startsWith(is.URL_SCHEME)?r.slice(is.URL_SCHEME.length):r}var zf=class{constructor(){this.indexedDB=pv()}async listModels(){return new Promise((t,e)=>{let o=this.indexedDB.open(Jb,tw);o.onupgradeneeded=()=>ew(o),o.onsuccess=()=>{let n=o.result,s=n.transaction(Za,"readonly"),i=s.objectStore(Za).getAll();i.onsuccess=()=>{let p={};for(let u of i.result)p[u.modelPath]=u.modelArtifactsInfo;t(p)},i.onerror=p=>(n.close(),e(i.error)),s.oncomplete=()=>n.close()},o.onerror=n=>e(o.error)})}async removeModel(t){return t=IW(t),new Promise((e,o)=>{let n=this.indexedDB.open(Jb,tw);n.onupgradeneeded=()=>ew(n),n.onsuccess=()=>{let s=n.result,a=s.transaction(Za,"readwrite"),i=a.objectStore(Za),p=i.get(t),u;p.onsuccess=()=>{if(p.result==null)return s.close(),o(new Error(`Cannot find model with path '${t}' in IndexedDB.`));{let c=i.delete(t),l=()=>{u=s.transaction(Du,"readwrite");let f=u.objectStore(Du).delete(t);f.onsuccess=()=>e(p.result.modelArtifactsInfo),f.onerror=d=>o(p.error)};c.onsuccess=l,c.onerror=m=>(l(),s.close(),o(p.error))}},p.onerror=c=>(s.close(),o(p.error)),a.oncomplete=()=>{u==null?s.close():u.oncomplete=()=>s.close()}},n.onerror=s=>o(n.error)})}};var ha="/",Rp="tensorflowjs_models",lv="info",CW="model_topology",SW="weight_specs",vW="weight_data",TW="model_metadata";function mv(r){return{info:[Rp,r,lv].join(ha),topology:[Rp,r,CW].join(ha),weightSpecs:[Rp,r,SW].join(ha),weightData:[Rp,r,vW].join(ha),modelMetadata:[Rp,r,TW].join(ha)}}function fv(r){for(let t of Object.values(r))window.localStorage.removeItem(t)}function NW(r){let t=r.split(ha);if(t.length<3)throw new Error(`Invalid key format: ${r}`);return t.slice(1,t.length-1).join(ha)}function kW(r){return r.startsWith(us.URL_SCHEME)?r.slice(us.URL_SCHEME.length):r}var us=class{constructor(t){if(!P().getBool("IS_BROWSER")||typeof window>"u"||typeof window.localStorage>"u")throw new Error("The current environment does not support local storage.");if(this.LS=window.localStorage,t==null||!t)throw new Error("For local storage, modelPath must not be null, undefined or empty.");this.modelPath=t,this.keys=mv(this.modelPath)}async save(t){if(t.modelTopology instanceof ArrayBuffer)throw new Error("BrowserLocalStorage.save() does not support saving model topology in binary formats yet.");{let e=JSON.stringify(t.modelTopology),o=JSON.stringify(t.weightSpecs),n=as(t);try{this.LS.setItem(this.keys.info,JSON.stringify(n)),this.LS.setItem(this.keys.topology,e),this.LS.setItem(this.keys.weightSpecs,o),this.LS.setItem(this.keys.weightData,ov(t.weightData));let s={format:t.format,generatedBy:t.generatedBy,convertedBy:t.convertedBy,signature:t.signature!=null?t.signature:void 0,userDefinedMetadata:t.userDefinedMetadata!=null?t.userDefinedMetadata:void 0,modelInitializer:t.modelInitializer!=null?t.modelInitializer:void 0,trainingConfig:t.trainingConfig!=null?t.trainingConfig:void 0};return this.LS.setItem(this.keys.modelMetadata,JSON.stringify(s)),{modelArtifactsInfo:n}}catch{throw fv(this.keys),new Error(`Failed to save model '${this.modelPath}' to local storage: size quota being exceeded is a possible cause of this failure: modelTopologyBytes=${n.modelTopologyBytes}, weightSpecsBytes=${n.weightSpecsBytes}, weightDataBytes=${n.weightDataBytes}.`)}}}async load(){let t=JSON.parse(this.LS.getItem(this.keys.info));if(t==null)throw new Error(`In local storage, there is no model with name '${this.modelPath}'`);if(t.modelTopologyType!=="JSON")throw new Error("BrowserLocalStorage does not support loading non-JSON model topology yet.");let e={},o=JSON.parse(this.LS.getItem(this.keys.topology));if(o==null)throw new Error(`In local storage, the topology of model '${this.modelPath}' is missing.`);e.modelTopology=o;let n=JSON.parse(this.LS.getItem(this.keys.weightSpecs));if(n==null)throw new Error(`In local storage, the weight specs of model '${this.modelPath}' are missing.`);e.weightSpecs=n;let s=this.LS.getItem(this.keys.modelMetadata);if(s!=null){let i=JSON.parse(s);e.format=i.format,e.generatedBy=i.generatedBy,e.convertedBy=i.convertedBy,i.signature!=null&&(e.signature=i.signature),i.userDefinedMetadata!=null&&(e.userDefinedMetadata=i.userDefinedMetadata),i.modelInitializer!=null&&(e.modelInitializer=i.modelInitializer),i.trainingConfig!=null&&(e.trainingConfig=i.trainingConfig)}let a=this.LS.getItem(this.keys.weightData);if(a==null)throw new Error(`In local storage, the binary weight values of model '${this.modelPath}' are missing.`);return e.weightData=nv(a),e}};us.URL_SCHEME="localstorage://";var dv=r=>P().getBool("IS_BROWSER")&&!Array.isArray(r)&&r.startsWith(us.URL_SCHEME)?_W(r.slice(us.URL_SCHEME.length)):null;Pe.registerSaveRouter(dv);Pe.registerLoadRouter(dv);function _W(r){return new us(r)}var Gf=class{constructor(){_(P().getBool("IS_BROWSER"),()=>"Current environment is not a web browser"),_(typeof window>"u"||typeof window.localStorage<"u",()=>"Current browser does not appear to support localStorage"),this.LS=window.localStorage}async listModels(){let t={},e=Rp+ha,o=ha+lv;for(let n=0;n<this.LS.length;++n){let s=this.LS.key(n);if(s.startsWith(e)&&s.endsWith(o)){let a=NW(s);t[a]=JSON.parse(this.LS.getItem(s))}}return t}async removeModel(t){t=kW(t);let e=mv(t);if(this.LS.getItem(e.info)==null)throw new Error(`Cannot find model at path '${t}'`);let o=JSON.parse(this.LS.getItem(e.info));return fv(e),o}};var Dp="://",Oo=class r{constructor(){this.managers={}}static getInstance(){return r.instance==null&&(r.instance=new r),r.instance}static registerManager(t,e){_(t!=null,()=>"scheme must not be undefined or null."),t.endsWith(Dp)&&(t=t.slice(0,t.indexOf(Dp))),_(t.length>0,()=>"scheme must not be an empty string.");let o=r.getInstance();_(o.managers[t]==null,()=>`A model store manager is already registered for scheme '${t}'.`),o.managers[t]=e}static getManager(t){let e=r.getInstance().managers[t];if(e==null)throw new Error(`Cannot find model manager for scheme '${t}'`);return e}static getSchemes(){return Object.keys(r.getInstance().managers)}};function Uf(r){if(r.indexOf(Dp)===-1)throw new Error(`The url string provided does not contain a scheme. Supported schemes are: ${Oo.getSchemes().join(",")}`);return{scheme:r.split(Dp)[0],path:r.split(Dp)[1]}}async function hv(r,t,e=!1){_(r!==t,()=>`Old path and new path are the same: '${r}'`);let o=Pe.getLoadHandlers(r);_(o.length>0,()=>`Copying failed because no load handler is found for source URL ${r}.`),_(o.length<2,()=>`Copying failed because more than one (${o.length}) load handlers for source URL ${r}.`);let n=o[0],s=Pe.getSaveHandlers(t);_(s.length>0,()=>`Copying failed because no save handler is found for destination URL ${t}.`),_(s.length<2,()=>`Copying failed because more than one (${o.length}) save handlers for destination URL ${t}.`);let a=s[0],i=Uf(r).scheme,p=Uf(r).path,u=i===Uf(r).scheme,c=await n.load();e&&u&&await Oo.getManager(i).removeModel(p);let l=await a.save(c);return e&&!u&&await Oo.getManager(i).removeModel(p),l.modelArtifactsInfo}async function gv(){let r=Oo.getSchemes(),t={};for(let e of r){let o=await Oo.getManager(e).listModels();for(let n in o){let s=e+Dp+n;t[s]=o[n]}}return t}async function xv(r){let t=Uf(r);return Oo.getManager(t.scheme).removeModel(t.path)}async function yv(r,t){return hv(r,t,!1)}async function bv(r,t){return hv(r,t,!0)}var rw=class{constructor(){this.messageName="setTimeoutCustom",this.functionRefs=[],this.handledMessageCount=0,this.hasEventListener=!1}fetch(t,e){return fetch(t,e)}now(){return performance.now()}encode(t,e){if(e!=="utf-8"&&e!=="utf8")throw new Error(`Browser's encoder only supports utf-8, but got ${e}`);return this.textEncoder==null&&(this.textEncoder=new TextEncoder),this.textEncoder.encode(t)}decode(t,e){return new TextDecoder(e).decode(t)}setTimeoutCustom(t,e){if(!window||!P().getBool("USE_SETTIMEOUTCUSTOM")){setTimeout(t,e);return}this.functionRefs.push(t),setTimeout(()=>{window.postMessage({name:this.messageName,index:this.functionRefs.length-1},"*")},e),this.hasEventListener||(this.hasEventListener=!0,window.addEventListener("message",o=>{if(o.source===window&&o.data.name===this.messageName){o.stopPropagation();let n=this.functionRefs[o.data.index];n(),this.handledMessageCount++,this.handledMessageCount===this.functionRefs.length&&(this.functionRefs=[],this.handledMessageCount=0)}},!0))}};if(P().get("IS_BROWSER")){P().setPlatform("browser",new rw);try{Oo.registerManager(us.URL_SCHEME,new Gf)}catch{}try{Oo.registerManager(is.URL_SCHEME,new zf)}catch{}}var EW={importFetch:()=>wv()},ow;var nw=class{constructor(){this.util=Iv(),this.textEncoder=new this.util.TextEncoder}fetch(t,e){return P().global.fetch!=null?P().global.fetch(t,e):(ow==null&&(ow=EW.importFetch()),ow(t,e))}now(){let t=process.hrtime();return t[0]*1e3+t[1]/1e6}encode(t,e){if(e!=="utf-8"&&e!=="utf8")throw new Error(`Node built-in encoder only supports utf-8, but got ${e}`);return this.textEncoder.encode(t)}decode(t,e){return t.length===0?"":new this.util.TextDecoder(e).decode(t)}};P().get("IS_NODE")&&!P().get("IS_BROWSER")&&P().setPlatform("node",new nw);Oy();var $W={buffer:pt,cast:Ct,clone:dr,print:_l};y0($W);var Op={};Gt(Op,{browserFiles:()=>Sv,browserHTTPRequest:()=>Nv,concatenateArrayBuffers:()=>$p,copyModel:()=>yv,decodeWeights:()=>Bf,encodeWeights:()=>rv,fromMemory:()=>kv,fromMemorySync:()=>cw,getLoadHandlers:()=>uv,getModelArtifactsForJSON:()=>Ap,getModelArtifactsForJSONSync:()=>Zb,getModelArtifactsInfoForJSON:()=>as,getSaveHandlers:()=>iv,getWeightSpecs:()=>Wf,http:()=>qf,isHTTPScheme:()=>Hf,listModels:()=>gv,loadWeights:()=>vv,moveModel:()=>bv,registerLoadRouter:()=>av,registerSaveRouter:()=>sv,removeModel:()=>xv,weightsLoaderFactory:()=>uw,withSaveHandler:()=>_v,withSaveHandlerSync:()=>Ev});var AW="model",RW=".json",DW=".weights.bin";function Cv(r){return new Promise(t=>setTimeout(t)).then(r)}var Fp=class r{constructor(t){if(!P().getBool("IS_BROWSER"))throw new Error("browserDownloads() cannot proceed because the current environment is not a browser.");t.startsWith(r.URL_SCHEME)&&(t=t.slice(r.URL_SCHEME.length)),(t==null||t.length===0)&&(t=AW),this.modelJsonFileName=t+RW,this.weightDataFileName=t+DW}async save(t){if(typeof document>"u")throw new Error("Browser downloads are not supported in this environment since `document` is not present");let e=window.URL.createObjectURL(new Blob([t.weightData],{type:"application/octet-stream"}));if(t.modelTopology instanceof ArrayBuffer)throw new Error("BrowserDownloads.save() does not support saving model topology in binary formats yet.");{let o=[{paths:["./"+this.weightDataFileName],weights:t.weightSpecs}],n=Vf(t,o),s=window.URL.createObjectURL(new Blob([JSON.stringify(n)],{type:"application/json"})),a=this.modelJsonAnchor==null?document.createElement("a"):this.modelJsonAnchor;if(a.download=this.modelJsonFileName,a.href=s,await Cv(()=>a.dispatchEvent(new MouseEvent("click"))),t.weightData!=null){let i=this.weightDataAnchor==null?document.createElement("a"):this.weightDataAnchor;i.download=this.weightDataFileName,i.href=e,await Cv(()=>i.dispatchEvent(new MouseEvent("click")))}return{modelArtifactsInfo:as(t)}}}};Fp.URL_SCHEME="downloads://";var sw=class{constructor(t){if(t==null||t.length<1)throw new Error(`When calling browserFiles, at least 1 file is required, but received ${t}`);this.jsonFile=t[0],this.weightsFiles=t.slice(1)}async load(){return new Promise((t,e)=>{let o=new FileReader;o.onload=n=>{let s=JSON.parse(n.target.result),a=s.modelTopology;if(a==null){e(new Error(`modelTopology field is missing from file ${this.jsonFile.name}`));return}if(s.weightsManifest==null){e(new Error(`weightManifest field is missing from file ${this.jsonFile.name}`));return}if(this.weightsFiles.length===0){t({modelTopology:a});return}let p=Ap(s,u=>this.loadWeights(u));t(p)},o.onerror=n=>e(`Failed to read model topology and weights manifest JSON from file '${this.jsonFile.name}'. BrowserFiles supports loading Keras-style tf.Model artifacts only.`),o.readAsText(this.jsonFile)})}loadWeights(t){let e=[],o=[];for(let a of t)e.push(...a.weights),o.push(...a.paths);let n=this.checkManifestAndWeightFiles(t),s=o.map(a=>this.loadWeightsFile(a,n[a]));return Promise.all(s).then(a=>[e,$p(a)])}loadWeightsFile(t,e){return new Promise((o,n)=>{let s=new FileReader;s.onload=a=>{let i=a.target.result;o(i)},s.onerror=a=>n(`Failed to weights data from file of path '${t}'.`),s.readAsArrayBuffer(e)})}checkManifestAndWeightFiles(t){let e=[],o=this.weightsFiles.map(s=>Qb(s.name)),n={};for(let s of t)s.paths.forEach(a=>{let i=Qb(a);if(e.indexOf(i)!==-1)throw new Error(`Duplicate file basename found in weights manifest: '${i}'`);if(e.push(i),o.indexOf(i)===-1)throw new Error(`Weight file with basename '${i}' is not provided.`);n[a]=this.weightsFiles[o.indexOf(i)]});if(e.length!==this.weightsFiles.length)throw new Error(`Mismatch in the number of files in weights manifest (${e.length}) and the number of weight files provided (${this.weightsFiles.length}).`);return n}},FW=r=>P().getBool("IS_BROWSER")&&!Array.isArray(r)&&r.startsWith(Fp.URL_SCHEME)?OW(r.slice(Fp.URL_SCHEME.length)):null;Pe.registerSaveRouter(FW);function OW(r="model"){return new Fp(r)}function Sv(r){return new sw(r)}function aw(r,t,e,o){a(r),e=e??0,o=o??1,i(e,o);let n=0,s=p=>(p.then(u=>{let c=e+ ++n/r.length*(o-e);return t(c),u}),p);function a(p){_(p!=null&&Array.isArray(p)&&p.length>0,()=>"promises must be a none empty array")}function i(p,u){_(p>=0&&p<=1,()=>`Progress fraction must be in range [0, 1], but got startFraction ${p}`),_(u>=0&&u<=1,()=>`Progress fraction must be in range [0, 1], but got endFraction ${u}`),_(u>=p,()=>`startFraction must be no more than endFraction, but got startFraction ${p} and endFraction ${u}`)}return Promise.all(r.map(s))}async function iw(r,t){t==null&&(t={});let e=t.fetchFunc==null?P().platform.fetch:t.fetchFunc,o=r.map(l=>e(l,t.requestInit,{isBinary:!0})),i=(t.onProgress==null?await Promise.all(o):await aw(o,t.onProgress,0,.5)).map(l=>l.arrayBuffer());return t.onProgress==null?await Promise.all(i):await aw(i,t.onProgress,.5,1)}async function vv(r,t="",e,o){return uw(a=>iw(a,{requestInit:o}))(r,t,e)}function uw(r){return async(t,e="",o)=>{let n=t.map(()=>!1),s={},a=o!=null?o.map(()=>!1):[],i=[];if(t.forEach((f,d)=>{let h=0;f.weights.forEach(g=>{let x="quantization"in g?g.quantization.dtype:g.dtype,b=Kl[x]*Mt(g.shape),w=()=>{n[d]=!0,s[d]==null&&(s[d]=[]),s[d].push({manifestEntry:g,groupOffset:h,sizeBytes:b})};o!=null?o.forEach((I,N)=>{I===g.name&&(w(),a[N]=!0)}):w(),i.push(g.name),h+=b})}),!a.every(f=>f)){let f=o.filter((d,h)=>!a[h]);throw new Error(`Could not find weights in manifest with names: ${f.join(", ")}. 
Manifest JSON has weights with names: ${i.join(", ")}.`)}let p=n.reduce((f,d,h)=>(d&&f.push(h),f),[]),u=[];p.forEach(f=>{t[f].paths.forEach(d=>{let h=e+(e.endsWith("/")?"":"/")+d;u.push(h)})});let c=await r(u),l={},m=0;return p.forEach(f=>{let d=t[f].paths.length,h=0;for(let I=0;I<d;I++)h+=c[m+I].byteLength;let g=new ArrayBuffer(h),x=new Uint8Array(g),b=0;for(let I=0;I<d;I++){let N=new Uint8Array(c[m+I]);x.set(N,b),b+=N.byteLength}s[f].forEach(I=>{let N=g.slice(I.groupOffset,I.groupOffset+I.sizeBytes),E=Bf(N,[I.manifestEntry]);for(let $ in E)l[$]=E[$]}),m+=d}),l}}var PW="application/octet-stream",MW="application/json",jl=class{constructor(t,e){if(this.DEFAULT_METHOD="POST",e==null&&(e={}),this.weightPathPrefix=e.weightPathPrefix,this.onProgress=e.onProgress,this.weightUrlConverter=e.weightUrlConverter,e.fetchFunc!=null?(_(typeof e.fetchFunc=="function",()=>"Must pass a function that matches the signature of `fetch` (see https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)"),this.fetch=e.fetchFunc):this.fetch=P().platform.fetch,_(t!=null&&t.length>0,()=>"URL path for http must not be null, undefined or empty."),Array.isArray(t)&&_(t.length===2,()=>`URL paths for http must have a length of 2, (actual length is ${t.length}).`),this.path=t,e.requestInit!=null&&e.requestInit.body!=null)throw new Error("requestInit is expected to have no pre-existing body, but has one.");this.requestInit=e.requestInit||{}}async save(t){if(t.modelTopology instanceof ArrayBuffer)throw new Error("BrowserHTTPRequest.save() does not support saving model topology in binary formats yet.");let e=Object.assign({method:this.DEFAULT_METHOD},this.requestInit);e.body=new FormData;let o=[{paths:["./model.weights.bin"],weights:t.weightSpecs}],n=Vf(t,o);e.body.append("model.json",new Blob([JSON.stringify(n)],{type:MW}),"model.json"),t.weightData!=null&&e.body.append("model.weights.bin",new Blob([t.weightData],{type:PW}),"model.weights.bin");let s=await this.fetch(this.path,e);if(s.ok)return{modelArtifactsInfo:as(t),responses:[s]};throw new Error(`BrowserHTTPRequest.save() failed due to HTTP response status ${s.status}.`)}async load(){let t=await this.fetch(this.path,this.requestInit);if(!t.ok)throw new Error(`Request to ${this.path} failed with status code ${t.status}. Please verify this URL points to the model JSON of the model to load.`);let e;try{e=await t.json()}catch{let a=`Failed to parse model JSON of response from ${this.path}.`;throw this.path.endsWith(".pb")?a+=" Your path contains a .pb file extension. Support for .pb models have been removed in TensorFlow.js 1.0 in favor of .json models. You can re-convert your Python TensorFlow model using the TensorFlow.js 1.0 conversion scripts or you can convert your.pb models with the 'pb2json'NPM script in the tensorflow/tfjs-converter repository.":a+=" Please make sure the server is serving valid JSON for this request.",new Error(a)}let o=e.modelTopology,n=e.weightsManifest;if(o==null&&n==null)throw new Error(`The JSON from HTTP path ${this.path} contains neither model topology or manifest for weights.`);return Ap(e,s=>this.loadWeights(s))}async loadWeights(t){let e=Array.isArray(this.path)?this.path[1]:this.path,[o,n]=LW(e),s=this.weightPathPrefix||o,a=Wf(t),i=[],p=[];for(let c of t)for(let l of c.paths)this.weightUrlConverter!=null?p.push(this.weightUrlConverter(l)):i.push(s+l+n);this.weightUrlConverter&&i.push(...await Promise.all(p));let u=await iw(i,{requestInit:this.requestInit,fetchFunc:this.fetch,onProgress:this.onProgress});return[a,$p(u)]}};jl.URL_SCHEME_REGEX=/^https?:\/\//;function LW(r){let t=r.lastIndexOf("/"),e=r.lastIndexOf("?"),o=r.substring(0,t),n=e>t?r.substring(e):"";return[o+"/",n]}function Hf(r){return r.match(jl.URL_SCHEME_REGEX)!=null}var Tv=(r,t)=>{if(typeof fetch>"u"&&(t==null||t.fetchFunc==null))return null;{let e=!0;if(Array.isArray(r)?e=r.every(o=>Hf(o)):e=Hf(r),e)return qf(r,t)}return null};Pe.registerSaveRouter(Tv);Pe.registerLoadRouter(Tv);function qf(r,t){return new jl(r,t)}function Nv(r,t){return qf(r,t)}var Xl=class{constructor(t){this.modelArtifacts=t}load(){return this.modelArtifacts}},Kf=class{constructor(t){this.saveHandler=t}save(t){return this.saveHandler(t)}},pw=class{constructor(t){t.load&&(this.load=()=>Promise.resolve(t.load())),t.save&&(this.save=e=>Promise.resolve(t.save(e)))}};function kv(r,t,e,o){let n=arguments;return new pw(cw(...n))}function cw(r,t,e,o){return arguments.length===1?r.modelTopology!=null||r.weightSpecs!=null?new Xl(r):(console.warn("Please call tf.io.fromMemory() with only one argument. The argument should be of type ModelArtifacts. The multi-argument signature of tf.io.fromMemory() has been deprecated and will be removed in a future release."),new Xl({modelTopology:r})):(console.warn("Please call tf.io.fromMemory() with only one argument. The argument should be of type ModelArtifacts. The multi-argument signature of tf.io.fromMemory() has been deprecated and will be removed in a future release."),new Xl({modelTopology:r,weightSpecs:t,weightData:e,trainingConfig:o}))}function _v(r){return new Kf(r)}function Ev(r){return new Kf(r)}var lw={};Gt(lw,{confusionMatrix:()=>$v});function BW(r,t,e){let o=S(r,"labels","confusionMatrix"),n=S(t,"predictions","confusionMatrix");_(e==null||e>0&&Number.isInteger(e),()=>`If provided, numClasses must be a positive integer, but got ${e}`),_(o.rank===1,()=>`Expected the rank of labels to be 1, but got ${o.rank}`),_(n.rank===1,()=>`Expected the rank of predictions to be 1, but got ${n.rank}`),_(o.shape[0]===n.shape[0],()=>`Mismatch in the number of examples: ${o.shape[0]} vs. ${n.shape[0]}. Labels and predictions should have the same number of elements.`),_(e>0&&Number.isInteger(e),()=>`numClasses is required to be a positive integer, but got ${e}`);let s=Qa(Ct(o,"int32"),e),a=Qa(Ct(n,"int32"),e),i=fa(s),p=Lt(i,a);return Ct(p,"int32")}var $v=T({confusionMatrix_:BW});var mw={};Gt(mw,{fromPixels:()=>qW,fromPixelsAsync:()=>UW,toPixels:()=>HW});var Fu;function Av(r,t=3){if(t>4)throw new Error("Cannot construct Tensor with more than 4 channels from pixels.");if(r==null)throw new Error("pixels passed to tf.browser.fromPixels() can not be null");let e=!1,o=!1,n=!1,s=!1,a=!1,i=!1;if(r.data instanceof Uint8Array)e=!0;else if(typeof ImageData<"u"&&r instanceof ImageData)o=!0;else if(typeof HTMLVideoElement<"u"&&r instanceof HTMLVideoElement)n=!0;else if(typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement)s=!0;else if(r.getContext!=null)a=!0;else if(typeof ImageBitmap<"u"&&r instanceof ImageBitmap)i=!0;else throw new Error(`pixels passed to tf.browser.fromPixels() must be either an HTMLVideoElement, HTMLImageElement, HTMLCanvasElement, ImageData in browser, or OffscreenCanvas, ImageData in webworker or {data: Uint32Array, width: number, height: number}, but was ${r.constructor.name}`);if(wp(yp,k.backendName)!=null){let d={pixels:r},h={numChannels:t};return k.runKernel(yp,d,h)}let[u,c]=n?[r.videoWidth,r.videoHeight]:[r.width,r.height],l;if(a)l=r.getContext("2d").getImageData(0,0,u,c).data;else if(o||e)l=r.data;else if(s||n||i){if(Fu==null)if(typeof document>"u")if(typeof OffscreenCanvas<"u"&&typeof OffscreenCanvasRenderingContext2D<"u")Fu=new OffscreenCanvas(1,1).getContext("2d");else throw new Error("Cannot parse input in current context. Reason: OffscreenCanvas Context2D rendering is not supported.");else Fu=document.createElement("canvas").getContext("2d",{willReadFrequently:!0});Fu.canvas.width=u,Fu.canvas.height=c,Fu.drawImage(r,0,0,u,c),l=Fu.getImageData(0,0,u,c).data}let m;if(t===4)m=new Int32Array(l);else{let d=u*c;m=new Int32Array(d*t);for(let h=0;h<d;h++)for(let g=0;g<t;++g)m[h*t+g]=l[h*4+g]}return zl(m,[c,u,t],"int32")}function VW(r){return r!=null&&r.data instanceof Uint8Array}function WW(){return typeof window<"u"&&typeof ImageBitmap<"u"&&window.hasOwnProperty("createImageBitmap")}function zW(r){return r!=null&&r.width!==0&&r.height!==0}function GW(r){return WW()&&!(r instanceof ImageBitmap)&&zW(r)&&!VW(r)}async function UW(r,t=3){let e=null;if(P().getBool("WRAP_TO_IMAGEBITMAP")&&GW(r)){let o;try{o=await createImageBitmap(r,{premultiplyAlpha:"none"})}catch{o=null}o!=null&&o.width===r.width&&o.height===r.height?e=o:e=r}else e=r;return Av(e,t)}async function HW(r,t){let e=S(r,"img","toPixels");if(!(r instanceof Ut)){let u=e;e=Ct(u,"int32"),u.dispose()}if(e.rank!==2&&e.rank!==3)throw new Error(`toPixels only supports rank 2 or 3 tensors, got rank ${e.rank}.`);let[o,n]=e.shape.slice(0,2),s=e.rank===2?1:e.shape[2];if(s>4||s===2)throw new Error(`toPixels only supports depth of size 1, 3 or 4 but got ${s}`);if(e.dtype!=="float32"&&e.dtype!=="int32")throw new Error(`Unsupported type for toPixels: ${e.dtype}. Please use float32 or int32 tensors.`);let a=await e.data(),i=e.dtype==="float32"?255:1,p=new Uint8ClampedArray(n*o*4);for(let u=0;u<o*n;++u){let c=[0,0,0,255];for(let m=0;m<s;m++){let f=a[u*s+m];if(e.dtype==="float32"){if(f<0||f>1)throw new Error(`Tensor values for a float32 Tensor must be in the range [0 - 1] but encountered ${f}.`)}else if(e.dtype==="int32"&&(f<0||f>255))throw new Error(`Tensor values for a int32 Tensor must be in the range [0 - 255] but encountered ${f}.`);s===1?(c[0]=f*i,c[1]=f*i,c[2]=f*i):c[m]=f*i}let l=u*4;p[l+0]=Math.round(c[0]),p[l+1]=Math.round(c[1]),p[l+2]=Math.round(c[2]),p[l+3]=Math.round(c[3])}if(t!=null){t.width=n,t.height=o;let u=t.getContext("2d"),c=new ImageData(p,n,o);u.putImageData(c,0,0)}return e!==r&&e.dispose(),p}var qW=T({fromPixels_:Av});var Yl={};Gt(Yl,{prepareAndValidate:()=>Rv});function Rv(r,t){let e=r.shape.length,o=t.shape.length;if(e<1)throw new Error(`tf.gatherND() expects the input to be rank 1 or higher, but the rank was ${e}.`);if(o<1)throw new Error(`tf.gatherND() expects the indices to be rank 1 or higher, but the rank was ${o}.`);if(t.dtype!=="int32")throw new Error(`tf.gatherND() expects the indices to be int32 type, but the dtype was ${t.dtype}.`);if(t.shape[o-1]>e)throw new Error(`index innermost dimension length must be <= tensor rank; saw: ${t.shape[o-1]} vs. ${e}`);if(Mt(r.shape)===0)throw new Error(`Requested more than 0 entries, but input is empty. Input shape: ${r.shape}.`);let n=t.shape,s=n[n.length-1],a=1;for(let l=0;l<n.length-1;++l)a*=n[l];let i=r.shape,p=n.slice();p.pop();let u=1;for(let l=s;l<e;++l)u*=i[l],p.push(i[l]);let c=[...Go(r.shape).map(l=>l/u),1].slice(0,s);return[p,a,u,c]}var ie={};Gt(ie,{assertParamsValid:()=>jW,computeFlatOffset:()=>JW,computeOutShape:()=>YW,getNormalizedAxes:()=>QW,isSliceContinous:()=>ZW,maskToAxes:()=>XW,parseSliceParams:()=>tz,sliceInfo:()=>ez,startForAxis:()=>Vv,startIndicesWithElidedDims:()=>Mv,stopForAxis:()=>Wv,stopIndicesWithElidedDims:()=>Lv,stridesForAxis:()=>Bv,stridesWithElidedDims:()=>Fv});var fw=-2,KW=-1;function jW(r,t,e){let o=r.shape.length;_(o===t.length,()=>`Error in slice${o}D: Length of begin ${t} must match the rank of the array (${o}).`),_(o===e.length,()=>`Error in slice${o}D: Length of size ${e} must match the rank of the array (${o}).`);for(let n=0;n<o;++n)_(t[n]+e[n]<=r.shape[n],()=>`Error in slice${o}D: begin[${n}] + size[${n}] (${t[n]+e[n]}) would overflow input.shape[${n}] (${r.shape[n]})`)}function XW(r){let t=[],e=0;for(;r>0;)r&1&&t.push(e),r/=2,e++;return t}function YW(r,t,e){let o=[];for(let n=0;n<r.length;n++)o[n]=Math.ceil((t[n]-r[n])/e[n]);return o}function Fv(r,t,e,o){let n=[...r];for(let s=n.length;s<o.length;s++)n.push(1);for(let s=0;s<e;s++)s===0?n[t]=1:(n.splice(t,0,1),n.pop());return n}function Ov(r,t,e){return e<=r?e:e-(t-1)}function Pv(r,t){let e=[];for(let o=0;o<r;o++)e.push(t+o);return e}function QW(r,t,e,o,n,s,a,i,p){let u=r.length,c=new Array(u),l=new Array(u),m=new Array(u);if(t.length&&e>0){let f=t[0],d=e+1;c=Mv(a,f,d,o,r),l=Lv(i,f,d,n,r),m=Fv(s,f,d,r)}else for(let f=0;f<u;f++)c[f]=Vv(a,o,s,r,f,p),l[f]=Wv(i,n,s,r,f,p),m[f]=Bv(s,f,p);return{begin:c,end:l,strides:m}}function Mv(r,t,e,o,n){let s=[...n],a=Pv(e,t);for(let i=0;i<s.length;i++)if(a.indexOf(i)>-1)s[i]=0;else{let p=Ov(t,e,i),u=o[p];r&1<<p&&(u=0),s[i]=u}return s}function Lv(r,t,e,o,n){let s=[...n],a=Pv(e,t);for(let i=0;i<s.length;i++)if(a.indexOf(i)>-1)s[i]=Number.MAX_SAFE_INTEGER;else{let p=Ov(t,e,i),u=o[p];r&1<<p&&(u=Number.MAX_SAFE_INTEGER),s[i]=u}for(let i=0;i<s.length;i++){let p=n[i];s[i]<0&&(s[i]+=p),s[i]=lp(0,s[i],n[i])}return s}function Bv(r,t,e){let o=r[t];return(e&1<<t||o==null)&&(o=1),o}function Vv(r,t,e,o,n,s){let a=t[n],i=e[n]||1;(r&1<<n||s&1<<n||a==null)&&(i>0?a=Number.MIN_SAFE_INTEGER:a=Number.MAX_SAFE_INTEGER);let p=o[n];return a<0&&(a+=p),a=lp(0,a,p-1),a}function Wv(r,t,e,o,n,s){let a=t[n],i=e[n]||1;(r&1<<n||s&1<<n||a==null)&&(i>0?a=Number.MAX_SAFE_INTEGER:a=Number.MIN_SAFE_INTEGER);let p=o[n];return a<0&&(a+=p),i>0?a=lp(0,a,p):a=lp(-1,a,p-1),a}function ZW(r,t,e){let o=e.length;for(let n=0;n<e.length;n++)if(e[n]>1){o=n;break}for(let n=o+1;n<e.length;n++)if(t[n]>0||e[n]!==r[n])return!1;return!0}function JW(r,t){let e=r.length>0?r[r.length-1]:1;for(let o=0;o<r.length-1;o++)e+=r[o]*t[o];return e}function tz(r,t,e){let o,n=r.shape.length;typeof t=="number"?o=[t,...new Array(n-1).fill(0)]:t.length<n?o=t.concat(new Array(n-t.length).fill(0)):o=t.slice(),o.forEach(a=>{_(a!==-1,()=>"slice() does not support negative begin indexing.")});let s;return e==null?s=new Array(n).fill(-1):typeof e=="number"?s=[e,...new Array(n-1).fill(-1)]:e.length<n?s=e.concat(new Array(n-e.length).fill(-1)):s=e,s=s.map((a,i)=>a>=0?a:(_(a===-1,()=>`Negative size values should be exactly -1 but got ${a} for the slice() size at index ${i}.`),r.shape[i]-o[i])),[o,s]}function ez(r,t,e,o,n,s,a,i,p){let u;if(o==null?(u=new Array(t.length),u.fill(1)):u=o,a!=null&&(a&a-1)!==0)throw new Error("Multiple ellipses in slice is not allowed.");let c=!1,l={dims:u.length,numAddAxisAfterEllipsis:0,begin:t.slice(),end:e.slice(),strides:u.slice(),beginMask:n,endMask:s,ellipsisMask:a,newAxisMask:i,shrinkAxisMask:p};for(let w=0;w<l.dims;w++)c&&(1<<w&i)!==0&&l.numAddAxisAfterEllipsis++,1<<w&a&&(c=!0);c||(l.ellipsisMask|=1<<l.dims,l.dims++);let m={dims:r.length,beginMask:0,endMask:0,beginValid:!1,endValid:!1};rz(l,m);let f=!0,d=!0,h=!0,g=[],x=[];for(let w=0;w<r.length;++w){if(m.strides[w]===0)throw Error(`strides[${w}] must be non-zero`);let I=!!(m.shrinkAxisMask&1<<w),N=r[w];if(N===-1){g.push(I?1:-1);continue}let E=[m.beginMask&1<<w,m.endMask&1<<w],$=[m.strides[w]>0?0:-1,m.strides[w]>0?N:N-1];if(I&&m.strides[w]<=0)throw Error("only stride 1 allowed on non-range indexing.");h=h&&m.strides[w]===1;let A=!!(m.beginMask&1<<w&&m.endMask&1<<w);if(m.beginValid&&m.endValid){if(I){let L=m.begin[w]<0?N+m.begin[w]:m.begin[w];if(m.begin[w]=L,m.end[w]=m.begin[w]+1,L<0||L>=N)throw Error(`slice index ${m.begin[w]} of dimension ${w} out of bounds.`)}else m.begin[w]=Dv(m.begin[w],0,m.strides[w],N,E,$),m.end[w]=Dv(m.end[w],1,m.strides[w],N,E,$);let M=m.strides[w]===1&&m.begin[w]===0&&m.end[w]===N;f=f&&M,d=d&&(w===0&&m.strides[w]===1||M)}else f=f&&m.strides[w]===1&&A,d=d&&(w===0&&m.strides[w]===1||A);let F,O=!1;if(m.beginValid&&m.endValid?(F=m.end[w]-m.begin[w],O=!0):I?(F=1,O=!0):A&&N>=0&&(m.strides[w]<0?F=-N:F=N,O=!0),O){let M;F===0||F<0!=m.strides[w]<0?M=0:M=Math.trunc(F/m.strides[w])+(F%m.strides[w]!==0?1:0),g.push(M)}else g.push(-1)}for(let w=0;w<m.finalShapeGatherIndices.length;++w){let I=m.finalShapeGatherIndices[w];I>=0?x.push(g[I]):I===fw&&x.push(1)}return{finalShapeSparse:x.filter((w,I)=>m.finalShapeGatherIndices[I]!==fw),finalShape:x,isIdentity:f,sliceDim0:d,isSimpleSlice:h,begin:m.begin,end:m.end,strides:m.strides}}function rz(r,t){t.beginMask=0,t.endMask=0,t.shrinkAxisMask=0;let e=0;t.beginValid=r.begin!=null,t.endValid=r.end!=null,t.begin=new Array(t.dims),t.end=new Array(t.dims),t.strides=new Array(t.dims),t.finalShapeGatherIndices=[],t.finalShapeGatherIndicesSparse=[],t.inputShapeGatherIndicesSparse=new Array(t.dims);for(let o=0;o<r.dims;o++)if(1<<o&r.ellipsisMask){let n=Math.min(t.dims-(r.dims-o)+1+r.numAddAxisAfterEllipsis,t.dims);for(;e<n;e++)t.begin[e]=0,t.end[e]=0,t.strides[e]=1,t.beginMask|=1<<e,t.endMask|=1<<e,t.finalShapeGatherIndices.push(e),t.finalShapeGatherIndicesSparse.push(-1),t.inputShapeGatherIndicesSparse[e]=o}else if(1<<o&r.newAxisMask)t.finalShapeGatherIndices.push(fw),t.finalShapeGatherIndicesSparse.push(-1);else{if(e===t.begin.length)throw Error(`Index out of range using input dim ${e}; input has only ${t.dims} dims, ${t.begin.length}.`);r.begin!=null&&(t.begin[e]=r.begin[o]),r.end!=null&&(t.end[e]=r.end[o]),t.strides[e]=r.strides[o],r.beginMask&1<<o&&(t.beginMask|=1<<e),r.endMask&1<<o&&(t.endMask|=1<<e),r.shrinkAxisMask&1<<o?(t.finalShapeGatherIndices.push(KW),t.finalShapeGatherIndicesSparse.push(-1),t.shrinkAxisMask|=1<<e):(t.finalShapeGatherIndices.push(e),t.finalShapeGatherIndicesSparse.push(o)),t.inputShapeGatherIndicesSparse[e]=o,e++}}function Dv(r,t,e,o,n,s){if(n[t])return e>0?s[t]:s[t+1&1];{let a=r<0?o+r:r;return a<s[0]?s[0]:a>s[1]?s[1]:a}}var dw={};Gt(dw,{Serializable:()=>Ql,SerializationMap:()=>jf,registerClass:()=>yr});var Ql=class{getClassName(){return this.constructor.className}static fromConfig(t,e){return new t(e)}},jf=class r{constructor(){this.classNameMap={}}static getMap(){return r.instance==null&&(r.instance=new r),r.instance}static register(t){r.getMap().classNameMap[t.className]=[t,t.fromConfig]}};function yr(r){_(r.className!=null,()=>"Class being registered does not have the static className property defined."),_(typeof r.className=="string",()=>"className is required to be a string, but got type "+typeof r.className),_(r.className.length>0,()=>"Class being registered has an empty-string as its className, which is disallowed."),jf.register(r)}var zv="3.21.0";var rr=class extends Ql{minimize(t,e=!1,o){let{value:n,grads:s}=this.computeGradients(t,o);if(o!=null){let a=o.map(i=>({name:i.name,tensor:s[i.name]}));this.applyGradients(a)}else this.applyGradients(s);return Te(s),e?n:(n.dispose(),null)}get iterations(){return this.iterations_==null&&(this.iterations_=0),this.iterations_}incrementIterations(){this.iterations_=this.iterations+1}computeGradients(t,e){return bf(t,e)}dispose(){this.iterations_!=null&&Te(this.iterations_)}async saveIterations(){return this.iterations_==null&&(this.iterations_=0),{name:"iter",tensor:dt(this.iterations_,"int32")}}async getWeights(){throw new Error("getWeights() is not implemented for this optimizer yet.")}async setWeights(t){throw new Error(`setWeights() is not implemented for this optimizer class ${this.getClassName()}`)}async extractIterations(t){return this.iterations_=(await t[0].tensor.data())[0],t.slice(1)}};Object.defineProperty(rr,Symbol.hasInstance,{value:r=>r.minimize!=null&&r.computeGradients!=null&&r.applyGradients!=null});var Ja=class extends rr{constructor(t,e,o=null){super(),this.learningRate=t,this.rho=e,this.epsilon=o,this.accumulatedGrads=[],this.accumulatedUpdates=[],o==null&&(this.epsilon=k.backend.epsilon())}applyGradients(t){(Array.isArray(t)?t.map(o=>o.name):Object.keys(t)).forEach((o,n)=>{let s=k.registeredVariables[o],a=!1;this.accumulatedGrads[n]==null&&(this.accumulatedGrads[n]={originalName:`${o}/accum_grad`,variable:St(()=>Ce(s).variable(a))}),this.accumulatedUpdates[n]==null&&(this.accumulatedUpdates[n]={originalName:`${o}/accum_var`,variable:St(()=>Ce(s).variable(a))});let i=Array.isArray(t)?t[n].tensor:t[o];if(i==null)return;let p=this.accumulatedGrads[n].variable,u=this.accumulatedUpdates[n].variable;St(()=>{let c=lt(et(p,this.rho),et(_e(i),1-this.rho)),l=et(Ot(je(lt(u,this.epsilon)),je(lt(p,this.epsilon))),i),m=lt(et(u,this.rho),et(_e(l),1-this.rho));p.assign(c),u.assign(m);let f=lt(et(l,-this.learningRate),s);s.assign(f)})}),this.incrementIterations()}dispose(){this.accumulatedUpdates!=null&&(Te(this.accumulatedGrads.map(t=>t.variable)),Te(this.accumulatedUpdates.map(t=>t.variable)))}async getWeights(){let t=[...this.accumulatedGrads,...this.accumulatedUpdates];return[await this.saveIterations()].concat(t.map(e=>({name:e.originalName,tensor:e.variable})))}async setWeights(t){t=await this.extractIterations(t);let e=t.length/2,o=!1;this.accumulatedGrads=t.slice(0,e).map(n=>({originalName:n.name,variable:n.tensor.variable(o)})),this.accumulatedUpdates=t.slice(e,e*2).map(n=>({originalName:n.name,variable:n.tensor.variable(o)}))}getConfig(){return{learningRate:this.learningRate,rho:this.rho,epsilon:this.epsilon}}static fromConfig(t,e){return new t(e.learningRate,e.rho,e.epsilon)}};Ja.className="Adadelta";yr(Ja);var ti=class extends rr{constructor(t,e=.1){super(),this.learningRate=t,this.initialAccumulatorValue=e,this.accumulatedGrads=[]}applyGradients(t){(Array.isArray(t)?t.map(o=>o.name):Object.keys(t)).forEach((o,n)=>{let s=k.registeredVariables[o];this.accumulatedGrads[n]==null&&(this.accumulatedGrads[n]={originalName:`${o}/accumulator`,variable:St(()=>$o(s.shape,this.initialAccumulatorValue).variable(!1))});let a=Array.isArray(t)?t[n].tensor:t[o];if(a==null)return;let i=this.accumulatedGrads[n].variable;St(()=>{let p=lt(i,_e(a));i.assign(p);let u=lt(et(Ot(a,je(lt(p,k.backend.epsilon()))),-this.learningRate),s);s.assign(u)})}),this.incrementIterations()}dispose(){this.accumulatedGrads!=null&&Te(this.accumulatedGrads.map(t=>t.variable))}async getWeights(){return[await this.saveIterations()].concat(this.accumulatedGrads.map(t=>({name:t.originalName,tensor:t.variable})))}async setWeights(t){t=await this.extractIterations(t);let e=!1;this.accumulatedGrads=t.map(o=>({originalName:o.name,variable:o.tensor.variable(e)}))}getConfig(){return{learningRate:this.learningRate,initialAccumulatorValue:this.initialAccumulatorValue}}static fromConfig(t,e){return new t(e.learningRate,e.initialAccumulatorValue)}};ti.className="Adagrad";yr(ti);var ei=class extends rr{constructor(t,e,o,n=null){super(),this.learningRate=t,this.beta1=e,this.beta2=o,this.epsilon=n,this.accumulatedFirstMoment=[],this.accumulatedSecondMoment=[],St(()=>{this.accBeta1=dt(e).variable(),this.accBeta2=dt(o).variable()}),n==null&&(this.epsilon=k.backend.epsilon())}applyGradients(t){let e=Array.isArray(t)?t.map(o=>o.name):Object.keys(t);St(()=>{let o=ht(1,this.accBeta1),n=ht(1,this.accBeta2);e.forEach((s,a)=>{let i=k.registeredVariables[s],p=!1;this.accumulatedFirstMoment[a]==null&&(this.accumulatedFirstMoment[a]={originalName:`${s}/m`,variable:St(()=>Ce(i).variable(p))}),this.accumulatedSecondMoment[a]==null&&(this.accumulatedSecondMoment[a]={originalName:`${s}/v`,variable:St(()=>Ce(i).variable(p))});let u=Array.isArray(t)?t[a].tensor:t[s];if(u==null)return;let c=this.accumulatedFirstMoment[a].variable,l=this.accumulatedSecondMoment[a].variable,m=lt(et(c,this.beta1),et(u,1-this.beta1)),f=lt(et(l,this.beta2),et(_e(u),1-this.beta2)),d=Ot(m,o),h=Ot(f,n);c.assign(m),l.assign(f);let g=lt(et(Ot(d,lt(je(h),this.epsilon)),-this.learningRate),i);i.assign(g)}),this.accBeta1.assign(et(this.accBeta1,this.beta1)),this.accBeta2.assign(et(this.accBeta2,this.beta2))}),this.incrementIterations()}dispose(){this.accBeta1.dispose(),this.accBeta2.dispose(),this.accumulatedFirstMoment!=null&&Te(this.accumulatedFirstMoment.map(t=>t.variable)),this.accumulatedSecondMoment!=null&&Te(this.accumulatedSecondMoment.map(t=>t.variable))}async getWeights(){let t=[...this.accumulatedFirstMoment,...this.accumulatedSecondMoment];return[await this.saveIterations()].concat(t.map(e=>({name:e.originalName,tensor:e.variable})))}async setWeights(t){t=await this.extractIterations(t),St(()=>{this.accBeta1.assign(to(this.beta1,this.iterations_+1)),this.accBeta2.assign(to(this.beta2,this.iterations_+1))});let e=t.length/2,o=!1;this.accumulatedFirstMoment=t.slice(0,e).map(n=>({originalName:n.name,variable:n.tensor.variable(o)})),this.accumulatedSecondMoment=t.slice(e,e*2).map(n=>({originalName:n.name,variable:n.tensor.variable(o)}))}getConfig(){return{learningRate:this.learningRate,beta1:this.beta1,beta2:this.beta2,epsilon:this.epsilon}}static fromConfig(t,e){return new t(e.learningRate,e.beta1,e.beta2,e.epsilon)}};ei.className="Adam";yr(ei);var ri=class extends rr{constructor(t,e,o,n=null,s=0){super(),this.learningRate=t,this.beta1=e,this.beta2=o,this.epsilon=n,this.decay=s,this.accumulatedFirstMoment=[],this.accumulatedWeightedInfNorm=[],St(()=>{this.iteration=dt(0).variable(),this.accBeta1=dt(e).variable()}),n==null&&(this.epsilon=k.backend.epsilon())}applyGradients(t){let e=Array.isArray(t)?t.map(o=>o.name):Object.keys(t);St(()=>{let o=ht(1,this.accBeta1),n=Ot(-this.learningRate,lt(et(this.iteration,this.decay),1));e.forEach((s,a)=>{let i=k.registeredVariables[s],p=!1;this.accumulatedFirstMoment[a]==null&&(this.accumulatedFirstMoment[a]={originalName:`${s}/m`,variable:Ce(i).variable(p)}),this.accumulatedWeightedInfNorm[a]==null&&(this.accumulatedWeightedInfNorm[a]={originalName:`${s}/v`,variable:Ce(i).variable(p)});let u=Array.isArray(t)?t[a].tensor:t[s];if(u==null)return;let c=this.accumulatedFirstMoment[a].variable,l=this.accumulatedWeightedInfNorm[a].variable,m=lt(et(c,this.beta1),et(u,1-this.beta1)),f=et(l,this.beta2),d=ke(u),h=gu(f,d);c.assign(m),l.assign(h);let g=lt(et(Ot(n,o),Ot(m,lt(h,this.epsilon))),i);i.assign(g)}),this.iteration.assign(lt(this.iteration,1)),this.accBeta1.assign(et(this.accBeta1,this.beta1))}),this.incrementIterations()}dispose(){this.accBeta1.dispose(),this.iteration.dispose(),this.accumulatedFirstMoment!=null&&Te(this.accumulatedFirstMoment.map(t=>t.variable)),this.accumulatedWeightedInfNorm!=null&&Te(this.accumulatedWeightedInfNorm.map(t=>t.variable))}async getWeights(){throw new Error("getWeights() is not implemented for Adamax yet.")}async setWeights(t){throw new Error("setWeights() is not implemented for Adamax yet.")}getConfig(){return{learningRate:this.learningRate,beta1:this.beta1,beta2:this.beta2,epsilon:this.epsilon,decay:this.decay}}static fromConfig(t,e){return new t(e.learningRate,e.beta1,e.beta2,e.epsilon,e.decay)}};ri.className="Adamax";yr(ri);var ps=class extends rr{constructor(t){super(),this.learningRate=t,this.setLearningRate(t)}applyGradients(t){(Array.isArray(t)?t.map(o=>o.name):Object.keys(t)).forEach((o,n)=>{let s=Array.isArray(t)?t[n].tensor:t[o];if(s==null)return;let a=k.registeredVariables[o];St(()=>{let i=lt(et(this.c,s),a);a.assign(i)})}),this.incrementIterations()}setLearningRate(t){this.learningRate=t,this.c!=null&&this.c.dispose(),this.c=kr(dt(-t))}dispose(){this.c.dispose()}async getWeights(){return[await this.saveIterations()]}async setWeights(t){if(t=await this.extractIterations(t),t.length!==0)throw new Error("SGD optimizer does not have settable weights.")}getConfig(){return{learningRate:this.learningRate}}static fromConfig(t,e){return new t(e.learningRate)}};ps.className="SGD";yr(ps);var oi=class extends ps{constructor(t,e,o=!1){super(t),this.learningRate=t,this.momentum=e,this.useNesterov=o,this.accumulations=[],this.m=dt(this.momentum)}applyGradients(t){(Array.isArray(t)?t.map(o=>o.name):Object.keys(t)).forEach((o,n)=>{let s=k.registeredVariables[o];this.accumulations[n]==null&&(this.accumulations[n]={originalName:`${o}/momentum`,variable:St(()=>Ce(s).variable(!1))});let a=this.accumulations[n].variable,i=Array.isArray(t)?t[n].tensor:t[o];i!=null&&St(()=>{let p,u=lt(et(this.m,a),i);this.useNesterov?p=lt(et(this.c,lt(i,et(u,this.m))),s):p=lt(et(this.c,u),s),a.assign(u),s.assign(p)})}),this.incrementIterations()}dispose(){this.m.dispose(),this.accumulations!=null&&Te(this.accumulations.map(t=>t.variable))}setMomentum(t){this.momentum=t}async getWeights(){return[await this.saveIterations()].concat(this.accumulations.map(t=>({name:t.originalName,tensor:t.variable})))}async setWeights(t){t=await this.extractIterations(t);let e=!1;this.accumulations=t.map(o=>({originalName:o.name,variable:o.tensor.variable(e)}))}getConfig(){return{learningRate:this.learningRate,momentum:this.momentum,useNesterov:this.useNesterov}}static fromConfig(t,e){return new t(e.learningRate,e.momentum,e.useNesterov)}};oi.className="Momentum";yr(oi);var ni=class extends rr{constructor(t,e=.9,o=0,n=null,s=!1){if(super(),this.learningRate=t,this.decay=e,this.momentum=o,this.epsilon=n,this.accumulatedMeanSquares=[],this.accumulatedMoments=[],this.accumulatedMeanGrads=[],this.centered=s,n==null&&(this.epsilon=k.backend.epsilon()),t==null)throw new Error("learningRate for RMSPropOptimizer must be defined.")}applyGradients(t){(Array.isArray(t)?t.map(o=>o.name):Object.keys(t)).forEach((o,n)=>{let s=k.registeredVariables[o],a=!1;this.accumulatedMeanSquares[n]==null&&(this.accumulatedMeanSquares[n]={originalName:`${o}/rms`,variable:St(()=>Ce(s).variable(a))}),this.accumulatedMoments[n]==null&&(this.accumulatedMoments[n]={originalName:`${o}/momentum`,variable:St(()=>Ce(s).variable(a))}),this.accumulatedMeanGrads[n]==null&&this.centered&&(this.accumulatedMeanGrads[n]={originalName:`${o}/mg`,variable:St(()=>Ce(s).variable(a))});let i=Array.isArray(t)?t[n].tensor:t[o];if(i==null)return;let p=this.accumulatedMeanSquares[n].variable,u=this.accumulatedMoments[n].variable;St(()=>{let c=lt(et(p,this.decay),et(_e(i),1-this.decay));if(this.centered){let l=this.accumulatedMeanGrads[n].variable,m=lt(et(l,this.decay),et(i,1-this.decay)),f=Ot(et(i,this.learningRate),je(ht(c,lt(_e(m),this.epsilon)))),d=lt(et(u,this.momentum),f);p.assign(c),l.assign(m),u.assign(d);let h=ht(s,d);s.assign(h)}else{let l=lt(et(p,this.decay),et(_e(i),1-this.decay)),m=lt(et(u,this.momentum),Ot(et(i,this.learningRate),je(lt(l,this.epsilon))));p.assign(l),u.assign(m);let f=ht(s,m);s.assign(f)}})}),this.incrementIterations()}dispose(){this.accumulatedMeanSquares!=null&&Te(this.accumulatedMeanSquares.map(t=>t.variable)),this.accumulatedMeanGrads!=null&&this.centered&&Te(this.accumulatedMeanGrads.map(t=>t.variable)),this.accumulatedMoments!=null&&Te(this.accumulatedMoments.map(t=>t.variable))}async getWeights(){let t=[...this.accumulatedMeanSquares,...this.accumulatedMoments];return this.centered&&t.push(...this.accumulatedMeanGrads),[await this.saveIterations()].concat(t.map(e=>({name:e.originalName,tensor:e.variable})))}async setWeights(t){t=await this.extractIterations(t);let e=this.centered?t.length/3:t.length/2,o=!1;this.accumulatedMeanSquares=t.slice(0,e).map(n=>({originalName:n.name,variable:n.tensor.variable(o)})),this.accumulatedMoments=t.slice(e,e*2).map(n=>({originalName:n.name,variable:n.tensor.variable(o)})),this.centered&&(this.accumulatedMeanGrads=t.slice(e*2,e*3).map(n=>({originalName:n.name,variable:n.tensor.variable(o)})))}getConfig(){return{learningRate:this.learningRate,decay:this.decay,momentum:this.momentum,epsilon:this.epsilon,centered:this.centered}}static fromConfig(t,e){return new t(e.learningRate,e.decay,e.momentum,e.epsilon,e.centered)}};ni.className="RMSProp";yr(ni);var no=class{static sgd(t){return new ps(t)}static momentum(t,e,o=!1){return new oi(t,e,o)}static rmsprop(t,e=.9,o=0,n=null,s=!1){return new ni(t,e,o,n,s)}static adam(t=.001,e=.9,o=.999,n=null){return new ei(t,e,o,n)}static adadelta(t=.001,e=.95,o=null){return new Ja(t,e,o)}static adamax(t=.002,e=.9,o=.999,n=null,s=0){return new ri(t,e,o,n,s)}static adagrad(t,e=.1){return new ti(t,e)}};var oz={sgd:no.sgd,momentum:no.momentum,adadelta:no.adadelta,adagrad:no.adagrad,rmsprop:no.rmsprop,adamax:no.adamax,adam:no.adam};var nz=typeof requestAnimationFrame<"u"?requestAnimationFrame:typeof setImmediate<"u"?setImmediate:r=>r();function Xf(){return new Promise(r=>nz(()=>r()))}var v={};Gt(v,{ERF_A1:()=>Iz,ERF_A2:()=>Cz,ERF_A3:()=>Sz,ERF_A4:()=>vz,ERF_A5:()=>Tz,ERF_P:()=>wz,PARALLELIZE_THRESHOLD:()=>Yf,RowPartitionType:()=>cs,SELU_SCALE:()=>bz,SELU_SCALEALPHA:()=>yz,applyActivation:()=>Au,assertAndGetBroadcastShape:()=>jt,assertAxesAreInnerMostDims:()=>S3,assertParamsConsistent:()=>sz,assignToTypedArray:()=>Az,axesAreInnerMostDims:()=>tb,calculateShapes:()=>tS,checkEinsumDimSizes:()=>Mz,checkPadOnDimRoundingMode:()=>ve,combineLocations:()=>_0,combineRaggedTensorToTensorShapes:()=>iz,complexWithEvenIndex:()=>_z,complexWithOddIndex:()=>Ez,computeConv2DInfo:()=>tu,computeConv3DInfo:()=>S0,computeDefaultPad:()=>By,computeDilation2DInfo:()=>yM,computeOptimalWindowSize:()=>lz,computeOutAndReduceShapes:()=>C3,computeOutShape:()=>az,computePool2DInfo:()=>Ly,computePool3DInfo:()=>bM,convertConv2DDataFormat:()=>v0,decodeEinsumEquation:()=>Oz,eitherStridesOrDilationsAreOne:()=>tr,expandShapeToKeepDim:()=>sa,exponent:()=>Dz,exponents:()=>Rz,fromStringArrayToUint8:()=>nG,fromUint8ToStringArray:()=>oG,getAxesPermutation:()=>v3,getBroadcastDims:()=>k0,getComplexWithIndex:()=>$z,getEinsumComputePath:()=>Lz,getEinsumPermutation:()=>Pz,getFusedBiasGradient:()=>$u,getFusedDyActivation:()=>Eu,getImageCenter:()=>mz,getInnerMostAxes:()=>N3,getPermuted:()=>dz,getRaggedRank:()=>pz,getReductionAxes:()=>yf,getReshaped:()=>fz,getReshapedPermuted:()=>hz,getRowPartitionTypesHelper:()=>uz,getSliceBeginCoords:()=>gz,getSliceSize:()=>xz,getSparseFillEmptyRowsIndicesDenseShapeMismatch:()=>zz,getSparseFillEmptyRowsNegativeIndexErrorMessage:()=>Gz,getSparseFillEmptyRowsOutOfRangeIndexErrorMessage:()=>Uz,getSparseReshapeEmptyTensorZeroOutputDimErrorMessage:()=>Kz,getSparseReshapeInputOutputMismatchErrorMessage:()=>Xz,getSparseReshapeInputOutputMultipleErrorMessage:()=>jz,getSparseReshapeMultipleNegativeOneOutputDimErrorMessage:()=>Hz,getSparseReshapeNegativeOutputDimErrorMessage:()=>qz,getSparseSegmentReductionIndicesOutOfRangeErrorMessage:()=>Jz,getSparseSegmentReductionNegativeSegmentIdsErrorMessage:()=>Yz,getSparseSegmentReductionNonIncreasingSegmentIdsErrorMessage:()=>Qz,getSparseSegmentReductionSegmentIdOutOfRangeErrorMessage:()=>Zz,getUndoAxesPermutation:()=>T3,isIdentityPermutation:()=>Bz,log:()=>OP,mergeRealAndImagArrays:()=>Nz,prepareAndValidate:()=>Rv,prepareSplitSize:()=>Wz,segment_util:()=>gw,shouldFuse:()=>Ru,slice_util:()=>ie,splitRealAndImagArrays:()=>kz,tupleValuesAreOne:()=>Ji,upcastType:()=>Ie,validateDefaultValueShape:()=>cz,validateInput:()=>kf,validateUpdateShape:()=>qb,warn:()=>Qn});function sz(r,t){let e=r[0].length;r.forEach((n,s)=>{_(n.length===e,()=>`Error in concat${e}D: rank of tensors[${s}] must be the same as the rank of the rest (${e})`)}),_(t>=0&&t<e,()=>`Error in concat${e}D: axis must be between 0 and ${e-1}.`);let o=r[0];r.forEach((n,s)=>{for(let a=0;a<e;a++)_(a===t||n[a]===o[a],()=>`Error in concat${e}D: Shape of tensors[${s}] (${n}) does not match the shape of the rest (${o}) along the non-concatenated axis ${s}.`)})}function az(r,t){let e=r[0].slice();for(let o=1;o<r.length;o++)e[t]+=r[o][t];return e}var cs;(function(r){r[r.FIRST_DIM_SIZE=0]="FIRST_DIM_SIZE",r[r.VALUE_ROWIDS=1]="VALUE_ROWIDS",r[r.ROW_LENGTHS=2]="ROW_LENGTHS",r[r.ROW_SPLITS=3]="ROW_SPLITS",r[r.ROW_LIMITS=4]="ROW_LIMITS",r[r.ROW_STARTS=5]="ROW_STARTS"})(cs||(cs={}));function iz(r,t,e){let o=new Array;if(e==null&&t==null)return o;if(t==null)for(;o.length<r+e.length;)o.push(-1);else o=t.slice();if(e==null)return o;if(r+e.length!==o.length)throw new Error(`rt input.shape and shape=${t} are incompatible: rt input.rank = ${r+e.length}, but shape.rank = ${o.length}`);for(let n=1;n<e.length;++n){let s=e[n],a=o[o.length-e.length+n],i=o[a];if(s>=0)if(i>=0){if(i!==s)throw new Error(`rt input.shape and shape=${t} are incompatible: rt input.shape[${n+r}] = ${s} but shape[${n+r}] = ${i}`)}else o[a]=s}return o}function uz(r){let t={FIRST_DIM_SIZE:cs.FIRST_DIM_SIZE,VALUE_ROWIDS:cs.VALUE_ROWIDS,ROW_LENGTHS:cs.ROW_LENGTHS,ROW_SPLITS:cs.ROW_SPLITS,ROW_LIMITS:cs.ROW_LIMITS,ROW_STARTS:cs.ROW_STARTS},e=[];for(let o of r)if(o in t)e.push(t[o]);else break;return e}function pz(r){return r.length===0?0:r[0]===cs.FIRST_DIM_SIZE?r.length-1:r.length}function cz(r,t){if(r==null||t==null)return;let e=r.length,o=t.length;if(e>=o)throw new Error(`defaultValue.shape=${r} and ragged tensor flatValues.shape=${t}, are incompatible: defaultValue.rank = ${e} must be less than ragged tensor input flatValues.rank = ${o})`);for(let n=0;n<Math.min(e,o-1);++n){let s=r[n],a=t[n+1];if(s>=0&&a>=0&&s!==1&&s!==a)throw new Error(`defaultValue.shape=${r}, and ragged tensor input flatValues.shape=${t} are incompatible: defaultValue.shape[${n-r.length}] = ${s} but ragged tensor input.flatValues.shape[${n-r.length}] = ${a}`)}}var Yf=30;function lz(r){return r<=Yf?r:fp(r,Math.floor(Math.sqrt(r)))}function mz(r,t,e){let o=e*(typeof r=="number"?r:r[0]),n=t*(typeof r=="number"?r:r[1]);return[o,n]}function fz(r,t,e,o=!0){let n=[];if(o)n=n.concat(t.slice(0)),n.push(r[0]/e),n=n.concat(r.slice(1));else{n=n.concat(r[0]);let s=t.length;for(let a=0;a<s;++a)n=n.concat([r[a+1]/t[a],t[a]]);n=n.concat(r.slice(s+1))}return n}function dz(r,t,e=!0){let o=[];if(e){o.push(t);for(let n=t+1;n<r;++n)n<=2*t?(o.push(n),o.push(n-(t+1))):o.push(n)}else{let n=[],s=[];for(let a=1;a<r;++a)a>=t*2+1||a%2===1?s.push(a):n.push(a);o.push(...n),o.push(0),o.push(...s)}return o}function hz(r,t,e,o=!0){let n=[];o?n.push(r[0]/e):n.push(r[0]*e);for(let s=1;s<r.length;++s)s<=t.length?o?n.push(t[s-1]*r[s]):n.push(r[s]/t[s-1]):n.push(r[s]);return n}function gz(r,t){let e=[0];for(let o=0;o<t;++o)e.push(r[o][0]);return e}function xz(r,t,e){let o=r.slice(0,1);for(let n=0;n<e;++n)o.push(r[n+1]-t[n][0]-t[n][1]);return o}var yz=1.7580993408473768,bz=1.0507009873554805;var wz=.3275911,Iz=.254829592,Cz=-.284496736,Sz=1.421413741,vz=-1.453152027,Tz=1.061405429;function Nz(r,t){if(r.length!==t.length)throw new Error(`Cannot merge real and imag arrays of different lengths. real:${r.length}, imag: ${t.length}.`);let e=new Float32Array(r.length*2);for(let o=0;o<e.length;o+=2)e[o]=r[o/2],e[o+1]=t[o/2];return e}function kz(r){let t=new Float32Array(r.length/2),e=new Float32Array(r.length/2);for(let o=0;o<r.length;o+=2)t[o/2]=r[o],e[o/2]=r[o+1];return{real:t,imag:e}}function _z(r){let t=Math.ceil(r.length/4),e=new Float32Array(t),o=new Float32Array(t);for(let n=0;n<r.length;n+=4)e[Math.floor(n/4)]=r[n],o[Math.floor(n/4)]=r[n+1];return{real:e,imag:o}}function Ez(r){let t=Math.floor(r.length/4),e=new Float32Array(t),o=new Float32Array(t);for(let n=2;n<r.length;n+=4)e[Math.floor(n/4)]=r[n],o[Math.floor(n/4)]=r[n+1];return{real:e,imag:o}}function $z(r,t){let e=r[t*2],o=r[t*2+1];return{real:e,imag:o}}function Az(r,t,e,o){r[o*2]=t,r[o*2+1]=e}function Rz(r,t){let e=new Float32Array(r/2),o=new Float32Array(r/2);for(let n=0;n<Math.ceil(r/2);n++){let s=(t?2:-2)*Math.PI*(n/r);e[n]=Math.cos(s),o[n]=Math.sin(s)}return{real:e,imag:o}}function Dz(r,t,e){let o=(e?2:-2)*Math.PI*(r/t),n=Math.cos(o),s=Math.sin(o);return{real:n,imag:s}}var hw="->",Fz=/->/g,Gv=",",Uv="...";function Oz(r,t){r=r.replace(/\s/g,"");let e=(r.length-r.replace(Fz,"").length)/hw.length;if(e<1)throw new Error("Equations without an arrow are not supported.");if(e>1)throw new Error(`Equation must contain exactly one arrow ("${hw}").`);let[o,n]=r.split(hw);_(o.indexOf(Uv)===-1,()=>`The ellipsis notation ("${Uv}") is not supported yet.`);let s=o.split(Gv),a=s.length;if(t!==a)throw new Error(`Expected ${a} input tensors, received ${t}`);if(a>2)throw new Error("Support for more than 2 input tensors is not implemented yet.");let i=[];for(let m=0;m<n.length;++m){let f=n[m];if(!s.some(d=>d.indexOf(f)!==-1))throw new Error(`Output subscripts contain the label ${f} not present in the input subscripts.`);i.indexOf(f)===-1&&i.push(f)}for(let m=0;m<o.length;++m){let f=o[m];i.indexOf(f)===-1&&f!==Gv&&i.push(f)}let p=new Array(s.length);for(let m=0;m<a;++m){if(new Set(s[m].split("")).size!==s[m].length)throw new Error(`Found duplicate axes in input component ${s[m]}. Support for duplicate axes in input is not implemented yet.`);p[m]=[];for(let f=0;f<s[m].length;++f)p[m].push(i.indexOf(s[m][f]))}let u=i.length,c=n.length,l=[];for(let m=c;m<u;++m)l.push(m);return{allDims:i,summedDims:l,idDims:p}}function Pz(r,t){let e=new Array(r);e.fill(-1);for(let n=0;n<t.length;++n)e[t[n]]=n;let o=[];for(let n=0;n<r;++n)e[n]===-1&&o.push(n);return e=e.filter(n=>n!==-1),{permutationIndices:e,expandDims:o}}function Mz(r,t,e){let o=new Array(r);for(let n=0;n<e.length;++n){let s=e[n].shape;for(let a=0;a<t[n].length;++a)o[t[n][a]]===void 0?o[t[n][a]]=s[a]:_(o[t[n][a]]===s[a],()=>`Expected dimension ${o[t[n][a]]} at axis ${a} of input shaped ${JSON.stringify(s)}, but got dimension ${s[a]}`)}}function Lz(r,t){let e=r,o=[],n=0;r.length===0&&e.push(-1),n=r.length+1;for(let a=0;a<n;++a)o.push([]);let s=[];for(let a=0;a<e.length;++a){let i=e[a],p=Vz(t,i);for(let u of p)s.indexOf(u)===-1&&(o[a].push(u),s.push(u))}return{path:e,steps:o}}function Bz(r){return r.every((t,e)=>t===e)}function Vz(r,t){let e=[];for(let o=0;o<r.length;++o)(r[o].length===0||r[o].indexOf(t)!==-1||t===-1)&&e.push(o);return e}function Wz(r,t,e=0){let o=[];if(typeof t=="number")_(r.shape[e]%t===0,()=>"Number of splits must evenly divide the axis."),o=new Array(t).fill(r.shape[e]/t);else{let n=t.reduce((a,i)=>(i===-1&&(a+=1),a),0);_(n<=1,()=>"There should be only one negative value in split array.");let s=t.indexOf(-1);if(s!==-1){let a=t.reduce((i,p)=>p>0?i+p:i);t[s]=r.shape[e]-a}_(r.shape[e]===t.reduce((a,i)=>a+i),()=>"The sum of sizes must match the size of the axis dimension."),o=t}return o}function zz(r){return`Received SparseTensor with denseShape[0] = 0 but
  indices.shape[0] = ${r}`}function Gz(r,t){return`indices(${r}, 0) is invalid: ${t} < 0`}function Uz(r,t,e){return`indices(${r}, 0) is invalid: ${t} >= ${e}`}function Hz(r,t){return`only one output dimension may be -1, not both ${r} and ${t}`}function qz(r,t){return`size ${r} must be non-negative, not ${t}`}function Kz(){return"reshape cannot infer the missing input size for an empty tensor unless all specified input sizes are non-zero"}function jz(r,t){let e=Mt(r),o=Mt(t);return`Input to reshape is a SparseTensor with ${e}
  dense values, but the requested shape requires a multiple of ${o}. inputShape=${r} outputShape= ${t}`}function Xz(r,t){let e=Mt(r),o=Mt(t);return`Input to reshape is a tensor with ${e} dense values, but the requested shape has ${o}. inputShape=${r} outputShape=${t}`}function Yz(){return"segment ids must be >= 0"}function Qz(){return"segment ids are not increasing"}function Zz(r,t){return`Segment id ${r} out of range [0, ${t}), possibly because segmentIds input is not sorted.`}function Jz(r,t,e){return`Bad: indices[${r}] == ${t} out of range [0, ${e})`}var gw={};Gt(gw,{collectGatherOpShapeInfo:()=>rG,computeOutShape:()=>eG,segOpComputeOptimalWindowSize:()=>tG});function tG(r,t){let e=!1,o;for(r<=Yf?(o=r,e=!0):o=fp(r,Math.floor(Math.sqrt(r)));!e;)o>t||o===r?e=!0:o=fp(r,o+1);return o}function eG(r,t,e){let o=[],n=r.length;for(let s=0;s<n;s++)s!==t?o.push(r[s]):o.push(e);return o}function rG(r,t,e,o){let n=t.shape.length,s=r.shape.length;if(o!==0&&(o<-n||o>n))throw new Error(`Expect batchDims in the range of [-${n}, ${n}], but got ${o}`);if(o<0&&(o+=n),o>s)throw new Error(`batchDims (${o}) must be less than rank(x) (
    ${s}).`);if(e<o)throw new Error(`batchDims (${o}) must be less than or equal to axis (${e}).`);for(let l=0;l<o;++l)if(r.shape[l]!==t.shape[l])throw new Error(`x.shape[${l}]: ${r.shape[l]} should be equal to indices.shape[${l}]: ${t.shape[l]}.`);let a=r.shape[e],i=[],p=1,u=1,c=1;for(let l=0;l<o;++l)i.push(r.shape[l]),p*=r.shape[l];for(let l=o;l<e;l++)i.push(r.shape[l]),u*=r.shape[l];for(let l=o;l<n;l++)i.push(t.shape[l]);for(let l=e+1;l<s;l++)i.push(r.shape[l]),c*=r.shape[l];return{batchSize:p,sliceSize:c,outerSize:u,dimSize:a,outputShape:i}}function oG(r){try{return r.map(t=>vp(t))}catch(t){throw new Error(`Failed to decode encoded string bytes into utf-8, error: ${t}`)}}function nG(r){return r.map(t=>Ka(t))}var ze={};Gt(ze,{nonMaxSuppressionV3Impl:()=>Rf,nonMaxSuppressionV4Impl:()=>Df,nonMaxSuppressionV5Impl:()=>Ff,whereImpl:()=>Nf});var Ou={},Qf={alpha:!1,antialias:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!1,depth:!1,stencil:!1,failIfMajorPerformanceCaveat:!0};function qv(r,t){Ou[r]=t}function Er(r,t){if(!(r in Ou)||t!=null){let o=aG(r,t);if(o!==null)Ou[r]=o;else return console.log("Could not get context for WebGL version",r),null}let e=Ou[r];return e==null||e.isContextLost()?(delete Ou[r],Er(r)):(e.disable(e.DEPTH_TEST),e.disable(e.STENCIL_TEST),e.disable(e.BLEND),e.disable(e.DITHER),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SAMPLE_COVERAGE),e.enable(e.SCISSOR_TEST),e.enable(e.CULL_FACE),e.cullFace(e.BACK),Ou[r])}function sG(r){if(typeof OffscreenCanvas<"u"&&r===2)return new OffscreenCanvas(300,150);if(typeof document<"u")return document.createElement("canvas");throw new Error("Cannot create a canvas in this context")}function aG(r,t){if(r!==1&&r!==2)throw new Error("Cannot get WebGL rendering context, WebGL is disabled.");let e=t??sG(r);return e.addEventListener("webglcontextlost",o=>{o.preventDefault(),delete Ou[r]},!1),P().getBool("SOFTWARE_WEBGL_ENABLED")&&(Qf.failIfMajorPerformanceCaveat=!1),r===1?e.getContext("webgl",Qf)||e.getContext("experimental-webgl",Qf):e.getContext("webgl2",Qf)}var si;(function(r){r[r.DENSE=0]="DENSE",r[r.SHARED_BATCH=1]="SHARED_BATCH"})(si||(si={}));var Qe;(function(r){r[r.RENDER=0]="RENDER",r[r.UPLOAD=1]="UPLOAD",r[r.PIXELS=2]="PIXELS",r[r.DOWNLOAD=3]="DOWNLOAD"})(Qe||(Qe={}));var Ge;(function(r){r[r.UNPACKED_FLOAT16=0]="UNPACKED_FLOAT16",r[r.UNPACKED_FLOAT32=1]="UNPACKED_FLOAT32",r[r.PACKED_4X1_UNSIGNED_BYTE=2]="PACKED_4X1_UNSIGNED_BYTE",r[r.PACKED_2X2_FLOAT32=3]="PACKED_2X2_FLOAT32",r[r.PACKED_2X2_FLOAT16=4]="PACKED_2X2_FLOAT16"})(Ge||(Ge={}));function Pu(r,t){return[t,r]}function Kv(r,t){return r*t}function Zl(r){let t=y.sizeFromShape(r),e=Math.ceil(t/4);return y.sizeToSquarishShape(e)}function ls(r,t){return[Math.max(1,Math.ceil(t/2)),Math.max(1,Math.ceil(r/2))]}function jv(r,t){let[e,o]=ls(r,t);return e*o*4}function Jl(r,t){let e=r,o,n,s,a,i,p,u,c,l,m;return P().getNumber("WEBGL_VERSION")===2?(o=e.R32F,n=e.R16F,s=e.RGBA16F,a=e.RGBA32F,i=e.RED,u=4,c=1,l=e.HALF_FLOAT,m=e.FLOAT,p=e.RGBA8):(o=r.RGBA,n=r.RGBA,s=r.RGBA,a=e.RGBA,i=r.RGBA,u=4,c=4,l=t!=null?t.HALF_FLOAT_OES:null,m=r.FLOAT,p=r.RGBA),{internalFormatFloat:o,internalFormatHalfFloat:n,internalFormatPackedHalfFloat:s,internalFormatPackedFloat:a,textureFormatFloat:i,downloadTextureFormat:p,downloadUnpackNumChannels:u,defaultNumChannels:c,textureTypeHalfFloat:l,textureTypeFloat:m}}function ft(r,t){let e=t();return P().getBool("DEBUG")&&iG(r),e}function iG(r){let t=r.getError();if(t!==r.NO_ERROR)throw new Error("WebGL Error: "+cG(r,t))}var uG=596e-10,pG=65504;function Xv(r){return!!(P().getBool("WEBGL_RENDER_FLOAT32_ENABLED")||r===0||uG<Math.abs(r)&&Math.abs(r)<pG)}function cG(r,t){switch(t){case r.NO_ERROR:return"NO_ERROR";case r.INVALID_ENUM:return"INVALID_ENUM";case r.INVALID_VALUE:return"INVALID_VALUE";case r.INVALID_OPERATION:return"INVALID_OPERATION";case r.INVALID_FRAMEBUFFER_OPERATION:return"INVALID_FRAMEBUFFER_OPERATION";case r.OUT_OF_MEMORY:return"OUT_OF_MEMORY";case r.CONTEXT_LOST_WEBGL:return"CONTEXT_LOST_WEBGL";default:return`Unknown error code ${t}`}}function tm(r,t){return ga(r,()=>r.getExtension(t),'Extension "'+t+'" not supported on this browser.')}function Yv(r,t){let e=ga(r,()=>r.createShader(r.VERTEX_SHADER),"Unable to create vertex WebGLShader.");if(ft(r,()=>r.shaderSource(e,t)),ft(r,()=>r.compileShader(e)),r.getShaderParameter(e,r.COMPILE_STATUS)===!1)throw console.log(r.getShaderInfoLog(e)),new Error("Failed to compile vertex shader.");return e}function Qv(r,t){let e=ga(r,()=>r.createShader(r.FRAGMENT_SHADER),"Unable to create fragment WebGLShader.");if(ft(r,()=>r.shaderSource(e,t)),ft(r,()=>r.compileShader(e)),P().get("ENGINE_COMPILE_ONLY"))return e;if(r.getShaderParameter(e,r.COMPILE_STATUS)===!1)throw Iw(t,r.getShaderInfoLog(e)),new Error("Failed to compile fragment shader.");return e}var lG=/ERROR: [0-9]+:([0-9]+):/g;function Iw(r,t){let e=lG.exec(t);if(e==null){console.log(`Couldn't parse line number in error: ${t}`),console.log(r);return}let o=+e[1],n=r.split(`
`),s=n.length.toString().length+2,a=n.map((l,m)=>y.rightPad((m+1).toString(),s)+l),i=0;for(let l=0;l<a.length;l++)i=Math.max(a[l].length,i);let p=a.slice(0,o-1),u=a.slice(o-1,o),c=a.slice(o);console.log(p.join(`
`)),console.log(t.split(`
`)[0]),console.log(`%c ${y.rightPad(u[0],i)}`,"border:1px solid red; background-color:#e3d2d2; color:#a61717"),console.log(c.join(`
`))}function Zv(r){return ga(r,()=>r.createProgram(),"Unable to create WebGLProgram.")}function Jv(r,t){if(ft(r,()=>r.linkProgram(t)),!P().get("ENGINE_COMPILE_ONLY")&&r.getProgramParameter(t,r.LINK_STATUS)===!1)throw console.log(r.getProgramInfoLog(t)),new Error("Failed to link vertex and fragment shaders.")}function Jf(r,t){if(ft(r,()=>r.validateProgram(t)),r.getProgramParameter(t,r.VALIDATE_STATUS)===!1)throw console.log(r.getProgramInfoLog(t)),new Error("Shader program validation failed.")}function tT(r,t){let e=ga(r,()=>r.createBuffer(),"Unable to create WebGLBuffer");return ft(r,()=>r.bindBuffer(r.ARRAY_BUFFER,e)),ft(r,()=>r.bufferData(r.ARRAY_BUFFER,t,r.STATIC_DRAW)),e}function eT(r,t){let e=ga(r,()=>r.createBuffer(),"Unable to create WebGLBuffer");return ft(r,()=>r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e)),ft(r,()=>r.bufferData(r.ELEMENT_ARRAY_BUFFER,t,r.STATIC_DRAW)),e}function rT(r){return ga(r,()=>r.createTexture(),"Unable to create WebGLTexture.")}function oT(r,t){let e=P().getNumber("WEBGL_MAX_TEXTURE_SIZE");if(r<=0||t<=0){let o=`[${r}x${t}]`;throw new Error("Requested texture size "+o+" is invalid.")}if(r>e||t>e){let o=`[${r}x${t}]`,n=`[${e}x${e}]`;throw new Error("Requested texture size "+o+" greater than WebGL maximum on this browser / GPU "+n+".")}}function nT(r){return ga(r,()=>r.createFramebuffer(),"Unable to create WebGLFramebuffer.")}function Cw(r,t,e,o,n,s,a){let i=r.getAttribLocation(t,e);return i===-1?!1:(ft(r,()=>r.bindBuffer(r.ARRAY_BUFFER,o)),ft(r,()=>r.vertexAttribPointer(i,n,r.FLOAT,!1,s,a)),ft(r,()=>r.enableVertexAttribArray(i)),!0)}function mG(r,t,e){dG(r,e),ft(r,()=>r.activeTexture(r.TEXTURE0+e)),ft(r,()=>r.bindTexture(r.TEXTURE_2D,t))}function sT(r,t,e){return ga(r,()=>r.getUniformLocation(t,e),'uniform "'+e+'" not present in program.')}function aT(r,t,e){return r.getUniformLocation(t,e)}function iT(r,t,e,o){ft(r,()=>mG(r,t,o)),ft(r,()=>r.uniform1i(e,o))}function td(r,t,e){ft(r,()=>r.bindFramebuffer(r.FRAMEBUFFER,e)),ft(r,()=>r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,t,0))}function Sw(r,t){ft(r,()=>r.bindFramebuffer(r.FRAMEBUFFER,t)),ft(r,()=>r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,null,0))}function em(r){let t=r.checkFramebufferStatus(r.FRAMEBUFFER);if(t!==r.FRAMEBUFFER_COMPLETE)throw new Error("Error binding framebuffer: "+fG(r,t))}function fG(r,t){switch(t){case r.FRAMEBUFFER_INCOMPLETE_ATTACHMENT:return"FRAMEBUFFER_INCOMPLETE_ATTACHMENT";case r.FRAMEBUFFER_INCOMPLETE_MISSING_ATTACHMENT:return"FRAMEBUFFER_INCOMPLETE_MISSING_ATTACHMENT";case r.FRAMEBUFFER_INCOMPLETE_DIMENSIONS:return"FRAMEBUFFER_INCOMPLETE_DIMENSIONS";case r.FRAMEBUFFER_UNSUPPORTED:return"FRAMEBUFFER_UNSUPPORTED";default:return`unknown error ${t}`}}function ga(r,t,e){let o=ft(r,()=>t());if(o==null)throw new Error(e);return o}function dG(r,t){let e=r.MAX_COMBINED_TEXTURE_IMAGE_UNITS-1,o=t+r.TEXTURE0;if(o<r.TEXTURE0||o>e){let n=`[gl.TEXTURE0, gl.TEXTURE${e}]`;throw new Error(`textureUnit must be in ${n}.`)}}function ai(r,t=2){return y.sizeFromShape(r.slice(0,r.length-t))}function ii(r){if(r.length===0)throw Error("Cannot get rows and columns of an empty shape array.");return[r.length>1?r[r.length-2]:1,r[r.length-1]]}function ed(r){let t=[1,1,1];return r.length===0||r.length===1&&r[0]===1||(t=[ai(r),...ii(r)]),t}function uT(r,t=!1){let e=P().getNumber("WEBGL_MAX_TEXTURE_SIZE"),o=P().getNumber("WEBGL_MAX_SIZE_FOR_NARROW_TEXTURE");o===1/0&&P().getBool("WEBGL_AUTO_SQUARIFY_NARROW_TEXTURE_SHAPE")&&(o=e/2),t&&(e=e*2,o=o*2,r=r.map((i,p)=>p>=r.length-2?y.nearestLargerEven(r[p]):r[p]),r.length===1&&(r=[2,r[0]])),r.length!==2&&(r=y.squeezeShape(r).newShape);let n=y.sizeFromShape(r),s=null;r.length<=1&&n<=e?s=[1,n]:r.length===2&&r[0]<=e&&r[1]<=e?s=r:r.length===3&&r[0]*r[1]<=e&&r[2]<=e?s=[r[0]*r[1],r[2]]:r.length===3&&r[0]<=e&&r[1]*r[2]<=e?s=[r[0],r[1]*r[2]]:r.length===4&&r[0]*r[1]*r[2]<=e&&r[3]<=e?s=[r[0]*r[1]*r[2],r[3]]:r.length===4&&r[0]<=e&&r[1]*r[2]*r[3]<=e&&(s=[r[0],r[1]*r[2]*r[3]]);let a=s!=null&&Math.max(...s)>o&&Math.min(...s)<=(t?2:1)&&Math.min(...s)>0;if(s==null||a)if(t){let i=ai(r),p=2,u=2;r.length&&([p,u]=ii(r)),n=i*(p/2)*(u/2),s=y.sizeToSquarishShape(n).map(c=>c*2)}else s=y.sizeToSquarishShape(n);return s}function Zf(r){return r%2===0}function Mu(r,t){if(r=r.slice(-2),t=t.slice(-2),y.arraysEqual(r,t)||!r.length||!t.length||r[0]===0||r[1]===0||t[0]===0||t[1]===0)return!0;if(r.length!==t.length){let e=r.slice(-1)[0],o=t.slice(-1)[0];if(e===o||Zf(e)&&Zf(o)&&(r[0]===1||t[0]===1))return!0}return r[1]===t[1]&&Zf(r[0])&&Zf(t[0])}var yw,bw;function pT(r){if(yw==null){let t=Er(r);yw=t.getParameter(t.MAX_TEXTURE_SIZE)}return yw}function cT(r){if(bw==null){let t=Er(r);bw=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS)}return Math.min(16,bw)}function lT(r){if(r===0)return 0;let t,e=Er(r);return Gr(e,"EXT_disjoint_timer_query_webgl2")&&r===2?t=2:Gr(e,"EXT_disjoint_timer_query")?t=1:t=0,t}function Gr(r,t){return r.getExtension(t)!=null}function vw(r){try{if(Er(r)!=null)return!0}catch(t){return console.log("Error when getting WebGL context: ",t),!1}return!1}function mT(r){if(r===0)return!1;let t=Er(r);if(r===1){if(!Gr(t,"OES_texture_float"))return!1}else if(!Gr(t,"EXT_color_buffer_float"))return!1;return ww(t)}function fT(r){if(r===0)return!1;let t=Er(r);if(r===1){if(!Gr(t,"OES_texture_float")||!Gr(t,"WEBGL_color_buffer_float"))return!1}else{if(Gr(t,"EXT_color_buffer_float"))return ww(t);let o="EXT_color_buffer_half_float";if(Gr(t,o)){let n=t.getExtension(o);return hG(t,n)}return!1}return ww(t)}function ww(r){let t=Jl(r),e=r.createTexture();r.bindTexture(r.TEXTURE_2D,e),r.texImage2D(r.TEXTURE_2D,0,t.internalFormatFloat,1,1,0,t.textureFormatFloat,t.textureTypeFloat,null);let s=r.createFramebuffer();r.bindFramebuffer(r.FRAMEBUFFER,s),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,e,0);let a=r.checkFramebufferStatus(r.FRAMEBUFFER)===r.FRAMEBUFFER_COMPLETE;return r.bindTexture(r.TEXTURE_2D,null),r.bindFramebuffer(r.FRAMEBUFFER,null),r.deleteTexture(e),r.deleteFramebuffer(s),a}function hG(r,t){let e=Jl(r,t),o=r.createTexture();r.bindTexture(r.TEXTURE_2D,o),r.texImage2D(r.TEXTURE_2D,0,e.internalFormatHalfFloat,1,1,0,e.textureFormatFloat,e.textureTypeHalfFloat,null);let a=r.createFramebuffer();r.bindFramebuffer(r.FRAMEBUFFER,a),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,o,0);let i=r.checkFramebufferStatus(r.FRAMEBUFFER)===r.FRAMEBUFFER_COMPLETE;return r.bindTexture(r.TEXTURE_2D,null),r.bindFramebuffer(r.FRAMEBUFFER,null),r.deleteTexture(o),r.deleteFramebuffer(a),i}function dT(r){return r!==2?!1:Er(r).fenceSync!=null}function ms(r,t){Array.isArray(r)||(r=[r]),r.forEach(e=>{e!=null&&y.assert(e.dtype!=="complex64",()=>`${t} does not support complex64 tensors in the WebGL backend.`)})}var gt=P();gt.registerFlag("HAS_WEBGL",()=>gt.getNumber("WEBGL_VERSION")>0);gt.registerFlag("WEBGL_VERSION",()=>vw(2)?2:vw(1)?1:0);gt.registerFlag("WEBGL_CHECK_NUMERICAL_PROBLEMS",()=>!1);gt.registerFlag("WEBGL_BUFFER_SUPPORTED",()=>gt.get("WEBGL_VERSION")===2);gt.registerFlag("WEBGL_CPU_FORWARD",()=>!0);gt.registerFlag("WEBGL_FORCE_F16_TEXTURES",()=>!1);gt.registerFlag("WEBGL_PACK",()=>gt.getBool("HAS_WEBGL"));gt.registerFlag("WEBGL_PACK_NORMALIZATION",()=>gt.getBool("WEBGL_PACK"));gt.registerFlag("WEBGL_PACK_CLIP",()=>gt.getBool("WEBGL_PACK"));gt.registerFlag("WEBGL_PACK_DEPTHWISECONV",()=>gt.getBool("WEBGL_PACK"));gt.registerFlag("WEBGL_PACK_BINARY_OPERATIONS",()=>gt.getBool("WEBGL_PACK"));gt.registerFlag("WEBGL_PACK_UNARY_OPERATIONS",()=>gt.getBool("WEBGL_PACK"));gt.registerFlag("WEBGL_PACK_ARRAY_OPERATIONS",()=>gt.getBool("WEBGL_PACK"));gt.registerFlag("WEBGL_PACK_IMAGE_OPERATIONS",()=>gt.getBool("WEBGL_PACK"));gt.registerFlag("WEBGL_PACK_REDUCE",()=>gt.getBool("WEBGL_PACK"));gt.registerFlag("WEBGL_LAZILY_UNPACK",()=>gt.getBool("WEBGL_PACK"));gt.registerFlag("WEBGL_CONV_IM2COL",()=>gt.getBool("WEBGL_PACK"));gt.registerFlag("WEBGL_MAX_TEXTURE_SIZE",()=>pT(gt.getNumber("WEBGL_VERSION")));gt.registerFlag("WEBGL_MAX_TEXTURES_IN_SHADER",()=>cT(gt.getNumber("WEBGL_VERSION")));gt.registerFlag("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION",()=>{let r=gt.getNumber("WEBGL_VERSION");return r===0?0:lT(r)});gt.registerFlag("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE",()=>gt.getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")>0&&!da.isMobile());gt.registerFlag("WEBGL_RENDER_FLOAT32_CAPABLE",()=>mT(gt.getNumber("WEBGL_VERSION")));gt.registerFlag("WEBGL_RENDER_FLOAT32_ENABLED",()=>gt.getBool("WEBGL_FORCE_F16_TEXTURES")?!1:gt.getBool("WEBGL_RENDER_FLOAT32_CAPABLE"));gt.registerFlag("WEBGL_DOWNLOAD_FLOAT_ENABLED",()=>fT(gt.getNumber("WEBGL_VERSION")));gt.registerFlag("WEBGL_FENCE_API_ENABLED",()=>dT(gt.getNumber("WEBGL_VERSION")));gt.registerFlag("WEBGL_SIZE_UPLOAD_UNIFORM",()=>gt.getBool("WEBGL_RENDER_FLOAT32_ENABLED")?4:0);gt.registerFlag("WEBGL_DELETE_TEXTURE_THRESHOLD",()=>-1,r=>{if(r<0&&r!==-1)throw new Error(`WEBGL_DELETE_TEXTURE_THRESHOLD must be -1 (indicating never delete) or at least 0, but got ${r}.`)});gt.registerFlag("WEBGL_FLUSH_THRESHOLD",()=>da.isMobile()?1:-1,r=>{if(r<0&&r!==-1)throw new Error(`WEBGL_FLUSH_THRESHOLD must be -1 (indicating never manual flush) or at least 0, but got ${r}.`)});gt.registerFlag("CPU_HANDOFF_SIZE_THRESHOLD",()=>128);gt.registerFlag("WEBGL_USE_SHAPES_UNIFORMS",()=>!1);gt.registerFlag("TOPK_LAST_DIM_CPU_HANDOFF_SIZE_THRESHOLD",()=>1e5);gt.registerFlag("TOPK_K_CPU_HANDOFF_THRESHOLD",()=>128);gt.registerFlag("WEBGL_EXP_CONV",()=>!1);gt.registerFlag("SOFTWARE_WEBGL_ENABLED",()=>gt.getBool("IS_TEST"));gt.registerFlag("WEBGL_MAX_SIZE_FOR_NARROW_TEXTURE",()=>1/0);gt.registerFlag("WEBGL_AUTO_SQUARIFY_NARROW_TEXTURE_SHAPE",()=>!1);gt.registerFlag("WEBGL2_ISNAN_CUSTOM",()=>!1);function ce(){let r,t,e,o,n,s,a,i,p,u;return P().getNumber("WEBGL_VERSION")===2?(r="#version 300 es",t="in",e="out",o="in",n="texture",s="outputColor",a="out vec4 outputColor;",i=P().getBool("WEBGL2_ISNAN_CUSTOM")?`
      bool isnan_custom(float val) {
        uint floatToUint = floatBitsToUint(val);
        return (floatToUint & 0x7fffffffu) > 0x7f800000u;
      }

      bvec4 isnan_custom(vec4 val) {
        return bvec4(isnan_custom(val.x),
          isnan_custom(val.y), isnan_custom(val.z), isnan_custom(val.w));
      }

      #define isnan(value) isnan_custom(value)
    `:"",p="",u=`
      #define round(value) newRound(value)
      int newRound(float value) {
        return int(floor(value + 0.5));
      }

      ivec4 newRound(vec4 value) {
        return ivec4(floor(value + vec4(0.5)));
      }
    `):(r="",t="attribute",e="varying",o="varying",n="texture2D",s="gl_FragColor",a="",i=`
      #define isnan(value) isnan_custom(value)
      bool isnan_custom(float val) {
        return (val > 0. || val < 1. || val == 0.) ? false : true;
      }
      bvec4 isnan_custom(vec4 val) {
        return bvec4(isnan(val.x), isnan(val.y), isnan(val.z), isnan(val.w));
      }
    `,p=`
      uniform float INFINITY;

      bool isinf(float val) {
        return abs(val) == INFINITY;
      }
      bvec4 isinf(vec4 val) {
        return equal(abs(val), vec4(INFINITY));
      }
    `,u=`
      int round(float value) {
        return int(floor(value + 0.5));
      }

      ivec4 round(vec4 value) {
        return ivec4(floor(value + vec4(0.5)));
      }
    `),{version:r,attribute:t,varyingVs:e,varyingFs:o,texture2D:n,output:s,defineOutput:a,defineSpecialNaN:i,defineSpecialInf:p,defineRound:u}}function Po(r,t,e="index"){let o=y.computeStrides(t);return o.map((n,s)=>{let a=`int ${r[s]} = ${e} / ${n}`,i=s===o.length-1?`int ${r[s+1]} = ${e} - ${r[s]} * ${n}`:`index -= ${r[s]} * ${n}`;return`${a}; ${i};`}).join("")}function Lu(r,t,e="index"){let o=y.computeStrides(t);return o.map((n,s)=>{let a=`int ${r[s]} = ${e} / outShapeStrides[${s}]`,i=s===o.length-1?`int ${r[s+1]} = ${e} - ${r[s]} * outShapeStrides[${s}]`:`index -= ${r[s]} * outShapeStrides[${s}]`;return`${a}; ${i};`}).join("")}function gG(r,t){let e=r.length,o=r.map(s=>`${t}[${s}]`),n=new Array(e-1);n[e-2]=o[e-1];for(let s=e-3;s>=0;--s)n[s]=`(${n[s+1]} * ${o[s+1]})`;return n}function hT(r,t,e="index"){let o=r.map((s,a)=>a),n=gG(o,t);return n.map((s,a)=>{let i=`int ${r[a]} = ${e} / ${n[a]}`,p=a===n.length-1?`int ${r[a+1]} = ${e} - ${r[a]} * ${n[a]}`:`index -= ${r[a]} * ${n[a]}`;return`${i}; ${p};`}).join("")}function Pp(r){let t=y.computeStrides(r).map(e=>e.toString());return`
  int getFlatIndex(ivec3 coords) {
    return coords.x * ${t[0]} + coords.y * ${t[1]} + coords.z;
  }
`}function Mp(){return`
  int getFlatIndex(ivec3 coords) {
    return coords.x * outShapeStrides[0] + coords.y * outShapeStrides[1] + coords.z;
  }
`}var od=`
  const float FLOAT_MAX = 1.70141184e38;
  const float FLOAT_MIN = 1.17549435e-38;

  lowp vec4 encode_float(highp float v) {
    if (isnan(v)) {
      return vec4(255, 255, 255, 255);
    }

    highp float av = abs(v);

    if(av < FLOAT_MIN) {
      return vec4(0.0, 0.0, 0.0, 0.0);
    } else if(v > FLOAT_MAX) {
      return vec4(0.0, 0.0, 128.0, 127.0) / 255.0;
    } else if(v < -FLOAT_MAX) {
      return vec4(0.0, 0.0,  128.0, 255.0) / 255.0;
    }

    highp vec4 c = vec4(0,0,0,0);

    highp float e = floor(log2(av));
    highp float m = exp2(fract(log2(av))) - 1.0;

    c[2] = floor(128.0 * m);
    m -= c[2] / 128.0;
    c[1] = floor(32768.0 * m);
    m -= c[1] / 32768.0;
    c[0] = floor(8388608.0 * m);

    highp float ebias = e + 127.0;
    c[3] = floor(ebias / 2.0);
    ebias -= c[3] * 2.0;
    c[2] += floor(ebias) * 128.0;

    c[3] += 128.0 * step(0.0, -v);

    return c / 255.0;
  }
`;var{getBroadcastDims:gT}=v;function xT(r,t,e){let o=[];if(r.forEach(f=>{let d=y.sizeFromShape(f.shapeInfo.logicalShape);if(f.shapeInfo.isUniform?o.push(`uniform float ${f.name}${d>1?`[${d}]`:""};`):(o.push(`uniform sampler2D ${f.name};`),o.push(`uniform int offset${f.name};`)),e.enableShapeUniforms){let{uniformShape:h}=nd(e.packedInputs,f.shapeInfo.logicalShape,f.shapeInfo.texShape);switch(h.length){case 1:o.push(`uniform int ${f.name}Shape;`);break;case 2:o.push(`uniform ivec2 ${f.name}Shape;`);break;case 3:o.push(`uniform ivec3 ${f.name}Shape;`);break;case 4:o.push(`uniform ivec4 ${f.name}Shape;`);break;default:break}o.push(`uniform ivec2 ${f.name}TexShape;`)}}),e.enableShapeUniforms){switch(t.logicalShape.length){case 1:o.push("uniform int outShape;");break;case 2:o.push("uniform ivec2 outShape;"),o.push("uniform int outShapeStrides;");break;case 3:o.push("uniform ivec3 outShape;"),o.push("uniform ivec2 outShapeStrides;");break;case 4:o.push("uniform ivec4 outShape;"),o.push("uniform ivec3 outShapeStrides;");break;default:break}o.push("uniform ivec2 outTexShape;")}e.customUniforms&&e.customUniforms.forEach(f=>{o.push(`uniform ${f.type} ${f.name}${f.arrayIndex?`[${f.arrayIndex}]`:""};`)});let n=o.join(`
`),s=r.map(f=>xG(f,t,e.packedInputs,e.enableShapeUniforms)).join(`
`),a=t.texShape,i=ce(),p=wG(i),u,c,l=SG(i);return t.isPacked?(u=yG(t.logicalShape,a,e.enableShapeUniforms),c=CG(i)):(u=bG(t.logicalShape,a,e.enableShapeUniforms),c=IG(i)),e.packedInputs&&(l+=kG),[l,p,c,n,u,s,e.userCode].join(`
`)}function Bp(r,t=!1){let e=r.shapeInfo.logicalShape;switch(e.length){case 0:return BG(r,t);case 1:return WG(r,t);case 2:return GG(r,t);case 3:return HG(r,t);case 4:return KG(r,t);case 5:return jG(r);case 6:return XG(r);default:throw new Error(`${e.length}-D input sampling is not yet supported`)}}function yT(r,t){switch(r.shapeInfo.logicalShape.length){case 0:return LG(r);case 1:return VG(r,t);case 2:return zG(r,t);case 3:return UG(r,t);default:return qG(r,t)}}function xG(r,t,e=!1,o){let n="";e?n+=yT(r,o):n+=Bp(r,o);let s=r.shapeInfo.logicalShape,a=t.logicalShape;return s.length<=a.length&&(e?n+=YG(r,t):n+=QG(r,t)),n}function yG(r,t,e){switch(r.length){case 0:return bT();case 1:return _G(r,t,e);case 2:return PG(r,t,e);case 3:return $G(r,t,e);default:return RG(r,t,e)}}function bG(r,t,e){switch(r.length){case 0:return bT();case 1:return EG(r,t,e);case 2:return MG(r,t,e);case 3:return AG(r,t,e);case 4:return DG(r,t,e);case 5:return FG(r,t);case 6:return OG(r,t);default:throw new Error(`${r.length}-D output sampling is not yet supported`)}}function wG(r){return`
    float sampleTexture(sampler2D textureSampler, vec2 uv) {
      return ${r.texture2D}(textureSampler, uv).r;
    }
  `}function IG(r){return`
    void setOutput(float val) {
      ${r.output} = vec4(val, 0, 0, 0);
    }
  `}function CG(r){return`
    void setOutput(vec4 val) {
      ${r.output} = val;
    }
  `}function SG(r){return`${r.version}
    precision highp float;
    precision highp int;
    precision highp sampler2D;
    ${r.varyingFs} vec2 resultUV;
    ${r.defineOutput}
    const vec2 halfCR = vec2(0.5, 0.5);

    struct ivec5
    {
      int x;
      int y;
      int z;
      int w;
      int u;
    };

    struct ivec6
    {
      int x;
      int y;
      int z;
      int w;
      int u;
      int v;
    };

    uniform float NAN;
    ${r.defineSpecialNaN}
    ${r.defineSpecialInf}
    ${r.defineRound}

    int imod(int x, int y) {
      return x - y * (x / y);
    }

    int idiv(int a, int b, float sign) {
      int res = a / b;
      int mod = imod(a, b);
      if (sign < 0. && mod != 0) {
        res -= 1;
      }
      return res;
    }

    //Based on the work of Dave Hoskins
    //https://www.shadertoy.com/view/4djSRW
    #define HASHSCALE1 443.8975
    float random(float seed){
      vec2 p = resultUV * seed;
      vec3 p3  = fract(vec3(p.xyx) * HASHSCALE1);
      p3 += dot(p3, p3.yzx + 19.19);
      return fract((p3.x + p3.y) * p3.z);
    }

    ${vG}
    ${TG}
    ${NG}
  `}var vG=`
vec2 uvFromFlat(int texNumR, int texNumC, int index) {
  int texR = index / texNumC;
  int texC = index - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
vec2 packedUVfrom1D(int texNumR, int texNumC, int index) {
  int texelIndex = index / 2;
  int texR = texelIndex / texNumC;
  int texC = texelIndex - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
`,TG=`
vec2 packedUVfrom2D(int texelsInLogicalRow, int texNumR,
  int texNumC, int row, int col) {
  int texelIndex = (row / 2) * texelsInLogicalRow + (col / 2);
  int texR = texelIndex / texNumC;
  int texC = texelIndex - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
`,NG=`
vec2 packedUVfrom3D(int texNumR, int texNumC,
    int texelsInBatch, int texelsInLogicalRow, int b,
    int row, int col) {
  int index = b * texelsInBatch + (row / 2) * texelsInLogicalRow + (col / 2);
  int texR = index / texNumC;
  int texC = index - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
`,kG=`
  float getChannel(vec4 frag, vec2 innerDims) {
    vec2 modCoord = mod(innerDims, 2.);
    return modCoord.x == 0. ?
      (modCoord.y == 0. ? frag.r : frag.g) :
      (modCoord.y == 0. ? frag.b : frag.a);
  }
  float getChannel(vec4 frag, int dim) {
    float modCoord = mod(float(dim), 2.);
    return modCoord == 0. ? frag.r : frag.g;
  }
`;function bT(){return`
    int getOutputCoords() {
      return 0;
    }
  `}function _G(r,t,e){let o=[Math.ceil(t[0]/2),Math.ceil(t[1]/2)];return o[0]===1?e?`
      int getOutputCoords() {
        return 2 * int(resultUV.x * ceil(float(outTexShape[1]) / 2.0));
      }
    `:`
      int getOutputCoords() {
        return 2 * int(resultUV.x * ${o[1]}.0);
      }
    `:o[1]===1?e?`
      int getOutputCoords() {
        return 2 * int(resultUV.y * ceil(float(outTexShape[0]) / 2.0));
      }
    `:`
      int getOutputCoords() {
        return 2 * int(resultUV.y * ${o[0]}.0);
      }
    `:e?`
    int getOutputCoords() {
      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(packedTexShape[0], packedTexShape[1]));
      return 2 * (resTexRC.x * packedTexShape[1] + resTexRC.y);
    }
  `:`
    int getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${o[0]}, ${o[1]}));
      return 2 * (resTexRC.x * ${o[1]} + resTexRC.y);
    }
  `}function EG(r,t,e){return t[0]===1?e?`
      int getOutputCoords() {
        return int(resultUV.x * float(outTexShape[1]));
      }
    `:`
      int getOutputCoords() {
        return int(resultUV.x * ${t[1]}.0);
      }
    `:t[1]===1?e?`
      int getOutputCoords() {
        return int(resultUV.y * float(outTexShape[0]));
      }
    `:`
      int getOutputCoords() {
        return int(resultUV.y * ${t[0]}.0);
      }
    `:e?`
    int getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(outTexShape[0], outTexShape[1]));
      return resTexRC.x * outTexShape[1] + resTexRC.y;
    }
  `:`
    int getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${t[0]}, ${t[1]}));
      return resTexRC.x * ${t[1]} + resTexRC.y;
    }
  `}function $G(r,t,e){if(e)return`
    ivec3 getOutputCoords() {
      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
      int texelsInLogicalRow = int(ceil(float(outShape[2]) / 2.0));
      int texelsInBatch = texelsInLogicalRow * int(ceil(float(outShape[1]) / 2.0));
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(packedTexShape[0], packedTexShape[1]));
      int index = resTexRC.x * packedTexShape[1] + resTexRC.y;

      int b = index / texelsInBatch;
      index -= b * texelsInBatch;

      int r = 2 * (index / texelsInLogicalRow);
      int c = imod(index, texelsInLogicalRow) * 2;

      return ivec3(b, r, c);
    }
  `;let o=[Math.ceil(t[0]/2),Math.ceil(t[1]/2)],n=Math.ceil(r[2]/2),s=n*Math.ceil(r[1]/2);return`
    ivec3 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${o[0]}, ${o[1]}));
      int index = resTexRC.x * ${o[1]} + resTexRC.y;

      int b = index / ${s};
      index -= b * ${s};

      int r = 2 * (index / ${n});
      int c = imod(index, ${n}) * 2;

      return ivec3(b, r, c);
    }
  `}function AG(r,t,e){if(e)return`
  ivec3 getOutputCoords() {
    ivec2 resTexRC = ivec2(resultUV.yx *
                           vec2(outTexShape[0], outTexShape[1]));
    int index = resTexRC.x * outTexShape[1] + resTexRC.y;
    ${Lu(["r","c","d"],r)}
    return ivec3(r, c, d);
  }
`;let o=Po(["r","c","d"],r);return`
    ivec3 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${t[0]}, ${t[1]}));
      int index = resTexRC.x * ${t[1]} + resTexRC.y;
      ${o}
      return ivec3(r, c, d);
    }
  `}function RG(r,t,e){if(e)return`
    ivec4 getOutputCoords() {
      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(packedTexShape[0], packedTexShape[1]));
      int index = resTexRC.x * packedTexShape[1] + resTexRC.y;

      int texelsInLogicalRow = int(ceil(float(outShape[3]) / 2.0));
      int texelsInBatch = texelsInLogicalRow * int(ceil(float(outShape[2]) / 2.0));
      int texelsInBatchN = texelsInBatch * outShape[1];

      int b2 = index / texelsInBatchN;
      index -= b2 * texelsInBatchN;

      int b = index / texelsInBatch;
      index -= b * texelsInBatch;

      int r = 2 * (index / texelsInLogicalRow);
      int c = imod(index, texelsInLogicalRow) * 2;

      return ivec4(b2, b, r, c);
    }
  `;let o=[Math.ceil(t[0]/2),Math.ceil(t[1]/2)],n=Math.ceil(r[r.length-1]/2),s=n*Math.ceil(r[r.length-2]/2),a=s,i="",p="b, r, c";for(let u=2;u<r.length-1;u++)a*=r[r.length-u-1],i=`
      int b${u} = index / ${a};
      index -= b${u} * ${a};
    `+i,p=`b${u}, `+p;return`
    ivec${r.length} getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${o[0]}, ${o[1]}));
      int index = resTexRC.x * ${o[1]} + resTexRC.y;

      ${i}

      int b = index / ${s};
      index -= b * ${s};

      int r = 2 * (index / ${n});
      int c = imod(index, ${n}) * 2;

      return ivec${r.length}(${p});
    }
  `}function DG(r,t,e){if(e)return`
    ivec4 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
        vec2(outTexShape[0], outTexShape[1]));
      int index = resTexRC.x * outTexShape[1] + resTexRC.y;
      ${Lu(["r","c","d","d2"],r)}
      return ivec4(r, c, d, d2);
    }
  `;let o=Po(["r","c","d","d2"],r);return`
    ivec4 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
        vec2(${t[0]}, ${t[1]}));
      int index = resTexRC.x * ${t[1]} + resTexRC.y;
      ${o}
      return ivec4(r, c, d, d2);
    }
  `}function FG(r,t){let e=Po(["r","c","d","d2","d3"],r);return`
    ivec5 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx * vec2(${t[0]},
                             ${t[1]}));

      int index = resTexRC.x * ${t[1]} + resTexRC.y;

      ${e}

      ivec5 outShape = ivec5(r, c, d, d2, d3);
      return outShape;
    }
  `}function OG(r,t){let e=Po(["r","c","d","d2","d3","d4"],r);return`
    ivec6 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
        vec2(${t[0]}, ${t[1]}));
      int index = resTexRC.x * ${t[1]} + resTexRC.y;

      ${e}

      ivec6 result = ivec6(r, c, d, d2, d3, d4);
      return result;
    }
  `}function PG(r,t,e){let o=[Math.ceil(t[0]/2),Math.ceil(t[1]/2)];if(y.arraysEqual(r,t))return e?`
      ivec2 getOutputCoords() {
        ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
        return 2 * ivec2(resultUV.yx * vec2(packedTexShape[0], packedTexShape[1]));
      }
    `:`
      ivec2 getOutputCoords() {
        return 2 * ivec2(resultUV.yx * vec2(${o[0]}, ${o[1]}));
      }
    `;let n=Math.ceil(r[1]/2);return e?`
    ivec2 getOutputCoords() {
      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
      int texelsInLogicalRow = int(ceil(float(outShape[1]) / 2.0));
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(packedTexShape[0], packedTexShape[1]));

      int index = resTexRC.x * packedTexShape[1] + resTexRC.y;
      int r = 2 * (index / texelsInLogicalRow);
      int c = imod(index, texelsInLogicalRow) * 2;

      return ivec2(r, c);
    }
  `:`
    ivec2 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${o[0]}, ${o[1]}));

      int index = resTexRC.x * ${o[1]} + resTexRC.y;
      int r = 2 * (index / ${n});
      int c = imod(index, ${n}) * 2;

      return ivec2(r, c);
    }
  `}function MG(r,t,e){return y.arraysEqual(r,t)?e?`
      ivec2 getOutputCoords() {
        return ivec2(resultUV.yx * vec2(outTexShape[0], outTexShape[1]));
      }
    `:`
      ivec2 getOutputCoords() {
        return ivec2(resultUV.yx * vec2(${t[0]}, ${t[1]}));
      }
    `:r[1]===1?e?`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(outTexShape[0], outTexShape[1]));
        int index = resTexRC.x * outTexShape[1] + resTexRC.y;
        return ivec2(index, 0);
      }
    `:`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(${t[0]}, ${t[1]}));
        int index = resTexRC.x * ${t[1]} + resTexRC.y;
        return ivec2(index, 0);
      }
    `:r[0]===1?e?`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(outTexShape[0], outTexShape[1]));
        int index = resTexRC.x * outTexShape[1] + resTexRC.y;
        return ivec2(0, index);
      }
    `:`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(${t[0]}, ${t[1]}));
        int index = resTexRC.x * ${t[1]} + resTexRC.y;
        return ivec2(0, index);
      }
    `:e?`
    ivec2 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(outTexShape[0], outTexShape[1]));
      int index = resTexRC.x * outTexShape[1] + resTexRC.y;
      int r = index / outShape[1];
      int c = index - r * outShape[1];
      return ivec2(r, c);
    }
  `:`
    ivec2 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${t[0]}, ${t[1]}));
      int index = resTexRC.x * ${t[1]} + resTexRC.y;
      int r = index / ${r[1]};
      int c = index - r * ${r[1]};
      return ivec2(r, c);
    }
  `}function Bu(r){return`offset${r}`}function LG(r){let t=r.name,e="get"+t.charAt(0).toUpperCase()+t.slice(1),o=ce();return`
    vec4 ${e}() {
      return ${o.texture2D}(${t}, halfCR);
    }
  `}function BG(r,t){let e=r.name,o="get"+e.charAt(0).toUpperCase()+e.slice(1);if(r.shapeInfo.isUniform)return`float ${o}() {return ${e};}`;let[n,s]=r.shapeInfo.texShape;if(n===1&&s===1)return`
      float ${o}() {
        return sampleTexture(${e}, halfCR);
      }
    `;let a=Bu(e);if(t)return`
    float ${o}() {
      vec2 uv = uvFromFlat(${e}TexShape[0], ${e}TexShape[1], ${a});
      return sampleTexture(${e}, uv);
    }
  `;let[i,p]=r.shapeInfo.texShape;return`
    float ${o}() {
      vec2 uv = uvFromFlat(${i}, ${p}, ${a});
      return sampleTexture(${e}, uv);
    }
  `}function VG(r,t){let e=r.name,o="get"+e.charAt(0).toUpperCase()+e.slice(1),n=r.shapeInfo.texShape,s=ce();if(t)return`
    vec4 ${o}(int index) {
      ivec2 packedTexShape = ivec2(ceil(float(${e}TexShape[0]) / 2.0), ceil(float(${e}TexShape[1]) / 2.0));
      vec2 uv = packedUVfrom1D(
        packedTexShape[0], packedTexShape[1], index);
      return ${s.texture2D}(${e}, uv);
    }
  `;let a=[Math.ceil(n[0]/2),Math.ceil(n[1]/2)];return`
    vec4 ${o}(int index) {
      vec2 uv = packedUVfrom1D(
        ${a[0]}, ${a[1]}, index);
      return ${s.texture2D}(${e}, uv);
    }
  `}function WG(r,t){let e=r.name,o="get"+e.charAt(0).toUpperCase()+e.slice(1);if(r.shapeInfo.isUniform)return`
      float ${o}(int index) {
        ${Vp(r)}
      }
    `;let n=r.shapeInfo.texShape,s=n[0],a=n[1];if(a===1&&s===1)return`
      float ${o}(int index) {
        return sampleTexture(${e}, halfCR);
      }
    `;let i=Bu(e);return a===1?t?`
      float ${o}(int index) {
        vec2 uv = vec2(0.5, (float(index + ${i}) + 0.5) / float(${e}TexShape[0]));
        return sampleTexture(${e}, uv);
      }
    `:`
      float ${o}(int index) {
        vec2 uv = vec2(0.5, (float(index + ${i}) + 0.5) / ${s}.0);
        return sampleTexture(${e}, uv);
      }
    `:s===1?t?`
      float ${o}(int index) {
        vec2 uv = vec2((float(index + ${i}) + 0.5) / float(${e}TexShape[1]), 0.5);
        return sampleTexture(${e}, uv);
      }
    `:`
      float ${o}(int index) {
        vec2 uv = vec2((float(index + ${i}) + 0.5) / ${a}.0, 0.5);
        return sampleTexture(${e}, uv);
      }
    `:t?`
    float ${o}(int index) {
      vec2 uv = uvFromFlat(${e}TexShape[0], ${e}TexShape[1], index + ${i});
      return sampleTexture(${e}, uv);
    }
  `:`
    float ${o}(int index) {
      vec2 uv = uvFromFlat(${s}, ${a}, index + ${i});
      return sampleTexture(${e}, uv);
    }
  `}function zG(r,t){let e=r.shapeInfo.logicalShape,o=r.name,n="get"+o.charAt(0).toUpperCase()+o.slice(1),s=r.shapeInfo.texShape,a=s[0],i=s[1],p=ce();if(s!=null&&y.arraysEqual(e,s))return t?`
      vec4 ${n}(int row, int col) {
        vec2 uv = (vec2(col, row) + halfCR) / vec2(${o}TexShape[1], ${o}TexShape[0]);

        return ${p.texture2D}(${o}, uv);
      }
    `:`
      vec4 ${n}(int row, int col) {
        vec2 uv = (vec2(col, row) + halfCR) / vec2(${i}.0, ${a}.0);

        return ${p.texture2D}(${o}, uv);
      }
    `;if(t)return`
    vec4 ${n}(int row, int col) {
      ivec2 packedTexShape = ivec2(ceil(float(${o}TexShape[0]) / 2.0), ceil(float(${o}TexShape[1]) / 2.0));
      int valuesPerRow = int(ceil(float(${o}Shape[1]) / 2.0));
      vec2 uv = packedUVfrom2D(valuesPerRow, packedTexShape[0], packedTexShape[1], row, col);
      return ${p.texture2D}(${o}, uv);
    }
  `;let u=[Math.ceil(s[0]/2),Math.ceil(s[1]/2)],c=Math.ceil(e[1]/2);return`
    vec4 ${n}(int row, int col) {
      vec2 uv = packedUVfrom2D(${c}, ${u[0]}, ${u[1]}, row, col);
      return ${p.texture2D}(${o}, uv);
    }
  `}function GG(r,t){let e=r.shapeInfo.logicalShape,o=r.name,n="get"+o.charAt(0).toUpperCase()+o.slice(1),s=r.shapeInfo.texShape;if(s!=null&&y.arraysEqual(e,s)){if(t)return`
      float ${n}(int row, int col) {
        vec2 uv = (vec2(col, row) + halfCR) / vec2(${o}TexShape[1], ${o}TexShape[0]);
        return sampleTexture(${o}, uv);
      }
    `;let m=s[0],f=s[1];return`
    float ${n}(int row, int col) {
      vec2 uv = (vec2(col, row) + halfCR) / vec2(${f}.0, ${m}.0);
      return sampleTexture(${o}, uv);
    }
  `}let{newShape:a,keptDims:i}=y.squeezeShape(e),p=a;if(p.length<e.length){let m=Wp(r,p),f=["row","col"];return`
      ${Bp(m,t)}
      float ${n}(int row, int col) {
        return ${n}(${zp(f,i)});
      }
    `}if(r.shapeInfo.isUniform)return`
      float ${n}(int row, int col) {
        int index = round(dot(vec2(row, col), vec2(${e[1]}, 1)));
        ${Vp(r)}
      }
    `;let u=s[0],c=s[1],l=Bu(o);return c===1?t?`
      float ${n}(int row, int col) {
        float index = dot(vec3(row, col, ${l}), vec3(${o}Shape[1], 1, 1));
        vec2 uv = vec2(0.5, (index + 0.5) / float(${o}TexShape[0]));
        return sampleTexture(${o}, uv);
      }
    `:`
    float ${n}(int row, int col) {
      float index = dot(vec3(row, col, ${l}), vec3(${e[1]}, 1, 1));
      vec2 uv = vec2(0.5, (index + 0.5) / ${u}.0);
      return sampleTexture(${o}, uv);
    }
  `:u===1?t?`
      float ${n}(int row, int col) {
        float index = dot(vec3(row, col, ${l}), vec3(${o}Shape[1], 1, 1));
        vec2 uv = vec2((index + 0.5) / float(${o}TexShape[1]), 0.5);
        return sampleTexture(${o}, uv);
      }
    `:`
    float ${n}(int row, int col) {
      float index = dot(vec3(row, col, ${l}), vec3(${e[1]}, 1, 1));
      vec2 uv = vec2((index + 0.5) / ${c}.0, 0.5);
      return sampleTexture(${o}, uv);
    }
  `:t?`
      float ${n}(int row, int col) {
        // Explicitly use integer operations as dot() only works on floats.
        int index = row * ${o}Shape[1] + col + ${l};
        vec2 uv = uvFromFlat(${o}TexShape[0], ${o}TexShape[1], index);
        return sampleTexture(${o}, uv);
      }
    `:`
  float ${n}(int row, int col) {
    // Explicitly use integer operations as dot() only works on floats.
    int index = row * ${e[1]} + col + ${l};
    vec2 uv = uvFromFlat(${u}, ${c}, index);
    return sampleTexture(${o}, uv);
  }
`}function UG(r,t){let e=r.shapeInfo.logicalShape,o=r.name,n="get"+o.charAt(0).toUpperCase()+o.slice(1),s=r.shapeInfo.texShape,a=[Math.ceil(s[0]/2),Math.ceil(s[1]/2)];if(e[0]===1){let m=e.slice(1),f=[1,2],d=Wp(r,m),h=["b","row","col"];return`
        ${yT(d,t)}
        vec4 ${n}(int b, int row, int col) {
          return ${n}(${zp(h,f)});
        }
      `}let i=ce();if(t)return`
    vec4 ${n}(int b, int row, int col) {
      ivec2 packedTexShape = ivec2(ceil(float(${o}TexShape[0]) / 2.0), ceil(float(${o}TexShape[1]) / 2.0));
      int valuesPerRow = int(ceil(float(${o}Shape[2]) / 2.0));
      int texelsInBatch = valuesPerRow * int(ceil(float(${o}Shape[1]) / 2.0));
      vec2 uv = packedUVfrom3D(
        packedTexShape[0], packedTexShape[1], texelsInBatch, valuesPerRow, b, row, col);
      return ${i.texture2D}(${o}, uv);
    }
  `;let p=a[0],u=a[1],c=Math.ceil(e[2]/2),l=c*Math.ceil(e[1]/2);return`
    vec4 ${n}(int b, int row, int col) {
      vec2 uv = packedUVfrom3D(
        ${p}, ${u}, ${l}, ${c}, b, row, col);
      return ${i.texture2D}(${o}, uv);
    }
  `}function HG(r,t){let e=r.shapeInfo.logicalShape,o=r.name,n="get"+o.charAt(0).toUpperCase()+o.slice(1),s=e[1]*e[2],a=e[2],{newShape:i,keptDims:p}=y.squeezeShape(e),u=i;if(u.length<e.length){let h=Wp(r,u),g=["row","col","depth"];return`
        ${Bp(h,t)}
        float ${n}(int row, int col, int depth) {
          return ${n}(${zp(g,p)});
        }
      `}if(r.shapeInfo.isUniform)return`
      float ${n}(int row, int col, int depth) {
        int index = round(dot(vec3(row, col, depth),
                          vec3(${s}, ${a}, 1)));
        ${Vp(r)}
      }
    `;let c=r.shapeInfo.texShape,l=c[0],m=c[1],f=r.shapeInfo.flatOffset;if(m===s&&f==null)return t?`
      float ${n}(int row, int col, int depth) {
        int stride1 = ${o}Shape[2];
        float texR = float(row);
        float texC = dot(vec2(col, depth), vec2(stride1, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${o}TexShape[1], ${o}TexShape[0]);
        return sampleTexture(${o}, uv);
      }
    `:`
        float ${n}(int row, int col, int depth) {
          float texR = float(row);
          float texC = dot(vec2(col, depth), vec2(${a}, 1));
          vec2 uv = (vec2(texC, texR) + halfCR) /
                     vec2(${m}.0, ${l}.0);
          return sampleTexture(${o}, uv);
        }
      `;if(m===a&&f==null)return t?`
      float ${n}(int row, int col, int depth) {
        float texR = dot(vec2(row, col), vec2(${o}Shape[1], 1));
        float texC = float(depth);
        vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${o}TexShape[1], ${o}TexShape[0]);
        return sampleTexture(${o}, uv);
      }
    `:`
    float ${n}(int row, int col, int depth) {
      float texR = dot(vec2(row, col), vec2(${e[1]}, 1));
      float texC = float(depth);
      vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${m}.0, ${l}.0);
      return sampleTexture(${o}, uv);
    }
  `;let d=Bu(o);return t?`
    float ${n}(int row, int col, int depth) {
      // Explicitly use integer operations as dot() only works on floats.
      int stride0 = ${o}Shape[1] * ${o}Shape[2];
      int stride1 = ${o}Shape[2];
      int index = row * stride0 + col * stride1 + depth + ${d};
      vec2 uv = uvFromFlat(${o}TexShape[0], ${o}TexShape[1], index);
      return sampleTexture(${o}, uv);
    }
    `:`
      float ${n}(int row, int col, int depth) {
        // Explicitly use integer operations as dot() only works on floats.
        int index = row * ${s} + col * ${a} + depth + ${d};
        vec2 uv = uvFromFlat(${l}, ${m}, index);
        return sampleTexture(${o}, uv);
      }
  `}function qG(r,t){let e=r.name,o="get"+e.charAt(0).toUpperCase()+e.slice(1),n=ce();if(t)return`
    vec4 ${o}(int b2, int b, int row, int col) {
      int valuesPerRow = int(ceil(float(${e}Shape[3]) / 2.0));
      int texelsInBatch = valuesPerRow * int(ceil(float(${e}Shape[2]) / 2.0));
      int index = b * texelsInBatch + (row / 2) * valuesPerRow + (col / 2);
      texelsInBatch *= ${e}Shape[1];
      index = b2 * texelsInBatch + index;
      ivec2 packedTexShape = ivec2(ceil(float(${e}TexShape[0]) / 2.0), ceil(float(${e}TexShape[1]) / 2.0));
      int texR = index / packedTexShape[1];
      int texC = index - texR * packedTexShape[1];
      vec2 uv = (vec2(texC, texR) + halfCR) / vec2(packedTexShape[1], packedTexShape[0]); return ${n.texture2D}(${e}, uv);
    }
  `;let s=r.shapeInfo.logicalShape,a=s.length,i=r.shapeInfo.texShape,p=[Math.ceil(i[0]/2),Math.ceil(i[1]/2)],u=p[0],c=p[1],l=Math.ceil(s[a-1]/2),m=l*Math.ceil(s[a-2]/2),f="int b, int row, int col",d=`b * ${m} + (row / 2) * ${l} + (col / 2)`;for(let h=2;h<a-1;h++)f=`int b${h}, `+f,m*=s[a-h-1],d=`b${h} * ${m} + `+d;return`
    vec4 ${o}(${f}) {
      int index = ${d};
      int texR = index / ${c};
      int texC = index - texR * ${c};
      vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${c}, ${u});
      return ${n.texture2D}(${e}, uv);
    }
  `}function KG(r,t){let e=r.shapeInfo.logicalShape,o=r.name,n="get"+o.charAt(0).toUpperCase()+o.slice(1),s=e[3],a=e[2]*s,i=e[1]*a,{newShape:p,keptDims:u}=y.squeezeShape(e);if(p.length<e.length){let b=Wp(r,p),w=["row","col","depth","depth2"];return`
      ${Bp(b,t)}
      float ${n}(int row, int col, int depth, int depth2) {
        return ${n}(${zp(w,u)});
      }
    `}if(r.shapeInfo.isUniform)return`
      float ${n}(int row, int col, int depth, int depth2) {
        int index = round(dot(vec4(row, col, depth, depth2),
                          vec4(${i}, ${a}, ${s}, 1)));
        ${Vp(r)}
      }
    `;let c=r.shapeInfo.flatOffset,l=r.shapeInfo.texShape,m=l[0],f=l[1],d=`int stride2 = ${o}Shape[3];`,h=`int stride1 = ${o}Shape[2] * stride2;`,g=`int stride0 = ${o}Shape[1] * stride1;`;if(f===i&&c==null)return t?`
      float ${n}(int row, int col, int depth, int depth2) {
        ${d}
        ${h}
        float texR = float(row);
        float texC =
            dot(vec3(col, depth, depth2),
                vec3(stride1, stride2, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${o}TexShape[1], ${o}TexShape[0]);
        return sampleTexture(${o}, uv);
      }
    `:`
      float ${n}(int row, int col, int depth, int depth2) {
        float texR = float(row);
        float texC =
            dot(vec3(col, depth, depth2),
                vec3(${a}, ${s}, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${f}.0, ${m}.0);
        return sampleTexture(${o}, uv);
      }
    `;if(f===s&&c==null)return t?`
      float ${n}(int row, int col, int depth, int depth2) {
        float texR = dot(vec3(row, col, depth),
                         vec3(${o}Shape[1] * ${o}Shape[2], ${o}Shape[2], 1));
        float texC = float(depth2);
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${o}TexShape[1], ${o}TexShape[0]);
        return sampleTexture(${o}, uv);
      }
    `:`
      float ${n}(int row, int col, int depth, int depth2) {
        float texR = dot(vec3(row, col, depth),
                         vec3(${e[1]*e[2]}, ${e[2]}, 1));
        float texC = float(depth2);
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${f}.0, ${m}.0);
        return sampleTexture(${o}, uv);
      }
    `;let x=Bu(o);return t?`
    float ${n}(int row, int col, int depth, int depth2) {
      // Explicitly use integer operations as dot() only works on floats.
      ${d}
      ${h}
      ${g}
      int index = row * stride0 + col * stride1 +
          depth * stride2 + depth2;
      vec2 uv = uvFromFlat(${o}TexShape[0], ${o}TexShape[1], index + ${x});
      return sampleTexture(${o}, uv);
    }
  `:`
    float ${n}(int row, int col, int depth, int depth2) {
      // Explicitly use integer operations as dot() only works on floats.
      int index = row * ${i} + col * ${a} +
          depth * ${s} + depth2;
      vec2 uv = uvFromFlat(${m}, ${f}, index + ${x});
      return sampleTexture(${o}, uv);
    }
  `}function jG(r){let t=r.shapeInfo.logicalShape,e=r.name,o="get"+e.charAt(0).toUpperCase()+e.slice(1),n=t[4],s=t[3]*n,a=t[2]*s,i=t[1]*a,{newShape:p,keptDims:u}=y.squeezeShape(t);if(p.length<t.length){let h=Wp(r,p),g=["row","col","depth","depth2","depth3"];return`
      ${Bp(h)}
      float ${o}(int row, int col, int depth, int depth2, int depth3) {
        return ${o}(${zp(g,u)});
      }
    `}if(r.shapeInfo.isUniform)return`
      float ${o}(int row, int col, int depth, int depth2, int depth3) {
        float index = dot(
          vec4(row, col, depth, depth2),
          vec4(${i}, ${a}, ${s}, ${n})) +
          depth3;
        ${Vp(r)}
      }
    `;let c=r.shapeInfo.flatOffset,l=r.shapeInfo.texShape,m=l[0],f=l[1];if(f===i&&c==null)return`
      float ${o}(int row, int col, int depth, int depth2, int depth3) {
        int texR = row;
        float texC = dot(vec4(col, depth, depth2, depth3),
                         vec4(${a}, ${s}, ${n}, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${f}.0, ${m}.0);
        return sampleTexture(${e}, uv);
      }
    `;if(f===n&&c==null)return`
      float ${o}(int row, int col, int depth, int depth2, int depth3) {
        float texR = dot(
          vec4(row, col, depth, depth2),
          vec4(${t[1]*t[2]*t[3]},
               ${t[2]*t[3]}, ${t[3]}, 1));
        int texC = depth3;
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${f}.0, ${m}.0);
        return sampleTexture(${e}, uv);
      }
    `;let d=Bu(e);return`
    float ${o}(int row, int col, int depth, int depth2, int depth3) {
      // Explicitly use integer operations as dot() only works on floats.
      int index = row * ${i} + col * ${a} + depth * ${s} +
          depth2 * ${n} + depth3 + ${d};
      vec2 uv = uvFromFlat(${m}, ${f}, index);
      return sampleTexture(${e}, uv);
    }
  `}function XG(r){let t=r.shapeInfo.logicalShape,e=r.name,o="get"+e.charAt(0).toUpperCase()+e.slice(1),{newShape:n,keptDims:s}=y.squeezeShape(t);if(n.length<t.length){let g=Wp(r,n),x=["row","col","depth","depth2","depth3","depth4"];return`
      ${Bp(g)}
      float ${o}(int row, int col, int depth,
                    int depth2, int depth3, int depth4) {
        return ${o}(${zp(x,s)});
      }
    `}let a=t[5],i=t[4]*a,p=t[3]*i,u=t[2]*p,c=t[1]*u;if(r.shapeInfo.isUniform)return`
      float ${o}(int row, int col, int depth,
                  int depth2, int depth3, int depth4) {
        int index = round(dot(
          vec4(row, col, depth, depth2),
          vec4(${c}, ${u}, ${p}, ${i})) +
          dot(
            vec2(depth3, depth4),
            vec2(${a}, 1)));
        ${Vp(r)}
      }
    `;let l=r.shapeInfo.flatOffset,m=r.shapeInfo.texShape,f=m[0],d=m[1];if(d===c&&l==null)return`
      float ${o}(int row, int col, int depth,
                    int depth2, int depth3, int depth4) {
        int texR = row;
        float texC = dot(vec4(col, depth, depth2, depth3),
          vec4(${u}, ${p}, ${i}, ${a})) +
               float(depth4);
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${d}.0, ${f}.0);
        return sampleTexture(${e}, uv);
      }
    `;if(d===a&&l==null)return`
      float ${o}(int row, int col, int depth,
                    int depth2, int depth3, int depth4) {
        float texR = dot(vec4(row, col, depth, depth2),
          vec4(${t[1]*t[2]*t[3]*t[4]},
               ${t[2]*t[3]*t[4]},
               ${t[3]*t[4]},
               ${t[4]})) + float(depth3);
        int texC = depth4;
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${d}.0, ${f}.0);
        return sampleTexture(${e}, uv);
      }
    `;let h=Bu(e);return`
    float ${o}(int row, int col, int depth,
                  int depth2, int depth3, int depth4) {
      // Explicitly use integer operations as dot() only works on floats.
      int index = row * ${c} + col * ${u} + depth * ${p} +
          depth2 * ${i} + depth3 * ${a} + depth4 + ${h};
      vec2 uv = uvFromFlat(${f}, ${d}, index);
      return sampleTexture(${e}, uv);
    }
  `}function Vp(r){let t=r.name,e=y.sizeFromShape(r.shapeInfo.logicalShape);return e<2?`return ${t};`:`
    for (int i = 0; i < ${e}; i++) {
      if (i == index) {
        return ${t}[i];
      }
    }
  `}function YG(r,t){let e=r.name,o=e.charAt(0).toUpperCase()+e.slice(1),n="get"+o+"AtOutCoords",s=r.shapeInfo.logicalShape.length,a=t.logicalShape.length,i=gT(r.shapeInfo.logicalShape,t.logicalShape),p=vt(a),u=a-s,c,l=["x","y","z","w","u","v"];s===0?c="":a<2&&i.length>=1?c="coords = 0;":c=i.map(b=>`coords.${l[b+u]} = 0;`).join(`
`);let m="";a<2&&s>0?m="coords":m=r.shapeInfo.logicalShape.map((b,w)=>`coords.${l[w+u]}`).join(", ");let f="return outputValue;",h=y.sizeFromShape(r.shapeInfo.logicalShape)===1,x=y.sizeFromShape(t.logicalShape)===1;if(s===1&&!h&&!x)f=`
      return vec4(outputValue.xy, outputValue.xy);
    `;else if(h&&!x)a===1?f=`
        return vec4(outputValue.x, outputValue.x, 0., 0.);
      `:f=`
        return vec4(outputValue.x);
      `;else if(i.length){let b=s-2,w=s-1;i.indexOf(b)>-1&&i.indexOf(w)>-1?f="return vec4(outputValue.x);":i.indexOf(b)>-1?f="return vec4(outputValue.x, outputValue.y, outputValue.x, outputValue.y);":i.indexOf(w)>-1&&(f="return vec4(outputValue.xx, outputValue.zz);")}return`
    vec4 ${n}() {
      ${p} coords = getOutputCoords();
      ${c}
      vec4 outputValue = get${o}(${m});
      ${f}
    }
  `}function QG(r,t){let e=r.name,o=e.charAt(0).toUpperCase()+e.slice(1),n="get"+o+"AtOutCoords",s=t.texShape,a=r.shapeInfo.texShape,i=r.shapeInfo.logicalShape.length,p=t.logicalShape.length;if(!r.shapeInfo.isUniform&&i===p&&r.shapeInfo.flatOffset==null&&y.arraysEqual(a,s))return`
      float ${n}() {
        return sampleTexture(${e}, resultUV);
      }
    `;let u=vt(p),c=gT(r.shapeInfo.logicalShape,t.logicalShape),l=p-i,m,f=["x","y","z","w","u","v"];i===0?m="":p<2&&c.length>=1?m="coords = 0;":m=c.map(h=>`coords.${f[h+l]} = 0;`).join(`
`);let d="";return p<2&&i>0?d="coords":d=r.shapeInfo.logicalShape.map((h,g)=>`coords.${f[g+l]}`).join(", "),`
    float ${n}() {
      ${u} coords = getOutputCoords();
      ${m}
      return get${o}(${d});
    }
  `}function vt(r){if(r<=1)return"int";if(r===2)return"ivec2";if(r===3)return"ivec3";if(r===4)return"ivec4";if(r===5)return"ivec5";if(r===6)return"ivec6";throw Error(`GPU for rank ${r} is not yet supported`)}function nd(r,t,e){let{newShape:o,keptDims:n}=y.squeezeShape(t),s=t.length,a=r&&s===3&&t[0]===1,i=a?t.slice(1):o,p=!r&&s>1&&!y.arraysEqual(t,e)&&o.length<s||a;return{useSqueezeShape:p,uniformShape:p?i:t,keptDims:n}}function Wp(r,t){let e=JSON.parse(JSON.stringify(r));return e.shapeInfo.logicalShape=t,e}function zp(r,t){return t.map(e=>r[e]).join(", ")}function IT(r,t,e,o){let n=e.map((c,l)=>{let m={logicalShape:c.shape,texShape:c.isUniform?null:c.texData.texShape,isUniform:c.isUniform,isPacked:c.isUniform?!1:c.texData.isPacked,flatOffset:null};return c.texData!=null&&c.texData.slice!=null&&c.texData.slice.flatOffset>0&&(m.flatOffset=c.texData.slice.flatOffset),{name:t.variableNames[l],shapeInfo:m}}),s=n.map(c=>c.shapeInfo),a={logicalShape:o.shape,texShape:o.texData.texShape,isUniform:!1,isPacked:o.texData.isPacked,flatOffset:null},i=xT(n,a,t),p=Qv(r.gl,i),u=r.createProgram(p);return P().get("ENGINE_COMPILE_ONLY")?{program:t,fragmentShader:p,source:i,webGLProgram:u,inShapeInfos:s,outShapeInfo:a,uniformLocations:null,customUniformLocations:null,infLoc:null,nanLoc:null,inShapesLocations:null,inTexShapesLocations:null,outShapeLocation:null,outShapeStridesLocation:null,outTexShapeLocation:null}:Object.assign({program:t,fragmentShader:p,source:i,webGLProgram:u,inShapeInfos:s,outShapeInfo:a},Tw(r,t,u))}function Tw(r,t,e){let o={},n={},s={},a=[],i,p,u,c=null,l=null;l=r.getUniformLocation(e,"NAN",!1),P().getNumber("WEBGL_VERSION")===1&&(c=r.getUniformLocation(e,"INFINITY",!1));let m=!1;for(let f=0;f<t.variableNames.length;f++){let d=t.variableNames[f];o[d]=r.getUniformLocation(e,d,m),o[`offset${d}`]=r.getUniformLocation(e,`offset${d}`,m),t.enableShapeUniforms&&(n[`${d}Shape`]=r.getUniformLocation(e,`${d}Shape`,m),s[`${d}TexShape`]=r.getUniformLocation(e,`${d}TexShape`,m))}return t.enableShapeUniforms&&(i=r.getUniformLocation(e,"outShape",m),u=r.getUniformLocation(e,"outShapeStrides",m),p=r.getUniformLocation(e,"outTexShape",m)),t.customUniforms&&t.customUniforms.forEach((f,d)=>{a[d]=r.getUniformLocation(e,f.name,m)}),{uniformLocations:o,customUniformLocations:a,infLoc:c,nanLoc:l,inShapesLocations:n,inTexShapesLocations:s,outShapeLocation:i,outShapeStridesLocation:u,outTexShapeLocation:p}}function wT(r,t){if(r.length!==t.length)throw Error(`Binary was compiled with ${r.length} inputs, but was executed with ${t.length} inputs`);r.forEach((e,o)=>{let n=e.logicalShape,s=t[o],a=s.shape;if(!y.arraysEqual(n,a))throw Error(`Binary was compiled with different shapes than the current args. Shapes ${n} and ${a} must match`);if(e.isUniform&&s.isUniform)return;let i=e.texShape,p=s.isUniform?null:s.texData.texShape;if(!y.arraysEqual(i,p))throw Error(`Binary was compiled with different texture shapes than the current args. Shape ${i} and ${p} must match`)})}function CT(r,t,e,o,n){t.program.enableShapeUniforms||(wT(t.inShapeInfos,e),wT([t.outShapeInfo],[o]));let s=o.texData.texture,a=o.texData.texShape;o.texData.isPacked?r.setOutputPackedMatrixTexture(s.texture,a[0],a[1]):r.setOutputMatrixTexture(s.texture,a[0],a[1]),r.setProgram(t.webGLProgram),P().getNumber("WEBGL_VERSION")===1&&t.infLoc!==null&&r.gl.uniform1f(t.infLoc,1/0),t.nanLoc!==null&&r.gl.uniform1f(t.nanLoc,NaN),e.forEach((p,u)=>{let c=t.program.variableNames[u],l=t.uniformLocations[c],m=t.uniformLocations[`offset${c}`],f=t.inShapesLocations[`${c}Shape`],d=t.inTexShapesLocations[`${c}TexShape`];if(f){let{uniformShape:h}=nd(t.program.packedInputs,p.shape,p.texData.texShape);switch(h.length){case 1:r.gl.uniform1iv(f,new Int32Array(h));break;case 2:r.gl.uniform2iv(f,new Int32Array(h));break;case 3:r.gl.uniform3iv(f,new Int32Array(h));break;case 4:r.gl.uniform4iv(f,new Int32Array(h));break;default:break}}if(d&&r.gl.uniform2i(d,p.texData.texShape[0],p.texData.texShape[1]),l!=null){if(p.isUniform){if(y.sizeFromShape(p.shape)<2)r.gl.uniform1f(l,p.uniformValues[0]);else{let h=p.uniformValues;h instanceof Float32Array||(h=new Float32Array(h)),r.gl.uniform1fv(l,h)}return}p.texData.slice!=null&&m!=null&&r.gl.uniform1i(m,p.texData.slice.flatOffset),r.setInputMatrixTexture(p.texData.texture.texture,l,u)}});let i=t.outShapeLocation;if(i)switch(o.shape.length){case 1:r.gl.uniform1iv(i,new Int32Array(o.shape));break;case 2:r.gl.uniform2iv(i,new Int32Array(o.shape));break;case 3:r.gl.uniform3iv(i,new Int32Array(o.shape));break;case 4:r.gl.uniform4iv(i,new Int32Array(o.shape));break;default:break}if(t.outShapeStridesLocation){let p=y.computeStrides(o.shape);switch(o.shape.length){case 2:r.gl.uniform1iv(t.outShapeStridesLocation,new Int32Array(p));break;case 3:r.gl.uniform2iv(t.outShapeStridesLocation,new Int32Array(p));break;case 4:r.gl.uniform3iv(t.outShapeStridesLocation,new Int32Array(p));break;default:break}}t.outTexShapeLocation&&r.gl.uniform2i(t.outTexShapeLocation,o.texData.texShape[0],o.texData.texShape[1]),t.program.customUniforms&&n&&t.program.customUniforms.forEach((p,u)=>{let c=t.customUniformLocations[u],l=n[u];if(p.type==="float")r.gl.uniform1fv(c,l);else if(p.type==="vec2")r.gl.uniform2fv(c,l);else if(p.type==="vec3")r.gl.uniform3fv(c,l);else if(p.type==="vec4")r.gl.uniform4fv(c,l);else if(p.type==="int")r.gl.uniform1iv(c,l);else if(p.type==="ivec2")r.gl.uniform2iv(c,l);else if(p.type==="ivec3")r.gl.uniform3iv(c,l);else if(p.type==="ivec4")r.gl.uniform4iv(c,l);else throw Error(`uniform type ${p.type} is not supported yet.`)}),r.executeProgram()}function ST(r,t,e){let o="";t.concat(e).forEach(a=>{let i=a.texData!=null&&a.texData.slice!=null&&a.texData.slice.flatOffset>0;if(r.enableShapeUniforms&&!a.isUniform){let p=a.texData.texShape,{useSqueezeShape:u,uniformShape:c,keptDims:l}=nd(r.packedInputs,a.shape,p),m="",f="",d="";if(c.length===1&&r.packedInputs){let N=[Math.ceil(p[0]/2),Math.ceil(p[1]/2)];m=`${N[0]>1}_${N[1]>1}`}else if(c.length===2&&!r.packedInputs)f=`${c[0]>1}_${c[1]>1}`;else if(c.length>2&&!r.packedInputs){let N=y.computeStrides(c);d=`${N[0]===p[1]}_${N[N.length-1]===p[1]}`}let h=a.shape.length,g=c.length===2&&y.arraysEqual(a.shape,p),x=y.sizeFromShape(a.shape)===1,b=v.getBroadcastDims(a.shape,e.shape),w=!r.packedInputs&&h===e.shape.length&&y.arraysEqual(p,e.texData.texShape),I=r.packedInputs||c.length>2?"":`${p[0]>1}_${p[1]>1}`;o+=`${h}_${w}_${u?l:""}_${c.length}_${x}_${b}_${g}_${m}_${f}_${d}_${I}_${i}`}else{let p=a.isUniform?"uniform":a.texData.texShape;o+=`${a.shape}_${p}_${i}`}});let n=r.userCode,s=r.constructor.name;return s+="_"+o+"_"+n+`${P().getNumber("WEBGL_VERSION")}`,s}function re(r){return P().getBool("WEBGL_USE_SHAPES_UNIFORMS")&&r<=4}var sd=class{constructor(t){this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0,this.outPackingScheme=si.DENSE,this.customUniforms=[{name:"texShape",type:"ivec2"}];let e=ce();this.outputShape=t,this.enableShapeUniforms=re(this.outputShape.length),this.userCode=`
      ivec3 outCoordsFromFlatIndex(int index) {
        ${this.enableShapeUniforms?Lu(["r","c","d"],t):Po(["r","c","d"],t)}
        return ivec3(r, c, d);
      }

      void main() {
        ivec2 resTexRC = ivec2(resultUV.yx * vec2(texShape[0], texShape[1]));
        int index = 4 * (resTexRC.x * texShape[1] + resTexRC.y);

        vec4 result = vec4(0.);

        for (int i=0; i<4; i++) {
          int flatIndex = index + i;
          ivec3 rc = outCoordsFromFlatIndex(flatIndex);
          result[i] = getA(rc.x, rc.y, rc.z);
        }

        ${e.output} = result;
      }
    `}};var ad=class{constructor(t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outPackingScheme=si.DENSE,this.customUniforms=[{name:"texShape",type:"ivec2"}];let e=ce();this.outputShape=t,this.enableShapeUniforms=re(this.outputShape.length),this.userCode=`
      ivec3 outCoordsFromFlatIndex(int index) {
        ${this.enableShapeUniforms?Lu(["r","c","d"],t):Po(["r","c","d"],t)}
        return ivec3(r, c, d);
      }

      void main() {
        ivec2 resTexRC = ivec2(resultUV.yx * vec2(texShape[0], texShape[1]));
        int index = 4 * (resTexRC.x * texShape[1] + resTexRC.y);

        vec4 result = vec4(0.);

        for (int i=0; i<4; i++) {
          int flatIndex = index + i;
          ivec3 rc = outCoordsFromFlatIndex(flatIndex);
          result[i] = getChannel(getA(rc.x, rc.y, rc.z), vec2(rc.y, rc.z));
        }

        ${e.output} = result;
      }
    `}};var id=class{constructor(t){this.variableNames=["A"],this.outTexUsage=Qe.DOWNLOAD;let e=ce();this.outputShape=t,this.userCode=`
      ${od}

      void main() {
        float x = getAAtOutCoords();
        ${e.output} = encode_float(x);
      }
    `}};var ud=class{constructor(t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!1,this.outTexUsage=Qe.DOWNLOAD;let e=ce();this.outputShape=t,this.userCode=`
      ${od}

      void main() {
        ivec3 coords = getOutputCoords();
        float x = getChannel(getAAtOutCoords(), vec2(coords.y, coords.z));
        ${e.output} = encode_float(x);
      }
    `}};var pd=class{constructor(t,e=!1){this.variableNames=["A"],this.customUniforms=[{name:"texShape",type:"ivec2"}];let o=ce();this.outputShape=t,this.enableShapeUniforms=re(this.outputShape.length);let n="result";e&&(n="floor(result * 255. + 0.5)"),this.userCode=`
      ${this.enableShapeUniforms?Mp():Pp(t)}

      void main() {
        ivec3 coords = getOutputCoords();

        int flatIndex = getFlatIndex(coords);
        int offset = imod(flatIndex, 4);

        flatIndex = idiv(flatIndex, 4, 1.);

        int r = flatIndex / texShape[1];
        int c = imod(flatIndex, texShape[1]);
        vec2 uv = (vec2(c, r) + halfCR) / vec2(texShape[1], texShape[0]);
        vec4 values = ${o.texture2D}(A, uv);

        float result;

        if(offset == 0) {
          result = values[0];
        } else if(offset == 1) {
          result = values[1];
        } else if(offset == 2) {
          result = values[2];
        } else {
          result = values[3];
        }

        ${o.output} = vec4(${n}, 0., 0., 0.);
      }
    `}};var cd=class{constructor(t,e=!1){this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0,this.customUniforms=[{name:"texShape",type:"ivec2"}];let o=ce();this.outputShape=t,this.enableShapeUniforms=re(this.outputShape.length);let n="",s="result";e&&(s="floor(result * 255. + 0.5)");for(let a=0;a<=1;a++)for(let i=0;i<=1;i++){let p=a*2+i;n+=`
          localCoords = coords;
          if(localCoords[2] + ${i} < ${this.enableShapeUniforms?"outShape[2]":`${t[2]}`}) {
          localCoords[2] += ${i};
          if (localCoords[1] + ${a} < ${this.enableShapeUniforms?"outShape[1]":`${t[1]}`}) {
            localCoords[1] += ${a};

            flatIndex = getFlatIndex(localCoords);
            offset = imod(flatIndex, 4);

            flatIndex = idiv(flatIndex, 4, 1.);

            int r = flatIndex / texShape[1];
            int c = imod(flatIndex, texShape[1]);
            vec2 uv = (vec2(c, r) + halfCR) / vec2(texShape[1], texShape[0]);
            values = ${o.texture2D}(A, uv);

            if (offset == 0) {
              result[${p}] = values[0];
            } else if (offset == 1) {
              result[${p}] = values[1];
            } else if (offset == 2) {
              result[${p}] = values[2];
            } else {
              result[${p}] = values[3];
            }
          }
        }
        `}this.userCode=`
        ${this.enableShapeUniforms?Mp():Pp(t)}

        void main() {
          ivec3 coords = getOutputCoords();

          vec4 result = vec4(0.);
          int flatIndex, r, c, offset;
          ivec3 localCoords;
          vec2 uv;
          vec4 values;

          ${n}

          ${o.output} = ${s};
        }
    `}};function vT(r){let t=ce(),e=`${t.version}
    precision highp float;
    ${t.attribute} vec3 clipSpacePos;
    ${t.attribute} vec2 uv;
    ${t.varyingVs} vec2 resultUV;

    void main() {
      gl_Position = vec4(clipSpacePos, 1);
      resultUV = uv;
    }`;return Yv(r,e)}function TT(r){let t=new Float32Array([-1,1,0,0,1,-1,-1,0,0,0,1,1,0,1,1,1,-1,0,1,0]);return tT(r,t)}function NT(r){let t=new Uint16Array([0,1,2,2,1,3]);return eT(r,t)}function rm(r,t,e,o,n,s){oT(t,e);let a=rT(r),i=r.TEXTURE_2D;return ft(r,()=>r.bindTexture(i,a)),ft(r,()=>r.texParameteri(i,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE)),ft(r,()=>r.texParameteri(i,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)),ft(r,()=>r.texParameteri(i,r.TEXTURE_MIN_FILTER,r.NEAREST)),ft(r,()=>r.texParameteri(i,r.TEXTURE_MAG_FILTER,r.NEAREST)),P().getNumber("WEBGL_VERSION")===1?ft(r,()=>r.texImage2D(i,0,o,t,e,0,n,s,null)):ft(r,()=>r.texStorage2D(i,1,o,t,e)),ft(r,()=>r.bindTexture(r.TEXTURE_2D,null)),{texture:a,texShape:[e,t]}}function Nw(r){return r.internalFormatFloat}function kT(r,t,e,o){let[n,s]=Pu(t,e);return rm(r,n,s,Nw(o),o.textureFormatFloat,r.FLOAT)}function kw(r){return r.internalFormatHalfFloat}function _T(r,t,e,o){let[n,s]=Pu(t,e);return rm(r,n,s,kw(o),o.textureFormatFloat,o.textureTypeHalfFloat)}function _w(r){return r.downloadTextureFormat}function ET(r,t,e,o){let[n,s]=Pu(t,e);return rm(r,n,s,_w(o),r.RGBA,r.UNSIGNED_BYTE)}function Ew(r){return r.internalFormatPackedFloat}function $T(r,t,e,o){let[n,s]=ls(t,e);return rm(r,n,s,Ew(o),r.RGBA,r.FLOAT)}function $w(r){return r.internalFormatPackedHalfFloat}function AT(r,t,e,o){let[n,s]=ls(t,e);return rm(r,n,s,$w(o),r.RGBA,o.textureTypeHalfFloat)}function RT(r,t,e){return ft(r,()=>r.bindBuffer(r.ARRAY_BUFFER,e)),Cw(r,t,"clipSpacePos",e,3,20,0)&&Cw(r,t,"uv",e,2,20,12)}function DT(r,t,e,o,n,s){ft(r,()=>r.bindTexture(r.TEXTURE_2D,t));let a,i,p;n instanceof Uint8Array?(a=new Uint8Array(e*o*4),i=r.UNSIGNED_BYTE,p=r.RGBA):(a=new Float32Array(e*o*4),i=r.FLOAT,p=s.internalFormatPackedFloat),a.set(n),P().getNumber("WEBGL_VERSION")===2?ft(r,()=>r.texSubImage2D(r.TEXTURE_2D,0,0,0,e,o,r.RGBA,i,a)):ft(r,()=>r.texImage2D(r.TEXTURE_2D,0,p,e,o,0,r.RGBA,i,a)),ft(r,()=>r.bindTexture(r.TEXTURE_2D,null))}function FT(r,t,e){ft(r,()=>r.bindTexture(r.TEXTURE_2D,t)),e.data instanceof Uint8Array?P().getNumber("WEBGL_VERSION")===2?ft(r,()=>r.texSubImage2D(r.TEXTURE_2D,0,0,0,e.width,e.height,r.RGBA,r.UNSIGNED_BYTE,e.data)):ft(r,()=>r.texImage2D(r.TEXTURE_2D,0,r.RGBA,e.width,e.height,0,r.RGBA,r.UNSIGNED_BYTE,e.data)):P().getNumber("WEBGL_VERSION")===2?ft(r,()=>r.texSubImage2D(r.TEXTURE_2D,0,0,0,r.RGBA,r.UNSIGNED_BYTE,e)):ft(r,()=>r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,e)),ft(r,()=>r.bindTexture(r.TEXTURE_2D,null))}function OT(r,t,e,o){let n=r.createBuffer();ft(r,()=>r.bindBuffer(r.PIXEL_PACK_BUFFER,n));let i=4*4*t*e;return ft(r,()=>r.bufferData(r.PIXEL_PACK_BUFFER,i,r.STREAM_READ)),ft(r,()=>r.readPixels(0,0,e,t,r.RGBA,r.FLOAT,0)),ft(r,()=>r.bindBuffer(r.PIXEL_PACK_BUFFER,null)),n}function PT(r,t,e){let o=r,n=new Float32Array(e);return o.bindBuffer(o.PIXEL_PACK_BUFFER,t),o.getBufferSubData(o.PIXEL_PACK_BUFFER,0,n),o.bindBuffer(o.PIXEL_PACK_BUFFER,null),n}function MT(r,t,e,o){let[n,s]=Pu(t,e),a=4,i=new Uint8Array(Kv(t*e,a));return ft(r,()=>r.readPixels(0,0,n,s,o.downloadTextureFormat,r.UNSIGNED_BYTE,i)),new Float32Array(i.buffer)}function LT(r,t,e,o,n,s,a,i){let p=r,u=new Float32Array(jv(s,a));return p.bindBuffer(p.PIXEL_PACK_BUFFER,t),p.getBufferSubData(p.PIXEL_PACK_BUFFER,0,u),p.bindBuffer(p.PIXEL_PACK_BUFFER,null),u}function BT(r,t,e){let o=new Float32Array(t*e*4);return ft(r,()=>r.readPixels(0,0,e,t,r.RGBA,r.FLOAT,o)),o}var Gp=class{constructor(t){this.outputTexture=null,this.program=null,this.disposed=!1,this.vertexAttrsAreBound=!1,this.itemsToPoll=[];let e=P().getNumber("WEBGL_VERSION");t!=null?(this.gl=t,qv(e,t)):this.gl=Er(e);let o="WEBGL_color_buffer_float",n="EXT_color_buffer_half_float";if(this.parallelCompilationExtension=this.gl.getExtension("KHR_parallel_shader_compile"),P().getNumber("WEBGL_VERSION")===1){let s="OES_texture_float",a="OES_texture_half_float";if(this.textureFloatExtension=tm(this.gl,s),Gr(this.gl,a))this.textureHalfFloatExtension=tm(this.gl,a);else if(P().get("WEBGL_FORCE_F16_TEXTURES"))throw new Error("GL context does not support half float textures, yet the environment flag WEBGL_FORCE_F16_TEXTURES is set to true.");if(this.colorBufferFloatExtension=this.gl.getExtension(o),Gr(this.gl,n))this.colorBufferHalfFloatExtension=tm(this.gl,n);else if(P().get("WEBGL_FORCE_F16_TEXTURES"))throw new Error("GL context does not support color renderable half floats, yet the environment flag WEBGL_FORCE_F16_TEXTURES is set to true.")}else if(o="EXT_color_buffer_float",Gr(this.gl,o))this.colorBufferFloatExtension=this.gl.getExtension(o);else if(Gr(this.gl,n))this.colorBufferHalfFloatExtension=this.gl.getExtension(n);else throw new Error("GL context does not support color renderable floats");this.vertexBuffer=TT(this.gl),this.indexBuffer=NT(this.gl),this.framebuffer=nT(this.gl),this.textureConfig=Jl(this.gl,this.textureHalfFloatExtension)}get debug(){return P().getBool("DEBUG")}dispose(){if(this.disposed)return;this.program!=null&&console.warn("Disposing a GPGPUContext that still has a bound WebGLProgram. This is probably a resource leak, delete the program with GPGPUContext.deleteProgram before disposing."),this.outputTexture!=null&&console.warn("Disposing a GPGPUContext that still has a bound output matrix texture.  This is probably a resource leak, delete the output matrix texture with GPGPUContext.deleteMatrixTexture before disposing.");let t=this.gl;ft(t,()=>t.finish()),ft(t,()=>t.bindFramebuffer(t.FRAMEBUFFER,null)),ft(t,()=>t.deleteFramebuffer(this.framebuffer)),ft(t,()=>t.bindBuffer(t.ARRAY_BUFFER,null)),ft(t,()=>t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,null)),ft(t,()=>t.deleteBuffer(this.indexBuffer)),this.disposed=!0}createFloat32MatrixTexture(t,e){return this.throwIfDisposed(),kT(this.gl,t,e,this.textureConfig)}createFloat16MatrixTexture(t,e){return this.throwIfDisposed(),_T(this.gl,t,e,this.textureConfig)}createUnsignedBytesMatrixTexture(t,e){return this.throwIfDisposed(),ET(this.gl,t,e,this.textureConfig)}uploadPixelDataToTexture(t,e){this.throwIfDisposed(),FT(this.gl,t,e)}uploadDenseMatrixToTexture(t,e,o,n){this.throwIfDisposed(),DT(this.gl,t,e,o,n,this.textureConfig)}createFloat16PackedMatrixTexture(t,e){return this.throwIfDisposed(),AT(this.gl,t,e,this.textureConfig)}createPackedMatrixTexture(t,e){return this.throwIfDisposed(),$T(this.gl,t,e,this.textureConfig)}deleteMatrixTexture(t){this.throwIfDisposed(),this.outputTexture===t&&(Sw(this.gl,this.framebuffer),this.outputTexture=null),ft(this.gl,()=>this.gl.deleteTexture(t))}downloadByteEncodedFloatMatrixFromOutputTexture(t,e,o){return this.downloadMatrixDriver(t,()=>MT(this.gl,e,o,this.textureConfig))}downloadPackedMatrixFromBuffer(t,e,o,n,s,a){return LT(this.gl,t,e,o,n,s,a,this.textureConfig)}downloadFloat32MatrixFromBuffer(t,e){return PT(this.gl,t,e)}createBufferFromTexture(t,e,o){this.bindTextureToFrameBuffer(t);let n=OT(this.gl,e,o,this.textureConfig);return this.unbindTextureToFrameBuffer(),n}createAndWaitForFence(){let t=this.createFence(this.gl);return this.pollFence(t)}createFence(t){let e,o;if(P().getBool("WEBGL_FENCE_API_ENABLED")){let n=t,s=n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE,0);t.flush(),o=()=>{let a=n.clientWaitSync(s,0,0);return a===n.ALREADY_SIGNALED||a===n.CONDITION_SATISFIED},e=s}else P().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")>0?(e=this.beginQuery(),this.endQuery(),o=()=>this.isQueryAvailable(e,P().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION"))):o=()=>!0;return{query:e,isFencePassed:o}}downloadMatrixFromPackedTexture(t,e,o){return this.downloadMatrixDriver(t,()=>BT(this.gl,e,o))}createProgram(t){this.throwIfDisposed();let e=this.gl;this.vertexShader==null&&(this.vertexShader=vT(e));let o=Zv(e);return ft(e,()=>e.attachShader(o,this.vertexShader)),ft(e,()=>e.attachShader(o,t)),Jv(e,o),this.debug&&Jf(e,o),this.vertexAttrsAreBound||(this.setProgram(o),this.vertexAttrsAreBound=RT(e,this.program,this.vertexBuffer)),o}deleteProgram(t){this.throwIfDisposed(),t===this.program&&(this.program=null),t!=null&&ft(this.gl,()=>this.gl.deleteProgram(t))}setProgram(t){this.throwIfDisposed(),this.program=t,this.program!=null&&this.debug&&Jf(this.gl,this.program),ft(this.gl,()=>this.gl.useProgram(t))}getUniformLocation(t,e,o=!0){return this.throwIfDisposed(),o?sT(this.gl,t,e):aT(this.gl,t,e)}getAttributeLocation(t,e){return this.throwIfDisposed(),ft(this.gl,()=>this.gl.getAttribLocation(t,e))}getUniformLocationNoThrow(t,e){return this.throwIfDisposed(),this.gl.getUniformLocation(t,e)}setInputMatrixTexture(t,e,o){this.throwIfDisposed(),this.throwIfNoProgram(),iT(this.gl,t,e,o)}setOutputMatrixTexture(t,e,o){this.setOutputMatrixTextureDriver(t,o,e)}setOutputPackedMatrixTexture(t,e,o){this.throwIfDisposed();let[n,s]=ls(e,o);this.setOutputMatrixTextureDriver(t,n,s)}setOutputMatrixWriteRegion(t,e,o,n){this.setOutputMatrixWriteRegionDriver(o,t,n,e)}setOutputPackedMatrixWriteRegion(t,e,o,n){throw new Error("setOutputPackedMatrixWriteRegion not implemented.")}debugValidate(){this.program!=null&&Jf(this.gl,this.program),em(this.gl)}executeProgram(){this.throwIfDisposed(),this.throwIfNoProgram();let t=this.gl;this.debug&&this.debugValidate(),ft(t,()=>t.drawElements(t.TRIANGLES,6,t.UNSIGNED_SHORT,0))}blockUntilAllProgramsCompleted(){this.throwIfDisposed(),ft(this.gl,()=>this.gl.finish())}getQueryTimerExtension(){return this.disjointQueryTimerExtension==null&&(this.disjointQueryTimerExtension=tm(this.gl,P().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")===2?"EXT_disjoint_timer_query_webgl2":"EXT_disjoint_timer_query")),this.disjointQueryTimerExtension}getQueryTimerExtensionWebGL2(){return this.getQueryTimerExtension()}getQueryTimerExtensionWebGL1(){return this.getQueryTimerExtension()}beginQuery(){if(P().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")===2){let o=this.gl,n=this.getQueryTimerExtensionWebGL2(),s=o.createQuery();return o.beginQuery(n.TIME_ELAPSED_EXT,s),s}let t=this.getQueryTimerExtensionWebGL1(),e=t.createQueryEXT();return t.beginQueryEXT(t.TIME_ELAPSED_EXT,e),e}endQuery(){if(P().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")===2){let e=this.gl,o=this.getQueryTimerExtensionWebGL2();e.endQuery(o.TIME_ELAPSED_EXT);return}let t=this.getQueryTimerExtensionWebGL1();t.endQueryEXT(t.TIME_ELAPSED_EXT)}async waitForQueryAndGetTime(t){return await y.repeatedTry(()=>this.disposed||this.isQueryAvailable(t,P().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION"))),this.getQueryTime(t,P().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION"))}getQueryTime(t,e){if(e===0)return null;if(e===2){let o=this.gl;return o.getQueryParameter(t,o.QUERY_RESULT)/1e6}else{let o=this.getQueryTimerExtensionWebGL1();return o.getQueryObjectEXT(t,o.QUERY_RESULT_EXT)/1e6}}isQueryAvailable(t,e){if(e===0)return!0;if(e===2){let o=this.gl,n=this.getQueryTimerExtensionWebGL2(),s=o.getQueryParameter(t,o.QUERY_RESULT_AVAILABLE);return this.disjoint==null&&(this.disjoint=this.gl.getParameter(n.GPU_DISJOINT_EXT)),s&&!this.disjoint}else{let o=this.getQueryTimerExtensionWebGL1(),n=o.getQueryObjectEXT(t,o.QUERY_RESULT_AVAILABLE_EXT);return this.disjoint==null&&(this.disjoint=this.gl.getParameter(o.GPU_DISJOINT_EXT)),n&&!this.disjoint}}pollFence(t){return new Promise(e=>{this.addItemToPoll(()=>t.isFencePassed(),()=>e())})}pollItems(){let t=eU(this.itemsToPoll.map(e=>e.isDoneFn));for(let e=0;e<=t;++e){let{resolveFn:o}=this.itemsToPoll[e];o()}this.itemsToPoll=this.itemsToPoll.slice(t+1)}addItemToPoll(t,e){if(this.itemsToPoll.push({isDoneFn:t,resolveFn:e}),this.itemsToPoll.length>1)return;let o;"setTimeoutCustom"in P().platform&&(o=P().platform.setTimeoutCustom.bind(P().platform)),y.repeatedTry(()=>(this.pollItems(),this.itemsToPoll.length===0),()=>0,null,o)}bindTextureToFrameBuffer(t){this.throwIfDisposed(),td(this.gl,t,this.framebuffer),this.debug&&em(this.gl)}unbindTextureToFrameBuffer(){this.outputTexture!=null?(td(this.gl,this.outputTexture,this.framebuffer),this.debug&&em(this.gl)):Sw(this.gl,this.framebuffer)}downloadMatrixDriver(t,e){this.bindTextureToFrameBuffer(t);let o=e();return this.unbindTextureToFrameBuffer(),o}setOutputMatrixTextureDriver(t,e,o){this.throwIfDisposed();let n=this.gl;td(n,t,this.framebuffer),this.debug&&em(n),this.outputTexture=t,ft(n,()=>n.viewport(0,0,e,o)),ft(n,()=>n.scissor(0,0,e,o))}setOutputMatrixWriteRegionDriver(t,e,o,n){this.throwIfDisposed(),ft(this.gl,()=>this.gl.scissor(t,e,o,n))}throwIfDisposed(){if(this.disposed)throw new Error("Attempted to use disposed GPGPUContext.")}throwIfNoProgram(){if(this.program==null)throw new Error("No GPU program is currently set.")}};function eU(r){let t=0;for(;t<r.length&&r[t]();++t);return t-1}var oI={};Gt(oI,{addImpl:()=>Dw,bincountImpl:()=>qp,bincountReduceImpl:()=>ld,castImpl:()=>Rw,ceilImpl:()=>Fw,concatImpl:()=>Vu,equalImpl:()=>Ow,expImpl:()=>Mw,expm1Impl:()=>Bw,floorImpl:()=>Vw,gatherNdImpl:()=>md,gatherV2Impl:()=>fd,greaterEqualImpl:()=>zw,greaterImpl:()=>Ww,lessEqualImpl:()=>Uw,lessImpl:()=>Gw,linSpaceImpl:()=>dd,logImpl:()=>Hw,maxImpl:()=>hd,maximumImpl:()=>qw,minimumImpl:()=>Kw,multiplyImpl:()=>om,negImpl:()=>jw,notEqualImpl:()=>Xw,prodImpl:()=>Yw,raggedGatherImpl:()=>gd,raggedTensorToTensorImpl:()=>xd,rangeImpl:()=>zu,rsqrtImpl:()=>Zw,scatterImpl:()=>xa,sigmoidImpl:()=>fN,simpleAbsImpl:()=>Aw,sliceImpl:()=>Gu,sparseFillEmptyRowsImpl:()=>yd,sparseReshapeImpl:()=>bd,sparseSegmentReductionImpl:()=>jp,sqrtImpl:()=>gN,squaredDifferenceImpl:()=>tI,stridedSliceImpl:()=>wd,stringNGramsImpl:()=>Uu,stringSplitImpl:()=>Hu,stringToHashBucketFastImpl:()=>qu,subImpl:()=>rI,tileImpl:()=>Id,topKImpl:()=>Cd,transposeImpl:()=>Kp,uniqueImpl:()=>Sd});function j(r,t){Array.isArray(r)||(r=[r]),r.forEach(e=>{e!=null&&y.assert(e.dtype!=="complex64",()=>`${t} does not support complex64 tensors in the CPU backend.`)})}function Aw(r){let t=new Float32Array(r.length);for(let e=0;e<r.length;++e)t[e]=Math.abs(r[e]);return t}var rU=r=>{let{x:t}=r.inputs,e=r.backend;j(t,"abs");let o=new Float32Array(y.sizeFromShape(t.shape)),n=e.data.get(t.dataId).values;return o=Aw(n),e.makeOutput(o,t.shape,t.dtype)},VT={kernelName:"Abs",backendName:"cpu",kernelFunc:rU};function Pt(r){return(t,e,o,n,s)=>{let a=v.assertAndGetBroadcastShape(t,e),i=a.length,p=y.computeStrides(a),u=y.sizeFromShape(a),c=y.getTypedArrayFromDType(s,u),l=t.length,m=e.length,f=y.computeStrides(t),d=y.computeStrides(e),h=v.getBroadcastDims(t,a),g=v.getBroadcastDims(e,a);if(h.length+g.length===0)for(let x=0;x<c.length;++x)c[x]=r(o[x%o.length],n[x%n.length]);else for(let x=0;x<c.length;++x){let b=y.indexToLoc(x,i,p),w=b.slice(-l);h.forEach($=>w[$]=0);let I=y.locToIndex(w,l,f),N=b.slice(-m);g.forEach($=>N[$]=0);let E=y.locToIndex(N,m,d);c[x]=r(o[I],n[E])}return[c,a]}}function De(r){let{inputs:t,backend:e}=r,{real:o,imag:n}=t,s=e.data.get(o.dataId).values,a=e.data.get(n.dataId).values,i=e.makeTensorInfo(o.shape,"complex64"),p=e.data.get(i.dataId);return p.complexTensorInfos={real:e.makeTensorInfo(o.shape,"float32",s),imag:e.makeTensorInfo(n.shape,"float32",a)},i}var WT={kernelName:wi,backendName:"cpu",kernelFunc:De};function Up(r,t,e="float32"){if(e==="complex64"){let n=Up(r,t,"float32"),s=Up(r,t,"float32");return De({inputs:{real:n,imag:s},backend:r})}let o=y.makeZerosTypedArray(y.sizeFromShape(t),e);return r.makeTensorInfo(t,e,o)}function Ze(r){let{inputs:t,backend:e}=r,{x:o}=t;return e.incRef(o.dataId),{dataId:o.dataId,shape:o.shape,dtype:o.dtype}}var zT={kernelName:Io,backendName:"cpu",kernelFunc:Ze};function so(r){let{inputs:t,backend:e}=r,{input:o}=t,n=e.data.get(o.dataId).complexTensorInfos.real,s=e.data.get(n.dataId).values;return e.makeTensorInfo(n.shape,n.dtype,s)}var GT={kernelName:Wi,backendName:"cpu",kernelFunc:so};function Rw(r,t,e,o){if(o==="int32"){let n=Int32Array.from(r);return[t,"int32",n]}if(o==="bool"){let n=y.toTypedArray([0],e),[s,a]=Pt((i,p)=>i!==p?1:0)(t,[],r,n,"bool");return[a,"bool",s]}throw new Error(`Error in Cast: failed to cast ${e} to ${o}`)}function ao(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{dtype:s}=o;if(s==="complex64"){if(n.dtype==="complex64")return Ze({inputs:{x:n},backend:e});let c=Up(e,n.shape,n.dtype),l=ao({inputs:{x:n},backend:e,attrs:{dtype:"float32"}}),m=De({inputs:{real:l,imag:c},backend:e});return e.disposeIntermediateTensorInfo(c),e.disposeIntermediateTensorInfo(l),m}if(n.dtype==="complex64"){let c=so({inputs:{input:n},backend:e}),l=ao({inputs:{x:c},backend:e,attrs:{dtype:s}});return e.disposeIntermediateTensorInfo(c),l}if(!y.hasEncodingLoss(n.dtype,s)){let c=Ze({inputs:{x:n},backend:e});return{dataId:c.dataId,shape:c.shape,dtype:s}}let a=e.data.get(n.dataId).values,[i,p,u]=Rw(a,n.shape,n.dtype,s);return e.makeTensorInfo(i,p,u)}var UT={kernelName:bo,backendName:"cpu",kernelFunc:ao};function Ht(r,t,e,o){return e==null?({inputs:n,backend:s})=>{let{a,b:i}=n,p=s;j([a,i],r);let u=p.data.get(a.dataId).values,c=p.data.get(i.dataId).values,l=a.dtype==="string"?v.fromUint8ToStringArray(u):u,m=a.dtype==="string"?v.fromUint8ToStringArray(c):c,f=o||a.dtype,[d,h]=t(a.shape,i.shape,l,m,f);return p.makeTensorInfo(h,f,d)}:({inputs:n,backend:s})=>{let{a,b:i}=n,p=s;if(a.dtype==="complex64"||i.dtype==="complex64"){let u=ao({inputs:{x:a},backend:p,attrs:{dtype:"complex64"}}),c=p.data.get(u.dataId),l=c.complexTensorInfos.real,m=c.complexTensorInfos.imag,f=p.data.get(l.dataId).values,d=p.data.get(m.dataId).values,h=ao({inputs:{x:i},backend:p,attrs:{dtype:"complex64"}}),g=p.data.get(h.dataId),x=g.complexTensorInfos.real,b=g.complexTensorInfos.imag,w=p.data.get(x.dataId).values,I=p.data.get(b.dataId).values,[N,E,$]=e(a.shape,i.shape,f,d,w,I),A=p.makeTensorInfo($,"float32",N),F=p.makeTensorInfo($,"float32",E),O=De({inputs:{real:A,imag:F},backend:p});return p.disposeIntermediateTensorInfo(u),p.disposeIntermediateTensorInfo(h),p.disposeIntermediateTensorInfo(A),p.disposeIntermediateTensorInfo(F),O}else{let u=p.data.get(a.dataId).values,c=p.data.get(i.dataId).values,l=o||a.dtype,[m,f]=t(a.shape,i.shape,u,c,l);return p.makeTensorInfo(f,l,m)}}}function Hp(r){return(t,e,o,n,s,a)=>{let i=v.assertAndGetBroadcastShape(t,e),p=y.sizeFromShape(i),u=i.length,c=y.computeStrides(i),l=y.getTypedArrayFromDType("float32",p),m=y.getTypedArrayFromDType("float32",p),f=v.getBroadcastDims(t,i),d=v.getBroadcastDims(e,i),h=v.mergeRealAndImagArrays(o,n),g=v.mergeRealAndImagArrays(s,a),x=t.length,b=y.computeStrides(t),w=e.length,I=y.computeStrides(e);if(f.length+d.length===0)for(let N=0;N<l.length;N++){let E=N%h.length,$=N%g.length,A=r(h[E*2],h[E*2+1],g[$*2],g[$*2+1]);l[N]=A.real,m[N]=A.imag}else for(let N=0;N<l.length;N++){let E=y.indexToLoc(N,u,c),$=E.slice(-x);f.forEach(L=>$[L]=0);let A=y.locToIndex($,x,b),F=E.slice(-w);d.forEach(L=>F[L]=0);let O=y.locToIndex(F,w,I),M=r(h[A*2],h[A*2+1],g[O*2],g[O*2+1]);l[N]=M.real,m[N]=M.imag}return[l,m,i]}}var Dw=Pt(((r,t)=>r+t)),oU=Hp(((r,t,e,o)=>({real:r+e,imag:t+o}))),fs=Ht("Add",Dw,oU),HT={kernelName:"Add",backendName:"cpu",kernelFunc:fs};function qp(r,t,e,o,n){let s=y.sizeFromShape(o),a=y.makeZerosTypedArray(n,e);for(let i=0;i<r.length;i++){let p=r[i];if(p<0)throw new Error("Input x must be non-negative!");p>=n||(s>0?a[p]+=t[i]:a[p]+=1)}return a}function ld(r,t,e,o=!1){let n=r.shape[0],s=r.shape[1],a=pt([n,e],t.dtype);for(let i=0;i<n;i++)for(let p=0;p<s;p++){let u=r.get(i,p);if(u<0)throw new Error("Input x must be non-negative!");u>=e||(o?a.set(1,i,u):t.size>0?a.set(a.get(i,u)+t.get(i,p),i,u):a.set(a.get(i,u)+1,i,u))}return a}function lr(r){return(t,e,o)=>{let n=y.getTypedArrayFromDType(e,t.length);for(let s=0;s<t.length;++s)n[s]=r(t[s],o);return n}}function yt(r,t,e){return({inputs:o,attrs:n,backend:s})=>{let{x:a}=o;if(j(a,r),a.dtype==="string"||e==="string")throw new Error("unaryKernelFunc does not support string input/output");let i=s,p=i.data.get(a.dataId).values,u=y.sizeFromShape(a.shape),c=e||a.dtype,l=y.getArrayFromDType(c,u);for(let m=0;m<u;++m)l[m]=t(p[m],n);return i.makeTensorInfo(a.shape,c,l)}}function io(r,t,e){return({inputs:o,attrs:n,backend:s})=>{let{x:a}=o;if(j(a,r),a.dtype==="string"||e==="string")throw new Error("unaryKernelFunc does not support string input/output");let i=s,p=i.data.get(a.dataId).values,u=e||a.dtype,c=t(p,u,n);return i.makeTensorInfo(a.shape,u,c)}}var Fw=lr(r=>Math.ceil(r)),nU=io(jo,Fw),qT={kernelName:jo,backendName:"cpu",kernelFunc:nU};function Vu(r,t,e,o){let n=y.getArrayFromDType(e,y.sizeFromShape(t));if(o&&e!=="string"){let s=0;r.forEach(a=>{let i=y.sizeFromShape(a.shape);n.set(a.vals,s),s+=i})}else{let s=0;r.forEach(a=>{let i=e==="string"?v.fromUint8ToStringArray(a.vals):a.vals,p=0;for(let u=0;u<a.shape[0];++u){let c=u*t[1]+s;for(let l=0;l<a.shape[1];++l)n[c+l]=i[p++]}s+=a.shape[1]})}return n}var Ow=Pt((r,t)=>r===t?1:0),Pw=Ht(nn,Ow,null,"bool"),KT={kernelName:nn,backendName:"cpu",kernelFunc:Pw};var Mw=lr(r=>Math.exp(r)),Lw=io("Exp",Mw,"float32"),jT={kernelName:"Exp",backendName:"cpu",kernelFunc:Lw};var Bw=lr(r=>Math.expm1(r)),sU=io(Fa,Bw),XT={kernelName:Fa,backendName:"cpu",kernelFunc:sU};var Vw=lr(r=>Math.floor(r)),aU=io(an,Vw),YT={kernelName:an,backendName:"cpu",kernelFunc:aU};function md(r,t,e,o,n,s,a,i,p){let u=pt([o,s],e);for(let c=0;c<o;c++){let l=[],m=0;for(let f=0;f<n;f++){let d=r[c*n+f];m+=d*a[f],l.push(d)}if(m<0||m>=p/s)throw new Error(`Invalid indices: ${l} does not index into ${i}`);for(let f=0;f<s;f++)u.values[c*s+f]=t.get(...t.indexToLoc(m*s+f))}return u}function fd(r,t,e){let o=pt(e,r.dtype);for(let n=0;n<o.size;++n){let a=o.indexToLoc(n).slice(),i=a[0],p=a[2],u=t.locToIndex([i,p]);a[2]=t.values[u];let c=r.locToIndex(a);0<=c&&c<r.values.length&&(o.values[n]=r.values[c])}return o}var Ww=Pt((r,t)=>r>t?1:0),iU=Ht(ln,Ww,null,"bool"),QT={kernelName:ln,backendName:"cpu",kernelFunc:iU};var zw=Pt((r,t)=>r>=t?1:0),uU=Ht(mn,zw,null,"bool"),ZT={kernelName:mn,backendName:"cpu",kernelFunc:uU};var Gw=Pt((r,t)=>r<t?1:0),pU=Ht(dn,Gw,null,"bool"),JT={kernelName:dn,backendName:"cpu",kernelFunc:pU};var Uw=Pt((r,t)=>r<=t?1:0),cU=Ht(hn,Uw,null,"bool"),tN={kernelName:hn,backendName:"cpu",kernelFunc:cU};function dd(r,t,e){let o=(t-r)/(e-1),n=y.makeZerosTypedArray(e,"float32");n[0]=r;for(let s=1;s<n.length;s++)n[s]=n[s-1]+o;return n}var Hw=lr(r=>Math.log(r)),lU=io("Log",Hw),eN={kernelName:"Log",backendName:"cpu",kernelFunc:lU};function hd(r,t,e,o){let n=y.getTypedArrayFromDType(o,y.sizeFromShape(e));for(let s=0;s<n.length;++s){let a=s*t,i=r[a];for(let p=0;p<t;++p){let u=r[a+p];(Number.isNaN(u)||u>i)&&(i=u)}n[s]=i}return n}var qw=Pt(((r,t)=>Math.max(r,t))),mU=Ht(bn,qw),rN={kernelName:bn,backendName:"cpu",kernelFunc:mU};var Kw=Pt(((r,t)=>Math.min(r,t))),fU=Ht(Cn,Kw),oN={kernelName:Cn,backendName:"cpu",kernelFunc:fU};var om=Pt(((r,t)=>r*t)),dU=Hp(((r,t,e,o)=>({real:r*e-t*o,imag:r*o+t*e}))),Wu=Ht(vn,om,dU),nN={kernelName:vn,backendName:"cpu",kernelFunc:Wu};function jw(r,t,e){let o=y.createScalarValue(-1,e);return om([],t,o,r,e)}function hU(r){let{inputs:t,backend:e}=r,{x:o}=t;j(o,"neg");let n=e.data.get(o.dataId).values,[s,a]=jw(n,o.shape,o.dtype);return e.makeTensorInfo(a,o.dtype,s)}var sN={kernelName:"Neg",backendName:"cpu",kernelFunc:hU};var Xw=Pt(((r,t)=>r!==t?1:0)),gU=Ht(Tn,Xw,null,"bool"),aN={kernelName:Tn,backendName:"cpu",kernelFunc:gU};function Kp(r,t,e,o,n){let s=t.length,a=y.sizeFromShape(t),i=y.computeStrides(t),p=y.computeStrides(n),u=y.getTypedArrayFromDType(e,y.sizeFromShape(n));for(let c=0;c<a;++c){let l=y.indexToLoc(c,s,i),m=new Array(l.length);for(let d=0;d<m.length;d++)m[d]=l[o[d]];let f=y.locToIndex(m,s,p);u[f]=r[c]}return u}function le(r){let{inputs:t,attrs:e,backend:o}=r,{x:n}=t,{perm:s}=e;j(n,"transpose");let a=n.shape.length,i=new Array(a);for(let l=0;l<i.length;l++)i[l]=n.shape[s[l]];let p=o.data.get(n.dataId).values,u=Kp(p,n.shape,n.dtype,s,i);return{dataId:o.write(u,i,n.dtype),shape:i,dtype:n.dtype}}var iN={kernelName:Yr,backendName:"cpu",kernelFunc:le};function Yw(r,t,e,o){let[n,s]=v.computeOutAndReduceShapes(r,o),a=Ie(t,"int32"),i=y.makeZerosTypedArray(y.sizeFromShape(n),a),p=y.sizeFromShape(s);for(let u=0;u<i.length;++u){let c=u*p,l=1;for(let m=0;m<p;++m)l*=e[c+m];i[u]=l}return{outVals:i,outShape:n,outDtype:a}}function xU(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o;j(n,"prod");let i=n.shape.length,p=y.parseAxisParam(s,n.shape),u=v.getAxesPermutation(p,i),c=p,l=n,m=[];u!=null&&(l=le({inputs:{x:n},backend:e,attrs:{perm:u}}),m.push(l),c=v.getInnerMostAxes(c.length,i));let f=e.data.get(l.dataId).values,{outVals:d,outShape:h,outDtype:g}=Yw(l.shape,l.dtype,f,c),x=h;return a&&(x=v.expandShapeToKeepDim(h,p)),m.forEach(b=>e.disposeIntermediateTensorInfo(b)),e.makeTensorInfo(x,g,d)}var uN={kernelName:Rn,backendName:"cpu",kernelFunc:xU};function yU(r,t,e){r.forEach((o,n)=>{if(o<0||o>=e){let s=y.indexToLoc(n,t.length,y.computeStrides(t)).join(",");throw new Error(`indices[${s}] = ${o} is not in [0, ${e})`)}})}function bU(r,t){for(let e=0;e<r.length;++e){let o=r[e],n=e===r.length-1?t:r[e+1].length;if(o.length===0)throw new Error("Ragged splits may not be empty");if(o[0]<0)throw new Error("Ragged splits must be non-negative");if(o[o.length-1]>n)throw new Error("Ragged splits must not point past values");for(let s=1;s<o.length;++s)if(o[s-1]>o[s])throw new Error("Ragged splits must be sorted in ascending order")}}function wU(r,t,e,o){let n=[],s=0,a=t.length-1+e.length,i=new Array(a).fill(null).map(()=>[0]);bU(e,o);let p=1;for(let u=0;u<t.length-1;++u){p*=t[u];let c=t[u+1];for(let l=1;l<p+1;++l)i[u].push(l*c)}for(let u=0;u<r.length;++u){let c=r[u],l=r[u]+1;for(let m=0;m<e.length;++m){let f=e[m],d=m+t.length-1;if(d>=0){let h=i[d],g=h[h.length-1]-f[c];for(let x=c;x<l;++x)i[d].push(f[x+1]+g)}c=f[c],l=f[l]}l!==c&&(n.push([c,l]),s+=l-c)}return{outSplits:i,valueSlices:n,numValues:s}}function IU(r){let t=[];for(let e=0;e<r.length;++e){let o=r[e].length,n=y.getArrayFromDType("int32",o);t.push(n),r[e].forEach((s,a)=>n[a]=s)}return t}function pN(r,t){let e=r.slice(0,t);for(;e.length<t;)e.push(1);for(let o=t;o<r.length;o++)e[t-1]*=r[o];return e}function CU(r,t,e,o,n,s){let a=pN(t,2)[1],i=pN(s,2)[1],p=0;for(let u of e)for(let c=u[0];c<u[1];++c){for(let l=0;l<o;++l)n[p*i+l]=r[c*a+l];++p}}function SU(r,t,e,o,n){let s=t.slice();s[0]=n;let a=y.getArrayFromDType(e,y.sizeFromShape(s)),i=r.length,p=i===0?0:i/t[0];return CU(r,t,o,p,a,s),[a,s]}function gd(r,t,e,o,n,s,a,i){if(r.length===0)throw new Error("paramsNestedSplits must be non empty");if(t[0].length===0)throw new Error("Split tensors must not be scalars");let p=t[0][0]-1;if(yU(s,a,p),o.length===0)throw new Error("params.rank must be nonzero");let u=o[0],{outSplits:c,valueSlices:l,numValues:m}=wU(s,a,r,u),f=IU(c),d=SU(e,o,n,l,m);return[f,d[0],d[1]]}var uo=v.RowPartitionType,Qw=class r{constructor(t,e,o,n,s,a,i,p,u,c){this.shape=t,this.shapeShape=e,this.values=o,this.valuesShape=n,this.valuesDType=s,this.defaultValue=a,this.defaultValueShape=i,this.rowPartitionValues=p,this.rowPartitionValuesShapes=u,this.rowPartitionTypes=v.getRowPartitionTypesHelper(c),this.raggedRank=v.getRaggedRank(this.rowPartitionTypes)}getRowPartitionTypeByDimension(t){return this.rowPartitionTypes[0]===uo.FIRST_DIM_SIZE?this.rowPartitionTypes[t+1]:this.rowPartitionTypes[t]}getRowPartitionTensor(t){return this.rowPartitionTypes[0]===uo.FIRST_DIM_SIZE?this.rowPartitionValues[t+1]:this.rowPartitionValues[t]}getMaxWidth(t){let e=this.getRowPartitionTensor(t-1);switch(this.getRowPartitionTypeByDimension(t-1)){case uo.VALUE_ROWIDS:return r.getMaxWidthValueRowID(e);case uo.ROW_SPLITS:return r.getMaxWidthRowSplit(e);default:throw new Error(`Cannot handle partition type ${uo[this.getRowPartitionTypeByDimension(t-1)]}`)}}static getMaxWidthRowSplit(t){let e=t.length;if(e===0||e===1)return 0;let o=0;for(let n=0;n<e-1;++n){let s=t[n+1]-t[n];s>o&&(o=s)}return o}static getMaxWidthValueRowID(t){let e=t.length;if(e===0)return 0;let o=0,n=t[0],s=0;for(let a=1;a<e;++a){let i=t[a];i!==n&&(n=i,s=Math.max(a-o,s),o=a)}return Math.max(e-o,s)}tensorShapeFromTensor(t,e,o=!0){if(e.length===0){if(t[0]===-1)return[];throw new Error("The only valid scalar shape tensor is the fully unknown shape specified as -1.")}return lN(t,o)}calculateOutputSize(t){let e=this.valuesShape,o=this.defaultValueShape;v.validateDefaultValueShape(o,e);let n=this.tensorShapeFromTensor(this.shape,this.shapeShape),a=v.combineRaggedTensorToTensorShapes(this.raggedRank,n,e);a[0]<0&&(a[0]=t);for(let i=1;i<=this.raggedRank;++i)a[i]<0&&(a[i]=this.getMaxWidth(i));return a}calculateFirstParentOutputIndex(t,e,o){let n=Math.min(t,o),s=[],a=0;for(let i=0;i<n;++i,a+=e)s.push(a);for(let i=n;i<t;++i)s.push(-1);return y.assert(s.length===t,()=>"Final length of result must be equal to firstDimension."),s}calculateOutputIndexRowSplit(t,e,o,n){let s=t.length,a=[];for(let i=0;i<s-1;++i){let p=t[i+1]-t[i],u=Math.min(n,p),c=e[i];c===-1&&(u=0);for(let l=0;l<u;++l)a.push(c),c+=o;for(let l=0;l<p-u;++l)a.push(-1)}if(s>0&&a.length!==t[s-1])throw new Error("Invalid row split size.");return a}calculateOutputIndexValueRowID(t,e,o,n){let s=t.length,a=[];if(s===0)return[];let i=0,p=t[0];if(p>=e.length)throw new Error(`Got currentValueRowId=${p}, which is not less than ${e.length}`);let u=e[p];a.push(u);for(let c=1;c<s;++c){let l=t[c];if(l===p)u>=0&&(++i,i<n?u+=o:u=-1);else{if(i=0,p=l,l>=e.length)throw new Error(`Got nextValueRowId=${l} which is not less than ${e.length}`);u=e[l]}a.push(u)}if(a.length!==t.length)throw new Error("Invalid row ids.");return a}calculateOutputIndex(t,e,o,n){let s=this.getRowPartitionTensor(t),a=this.getRowPartitionTypeByDimension(t);switch(a){case uo.VALUE_ROWIDS:return this.calculateOutputIndexValueRowID(s,e,o,n);case uo.ROW_SPLITS:if(s.length-1>e.length)throw new Error(`Row partition size is greater than output size: ${s.length-1} > ${e.length}`);return this.calculateOutputIndexRowSplit(s,e,o,n);default:throw new Error(`Unsupported partition type: ${uo[a]}`)}}getFirstDimensionSize(){let t=this.rowPartitionValues[0];if(this.rowPartitionTypes.length===0)throw new Error("No row_partition_types given.");let e=this.rowPartitionTypes[0];switch(e){case uo.FIRST_DIM_SIZE:return t[0];case uo.VALUE_ROWIDS:throw new Error("Cannot handle VALUE_ROWIDS in first dimension.");case uo.ROW_SPLITS:return this.rowPartitionValuesShapes[0][0]-1;default:throw new Error(`Cannot handle type ${uo[e]}`)}}compute(){if(this.rowPartitionValues[0].length<=0)throw new Error("Invalid first partition input. Tensor requires at least one element.");let e=this.getFirstDimensionSize(),o=this.calculateOutputSize(e),n=new Array(this.raggedRank+1);n[n.length-1]=1;for(let p=n.length-2;p>=0;--p)n[p]=n[p+1]*o[p+1];let s=lN(o,!1),a=y.getArrayFromDType(this.valuesDType,y.sizeFromShape(s));if(n[0]*o[0]>0){let p=this.calculateFirstParentOutputIndex(e,n[0],o[0]);for(let u=1;u<=this.raggedRank;++u)p=this.calculateOutputIndex(u-1,p,n[u],o[u]);this.setOutput(this.raggedRank,p,a,s)}return[s,a]}setOutput(t,e,o,n){if(o.length===0)return;let s=this.values,a=o,i=n.slice();i=i.slice(t+1);let p=y.sizeFromShape(i),u=e.length,c=this.defaultValue;if(c.length!==p&&c.length!==1){let d=this.defaultValueShape;St(()=>{let h=B(c,d);c=Eo(h,i).dataSync()})}let l=0,m=0,f=0;for(let d=0;d<=u;++d){let h=d<u?e[d]:-1;if(h===f){++f;continue}if(m<f){let g=s.subarray(l*p),x=a.subarray(m*p),b=(f-m)*p;cN(x,g,b)}if(d>=u){let g=o.length;h=Math.floor(g/p)}if(h>f)if(this.defaultValue.length===1)a.subarray(f*p,h*p).fill(this.defaultValue[0]),f=h;else for(;h>f;){let g=a.slice(f*p);cN(g,c,p),++f}h<0?(l=d+1,m=f):(l=d,m=f,f=m+1)}}};function cN(r,t,e){for(let o=0;o<e;o++)r[o]=t[o]}function lN(r,t){let e=[];for(let o of r){if(o<0){if(!t)throw new Error(`Dimension ${o} must be >= 0`);if(o<-1)throw new Error(`Dimension ${o} must be >= -1`);o=-1}e.push(o)}return e}function xd(r,t,e,o,n,s,a,i,p,u){return new Qw(r,t,e,o,n,s,a,i,p,u).compute()}function zu(r,t,e,o){let n=r===t,s=r<t&&e<0,a=t<r&&e>1;if(n||s||a)return y.makeZerosTypedArray(0,o);let i=Math.abs(Math.ceil((t-r)/e)),p=y.makeZerosTypedArray(i,o);t<r&&e===1&&(e=-1),p[0]=r;for(let u=1;u<p.length;u++)p[u]=p[u-1]+e;return p}var Zw=lr(r=>1/Math.sqrt(r)),vU=io(Bn,Zw),mN={kernelName:Bn,backendName:"cpu",kernelFunc:vU};function xa(r,t,e,o,n,s,a,i,p,u){let c=[o/n,n],l=r.values,m=t.values;if(o===0)return pt(e,t.dtype);let f=pt(c,t.dtype);typeof p=="string"||typeof p=="number"?f.values.fill(p):typeof p=="boolean"&&f.values.fill(+p);for(let d=0;d<s;d++){let h=[],g=0;for(let x=0;x<a;x++){let b=l[d*a+x];h.push(b),g+=b*i[x]}if(g<0||g>=o/n)throw new Error(`Invalid indices: ${h} does not index into ${e}`);for(let x=0;x<n;x++)u?f.values[g*n+x]+=m[d*n+x]:f.values[g*n+x]=t.rank===0?m[0]:m[d*n+x]}return f}var fN=lr(r=>1/(1+Math.exp(-r))),Jw=yt(Wn,r=>1/(1+Math.exp(-r))),dN={kernelName:Wn,backendName:"cpu",kernelFunc:Jw};function Gu(r,t,e,o,n){let s=ie.isSliceContinous(o,t,e),a=y.sizeFromShape(e),i=y.computeStrides(o);if(s){let l=ie.computeFlatOffset(t,i);return n==="string"?r.slice(l,l+a):r.subarray(l,l+a)}let p=n==="string"?v.fromUint8ToStringArray(r):r,u=pt(o,n,p),c=pt(e,n);for(let l=0;l<c.size;++l){let m=c.indexToLoc(l),f=m.map((d,h)=>d+t[h]);c.set(u.get(...f),...m)}return n==="string"?v.fromStringArrayToUint8(c.values):c.values}function po(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{begin:s,size:a}=o;j(n,"slice");let[i,p]=ie.parseSliceParams(n,s,a);ie.assertParamsValid(n,i,p);let u=e.data.get(n.dataId).values,c=Gu(u,i,p,n.shape,n.dtype);return e.makeTensorInfo(p,n.dtype,c)}var hN={kernelName:zs,backendName:"cpu",kernelFunc:po};function yd(r,t,e,o,n,s,a){let i=t[0],p=s[0],u=new Array(p),c=new Array(i),l=t[1];if(p===0){if(i!==0)throw new Error(v.getSparseFillEmptyRowsIndicesDenseShapeMismatch(i));let g=y.getArrayFromDType(e,0),x=y.getArrayFromDType(n,0);return[g,[0,l],x,u,c]}let m=!0,f=0,d=new Array(p).fill(0);for(let g=0;g<i;++g){let x=r[g*l];if(x<0)throw new Error(v.getSparseFillEmptyRowsNegativeIndexErrorMessage(g,x));if(x>=p)throw new Error(v.getSparseFillEmptyRowsOutOfRangeIndexErrorMessage(g,x,p));++d[x],m=m&&x>=f,f=x}let h=!0;for(let g=0;g<p;++g){let x=d[g]===0;u[g]=x,h=h&&!x,d[g]=Math.max(d[g],1),g>0&&(d[g]+=d[g-1])}if(h&&m){let g=r,x=o;for(let b=0;b<i;++b)c[b]=b;return[g,[i,l],x,u,c]}else{let g=d[p-1],x=y.getArrayFromDType(e,g*l),b=y.getArrayFromDType(n,g),w=new Array(p).fill(0);for(let I=0;I<i;++I){let N=r[I*l],E=w[N],$=(N===0?0:d[N-1])+E;w[N]++;for(let A=0;A<l;++A)x[$*l+A]=r[I*l+A];b[$]=o[I],c[I]=$}for(let I=0;I<p;++I)if(w[I]===0){let E=I===0?0:d[I-1];x[E*l+0]=I;for(let $=1;$<l;++$)x[E*l+$]=0;b[E]=a}return[x,[g,l],b,u,c]}}function bd(r,t,e,o,n){let s=y.sizeFromShape(o),a=t[0],i=n.length,p=[],u=1,c=-1;for(let g=0;g<i;++g){let x=n[g];if(x===-1){if(c!==-1)throw new Error(v.getSparseReshapeMultipleNegativeOneOutputDimErrorMessage(c,g));c=g,p.push(1)}else{if(x<0)throw new Error(v.getSparseReshapeNegativeOutputDimErrorMessage(g,x));u*=x,p.push(x)}}if(c!==-1){if(u<=0)throw new Error(v.getSparseReshapeEmptyTensorZeroOutputDimErrorMessage());let g=Math.trunc(s/u);if(u*g!==s)throw new Error(v.getSparseReshapeInputOutputMultipleErrorMessage(o,p));p[c]=g}if(y.sizeFromShape(p)!==s)throw new Error(v.getSparseReshapeInputOutputMismatchErrorMessage(o,p));let m=o.length,f=[];if(m>0){f[m-1]=1;for(let g=m-2;g>=0;--g)f[g]=f[g+1]*o[g+1]}let d=[];if(i>0){d[i-1]=1;for(let g=i-2;g>=0;--g)d[g]=d[g+1]*p[g+1]}let h=y.getArrayFromDType(e,a*i);for(let g=0;g<a;++g){let x=0;for(let b=0;b<m;++b)x+=r[g*m+b]*f[b];for(let b=0;b<i;++b)h[g*i+b]=Math.trunc(x/d[b]),x%=d[b]}return[h,[a,i],p]}function jp(r,t,e,o,n,s=!1,a=0){let i=o.length,p=[t[0],r.length/t[0]],u=p[1],l=i>0?n[i-1]+1:0;if(l<0)throw new Error(v.getSparseSegmentReductionNegativeSegmentIdsErrorMessage());let m=t.slice();m[0]=l;let f=m.reduce((w,I)=>w*I,1),d=y.getArrayFromDType(e,f);if(i===0)return l>0&&d.fill(a),[d,m];if(l<=0)throw new Error(v.getSparseSegmentReductionNegativeSegmentIdsErrorMessage());let h=0,g=1,x=0,b=n[h];for(;;){let w=0;if(g<i){if(w=n[g],b===w){++g;continue}if(b>=w)throw new Error(v.getSparseSegmentReductionNonIncreasingSegmentIdsErrorMessage())}if(b<0||b>=l)throw new Error(v.getSparseSegmentReductionSegmentIdOutOfRangeErrorMessage(b,l));b>x&&d.fill(a,x*u,b*u);for(let I=h;I<g;++I){let N=o[I];if(N<0||N>=p[0])throw new Error(v.getSparseSegmentReductionIndicesOutOfRangeErrorMessage(I,o[I],p[0]));for(let E=0;E<u;E++)d[b*u+E]+=r[N*u+E]}if(s)for(let I=0;I<u;I++)d[b*u+I]/=g-h;if(h=g,++g,x=b+1,b=w,g>i)break}return x<l&&d.fill(a,x*u,l*u),[d,m]}var gN=lr(r=>Math.sqrt(r)),TU=yt(zn,r=>Math.sqrt(r)),xN={kernelName:zn,backendName:"cpu",kernelFunc:TU};var tI=Pt(((r,t)=>{let e=r-t;return e*e})),NU=Ht(Hn,tI),yN={kernelName:Hn,backendName:"cpu",kernelFunc:NU};function wd(r,t,e,o){let n=pt(r,t.dtype);for(let s=0;s<n.size;s++){let a=n.indexToLoc(s),i=new Array(a.length);for(let p=0;p<i.length;p++)i[p]=a[p]*e[p]+o[p];n.set(t.get(...i),...a)}return n}var eI=class{constructor(t,e,o,n,s,a){this.separator=y.encodeString(t),this.nGramWidths=e,this.leftPad=y.encodeString(o),this.rightPad=y.encodeString(n),this.padWidth=s,this.preserveShort=a}getPadWidth(t){return Math.min(this.padWidth<0?t-1:this.padWidth,t-1)}getNumNGrams(t,e){let o=this.getPadWidth(e);return Math.max(0,t+2*o-e+1)}createNGrams(t,e,o,n,s,a){for(let i=0;i<s;++i){let p=this.getPadWidth(a),u=Math.max(0,p-i),c=Math.max(0,p-(s-(i+1))),l=a-(u+c),m=e+(u>0?0:i-p),f=0;f+=u*this.leftPad.length;for(let b=0;b<l;++b)f+=t[m+b].length;f+=c*this.rightPad.length;let d=u+c+l-1;f+=d*this.separator.length,o[n+i]=new Uint8Array(f);let h=o[n+i],g=0,x=b=>b.forEach(w=>h[g++]=w);for(let b=0;b<u;++b)x(this.leftPad),x(this.separator);for(let b=0;b<l-1;++b)x(t[m+b]),x(this.separator);if(l>0){x(t[m+l-1]);for(let b=0;b<c;++b)x(this.separator),x(this.rightPad)}else{for(let b=0;b<c-1;++b)x(this.rightPad),x(this.separator);x(this.rightPad)}}}compute(t,e){let o=t.length,n=e.length;if(n>0){let p=e[0];if(p!==0)throw new Error(`First split value must be 0, got ${p}`);for(let u=1;u<n;++u){let c=e[u]>=p;if(c=c&&e[u]<=o,!c)throw new Error(`Invalid split value ${e[u]}, must be in [${p}, ${o}]`);p=e[u]}if(p!==o)throw new Error(`Last split value must be data size. Expected ${o}, got ${p}`)}let s=n-1,a=y.getArrayFromDType("int32",n);if(o===0||n===0){let p=new Array(o);for(let u=0;u<=s;++u)a[u]=0;return[p,a]}a[0]=0;for(let p=1;p<=s;++p){let u=e[p]-e[p-1],c=0;this.nGramWidths.forEach(l=>{c+=this.getNumNGrams(u,l)}),this.preserveShort&&u>0&&c===0&&(c=1),a[p]=a[p-1]+c}let i=new Array(a[s]);for(let p=0;p<s;++p){let u=e[p],c=a[p];if(this.nGramWidths.forEach(l=>{let m=e[p+1]-e[p],f=this.getNumNGrams(m,l);this.createNGrams(t,u,i,c,f,l),c+=f}),this.preserveShort&&c===a[p]){let l=e[p+1]-e[p];if(l===0)continue;let m=l+2*this.padWidth;this.createNGrams(t,u,i,c,1,m)}}return[i,a]}};function Uu(r,t,e,o,n,s,a,i){return new eI(e,o,n,s,a,i).compute(r,t)}function kU(r,t,e,o){if(!r.length)return;if(t.length===0){for(let s=0;s<r.length;++s)o.push(r.subarray(s,s+1));return}if(t.length===1){let s=t[0],a=r.indexOf(s);for(;a!==-1;){let i=r.subarray(0,a);(!e||i.length!==0)&&o.push(i),r=r.subarray(a+1),a=r.indexOf(s)}(!e||r.length!==0)&&o.push(r);return}let n=0;for(let s=0;s<r.length+1;s++)if(s===r.length||t.indexOf(r[s])!==-1){let a=r.subarray(n,s);(!e||a.length!==0)&&o.push(a),n=s+1}}function Hu(r,t,e){let o=r.length,n=[],s=0,a=0,i=new Array(o);for(let m=0;m<o;++m){let f=n.length;kU(r[m],t,e,n);let d=n.length-f;i[m]=d,s+=d,a=Math.max(a,d)}let p=y.getArrayFromDType("int32",s*2),u=new Array(s),c=[o,a],l=0;for(let m=0;m<o;++m)for(let f=0;f<i[m];++f)p[l*2]=m,p[l*2+1]=f,u[l]=n[l],++l;return[p,u,c]}function qu(r,t){let e=y.getArrayFromDType("int32",r.length);for(let o=0;o<r.length;++o)e[o]=y.fingerPrint64(r[o]).modulo(t).getLowBitsUnsigned();return e}var rI=Pt(((r,t)=>r-t)),_U=Hp(((r,t,e,o)=>({real:r-e,imag:t-o}))),nm=Ht("Sub",rI,_U),bN={kernelName:"Sub",backendName:"cpu",kernelFunc:nm};function Id(r,t){let e=new Array(r.rank);for(let n=0;n<e.length;n++)e[n]=r.shape[n]*t[n];let o=pt(e,r.dtype);for(let n=0;n<o.values.length;++n){let s=o.indexToLoc(n),a=new Array(r.rank);for(let p=0;p<a.length;p++)a[p]=s[p]%r.shape[p];let i=r.locToIndex(a);o.values[n]=r.values[i]}return o}var sm=(r,t)=>{let e=t.value-r.value;return e===0?r.index-t.index:e};function wN(r,t,e=0,o=r.length-1){for(;o>e;){if(o-e>600){let i=o-e+1,p=t-e+1,u=Math.log(i),c=.5*Math.exp(2*u/3),l=.5*Math.sqrt(u*c*(i-c)/i)*Math.sign(p-i/2),m=Math.max(e,Math.floor(t-p*c/i+l)),f=Math.min(o,Math.floor(t+(i-p)*c/i+l));wN(r,t,m,f)}let n=r[t],s=e,a=o;for(y.swap(r,e,t),sm(r[o],n)>0&&y.swap(r,e,o);s<a;){for(y.swap(r,s,a),s++,a--;sm(r[s],n)<0;)s=s+1;for(;sm(r[a],n)>0;)a=a-1}sm(r[e],n)===0?y.swap(r,e,a):(a=a+1,y.swap(r,a,o)),a<=t&&(e=a+1),t<=a&&(o=a-1)}}function Cd(r,t,e,o,n){let s=t[t.length-1],[a,i]=[r.length/s,s],p=y.getTypedArrayFromDType(e,a*o),u=y.getTypedArrayFromDType("int32",a*o);for(let l=0;l<a;l++){let m=l*i,f=r.subarray(m,m+i),d=new Array(f.length);f.forEach((b,w)=>d[w]={value:b,index:w}),o<d.length&&(wN(d,o),d=d.slice(0,o)),n&&d.sort(sm);let h=l*o,g=p.subarray(h,h+o),x=u.subarray(h,h+o);for(let b=0;b<o;b++)g[b]=d[b].value,x[b]=d[b].index}let c=t.slice();return c[c.length-1]=o,[pt(c,e,p),pt(c,"int32",u)]}function Sd(r,t,e,o){let n=y.parseAxisParam(t,e)[0],s=[1,e[0],1];for(let d=0;d<n;d++)s[0]*=e[d];s[1]=e[n];for(let d=n+1;d<e.length;d++)s[2]*=e[d];let a={},i=new Int32Array(e[n]),p=new Xt(s,o,r),u=[],c=s[0]===1&&s[2]===1;for(let d=0;d<e[n];d++){let h;if(c)h=r[d].toString();else{let g=[];for(let x=0;x<s[0];x++)for(let b=0;b<s[2];b++)g.push(p.get(x,d,b));h=g.join(",")}if(a[h]!==void 0)i[d]=a[h];else{let g=Object.keys(a).length;a[h]=g,i[d]=g,u.push(d)}}let l=s.slice();l[1]=Object.keys(a).length;let m=new Xt(l,o);u.forEach((d,h)=>{for(let g=0;g<s[0];g++)for(let x=0;x<s[2];x++)m.set(p.get(g,d,x),g,h,x)});let f=e.slice();return f[n]=l[1],{outputValues:m.values,outputShape:f,indices:i}}var{addImpl:IN,bincountImpl:vd,bincountReduceImpl:CN,castImpl:SN,ceilImpl:vN,concatImpl:TN,equalImpl:NN,expImpl:kN,expm1Impl:_N,floorImpl:EN,gatherNdImpl:$N,gatherV2Impl:AN,greaterImpl:RN,greaterEqualImpl:DN,lessImpl:FN,lessEqualImpl:ON,linSpaceImpl:PN,logImpl:MN,maxImpl:LN,maximumImpl:BN,minimumImpl:VN,multiplyImpl:WN,negImpl:zN,notEqualImpl:GN,prodImpl:UN,raggedGatherImpl:HN,raggedTensorToTensorImpl:qN,rangeImpl:KN,rsqrtImpl:jN,scatterImpl:XN,sigmoidImpl:YN,simpleAbsImpl:Td,sliceImpl:QN,sparseFillEmptyRowsImpl:ZN,sparseReshapeImpl:JN,sparseSegmentReductionImpl:Nd,sqrtImpl:t1,stridedSliceImpl:e1,stringNGramsImpl:r1,stringSplitImpl:o1,stringToHashBucketFastImpl:n1,subImpl:s1,tileImpl:a1,topKImpl:i1,transposeImpl:Ku,uniqueImpl:u1}=oI;function nI(r,t){return["x","y","z","w","u","v"].slice(0,t).map(e=>`${r}.${e}`)}function be(r,t){return t===1?[r]:nI(r,t)}function p1(r,t){if(r===1)return"rc";let e="";for(let o=0;o<r;o++)e+=t[o],o<r-1&&(e+=",");return e}var kd=class{constructor(t){if(this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0,this.outputShape=t,this.rank=t.length,this.enableShapeUniforms=re(this.outputShape.length),this.rank===0)this.userCode=`
        void main() {
          setOutput(vec4(getA(), 0., 0., 0.));
        }
      `;else{let e=be("rc",this.rank),o=vt(this.rank),n=this.getOutOfBoundsCondition(e),s=this.getSetup(e),a=this.getOutput(e);this.userCode=`
        void main() {
          ${o} rc = getOutputCoords();

          if(${n}) {
            setOutput(vec4(0));
          } else {
            ${s}

            setOutput(vec4(${a}));
          }
        }
      `}}getSourceCoordsArr(t){let e=[];for(let o=0;o<=1;o++)for(let n=0;n<=1;n++){let s=`${o===0?"r":"rp1"}, ${n===0?"c":"cp1"}`;for(let a=2;a<this.rank;a++)s=`${t[t.length-1-a]},`+s;e.push(s)}return e}getOutOfBoundsCondition(t){if(this.rank===1)return`rc > ${this.enableShapeUniforms?"outShape":this.outputShape[0]}`;let e="";for(let o=this.rank-2;o<this.rank;o++)e+=`${t[o]} >= ${this.enableShapeUniforms?`outShape[${o}]`:this.outputShape[o]}`,o<this.rank-1&&(e+="||");return e}getSetup(t){if(this.rank===1)return"";let e=t.slice(-2),o=this.enableShapeUniforms?`outShape[${this.rank} - 1]`:this.outputShape[this.rank-1],n=this.enableShapeUniforms?`outShape[${this.rank} - 2]`:this.outputShape[this.rank-2];return`
      int r = ${e[0]};
      int c = ${e[1]};
      int rp1 = r + 1;
      int cp1 = c + 1;

      bool cEdge = cp1 >= ${o};
      bool rEdge = rp1 >= ${n};
    `}getOutput(t){let e=this.getSourceCoordsArr(t);return this.rank===1?`getA(rc), (rc + 1 >= ${this.enableShapeUniforms?"outShape":this.outputShape[0]} ? 0. : getA(rc + 1)), 0, 0`:`getA(${e[0]}),
            cEdge ? 0. : getA(${e[1]}),
            rEdge ? 0. : getA(${e[2]}),
            rEdge || cEdge ? 0. : getA(${e[3]})`}};var Xp=class{constructor(t,e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"inputShape",type:"ivec3"}],this.outputShape=t,this.enableShapeUniforms=re(this.outputShape.length);let o="";for(let n=0;n<4;n++){let s="thisRC = rc;";n%2===1&&(s+="thisRC.z += 1;"),n>1&&(s+="thisRC.y += 1;"),o+=`
        ${s}
        ${n>0?"if(thisRC.y < rows && thisRC.z < cols){":""}
          int flatIndex = getFlatIndex(thisRC);

          ivec3 inputRC = inputCoordsFromReshapedOutCoords(flatIndex);
          vec2 inputRCInnerDims = vec2(float(inputRC.y),float(inputRC.z));

          result[${n}] =
            getChannel(getA(inputRC.x, inputRC.y, inputRC.z), inputRCInnerDims);
        ${n>0?"}":""}
      `}this.userCode=`
      ${EU(e,this.enableShapeUniforms)}
      ${this.enableShapeUniforms?Mp():Pp(t)}

      void main() {
        ivec3 rc = getOutputCoords();

        vec4 result = vec4(0.);

        ivec3 thisRC;
        int rows = ${this.enableShapeUniforms?"outShape[1]":t[1]};
        int cols = ${this.enableShapeUniforms?"outShape[2]":t[2]};

        ${o}

        setOutput(result);
      }
    `}};function EU(r,t){return`
    ivec3 inputCoordsFromReshapedOutCoords(int index) {
      ${t?hT(["r","c","d"],"inputShape"):Po(["r","c","d"],r)}
      return ivec3(r, c, d);
    }
  `}var _d=class{constructor(t){this.gpgpu=t,this.numUsedTextures=0,this.numFreeTextures=0,this._numBytesAllocated=0,this._numBytesFree=0,this.freeTextures={},this.logEnabled=!1,this.usedTextures={}}acquireTexture(t,e,o){let n=l1(e,o),s=m1(t,n,o);s in this.freeTextures||(this.freeTextures[s]=[]),s in this.usedTextures||(this.usedTextures[s]=[]);let a=c1(t,n,this.gpgpu.gl,this.gpgpu.textureConfig,o);if(this.freeTextures[s].length>0){this.numFreeTextures--,this.numUsedTextures++,this._numBytesFree-=a,this.log();let p=this.freeTextures[s].shift();return this.usedTextures[s].push(p),p}let i;return n===Ge.PACKED_2X2_FLOAT32?i=this.gpgpu.createPackedMatrixTexture(t[0],t[1]):n===Ge.PACKED_2X2_FLOAT16?i=this.gpgpu.createFloat16PackedMatrixTexture(t[0],t[1]):n===Ge.UNPACKED_FLOAT32?i=this.gpgpu.createFloat32MatrixTexture(t[0],t[1]):n===Ge.UNPACKED_FLOAT16?i=this.gpgpu.createFloat16MatrixTexture(t[0],t[1]):n===Ge.PACKED_4X1_UNSIGNED_BYTE&&(i=this.gpgpu.createUnsignedBytesMatrixTexture(t[0],t[1])),this.usedTextures[s].push(i),this.numUsedTextures++,this._numBytesAllocated+=a,this.log(),i}releaseTexture(t,e,o,n){if(this.freeTextures==null)return;let s=l1(o,n),a=m1(e,s,n);a in this.freeTextures||(this.freeTextures[a]=[]);let i=c1(e,s,this.gpgpu.gl,this.gpgpu.textureConfig,n),p=P().get("WEBGL_DELETE_TEXTURE_THRESHOLD");p!==-1&&this._numBytesAllocated>p?(this.gpgpu.deleteMatrixTexture(t.texture),this._numBytesAllocated-=i):(this.freeTextures[a].push(t),this.numFreeTextures++,this._numBytesFree+=i),this.numUsedTextures--;let u=this.usedTextures[a],c=u.indexOf(t);if(c<0)throw new Error("Cannot release a texture that was never provided by this texture manager");u.splice(c,1),this.log()}log(){if(!this.logEnabled)return;let t=this.numFreeTextures+this.numUsedTextures;console.log("Free/Used",`${this.numFreeTextures} / ${this.numUsedTextures}`,`(${t})`);let e=this._numBytesFree/this._numBytesAllocated;console.log(`Bytes allocated: ${this._numBytesAllocated}`),console.log(`Bytes unused: ${this._numBytesFree} (${Math.round(100*e)}%)`)}get numBytesAllocated(){return this._numBytesAllocated}get numBytesFree(){return this._numBytesFree}getNumUsedTextures(){return this.numUsedTextures}getNumFreeTextures(){return this.numFreeTextures}dispose(){if(this.freeTextures!=null){for(let t in this.freeTextures)this.freeTextures[t].forEach(e=>{this.gpgpu.deleteMatrixTexture(e.texture)});for(let t in this.usedTextures)this.usedTextures[t].forEach(e=>{this.gpgpu.deleteMatrixTexture(e.texture)});this.freeTextures=null,this.usedTextures=null,this.numUsedTextures=0,this.numFreeTextures=0,this._numBytesAllocated=0,this._numBytesFree=0}}};function $U(r,t){let e=r;if(t===e.R32F)return 4;if(t===e.R16F)return 2;if(t===e.RGBA32F)return 16;if(t===r.RGBA)return 16;if(t===e.RGBA16F)return 8;if(t===e.RGBA8)return 4;throw new Error(`Unknown internal format ${t}`)}function c1(r,t,e,o,n){let s=AU(t,o),a;if(n){let[p,u]=ls(r[0],r[1]);a=p*u}else{let[p,u]=Pu(r[0],r[1]);a=p*u}let i=$U(e,s);return a*i}function AU(r,t){switch(r){case Ge.PACKED_2X2_FLOAT32:return Ew(t);case Ge.PACKED_2X2_FLOAT16:return $w(t);case Ge.UNPACKED_FLOAT32:return Nw(t);case Ge.UNPACKED_FLOAT16:return kw(t);case Ge.PACKED_4X1_UNSIGNED_BYTE:return _w(t);default:throw new Error(`Unknown physical texture type ${r}`)}}function RU(r){return P().getBool("WEBGL_RENDER_FLOAT32_ENABLED")?r?Ge.PACKED_2X2_FLOAT32:Ge.UNPACKED_FLOAT32:r?Ge.PACKED_2X2_FLOAT16:Ge.UNPACKED_FLOAT16}function l1(r,t){if(r===Qe.UPLOAD)return Ge.PACKED_2X2_FLOAT32;if(r===Qe.RENDER||r==null)return RU(t);if(r===Qe.DOWNLOAD||r===Qe.PIXELS)return Ge.PACKED_4X1_UNSIGNED_BYTE;throw new Error(`Unknown logical texture type ${r}`)}function m1(r,t,e){return`${r[0]}_${r[1]}_${t}_${e}`}var or=class{constructor(t,e){this.variableNames=["A"],this.outputShape=t,this.enableShapeUniforms=re(this.outputShape.length),this.userCode=`
      float unaryOperation(float x) {
        ${e}
      }

      void main() {
        float x = getAAtOutCoords();
        float y = unaryOperation(x);

        setOutput(y);
      }
    `}},Ee="if (isnan(x)) return x;",f1="return x;",sI="return abs(x);";var d1="return (x >= 0.0) ? x : (exp(x) - 1.0);",h1=Ee+`
  return (x < 0.0) ? 0.0 : x;
`,g1=Ee+`
  return (x < 0.0) ? 0.0 : min(6.0, x);
`,ju="return x;",x1="return 1.0 / (1.0 + exp(-1.0 * x));";var b1="return x;",w1=`
  vec4 result;

  result.r = (x.r >= 0.0) ? x.r : (exp(x.r) - 1.0);
  result.g = (x.g >= 0.0) ? x.g : (exp(x.g) - 1.0);
  result.b = (x.b >= 0.0) ? x.b : (exp(x.b) - 1.0);
  result.a = (x.a >= 0.0) ? x.a : (exp(x.a) - 1.0);

  return result;
`,I1=`
  vec4 result = x * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,C1=`
  vec4 result = min(x, vec4(6.)) * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,S1="return 1.0 / (1.0 + exp(-1.0 * x));",Ur=class{constructor(t,e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=t,this.enableShapeUniforms=re(this.outputShape.length),this.userCode=`
      vec4 unaryOperation(vec4 x) {
        ${e}
      }

      void main() {
        vec4 x = getAAtOutCoords();
        vec4 y = unaryOperation(x);

        setOutput(y);
      }
    `}};var Ed=class{constructor(t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!1,this.outputShape=t,this.enableShapeUniforms=re(this.outputShape.length);let e=t.length,o=be("rc",e),n=vt(e),s=p1(e,o),a=o.slice(-2),i=e<=1?"rc":`vec2(${a.join(",")})`;this.userCode=`
      void main() {
        ${n} rc = getOutputCoords();
        vec4 packedInput = getA(${s});

        setOutput(getChannel(packedInput, ${i}));
      }
    `}};var FU=ze.whereImpl,OU=1e-7,PU=1e-4,$d={};function MU(r){return r in $d||($d[r]={}),$d[r]}var LU=P().getNumber("CPU_HANDOFF_SIZE_THRESHOLD"),BU=600;function VU(){return P().global.screen==null?1024:P().global.screen.height*P().global.screen.width*window.devicePixelRatio*BU/1024/1024}var am=class r extends jr{constructor(t){if(super(),this.pendingRead=new WeakMap,this.pendingDisposal=new WeakSet,this.dataRefCount=new WeakMap,this.numBytesInGPU=0,this.uploadWaitMs=0,this.downloadWaitMs=0,this.lastGlFlushTime=0,this.warnedAboutMemory=!1,this.pendingDeletes=0,this.disposed=!1,!P().getBool("HAS_WEBGL"))throw new Error("WebGL is not supported on this device");let e;if(t!=null){if(t instanceof Gp)e=t;else{let o=Er(P().getNumber("WEBGL_VERSION"),t);e=new Gp(o)}this.binaryCache={},this.gpgpuCreatedLocally=!1}else{let o=Er(P().getNumber("WEBGL_VERSION"));e=new Gp(o),this.binaryCache=MU(P().getNumber("WEBGL_VERSION")),this.gpgpuCreatedLocally=!0}this.gpgpu=e,this.canvas=this.gpgpu.gl.canvas,this.textureManager=new _d(this.gpgpu),this.numMBBeforeWarning=VU(),this.texData=new Wo(this,zr())}nextDataId(){return r.nextDataId++}numDataIds(){return this.texData.numDataIds()-this.pendingDeletes}write(t,e,o){if((P().getBool("WEBGL_CHECK_NUMERICAL_PROBLEMS")||P().getBool("DEBUG"))&&this.checkNumericalProblems(t),o==="complex64"&&t!=null)throw new Error("Cannot write to a complex64 dtype. Please use tf.complex(real, imag).");let n={id:this.nextDataId()};return this.texData.set(n,{shape:e,dtype:o,values:t,usage:Qe.UPLOAD,refCount:1}),n}refCount(t){return this.texData.has(t)?this.texData.get(t).refCount:0}incRef(t){let e=this.texData.get(t);e.refCount++}decRef(t){if(this.texData.has(t)){let e=this.texData.get(t);e.refCount--}}move(t,e,o,n,s){if(P().getBool("DEBUG")&&this.checkNumericalProblems(e),n==="complex64")throw new Error("Cannot write to a complex64 dtype. Please use tf.complex(real, imag).");this.texData.set(t,{shape:o,dtype:n,values:e,usage:Qe.UPLOAD,refCount:s})}disposeIntermediateTensorInfo(t){this.disposeData(t.dataId)}readSync(t){let e=this.texData.get(t),{values:o,dtype:n,complexTensorInfos:s,slice:a,shape:i,isPacked:p}=e;if(a!=null){let m;p?m=new Ur(i,ju):m=new or(i,ju);let f=this.runWebGLProgram(m,[{dataId:t,shape:i,dtype:n}],n),d=this.readSync(f.dataId);return this.disposeIntermediateTensorInfo(f),d}if(o!=null)return this.convertAndCacheOnCPU(t);if(n==="string")return o;let u=this.activeTimers!=null,c;u&&(c=y.now());let l;if(n==="complex64"){let m=this.readSync(s.real.dataId),f=this.readSync(s.imag.dataId);l=v.mergeRealAndImagArrays(m,f)}else l=this.getValuesFromTexture(t);return u&&(this.downloadWaitMs+=y.now()-c),this.convertAndCacheOnCPU(t,l)}async read(t){if(this.pendingRead.has(t)){let d=this.pendingRead.get(t);return new Promise(h=>d.push(h))}let e=this.texData.get(t),{values:o,shape:n,slice:s,dtype:a,complexTensorInfos:i,isPacked:p}=e;if(s!=null){let d;p?d=new Ur(n,ju):d=new or(n,ju);let h=this.runWebGLProgram(d,[{dataId:t,shape:n,dtype:a}],a),g=this.read(h.dataId);return this.disposeIntermediateTensorInfo(h),g}if(o!=null)return this.convertAndCacheOnCPU(t);if(P().getBool("DEBUG")&&!P().getBool("WEBGL_DOWNLOAD_FLOAT_ENABLED")&&P().getNumber("WEBGL_VERSION")===2)throw new Error("tensor.data() with WEBGL_DOWNLOAD_FLOAT_ENABLED=false and WEBGL_VERSION=2 not yet supported.");let u=null,c;if(a!=="complex64"&&P().get("WEBGL_BUFFER_SUPPORTED")){c=this.decode(t);let d=this.texData.get(c.dataId);u=this.gpgpu.createBufferFromTexture(d.texture.texture,...Zl(n))}this.pendingRead.set(t,[]),a!=="complex64"&&await this.gpgpu.createAndWaitForFence();let l;if(a==="complex64"){let d=await Promise.all([this.read(i.real.dataId),this.read(i.imag.dataId)]),h=d[0],g=d[1];l=v.mergeRealAndImagArrays(h,g)}else if(u==null)l=this.getValuesFromTexture(t);else{let d=y.sizeFromShape(n);l=this.gpgpu.downloadFloat32MatrixFromBuffer(u,d)}if(c!=null&&this.disposeIntermediateTensorInfo(c),u!=null){let d=this.gpgpu.gl;ft(d,()=>d.deleteBuffer(u))}let m=this.convertAndCacheOnCPU(t,l),f=this.pendingRead.get(t);return this.pendingRead.delete(t),f.forEach(d=>d(m)),this.pendingDisposal.has(t)&&(this.pendingDisposal.delete(t),this.disposeData(t)&&zr().removeDataId(t,this),this.pendingDeletes--),m}readToGPU(t,e={}){let o=this.texData.get(t),{values:n,shape:s,slice:a,dtype:i,isPacked:p,texture:u}=o;if(i==="complex64")throw new Error("Does not support reading texture for complex64 dtype.");if(a!=null){let f;p?f=new Ur(s,ju):f=new or(s,ju);let d=this.runWebGLProgram(f,[{dataId:t,shape:s,dtype:i}],i),h=this.readToGPU(d,e);return this.disposeIntermediateTensorInfo(d),h}if(u==null)throw n!=null?new Error("Data is not on GPU but on CPU."):new Error("There is no data on GPU or CPU.");let c=this.decode(t,e.customTexShape),l=zr().makeTensorFromTensorInfo(c),m=this.texData.get(c.dataId);return Object.assign({tensorRef:l},m.texture)}bufferSync(t){let e=this.readSync(t.dataId);if(t.dtype==="string")try{let o=e.map(n=>y.decodeString(n));return pt(t.shape,t.dtype,o)}catch{throw new Error("Failed to decode encoded string bytes into utf-8")}return pt(t.shape,t.dtype,e)}checkNumericalProblems(t){if(t!=null)for(let e=0;e<t.length;e++){let o=t[e];if(!Xv(o))throw P().getBool("WEBGL_RENDER_FLOAT32_CAPABLE")?Error(`The value ${o} cannot be represented with your current settings. Consider enabling float32 rendering: 'tf.env().set('WEBGL_RENDER_FLOAT32_ENABLED', true);'`):Error(`The value ${o} cannot be represented on this device.`)}}getValuesFromTexture(t){let{shape:e,dtype:o,isPacked:n}=this.texData.get(t),s=y.sizeFromShape(e);if(P().getBool("WEBGL_DOWNLOAD_FLOAT_ENABLED")){let m=this.decode(t),f=this.texData.get(m.dataId),d=this.gpgpu.downloadMatrixFromPackedTexture(f.texture.texture,...Zl(e)).subarray(0,s);return this.disposeIntermediateTensorInfo(m),d}let a=P().getBool("WEBGL_PACK")&&n===!0,i=a?ed(e):e,p=a?new ud(i):new id(i),u=this.runWebGLProgram(p,[{shape:i,dtype:o,dataId:t}],"float32"),c=this.texData.get(u.dataId),l=this.gpgpu.downloadByteEncodedFloatMatrixFromOutputTexture(c.texture.texture,c.texShape[0],c.texShape[1]).subarray(0,s);return this.disposeIntermediateTensorInfo(u),l}timerAvailable(){return P().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0}time(t){let e=this.activeTimers,o=[],n=!1;this.programTimersStack==null?(this.programTimersStack=o,n=!0):this.activeTimers.push(o),this.activeTimers=o,t();let s=y.flatten(this.activeTimers.map(p=>p.query)).filter(p=>p!=null),a=y.flatten(this.activeTimers.map(p=>p.name)).filter(p=>p!=null);this.activeTimers=e,n&&(this.programTimersStack=null);let i={uploadWaitMs:this.uploadWaitMs,downloadWaitMs:this.downloadWaitMs,kernelMs:null,wallMs:null};return(async()=>{if(P().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0){let p=await Promise.all(s);i.kernelMs=y.sum(p),i.getExtraProfileInfo=()=>p.map((u,c)=>({name:a[c],ms:u})).map(u=>`${u.name}: ${u.ms}`).join(", ")}else i.kernelMs={error:"WebGL query timers are not supported in this environment."};return this.uploadWaitMs=0,this.downloadWaitMs=0,i})()}memory(){return{unreliable:!1,numBytesInGPU:this.numBytesInGPU,numBytesInGPUAllocated:this.textureManager.numBytesAllocated,numBytesInGPUFree:this.textureManager.numBytesFree}}startTimer(){return P().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0?this.gpgpu.beginQuery():{startMs:y.now(),endMs:null}}endTimer(t){return P().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0?(this.gpgpu.endQuery(),t):(t.endMs=y.now(),t)}async getQueryTime(t){if(P().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0)return this.gpgpu.waitForQueryAndGetTime(t);let e=t;return e.endMs-e.startMs}disposeData(t,e=!1){if(this.pendingDisposal.has(t))return!1;if(!this.texData.has(t))return!0;if(e?this.texData.get(t).refCount=0:this.texData.get(t).refCount--,!e&&this.texData.get(t).refCount>0)return!1;if(this.pendingRead.has(t))return this.pendingDisposal.add(t),this.pendingDeletes++,!1;this.releaseGPUData(t);let{complexTensorInfos:o}=this.texData.get(t);return o!=null&&(this.disposeData(o.real.dataId,e),this.disposeData(o.imag.dataId,e)),this.texData.delete(t),!0}releaseGPUData(t){let{texture:e,dtype:o,texShape:n,usage:s,isPacked:a,slice:i}=this.texData.get(t),p=i&&i.origDataId||t,u=this.dataRefCount.get(p);u>1?this.dataRefCount.set(p,u-1):(this.dataRefCount.delete(p),e!=null&&(this.numBytesInGPU-=this.computeBytes(n,o),this.textureManager.releaseTexture(e,n,s,a)));let c=this.texData.get(t);c.texture=null,c.texShape=null,c.isPacked=!1,c.slice=null}getTexture(t){return this.uploadToGPU(t),this.texData.get(t).texture.texture}getDataInfo(t){return this.texData.get(t)}shouldExecuteOnCPU(t,e=LU){return P().getBool("WEBGL_CPU_FORWARD")&&t.every(o=>this.texData.get(o.dataId).texture==null&&y.sizeFromShape(o.shape)<e)}getGPGPUContext(){return this.gpgpu}where(t){v.warn("tf.where() in webgl locks the UI thread. Call tf.whereAsync() instead");let e=t.dataSync();return FU(t.shape,e)}packedUnaryOp(t,e,o){let n=new Ur(t.shape,e),s=this.compileAndRun(n,[t],o);return zr().makeTensorFromTensorInfo(s)}abs(t){if(this.shouldExecuteOnCPU([t])&&t.dtype!=="complex64"){let n=Td(this.texData.get(t.dataId).values);return this.makeOutput(t.shape,t.dtype,n)}if(P().getBool("WEBGL_PACK_UNARY_OPERATIONS"))return this.packedUnaryOp(t,sI,t.dtype);let e=new or(t.shape,sI),o=this.compileAndRun(e,[t]);return zr().makeTensorFromTensorInfo(o)}makeTensorInfo(t,e,o){let n;if(e==="string"&&o!=null&&o.length>0&&y.isString(o[0])){let s=o.map(a=>y.encodeString(a));n=this.write(s,t,e)}else n=this.write(o,t,e);return this.texData.get(n).usage=null,{dataId:n,shape:t,dtype:e}}makeOutput(t,e,o){return zr().makeTensorFromTensorInfo(this.makeTensorInfo(t,e,o),this)}unpackTensor(t){let e=new Ed(t.shape);return this.runWebGLProgram(e,[t],t.dtype)}packTensor(t){let e=new kd(t.shape);return this.runWebGLProgram(e,[t],t.dtype,null,!0)}packedReshape(t,e){let o=[ai(t.shape),...ii(t.shape)],n={dtype:t.dtype,shape:o,dataId:t.dataId},s=[ai(e),...ii(e)],a=new Xp(s,o),i=!0,p=[o],u=this.runWebGLProgram(a,[n],t.dtype,p,i);return{dataId:u.dataId,shape:e,dtype:u.dtype}}decode(t,e){let o=this.texData.get(t),{isPacked:n,shape:s,dtype:a}=o;if(e!=null){let m=y.sizeFromShape(s),f=e[0]*e[1]*4;y.assert(m<=f,()=>"customTexShape is too small. Row * Column * 4 should be equal or larger than the size of the tensor data.")}let i=ed(s),p;n?p=new ad(i):p=new sd(i);let u=!0,c=[e??Zl(i)],l=this.runWebGLProgram(p,[{shape:i,dtype:a,dataId:t}],a,c,u,e);return{dtype:a,shape:s,dataId:l.dataId}}runWebGLProgram(t,e,o,n,s=!1,a){let i=this.makeTensorInfo(t.outputShape,o),p=this.texData.get(i.dataId);if(t.packedOutput&&(p.isPacked=!0),t.outPackingScheme===si.DENSE){let x=a??Zl(t.outputShape);p.texShape=x.map(b=>b*2)}if(t.outTexUsage!=null&&(p.usage=t.outTexUsage),y.sizeFromShape(i.shape)===0)return p.values=y.getTypedArrayFromDType(i.dtype,0),i;let u=[],c=e.map(x=>{if(x.dtype==="complex64")throw new Error("GPGPUProgram does not support complex64 input. For complex64 dtypes, please separate the program into real and imaginary parts.");let b=this.texData.get(x.dataId);if(b.texture==null){if(!t.packedInputs&&y.sizeFromShape(x.shape)<=P().getNumber("WEBGL_SIZE_UPLOAD_UNIFORM"))return{shape:x.shape,texData:null,isUniform:!0,uniformValues:b.values};t.packedInputs&&(b.isPacked=!0,b.shape=x.shape)}if(this.uploadToGPU(x.dataId),!!b.isPacked!=!!t.packedInputs)x=b.isPacked?this.unpackTensor(x):this.packTensor(x),u.push(x),b=this.texData.get(x.dataId);else if(b.isPacked&&!Mu(b.shape,x.shape)){let w=x,I=x.shape;x.shape=b.shape,x=this.packedReshape(x,I),u.push(x),b=this.texData.get(x.dataId),w.shape=I}return{shape:x.shape,texData:b,isUniform:!1}});this.uploadToGPU(i.dataId);let l={shape:i.shape,texData:p,isUniform:!1},m=ST(t,c,l),f=this.getAndSaveBinary(m,()=>IT(this.gpgpu,t,c,l)),d=this.activeTimers!=null,h;d&&(h=this.startTimer()),P().get("ENGINE_COMPILE_ONLY")||CT(this.gpgpu,f,c,l,n),u.forEach(x=>this.disposeIntermediateTensorInfo(x)),d&&(h=this.endTimer(h),this.activeTimers.push({name:t.constructor.name,query:this.getQueryTime(h)}));let g=P().get("WEBGL_FLUSH_THRESHOLD");if(g>0){let x=y.now();x-this.lastGlFlushTime>g&&(this.gpgpu.gl.flush(),this.lastGlFlushTime=x)}if(!P().getBool("WEBGL_LAZILY_UNPACK")&&p.isPacked&&s===!1){let x=this.unpackTensor(i);return this.disposeIntermediateTensorInfo(i),x}return i}compileAndRun(t,e,o,n,s=!1){return o=o||e[0].dtype,this.runWebGLProgram(t,e,o,n,s)}getAndSaveBinary(t,e){return t in this.binaryCache||(this.binaryCache[t]=e()),this.binaryCache[t]}getTextureManager(){return this.textureManager}dispose(){this.disposed||(P().getBool("IS_TEST")||Object.keys(this.binaryCache).forEach(e=>{this.gpgpu.deleteProgram(this.binaryCache[e].webGLProgram),delete this.binaryCache[e]}),this.textureManager.dispose(),this.canvas!=null&&typeof HTMLCanvasElement<"u"&&this.canvas instanceof HTMLCanvasElement?this.canvas.remove():this.canvas=null,this.gpgpuCreatedLocally&&(this.gpgpu.program=null,this.gpgpu.dispose()),this.disposed=!0)}floatPrecision(){return this.floatPrecisionValue==null&&(this.floatPrecisionValue=St(()=>{if(!P().get("WEBGL_RENDER_FLOAT32_ENABLED")){let t=P().getBool("DEBUG");P().set("DEBUG",!1);let e=this.abs(dt(1e-8)).dataSync()[0];if(P().set("DEBUG",t),e>0)return 32}return 16})),this.floatPrecisionValue}epsilon(){return this.floatPrecision()===32?OU:PU}uploadToGPU(t){let e=this.texData.get(t),{shape:o,dtype:n,values:s,texture:a,usage:i,isPacked:p}=e;if(a!=null)return;let u=this.activeTimers!=null,c;u&&(c=y.now());let l=e.texShape;if(l==null&&(l=uT(o,p),e.texShape=l),s!=null){let m=ed(o),f,d=l[1],h=l[0],g=s instanceof Uint8Array||s instanceof Uint8ClampedArray;(p||!g)&&([d,h]=ls(l[0],l[1])),p?f=new cd(m,g):f=new pd(m,g);let x=g?[h,d]:l,b=this.makeTensorInfo(x,n),w=this.texData.get(b.dataId);g?w.usage=Qe.PIXELS:w.usage=Qe.UPLOAD,w.texShape=x,this.gpgpu.uploadDenseMatrixToTexture(this.getTexture(b.dataId),d,h,s);let I=[[h,d]],E=this.runWebGLProgram(f,[b],n,I,!0),$=this.texData.get(E.dataId);e.texShape=$.texShape,e.isPacked=$.isPacked,e.usage=$.usage,P().get("ENGINE_COMPILE_ONLY")?this.disposeData(E.dataId):(e.texture=$.texture,e.values=null,this.texData.delete(E.dataId)),this.disposeIntermediateTensorInfo(b),u&&(this.uploadWaitMs+=y.now()-c)}else{let m=this.acquireTexture(l,i,n,p);e.texture=m}}convertAndCacheOnCPU(t,e){let o=this.texData.get(t),{dtype:n}=o;return this.releaseGPUData(t),e!=null&&(o.values=WU(e,n)),o.values}acquireTexture(t,e,o,n){if(this.numBytesInGPU+=this.computeBytes(t,o),!this.warnedAboutMemory&&this.numBytesInGPU>this.numMBBeforeWarning*1024*1024){let s=(this.numBytesInGPU/1024/1024).toFixed(2);this.warnedAboutMemory=!0,console.warn(`High memory usage in GPU: ${s} MB, most likely due to a memory leak`)}return this.textureManager.acquireTexture(t,e,n)}computeBytes(t,e){return t[0]*t[1]*y.bytesPerElement(e)}checkCompileCompletion(){for(let[,t]of Object.entries(this.binaryCache))this.checkCompletion_(t)}async checkCompileCompletionAsync(){let t=[];if(this.gpgpu.parallelCompilationExtension){for(let[,e]of Object.entries(this.binaryCache))t.push(this.checkCompletionAsync_(e));return Promise.all(t)}else{for(let[,e]of Object.entries(this.binaryCache)){let o=new Promise(n=>{try{this.checkCompletion_(e),n(!0)}catch(s){throw s}});t.push(o)}return Promise.all(t)}}async checkCompletionAsync_(t){return this.gpgpu.gl.getProgramParameter(t.webGLProgram,this.gpgpu.parallelCompilationExtension.COMPLETION_STATUS_KHR)?this.checkCompletion_(t):(await Xf(),this.checkCompletionAsync_(t))}checkCompletion_(t){if(this.gpgpu.gl.getProgramParameter(t.webGLProgram,this.gpgpu.gl.LINK_STATUS)===!1)throw console.log(this.gpgpu.gl.getProgramInfoLog(t.webGLProgram)),this.gpgpu.gl.getShaderParameter(t.fragmentShader,this.gpgpu.gl.COMPILE_STATUS)===!1?(Iw(t.source,this.gpgpu.gl.getShaderInfoLog(t.fragmentShader)),new Error("Failed to compile fragment shader.")):new Error("Failed to link vertex and fragment shaders.");return!0}getUniformLocations(){for(let[,t]of Object.entries(this.binaryCache)){let{uniformLocations:e,customUniformLocations:o,infLoc:n,nanLoc:s,inShapesLocations:a,inTexShapesLocations:i,outShapeLocation:p,outShapeStridesLocation:u,outTexShapeLocation:c}=Tw(this.gpgpu,t.program,t.webGLProgram);t.uniformLocations=e,t.customUniformLocations=o,t.infLoc=n,t.nanLoc=s,t.inShapesLocations=a,t.inTexShapesLocations=i,t.outShapeLocation=p,t.outShapeStridesLocation=u,t.outTexShapeLocation=c}}};am.nextDataId=0;function WU(r,t){if(t==="float32"||t==="complex64")return r;if(t==="int32"||t==="bool"){let e=t==="int32"?new Int32Array(r.length):new Uint8Array(r.length);for(let o=0;o<e.length;++o)e[o]=Math.round(r[o]);return e}else throw new Error(`Unknown dtype ${t}`)}da.isBrowser()&&_u("webgl",()=>new am,2);var Yp=`
  if (isnan(a)) return a;
  if (isnan(b)) return b;
`;var Hr=class{constructor(t,e,o){this.variableNames=["A","B"],this.outputShape=v.assertAndGetBroadcastShape(e,o),this.enableShapeUniforms=re(this.outputShape.length),this.userCode=`
      float binaryOperation(float a, float b) {
        ${t}
      }

      void main() {
        float a = getAAtOutCoords();
        float b = getBAtOutCoords();
        setOutput(binaryOperation(a, b));
      }
    `}};var ds=`
  result.r = isNaN.r ? NAN : result.r;
  result.g = isNaN.g ? NAN : result.g;
  result.b = isNaN.b ? NAN : result.b;
  result.a = isNaN.a ? NAN : result.a;
`;var co=class{constructor(t,e,o,n=!1){this.variableNames=["A","B"],this.supportsBroadcasting=!0,this.packedInputs=!0,this.packedOutput=!0,this.outputShape=v.assertAndGetBroadcastShape(e,o);let s=this.outputShape.length;this.enableShapeUniforms=re(s);let a="";if(n)if(s===0||y.sizeFromShape(this.outputShape)===1)a=`
          result.y = 0.;
          result.z = 0.;
          result.w = 0.;
        `;else if(a=`
          ${vt(s)} coords = getOutputCoords();
        `,s===1)this.enableShapeUniforms?a+=`
            result.y = (coords + 1) >= outShape ? 0. : result.y;
            result.z = 0.;
            result.w = 0.;
          `:a+=`
            result.y = (coords + 1) >= ${this.outputShape[0]} ? 0. : result.y;
            result.z = 0.;
            result.w = 0.;
          `;else{let p=be("coords",s);this.enableShapeUniforms?a+=`
            bool nextRowOutOfBounds =
              (${p[s-2]} + 1) >= outShape[${s} - 2];
            bool nextColOutOfBounds =
              (${p[s-1]} + 1) >= outShape[${s} - 1];
            result.y = nextColOutOfBounds ? 0. : result.y;
            result.z = nextRowOutOfBounds ? 0. : result.z;
            result.w = nextColOutOfBounds || nextRowOutOfBounds ? 0. : result.w;
          `:a+=`
            bool nextRowOutOfBounds =
              (${p[s-2]} + 1) >= ${this.outputShape[s-2]};
            bool nextColOutOfBounds =
              (${p[s-1]} + 1) >= ${this.outputShape[s-1]};
            result.y = nextColOutOfBounds ? 0. : result.y;
            result.z = nextRowOutOfBounds ? 0. : result.z;
            result.w = nextColOutOfBounds || nextRowOutOfBounds ? 0. : result.w;
          `}this.userCode=`
      vec4 binaryOperation(vec4 a, vec4 b) {
        ${t}
      }

      void main() {
        vec4 a = getAAtOutCoords();
        vec4 b = getBAtOutCoords();

        vec4 result = binaryOperation(a, b);
        ${a}

        setOutput(result);
      }
    `}};function we(r){let{inputs:t,backend:e}=r,{x:o}=t;return e.incRef(o.dataId),{dataId:o.dataId,shape:o.shape,dtype:o.dtype}}var v1={kernelName:Io,backendName:"webgl",kernelFunc:we};function br(r){let{inputs:t,backend:e}=r,{real:o,imag:n}=t,s=e.makeTensorInfo(o.shape,"complex64"),a=e.texData.get(s.dataId),i=we({inputs:{x:o},backend:e}),p=we({inputs:{x:n},backend:e});return a.complexTensorInfos={real:i,imag:p},s}var T1={kernelName:wi,backendName:"webgl",kernelFunc:br};var aI="return (a < 0.) ? b * a : a;",iI=`
  vec4 aLessThanZero = vec4(lessThan(a, vec4(0.)));
  return (aLessThanZero * (b * a)) + ((vec4(1.0) - aLessThanZero) * a);
`;function zU(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{alpha:s}=o,a=e.makeTensorInfo([],"float32",y.createScalarValue(s,"float32")),i=P().getBool("WEBGL_PACK_BINARY_OPERATIONS")?new co(iI,n.shape,a.shape):new Hr(aI,n.shape,a.shape),p=e.runWebGLProgram(i,[n,a],"float32");return e.disposeIntermediateTensorInfo(a),p}var N1={kernelName:fn,backendName:"webgl",kernelFunc:zU};var uI="return (a < 0.) ? b * a : a;",pI=`
  vec4 aLessThanZero = vec4(lessThan(a, vec4(0.)));
  return (aLessThanZero * (b * a)) + ((vec4(1.0) - aLessThanZero) * a);
`;function GU(r){let{inputs:t,backend:e}=r,{x:o,alpha:n}=t,s=P().getBool("WEBGL_PACK_BINARY_OPERATIONS")?new co(pI,o.shape,n.shape):new Hr(uI,o.shape,n.shape);return e.runWebGLProgram(s,[o,n],"float32")}var k1={kernelName:An,backendName:"webgl",kernelFunc:GU};var lo="if (isnan(x)) return x;";function mt({opSnippet:r,packedOpSnippet:t,cpuKernelImpl:e,dtype:o}){return({inputs:n,backend:s})=>{let{x:a}=n,i=s,p=o||a.dtype;if(i.shouldExecuteOnCPU([a])&&e!=null){let l=i.texData.get(a.dataId),m=e(l.values,p);return i.makeTensorInfo(a.shape,p,m)}let u=P().getBool("WEBGL_PACK_UNARY_OPERATIONS")&&t!=null,c;return u?c=new Ur(a.shape,t):c=new or(a.shape,r),i.runWebGLProgram(c,[a],p)}}function Yt({opSnippet:r,packedOpSnippet:t,checkOutOfBounds:e=!1,supportsComplex:o=!1,cpuKernelImpl:n,dtype:s}){return({inputs:a,backend:i})=>{let{a:p,b:u}=a,c=i;if(o&&p.dtype==="complex64"){let d=c.texData.get(p.dataId),h=c.texData.get(u.dataId),[g,x]=[[d.complexTensorInfos.real,h.complexTensorInfos.real],[d.complexTensorInfos.imag,h.complexTensorInfos.imag]].map(w=>{let[I,N]=w,E={dataId:I.dataId,dtype:I.dtype,shape:p.shape},$={dataId:N.dataId,dtype:N.dtype,shape:u.shape},A=new Hr(r,p.shape,u.shape);return c.runWebGLProgram(A,[E,$],Ie(I.dtype,N.dtype))}),b=br({inputs:{real:g,imag:x},backend:c});return c.disposeIntermediateTensorInfo(g),c.disposeIntermediateTensorInfo(x),b}let l=s||Ie(p.dtype,u.dtype);if((p.dtype==="string"||u.dtype==="string"||c.shouldExecuteOnCPU([p,u]))&&n!=null){let d=c.texData.get(p.dataId).values,h=c.texData.get(u.dataId).values,g=p.dtype==="string"?v.fromUint8ToStringArray(d):d,x=p.dtype==="string"?v.fromUint8ToStringArray(h):h,[b,w]=n(p.shape,u.shape,g,x,l),I=c.makeTensorInfo(w,l),N=c.texData.get(I.dataId);return N.values=b,I}let m=P().getBool("WEBGL_PACK_BINARY_OPERATIONS")&&t!=null,f;return m?f=new co(t,p.shape,u.shape,e):f=new Hr(r,p.shape,u.shape),c.runWebGLProgram(f,[p,u],l)}}function ya(r,t=!1){if(r==="linear")return t?b1:f1;if(r==="relu")return t?I1:h1;if(r==="elu")return t?w1:d1;if(r==="relu6")return t?C1:g1;if(r==="prelu")return t?pI:uI;if(r==="leakyrelu")return t?iI:aI;if(r==="sigmoid")return t?S1:x1;throw new Error(`Activation ${r} has not been implemented for the WebGL backend.`)}var Qp=class{constructor(t,e,o,n=!1,s=!1,a=!1,i=null,p=!1,u=!1){this.variableNames=["matrixA","matrixB"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=o,this.enableShapeUniforms=re(this.outputShape.length);let c=n?t[1]:t[2],l=Math.ceil(c/2),m=n?"i * 2, rc.y":"rc.y, i * 2",f=s?"rc.z, i * 2":"i * 2, rc.z",d=n?["a.xxyy","a.zzww"]:["a.xxzz","a.yyww"],h=s?["b.xzxz","b.ywyw"]:["b.xyxy","b.zwzw"],g="",x="";i&&(p?g=`vec4 activation(vec4 a) {
          vec4 b = getPreluActivationWeightsAtOutCoords();
          ${i}
        }`:u?g=`vec4 activation(vec4 a) {
          vec4 b = getLeakyreluAlphaAtOutCoords();
          ${i}
        }`:g=`vec4 activation(vec4 x) {
          ${i}
        }`,x="result = activation(result);");let b=a?"result += getBiasAtOutCoords();":"";a&&this.variableNames.push("bias"),p&&this.variableNames.push("preluActivationWeights"),u&&this.variableNames.push("leakyreluAlpha");let w="rc.x",I="rc.x";t[0]<e[0]?w=`int(min(float(rc.x), ${t[0]-1}.))`:e[0]<t[0]&&(I=`int(min(float(rc.x), ${e[0]-1}.))`),this.userCode=`
      ${g}
      // Don't use uniform for sharedDimensionPacked for performance.
      const float sharedDimension = ${l}.0;

      vec4 dot2x2ARowBCol(ivec3 rc) {
        vec4 result = vec4(0);
        for (int i = 0; i < ${l}; i++) {
          int batchA = ${w};
          int batchB = ${I};
          vec4 a = getMatrixA(batchA, ${m});
          vec4 b = getMatrixB(batchB, ${f});

          // These swizzled products need to be separately added.
          // See: https://github.com/tensorflow/tfjs/issues/1735
          result += (${d[0]} * ${h[0]});
          result += (${d[1]} * ${h[1]});
        }
        return result;
      }

      void main() {
        ivec3 rc = getOutputCoords();
        vec4 result = dot2x2ARowBCol(rc);

        ${b}

        ${x}

        setOutput(result);
      }
    `}};var cI={REAL:"return areal * breal - aimag * bimag;",IMAG:"return areal * bimag + aimag * breal;"},im=class{constructor(t,e,o){this.variableNames=["AReal","AImag","BReal","BImag"],this.outputShape=v.assertAndGetBroadcastShape(e,o),this.userCode=`
      float binaryOpComplex(
          float areal, float aimag, float breal, float bimag) {
        ${t}
      }

      void main() {
        float areal = getARealAtOutCoords();
        float aimag = getAImagAtOutCoords();
        float breal = getBRealAtOutCoords();
        float bimag = getBImagAtOutCoords();
        setOutput(binaryOpComplex(areal, aimag, breal, bimag));
      }
    `}};var _1="return a * b;";function um(r){let{inputs:t,backend:e}=r,{a:o,b:n}=t,s=v.upcastType(o.dtype,n.dtype);if(o.dtype==="complex64"){let i=e.texData.get(o.dataId),p=e.texData.get(n.dataId),u=new im(cI.REAL,o.shape,n.shape),c=new im(cI.IMAG,o.shape,n.shape),l=[{dataId:i.complexTensorInfos.real.dataId,dtype:i.complexTensorInfos.real.dtype,shape:o.shape},{dataId:i.complexTensorInfos.imag.dataId,dtype:i.complexTensorInfos.imag.dtype,shape:o.shape},{dataId:p.complexTensorInfos.real.dataId,dtype:p.complexTensorInfos.real.dtype,shape:n.shape},{dataId:p.complexTensorInfos.imag.dataId,dtype:p.complexTensorInfos.imag.dtype,shape:n.shape}],m=e.runWebGLProgram(u,l,"float32"),f=e.runWebGLProgram(c,l,"float32"),d=br({inputs:{real:m,imag:f},backend:e});return e.disposeIntermediateTensorInfo(m),e.disposeIntermediateTensorInfo(f),d}if(e.shouldExecuteOnCPU([o,n])){let i=e.texData.get(o.dataId),p=e.texData.get(n.dataId),[u,c]=WN(o.shape,n.shape,i.values,p.values,s),l=e.makeTensorInfo(c,s),m=e.texData.get(l.dataId);return m.values=u,l}let a;return P().getBool("WEBGL_PACK_BINARY_OPERATIONS")?a=new co(_1,o.shape,n.shape):a=new Hr(_1,o.shape,n.shape),e.runWebGLProgram(a,[o,n],s)}var E1={kernelName:vn,backendName:"webgl",kernelFunc:um};function $1(r,t,e){let o=[ai(r.shape),...ii(r.shape)],n={dtype:r.dtype,shape:o,dataId:r.dataId},s=[ai(t),...ii(t)],a=new Xp(s,o),i=!0,p=[o],u=e.runWebGLProgram(a,[n],r.dtype,p,i);return{dataId:u.dataId,shape:t,dtype:u.dtype}}function J(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{shape:s}=o,a=e,i=y.sizeFromShape(n.shape),p=y.inferFromImplicitShape(s,i),u=y.sizeFromShape(p);y.assert(i===u,()=>`The new shape (${p}) has ${u} elements and the old shape (${n.shape}) has ${i} elements. The new shape and old shape must have the same number of elements.`);let c=a.texData.get(n.dataId);return c.isPacked&&!Mu(n.shape,p)&&!(c.texture!==null&&Mu(c.shape,p))?$1(n,p,a):(a.incRef(n.dataId),{dataId:n.dataId,shape:p,dtype:n.dtype})}var A1={kernelName:Vs,backendName:"webgl",kernelFunc:J};var pm=class{constructor(t,e){this.variableNames=["x"];let{windowSize:o,batchSize:n,inSize:s,outSize:a}=t;this.outputShape=[n,a];let i=Math.floor(o/4)*4,p=o%4,u="sumValue += dot(values, ones);";if(e!=null){let l=1/e;u=`sumValue += dot(values * ${y.isInt(l)?l.toPrecision(2):l}, ones);`}let c="";s%o>0&&(c=`
        if (inIdx < 0 || inIdx >= ${s}) {
          return 0.0;
        }
      `),this.userCode=`
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float getValue(int batch, int inIdx) {
        ${c}
        return getX(batch, inIdx);
      }

      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = outIdx * ${o};

        float sumValue = 0.0;

        for (int i = 0; i < ${i}; i += 4) {
          int inIdx = inOffset + i;
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            getValue(batch, inIdx + 3)
          );

          ${u}
        }

        int inIdx = inOffset + ${i};
        if (${p===1}) {
          vec4 values = vec4(getValue(batch, inIdx), 0.0, 0.0, 0.0);

          ${u}
        } else if (${p===2}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1), 0.0, 0.0);

          ${u}
        } else if (${p===3}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2), 0.0);

          ${u}
        }
        setOutput(sumValue);
      }
    `}};var Ad=class{constructor(t,e){this.variableNames=["x"];let{windowSize:o,batchSize:n,inSize:s,outSize:a}=t;this.outputShape=[n,a];let i="0.0",p="";e==="prod"?i="1.0":e==="min"?(i="1.0 / 1e-20",p="min"):e==="max"&&(i="-1.0 / 1e-20",p="max");let u=`${e}(${e}(${e}(minMaxValue[0], minMaxValue[1]), minMaxValue[2]), minMaxValue[3])`;e==="sum"?u="sumValue":e==="prod"?u="prodValue":e==="all"?u="allValue":e==="any"&&(u="anyValue");let c=Math.floor(o/4)*4,l=o%4,m=`
      if (${e==="sum"}) {
        sumValue += dot(values, ones);
      } else if (${e==="prod"}) {
        vec2 tmp = vec2(values[0], values[1]) * vec2(values[2], values[3]);
        prodValue *= tmp[0] * tmp[1];
      } else {
        minMaxValue = ${p}(values, minMaxValue);
        if (${e==="min"} || ${e==="max"}) {
          minMaxValue = ${p}(values, minMaxValue);
          bvec4 isNaN = isnan(values);
          if (isNaN.r || isNaN.g || isNaN.b || isNaN.a) {
            minMaxValue = vec4(NAN);
          }
        }
      }
    `,f="vec4";e==="all"?(i="1.0",m=`
        bool reducedAllValue = all(values);
        float floatedReducedAllValue = float(reducedAllValue);
        allValue = float(allValue >= 1.0 && floatedReducedAllValue >= 1.0);
      `,f="bvec4"):e==="any"&&(i="0.0",m=`
        bool reducedAnyValue = any(values);
        float floatedReducedAnyValue = float(reducedAnyValue);
        anyValue = float(anyValue >= 1.0 || floatedReducedAnyValue >= 1.0);
      `,f="bvec4");let d="";s%o>0&&(d=`
        if (inIdx < 0 || inIdx >= ${s}) {
          return initializationValue;
        }
      `),this.userCode=`
      const float initializationValue = ${i};
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float getValue(int batch, int inIdx) {
        ${d}
        return getX(batch, inIdx);
      }

      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = outIdx * ${o};

        vec4 minMaxValue = vec4(${i});
        float prodValue = 1.0;
        float sumValue = 0.0;
        float allValue = 1.0;
        float anyValue = 0.0;

        for (int i = 0; i < ${c}; i += 4) {
          int inIdx = inOffset + i;
          ${f} values = ${f}(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            getValue(batch, inIdx + 3)
          );

          ${m}
        }

        int inIdx = inOffset + ${c};
        if (${l===1}) {
          ${f} values = ${f}(
            getValue(batch, inIdx),
            initializationValue,
            initializationValue,
            initializationValue
          );

          ${m}
        } else if (${l===2}) {
          ${f} values = ${f}(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            initializationValue,
            initializationValue
          );

          ${m}
        } else if (${l===3}) {
          ${f} values = ${f}(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            initializationValue
          );

          ${m}
        }
        setOutput(${u});
      }
    `}};function HU(r){let t=[];for(;t.length===0||t[t.length-1].outSize!==1;){let e=t.length?t[t.length-1].outSize:r[1],o=v.computeOptimalWindowSize(e);t.push({inSize:e,windowSize:o,outSize:Math.ceil(e/o)})}return t}function $r(r,t,e,o){let n=HU(r.shape),s=r;for(let a=0;a<n.length;a++){let{inSize:i,windowSize:p,outSize:u}=n[a],c,l;e==="mean"?c=a===0?new pm({windowSize:p,inSize:i,batchSize:r.shape[0],outSize:u},i):new pm({windowSize:p,inSize:i,batchSize:r.shape[0],outSize:u}):c=new Ad({windowSize:p,inSize:i,batchSize:r.shape[0],outSize:u},e),l=s,s=o.runWebGLProgram(c,[s],t),l.dataId!==r.dataId&&o.disposeIntermediateTensorInfo(l)}return s}var Rd=class{constructor(t,e){this.variableNames=["A"];let o=new Array(t.length);for(let a=0;a<o.length;a++)o[a]=t[e[a]];this.outputShape=o,this.rank=o.length;let n=vt(this.rank),s=qU(e);this.userCode=`
    void main() {
      ${n} resRC = getOutputCoords();
      setOutput(getA(${s}));
    }
    `}};function qU(r){let t=r.length;if(t>6)throw Error(`Transpose for rank ${t} is not yet supported`);let e=["resRC.x","resRC.y","resRC.z","resRC.w","resRC.u","resRC.v"],o=new Array(t);for(let n=0;n<r.length;n++)o[r[n]]=e[n];return o.join()}var Dd=class{constructor(t,e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0;let o=new Array(t.length);for(let c=0;c<o.length;c++)o[c]=t[e[c]];if(this.outputShape=o,this.rank=o.length,this.rank>6)throw Error(`Packed transpose for rank ${this.rank} is not yet supported.`);let n=vt(this.rank),s=nI("rc",this.rank),a=new Array(this.rank);for(let c=0;c<e.length;c++)a[e[c]]=s[c];let i=`vec2(${a.slice(-2).join()})`,p=`++${s[this.rank-1]} < ${o[this.rank-1]}`,u=`getChannel(getA(${a.join()}), ${i})`;this.userCode=`
    void main() {
      ${n} rc = getOutputCoords();
      vec4 result = vec4(0.);
      result[0] = ${u};
      if(${p}) {
        result[1] = ${u};
      }
      --${s[this.rank-1]};
      if(++${s[this.rank-2]} < ${o[this.rank-2]}) {
        result[2] = ${u};
        if(${p}) {
          result[3] = ${u};
        }
      }
      setOutput(result);
    }
    `}};function ui(r,t,e){let o=P().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new Dd(r.shape,t):new Rd(r.shape,t);return e.runWebGLProgram(o,[r],r.dtype)}function R1(r,t,e,o){let n=t,s=r.shape.length,a=y.parseAxisParam(n,r.shape),i=a,p=v.getAxesPermutation(i,s),u=p!=null,c=r;u&&(c=ui(r,p,o),i=v.getInnerMostAxes(i.length,s)),v.assertAxesAreInnerMostDims("sum",i,s);let[l,m]=v.computeOutAndReduceShapes(c.shape,i),f=l;e&&(f=v.expandShapeToKeepDim(l,a));let d=y.sizeFromShape(m),g=y.sizeFromShape(r.shape)/d,x=J({inputs:{x:c},attrs:{shape:[g,d]},backend:o}),b=ja(r.dtype),w=$r(x,b,"sum",o),I=J({inputs:{x:w},attrs:{shape:f},backend:o});return o.disposeIntermediateTensorInfo(x),o.disposeIntermediateTensorInfo(w),u&&o.disposeIntermediateTensorInfo(c),I}function Xu(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o;return R1(n,s,a,e)}var D1={kernelName:"Sum",backendName:"webgl",kernelFunc:Xu};function ue(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{perm:s}=o,a=e,i=n.shape.length,p=new Array(i);for(let c=0;c<p.length;c++)p[c]=n.shape[s[c]];let u;if(a.shouldExecuteOnCPU([n])){let l=a.texData.get(n.dataId).values,m=Ku(l,n.shape,n.dtype,s,p);u=a.makeTensorInfo(p,n.dtype);let f=a.texData.get(u.dataId);f.values=m}else u=ui(n,s,a);return u}var F1={kernelName:Yr,backendName:"webgl",kernelFunc:ue};var lI=1e3;function Yu({a:r,b:t,transposeA:e,transposeB:o,backend:n,bias:s=null,preluActivationWeights:a=null,leakyreluAlpha:i=0,activation:p=null}){let u=r.shape.length,c=t.shape.length,l=e?r.shape[u-2]:r.shape[u-1],m=o?t.shape[c-1]:t.shape[c-2],f=e?r.shape[u-1]:r.shape[u-2],d=o?t.shape[c-2]:t.shape[c-1],h=r.shape.slice(0,-2),g=t.shape.slice(0,-2),x=y.sizeFromShape(h),b=y.sizeFromShape(g),I=hr.assertAndGetBroadcastShape(r.shape.slice(0,-2),t.shape.slice(0,-2)).concat([f,d]);y.assert(l===m,()=>`Error in matMul: inner shapes (${l}) and (${m}) of Tensors with shapes ${r.shape} and ${t.shape} and transposeA=${e} and transposeB=${o} must match.`);let N=e?[x,l,f]:[x,f,l],E=o?[b,d,m]:[b,m,d],$=J({inputs:{x:r},backend:n,attrs:{shape:N}}),A=J({inputs:{x:t},backend:n,attrs:{shape:E}}),F=[$,A],O=Math.max(x,b),M=e?$.shape[1]:$.shape[2],L=s!=null,V=a!=null,G=p==="leakyrelu",z=p!=null?ya(p,!0):null,H=L||V||G||z!=null,q;if((f===1||d===1)&&M>lI&&H===!1){let X=$,Q=A;e&&(X=ue({inputs:{x:$},backend:n,attrs:{perm:[0,2,1]}}),F.push(X)),o&&(Q=ue({inputs:{x:A},backend:n,attrs:{perm:[0,2,1]}}),F.push(Q));let tt=d!==1,nt=d===1,Y=X;tt&&(Y=J({inputs:{x:X},backend:n,attrs:{shape:[O,M,1]}}),F.push(Y));let Z=d===1?2:1,st=Q;nt&&(st=J({inputs:{x:Q},backend:n,attrs:{shape:[O,1,M]}}),F.push(st));let at=um({inputs:{a:Y,b:st},backend:n});q=Xu({inputs:{x:at},backend:n,attrs:{axis:Z,keepDims:!0}}),F.push(at)}else{let X=Ie(r.dtype,t.dtype),Q=new Qp(N,E,[O,f,d],e,o,L,z,V,G),tt=[$,A];if(s!=null&&tt.push(s),V&&tt.push(a),G){let nt=n.makeTensorInfo([],"float32",y.createScalarValue(i,"float32"));tt.push(nt),F.push(nt)}q=n.runWebGLProgram(Q,tt,X)}let K=J({inputs:{x:q},backend:n,attrs:{shape:I}});F.push(q);for(let X of F)n.disposeIntermediateTensorInfo(X);return K}function KU(r){let{inputs:t,backend:e,attrs:o}=r,{a:n,b:s,bias:a,preluActivationWeights:i}=t,{transposeA:p,transposeB:u,activation:c,leakyreluAlpha:l}=o;return Yu({a:n,b:s,transposeA:p,transposeB:u,backend:e,bias:a,preluActivationWeights:i,leakyreluAlpha:l,activation:c})}var O1={kernelName:So,backendName:"webgl",kernelFunc:KU};var P1="return abs(x);";function jU(r){let{inputs:t,backend:e}=r,{x:o}=t;if(e.shouldExecuteOnCPU([o])&&o.dtype!=="complex64"){let s=e.texData.get(o.dataId),a=Td(s.values);return e.makeTensorInfo(o.shape,o.dtype,a)}let n;return P().getBool("WEBGL_PACK_UNARY_OPERATIONS")?n=new Ur(o.shape,P1):n=new or(o.shape,P1),e.runWebGLProgram(n,[o],o.dtype)}var M1={kernelName:"Abs",backendName:"webgl",kernelFunc:jU};var XU=Ee+`
  if (abs(x) > 1.) {
    return NAN;
  }
  return acos(x);
`,YU=mt({opSnippet:XU}),L1={kernelName:ka,backendName:"webgl",kernelFunc:YU};var QU=Ee+`
  if (x < 1.0) return NAN;
return log(x + sqrt(x * x - 1.0));`,ZU=mt({opSnippet:QU}),B1={kernelName:_a,backendName:"webgl",kernelFunc:ZU};var V1="return a + b;",JU=Yt({opSnippet:V1,packedOpSnippet:V1,supportsComplex:!0,cpuKernelImpl:IN}),W1={kernelName:"Add",backendName:"webgl",kernelFunc:JU};var Fd=class{constructor(t,e){this.outputShape=[],this.outputShape=t,this.variableNames=e.map((s,a)=>`T${a}`);let o=[];this.variableNames.forEach(s=>{o.push(`float v${s} = get${s}AtOutCoords();`)});let n=this.variableNames.map(s=>`v${s}`).join(" + ");this.userCode=`
      void main() {
        ${o.join(`
        `)}

        float result = ${n};
        setOutput(result);
      }
    `}};var Od=class{constructor(t,e){this.outputShape=[],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=t,this.variableNames=e.map((s,a)=>`T${a}`);let o=[];this.variableNames.forEach(s=>{o.push(`vec4 v${s} = get${s}AtOutCoords();`)});let n=this.variableNames.map(s=>`v${s}`).join(" + ");this.userCode=`
      void main() {
        ${o.join(`
        `)}

        vec4 result = ${n};
        setOutput(result);
      }
    `}};function Pd(r){let{inputs:t,backend:e}=r,o=t;if(o.length===1)return we({inputs:{x:o[0]},backend:e});if(o.length>P().get("WEBGL_MAX_TEXTURES_IN_SHADER")){let p=Math.floor(o.length/2),u=Pd({inputs:o.slice(0,p),backend:e}),c=Pd({inputs:o.slice(p),backend:e});return Pd({inputs:[u,c],backend:e})}let n=o.map(p=>p.dtype).reduce((p,u)=>Ie(p,u)),s=o.map(p=>p.shape),i=P().getBool("WEBGL_PACK")?new Od(o[0].shape,s):new Fd(o[0].shape,s);return e.runWebGLProgram(i,o,n)}var z1={kernelName:Uo,backendName:"webgl",kernelFunc:Pd};function t4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o,i=n.shape.length,p=y.parseAxisParam(s,n.shape),u=p,c=v.getAxesPermutation(u,i),l=n;c!=null&&(l=ue({inputs:{x:n},backend:e,attrs:{perm:c}}),u=v.getInnerMostAxes(u.length,i)),v.assertAxesAreInnerMostDims("all",u,i);let[m,f]=v.computeOutAndReduceShapes(l.shape,u),d=y.sizeFromShape(f),h=J({inputs:{x:l},backend:e,attrs:{shape:[-1,d]}}),g=$r(h,h.dtype,"all",e),x;if(a){let b=v.expandShapeToKeepDim(m,p);x=J({inputs:{x:g},backend:e,attrs:{shape:b}})}else x=J({inputs:{x:g},backend:e,attrs:{shape:m}});return e.disposeIntermediateTensorInfo(h),e.disposeIntermediateTensorInfo(g),c!=null&&e.disposeIntermediateTensorInfo(l),x}var G1={kernelName:"All",backendName:"webgl",kernelFunc:t4};function e4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o,i=n.shape.length,p=y.parseAxisParam(s,n.shape),u=p,c=v.getAxesPermutation(u,i),l=n;c!=null&&(l=ue({inputs:{x:n},backend:e,attrs:{perm:c}}),u=v.getInnerMostAxes(u.length,i)),v.assertAxesAreInnerMostDims("any",u,i);let[m,f]=v.computeOutAndReduceShapes(l.shape,u),d=y.sizeFromShape(f),h=J({inputs:{x:l},backend:e,attrs:{shape:[-1,d]}}),g=$r(h,h.dtype,"any",e),x;if(a){let b=v.expandShapeToKeepDim(m,p);x=J({inputs:{x:g},backend:e,attrs:{shape:b}})}else x=J({inputs:{x:g},backend:e,attrs:{shape:m}});return e.disposeIntermediateTensorInfo(h),e.disposeIntermediateTensorInfo(g),c!=null&&e.disposeIntermediateTensorInfo(l),x}var U1={kernelName:"Any",backendName:"webgl",kernelFunc:e4};var Md=class{constructor(t,e,o){this.variableNames=["A"];let{windowSize:n,batchSize:s,outSize:a}=t;o||this.variableNames.push("bestIndicesA"),this.outputShape=[s,a];let i=e==="max"?">":"<",p=o?"inOffset + i;":"round(getBestIndicesA(batch, inOffset + i));";this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = outIdx * ${n};

        int bestIndex = inOffset;
        float bestValue = getA(batch, bestIndex);

        for (int i = 0; i < ${n}; i++) {
          int inIdx = ${p};
          float candidate = getA(batch, inIdx);
          if (candidate ${i} bestValue) {
            bestValue = candidate;
            bestIndex = inIdx;
          }
        }
        setOutput(float(bestIndex));
      }
    `}};var Ld=class{constructor(t,e,o,n){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,y.assert(t.length>2,()=>`Packed arg${o.charAt(0).toUpperCase()+o.slice(1)} supports only inputs with rank above 2.`);let s=t[t.length-1],a=Math.ceil(s/e);this.outputShape=t.slice(0,-1),a>1&&this.outputShape.push(a),n||this.variableNames.push("bestIndicesA");let i=this.outputShape,p=i.length,u=vt(p),c=be("coords",p),l,m;if(a===1){m=p+1;let A=vt(m);l=`
        ${A} sourceLocR = ${A}(${c.join()}, 0);
        ++${c[p-1]};
        ${A} sourceLocG = ${A}(${c.join()}, 0);
        ++${c[p-2]};
        ${A} sourceLocA = ${A}(${c.join()}, 0);
        --${c[p-1]};
        ${A} sourceLocB = ${A}(${c.join()}, 0);
        --${c[p-2]};`}else m=p,l=`
        ${u} sourceLocR = coords;
        ++${c[p-1]};
        ${u} sourceLocG = coords;
        ++${c[p-2]};
        ${u} sourceLocA = coords;
        --${c[p-1]};
        ${u} sourceLocB = coords;
        --${c[p-2]};`;let f=["x","y","z","w","u","v"].slice(0,m),d="."+f[m-1],h=f.map(A=>"int "+A),g=be("sourceLocR",m-1).concat("inIdx.r"),x=be("sourceLocG",m-1).concat("inIdx.g"),b=be("sourceLocB",m-1).concat("inIdx.b"),w=be("sourceLocA",m-1).concat("inIdx.a"),I=o==="max"?"greaterThan":"lessThan",N=n?"":`
          inIdx = round(vec4(getBestIndicesAChannel(${g.join()}),
                             getBestIndicesAChannel(${x.join()}),
                             getBestIndicesAChannel(${b.join()}),
                             getBestIndicesAChannel(${w.join()})));`,E=`vec4(
            getAChannel(${g.join()}),
            hasNextCol ? getAChannel(${x.join()}) : 0.,
            hasNextRow ? getAChannel(${b.join()}) : 0.,
            hasNextRow && hasNextCol ? getAChannel(${w.join()}) : 0.)`,$=n?"":`
      float getBestIndicesAChannel(${h.join()}) {
        return getChannel(getBestIndicesA(${f.join()}),
                                          vec2(${f.slice(-2).join()}));
      }`;this.userCode=`
      float getAChannel(${h.join()}) {
        return getChannel(getA(${f.join()}),
                               vec2(${f.slice(-2).join()}));
      }
      ${$}
      void main() {
        ${u} coords = getOutputCoords();
        bool hasNextCol = ${c[p-1]} < ${i[p-1]-1};
        bool hasNextRow = ${c[p-2]} < ${i[p-2]-1};
        ${l}
        ivec4 srcIdx = ivec4(sourceLocR${d}, sourceLocG${d},
          sourceLocB${d}, sourceLocA${d}) * ${e};
        ivec4 inIdx = srcIdx;
        vec4 bestIndex = vec4(inIdx);
        vec4 bestValue = ${E};

        for (int i = 0; i < ${e}; i++) {
          inIdx = srcIdx;
          ${N}
          vec4 candidate = ${E};
          bvec4 nan = isnan(candidate);
          bvec4 replace = bvec4(
            vec4(${I}(candidate, bestValue)) * (vec4(1.0) - vec4(nan)));

          bestValue = vec4(replace.x  ? candidate.x : bestValue.x,
                           replace.y  ? candidate.y : bestValue.y,
                           replace.z  ? candidate.z : bestValue.z,
                           replace.w  ? candidate.w : bestValue.w);
          bestIndex = mix(bestIndex, vec4(inIdx), vec4(replace));
          srcIdx++;
        }
        setOutput(bestIndex);
      }
    `}};function H1(r,t,e,o=null){let n=t.shape[0],s=t.shape[1];o!=null&&(n=o.shape[0],s=o.shape[1]);let a=v.computeOptimalWindowSize(s),i={windowSize:a,inSize:s,batchSize:n,outSize:Math.ceil(s/a)},p=new Md(i,e,o==null),u=[t];o!=null&&u.push(o);let c=r.runWebGLProgram(p,u,"int32");if(c.shape[1]===1)return c;let l=H1(r,t,e,c);return r.disposeIntermediateTensorInfo(c),l}function q1(r,t,e,o=null){let n=o!=null?o.shape:t.shape,s=n[n.length-1],a=v.computeOptimalWindowSize(s),i=new Ld(n,a,e,o==null),p=o==null?[t]:[t,o],u=r.runWebGLProgram(i,p,"int32");if(u.shape.length===t.shape.length){let c=q1(r,t,e,u);return r.disposeIntermediateTensorInfo(u),c}return u}function Bd(r,t,e,o){let n=[e];if(v.assertAxesAreInnerMostDims("arg"+o.charAt(0).toUpperCase()+o.slice(1),n,t.shape.length),!P().getBool("WEBGL_PACK_REDUCE")||t.shape.length<=2){let s=[],a=r.texData.get(t.dataId),i=a!==null&&a.isPacked,p=t;i&&(p=r.unpackTensor(t),s.push(p));let[u,c]=v.computeOutAndReduceShapes(p.shape,n),l=y.sizeFromShape(c),m=J({inputs:{x:p},backend:r,attrs:{shape:[-1,l]}});s.push(m);let f=H1(r,m,o);s.push(f);let d=J({inputs:{x:f},backend:r,attrs:{shape:u}});return s.forEach(h=>r.disposeIntermediateTensorInfo(h)),d}return q1(r,t,o)}function r4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s}=o,a=y.parseAxisParam(s,n.shape),i=v.getAxesPermutation(a,n.shape.length),p=n,u=[];i!=null&&(p=ue({inputs:{x:n},backend:e,attrs:{perm:i}}),u.push(p),a=v.getInnerMostAxes(a.length,p.shape.length)),v.assertAxesAreInnerMostDims("argMax",[a[0]],p.shape.length);let c=Bd(e,p,a[0],"max");return u.forEach(l=>e.disposeIntermediateTensorInfo(l)),c}var K1={kernelName:Ho,backendName:"webgl",kernelFunc:r4};function o4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s}=o,a=y.parseAxisParam(s,n.shape),i=v.getAxesPermutation(a,n.shape.length),p=n,u=[];i!=null&&(p=ue({inputs:{x:n},backend:e,attrs:{perm:i}}),u.push(p),a=v.getInnerMostAxes(a.length,p.shape.length)),v.assertAxesAreInnerMostDims("argMin",[a[0]],p.shape.length);let c=Bd(e,p,a[0],"min");return u.forEach(l=>e.disposeIntermediateTensorInfo(l)),c}var j1={kernelName:gi,backendName:"webgl",kernelFunc:o4};var n4=Ee+`
  if (abs(x) > 1.) {
    return NAN;
  }
  return asin(x);
`,s4=mt({opSnippet:n4}),X1={kernelName:Ea,backendName:"webgl",kernelFunc:s4};var a4=Ee+"return log(x + sqrt(x * x + 1.0));",i4=mt({opSnippet:a4}),Y1={kernelName:$a,backendName:"webgl",kernelFunc:i4};var u4=Ee+`
  return atan(x);
`,p4=mt({opSnippet:u4}),Q1={kernelName:Aa,backendName:"webgl",kernelFunc:p4};var c4=Yp+`
  return atan(a, b);
`,l4=`
  vec4 result = atan(a, b);
  bvec4 isNaNA = isnan(a);
  bvec4 isNaNB = isnan(b);
  bvec4 isNaN = bvec4(isNaNA.x || isNaNB.x, isNaNA.y || isNaNB.y, isNaNA.z || isNaNB.z, isNaNA.w || isNaNB.w);
  `+ds+`
  return result;
`,m4=Yt({opSnippet:c4,packedOpSnippet:l4}),Z1={kernelName:Da,backendName:"webgl",kernelFunc:m4};var f4=Ee+`
  if ((x < -1.0) || (x > 1.0)) return NAN;
return (log(1.0 + x) - log(1.0 - x)) / 2.0;`,d4=mt({opSnippet:f4}),J1={kernelName:Ra,backendName:"webgl",kernelFunc:d4};var Mo=class{constructor(t,e,o,n=!1,s=!1){if(this.variableNames=["x"],e==="avg"&&o)throw new Error("Cannot compute positions for average pool.");let a=t.filterWidth,i=t.strideHeight,p=t.strideWidth,u=t.dilationHeight,c=t.dilationWidth,l=t.effectiveFilterHeight,m=t.effectiveFilterWidth,f=t.padInfo.top,d=t.padInfo.left;this.outputShape=t.outShape;let h=e==="avg",g=`((batch  * ${t.inHeight} + xR) * ${t.inWidth} + xC) * ${t.inChannels} + d`,x=`(xR * ${t.inWidth} + xC) * ${t.inChannels} + d`,b="0.0";if(h||(b="-1.0 / 1e-20"),o){this.userCode=`
        const ivec2 strides = ivec2(${i}, ${p});
        const ivec2 pads = ivec2(${f}, ${d});

        void main() {
          ivec4 coords = getOutputCoords();
          int batch = coords[0];
          int d = coords[3];

          ivec2 xRCCorner = coords.yz * strides - pads;
          int xRCorner = xRCCorner.x;
          int xCCorner = xRCCorner.y;

          // max/min x(?, ?, d) to get y(yR, yC, d).
          // ? = to be determined
          float minMaxValue = 0.0;
          float minMaxValueFound = 0.0;
          int minMaxPosition = 0;
          float avgValue = 0.0;

          for (int wR = 0; wR < ${l};
              wR += ${u}) {
            int xR = xRCorner + wR;

            if (xR < 0 || xR >= ${t.inHeight}) {
              continue;
            }

            for (int wC = 0; wC < ${m};
                wC += ${c}) {
              int xC = xCCorner + wC;

              if (xC < 0 || xC >= ${t.inWidth}) {
                continue;
              }

              float value = getX(batch, xR, xC, d);

              // If a min / max value has already been found, use it. If not,
              // use the current value.
              float currMinMaxValue = mix(
                  value, minMaxValue, minMaxValueFound);
              if (value >= currMinMaxValue) {
                minMaxValue = value;
                minMaxValueFound = 1.0;
                minMaxPosition = ${n?s?g:x:`wR * ${m} + wC`};
              }
            }
          }
          setOutput(float(minMaxPosition));
        }
      `;return}let w="max",I=`${e}(${e}(${e}(minMaxValue[0], minMaxValue[1]), minMaxValue[2]), minMaxValue[3])`;e==="avg"&&(I="avgValue / count");let N=Math.floor(a/4)*4,E=a%4,$=`
      if (${h}) {
        avgValue += dot(values, ones);
      } else {
        minMaxValue = ${w}(values, minMaxValue);
      }
    `;this.userCode=`
      const ivec2 strides = ivec2(${i}, ${p});
      const ivec2 pads = ivec2(${f}, ${d});
      const float initializationValue = ${b};
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float count = 0.0;

      float getValue(int batch, int xR, int xC, int d) {
        if (xC < 0 || xC >= ${t.inWidth}) {
          return initializationValue;
        }
        count += 1.0;
        return getX(batch, xR, xC, d);
      }

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d = coords[3];

        ivec2 xRCCorner = coords.yz * strides - pads;
        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        // max/min x(?, ?, d) to get y(yR, yC, d).
        // ? = to be determined
        vec4 minMaxValue = vec4(${b});
        float avgValue = 0.0;
        count = 0.0;

        for (int wR = 0; wR < ${l};
            wR += ${u}) {
          int xR = xRCorner + wR;

          if (xR < 0 || xR >= ${t.inHeight}) {
            continue;
          }

          for (int wC = 0; wC < ${N}; wC += 4) {
            int xC = xCCorner + wC * ${c};

            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              getValue(batch, xR, xC + ${c}, d),
              getValue(batch, xR, xC + 2 * ${c}, d),
              getValue(batch, xR, xC + 3 * ${c}, d)
            );

            ${$}
          }

          int xC = xCCorner + ${N};
          if (${E===1}) {
            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              initializationValue,
              initializationValue,
              initializationValue
            );

            ${$}
          } else if (${E===2}) {
            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              getValue(batch, xR, xC + ${c}, d),
              initializationValue,
              initializationValue
            );

            ${$}
          } else if (${E===3}) {
            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              getValue(batch, xR, xC + ${c}, d),
              getValue(batch, xR, xC + 2 * ${c}, d),
              initializationValue
            );

            ${$}
          }
        }
        setOutput(${I});
      }
    `}},pi=class{constructor(t,e,o,n=!1,s=!1){if(this.variableNames=["x"],e==="avg"&&o)throw new Error("Cannot compute positions for average pool.");let a=t.filterWidth,i=t.strideDepth,p=t.strideHeight,u=t.strideWidth,c=t.dilationDepth,l=t.dilationHeight,m=t.dilationWidth,f=t.effectiveFilterDepth,d=t.effectiveFilterHeight,h=t.effectiveFilterWidth,g=t.padInfo.front,x=t.padInfo.top,b=t.padInfo.left;this.outputShape=t.outShape;let w=e==="avg",I="0.0";if(w||(I="-1.0 / 1e-20"),o){this.userCode=`
        const ivec3 strides =
            ivec3(${i}, ${p}, ${u});
        const ivec3 pads = ivec3(${g}, ${x}, ${b});

        void main() {
          ivec5 coords = getOutputCoords();
          int batch = coords.x;
          int ch = coords.u;

          ivec3 xCorner = ivec3(coords.y, coords.z, coords.w) * strides - pads;
          int xDCorner = xCorner.x;
          int xRCorner = xCorner.y;
          int xCCorner = xCorner.z;

          // max/min x(?, ?, ?, ch) to get y(yD, yR, yC, ch).
          // ? = to be determined
          float minMaxValue = 0.0;
          float minMaxValueFound = 0.0;
          int minMaxPosition = 0;

          for (int wD = 0; wD < ${f};
              wD += ${c}) {
            int xD = xDCorner + wD;

            if (xD < 0 || xD >= ${t.inDepth}) {
              continue;
            }

            for (int wR = 0; wR < ${d};
                wR += ${l}) {
              int xR = xRCorner + wR;

              if (xR < 0 || xR >= ${t.inHeight}) {
                continue;
              }

              for (int wC = 0; wC < ${h};
                  wC += ${m}) {
                int xC = xCCorner + wC;

                if (xC < 0 || xC >= ${t.inWidth}) {
                  continue;
                }

                float value = getX(batch, xD, xR, xC, ch);

                // If a min / max value has already been found, use it. If not,
                // use the current value.
                float currMinMaxValue = mix(
                    value, minMaxValue, minMaxValueFound);
                if (value >= currMinMaxValue) {
                  minMaxValue = value;
                  minMaxValueFound = 1.0;
                  minMaxPosition = ${n?s?`(((batch * ${t.inDepth} + xD) * ${t.inHeight} + xR) * ${t.inWidth} + xC) * ${t.inChannels} + ch`:`((xD * ${t.inHeight} + xR) * ${t.inWidth} + xC) * ${t.inChannels} + ch`:`wD * ${d} * ${h} +
                      wR * ${h} + wC`};
                }
              }
            }
          }
          setOutput(float(minMaxPosition));
        }
      `;return}let N="max",E=`${e}(${e}(${e}(minMaxValue[0], minMaxValue[1]), minMaxValue[2]), minMaxValue[3])`;e==="avg"&&(E="avgValue / count");let $=Math.floor(a/4)*4,A=a%4,F=`
      if (${w}) {
        avgValue += dot(values, ones);
      } else {
        minMaxValue = ${N}(values, minMaxValue);
      }
    `;this.userCode=`
      const ivec3 strides =
        ivec3(${i}, ${p}, ${u});
      const ivec3 pads = ivec3(${g}, ${x}, ${b});
      const float initializationValue = ${I};
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float count = 0.0;

      float getValue(int batch, int xD, int xR, int xC, int ch) {
        if (xC < 0 || xC >= ${t.inWidth}) {
          return initializationValue;
        }
        count += 1.0;
        return getX(batch, xD, xR, xC, ch);
      }

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int ch = coords.u;

        ivec3 xCorner = ivec3(coords.y, coords.z, coords.w) * strides - pads;
        int xDCorner = xCorner.x;
        int xRCorner = xCorner.y;
        int xCCorner = xCorner.z;

        // max/min x(?, ?, ?, d) to get y(yD, yR, yC, ch).
        // ? = to be determined
        vec4 minMaxValue = vec4(${I});
        float avgValue = 0.0;
        count = 0.0;

        for (int wD = 0; wD < ${f};
            wD += ${c}) {
          int xD = xDCorner + wD;

          if (xD < 0 || xD >= ${t.inDepth}) {
            continue;
          }

          for (int wR = 0; wR < ${d};
            wR += ${l}) {
            int xR = xRCorner + wR;

            if (xR < 0 || xR >= ${t.inHeight}) {
              continue;
            }

            for (int wC = 0; wC < ${$}; wC += 4) {
              int xC = xCCorner + wC * ${m};

              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                getValue(batch, xD, xR, xC + ${m}, ch),
                getValue(batch, xD, xR, xC + 2 * ${m}, ch),
                getValue(batch, xD, xR, xC + 3 * ${m}, ch)
              );

              ${F}
            }

            int xC = xCCorner + ${$};
            if (${A===1}) {
              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                initializationValue,
                initializationValue,
                initializationValue
              );

              ${F}
            } else if (${A===2}) {
              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                getValue(batch, xD, xR, xC + ${m}, ch),
                initializationValue,
                initializationValue
              );

              ${F}
            } else if (${A===3}) {
              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                getValue(batch, xD, xR, xC + ${m}, ch),
                getValue(batch, xD, xR, xC + 2 * ${m}, ch),
                initializationValue
              );

              ${F}
            }
          }
          setOutput(${E});
        }
      }
    `}};function h4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t;ms(n,"avgPool");let{filterSize:s,strides:a,pad:i,dimRoundingMode:p}=o,u=1;y.assert(v.eitherStridesOrDilationsAreOne(a,u),()=>`Error in avgPool: Either strides or dilations must be 1. Got strides ${a} and dilations '${u}'`);let c=v.computePool2DInfo(n.shape,s,a,u,i,p);if(c.filterWidth===1&&c.filterHeight===1&&y.arraysEqual(c.inShape,c.outShape))return we({inputs:{x:n},backend:e});let l=new Mo(c,"avg",!1);return e.runWebGLProgram(l,[n],"float32")}var tk={kernelName:qo,backendName:"webgl",kernelFunc:h4};function g4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{filterSize:s,strides:a,pad:i,dimRoundingMode:p,dataFormat:u}=o,c=[1,1,1],l=v.computePool3DInfo(n.shape,s,a,c,i,p,u),m=new pi(l,"avg",!1);return e.runWebGLProgram(m,[n],"float32")}var ek={kernelName:xi,backendName:"webgl",kernelFunc:g4};var Vd=class{constructor(t){this.variableNames=["dy"],this.outputShape=t.inShape;let e=t.filterHeight,o=t.filterWidth,n=t.strideHeight,s=t.strideWidth,a=t.dilationHeight,i=t.dilationWidth,p=t.effectiveFilterHeight,u=t.effectiveFilterWidth,c=p-1-t.padInfo.top,l=u-1-t.padInfo.left,m=1/(e*o);this.userCode=`
      const ivec2 pads = ivec2(${c}, ${l});
      const float avgMultiplier = float(${m});

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];

        ivec2 dyRCCorner = coords.yz - pads;
        int dyRCorner = dyRCCorner.x;
        int dyCCorner = dyRCCorner.y;

        // Convolve dy(?, ?, d) with pos mask(:, :, d) to get dx(xR, xC, d).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${p};
            wR += ${a}) {
          float dyR = float(dyRCorner + wR) / ${n}.0;

          if (dyR < 0.0 || dyR >= ${t.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          for (int wC = 0; wC < ${u};
            wC+= ${i}) {
            float dyC = float(dyCCorner + wC) / ${s}.0;

            if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            float dyValue = getDy(b, idyR, idyC, d);

            dotProd += dyValue * avgMultiplier;
          }
        }
        setOutput(dotProd);
      }
    `}},Wd=class{constructor(t){this.variableNames=["dy"],this.outputShape=t.inShape;let e=t.filterDepth,o=t.filterHeight,n=t.filterWidth,s=t.strideDepth,a=t.strideHeight,i=t.strideWidth,p=t.dilationDepth,u=t.dilationHeight,c=t.dilationWidth,l=t.effectiveFilterDepth,m=t.effectiveFilterHeight,f=t.effectiveFilterWidth,d=l-1-t.padInfo.front,h=m-1-t.padInfo.top,g=f-1-t.padInfo.left,x=1/(e*o*n);this.userCode=`
      const ivec3 pads = ivec3(${d}, ${h}, ${g});
      const float avgMultiplier = float(${x});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int ch = coords.u;

        ivec3 dyCorner = ivec3(coords.y, coords.z, coords.w) - pads;
        int dyDCorner = dyCorner.x;
        int dyRCorner = dyCorner.y;
        int dyCCorner = dyCorner.z;

        // Convolve dy(?, ?, ?, d) with pos mask(:, :, :, ch) to get
        // dx(xD, xR, xC, ch).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;

        for (int wD = 0; wD < ${l};
            wD += ${p}) {
          float dyD = float(dyDCorner + wD) / ${s}.0;

          if (dyD < 0.0 || dyD >= ${t.outDepth}.0 || fract(dyD) > 0.0) {
            continue;
          }
          int idyD = int(dyD);

          for (int wR = 0; wR < ${m};
              wR += ${u}) {
            float dyR = float(dyRCorner + wR) / ${a}.0;

            if (dyR < 0.0 || dyR >= ${t.outHeight}.0 ||
                fract(dyR) > 0.0) {
              continue;
            }
            int idyR = int(dyR);

            for (int wC = 0; wC < ${f};
                wC += ${c}) {
              float dyC = float(dyCCorner + wC) / ${i}.0;

              if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                  fract(dyC) > 0.0) {
                continue;
              }
              int idyC = int(dyC);

              float dyValue = getDy(batch, idyD, idyR, idyC, ch);

              dotProd += dyValue * avgMultiplier;
            }
          }
        }
        setOutput(dotProd);
      }
    `}};function x4(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s}=t,a=s,{filterSize:i,strides:p,pad:u,dimRoundingMode:c}=o,l=[1,1,1],m=v.computePool3DInfo(a.shape,i,p,l,u,c),f=new Wd(m);return e.runWebGLProgram(f,[n],a.dtype)}var rk={kernelName:Tc,backendName:"webgl",kernelFunc:x4};function y4(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s}=t,a=s;ms([n,s],"avgPoolGrad");let{filterSize:i,strides:p,pad:u}=o,c=v.computePool2DInfo(a.shape,i,p,1,u),l=new Vd(c);return e.runWebGLProgram(l,[n],a.dtype)}var ok={kernelName:vc,backendName:"webgl",kernelFunc:y4};function b4(r){let{inputs:t,backend:e,attrs:o}=r,{a:n,b:s}=t,{transposeA:a,transposeB:i}=o;return Yu({a:n,b:s,transposeA:a,transposeB:i,backend:e})}var nk={kernelName:Ko,backendName:"webgl",kernelFunc:b4};var zd=class{constructor(t,e,o,n,s,a){this.outputShape=[],this.variableNames=["x","mean","variance"],v.assertAndGetBroadcastShape(t,e),v.assertAndGetBroadcastShape(t,o);let i="0.0";n!=null&&(v.assertAndGetBroadcastShape(t,n),this.variableNames.push("offset"),i="getOffsetAtOutCoords()");let p="1.0";s!=null&&(v.assertAndGetBroadcastShape(t,s),this.variableNames.push("scale"),p="getScaleAtOutCoords()"),this.outputShape=t,this.userCode=`
      void main() {
        float x = getXAtOutCoords();
        float mean = getMeanAtOutCoords();
        float variance = getVarianceAtOutCoords();
        float offset = ${i};
        float scale = ${p};
        float inv = scale * inversesqrt(variance + float(${a}));
        setOutput(dot(vec3(x, -mean, offset), vec3(inv, inv, 1)));
      }
    `}};var Gd=class{constructor(t,e,o,n,s,a){this.packedInputs=!0,this.packedOutput=!0,this.variableNames=["x","mean","variance"],v.assertAndGetBroadcastShape(t,e),v.assertAndGetBroadcastShape(t,o);let i="vec4(0.0)";n!=null&&(v.assertAndGetBroadcastShape(t,n),this.variableNames.push("offset"),i="getOffsetAtOutCoords()");let p="vec4(1.0)";s!=null&&(v.assertAndGetBroadcastShape(t,s),this.variableNames.push("scale"),p="getScaleAtOutCoords()"),this.outputShape=t,this.userCode=`
      void main() {
        vec4 offset = ${i};
        vec4 scale = ${p};

        vec4 x = getXAtOutCoords();
        vec4 mean = getMeanAtOutCoords();
        vec4 variance = getVarianceAtOutCoords();

        vec4 inv = scale * inversesqrt(variance + vec4(${a}));

        setOutput((x - mean) * inv + offset);
      }
    `}};var w4=({inputs:r,backend:t,attrs:e})=>{let{x:o,mean:n,variance:s,offset:a,scale:i}=r;y.assert(n.shape.length===s.shape.length,()=>"Batch normalization gradient requires mean and variance to have equal ranks."),y.assert(a==null||n.shape.length===a.shape.length,()=>"Batch normalization gradient requires mean and offset to have equal ranks."),y.assert(i==null||n.shape.length===i.shape.length,()=>"Batch normalization gradient requires mean and scale to have equal ranks.");let{varianceEpsilon:p}=e;p==null&&(p=.001);let u=[o,n,s],c=null;a!=null&&(c=a.shape,u.push(a));let l=null;i!=null&&(l=i.shape,u.push(i));let m=P().getBool("WEBGL_PACK_NORMALIZATION")?new Gd(o.shape,n.shape,s.shape,c,l,p):new zd(o.shape,n.shape,s.shape,c,l,p);return t.runWebGLProgram(m,u,u[0].dtype)},sk={kernelName:pn,backendName:"webgl",kernelFunc:w4};var Ud=class{constructor(t){this.variableNames=["source"],this.outputShape=t,this.rank=t.length;let e=vt(this.rank);this.customUniforms=[{name:"start",arrayIndex:this.rank,type:"int"}];let o=I4(this.rank),n,s=t.map((a,i)=>`sourceLoc.${mI[i]} = start[${i}] + coords.${mI[i]};`);n=`
        ${e} sourceLoc;
        ${e} coords = getOutputCoords();
        ${s.join(`
`)}
      `,this.userCode=`
      void main() {
        ${n}
        setOutput(getSource(${o}));
      }
    `}},mI=["x","y","z","w","u","v"];function I4(r){if(r===1)return"sourceLoc";if(r<=6)return mI.slice(0,r).map(t=>"sourceLoc."+t).join(",");throw Error(`Slicing for rank ${r} is not yet supported`)}var Hd=class{constructor(t){this.variableNames=["source"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=t,this.rank=t.length,this.customUniforms=[{name:"start",arrayIndex:this.rank,type:"int"}];let e=vt(this.rank),o=be("coords",this.rank),n=be("sourceLoc",this.rank),s=this.rank===1?"sourceLoc":`vec2(${n.slice(-2).join()})`,a=`getChannel(getSource(${n.join()}), ${s})`,i=`
      result.x = ${a};
      if (++${o[this.rank-1]} < ${t[this.rank-1]}) {
        ++${n[this.rank-1]};
        result.y = ${a};
        --${n[this.rank-1]};
      }
    `,p=this.rank===1?"":`
      --${o[this.rank-1]};
      if (++${o[this.rank-2]} < ${t[this.rank-2]}) {
        ++${n[this.rank-2]};
        result.z = ${a};
        if (++${o[this.rank-1]} < ${t[this.rank-1]}) {
          ++${n[this.rank-1]};
          result.w = ${a};
        }
      }
    `,u=this.rank<=4?`sourceLoc = coords +
            ${e}(${t.map((c,l)=>`start[${l}]`).join()});`:t.map((c,l)=>`${n[l]} = ${o[l]} + start[${l}];`).join(`
`);this.userCode=`
      void main() {
        ${e} coords = getOutputCoords();
        ${e} sourceLoc;
        ${u}
        vec4 result = vec4(0.);
        ${i}
        ${p}
        setOutput(result);
      }
    `}};function C4(r,t,e,o){let n=o.texData.get(r.dataId),s=o.makeTensorInfo(e,r.dtype),a=o.texData.get(s.dataId);Object.assign(a,n),a.refCount=1,a.shape=e,a.dtype=r.dtype;let i=ie.computeFlatOffset(t,y.computeStrides(r.shape));n.slice&&(i+=n.slice.flatOffset),a.slice={flatOffset:i,origDataId:n.slice&&n.slice.origDataId||r.dataId};let p=o.dataRefCount.get(a.slice.origDataId)||1;return o.dataRefCount.set(a.slice.origDataId,p+1),s}function Lo(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{begin:s,size:a}=o,[i,p]=ie.parseSliceParams(n,s,a);if(ie.assertParamsValid(n,i,p),y.sizeFromShape(p)===0)return e.makeTensorInfo(p,n.dtype,[]);if(e.shouldExecuteOnCPU([n])||n.dtype==="string"){let l=e.texData.get(n.dataId),m=QN(l.values,i,p,n.shape,n.dtype);return e.makeTensorInfo(p,n.dtype,m)}let{isPacked:u}=e.texData.get(n.dataId),c=ie.isSliceContinous(n.shape,i,p);if(u||!c){let l=P().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new Hd(p):new Ud(p),m=[i];return e.runWebGLProgram(l,[n],n.dtype,m)}return e.uploadToGPU(n.dataId),C4(n,i,p,e)}var ak={kernelName:zs,backendName:"webgl",kernelFunc:Lo};var S4=r=>{let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{blockShape:s,crops:a}=o;y.assert(n.shape.length<=4,()=>"batchToSpaceND for rank > 4 with a WebGL backend not implemented yet");let i=s.reduce((b,w)=>b*w),p=v.getReshaped(n.shape,s,i),u=v.getPermuted(p.length,s.length),c=v.getReshapedPermuted(n.shape,s,i),l=v.getSliceBeginCoords(a,s.length),m=v.getSliceSize(c,a,s.length),f=[],d=J({inputs:{x:n},backend:e,attrs:{shape:p}}),h=ue({inputs:{x:d},backend:e,attrs:{perm:u}}),g=J({inputs:{x:h},backend:e,attrs:{shape:c}}),x=Lo({inputs:{x:g},backend:e,attrs:{begin:l,size:m}});return f.push(d),f.push(h),f.push(g),f.forEach(b=>e.disposeIntermediateTensorInfo(b)),x},ik={kernelName:Ts,backendName:"webgl",kernelFunc:S4};function v4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,weights:s}=t,{size:a}=o,i=e.readSync(n.dataId),p=e.readSync(s.dataId),u=vd(i,p,s.dtype,s.shape,a);return e.makeTensorInfo([a],s.dtype,u)}var uk={kernelName:yi,backendName:"webgl",kernelFunc:v4};function T4(r){let{inputs:t,backend:e}=r,{s0:o,s1:n}=t,s=e.readSync(o.dataId),a=e.readSync(n.dataId),i=v.assertAndGetBroadcastShape(Array.from(s),Array.from(a));return e.makeTensorInfo([i.length],"int32",Int32Array.from(i))}var pk={kernelName:bi,backendName:"webgl",kernelFunc:T4};var N4="return float(a != b);",fI=Yt({opSnippet:N4,cpuKernelImpl:GN,dtype:"bool"}),ck={kernelName:Tn,backendName:"webgl",kernelFunc:fI};function ba(r){let{inputs:t,backend:e}=r,{input:o}=t,n=e.texData.get(o.dataId);return we({inputs:{x:n.complexTensorInfos.real},backend:e})}var lk={kernelName:Wi,backendName:"webgl",kernelFunc:ba};var k4="return float(int(x));";function mk(r,t){let e=new or(r.shape,k4),o=t.runWebGLProgram(e,[r],"int32");return{dataId:o.dataId,shape:o.shape,dtype:o.dtype}}function dI(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{dtype:s}=o;if(s==="complex64"){if(n.dtype==="complex64")return we({inputs:{x:n},backend:e});let a=xr(n.shape),i=dI({inputs:{x:n},backend:e,attrs:{dtype:"float32"}}),p=br({inputs:{real:i,imag:a},backend:e});return a.dispose(),e.disposeIntermediateTensorInfo(i),p}if(n.dtype==="complex64"){let a=ba({inputs:{input:n},backend:e}),i=dI({inputs:{x:a},backend:e,attrs:{dtype:s}});return e.disposeIntermediateTensorInfo(a),i}if(!y.hasEncodingLoss(n.dtype,s)){let a=we({inputs:{x:n},backend:e});return{dataId:a.dataId,shape:a.shape,dtype:s}}if(e.shouldExecuteOnCPU([n])){let a=e.texData.get(n.dataId).values,[i,p,u]=SN(a,n.shape,n.dtype,s);return e.makeTensorInfo(i,p,u)}if(s==="int32")return mk(n,e);if(s==="bool"){let a=e.makeTensorInfo([],"bool",y.getTypedArrayFromDType("bool",1)),p=fI({inputs:{a:n,b:a},backend:e});return e.disposeIntermediateTensorInfo(a),p}throw new Error(`Error in Cast: failed to cast ${n.dtype} to ${s}`)}var fk={kernelName:bo,backendName:"webgl",kernelFunc:dI};var dk="return ceil(x);",_4=mt({opSnippet:dk,packedOpSnippet:dk,cpuKernelImpl:vN}),hk={kernelName:jo,backendName:"webgl",kernelFunc:_4};var qd=class{constructor(t){this.variableNames=["A"],this.customUniforms=[{name:"minVal",type:"float"},{name:"maxVal",type:"float"}],this.outputShape=t,this.userCode=`

      void main() {
        float value = getAAtOutCoords();
        if (isnan(value)) {
          setOutput(value);
          return;
        }

        setOutput(clamp(value, minVal, maxVal));
      }
    `}};var Kd=class{constructor(t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"minVal",type:"float"},{name:"maxVal",type:"float"}],this.outputShape=t,this.userCode=`
      void main() {
        vec4 value = getAAtOutCoords();

        if (any(isnan(value))) {
          setOutput(value);
          return;
        }

        setOutput(clamp(value, vec4(minVal), vec4(maxVal)));
      }
    `}};function E4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{clipValueMin:s,clipValueMax:a}=o,i;P().getBool("WEBGL_PACK_CLIP")?i=new Kd(n.shape):i=new qd(n.shape);let p=[[s],[a]];return e.runWebGLProgram(i,[n],n.dtype,p)}var gk={kernelName:wo,backendName:"webgl",kernelFunc:E4};var jd=class{constructor(t){this.variableNames=["real","imag"],this.outputShape=t,this.userCode=`
      void main() {
        float re = abs(getRealAtOutCoords());
        float im = abs(getImagAtOutCoords());
        float mx = max(re, im);

        // sadly the length function in glsl is not underflow-safe
        // (at least not on Intel GPUs). So the safe solution is
        // to ensure underflow-safety in all cases.
        setOutput(
          mx == 0.0 ? 0.0 : mx * length(vec2(1, min(re, im)/mx))
        );
      }
    `}};function xk(r,t){return{dataId:t.dataId,dtype:t.dtype,shape:r.shape}}function $4(r){let{inputs:t,backend:e}=r,{x:o}=t,n=e.texData.get(o.dataId),s=new jd(o.shape),a=[xk(o,n.complexTensorInfos.real),xk(o,n.complexTensorInfos.imag)];return e.runWebGLProgram(s,a,a[0].dtype)}var yk={kernelName:Ii,backendName:"webgl",kernelFunc:$4};var Xd=class{constructor(t){this.outputShape=[],this.outputShape=v.computeOutShape(t,1),this.variableNames=t.map((a,i)=>`T${i}`);let e=new Array(t.length-1);e[0]=t[0][1];for(let a=1;a<e.length;a++)e[a]=e[a-1]+t[a][1];let o=[`if (yC < ${e[0]}) setOutput(getT0(yR, yC));`];for(let a=1;a<e.length;a++){let i=e[a-1];o.push(`else if (yC < ${e[a]}) setOutput(getT${a}(yR, yC-${i}));`)}let n=e.length,s=e[e.length-1];o.push(`else setOutput(getT${n}(yR, yC-${s}));`),this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int yR = coords.x;
        int yC = coords.y;

        ${o.join(`
        `)}
      }
    `}};var Qd=class{constructor(t,e){this.packedInputs=!0,this.packedOutput=!0,this.outputShape=[],this.outputShape=v.computeOutShape(t,e);let o=this.outputShape,n=o.length,s=vt(n),a=be("coords",n),i=["x","y","z","w","u","v"].slice(0,n);this.variableNames=t.map((h,g)=>`T${g}`);let p=new Array(t.length-1);p[0]=t[0][e];for(let h=1;h<p.length;h++)p[h]=p[h-1]+t[h][e];let u=i[e],c=i.slice(-2),l=i.join(),m=`if (${u} < ${p[0]}) {
        return getChannel(
            getT0(${l}), vec2(${c.join()}));
        }`;for(let h=1;h<p.length;h++){let g=p[h-1];m+=`
        if (${u} < ${p[h]}  && ${u} >= ${p[h-1]}) {
          return getChannel(
            getT${h}(${Yd(i,u,g)}),
            vec2(${Yd(c,u,g)}));
        }`}let f=p.length,d=p[p.length-1];m+=`
        return getChannel(
          getT${f}(${Yd(i,u,d)}),
          vec2(${Yd(c,u,d)}));`,this.userCode=`
      float getValue(${i.map(h=>"int "+h)}) {
        ${m}
      }

      void main() {
        ${s} coords = getOutputCoords();
        vec4 result = vec4(getValue(${a}), 0., 0., 0.);

        ${a[n-1]} = ${a[n-1]} + 1;
        if (${a[n-1]} < ${o[n-1]}) {
          result.g = getValue(${a});
        }

        ${a[n-2]} = ${a[n-2]} + 1;
        if (${a[n-2]} < ${o[n-2]}) {
          result.a = getValue(${a});
        }

        ${a[n-1]} = ${a[n-1]} - 1;
        if (${a[n-2]} < ${o[n-2]} &&
            ${a[n-1]} < ${o[n-1]}) {
          result.b = getValue(${a});
        }
        setOutput(result);
      }
    `}};function Yd(r,t,e){let o=r.indexOf(t);return r.map((s,a)=>a===o?`${s} - ${e}`:s).join()}function Qu(r){let{inputs:t,backend:e}=r,{input:o}=t,n=e.texData.get(o.dataId);return we({inputs:{x:n.complexTensorInfos.imag},backend:e})}var bk={kernelName:Di,backendName:"webgl",kernelFunc:Qu};function Zp(r,t,e){let o=r[0].dtype;if(o==="complex64"){let l=r.map(g=>ba({inputs:{input:g},backend:e})),m=r.map(g=>Qu({inputs:{input:g},backend:e})),f=Zp(l,t,e),d=Zp(m,t,e),h=br({inputs:{real:f,imag:d},backend:e});return l.forEach(g=>e.disposeIntermediateTensorInfo(g)),m.forEach(g=>e.disposeIntermediateTensorInfo(g)),e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(d),h}let n=e.shouldExecuteOnCPU(r);if(o==="string"&&(n=!0),n){let l=r.map(b=>{let I=[-1,y.sizeFromShape(b.shape.slice(t))];return J({inputs:{x:b},backend:e,attrs:{shape:I}})}),m=l.map(b=>({vals:e.readSync(b.dataId),shape:b.shape})),f=v.computeOutShape(l.map(b=>b.shape),1),d=l[0].shape[0]===1,h=TN(m,f,o,d),g=v.computeOutShape(r.map(b=>b.shape),t),x=e.makeTensorInfo(g,o,h);return l.forEach(b=>e.disposeIntermediateTensorInfo(b)),x}let s=P().getNumber("WEBGL_MAX_TEXTURES_IN_SHADER");if(r.length>s){let l=[];for(let f=0;f<r.length;f+=s){let d=r.slice(f,f+s);l.push(Zp(d,t,e))}let m=Zp(l,t,e);for(let f of l)e.disposeIntermediateTensorInfo(f);return m}if(P().getBool("WEBGL_PACK_ARRAY_OPERATIONS")&&r[0].shape.length>1){let l=new Qd(r.map(m=>m.shape),t);return e.runWebGLProgram(l,r,o)}let{tensors2D:a,outShape:i}=A4(r,t,e),p=new Xd(a.map(l=>l.shape)),u=e.runWebGLProgram(p,a,o);a.forEach(l=>e.disposeIntermediateTensorInfo(l));let c=J({inputs:{x:u},attrs:{shape:i},backend:e});return e.disposeIntermediateTensorInfo(u),c}function A4(r,t,e){let o=v.computeOutShape(r.map(s=>s.shape),t);return{tensors2D:r.map(s=>J({inputs:{x:s},attrs:{shape:[-1,y.sizeFromShape(s.shape.slice(t))]},backend:e})),outShape:o}}function hI(r){let{inputs:t,backend:e,attrs:o}=r,{axis:n}=o,s=y.parseAxisParam(n,t[0].shape)[0],a=t.map(u=>u.shape);v.assertParamsConsistent(a,s);let i=v.computeOutShape(t.map(u=>u.shape),s);if(y.sizeFromShape(i)===0)return e.makeTensorInfo(i,t[0].dtype,[]);let p=t.filter(u=>y.sizeFromShape(u.shape)>0);return p.length===1?we({inputs:{x:p[0]},backend:e}):Zp(p,s,e)}var wk={kernelName:Ns,backendName:"webgl",kernelFunc:hI};var Jp=class{constructor(t,e=!1,o=null,n=!1,s=!1){this.variableNames=["x","W"],this.outputShape=t.outShape;let a=t.padInfo.top,i=t.padInfo.left,p=t.strideHeight,u=t.strideWidth,c=t.dilationHeight,l=t.dilationWidth,m=t.filterHeight,f=t.filterWidth,d=Math.floor(t.inChannels/4)*4,h=t.inChannels%4,g=t.dataFormat==="channelsLast",x=g?1:2,b=g?2:3,w=g?3:1,I="",N="";o&&(n?I=`float activation(float a) {
          float b = getPreluActivationWeightsAtOutCoords();
          ${o}
        }`:s?I=`float activation(float a) {
          float b = getLeakyreluAlphaAtOutCoords();
          ${o}
        }`:I=`
          float activation(float x) {
            ${o}
          }
        `,N="result = activation(result);");let E=e?"result += getBiasAtOutCoords();":"";e&&this.variableNames.push("bias"),n&&this.variableNames.push("preluActivationWeights"),s&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
      ${I}

      const ivec2 strides = ivec2(${p}, ${u});
      const ivec2 pads = ivec2(${a}, ${i});

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d2 = coords[${w}];

        ivec2 xRCCorner =
            ivec2(coords[${x}], coords[${b}]) * strides - pads;
        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        // Convolve x(?, ?, d1) with w(:, :, d1, d2) to get y(yR, yC, d2).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${m}; wR++) {
          int xR = xRCorner + wR * ${c};

          if (xR < 0 || xR >= ${t.inHeight}) {
            continue;
          }

          for (int wC = 0; wC < ${f}; wC++) {
            int xC = xCCorner + wC * ${l};

            if (xC < 0 || xC >= ${t.inWidth}) {
              continue;
            }

            for (int d1 = 0; d1 < ${d}; d1 += 4) {
              vec4 wValues = vec4(
                getW(wR, wC, d1, d2),
                getW(wR, wC, d1 + 1, d2),
                getW(wR, wC, d1 + 2, d2),
                getW(wR, wC, d1 + 3, d2)
              );

              if (${g}) {
                vec4 xValues = vec4(
                  getX(batch, xR, xC, d1),
                  getX(batch, xR, xC, d1 + 1),
                  getX(batch, xR, xC, d1 + 2),
                  getX(batch, xR, xC, d1 + 3)
                );
                dotProd += dot(xValues, wValues);
              } else {
                vec4 xValues = vec4(
                  getX(batch, d1, xR, xC),
                  getX(batch, d1 + 1, xR, xC),
                  getX(batch, d1 + 2, xR, xC),
                  getX(batch, d1 + 3, xR, xC)
                );
                dotProd += dot(xValues, wValues);
              }
            }

            if (${h===1}) {

              if (${g}) {
                dotProd +=
                    getX(batch, xR, xC, ${d}) *
                    getW(wR, wC, ${d}, d2);
              } else {
                dotProd +=
                    getX(batch, ${d}, xR, xC) *
                    getW(wR, wC, ${d}, d2);
              }

            } else if (${h===2}) {
              vec2 wValues = vec2(
                getW(wR, wC, ${d}, d2),
                getW(wR, wC, ${d} + 1, d2)
              );

              if (${g}) {
                vec2 xValues = vec2(
                  getX(batch, xR, xC, ${d}),
                  getX(batch, xR, xC, ${d} + 1)
                );
                dotProd += dot(xValues, wValues);
              } else {
                vec2 xValues = vec2(
                  getX(batch, ${d}, xR, xC),
                  getX(batch, ${d} + 1, xR, xC)
                );
                dotProd += dot(xValues, wValues);
              }

            } else if (${h===3}) {
              vec3 wValues = vec3(
                getW(wR, wC, ${d}, d2),
                getW(wR, wC, ${d} + 1, d2),
                getW(wR, wC, ${d} + 2, d2)
              );

              if (${g}) {
                vec3 xValues = vec3(
                  getX(batch, xR, xC, ${d}),
                  getX(batch, xR, xC, ${d} + 1),
                  getX(batch, xR, xC, ${d} + 2)
                );
                dotProd += dot(xValues, wValues);
              } else {
                vec3 xValues = vec3(
                  getX(batch, ${d}, xR, xC),
                  getX(batch, ${d} + 1, xR, xC),
                  getX(batch, ${d} + 2, xR, xC)
                );
                dotProd += dot(xValues, wValues);
              }

            }
          }
        }

        float result = dotProd;
        ${E}
        ${N}
        setOutput(result);
      }
    `}},Zd=class{constructor(t){this.variableNames=["x","W"],this.outputShape=t.outShape;let e=t.padInfo.front,o=t.padInfo.top,n=t.padInfo.left,s=t.strideDepth,a=t.strideHeight,i=t.strideWidth,p=t.dilationDepth,u=t.dilationHeight,c=t.dilationWidth,l=t.filterDepth,m=t.filterHeight,f=t.filterWidth,d=Math.floor(t.inChannels/4)*4,h=t.inChannels%4;this.userCode=`
      const ivec3 strides = ivec3(${s}, ${a}, ${i});
      const ivec3 pads = ivec3(${e}, ${o}, ${n});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int d2 = coords.u;

        ivec3 xFRCCorner = ivec3(coords.y, coords.z, coords.w) * strides - pads;
        int xFCorner = xFRCCorner.x;
        int xRCorner = xFRCCorner.y;
        int xCCorner = xFRCCorner.z;

        // Convolve x(?, ?, ?, d1) with w(:, :, :, d1, d2) to get
        // y(yF, yR, yC, d2). ? = to be determined. : = across all
        // values in that axis.
        float dotProd = 0.0;
        for (int wF = 0; wF < ${l}; wF++) {
          int xF = xFCorner + wF * ${p};

          if (xF < 0 || xF >= ${t.inDepth}) {
            continue;
          }

          for (int wR = 0; wR < ${m}; wR++) {
            int xR = xRCorner + wR * ${u};

            if (xR < 0 || xR >= ${t.inHeight}) {
              continue;
            }

            for (int wC = 0; wC < ${f}; wC++) {
              int xC = xCCorner + wC * ${c};

              if (xC < 0 || xC >= ${t.inWidth}) {
                continue;
              }

              for (int d1 = 0; d1 < ${d}; d1 += 4) {
                vec4 xValues = vec4(
                  getX(batch, xF, xR, xC, d1),
                  getX(batch, xF, xR, xC, d1 + 1),
                  getX(batch, xF, xR, xC, d1 + 2),
                  getX(batch, xF, xR, xC, d1 + 3)
                );
                vec4 wValues = vec4(
                  getW(wF, wR, wC, d1, d2),
                  getW(wF, wR, wC, d1 + 1, d2),
                  getW(wF, wR, wC, d1 + 2, d2),
                  getW(wF, wR, wC, d1 + 3, d2)
                );

                dotProd += dot(xValues, wValues);
              }

              if (${h===1}) {
                dotProd +=
                  getX(batch, xF, xR, xC, ${d}) *
                  getW(wF, wR, wC, ${d}, d2);
              } else if (${h===2}) {
                vec2 xValues = vec2(
                  getX(batch, xF, xR, xC, ${d}),
                  getX(batch, xF, xR, xC, ${d} + 1)
                );
                vec2 wValues = vec2(
                  getW(wF, wR, wC, ${d}, d2),
                  getW(wF, wR, wC, ${d} + 1, d2)
                );
                dotProd += dot(xValues, wValues);
              } else if (${h===3}) {
                vec3 xValues = vec3(
                  getX(batch, xF, xR, xC, ${d}),
                  getX(batch, xF, xR, xC, ${d} + 1),
                  getX(batch, xF, xR, xC, ${d} + 2)
                );
                vec3 wValues = vec3(
                  getW(wF, wR, wC, ${d}, d2),
                  getW(wF, wR, wC, ${d} + 1, d2),
                  getW(wF, wR, wC, ${d} + 2, d2)
                );
                dotProd += dot(xValues, wValues);
              }
            }
          }
        }
        setOutput(dotProd);
      }
    `}};var tc=class{constructor(t,e=!1,o=null,n=!1,s=!1){this.variableNames=["x","W"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"pads",type:"ivec2"},{name:"strides",type:"ivec2"},{name:"dilations",type:"ivec2"},{name:"inDims",type:"ivec2"}],this.outputShape=t.outShape,this.enableShapeUniforms=re(this.outputShape.length);let a=t.padInfo.left,i=t.strideWidth,p=t.dilationWidth,u=t.filterHeight,c=t.filterWidth,l=c,m=`
       int xR; int xC; int xCOffset;
       vec4 wTexel; vec4 previous; vec4 final;`;for(let g=0;g<c;g++)m+=`
           vec4 xTexelC${g*2};
           int xTexelC${g*2}Ready;
           vec4 xTexelC${g*2+1};
           int xTexelC${g*2+1}Ready;
           vec4 xC${g};`;m+=`
     for (int r = 0; r < ${u}; r++) {
      for (int d1 = 0; d1 < ${t.inChannels}; d1 += 2) {
       `;for(let g=0;g<c;g++)m+=`
           xTexelC${g*2} = vec4(0.0);
           xTexelC${g*2}Ready = 0;
           xTexelC${g*2+1} = vec4(0.0);
           xTexelC${g*2+1}Ready = 0;
           xC${g} = vec4(0.0);`;m+=`
         xR = xRCorner + r * dilations[0];
         if (xR >=0 && xR < inDims[0]) {
       `;for(let g=0;g<(l+1)/2;g++){let x=g*2;if(m+=`
           xC = xCCorner + ${x*p};
           `,i===1){if(x<c&&(a%2===1?(m+=`
                 xCOffset = xC + 1;
                 if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x}Ready == 0) {
                   xTexelC${x} = getX(batch, xR, xCOffset, d1);

                   // Need to manually clear unused channels in case
                   // we're reading from recycled texture.
                   if (xCOffset + 1 >= inDims[1]) {
                     xTexelC${x}.zw = vec2(0.0);
                   }
                   xTexelC${x}Ready = 1;
                 }
               `,p===1&&x>0?m+=`
                 xC${x} = vec4(xTexelC${x-2}.zw, xTexelC${x}.xy);
                 `:m+=`
                   xCOffset = xC + 1 - 2;

                   if (xCOffset >= 0 && xCOffset < inDims[1]) {
                     previous = getX(batch, xR, xCOffset, d1);

                     // Need to manually clear unused channels in case
                     // we're reading from recycled texture.
                     if (xCOffset + 1 >= inDims[1]) {
                       previous.zw = vec2(0.0);
                     }

                     xC${x} = vec4(previous.zw, xTexelC${x}.xy);
                   } else {
                     xC${x} = vec4(0.0, 0.0, xTexelC${x}.xy);
                   }
                   `):m+=`
                 if (xC >= 0 && xC < inDims[1] && xTexelC${x}Ready == 0) {
                   xTexelC${x} = getX(batch, xR, xC, d1);
                   if (xC + 1 >= inDims[1]) {
                     xTexelC${x}.zw = vec2(0.0);
                   }
                   xTexelC${x}Ready = 1;
                 }

                 xC${x} = xTexelC${x};
                 `,x+1<c)){let b=a%2===0?y.nearestLargerEven(p):p;p%2===0&&a%2===1||p%2!==0&&a%2!==1?(m+=`
                   xCOffset = xC + imod(pads[1], 2) + ${b};

                   if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x+1}Ready == 0) {
                     xTexelC${x+1} = getX(batch, xR, xCOffset, d1);

                     // Need to manually clear unused channels in case
                     // we're reading from recycled texture.
                     if (xCOffset + 1 >= inDims[1]) {
                       xTexelC${x+1}.zw = vec2(0.0);
                     }
                     xTexelC${x+1}Ready = 1;
                   }
                   `,p>1?m+=`
                     xCOffset -= 2;
                     if (xCOffset >= 0 && xCOffset < inDims[1]) {
                      previous = getX(batch, xR, xCOffset, d1);
                      xC${x+1} = vec4(previous.zw, xTexelC${x+1}.xy);
                     } else {
                      xC${x+1} = vec4(0.0, 0.0, xTexelC${x+1}.xy);
                     }
                     `:m+=`
                     xC${x+1} = vec4(xTexelC${x}.zw, xTexelC${x+1}.xy);
                     `):b===1?m+=`
                     xC${x+1} = xTexelC${x};
                     `:m+=`
                     xCOffset = xC + ${b};

                     if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x+1}Ready == 0) {
                       xTexelC${x+1} = getX(batch, xR, xCOffset, d1);
                       if (xCOffset + 1 >= inDims[1]) {
                         xTexelC${x+1}.zw = vec2(0.0);
                       }
                       xTexelC${x+1}Ready = 1;
                     }

                     xC${x+1} = xTexelC${x+1};
                     `}}else x<c&&(a%2===1?(m+=`
                 xCOffset = xC + 1 - strides[1];
                 if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x}Ready == 0) {
                   xTexelC${x} = getX(batch, xR, xCOffset, d1);
                   // Need to manually clear unused channels in case
                   // we're reading from recycled texture.
                   if (xCOffset + 1 >= inDims[1]) {
                     xTexelC${x}.zw = vec2(0.0);
                   }
                   xTexelC${x}Ready = 1;
                 }

                 if(xC + 1 >= 0 && xC + 1 < inDims[1] && xTexelC${x+1}Ready == 0) {
                   xTexelC${x+1} = getX(batch, xR, xC + 1, d1);
                   // Need to manually clear unused channels in case
                   // we're reading from recycled texture.
                   if (xC + 2 >= inDims[1]) {
                     xTexelC${x+1}.zw = vec2(0.0);
                   }
                   xTexelC${x+1}Ready = 1;
                 }

                 xC${x} = vec4(xTexelC${x}.zw, xTexelC${x+1}.zw);
               `,x+1<c&&(m+=`
                   final = vec4(0.0);
                   xCOffset = xC + 1 + strides[1];
                   if(xCOffset >= 0 && xCOffset < inDims[1]) {
                     final = getX(batch, xR, xCOffset, d1);
                   }
                   xC${x+1} = vec4(xTexelC${x+1}.xy, final.xy);
                 `)):(m+=`
                 if(xC >= 0 && xC < inDims[1] && xTexelC${x}Ready == 0) {
                   xTexelC${x} = getX(batch, xR, xC, d1);
                   if (xC + 1 >= inDims[1]) {
                     xTexelC${x}.zw = vec2(0.0);
                   }
                   xTexelC${x}Ready = 1;
                 }

                 xCOffset = xC + strides[1];
                 if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x+1}Ready == 0) {
                   xTexelC${x+1} = getX(batch, xR, xCOffset, d1);
                   if (xCOffset + 1 >= inDims[1]) {
                     xTexelC${x+1}.zw = vec2(0.);
                   }
                   xTexelC${x+1}Ready = 1;
                 }

                 xC${x} = vec4(
                   xTexelC${x}.xy, xTexelC${x+1}.xy);
               `,x+1<c&&(m+=`
                   xC${x+1} = vec4(xTexelC${x}.zw, xTexelC${x+1}.zw);
                 `)));x<c&&(m+=`
             wTexel = getW(r, ${x}, d1, d2);
             dotProd += xC${x}.xxzz * vec4(wTexel.xy, wTexel.xy);
             if(d1 + 1 < ${t.inChannels}) {
               dotProd += xC${x}.yyww * vec4(wTexel.zw, wTexel.zw);
             }
           `,x+1<c&&(m+=`
               wTexel = getW(r, ${x+1}, d1, d2);
               dotProd += xC${x+1}.xxzz * vec4(wTexel.xy, wTexel.xy);
               if(d1 + 1 < ${t.inChannels}) {
                 dotProd += xC${x+1}.yyww * vec4(wTexel.zw, wTexel.zw);
               }
             `))}m+=`
     }
   `,m+=`
     }
   `,m+=`
     }
   `;let f="",d="";o&&(n?f=`vec4 activation(vec4 a) {
           vec4 b = getPreluActivationWeightsAtOutCoords();
           ${o}
         }`:s?f=`vec4 activation(vec4 a) {
           vec4 b = getLeakyreluAlphaAtOutCoords();
           ${o}
         }`:f=`vec4 activation(vec4 x) {
           ${o}
         }`,d="result = activation(result);");let h=e?"result += getBiasAtOutCoords();":"";e&&this.variableNames.push("bias"),n&&this.variableNames.push("preluActivationWeights"),s&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
       ${f}

       void main() {
         ivec4 coords = getOutputCoords();
         int batch = coords.x;
         ivec2 xRCCorner = coords.yz * strides - pads;
         int d2 = coords.w;
         int xRCorner = xRCCorner.x;
         int xCCorner = xRCCorner.y;

         //intialize dotProd with a small epsilon seems to reduce GPU accuracy loss.
         vec4 dotProd = vec4(0.000000000000001);

         ${m}

         vec4 result = dotProd - vec4(0.000000000000001);
         ${h}
         ${d}
         setOutput(result);
       }
     `}};var Jd=class{constructor(t,e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"inputShape",type:"ivec4"},{name:"pad",type:"ivec2"},{name:"stride",type:"ivec2"},{name:"dilation",type:"ivec2"},{name:"inChannels",type:"int"},{name:"itemsPerBlockRow",type:"int"},{name:"outWidth",type:"int"}],this.outputShape=t,this.enableShapeUniforms=re(this.outputShape.length);let{dataFormat:o}=e,n=ce(),s=o==="channelsLast",a=s?1:2,i=s?2:3,p=this.enableShapeUniforms?"if(blockIndex < outShape[2] && pos < outShape[1]) {":`if(blockIndex < ${t[2]} && pos < ${t[1]}) {`,u="";for(let c=0;c<=1;c++)for(let l=0;l<=1;l++)u+=`
          blockIndex = rc.z + ${l};
          pos = rc.y + ${c};

          ${p}
            offsetY = int(blockIndex / outWidth) * stride[0] - pad[0];
            d0 = offsetY + dilation[0] * (pos / itemsPerBlockRow);

            if(d0 < inputShape[${a}] && d0 >= 0) {
              // Use custom imod instead mod. On Intel GPU, mod may generate
              // unexpected value.
              // https://github.com/tensorflow/tfjs/issues/5447
              offsetX = imod(blockIndex, outWidth) * stride[1] - pad[1];
              d1 = offsetX + dilation[1] * (imod(pos, itemsPerBlockRow) /
                  inChannels);

              if(d1 < inputShape[${i}] && d1 >= 0) {

                ch = imod(pos, inChannels);

                if (${s}) {
                  innerDims = vec2(d1, ch);
                  result[${c*2+l}] = getChannel(
                    getA(rc.x, d0, int(innerDims.x),
                    int(innerDims.y)), innerDims);
                } else {
                  innerDims = vec2(d0, d1);
                  result[${c*2+l}] = getChannel(
                    getA(rc.x, ch, int(innerDims.x),
                    int(innerDims.y)), innerDims);
                }
              }
            }
          }
        `;this.userCode=`
      void main() {
        ivec3 rc = getOutputCoords();

        vec4 result = vec4(0);

        int blockIndex, pos, offsetY, d0, offsetX, d1, ch;
        vec2 innerDims;

        ${u}

        ${n.output} = result;
      }
    `}};function th(r,t){let e=r.length;return e>=3?t?[...r.slice(0,-3),r[e-3]*r[e-2],r[e-1]]:[...r.slice(0,-3),r[e-3],r[e-2]*r[e-1]]:!t&&e===1&&r[0]>1?[r[0],1]:null}function eh({x:r,filter:t,convInfo:e,backend:o,bias:n=null,preluActivationWeights:s=null,leakyreluAlpha:a=0,activation:i=null}){let p=r.shape,u=o.texData.get(r.dataId),c=e.inChannels,l=p[0]*p[1]*p[2],m=e.outChannels,f=e.dataFormat==="channelsLast",d=!1,h=!1,g,x=[];if(s!=null){let I=th(s.shape,f);I!=null&&(s=J({inputs:{x:s},backend:o,attrs:{shape:I}}),x.push(s))}if(n!=null){let I=th(n.shape,f);I!=null&&(n=J({inputs:{x:n},backend:o,attrs:{shape:I}}),x.push(n))}if(!((l===1||m===1)&&c>lI)&&u.isPacked&&f&&u.texture!=null&&p[2]%2!==0&&y.arraysEqual(u.shape.slice(-3),p.slice(-3))){let I=p[0]*p[1]*(p[2]+1),N={dataId:r.dataId,shape:[1,I,e.inChannels],dtype:r.dtype},E=u.shape;u.shape=u.shape.slice(),u.shape[u.shape.length-2]++,y.assert(Mu(u.shape,N.shape),()=>`packed reshape ${u.shape} to ${N.shape} isn't free`);let $=J({inputs:{x:t},backend:o,attrs:{shape:[1,e.inChannels,e.outChannels]}});x.push($);let A=Yu({a:N,b:$,backend:o,transposeA:d,transposeB:h,bias:n,activation:i,preluActivationWeights:s,leakyreluAlpha:a}),F=o.texData.get(A.dataId);y.assert(F.isPacked,()=>"batchMatMul result is expected to be packed"),u.shape=E,F.shape=e.outShape,g=we({inputs:{x:A},backend:o}),g.shape=e.outShape,x.push(A)}else{let I=e.outHeight*e.outWidth,N=J({inputs:{x:r},backend:o,attrs:{shape:f?[e.batchSize,I,e.inChannels]:[e.batchSize,e.inChannels,I]}}),E=J({inputs:{x:t},backend:o,attrs:{shape:[1,e.inChannels,e.outChannels]}}),$=Yu({a:f?N:E,b:f?E:N,transposeA:!f,transposeB:h,backend:o,bias:n,activation:i,preluActivationWeights:s,leakyreluAlpha:a});g=J({inputs:{x:$},backend:o,attrs:{shape:e.outShape}}),x.push(N),x.push(E),x.push($)}for(let I of x)o.disposeIntermediateTensorInfo(I);return g}function rh({x:r,filter:t,convInfo:e,backend:o,bias:n=null,preluActivationWeights:s=null,leakyreluAlpha:a=0,activation:i=null}){let{filterWidth:p,filterHeight:u,inChannels:c,outWidth:l,outHeight:m,dataFormat:f}=e,d=f==="channelsLast",h=p*u*c,g=m*l,x=[e.batchSize,h,g],b=!0,w=!1,I=[];if(s!=null){let K=th(s.shape,d);K!=null&&(s=J({inputs:{x:s},backend:o,attrs:{shape:K}}),I.push(s))}if(n!=null){let K=th(n.shape,d);K!=null&&(n=J({inputs:{x:n},backend:o,attrs:{shape:K}}),I.push(n))}let N=J({inputs:{x:t},backend:o,attrs:{shape:[1,h,y.sizeFromShape(t.shape)/h]}});I.push(N);let E=new Jd(x,e),$=[r.shape,[e.padInfo.top,e.padInfo.left],[e.strideHeight,e.strideWidth],[e.dilationHeight,e.dilationWidth],[e.inChannels],[e.filterWidth*e.inChannels],[e.outWidth]],A=o.runWebGLProgram(E,[r],"float32",$),F=J({inputs:{x:A},backend:o,attrs:{shape:x}});I.push(A),I.push(F);let O=n!=null,M=s!=null,L=i==="leakyrelu",V=i?ya(i,!0):null,G=new Qp(d?F.shape:N.shape,d?N.shape:F.shape,d?[e.batchSize,g,e.outChannels]:[e.batchSize,e.outChannels,g],b,w,O,V,M,L),z=d?[F,N]:[N,F];if(n&&z.push(n),M&&z.push(s),L){let K=o.makeTensorInfo([],"float32",y.createScalarValue(a,"float32"));z.push(K),I.push(K)}let H=o.runWebGLProgram(G,z,"float32"),q=J({inputs:{x:H},backend:o,attrs:{shape:e.outShape}});I.push(H);for(let K of I)o.disposeIntermediateTensorInfo(K);return q}function R4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:a,pad:i,dataFormat:p,dilations:u,dimRoundingMode:c}=o,l=v.convertConv2DDataFormat(p),m=v.computeConv2DInfo(n.shape,s.shape,a,u,i,c,!1,l),f;if(m.filterHeight===1&&m.filterWidth===1&&m.dilationHeight===1&&m.dilationWidth===1&&m.strideHeight===1&&m.strideWidth===1&&(m.padInfo.type==="SAME"||m.padInfo.type==="VALID"))f=eh({x:n,filter:s,convInfo:m,backend:e});else if(m.strideWidth<=2&&l==="channelsLast"&&P().getBool("WEBGL_EXP_CONV")){let h=new tc(m),g=[[m.padInfo.top,m.padInfo.left],[m.strideHeight,m.strideWidth],[m.dilationHeight,m.dilationWidth],[m.inHeight,m.inWidth]];f=e.runWebGLProgram(h,[n,s],"float32",g)}else if(P().getBool("WEBGL_CONV_IM2COL"))f=rh({x:n,filter:s,convInfo:m,backend:e});else{let h=new Jp(m);f=e.runWebGLProgram(h,[n,s],"float32")}let d=J({inputs:{x:f},backend:e,attrs:{shape:m.outShape}});return e.disposeIntermediateTensorInfo(f),d}var Ik={kernelName:Xo,backendName:"webgl",kernelFunc:R4};var oh=class{constructor(t){this.variableNames=["x","dy"],this.outputShape=t.filterShape;let e=t.strideHeight,o=t.strideWidth,n=t.padInfo.top,s=t.padInfo.left,a=t.dataFormat==="channelsLast";this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int wR = coords.x;
        int wC = coords.y;
        int d1 = coords.z;
        int d2 = coords.w;

        // Convolve x(?, ?, d1) with dy(:, :, d2) to get dw(wR, wC, d1, d2).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;

        for (int b = 0; b < ${t.batchSize}; b++) {
          for (int yR = 0; yR < ${t.outHeight}; yR++) {
            int xR = wR + yR * ${e} - ${n};

            if (xR < 0 || xR >= ${t.inHeight}) {
              continue;
            }

            for (int yC = 0; yC < ${t.outWidth}; yC++) {
              int xC = wC + yC * ${o} - ${s};

              if (xC < 0 || xC >= ${t.inWidth}) {
                continue;
              }

              if (${a}) {
                float dyValue = getDy(b, yR, yC, d2);
                float xValue = getX(b, xR, xC, d1);
                dotProd += (xValue * dyValue);
              } else {
                float dyValue = getDy(b, d2, yR, yC);
                float xValue = getX(b, d1, xR, xC);
                dotProd += (xValue * dyValue);
              }

            }
          }
        }
        setOutput(dotProd);
      }
    `}},nh=class{constructor(t){this.variableNames=["dy","W"],this.outputShape=t.inShape;let e=t.filterHeight,o=t.filterWidth,n=t.strideHeight,s=t.strideWidth,a=t.dataFormat==="channelsLast",i=e-1-t.padInfo.top,p=o-1-t.padInfo.left,u=a?1:2,c=a?2:3,l=a?3:1;this.userCode=`
      const ivec2 pads = ivec2(${i}, ${p});

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d1 = coords[${l}];

        ivec2 dyCorner = ivec2(coords[${u}], coords[${c}]) - pads;
        int dyRCorner = dyCorner.x;
        int dyCCorner = dyCorner.y;

        // Convolve dy(?, ?, d2) with w(:, :, d1, d2) to compute dx(xR, xC, d1).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${e}; wR++) {
          float dyR = float(dyRCorner + wR) / ${n}.0;

          if (dyR < 0.0 || dyR >= ${t.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          int wRPerm = ${e} - 1 - wR;

          for (int wC = 0; wC < ${o}; wC++) {
            float dyC = float(dyCCorner + wC) / ${s}.0;

            if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            int wCPerm = ${o} - 1 - wC;

            for (int d2 = 0; d2 < ${t.outChannels}; d2++) {

              if (${a}) {
                float xValue = getDy(batch, idyR, idyC, d2);
                float wValue = getW(wRPerm, wCPerm, d1, d2);
                dotProd += xValue * wValue;
              } else {
                float xValue = getDy(batch, d2, idyR, idyC);
                float wValue = getW(wRPerm, wCPerm, d1, d2);
                dotProd += xValue * wValue;
              }

            }
          }
        }
        setOutput(dotProd);
      }
    `}},sh=class{constructor(t){this.variableNames=["x","dy"],this.outputShape=t.filterShape;let e=t.strideDepth,o=t.strideHeight,n=t.strideWidth,s=t.padInfo.front,a=t.padInfo.top,i=t.padInfo.left;this.userCode=`
      void main() {
        ivec5 coords = getOutputCoords();
        int wF = coords.x;
        int wR = coords.y;
        int wC = coords.z;
        int d1 = coords.w;
        int d2 = coords.u;

        float dotProd = 0.0;

        for (int b = 0; b < ${t.batchSize}; b++) {
          for (int yF = 0; yF < ${t.outDepth}; yF++) {
            int xF = wF + yF * ${e} - ${s};

            if (xF < 0 || xF >= ${t.inDepth}) {
              continue;
            }

            for (int yR = 0; yR < ${t.outHeight}; yR++) {
              int xR = wR + yR * ${o} - ${a};

              if (xR < 0 || xR >= ${t.inHeight}) {
                continue;
              }

              for (int yC = 0; yC < ${t.outWidth}; yC++) {
                int xC = wC + yC * ${n} - ${i};

                if (xC < 0 || xC >= ${t.inWidth}) {
                  continue;
                }

                float dyValue = getDy(b, yF, yR, yC, d2);
                float xValue = getX(b, xF, xR, xC, d1);
                dotProd += (xValue * dyValue);
              }
            }
          }
        }
        setOutput(dotProd);
      }
    `}},ah=class{constructor(t){this.variableNames=["dy","W"],this.outputShape=t.inShape;let e=t.filterDepth,o=t.filterHeight,n=t.filterWidth,s=t.strideDepth,a=t.strideHeight,i=t.strideWidth,p=e-1-t.padInfo.front,u=o-1-t.padInfo.top,c=n-1-t.padInfo.left;this.userCode=`
      const ivec3 pads = ivec3(${p}, ${u}, ${c});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int d1 = coords.u;


        ivec3 dyCorner = ivec3(coords.y, coords.z, coords.w) - pads;
        int dyFCorner = dyCorner.x;
        int dyRCorner = dyCorner.y;
        int dyCCorner = dyCorner.z;

        float dotProd = 0.0;
        for (int wF = 0; wF < ${e}; wF++) {
          float dyF = float(dyFCorner + wF) / ${s}.0;

          if (dyF < 0.0 || dyF >= ${t.outDepth}.0 || fract(dyF) > 0.0) {
            continue;
          }
          int idyF = int(dyF);

          int wFPerm = ${e} - 1 - wF;

          for (int wR = 0; wR < ${o}; wR++) {
            float dyR = float(dyRCorner + wR) / ${a}.0;

            if (dyR < 0.0 || dyR >= ${t.outHeight}.0 ||
              fract(dyR) > 0.0) {
              continue;
            }
            int idyR = int(dyR);

            int wRPerm = ${o} - 1 - wR;

            for (int wC = 0; wC < ${n}; wC++) {
              float dyC = float(dyCCorner + wC) / ${i}.0;

              if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                  fract(dyC) > 0.0) {
                continue;
              }
              int idyC = int(dyC);

              int wCPerm = ${n} - 1 - wC;

              for (int d2 = 0; d2 < ${t.outChannels}; d2++) {
                float xValue = getDy(batch, idyF, idyR, idyC, d2);
                float wValue = getW(wFPerm, wRPerm, wCPerm, d1, d2);
                dotProd += xValue * wValue;
              }
            }
          }
        }
        setOutput(dotProd);
      }
    `}};function D4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,dy:s}=t,{strides:a,pad:i,dataFormat:p,dimRoundingMode:u,filterShape:c}=o,l=v.convertConv2DDataFormat(p),m=v.computeConv2DInfo(n.shape,c,a,1,i,u,!1,l),f=new oh(m);return e.runWebGLProgram(f,[n,s],"float32")}var Ck={kernelName:Ci,backendName:"webgl",kernelFunc:D4};function F4(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,filter:s}=t,{inputShape:a,strides:i,pad:p,dataFormat:u,dimRoundingMode:c}=o,l=v.convertConv2DDataFormat(u),m=v.computeConv2DInfo(a,s.shape,i,1,p,c,!1,l),f=new nh(m);return e.runWebGLProgram(f,[n,s],"float32")}var Sk={kernelName:Yo,backendName:"webgl",kernelFunc:F4};function O4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:a,pad:i,dilations:p}=o,u=v.computeConv3DInfo(n.shape,s.shape,a,p,i),c=new Zd(u);return e.runWebGLProgram(c,[n,s],"float32")}var vk={kernelName:Si,backendName:"webgl",kernelFunc:O4};function P4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,dy:s}=t,{strides:a,pad:i,filterShape:p}=o,u=v.computeConv3DInfo(n.shape,p,a,1,i),c=new sh(u);return e.runWebGLProgram(c,[n,s],"float32")}var Tk={kernelName:Nc,backendName:"webgl",kernelFunc:P4};function M4(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,filter:s}=t,{pad:a,strides:i,inputShape:p}=o,u=v.computeConv3DInfo(p,s.shape,i,1,a),c=new ah(u);return e.runWebGLProgram(c,[n,s],"float32")}var Nk={kernelName:vi,backendName:"webgl",kernelFunc:M4};var L4=lo+`
  return cos(x);
`,B4=mt({opSnippet:L4}),kk={kernelName:"Cos",backendName:"webgl",kernelFunc:B4};var V4=`
  float e2x = exp(-x);
  return (e2x + 1.0 / e2x) / 2.0;
`,W4=mt({opSnippet:V4}),_k={kernelName:Qo,backendName:"webgl",kernelFunc:W4};var ih=class{constructor(t,e,o,n,s){this.variableNames=["Image","Boxes","BoxInd"],this.outputShape=[];let[a,i,p,u]=t,[c]=e,[l,m]=o;this.outputShape=[c,l,m,u];let f=n==="bilinear"?1:0,[d,h]=[`${i-1}.0`,`${p-1}.0`],[g,x,b]=l>1?[`${(i-1)/(l-1)}`,"(y2-y1) * height_ratio",`y1*${d} + float(y)*(height_scale)`]:["0.0","0.0",`0.5 * (y1+y2) * ${d}`],[w,I,N]=m>1?[`${(p-1)/(m-1)}`,"(x2-x1) * width_ratio",`x1*${h} + float(x)*(width_scale)`]:["0.0","0.0",`0.5 * (x1+x2) * ${h}`];this.userCode=`
      const float height_ratio = float(${g});
      const float width_ratio = float(${w});
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int y = coords[1];
        int x = coords[2];
        int d = coords[3];

        // get box vals
        float y1 = getBoxes(b,0);
        float x1 = getBoxes(b,1);
        float y2 = getBoxes(b,2);
        float x2 = getBoxes(b,3);

        // get image in batch index
        int bInd = round(getBoxInd(b));
        if(bInd < 0 || bInd >= ${a}) {
          return;
        }

        float height_scale = ${x};
        float width_scale = ${I};

        float in_y = ${b};
        if( in_y < 0.0 || in_y > ${d} ) {
          setOutput(float(${s}));
          return;
        }
        float in_x = ${N};
        if( in_x < 0.0 || in_x > ${h} ) {
          setOutput(float(${s}));
          return;
        }

        vec2 sourceFracIndexCR = vec2(in_x,in_y);
        if(${f} == 1) {
          // Compute the four integer indices.
          ivec2 sourceFloorCR = ivec2(sourceFracIndexCR);
          ivec2 sourceCeilCR = ivec2(ceil(sourceFracIndexCR));

          float topLeft = getImage(b, sourceFloorCR.y, sourceFloorCR.x, d);
          float bottomLeft = getImage(b, sourceCeilCR.y, sourceFloorCR.x, d);
          float topRight = getImage(b, sourceFloorCR.y, sourceCeilCR.x, d);
          float bottomRight = getImage(b, sourceCeilCR.y, sourceCeilCR.x, d);

          vec2 fracCR = sourceFracIndexCR - vec2(sourceFloorCR);

          float top = topLeft + (topRight - topLeft) * fracCR.x;
          float bottom = bottomLeft + (bottomRight - bottomLeft) * fracCR.x;
          float newValue = top + (bottom - top) * fracCR.y;
          setOutput(newValue);
        } else {
          // Compute the coordinators of nearest neighbor point.
          ivec2 sourceNearestCR = ivec2(floor(
            sourceFracIndexCR + vec2(0.5,0.5)));
          float newValue = getImage(b, sourceNearestCR.y, sourceNearestCR.x, d);
          setOutput(newValue);
        }
      }
    `}};var z4=r=>{let{inputs:t,backend:e,attrs:o}=r,{image:n,boxes:s,boxInd:a}=t,{cropSize:i,method:p,extrapolationValue:u}=o,c=new ih(n.shape,s.shape,i,p,u);return e.runWebGLProgram(c,[n,s,a],"float32")},Ek={kernelName:tn,backendName:"webgl",kernelFunc:z4};var Zu;(function(r){r.Prod="*",r.Sum="+"})(Zu||(Zu={}));var cm=class{constructor(t,e,o,n){this.op=t,this.outputShape=e,this.variableNames=["x"],this.customUniforms=[{name:"index",type:"float"}];let s=this.outputShape.length,a=this.op===Zu.Prod?"1.0":"0.0",i=o?a:`getX(${$k(s,"coords",this.op)})`,p=this.outputShape[this.outputShape.length-1],u="",c="";o?(u=n?`end != ${p-1}`:"end != 0",c=n?"end + 1":"end - 1"):(u=n?`end + pow2 < ${p}`:"end >= pow2",c=n?"end + pow2":"end - pow2"),this.userCode=`
      void main() {
        ${vt(s)} coords = getOutputCoords();
        int end = ${Ak(s,"coords",this.op)};
        float val = ${i};
        int pow2 = int(pow(2.0, index));
        if (${u}) {
          int idx = ${c};
          ${Ak(s,"coords",this.op)} = idx;
          val ${this.op}= getX(${$k(s,"coords",this.op)});
        }
        setOutput(val);
      }
    `}};function $k(r,t,e){if(r===1)return`${t}`;if(r===2)return`${t}.x, ${t}.y`;if(r===3)return`${t}.x, ${t}.y, ${t}.z`;if(r===4)return`${t}.x, ${t}.y, ${t}.z, ${t}.w`;throw new Error(`Cumulative ${e} for rank ${r} is not yet supported`)}function Ak(r,t,e){if(r===1)return`${t}`;if(r===2)return`${t}.y`;if(r===3)return`${t}.z`;if(r===4)return`${t}.w`;throw new Error(`Cumulative ${e} for rank ${r} is not yet supported`)}function uh(r,t,e,o,n,s){let a=t.shape.length,i=v.getAxesPermutation([o],a),p=t;i!=null&&(p=ue({inputs:{x:t},backend:e,attrs:{perm:i}}));let u=v.getInnerMostAxes(1,a)[0];if(u!==a-1)throw new Error(`WebGL cumprod shader expects an inner-most axis=${t.shape.length-1} but got axis=${o}`);let c=p.shape[u],l=we({inputs:{x:p},backend:e});for(let m=0;m<=Math.ceil(Math.log2(c))-1;m++){let f=new cm(r,p.shape,!1,s),d=[[m]],h=l;l=e.runWebGLProgram(f,[l],l.dtype,d),e.disposeIntermediateTensorInfo(h)}if(n){let m=new cm(r,p.shape,n,s),f=l;l=e.runWebGLProgram(m,[l],l.dtype),e.disposeIntermediateTensorInfo(f)}if(i!=null){let m=v.getUndoAxesPermutation(i),f=ue({inputs:{x:l},backend:e,attrs:{perm:m}});return e.disposeIntermediateTensorInfo(l),e.disposeIntermediateTensorInfo(p),f}return l}function G4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,exclusive:a,reverse:i}=o;return uh(Zu.Prod,n,e,s,a,i)}var Rk={kernelName:Zo,backendName:"webgl",kernelFunc:G4};function U4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,exclusive:a,reverse:i}=o;return uh(Zu.Sum,n,e,s,a,i)}var Dk={kernelName:Jo,backendName:"webgl",kernelFunc:U4};function H4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,weights:s}=t,{size:a,binaryOutput:i}=o;if(n.shape.length===1){let p=e.readSync(n.dataId),u=e.readSync(s.dataId),c=vd(p,u,s.dtype,s.shape,a);return e.makeTensorInfo([a],s.dtype,c)}else if(n.shape.length===2){let p=e.bufferSync(n),u=e.bufferSync(s),c=CN(p,u,a,i);return e.makeTensorInfo(c.shape,s.dtype,c.values)}throw new Error(`Error in denseBincount: input must be at most rank 2, but got rank${n.shape.length}.`)}var Fk={kernelName:Ti,backendName:"webgl",kernelFunc:H4};var ph=class{constructor(t,e,o){this.variableNames=["x"],this.outputShape=[],this.outputShape=t,this.blockSize=e,this.dataFormat=o,this.userCode=`
    void main() {
      ivec4 coords = getOutputCoords();
      int b = coords[0];
      int h = ${this.getHeightCoordString()};
      int w = ${this.getWidthCoordString()};
      int d = ${this.getDepthCoordString()};

      int in_h = h / ${e};
      int offset_h = imod(h, ${e});
      int in_w = w / ${e};
      int offset_w = imod(w, ${e});
      int offset_d = (offset_h * ${e} + offset_w) *
        ${this.getOutputDepthSize()};
      int in_d = d + offset_d;

      float result = ${this.getInputSamplingString()};
      setOutput(result);
    }
  `}getHeightCoordString(){return this.dataFormat==="NHWC"?"coords[1]":"coords[2]"}getWidthCoordString(){return this.dataFormat==="NHWC"?"coords[2]":"coords[3]"}getDepthCoordString(){return this.dataFormat==="NHWC"?"coords[3]":"coords[1]"}getOutputDepthSize(){return this.dataFormat==="NHWC"?this.outputShape[3]:this.outputShape[1]}getInputSamplingString(){return this.dataFormat==="NHWC"?"getX(b, in_h, in_w, in_d)":"getX(b, in_d, in_h, in_w)"}};function q4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{blockSize:s,dataFormat:a}=o,i=n.shape[0],p=a==="NHWC"?n.shape[1]:n.shape[2],u=a==="NHWC"?n.shape[2]:n.shape[3],c=a==="NHWC"?n.shape[3]:n.shape[1],l=p*s,m=u*s,f=c/(s*s),d=a==="NHWC"?[i,l,m,f]:[i,f,l,m],h=new ph(d,s,a);return e.runWebGLProgram(h,[n],n.dtype)}var Ok={kernelName:en,backendName:"webgl",kernelFunc:q4};var ec=class{constructor(t,e=!1,o=null,n=!1,s=!1){this.variableNames=["x","W"],this.customUniforms=[{name:"pads",type:"ivec2"},{name:"strides",type:"ivec2"},{name:"dilations",type:"ivec2"},{name:"inDims",type:"ivec2"}],this.outputShape=t.outShape,this.enableShapeUniforms=re(this.outputShape.length);let a=t.filterHeight,i=t.filterWidth,p=t.outChannels/t.inChannels,u="",c="";o&&(n?u=`float activation(float a) {
          float b = getPreluActivationWeightsAtOutCoords();
          ${o}
        }`:s?u=`float activation(float a) {
          float b = getLeakyreluAlphaAtOutCoords();
          ${o}
        }`:u=`
          float activation(float x) {
            ${o}
          }
        `,c="result = activation(result);");let l=e?"result += getBiasAtOutCoords();":"";e&&this.variableNames.push("bias"),n&&this.variableNames.push("preluActivationWeights"),s&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
      ${u}

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords.x;
        ivec2 xRCCorner = coords.yz * strides - pads;
        int d2 = coords.w;
        int d1 = d2 / ${p};
        int q = d2 - d1 * ${p};

        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        // Convolve x(?, ?, d1) with w(:, :, d1, q) to get y(yR, yC, d2).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        // TO DO(dsmilkov): Flatten the two for loops and vec4 the operations.
        for (int wR = 0; wR < ${a}; wR++) {
          int xR = xRCorner + wR * dilations[0];

          if (xR < 0 || xR >= inDims[0]) {
            continue;
          }

          for (int wC = 0; wC < ${i}; wC++) {
            int xC = xCCorner + wC * dilations[1];

            if (xC < 0 || xC >= inDims[1]) {
              continue;
            }

            float xVal = getX(batch, xR, xC, d1);
            float wVal = getW(wR, wC, d1, q);
            dotProd += xVal * wVal;
          }
        }

        float result = dotProd;
        ${l}
        ${c}
        setOutput(result);
      }
    `}};var rc=class{constructor(t,e=!1,o=null,n=!1,s=!1){this.variableNames=["x","W"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"pads",type:"ivec2"},{name:"strides",type:"ivec2"},{name:"dilations",type:"ivec2"},{name:"inDims",type:"ivec2"}],this.outputShape=t.outShape,this.enableShapeUniforms=re(this.outputShape.length);let a=t.outChannels/t.inChannels,i=t.padInfo.left,p=t.strideWidth,u=t.dilationWidth,c=t.filterHeight,l=t.filterWidth,m=l,f=`
      int xR; int xC; int xCOffset;
      vec4 wTexel; vec4 previous; vec4 final;`;for(let x=0;x<l;x++)f+=`
          vec4 xTexelC${x*2};
          int xTexelC${x*2}Ready;
          vec4 xTexelC${x*2+1};
          int xTexelC${x*2+1}Ready;
          vec4 xC${x};`;f+=`
    for (int r = 0; r < ${c}; r++) {
      `;for(let x=0;x<l;x++)f+=`
          xTexelC${x*2} = vec4(0.0);
          xTexelC${x*2}Ready = 0;
          xTexelC${x*2+1} = vec4(0.0);
          xTexelC${x*2+1}Ready = 0;
          xC${x} = vec4(0.0);`;f+=`
        xR = xRCorner + r * dilations[0];
        if (xR >=0 && xR < inDims[0]) {
      `;for(let x=0;x<(m+1)/2;x++){let b=x*2;if(f+=`
          xC = xCCorner + ${b*u};
          `,p===1){if(b<l&&(i%2===1?(f+=`
                xCOffset = xC + 1;
                if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${b}Ready == 0) {
                  xTexelC${b} = getX(batch, xR, xCOffset, d1);

                  // Need to manually clear unused channels in case
                  // we're reading from recycled texture.
                  if (xCOffset + 1 >= inDims[1]) {
                    xTexelC${b}.zw = vec2(0.0);
                  }
                  xTexelC${b}Ready = 1;
                }
              `,u===1&&b>0?f+=`
                xC${b} = vec4(xTexelC${b-2}.zw, xTexelC${b}.xy);
                `:f+=`
                  xCOffset = xC + 1 - 2;

                  if (xCOffset >= 0 && xCOffset < inDims[1]) {
                    previous = getX(batch, xR, xCOffset, d1);

                    // Need to manually clear unused channels in case
                    // we're reading from recycled texture.
                    if (xCOffset + 1 >= inDims[1]) {
                      previous.zw = vec2(0.0);
                    }

                    xC${b} = vec4(previous.zw, xTexelC${b}.xy);
                  } else {
                    xC${b} = vec4(0.0, 0.0, xTexelC${b}.xy);
                  }
                  `):f+=`
                if (xC >= 0 && xC < inDims[1] && xTexelC${b}Ready == 0) {
                  xTexelC${b} = getX(batch, xR, xC, d1);
                  if (xC + 1 >= inDims[1]) {
                    xTexelC${b}.zw = vec2(0.0);
                  }
                  xTexelC${b}Ready = 1;
                }

                xC${b} = xTexelC${b};
                `,b+1<l)){let w=i%2===0?y.nearestLargerEven(u):u;u%2===0&&i%2===1||u%2!==0&&i%2!==1?(f+=`
                  xCOffset = xC + imod(pads[1], 2) + ${w};

                  if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${b+1}Ready == 0) {
                    xTexelC${b+1} = getX(batch, xR, xCOffset, d1);

                    // Need to manually clear unused channels in case
                    // we're reading from recycled texture.
                    if (xCOffset + 1 >= inDims[1]) {
                      xTexelC${b+1}.zw = vec2(0.0);
                    }
                    xTexelC${b+1}Ready = 1;
                  }
                  `,u>1?f+=`
                    xCOffset -= 2;
                    if (xCOffset >= 0 && xCOffset < inDims[1]) {
                     previous = getX(batch, xR, xCOffset, d1);
                     xC${b+1} = vec4(previous.zw, xTexelC${b+1}.xy);
                    } else {
                     xC${b+1} = vec4(0.0, 0.0, xTexelC${b+1}.xy);
                    }
                    `:f+=`
                    xC${b+1} = vec4(xTexelC${b}.zw, xTexelC${b+1}.xy);
                    `):w===1?f+=`
                    xC${b+1} = xTexelC${b};
                    `:f+=`
                    xCOffset = xC + ${w};

                    if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${b+1}Ready == 0) {
                      xTexelC${b+1} = getX(batch, xR, xCOffset, d1);
                      if (xCOffset + 1 >= inDims[1]) {
                        xTexelC${b+1}.zw = vec2(0.0);
                      }
                      xTexelC${b+1}Ready = 1;
                    }

                    xC${b+1} = xTexelC${b+1};
                    `}}else b<l&&(i%2===1?(f+=`
                xCOffset = xC + 1 - strides[1];
                if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${b}Ready == 0) {
                  xTexelC${b} = getX(batch, xR, xCOffset, d1);
                  // Need to manually clear unused channels in case
                  // we're reading from recycled texture.
                  if (xCOffset + 1 >= inDims[1]) {
                    xTexelC${b}.zw = vec2(0.0);
                  }
                  xTexelC${b}Ready = 1;
                }

                if(xC + 1 >= 0 && xC + 1 < inDims[1] && xTexelC${b+1}Ready == 0) {
                  xTexelC${b+1} = getX(batch, xR, xC + 1, d1);
                  // Need to manually clear unused channels in case
                  // we're reading from recycled texture.
                  if (xC + 2 >= inDims[1]) {
                    xTexelC${b+1}.zw = vec2(0.0);
                  }
                  xTexelC${b+1}Ready = 1;
                }

                xC${b} = vec4(xTexelC${b}.zw, xTexelC${b+1}.zw);
              `,b+1<l&&(f+=`
                  final = vec4(0.0);
                  xCOffset = xC + 1 + strides[1];
                  if(xCOffset >= 0 && xCOffset < inDims[1]) {
                    final = getX(batch, xR, xCOffset, d1);
                  }
                  xC${b+1} = vec4(xTexelC${b+1}.xy, final.xy);
                `)):(f+=`
                if(xC >= 0 && xC < inDims[1] && xTexelC${b}Ready == 0) {
                  xTexelC${b} = getX(batch, xR, xC, d1);
                  if (xC + 1 >= inDims[1]) {
                    xTexelC${b}.zw = vec2(0.0);
                  }
                  xTexelC${b}Ready = 1;
                }

                xCOffset = xC + strides[1];
                if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${b+1}Ready == 0) {
                  xTexelC${b+1} = getX(batch, xR, xCOffset, d1);
                  if (xCOffset + 1 >= inDims[1]) {
                    xTexelC${b+1}.zw = vec2(0.);
                  }
                  xTexelC${b+1}Ready = 1;
                }

                xC${b} = vec4(
                  xTexelC${b}.xy, xTexelC${b+1}.xy);
              `,b+1<l&&(f+=`
                  xC${b+1} = vec4(xTexelC${b}.zw, xTexelC${b+1}.zw);
                `)));b<l&&(f+=`
            wTexel = getW(r, ${b}, d1, q);
            dotProd += xC${b} * vec4(wTexel.xz, wTexel.xz);
          `,b+1<l&&(f+=`
              wTexel = getW(r, ${b+1}, d1, q);
              dotProd += xC${b+1} * vec4(wTexel.xz, wTexel.xz);
            `))}f+=`
    }
  `,f+=`
      }
    `;let d="",h="";o&&(n?d=`vec4 activation(vec4 a) {
          vec4 b = getPreluActivationWeightsAtOutCoords();
          ${o}
        }`:s?d=`vec4 activation(vec4 a) {
          vec4 b = getLeakyreluAlphaAtOutCoords();
          ${o}
        }`:d=`vec4 activation(vec4 x) {
          ${o}
        }`,h="result = activation(result);");let g=e?"result += getBiasAtOutCoords();":"";e&&this.variableNames.push("bias"),n&&this.variableNames.push("preluActivationWeights"),s&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
      ${d}

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords.x;
        ivec2 xRCCorner = coords.yz * strides - pads;
        int d2 = coords.w;
        int d1 = d2 / ${a};
        int q = d2 - d1 * ${a};
        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        //intialize dotProd with a small epsilon seems to reduce GPU accuracy loss.
        vec4 dotProd = vec4(0.000000000000001);

        ${f}

        vec4 result = dotProd - vec4(0.000000000000001);
        ${g}
        ${h}
        setOutput(result);
      }
    `}};function K4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:a,pad:i,dilations:p,dimRoundingMode:u}=o,c=p;c==null&&(c=[1,1]),y.assert(v.eitherStridesOrDilationsAreOne(a,c),()=>`Error in depthwiseConv2d: Either strides or dilations must be 1. Got strides ${a} and dilations '${c}'`);let l=v.computeConv2DInfo(n.shape,s.shape,a,c,i,u,!0),m;P().getBool("WEBGL_PACK_DEPTHWISECONV")&&l.strideWidth<=2&&l.outChannels/l.inChannels===1?m=new rc(l):m=new ec(l);let f=[[l.padInfo.top,l.padInfo.left],[l.strideHeight,l.strideWidth],[l.dilationHeight,l.dilationWidth],[l.inHeight,l.inWidth]];return e.runWebGLProgram(m,[n,s],"float32",f)}var Pk={kernelName:rn,backendName:"webgl",kernelFunc:K4};var ch=class{constructor(t){this.variableNames=["x","dy"],this.outputShape=t.filterShape;let e=t.strideHeight,o=t.strideWidth,n=t.padInfo.top,s=t.padInfo.left,a=t.outChannels/t.inChannels;this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int wR = coords.x;
        int wC = coords.y;
        int d1 = coords.z;
        int dm = coords.w;
        int d2 = d1 * ${a} + dm;

        float dotProd = 0.0;

        // TO DO: Vec4 over the batch size
        for (int b = 0; b < ${t.batchSize}; b++) {
          for (int yR = 0; yR < ${t.outHeight}; yR++) {
            int xR = wR + yR * ${e} - ${n};

            if (xR < 0 || xR >= ${t.inHeight}) {
              continue;
            }

            for (int yC = 0; yC < ${t.outWidth}; yC++) {
              int xC = wC + yC * ${o} - ${s};

              if (xC < 0 || xC >= ${t.inWidth}) {
                continue;
              }

              float dyValue = getDy(b, yR, yC, d2);
              float xValue = getX(b, xR, xC, d1);
              dotProd += (xValue * dyValue);
            }
          }
        }
        setOutput(dotProd);
      }
    `}},lh=class{constructor(t){this.variableNames=["dy","W"],this.outputShape=t.inShape;let e=t.filterHeight,o=t.filterWidth,n=t.strideHeight,s=t.strideWidth,a=e-1-t.padInfo.top,i=o-1-t.padInfo.left,p=t.outChannels/t.inChannels;this.userCode=`
      const ivec2 pads = ivec2(${a}, ${i});

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d1 = coords[3];
        ivec2 dyCorner = coords.yz - pads;
        int dyRCorner = dyCorner.x;
        int dyCCorner = dyCorner.y;

        float dotProd = 0.0;

        for (int wR = 0; wR < ${e}; wR++) {
          float dyR = float(dyRCorner + wR) / ${n}.0;

          if (dyR < 0.0 || dyR >= ${t.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          int wRPerm = ${e} - 1 - wR;

          for (int wC = 0; wC < ${o}; wC++) {
            float dyC = float(dyCCorner + wC) / ${s}.0;

            if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            int wCPerm = ${o} - 1 - wC;

            // TO DO: Vec4 over the channelMul
            for (int dm = 0; dm < ${p}; dm++) {
              int d2 = d1 * ${p} + dm;
              float xValue = getDy(batch, idyR, idyC, d2);
              float wValue = getW(wRPerm, wCPerm, d1, dm);
              dotProd += xValue * wValue;
            }
          }
        }
        setOutput(dotProd);
      }
    `}};function j4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,dy:s}=t,{strides:a,dilations:i,pad:p,dimRoundingMode:u,filterShape:c}=o,l=v.computeConv2DInfo(n.shape,c,a,i,p,u,!0),m=new ch(l);return e.runWebGLProgram(m,[n,s],"float32")}var Mk={kernelName:Ni,backendName:"webgl",kernelFunc:j4};function X4(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,filter:s}=t,{strides:a,dilations:i,pad:p,dimRoundingMode:u,inputShape:c}=o,l=v.computeConv2DInfo(c,s.shape,a,i,p,u,!0),m=new lh(l);return e.runWebGLProgram(m,[n,s],"float32")}var Lk={kernelName:ki,backendName:"webgl",kernelFunc:X4};var mh=class{constructor(t){this.variableNames=["X"],this.outputShape=[t,t],this.userCode=`
      void main() {
          ivec2 coords = getOutputCoords();
          float val = coords[0] == coords[1] ? getX(coords[0]) : 0.0;
          setOutput(val);
      }
    `}};function Y4(r){let{inputs:t,backend:e}=r,{x:o}=t,n=[...o.shape,...o.shape],s=y.sizeFromShape(o.shape),a=J({inputs:{x:o},backend:e,attrs:{shape:[s]}}),i=new mh(s),p=e.runWebGLProgram(i,[a],a.dtype),u=J({inputs:{x:p},backend:e,attrs:{shape:n}});return e.disposeIntermediateTensorInfo(a),e.disposeIntermediateTensorInfo(p),u}var Bk={kernelName:_i,backendName:"webgl",kernelFunc:Y4};var fh=class{constructor(t){this.variableNames=["x","W"],this.outputShape=t.outShape;let{inHeight:e,inWidth:o,padInfo:n,strideHeight:s,strideWidth:a,filterHeight:i,filterWidth:p,dilationHeight:u,dilationWidth:c}=t,{top:l,left:m}=n;this.userCode=`
      const ivec2 strides = ivec2(${s}, ${a});
      const ivec2 pads = ivec2(${l}, ${m});
      const float neg_infinity = -3.4e38;

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords.x;
        int d1 = coords.w;
        ivec2 outTopLeftCorner =
            coords.yz * strides - pads;
        int hBeg = outTopLeftCorner.x;
        int wBeg = outTopLeftCorner.y;

        float curVal = neg_infinity;
        for (int h = 0; h < ${i}; h++) {
          int hIn = hBeg + h * ${u};

          if (hIn >= 0 && hIn < ${e}) {
            for (int w = 0; w < ${p}; w++) {
              int wIn = wBeg + w * ${c};

              if (wIn >= 0 && wIn < ${o}) {
                float xVal = getX(batch, hIn, wIn, d1);
                float wVal = getW(h, w, d1);

                float val = xVal + wVal;
                if (val > curVal) {
                  curVal = val;
                }
              }
            }
          }
        }

        float result = curVal;
        setOutput(result);
      }
    `}};function Q4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:a,pad:i,dilations:p}=o,u=v.computeDilation2DInfo(n.shape,s.shape,a,i,"NHWC",p),c,l=new fh(u);c=e.runWebGLProgram(l,[n,s],"float32");let m=J({inputs:{x:c},backend:e,attrs:{shape:u.outShape}});return e.disposeIntermediateTensorInfo(c),m}var Vk={kernelName:Ei,backendName:"webgl",kernelFunc:Q4};function Z4(r){let{inputs:t,backend:e,attrs:o}=r,{equation:n}=o,s=t,{allDims:a,summedDims:i,idDims:p}=v.decodeEinsumEquation(n,s.length);v.checkEinsumDimSizes(a.length,p,s);let{path:u,steps:c}=v.getEinsumComputePath(i,p),l=c.length,m=null,f=a.length,d=[];for(let h=0;h<l;++h){for(let g of c[h]){let{permutationIndices:x,expandDims:b}=v.getEinsumPermutation(f,p[g]),w;v.isIdentityPermutation(x)?w=s[g]:(w=ue({inputs:{x:s[g]},backend:e,attrs:{perm:x}}),d.push(w));let I=w.shape.slice();for(let N=0;N<b.length;++N)I.splice(b[N],0,1);y.arraysEqual(w.shape,I)||(w=J({inputs:{x:w},backend:e,attrs:{shape:I}}),d.push(w)),m===null?m=w:(m=um({inputs:{a:w,b:m},backend:e}),d.push(m))}h<l-1&&(u[h]>=0&&(m=Xu({inputs:{x:m},backend:e,attrs:{axis:u[h]-(a.length-f),keepDims:!1}}),d.push(m)),f--)}for(let h of d)h!==m&&e.disposeIntermediateTensorInfo(h);return m}var Wk={kernelName:$i,backendName:"webgl",kernelFunc:Z4};var J4="return (x >= 0.0) ? x : (exp(x) - 1.0);",tH=`
  vec4 result;

  result.r = (x.r >= 0.0) ? x.r : (exp(x.r) - 1.0);
  result.g = (x.g >= 0.0) ? x.g : (exp(x.g) - 1.0);
  result.b = (x.b >= 0.0) ? x.b : (exp(x.b) - 1.0);
  result.a = (x.a >= 0.0) ? x.a : (exp(x.a) - 1.0);

  return result;
`,eH=mt({opSnippet:J4,packedOpSnippet:tH}),zk={kernelName:"Elu",backendName:"webgl",kernelFunc:eH};var rH="return (b >= 1.0) ? a : a * (b + 1.0);",oH=`
  vec4 bGTEZero = vec4(greaterThanEqual(b, vec4(0.)));
  return (bGTEZero * a) + ((vec4(1.0) - bGTEZero) * (a * (b + vec4(1.0))));
`,nH=r=>{let{inputs:t,backend:e}=r,{dy:o,y:n}=t,s=P().getBool("WEBGL_PACK_BINARY_OPERATIONS")?new co(oH,o.shape,n.shape):new Hr(rH,o.shape,n.shape);return e.runWebGLProgram(s,[o,n],o.dtype)},Gk={kernelName:kc,backendName:"webgl",kernelFunc:nH};var sH=`
  return vec4(equal(a, b));
`,aH="return float(a == b);",iH=Yt({opSnippet:aH,packedOpSnippet:sH,dtype:"bool",cpuKernelImpl:NN}),Uk={kernelName:nn,backendName:"webgl",kernelFunc:iH};var uH=`
  // Error function is calculated approximately with elementary function.
  // See "Handbook of Mathematical Functions with Formulas,
  // Graphs, and Mathematical Tables", Abramowitz and Stegun.
  float p = ${v.ERF_P};
  float a1 = ${v.ERF_A1};
  float a2 = ${v.ERF_A2};
  float a3 = ${v.ERF_A3};
  float a4 = ${v.ERF_A4};
  float a5 = ${v.ERF_A5};

  float sign = sign(x);
  x = abs(x);
  float t = 1.0 / (1.0 + p * x);
  return sign * (1.0 - (((((a5*t + a4)*t) + a3)*t + a2)*t + a1)*t*exp(-x*x));
`,pH=mt({opSnippet:uH}),Hk={kernelName:"Erf",backendName:"webgl",kernelFunc:pH};var cH=lo+`
  return exp(x);
`,lH=`
  vec4 result = exp(x);
  bvec4 isNaN = isnan(x);
  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,gI=mt({opSnippet:cH,packedOpSnippet:lH,cpuKernelImpl:kN,dtype:"float32"}),qk={kernelName:"Exp",backendName:"webgl",kernelFunc:gI};function dh(r){let{inputs:t,attrs:e,backend:o}=r,{dim:n}=e,{input:s}=t,a=s.shape.length,i=s.shape.slice(),p=n;return n<0&&(y.assert(-(a+1)<=n,()=>`Axis must be in the interval [${-(a+1)}, ${a}]`),p=a+n+1),i.splice(p,0,1),J({inputs:{x:s},backend:o,attrs:{shape:i}})}var Kk={kernelName:$s,backendName:"webgl",kernelFunc:dh};var jk="return exp(x) - 1.0;",mH=mt({opSnippet:jk,packedOpSnippet:jk,cpuKernelImpl:_N}),Xk={kernelName:Fa,backendName:"webgl",kernelFunc:mH};var lm=class{constructor(t,e,o){this.variableNames=["real","imag"];let n=e[1];this.outputShape=e;let s=o?`2.0 * ${Math.PI}`:`-2.0 * ${Math.PI}`,a=o?`${n}.0`:"1.0",i;if(t==="real")i="return real * expR - imag * expI;";else if(t==="imag")i="return real * expI + imag * expR;";else throw new Error(`FFT component must be either "real" or "imag", got ${t}.`);this.userCode=`
      const float exponentMultiplier = ${s};

      float unaryOpComplex(float real, float expR, float imag, float expI) {
        ${i}
      }

      float mulMatDFT(int batch, int index) {
        float indexRatio = float(index) / float(${n});
        float exponentMultiplierTimesIndexRatio =
            exponentMultiplier * indexRatio;

        float result = 0.0;

        for (int i = 0; i < ${n}; i++) {
          // x = (-2|2 * PI / N) * index * i;
          float x = exponentMultiplierTimesIndexRatio * float(i);
          float expR = cos(x);
          float expI = sin(x);
          float real = getReal(batch, i);
          float imag = getImag(batch, i);

          result +=
              unaryOpComplex(real, expR, imag, expI) / ${a};
        }

        return result;
      }

      void main() {
        ivec2 coords = getOutputCoords();
        setOutput(mulMatDFT(coords[0], coords[1]));
      }
    `}};function hh(r,t,e){let o=e.texData.get(r.dataId),n=y.sizeFromShape(r.shape),s=r.shape[r.shape.length-1],a=n/s,i=J({inputs:{x:r},backend:e,attrs:{shape:[a,s]}}),p=i.shape,u=new lm("real",p,t),c=new lm("imag",p,t),l=[{dataId:o.complexTensorInfos.real.dataId,dtype:o.complexTensorInfos.real.dtype,shape:p},{dataId:o.complexTensorInfos.imag.dataId,dtype:o.complexTensorInfos.imag.dtype,shape:p}],m=e.runWebGLProgram(u,l,"float32"),f=e.runWebGLProgram(c,l,"float32"),d=br({inputs:{real:m,imag:f},backend:e});e.disposeIntermediateTensorInfo(m),e.disposeIntermediateTensorInfo(f);let h=J({inputs:{x:d},backend:e,attrs:{shape:r.shape}});return e.disposeIntermediateTensorInfo(i),e.disposeIntermediateTensorInfo(d),h}function fH(r){let{inputs:t,backend:e}=r,{input:o}=t;return hh(o,!1,e)}var Yk={kernelName:"FFT",backendName:"webgl",kernelFunc:fH};var gh=class{constructor(t,e){this.outputShape=[],this.customUniforms=[{name:"value",type:"float"}],this.variableNames=["x"],this.outputShape=t,this.userCode=`
      void main() {
        // Input can be obtained from uniform value.
        setOutput(value);
      }
    `}};function wa(r){let{backend:t,attrs:e}=r,{shape:o,value:n}=e,{dtype:s}=e;if(s=s||y.inferDtype(n),s==="string"){let a=y.getArrayFromDType(s,y.sizeFromShape(o));return a.fill(n),t.makeTensorInfo(o,s,a)}else{let a=new gh(o,n),i=[[n]];return t.runWebGLProgram(a,[],s,i)}}var Qk={kernelName:As,backendName:"webgl",kernelFunc:wa};var xh=class{constructor(t){this.variableNames=["Image"],this.outputShape=[];let e=t[2];this.outputShape=t,this.userCode=`
        void main() {
          ivec4 coords = getOutputCoords();
          int x = coords[2];

          int coordX = ${e} - x - 1;
          float outputValue;
          if(coordX >= 0 && coordX < ${e}) {
            outputValue = getImage(coords[0], coords[1], coordX, coords[3]);
          } else {
            outputValue = getImage(coords[0], coords[1], coords[2], coords[3]);
          }
          setOutput(outputValue);
        }
    `}};var Zk={kernelName:sn,backendName:"webgl",kernelFunc:({inputs:r,backend:t})=>{let{image:e}=r,o=t,n=new xh(e.shape);return o.runWebGLProgram(n,[e],e.dtype)}};var Jk="return floor(x);",dH=mt({opSnippet:Jk,packedOpSnippet:Jk,cpuKernelImpl:EN}),t_={kernelName:an,backendName:"webgl",kernelFunc:dH};var hH=`
  float s = sign(a) * sign(b);
  int ia = round(a);
  int ib = round(b);
  if (ib != 0) {
    // Windows (D3D) wants guaranteed non-zero int division at compile-time.
    return float(idiv(ia, ib, s));
  } else {
    return NAN;
  }
`,gH=`
  ivec4 ia = round(a);
  ivec4 ib = round(b);
  bvec4 cond = notEqual(ib, ivec4(0));
  ivec4 result = ivec4(0);
  vec4 s = sign(a) * sign(b);

  // Windows (D3D) wants guaranteed non-zero int division at compile-time.
  if (cond[0]) {
    result[0] = idiv(ia[0], ib[0], s[0]);
  }
  if (cond[1]) {
    result[1] = idiv(ia[1], ib[1], s[1]);
  }
  if (cond[2]) {
    result[2] = idiv(ia[2], ib[2], s[2]);
  }
  if (cond[3]) {
    result[3] = idiv(ia[3], ib[3], s[3]);
  }
  return vec4(result);
`,xH=Yt({opSnippet:hH,packedOpSnippet:gH,dtype:"int32"}),e_={kernelName:un,backendName:"webgl",kernelFunc:xH};var yh=class{constructor(t){this.variableNames=["A"];let e=ce(),[o,n]=t;this.outputShape=t,this.userCode=`
      void main() {
        ivec3 coords = getOutputCoords();
        int texR = coords[0];
        int texC = coords[1];
        int depth = coords[2];
        vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${n}.0, ${o}.0);

        vec4 values = ${e.texture2D}(A, uv);
        float value;
        if (depth == 0) {
          value = values.r;
        } else if (depth == 1) {
          value = values.g;
        } else if (depth == 2) {
          value = values.b;
        } else if (depth == 3) {
          value = values.a;
        }

        setOutput(floor(value * 255.0 + 0.5));
      }
    `}};var bh=class{constructor(t){this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0;let e=ce(),[o,n]=t;this.outputShape=t,this.userCode=`
      void main() {
        ivec3 coords = getOutputCoords();
        int texR = coords[0];
        int texC = coords[1];
        int depth = coords[2];

        vec4 result = vec4(0.);

        for(int row=0; row<=1; row++) {
          for(int col=0; col<=1; col++) {
            texC = coords[1] + row;
            depth = coords[2] + col;

            vec2 uv = (vec2(texC, texR) + halfCR) /
                       vec2(${n}.0, ${o}.0);
            vec4 values = ${e.texture2D}(A, uv);
            float value;
            if (depth == 0) {
              value = values.r;
            } else if (depth == 1) {
              value = values.g;
            } else if (depth == 2) {
              value = values.b;
            } else if (depth == 3) {
              value = values.a;
            }

            result[row * 2 + col] = floor(value * 255.0 + 0.5);
          }
        }

        ${e.output} = result;
      }
    `}};var r_={kernelName:yp,backendName:"webgl",kernelFunc:yH},oc,xI=P().getBool("CANVAS2D_WILL_READ_FREQUENTLY_FOR_GPU");function yH(r){let{inputs:t,backend:e,attrs:o}=r,{pixels:n}=t,{numChannels:s}=o,a=typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement,i=typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement,[p,u]=a?[n.videoWidth,n.videoHeight]:[n.width,n.height],c=[u,p],l=[u,p,s];if(i||a){let h=P().getBool("CANVAS2D_WILL_READ_FREQUENTLY_FOR_GPU");(oc==null||h!==xI)&&(xI=h,oc=document.createElement("canvas").getContext("2d",{willReadFrequently:xI})),oc.canvas.width=p,oc.canvas.height=u,oc.drawImage(n,0,0,p,u),n=oc.canvas}let m=e.makeTensorInfo(c,"int32");e.texData.get(m.dataId).usage=Qe.PIXELS,e.gpgpu.uploadPixelDataToTexture(e.getTexture(m.dataId),n);let f=P().getBool("WEBGL_PACK")?new bh(l):new yh(l),d=e.runWebGLProgram(f,[m],"int32");return e.disposeData(m.dataId),d}function bH(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s,bias:a,preluActivationWeights:i}=t,{strides:p,pad:u,dataFormat:c,dilations:l,dimRoundingMode:m,activation:f,leakyreluAlpha:d}=o,h=v.convertConv2DDataFormat(c),g=v.computeConv2DInfo(n.shape,s.shape,p,l,u,m,!1,h),x,b=[],w=a!=null,I=i!=null,N=f==="leakyrelu",E=()=>{let A=[n,s],F=(O,M)=>{if(M==="NCHW"&&O.shape.length===1&&O.shape[0]!==1){let L=J({inputs:{x:O},backend:e,attrs:{shape:[O.shape[0],1,1]}});return b.push(L),L}return O};if(w&&A.push(F(a,c)),I&&A.push(F(i,c)),N){let O=e.makeTensorInfo([],"float32",y.createScalarValue(d,"float32"));A.push(O),b.push(O)}return A};if(g.filterHeight===1&&g.filterWidth===1&&g.dilationHeight===1&&g.dilationWidth===1&&g.strideHeight===1&&g.strideWidth===1&&(g.padInfo.type==="SAME"||g.padInfo.type==="VALID"))x=eh({x:n,filter:s,convInfo:g,backend:e,bias:a,activation:f,preluActivationWeights:i,leakyreluAlpha:d});else if(g.strideWidth<=2&&h==="channelsLast"&&P().getBool("WEBGL_EXP_CONV")){let A=f?ya(f,!0):null,F=new tc(g,w,A,I,N),O=[[g.padInfo.top,g.padInfo.left],[g.strideHeight,g.strideWidth],[g.dilationHeight,g.dilationWidth],[g.inHeight,g.inWidth]],M=E();x=e.runWebGLProgram(F,M,"float32",O)}else if(P().getBool("WEBGL_CONV_IM2COL"))x=rh({x:n,filter:s,convInfo:g,backend:e,bias:a,activation:f,preluActivationWeights:i,leakyreluAlpha:d});else{let A=f?ya(f,!1):null,F=new Jp(g,w,A,I,N),O=E();x=e.runWebGLProgram(F,O,"float32")}let $=J({inputs:{x},backend:e,attrs:{shape:g.outShape}});return b.push(x),b.forEach(A=>e.disposeIntermediateTensorInfo(A)),$}var o_={kernelName:vo,backendName:"webgl",kernelFunc:bH};function wH(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s,bias:a,preluActivationWeights:i}=t,{strides:p,pad:u,dilations:c,dimRoundingMode:l,activation:m,leakyreluAlpha:f}=o,d=[],h=c;h==null&&(h=[1,1]),y.assert(v.eitherStridesOrDilationsAreOne(p,h),()=>`Error in depthwiseConv2d: Either strides or dilations must be 1. Got strides ${p} and dilations '${h}'`);let g=v.computeConv2DInfo(n.shape,s.shape,p,h,u,l,!0),x=P().getBool("WEBGL_PACK_DEPTHWISECONV")&&g.strideWidth<=2&&g.outChannels/g.inChannels===1,b=m?ya(m,x):null,w=[n,s],I=a!=null,N=i!=null,E=m==="leakyrelu";if(I&&w.push(a),N&&w.push(i),E){let O=e.makeTensorInfo([],"float32",y.createScalarValue(f,"float32"));w.push(O),d.push(O)}let $;x?$=new rc(g,I,b,N,E):$=new ec(g,I,b,N,E);let A=[[g.padInfo.top,g.padInfo.left],[g.strideHeight,g.strideWidth],[g.dilationHeight,g.dilationWidth],[g.inHeight,g.inWidth]],F=e.runWebGLProgram($,w,"float32",A);return d.forEach(O=>e.disposeIntermediateTensorInfo(O)),F}var n_={kernelName:To,backendName:"webgl",kernelFunc:wH};var wh=class{constructor(t,e,o,n){this.sliceDim=t,this.strides=e,this.paramsShape=n,this.variableNames=["x","indices"],this.outputShape=o;let s=vt(o.length),a=`
    int index;`;for(let i=0;i<this.sliceDim;i++)a+=`
          index = round(getIndices(coords[0], ${i}));
          out_of_bounds = out_of_bounds || index < 0;
          out_of_bounds = out_of_bounds || index >= ${this.paramsShape[i]};
          flattenIndex += index * ${this.strides[i]};`;this.userCode=`
         void main() {
          ${s} coords = getOutputCoords();
          int flattenIndex = 0;
          bool out_of_bounds = false;

          ${a}

          setOutput(out_of_bounds ? 0.0 : getX(flattenIndex, coords[1]));
        }
      `}};function IH(r){let{inputs:t,backend:e}=r,{params:o,indices:n}=t,s=n.shape,a=s[s.length-1],i=y.sizeFromShape(o.shape),[p,u,c,l]=v.prepareAndValidate(o,n),m=J({inputs:{x:n},backend:e,attrs:{shape:[u,a]}}),f=J({inputs:{x:o},backend:e,attrs:{shape:[y.sizeFromShape(o.shape)/c,c]}});if(e.shouldExecuteOnCPU([o,n])||o.dtype==="string"){let x=e.readSync(n.dataId),b=e.bufferSync(o),w=$N(x,b,o.dtype,u,a,c,l,o.shape,i);return e.makeTensorInfo(p,o.dtype,w.values)}let d=new wh(a,l,[u,c],o.shape),h=e.runWebGLProgram(d,[f,m],f.dtype),g=J({inputs:{x:h},backend:e,attrs:{shape:p}});return e.disposeIntermediateTensorInfo(m),e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(h),g}var s_={kernelName:cn,backendName:"webgl",kernelFunc:IH};var Ih=class{constructor(t,e){this.variableNames=["A","indices"],this.outputShape=e,this.rank=e.length;let o=vt(this.rank),n=CH(t,2);this.userCode=`
      void main() {
        ${o} resRC = getOutputCoords();
        int index = int(getIndices(resRC.x, resRC.z));
        float inBounds = (index >= 0) && (index < ${t[2]}) ? 1.0 : 0.0;
        setOutput(inBounds * getA(${n}));
      }
    `}};function CH(r,t){let e=["resRC.x","resRC.y","resRC.z","resRC.w"],o=[];for(let n=0;n<r.length;n++)n===2?o.push("index"):o.push(`${e[n]}`);return o.join()}function yI(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,indices:s}=t,{axis:a,batchDims:i}=o,p=y.parseAxisParam(a,n.shape)[0];if(P().get("DEBUG")){let b=e.readSync(s.dataId),w=n.shape[p];for(let I=0;I<b.length;++I){let N=b[I];y.assert(N<=w-1&&N>=0,()=>`GatherV2: the index value ${N} is not in [0, ${w-1}]`)}}let u=v.segment_util.collectGatherOpShapeInfo(n,s,p,i),c=y.sizeFromShape(s.shape),l=[],m=J({inputs:{x:n},backend:e,attrs:{shape:[u.batchSize,u.outerSize,u.dimSize,u.sliceSize]}}),f=J({inputs:{x:s},backend:e,attrs:{shape:[u.batchSize,c/u.batchSize]}});l.push(m),l.push(f);let d=[u.batchSize,u.outerSize,c/u.batchSize,u.sliceSize];if(e.shouldExecuteOnCPU([n,s])||n.dtype==="string"){let b=e.bufferSync(f),w=e.bufferSync(m),I=AN(w,b,d);return l.forEach(N=>e.disposeIntermediateTensorInfo(N)),e.makeTensorInfo(u.outputShape,I.dtype,I.values)}let h=new Ih(m.shape,d),g=e.runWebGLProgram(h,[m,f],m.dtype);l.push(g);let x=J({inputs:{x:g},backend:e,attrs:{shape:u.outputShape}});return l.forEach(b=>e.disposeIntermediateTensorInfo(b)),x}var a_={kernelName:Rs,backendName:"webgl",kernelFunc:yI};var SH="return float(a > b);",vH=`
  return vec4(greaterThan(a, b));
`,TH=Yt({opSnippet:SH,packedOpSnippet:vH,cpuKernelImpl:RN,dtype:"bool"}),i_={kernelName:ln,backendName:"webgl",kernelFunc:TH};var NH="return float(a >= b);",kH=`
  return vec4(greaterThanEqual(a, b));
`,_H=Yt({opSnippet:NH,packedOpSnippet:kH,dtype:"bool",cpuKernelImpl:DN}),u_={kernelName:mn,backendName:"webgl",kernelFunc:_H};function EH(r){let{inputs:t,backend:e}=r,{input:o}=t;return hh(o,!0,e)}var p_={kernelName:Ri,backendName:"webgl",kernelFunc:EH};var $H="return float(!isnan(x) && !isinf(x));",AH=mt({opSnippet:$H,dtype:"bool"}),c_={kernelName:Oa,backendName:"webgl",kernelFunc:AH};var RH="return float(isinf(x));",DH=mt({opSnippet:RH,dtype:"bool"}),l_={kernelName:Pa,backendName:"webgl",kernelFunc:DH};var FH="return float(isnan(x));",OH=mt({opSnippet:FH,dtype:"bool"}),m_={kernelName:Ma,backendName:"webgl",kernelFunc:OH};var PH="return float(a < b);",MH=`
  return vec4(lessThan(a, b));
`,LH=Yt({opSnippet:PH,packedOpSnippet:MH,cpuKernelImpl:FN,dtype:"bool"}),f_={kernelName:dn,backendName:"webgl",kernelFunc:LH};var BH="return float(a <= b);",VH=`
  return vec4(lessThanEqual(a, b));
`,WH=Yt({opSnippet:BH,packedOpSnippet:VH,cpuKernelImpl:ON,dtype:"bool"}),d_={kernelName:hn,backendName:"webgl",kernelFunc:WH};function zH(r){let{backend:t,attrs:e}=r,{start:o,stop:n,num:s}=e,a=PN(o,n,s);return t.makeTensorInfo([a.length],"float32",a)}var h_={kernelName:Fi,backendName:"webgl",kernelFunc:zH};var GH=lo+`
  return x < 0.0 ? 0./0. : log(x);
`,UH=`
  vec4 result = log(x);
  bvec4 isNaN = isnan(x);
  result.r = isNaN.r ? x.r : (x.r < 0.0 ? 0./0. : result.r);
  result.g = isNaN.g ? x.g : (x.g < 0.0 ? 0./0. : result.g);
  result.b = isNaN.b ? x.b : (x.b < 0.0 ? 0./0. : result.b);
  result.a = isNaN.a ? x.a : (x.a < 0.0 ? 0./0. : result.a);
  return result;
`,HH=mt({opSnippet:GH,packedOpSnippet:UH,cpuKernelImpl:MN}),g_={kernelName:"Log",backendName:"webgl",kernelFunc:HH};var qH=lo+`
  return log(1.0 + x);
`,KH=mt({opSnippet:qH}),x_={kernelName:La,backendName:"webgl",kernelFunc:KH};var jH="return float(a >= 1.0 && b >= 1.0);",XH=`
  return vec4(
    vec4(greaterThanEqual(a, vec4(1.0))) *
    vec4(greaterThanEqual(b, vec4(1.0))));
`,YH=Yt({opSnippet:jH,packedOpSnippet:XH,dtype:"bool"}),y_={kernelName:gn,backendName:"webgl",kernelFunc:YH};var QH="return float(!(x >= 1.0));",ZH=mt({opSnippet:QH}),b_={kernelName:xn,backendName:"webgl",kernelFunc:ZH};var JH="return float(a >= 1.0 || b >= 1.0);",tq=`
  return min(
    vec4(greaterThanEqual(a, vec4(1.0))) +
    vec4(greaterThanEqual(b, vec4(1.0))),
    vec4(1.0));
`,eq=Yt({opSnippet:JH,packedOpSnippet:tq,dtype:"bool"}),w_={kernelName:yn,backendName:"webgl",kernelFunc:eq};var Ch=class{constructor(t,e,o,n,s){this.variableNames=["x"],this.outputShape=[];let a=e,i=t[3]-1;this.outputShape=t;let p,u=`float(${o}) + float(${n}) * sum`;s===.5?p=`inversesqrt(${u})`:s===1?p=`1.0/(${u})`:p=`exp(log(${u}) * float(-${s}));`,this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int r = coords[1];
        int c = coords[2];
        int d = coords[3];
        float x = getX(b, r, c, d);
        float sum = 0.0;
        for (int j = -${a}; j <= ${a}; j++) {
          int idx = d + j;
          if (idx >= 0 && idx <=  ${i}) {
            float z = getX(b, r, c, idx);
            sum += z * z;
          }
        }
        float val = x * ${p};
        setOutput(val);
      }
    `}};var Sh=class{constructor(t,e,o,n,s){this.variableNames=["x"],this.outputShape=[],this.packedInputs=!0,this.packedOutput=!0;let a=e,i=t[3]-1;this.outputShape=t;let p,u=`float(${o}) + float(${n}) * sum`;s===.5?p=`inversesqrt(${u})`:s===1?p=`1.0/(${u})`:p=`exp(log(${u}) * float(-${s}));`,this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords.x;
        int r = coords.y;
        int c = coords.z;
        int d = coords.w;

        bool hasNextCol = d < ${this.outputShape[3]};
        bool hasNextRow = c < ${this.outputShape[2]};

        vec4 sum = vec4(0.);
        vec4 xFragAtOutputCoords = getX(b, r, c, d);

        vec4 xAtOutputCoords = vec4(
          getChannel(xFragAtOutputCoords, vec2(c, d)),
          hasNextCol ?
            getChannel(xFragAtOutputCoords, vec2(c, d + 1)) : 0.0,
          hasNextRow ?
            getChannel(xFragAtOutputCoords , vec2(c + 1, d)) : 0.0,
          (hasNextRow && hasNextCol) ?
            getChannel(xFragAtOutputCoords, vec2(c + 1, d + 1)) : 0.0
        );

        int firstChannel = d - ${a};
        vec2 cache = vec2(0.);
        if(firstChannel >= 0){
          vec4 firstChannelFrag = getX(b, r, c, firstChannel);
          cache.x = getChannel(firstChannelFrag, vec2(c, firstChannel));
            if(hasNextRow){
              cache.y = getChannel(firstChannelFrag, vec2(c + 1, firstChannel));
            }
        }

        ivec2 depth = ivec2(d, d + 1);
        for (int j = - ${a}; j <= ${a}; j++) {
          ivec2 idx = depth + j;
          bvec2 aboveLowerBound = greaterThanEqual(idx, ivec2(0));
          bvec2 belowUpperBound = lessThanEqual(idx, ivec2(${i}));

          bool depthInRange = aboveLowerBound.x && belowUpperBound.x;
          bool depthPlusOneInRange = aboveLowerBound.y && belowUpperBound.y;

          if(depthInRange || depthPlusOneInRange){
            vec4 z = vec4(0.);
            vec4 xFragAtCurrentDepth;
            z.xz = cache.xy;
            if(depthPlusOneInRange && hasNextCol){
              xFragAtCurrentDepth = idx.y != d ?
                getX(b, r, c, idx.y) : xFragAtOutputCoords;
              z.y = getChannel(xFragAtCurrentDepth, vec2(c, idx.y));
              if(hasNextRow){
                z.w = getChannel(xFragAtCurrentDepth, vec2(c + 1, idx.y));
              }
            }
            cache.xy = z.yw;
            sum += z * z;
          }
        }
        vec4 result = xAtOutputCoords * ${p};
        setOutput(result);
      }
    `}};var rq=r=>{let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{depthRadius:s,bias:a,alpha:i,beta:p}=o,u=P().getBool("WEBGL_PACK_NORMALIZATION")?new Sh(n.shape,s,a,i,p):new Ch(n.shape,s,a,i,p);return e.runWebGLProgram(u,[n],n.dtype)},I_={kernelName:"LRN",backendName:"webgl",kernelFunc:rq};var vh=class{constructor(t,e,o,n,s){this.variableNames=["inputImage","outputImage","dy"],this.outputShape=[],this.outputShape=t,this.depth=t[3],this.depthRadius=e,this.bias=o,this.alpha=n,this.beta=s,this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int r = coords[1];
        int c = coords[2];

        float result = 0.0;
        for (int d = 0; d < ${this.depth}; ++d) {
          int depthBegin = int(max(0.0, float(d - ${e})));
          int depthEnd = int(min(float(${this.depth}),
              float(d + ${e} + 1)));

          const int MIN_DEPTH_BEGIN = 0;
          const int MAX_DEPTH_END = ${this.depth};

          float norm = 0.0;
          for (int k = MIN_DEPTH_BEGIN; k < MAX_DEPTH_END; ++k) {
            if (k < depthBegin){
              continue;
            }
            else if (k >= depthBegin && k < depthEnd) {
              norm += getInputImage(b, r, c, k) * getInputImage(b, r, c, k);
            }
            else {
              break;
            }
          }

          norm = float(${n}) * norm + float(${o});

          for(int k = MIN_DEPTH_BEGIN; k < MAX_DEPTH_END; ++k){
            if (k < depthBegin){
              continue;
            }
            else if (k >= depthBegin && k < depthEnd){
              float dyi = -2.0 * float(${n})
                * float(${s})
                * getInputImage(b ,r ,c, k) * getOutputImage(b, r, c, d)
                / norm;
              if (k == d) {
                dyi += pow(norm, -1.0 * ${s});
              }
              if (k == coords[3]) {
                dyi *= getDy(b, r, c, d);
                result += dyi;
              }
            }
            else {
              break;
            }
          }
      }
      setOutput(result);
      }
    `}};var oq=r=>{let{inputs:t,backend:e,attrs:o}=r,{x:n,y:s,dy:a}=t,{depthRadius:i,bias:p,alpha:u,beta:c}=o,l=new vh(n.shape,i,p,u,c);return e.runWebGLProgram(l,[n,s,a],n.dtype)},C_={kernelName:_c,backendName:"webgl",kernelFunc:oq};function S_(r,t,e,o){let n=y.sizeFromShape(t),a=y.sizeFromShape(r.shape)/n,i=J({inputs:{x:r},attrs:{shape:[a,n]},backend:o}),p=$r(i,r.dtype,"max",o),u=J({inputs:{x:p},attrs:{shape:e},backend:o});return o.disposeIntermediateTensorInfo(i),o.disposeIntermediateTensorInfo(p),u}function bI(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{reductionIndices:s,keepDims:a}=o,i=n.shape.length,p=y.parseAxisParam(s,n.shape),u=p,c=v.getAxesPermutation(u,i),l=c!=null,m=e.shouldExecuteOnCPU([n]),f=n;if(l){if(m){let w=e.texData.get(f.dataId).values,I=new Array(i);for(let $=0;$<I.length;$++)I[$]=n.shape[c[$]];let N=Ku(w,n.shape,n.dtype,c,I);f=e.makeTensorInfo(I,n.dtype);let E=e.texData.get(f.dataId);E.values=N}else f=ui(n,c,e);u=v.getInnerMostAxes(u.length,i)}v.assertAxesAreInnerMostDims("max",u,i);let[d,h]=v.computeOutAndReduceShapes(f.shape,u),g=d;a&&(g=v.expandShapeToKeepDim(d,p));let x;if(m){let w=e.texData.get(f.dataId).values,I=LN(w,y.sizeFromShape(h),g,n.dtype);x=e.makeTensorInfo(g,n.dtype);let N=e.texData.get(x.dataId);N.values=I}else x=S_(f,h,g,e);return l&&e.disposeIntermediateTensorInfo(f),x}var v_={kernelName:"Max",backendName:"webgl",kernelFunc:bI};var nq=Yp+`
  return max(a, b);
`,sq=`
  vec4 result = vec4(max(a, b));
  bvec4 isNaNA = isnan(a);
  bvec4 isNaNB = isnan(b);
  bvec4 isNaN = bvec4(isNaNA.x || isNaNB.x, isNaNA.y || isNaNB.y, isNaNA.z || isNaNB.z, isNaNA.w || isNaNB.w);
  `+ds+`
  return result;
`,aq=Yt({opSnippet:nq,packedOpSnippet:sq,cpuKernelImpl:BN}),T_={kernelName:bn,backendName:"webgl",kernelFunc:aq};function iq(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t;ms(n,"maxPool");let{filterSize:s,strides:a,pad:i,dimRoundingMode:p}=o,u=1;y.assert(v.eitherStridesOrDilationsAreOne(a,u),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${a} and dilations '${u}'`);let c=v.computePool2DInfo(n.shape,s,a,u,i,p);if(c.filterWidth===1&&c.filterHeight===1&&y.arraysEqual(c.inShape,c.outShape))return we({inputs:{x:n},backend:e});let l=new Mo(c,"max",!1);return e.runWebGLProgram(l,[n],n.dtype)}var N_={kernelName:wn,backendName:"webgl",kernelFunc:iq};function uq(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{filterSize:s,strides:a,pad:i,dataFormat:p,dimRoundingMode:u}=o,c=[1,1,1],l=v.computePool3DInfo(n.shape,s,a,c,i,u,p),m=new pi(l,"max",!1);return e.runWebGLProgram(m,[n],n.dtype)}var k_={kernelName:Oi,backendName:"webgl",kernelFunc:uq};var Th=class{constructor(t){this.variableNames=["dy","maxPos"],this.outputShape=t.inShape;let e=t.strideHeight,o=t.strideWidth,n=t.dilationHeight,s=t.effectiveFilterHeight,a=t.effectiveFilterWidth,i=s-1-t.padInfo.top,p=a-1-t.padInfo.left,u=s*a-1;this.userCode=`
      const ivec2 pads = ivec2(${i}, ${p});

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];

        ivec2 dyRCCorner = coords.yz - pads;
        int dyRCorner = dyRCCorner.x;
        int dyCCorner = dyRCCorner.y;

        // Convolve dy(?, ?, d) with pos mask(:, :, d) to get dx(xR, xC, d).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${s};
          wR += ${n}) {
          float dyR = float(dyRCorner + wR) / ${e}.0;

          if (dyR < 0.0 || dyR >= ${t.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          for (int wC = 0; wC < ${a}; wC++) {
            float dyC = float(dyCCorner + wC) / ${o}.0;

            if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            float dyValue = getDy(b, idyR, idyC, d);
            int maxPosValue = ${u} - int(getMaxPos(b, idyR, idyC, d));

            // Get the current value, check it against the value from the
            // position matrix.
            int curPosValue = wR * ${a} + wC;
            float mask = float(maxPosValue == curPosValue ? 1.0 : 0.0);

            dotProd += dyValue * mask;
          }
        }
        setOutput(dotProd);
      }
    `}},Nh=class{constructor(t){this.variableNames=["dy","maxPos"],this.outputShape=t.inShape;let e=t.strideDepth,o=t.strideHeight,n=t.strideWidth,s=t.dilationDepth,a=t.dilationHeight,i=t.dilationWidth,p=t.effectiveFilterDepth,u=t.effectiveFilterHeight,c=t.effectiveFilterWidth,l=p-1-t.padInfo.front,m=u-1-t.padInfo.top,f=c-1-t.padInfo.left,d=p*u*c-1;this.userCode=`
      const ivec3 pads = ivec3(${l}, ${m}, ${f});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int ch = coords.u;

        ivec3 dyCorner = ivec3(coords.y, coords.z, coords.w) - pads;
        int dyDCorner = dyCorner.x;
        int dyRCorner = dyCorner.y;
        int dyCCorner = dyCorner.z;

        // Convolve dy(?, ?, ?, ch) with pos mask(:, :, :, d) to get
        // dx(xD, xR, xC, ch).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;

        for (int wD = 0; wD < ${p};
           wD += ${s}) {
          float dyD = float(dyDCorner + wD) / ${e}.0;

          if (dyD < 0.0 || dyD >= ${t.outDepth}.0 || fract(dyD) > 0.0) {
            continue;
          }
          int idyD = int(dyD);

          for (int wR = 0; wR < ${u};
              wR += ${a}) {
            float dyR = float(dyRCorner + wR) / ${o}.0;

            if (dyR < 0.0 || dyR >= ${t.outHeight}.0 ||
                fract(dyR) > 0.0) {
              continue;
            }
            int idyR = int(dyR);

            for (int wC = 0; wC < ${c};
                wC += ${i}) {
              float dyC = float(dyCCorner + wC) / ${n}.0;

              if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                  fract(dyC) > 0.0) {
                continue;
              }
              int idyC = int(dyC);

              float dyValue = getDy(batch, idyD, idyR, idyC, ch);
              int maxPosValue = ${d} -
                  int(getMaxPos(batch, idyD, idyR, idyC, ch));

              // Get the current value, check it against the value from the
              // position matrix.
              int curPosValue =
                  wD * ${u} * ${c} +
                  wR * ${c} + wC;
              float mask = float(maxPosValue == curPosValue ? 1.0 : 0.0);

              dotProd += dyValue * mask;
            }
          }
        }
        setOutput(dotProd);
      }
    `}};function pq(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s}=t,a=s,{filterSize:i,strides:p,pad:u,dimRoundingMode:c}=o,l=[1,1,1],m=v.computePool3DInfo(a.shape,i,p,l,u,c),f=new pi(m,"max",!0),d=e.runWebGLProgram(f,[a],a.dtype),h=new Nh(m),g=e.runWebGLProgram(h,[n,d],a.dtype);return e.disposeIntermediateTensorInfo(d),g}var __={kernelName:$c,backendName:"webgl",kernelFunc:pq};function cq(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s,output:a}=t,i=s;ms([s,a],"maxPoolGrad");let{filterSize:p,strides:u,pad:c,dimRoundingMode:l}=o,m=v.computePool2DInfo(i.shape,p,u,1,c,l),f=!0,d=new Mo(m,"max",f),h=e.runWebGLProgram(d,[i],i.dtype),g=new Th(m),x=e.runWebGLProgram(g,[n,h],i.dtype);return e.disposeIntermediateTensorInfo(h),x}var E_={kernelName:Ec,backendName:"webgl",kernelFunc:cq};function $_(r,t,e,o){let n=new Mo(e,"max",!1),s=o.runWebGLProgram(n,[r],"float32");n=new Mo(e,"max",!0,!0,t);let a=o.runWebGLProgram(n,[r],"float32");return[s,a]}var A_={kernelName:Pi,backendName:"webgl",kernelFunc:({inputs:r,attrs:t,backend:e})=>{let{x:o}=r,{filterSize:n,strides:s,pad:a,includeBatchInIndex:i}=t,p=e;y.assert(o.shape.length===4,()=>`Error in maxPool: input must be rank 4 but got rank ${o.shape.length}.`);let u=[1,1];y.assert(v.eitherStridesOrDilationsAreOne(s,u),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${s} and dilations '${u}'`);let c=v.computePool2DInfo(o.shape,n,s,u,a),[l,m]=$_(o,i,c,p);return[l,m]}};function R_(r,t,e,o){let n=y.sizeFromShape(t),a=y.sizeFromShape(r.shape)/n,i=J({inputs:{x:r},attrs:{shape:[a,n]},backend:o}),p=$r(i,"float32","mean",o),u=J({inputs:{x:p},attrs:{shape:e},backend:o});return o.disposeIntermediateTensorInfo(i),o.disposeIntermediateTensorInfo(p),u}var D_={kernelName:In,backendName:"webgl",kernelFunc:({inputs:r,attrs:t,backend:e})=>{let{x:o}=r,{keepDims:n,axis:s}=t,a=e,i=o.shape.length,p=y.parseAxisParam(s,o.shape),u=p,c=v.getAxesPermutation(u,i),l=c!=null,m=a.shouldExecuteOnCPU([o]),f=[],d=o;if(l){if(m){let I=a.texData.get(d.dataId).values,N=new Array(i);for(let A=0;A<N.length;A++)N[A]=o.shape[c[A]];let E=Ku(I,o.shape,o.dtype,c,N);d=a.makeTensorInfo(N,o.dtype);let $=a.texData.get(d.dataId);$.values=E}else d=ui(o,c,a);f.push(d),u=v.getInnerMostAxes(u.length,i)}v.assertAxesAreInnerMostDims("sum",u,i);let[h,g]=v.computeOutAndReduceShapes(d.shape,u),x=h;n&&(x=v.expandShapeToKeepDim(h,p));let b=R_(d,g,x,a);for(let w of f)a.disposeIntermediateTensorInfo(w);return b}};function lq(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o,i=n.shape.length,p=y.parseAxisParam(s,n.shape),u=p,c=v.getAxesPermutation(u,i),l=n;c!=null&&(l=ue({inputs:{x:n},backend:e,attrs:{perm:c}}),u=v.getInnerMostAxes(u.length,n.shape.length)),v.assertAxesAreInnerMostDims("min",u,i);let[m,f]=v.computeOutAndReduceShapes(l.shape,u),d=y.sizeFromShape(f),h=J({inputs:{x:l},backend:e,attrs:{shape:[-1,d]}}),g=$r(h,h.dtype,"min",e),x;if(a){let b=v.expandShapeToKeepDim(m,p);x=J({inputs:{x:g},backend:e,attrs:{shape:b}})}else x=J({inputs:{x:g},backend:e,attrs:{shape:m}});return e.disposeIntermediateTensorInfo(h),e.disposeIntermediateTensorInfo(g),c!=null&&e.disposeIntermediateTensorInfo(l),x}var F_={kernelName:"Min",backendName:"webgl",kernelFunc:lq};var mq=Yp+`
  return min(a, b);
`,fq=`
  vec4 result = vec4(min(a, b));
  bvec4 isNaNA = isnan(a);
  bvec4 isNaNB = isnan(b);
  bvec4 isNaN = bvec4(isNaNA.x || isNaNB.x, isNaNA.y || isNaNB.y, isNaNA.z || isNaNB.z, isNaNA.w || isNaNB.w);
  `+ds+`
  return result;
`,dq=Yt({opSnippet:mq,packedOpSnippet:fq,cpuKernelImpl:VN}),O_={kernelName:Cn,backendName:"webgl",kernelFunc:dq};var kh=class{constructor(t,e,o){this.variableNames=["x"],this.outputShape=e.map((c,l)=>c[0]+t[l]+c[1]);let n=t.length,s=vt(n),a=e.map(c=>c[0]).join(","),i=e.map((c,l)=>c[0]+t[l]).join(","),p=["coords[0]","coords[1]","coords[2]","coords[3]"].slice(0,n),u=o==="reflect"?0:1;if(n===1){this.userCode=`
        int start = ${a};
        int end = ${i};

        void main() {
          int outC = getOutputCoords();
          if (outC < start) {
            outC = start * 2 - outC - ${u};
          } else if(outC >= end) {
            outC = (end - 1) * 2 - outC + ${u};
          }
          setOutput(getX(outC - start));
        }
      `;return}this.userCode=`
      ${s} start = ${s}(${a});
      ${s} end = ${s}(${i});

      void main() {
        ${s} outC = getOutputCoords();
        for (int i = 0; i < ${n}; i++) {
          if (outC[i] < start[i]) {
            outC[i] = start[i] * 2 - outC[i] - ${u};
          } else if(outC[i] >= end[i]) {
            outC[i] = (end[i] - 1) * 2 - outC[i] + ${u};
          }
        }
        ${s} coords = outC - start;
        setOutput(getX(${p}));
      }
    `}};var _h=class{constructor(t,e,o){this.variableNames=["x"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=e.map((d,h)=>d[0]+t[h]+d[1]);let n=t.length,s=vt(n),a=e.map(d=>d[0]).join(","),i=e.map((d,h)=>d[0]+t[h]).join(","),p=be("rc",n),u=be("source",n),c=`${p[n-1]} < ${this.outputShape[n-1]}`,l=n===1?"source":`vec2(${u.slice(-2).join()})`,m=o==="reflect"?0:1,f="";if(n===1){let d=`
        ${s} source = rc;
        if (source < start) {
          source = start * 2 - source - ${m};
        } else if (source >= end) {
          source = (end - 1) * 2 - source + ${m};
        }
        source -= start;
      `;f=`
        ${s} rc = outputLoc;
        ${d}
        result[0] = getChannel(getX(${u.join()}), ${l});
        ${p[n-1]} += 1;
        if(${c}) {
          ${d}
          result[1] = getChannel(getX(${u.join()}), ${l});
        }
      `}else{let d=`
        ${s} source = rc;
        ${s} lt = ${s}(lessThan(source, start));
        ${s} gte = ${s}(greaterThanEqual(source, end));
        ${s} orig = 1 - (lt + gte);
        source = orig * source +
                lt * (start * 2 - source - ${m}) +
                gte * ((end - 1) * 2 - source + ${m});
        source -= start;
      `;f=`
        ${s} rc = outputLoc;
        ${d}
        result[0] = getChannel(getX(${u.join()}), ${l});
        ${p[n-1]} += 1;
        if(${c}) {
          ${d}
          result[1] = getChannel(getX(${u.join()}), ${l});
        }
        rc = outputLoc;
        ${p[n-2]} += 1;
        if(${p[n-2]} < ${this.outputShape[n-2]}) {
          ${d}
          result[2] = getChannel(getX(${u.join()}), ${l});
          ${p[n-1]} += 1;
          if(${c}) {
            ${d}
            result[3] = getChannel(getX(${u.join()}), ${l});
          }
        }
      `}this.userCode=`
      const ${s} start = ${s}(${a});
      const ${s} end = ${s}(${i});

      void main() {
        ${s} outputLoc = getOutputCoords();
        vec4 result = vec4(0.);
        ${f}
        setOutput(result);
      }
    `}};var hq=({inputs:r,backend:t,attrs:e})=>{let{x:o}=r,{paddings:n,mode:s}=e,a=P().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new _h(o.shape,n,s):new kh(o.shape,n,s);return t.runWebGLProgram(a,[o],o.dtype)},P_={kernelName:Sn,backendName:"webgl",kernelFunc:hq};var gq=`if (b == 0.0) return NAN;
  return mod(a, b);`,xq=`
  vec4 result = mod(a, b);
  bvec4 isNaN = equal(b, vec4(0.0));
  `+ds+`
  return result;
`,yq=Yt({opSnippet:gq,packedOpSnippet:xq}),M_={kernelName:"Mod",backendName:"webgl",kernelFunc:yq};var Eh=class{constructor(t,e,o){this.variableNames=["probs"],this.customUniforms=[{name:"seed",type:"float"}],this.outputShape=[t,o],this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];

        float r = random(seed);
        float cdf = 0.0;

        for (int i = 0; i < ${e-1}; i++) {
          cdf += getProbs(batch, i);

          if (r < cdf) {
            setOutput(float(i));
            return;
          }
        }

        // If no other event happened, last event happened.
        setOutput(float(${e-1}));
      }
    `}};var bq=`
if (a == b) {
  return 1.0;
};
return a / b;`,wq=`
  // vec4 one = vec4(equal(a, b));
  // return one + (vec4(1.0) - one) * a / b;
  vec4 result = a / b;
  if(a.x == b.x) {
    result.x = 1.;
  }
  if(a.y == b.y) {
    result.y = 1.;
  }
  if(a.z == b.z) {
    result.z = 1.;
  }
  if(a.w == b.w) {
    result.w = 1.;
  }

  return result;
`,wI=Yt({opSnippet:bq,packedOpSnippet:wq,checkOutOfBounds:!0}),L_={kernelName:on,backendName:"webgl",kernelFunc:wI};var B_="return a - b;",II=Yt({opSnippet:B_,packedOpSnippet:B_,supportsComplex:!0,cpuKernelImpl:s1}),V_={kernelName:"Sub",backendName:"webgl",kernelFunc:II};function CI(r){let{inputs:t,backend:e,attrs:o}=r,{logits:n}=t,{dim:s}=o,a=y.parseAxisParam([s],n.shape),i=bI({inputs:{x:n},backend:e,attrs:{reductionIndices:a,keepDims:!1}}),p=v.expandShapeToKeepDim(i.shape,a),u=J({inputs:{x:i},backend:e,attrs:{shape:p}}),c=II({inputs:{a:n,b:u},backend:e}),l=gI({inputs:{x:c},backend:e}),m=Xu({inputs:{x:l},backend:e,attrs:{axis:a,keepDims:!1}}),f=J({inputs:{x:m},backend:e,attrs:{shape:p}}),d=wI({inputs:{a:l,b:f},backend:e});return e.disposeIntermediateTensorInfo(i),e.disposeIntermediateTensorInfo(u),e.disposeIntermediateTensorInfo(c),e.disposeIntermediateTensorInfo(l),e.disposeIntermediateTensorInfo(m),e.disposeIntermediateTensorInfo(f),d}var W_={kernelName:Gn,backendName:"webgl",kernelFunc:CI};function Iq(r){let{inputs:t,backend:e,attrs:o}=r,{logits:n}=t,{numSamples:s,seed:a,normalized:i}=o,p=i?n:CI({inputs:{logits:n},backend:e,attrs:{dim:n.shape.length-1}}),u=p.shape[0],c=p.shape[1],l=new Eh(u,c,s),m=[[a]],f=e.runWebGLProgram(l,[p],"int32",m);return i||e.disposeIntermediateTensorInfo(p),f}var z_={kernelName:Li,backendName:"webgl",kernelFunc:Iq};var Cq=Ee+`
  return -x;
`,Sq=`
  vec4 result = -x;
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`;function vq(r){let{inputs:t,backend:e}=r,{x:o}=t;if(e.shouldExecuteOnCPU([o])){let s=e.texData.get(o.dataId),[a,i]=zN(s.values,o.shape,o.dtype);return e.makeTensorInfo(i,o.dtype,a)}let n;return P().getBool("WEBGL_PACK_UNARY_OPERATIONS")?n=new Ur(o.shape,Sq):n=new or(o.shape,Cq),e.runWebGLProgram(n,[o],o.dtype)}var G_={kernelName:"Neg",backendName:"webgl",kernelFunc:vq};var Tq=ze.nonMaxSuppressionV3Impl;function Nq(r){v.warn("tf.nonMaxSuppression() in webgl locks the UI thread. Call tf.nonMaxSuppressionAsync() instead");let{inputs:t,backend:e,attrs:o}=r,{boxes:n,scores:s}=t,{maxOutputSize:a,iouThreshold:i,scoreThreshold:p}=o,u=e.readSync(n.dataId),c=e.readSync(s.dataId),{selectedIndices:l}=Tq(u,c,a,i,p);return e.makeTensorInfo([l.length],"int32",new Int32Array(l))}var U_={kernelName:Nn,backendName:"webgl",kernelFunc:Nq};var kq=ze.nonMaxSuppressionV4Impl;function _q(r){v.warn("tf.nonMaxSuppression() in webgl locks the UI thread. Call tf.nonMaxSuppressionAsync() instead");let{inputs:t,backend:e,attrs:o}=r,{boxes:n,scores:s}=t,{maxOutputSize:a,iouThreshold:i,scoreThreshold:p,padToMaxOutputSize:u}=o,c=e.readSync(n.dataId),l=e.readSync(s.dataId),{selectedIndices:m,validOutputs:f}=kq(c,l,a,i,p,u);return[e.makeTensorInfo([m.length],"int32",new Int32Array(m)),e.makeTensorInfo([],"int32",new Int32Array([f]))]}var H_={kernelName:kn,backendName:"webgl",kernelFunc:_q};var Eq=ze.nonMaxSuppressionV5Impl;function $q(r){v.warn("tf.nonMaxSuppression() in webgl locks the UI thread. Call tf.nonMaxSuppressionAsync() instead");let{inputs:t,backend:e,attrs:o}=r,{boxes:n,scores:s}=t,{maxOutputSize:a,iouThreshold:i,scoreThreshold:p,softNmsSigma:u}=o,c=e.readSync(n.dataId),l=e.readSync(s.dataId),m=a,f=i,d=p,h=u,{selectedIndices:g,selectedScores:x}=Eq(c,l,m,f,d,h);return[e.makeTensorInfo([g.length],"int32",new Int32Array(g)),e.makeTensorInfo([x.length],"float32",new Float32Array(x))]}var q_={kernelName:_n,backendName:"webgl",kernelFunc:$q};var $h=class{constructor(t,e,o,n){this.variableNames=["indices"],this.outputShape=[t,e],this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int index = round(getIndices(coords.x));
        setOutput(mix(float(${n}), float(${o}),
                      float(index == coords.y)));
      }
    `}};var Aq=r=>{let{inputs:t,backend:e,attrs:o}=r,{indices:n}=t,{dtype:s,depth:a,onValue:i,offValue:p}=o,u=y.sizeFromShape(n.shape),c=new $h(u,a,i,p),l=J({inputs:{x:n},backend:e,attrs:{shape:[u]}}),m=e.runWebGLProgram(c,[l],s);e.disposeIntermediateTensorInfo(l);let f=[...n.shape,a],d=J({inputs:{x:m},backend:e,attrs:{shape:f}});return e.disposeIntermediateTensorInfo(m),d},K_={kernelName:En,backendName:"webgl",kernelFunc:Aq};function mm(r){let{inputs:t,backend:e}=r,{x:o}=t;if(o.dtype==="complex64"){let n=ba({inputs:{input:o},backend:e}),s=mm({inputs:{x:n},backend:e}),a=Qu({inputs:{input:o},backend:e}),i=mm({inputs:{x:a},backend:e}),p=br({inputs:{real:s,imag:i},backend:e});return e.disposeIntermediateTensorInfo(n),e.disposeIntermediateTensorInfo(s),e.disposeIntermediateTensorInfo(a),e.disposeIntermediateTensorInfo(i),p}else return wa({attrs:{shape:o.shape,dtype:o.dtype,value:o.dtype==="string"?"":0},backend:e})}var j_={kernelName:ra,backendName:"webgl",kernelFunc:mm};function X_(r){let{inputs:t,backend:e}=r,{x:o}=t;if(o.dtype==="string")throw new Error("onesLike is not supported under string dtype");if(o.dtype==="complex64"){let n=ba({inputs:{input:o},backend:e}),s=X_({inputs:{x:n},backend:e}),a=Qu({inputs:{input:o},backend:e}),i=mm({inputs:{x:a},backend:e}),p=br({inputs:{real:s,imag:i},backend:e});return e.disposeIntermediateTensorInfo(n),e.disposeIntermediateTensorInfo(s),e.disposeIntermediateTensorInfo(a),e.disposeIntermediateTensorInfo(i),p}else return wa({attrs:{shape:o.shape,dtype:o.dtype,value:1},backend:e})}var Y_={kernelName:Ps,backendName:"webgl",kernelFunc:X_};function Rq(r){let{inputs:t,backend:e,attrs:o}=r,{axis:n}=o;if(t.length===1)return dh({inputs:{input:t[0]},backend:e,attrs:{dim:n}});let s=t[0].shape,a=t[0].dtype;t.forEach(c=>{y.assertShapesMatch(s,c.shape,"All tensors passed to stack must have matching shapes"),y.assert(a===c.dtype,()=>"All tensors passed to stack must have matching dtypes")});let i=[],p=t.map(c=>{let l=dh({inputs:{input:c},backend:e,attrs:{dim:n}});return i.push(l),l}),u=hI({inputs:p,backend:e,attrs:{axis:n}});return i.forEach(c=>e.disposeIntermediateTensorInfo(c)),u}var Q_={kernelName:Ms,backendName:"webgl",kernelFunc:Rq};var Ah=class{constructor(t,e,o){this.variableNames=["x"],this.customUniforms=[{name:"value",type:"float"}],this.outputShape=e.map((u,c)=>u[0]+t[c]+u[1]);let n=t.length,s=vt(n),a=e.map(u=>u[0]).join(","),i=e.map((u,c)=>u[0]+t[c]).join(","),p=["coords[0]","coords[1]","coords[2]","coords[3]"].slice(0,n);if(n===1){this.userCode=`
        int start = ${a};
        int end = ${i};

        void main() {
          int outC = getOutputCoords();
          if (outC < start || outC >= end) {
            setOutput(value);
          } else {
            setOutput(getX(outC - start));
          }
        }
      `;return}this.userCode=`
      ${s} start = ${s}(${a});
      ${s} end = ${s}(${i});

      void main() {
        ${s} outC = getOutputCoords();
        if (any(lessThan(outC, start)) || any(greaterThanEqual(outC, end))) {
          setOutput(value);
        } else {
          ${s} coords = outC - start;
          setOutput(getX(${p}));
        }
      }
    `}};var Rh=class{constructor(t,e,o){this.variableNames=["x"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"value",type:"float"}],this.outputShape=e.map((h,g)=>h[0]+t[g]+h[1]);let n=t.length,s=vt(n),a=e.map(h=>h[0]).join(","),i=e.map((h,g)=>h[0]+t[g]).join(","),p=be("rc",n),u=be("source",n),c=`${p[n-1]} < ${this.outputShape[n-1]}`,l=n===1?"source":`vec2(${u.slice(-2).join()})`,m=[`${s} rc = outputLoc;`,`${p[n-1]} += 1;
       if(${c}) {
      `,n===1?"":`}
       rc = outputLoc;
       ${p[n-2]} += 1;
       if(${p[n-2]} < ${this.outputShape[n-2]}) {`,n===1?"":`  ${p[n-1]} += 1;
         if(${c}) {`],f=n===1?"rc < start || rc >= end":"any(lessThan(rc, start)) || any(greaterThanEqual(rc, end))",d="";for(let h=0,g=n===1?2:4;h<g;h++)d+=`
        ${m[h]}
        if (${f}) {
          result[${h}] = float(value);
        } else {
          ${s} source = rc - start;
          result[${h}] = getChannel(getX(${u.join()}), ${l});
        }
      `;d+=n===1?"} ":"}}",this.userCode=`
      const ${s} start = ${s}(${a});
      const ${s} end = ${s}(${i});

      void main() {
        ${s} outputLoc = getOutputCoords();
        vec4 result = vec4(0.);
        ${d}
        setOutput(result);
      }
    `}};var SI=r=>{let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{paddings:s,constantValue:a}=o;if(y.sizeFromShape(n.shape)===0){let u=s.map((c,l)=>c[0]+n.shape[l]+c[1]);return wa({backend:e,attrs:{shape:u,value:a,dtype:n.dtype}})}let i=P().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new Rh(n.shape,s,a):new Ah(n.shape,s,a),p=[[a]];return e.runWebGLProgram(i,[n],n.dtype,p)},Z_={kernelName:$n,backendName:"webgl",kernelFunc:SI};var Dq=`
  if(a < 0.0 && floor(b) < b){
    return NAN;
  }
  if (b == 0.0) {
    return 1.0;
  }
  return (round(mod(b, 2.0)) != 1) ?
      pow(abs(a), b) : sign(a) * pow(abs(a), b);
`,Fq=`
  // isModRound1 has 1 for components with round(mod(b, 2.0)) == 1, 0 otherwise.
  vec4 isModRound1 = vec4(equal(round(mod(b, 2.0)), ivec4(1)));
  vec4 multiplier = sign(a) * isModRound1 + (vec4(1.0) - isModRound1);
  vec4 result = multiplier * pow(abs(a), b);

  // Ensure that a^0 = 1, including 0^0 = 1 as this correspond to TF and JS
  bvec4 isExpZero = equal(b, vec4(0.0));
  result.r = isExpZero.r ? 1.0 : result.r;
  result.g = isExpZero.g ? 1.0 : result.g;
  result.b = isExpZero.b ? 1.0 : result.b;
  result.a = isExpZero.a ? 1.0 : result.a;

  bvec4 isNaN1 = lessThan(a, vec4(0.0));
  bvec4 isNaN2 = lessThan(floor(b), b);
  bvec4 isNaN = bvec4(isNaN1.x && isNaN2.x, isNaN1.y && isNaN2.y, isNaN1.z && isNaN2.z, isNaN1.w && isNaN2.w);
  `+ds+`
  return result;
`,Oq=Yt({opSnippet:Dq,packedOpSnippet:Fq}),J_={kernelName:"Pow",backendName:"webgl",kernelFunc:Oq};function Pq(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o,i=n.shape.length,p=[],u=y.parseAxisParam(s,n.shape),c=u,l=v.getAxesPermutation(c,i),m=n;l!=null&&(m=ue({inputs:{x:n},backend:e,attrs:{perm:l}}),c=v.getInnerMostAxes(c.length,i),p.push(m)),v.assertAxesAreInnerMostDims("prod",c,i);let f;if(e.shouldExecuteOnCPU([m])){let d=e.texData.get(m.dataId).values,{outVals:h,outShape:g,outDtype:x}=UN(m.shape,m.dtype,d,c);f=e.makeTensorInfo(g,x,h)}else{let[d,h]=v.computeOutAndReduceShapes(m.shape,c),g=y.sizeFromShape(h),x=J({inputs:{x:m},backend:e,attrs:{shape:[-1,g]}}),b=ja(n.dtype),w=$r(x,b,"prod",e);f=J({inputs:{x:w},backend:e,attrs:{shape:d}}),p.push(x),p.push(w)}if(a){p.push(f);let d=v.expandShapeToKeepDim(f.shape,u);f=J({inputs:{x:f},backend:e,attrs:{shape:d}})}return p.forEach(d=>e.disposeIntermediateTensorInfo(d)),f}var tE={kernelName:Rn,backendName:"webgl",kernelFunc:Pq};function Mq(r){let{inputs:t,backend:e,attrs:o}=r,{paramsNestedSplits:n,paramsDenseValues:s,indices:a}=t,{outputRaggedRank:i}=o,p=n.map(x=>e.readSync(x.dataId)),u=n.map(x=>x.shape),c=e.readSync(s.dataId),l=e.readSync(a.dataId),[m,f,d]=HN(p,u,c,s.shape,s.dtype,l,a.shape,i),h=m.map(x=>e.makeTensorInfo([x.length],"int32",x)),g=e.makeTensorInfo(d,s.dtype,f);return h.concat([g])}var eE={kernelName:Bi,backendName:"webgl",kernelFunc:Mq};function Lq(r){let{inputs:t,backend:e,attrs:o}=r,{shape:n,values:s,defaultValue:a,rowPartitionTensors:i}=t,{rowPartitionTypes:p}=o,u=e.readSync(n.dataId),c=e.readSync(s.dataId),l=e.readSync(a.dataId),m=i.map(g=>e.readSync(g.dataId)),f=i.map(g=>g.shape),[d,h]=qN(u,n.shape,c,s.shape,s.dtype,l,a.shape,m,f,p);return e.makeTensorInfo(d,s.dtype,h)}var rE={kernelName:Vi,backendName:"webgl",kernelFunc:Lq};var vI=r=>{let{backend:t,attrs:e}=r,{start:o,stop:n,step:s,dtype:a}=e,i=KN(o,n,s,a);return t.makeTensorInfo([i.length],a,i)},oE={kernelName:Bs,backendName:"webgl",kernelFunc:vI};var Bq="return 1.0 / x;",Vq=mt({opSnippet:Bq}),nE={kernelName:Va,backendName:"webgl",kernelFunc:Vq};var Wq=Ee+`
  return (x < 0.0) ? 0.0 : x;
`,zq=`
  vec4 result = x * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,Gq=mt({opSnippet:Wq,packedOpSnippet:zq}),sE={kernelName:Dn,backendName:"webgl",kernelFunc:Gq};var Uq=Ee+`
  return (x < 0.0) ? 0.0 : min(6.0, x);
`,Hq=`
  vec4 result = min(x, vec4(6.)) * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,qq=mt({opSnippet:Uq,packedOpSnippet:Hq}),aE={kernelName:Pn,backendName:"webgl",kernelFunc:qq};var Dh=class{constructor(t,e,o,n,s){this.variableNames=["A"],this.outputShape=[];let[a,i,p,u]=t;this.outputShape=[a,e,o,u];let c=[n&&e>1?i-1:i,n&&o>1?p-1:p],l=[n&&e>1?e-1:e,n&&o>1?o-1:o],m;s?m="(vec2(yRC) + vec2(0.5)) * effectiveInputOverOutputRatioRC - vec2(0.5)":m="vec2(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
      const vec2 effectiveInputOverOutputRatioRC = vec2(
          ${c[0]/l[0]},
          ${c[1]/l[1]});
      const vec2 inputShapeRC = vec2(${i}.0, ${p}.0);

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        ivec2 yRC = coords.yz;

        // Fractional source index.
        vec2 sourceFracIndexRC = ${m};

        // Compute the four integer indices.
        ivec2 sourceFloorRC = ivec2(max(sourceFracIndexRC, vec2(0.0)));
        ivec2 sourceCeilRC = ivec2(
          min(inputShapeRC - 1.0, ceil(sourceFracIndexRC)));

        float topLeft = getA(b, sourceFloorRC.x, sourceFloorRC.y, d);
        float bottomLeft = getA(b, sourceCeilRC.x, sourceFloorRC.y, d);
        float topRight = getA(b, sourceFloorRC.x, sourceCeilRC.y, d);
        float bottomRight = getA(b, sourceCeilRC.x, sourceCeilRC.y, d);

        vec2 fracRC = sourceFracIndexRC - vec2(sourceFloorRC);

        float top = topLeft + (topRight - topLeft) * fracRC.y;
        float bottom = bottomLeft + (bottomRight - bottomLeft) * fracRC.y;
        float newValue = top + (bottom - top) * fracRC.x;

        setOutput(newValue);
      }
    `}};var Fh=class{constructor(t,e,o,n,s){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=[];let[a,i,p,u]=t;this.outputShape=[a,e,o,u];let c=[n&&e>1?i-1:i,n&&o>1?p-1:p],l=[n&&e>1?e-1:e,n&&o>1?o-1:o],m;s?m="(vec3(yRC) + vec3(0.5)) * effectiveInputOverOutputRatioRC - vec3(0.5)":m="vec3(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
      const vec3 effectiveInputOverOutputRatioRC = vec3(
          ${c[0]/l[0]},
          ${c[1]/l[1]},
          ${c[1]/l[1]});
      const vec3 inputShapeRC = vec3(${i}.0, ${p}.0,
                                     ${p}.0);

      float getAValue(int b, int r, int c, int d) {
        return getChannel(getA(b, r, c, d), vec2(c, d));
      }

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        // Calculate values for next column in yRC.z.
        ivec3 yRC = coords.yzz + ivec3(0, 0, 1);

        // Fractional source index.
        vec3 sourceFracIndexRC = ${m};

        // Compute the four integer indices.
        ivec3 sourceFloorRC = ivec3(max(sourceFracIndexRC, vec3(0.0)));
        ivec3 sourceCeilRC = ivec3(
          min(inputShapeRC - 1.0, ceil(sourceFracIndexRC)));

        // Should we calculate next column and row elements in 2x2 packed cell.
        bool hasNextCol = d < ${u-1};
        bool hasNextRow = coords.z < ${o-1};

        // In parallel, construct four corners for all four components in
        // packed 2x2 cell.
        vec4 topLeft = vec4(
          getAValue(b, sourceFloorRC.x, sourceFloorRC.y, d),
          hasNextCol ? getAValue(b, sourceFloorRC.x, sourceFloorRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceFloorRC.x, sourceFloorRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceFloorRC.x, sourceFloorRC.z, d + 1) : 0.0);

        vec4 bottomLeft = vec4(
          getAValue(b, sourceCeilRC.x, sourceFloorRC.y, d),
          hasNextCol ? getAValue(b, sourceCeilRC.x, sourceFloorRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceCeilRC.x, sourceFloorRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceCeilRC.x, sourceFloorRC.z, d + 1) : 0.0);

        vec4 topRight = vec4(
          getAValue(b, sourceFloorRC.x, sourceCeilRC.y, d),
          hasNextCol ? getAValue(b, sourceFloorRC.x, sourceCeilRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceFloorRC.x, sourceCeilRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceFloorRC.x, sourceCeilRC.z, d + 1) : 0.0);

        vec4 bottomRight = vec4(
          getAValue(b, sourceCeilRC.x, sourceCeilRC.y, d),
          hasNextCol ? getAValue(b, sourceCeilRC.x, sourceCeilRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceCeilRC.x, sourceCeilRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceCeilRC.x, sourceCeilRC.z, d + 1) : 0.0);

        vec3 fracRC = sourceFracIndexRC - vec3(sourceFloorRC);

        vec4 top = mix(topLeft, topRight, fracRC.yyzz);
        vec4 bottom = mix(bottomLeft, bottomRight, fracRC.yyzz);
        vec4 newValue = mix(top, bottom, fracRC.x);

        setOutput(newValue);
      }
    `}};function Kq(r){let{inputs:t,backend:e,attrs:o}=r,{images:n}=t,{alignCorners:s,halfPixelCenters:a,size:i}=o,[p,u]=i,c=P().getBool("WEBGL_PACK_IMAGE_OPERATIONS")?new Fh(n.shape,p,u,s,a):new Dh(n.shape,p,u,s,a);return e.runWebGLProgram(c,[n],"float32")}var iE={kernelName:On,backendName:"webgl",kernelFunc:Kq};var Oh=class{constructor(t,e,o){this.variableNames=["dy"],this.outputShape=[],this.outputShape=e;let[,n,s]=e,[,a,i]=t,p=[o&&a>1?n-1:n,o&&i>1?s-1:s],u=[o&&a>1?a-1:a,o&&i>1?i-1:i],c=p[0]/u[0],l=p[1]/u[1],m=1/c,f=1/l,d=Math.ceil(m)*2+2,h=Math.ceil(f)*2+2;this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        int r = coords[1];
        int c = coords[2];

        float accumulator = 0.0;

        const float heightScale = float(${c});
        const float widthScale = float(${l});

        const float invHeightScale = float(${m});
        const float invWidthScale = float(${f});

        const int winHeight = int(${d});
        const int winWidth = int(${h});

        // Compute bounds for where in dy we will look
        float startRLerp = floor(float(r) * invHeightScale);
        int startDyR = int(startRLerp - float(winHeight / 2));

        float startCLerp = floor(float(c) * invWidthScale);
        int startDyC = int(startCLerp - float(winWidth / 2));

        // Loop over dy
        for (int dyROffset = 0; dyROffset < winHeight; dyROffset++) {
          int dyR = dyROffset + startDyR;

          // Guard against the window exceeding the bounds of dy
          if (dyR < 0 || dyR >= ${a}) {
            continue;
          }

          for (int dyCOffset = 0; dyCOffset < winWidth; dyCOffset++) {
            int dyC = dyCOffset + startDyC;

            // Guard against the window exceeding the bounds of dy
            if (dyC < 0 || dyC >= ${i}) {
              continue;
            }

            float dxR = float(dyR) * heightScale;
            int topDxRIndex = int(floor(dxR));
            int bottomDxRIndex = int(min(ceil(dxR), ${n-1}.0));
            float dxRLerp = dxR - float(topDxRIndex);
            float inverseDxRLerp = 1.0 - dxRLerp;

            float dxC = float(dyC) * widthScale;
            int leftDxCIndex = int(floor(dxC));
            int rightDxCIndex = int(min(ceil(dxC), ${s-1}.0));
            float dxCLerp = dxC - float(leftDxCIndex);
            float inverseDxCLerp = 1.0 - dxCLerp;

            if (r == topDxRIndex && c == leftDxCIndex) {
              // topLeft
              accumulator +=
                getDy(b, dyR, dyC, d) * inverseDxRLerp * inverseDxCLerp;
            }

            if (r == topDxRIndex && c == rightDxCIndex) {
              // topRight
              accumulator += getDy(b, dyR, dyC, d) * inverseDxRLerp * dxCLerp;
            }

            if (r == bottomDxRIndex && c == leftDxCIndex) {
              // bottomLeft
              accumulator += getDy(b, dyR, dyC, d) * dxRLerp * inverseDxCLerp;
            }

            if (r == bottomDxRIndex && c == rightDxCIndex) {
              // bottomRight
              accumulator += getDy(b, dyR, dyC, d) * dxRLerp * dxCLerp;
            }
          }
        }
        // End loop over dy

        setOutput(accumulator);
      }
    `}};function jq(r){let{inputs:t,backend:e,attrs:o}=r,{images:n,dy:s}=t,{alignCorners:a}=o,i=new Oh(s.shape,n.shape,a);return e.runWebGLProgram(i,[s],s.dtype)}var uE={kernelName:Rc,backendName:"webgl",kernelFunc:jq};var Ph=class{constructor(t,e,o,n,s){this.variableNames=["A"],this.outputShape=[];let[a,i,p,u]=t;this.outputShape=[a,e,o,u];let c=[n&&e>1?i-1:i,n&&o>1?p-1:p],l=[n&&e>1?e-1:e,n&&o>1?o-1:o],m=n?"0.5":"0.0",f;s?f="max((vec2(yRC) + vec2(0.5)) * effectiveInputOverOutputRatioRC, vec2(0.0))":f="vec2(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
      const vec2 effectiveInputOverOutputRatioRC = vec2(
          ${c[0]/l[0]},
          ${c[1]/l[1]});
      const vec2 inputShapeRC = vec2(${i}.0, ${p}.0);

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        ivec2 yRC = coords.yz;

        // Fractional source index.
        vec2 sourceFracIndexRC = ${f};

        // Compute the coordinators of nearest neighbor point.
        ivec2 sourceNearestRC = ivec2(
          min(inputShapeRC - 1.0, floor(sourceFracIndexRC + ${m})));
        float newValue = getA(b, sourceNearestRC.x, sourceNearestRC.y, d);

        setOutput(newValue);
      }
    `}};var Mh=class{constructor(t,e,o,n,s){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=[];let[a,i,p,u]=t;this.outputShape=[a,e,o,u];let c=[n&&e>1?i-1:i,n&&o>1?p-1:p],l=[n&&e>1?e-1:e,n&&o>1?o-1:o],m=n?"0.5":"0.0",f;s?f="max((vec3(yRC) + vec3(0.5)) * effectiveInputOverOutputRatioRC, vec3(0.0))":f="vec3(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
      const vec3 effectiveInputOverOutputRatioRC = vec3(
          ${c[0]/l[0]},
          ${c[1]/l[1]},
          ${c[1]/l[1]});
      const vec3 inputShapeRC = vec3(${i}.0, ${p}.0,
                                     ${p}.0);

      float getAValue(int b, int r, int c, int d) {
        return getChannel(getA(b, r, c, d), vec2(c, d));
      }

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        // Calculate values for next column in yRC.z.
        ivec3 yRC = coords.yzz + ivec3(0, 0, 1);

        // Fractional source index.
        vec3 sourceFracIndexRC = ${f};

        // Compute the coordinators of nearest neighbor point.
        ivec3 sourceNearestRC = ivec3(
          min(inputShapeRC - 1.0, floor(sourceFracIndexRC + ${m})));

        // Should we calculate next column and row elements in 2x2 packed cell.
        bool hasNextCol = d < ${u-1};
        bool hasNextRow = coords.z < ${o-1};

        vec4 newValue = vec4(
          getAValue(b, sourceNearestRC.x, sourceNearestRC.y, d),
          hasNextCol ? getAValue(b, sourceNearestRC.x, sourceNearestRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceNearestRC.x, sourceNearestRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceNearestRC.x, sourceNearestRC.z, d + 1) : 0.0);

        setOutput(newValue);
      }
    `}};function Xq(r){let{inputs:t,backend:e,attrs:o}=r,{images:n}=t,{alignCorners:s,halfPixelCenters:a,size:i}=o,[p,u]=i,c=P().getBool("WEBGL_PACK_IMAGE_OPERATIONS")?new Mh(n.shape,p,u,s,a):new Ph(n.shape,p,u,s,a);return e.runWebGLProgram(c,[n],n.dtype)}var pE={kernelName:Fn,backendName:"webgl",kernelFunc:Xq};var Lh=class{constructor(t,e,o){this.variableNames=["dy"],this.outputShape=[],this.outputShape=e;let[,n,s]=e,[,a,i]=t,p=[o&&a>1?n-1:n,o&&i>1?s-1:s],u=[o&&a>1?a-1:a,o&&i>1?i-1:i],c=p[0]/u[0],l=p[1]/u[1],m=1/c,f=1/l,d=Math.ceil(m)*2+2,h=Math.ceil(f)*2+2;this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        int r = coords[1];
        int c = coords[2];

        float accumulator = 0.0;

        const float heightScale = float(${c});
        const float widthScale = float(${l});

        const float invHeightScale = float(${m});
        const float invWidthScale = float(${f});

        const int winHeight = int(${d});
        const int winWidth = int(${h});

        // Compute bounds for where in dy we will look
        float startRLerp = floor(float(r) * invHeightScale);
        int startDyR = int(floor(startRLerp - float(winHeight / 2)));

        float startCLerp = floor(float(c) * invWidthScale);
        int startDyC = int(floor(startCLerp - float(winWidth / 2)));

        // Loop over dy
        for (int dyROffset = 0; dyROffset < winHeight; dyROffset++) {
          int dyR = dyROffset + startDyR;

          // Guard against the window exceeding the bounds of dy
          if (dyR < 0 || dyR >= ${a}) {
            continue;
          }

          for (int dyCOffset = 0; dyCOffset < winWidth; dyCOffset++) {
            int dyC = dyCOffset + startDyC;

            // Guard against the window exceeding the bounds of dy
            if (dyC < 0 || dyC >= ${i}) {
              continue;
            }

            float sourceFracRow =
              float(${p[0]}) *
                (float(dyR) / float(${u[0]}));

            float sourceFracCol =
                float(${p[1]}) *
                  (float(dyC) / float(${u[1]}));

            int sourceNearestRow = int(min(
                float(int(${n}) - 1),
                ${o} ? float(round(sourceFracRow)) :
                                  float(floor(sourceFracRow))));

            int sourceNearestCol = int(min(
                float(int(${s}) - 1),
                ${o} ? float(round(sourceFracCol)) :
                                  float(floor(sourceFracCol))));

            if (r == sourceNearestRow && c == sourceNearestCol) {
              accumulator += getDy(b, dyR, dyC, d);
            }
          }
        }
        // End loop over dy

        setOutput(accumulator);
      }
    `}};function Yq(r){let{inputs:t,backend:e,attrs:o}=r,{images:n,dy:s}=t,{alignCorners:a}=o,i=new Lh(s.shape,n.shape,a);return e.runWebGLProgram(i,[s],s.dtype)}var cE={kernelName:Ac,backendName:"webgl",kernelFunc:Yq};var Bh=class{constructor(t,e){this.variableNames=["x"];let o=t.length;if(o>4)throw new Error(`WebGL backend: Reverse of rank-${o} tensor is not yet supported`);if(this.outputShape=t,o===1){this.userCode=`
        void main() {
          int coord = getOutputCoords();
          setOutput(getX(${t[0]} - coord - 1));
        }
      `;return}let n=i=>e.indexOf(i)!==-1&&t[i]!==1?`${t[i]} - coords[${i}] - 1`:`coords[${i}]`,s=t.map((i,p)=>n(p)).join(","),a=vt(o);this.userCode=`
      void main() {
        ${a} coords = getOutputCoords();
        setOutput(getX(${s}));
      }
    `}};var Vh=class{constructor(t,e){this.variableNames=["x"],this.packedInputs=!0,this.packedOutput=!0;let o=t.length;if(o>4)throw new Error(`WebGL backend: Reverse of rank-${o} tensor is not yet supported`);this.outputShape=t;let n=be("rc",o),s=`${n[o-1]} + 1 < ${this.outputShape[o-1]}`,a=`${n[o-2]} + 1 < ${this.outputShape[o-2]}`,i=vt(o);o===1?this.userCode=`
        void main(){
          int rc = getOutputCoords();
          vec4 result = vec4(0.);
          result.r = getChannel(getX(${t[0]} - rc - 1),
            ${t[0]} - rc - 1);
          if(${s}){
              result.g = getChannel(getX(${t[0]} - (rc  + 1) - 1),
                ${t[0]} - (rc  + 1) - 1);
          }
          setOutput(result);
        }
      `:this.userCode=`
        void main() {
          ${i} rc = getOutputCoords();
          vec4 result = vec4(0.);
          result.r = ${p(n.slice())};
          if(${s}){
            result.g = ${u(n.slice())};
          }
          if(${a}) {
            result.b = ${c(n.slice())};
            if(${s}) {
              result.a = ${l(n.slice())};
            }
          }
          setOutput(result);
        }
    `;function p(d){return m(d)}function u(d){return d[o-1]="("+d[o-1]+" + 1)",m(d)}function c(d){return d[o-2]="("+d[o-2]+" + 1)",m(d)}function l(d){return d[o-1]="("+d[o-1]+" + 1)",d[o-2]="("+d[o-2]+" + 1)",m(d)}function m(d){let h=t.map((b,w)=>f(w,d)),g=h.join(","),x=h.slice(-2).join(",");return`getChannel(getX(${g}), vec2(${x}))`}function f(d,h){return e.indexOf(d)!==-1&&t[d]!==1?`${t[d]} - ${h[d]} - 1`:`${h[d]}`}}};function Qq(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{dims:s}=o,a=n.shape.length,i=y.parseAxisParam(s,n.shape);if(a===0)return we({inputs:{x:n},backend:e});let p=P().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new Vh(n.shape,i):new Bh(n.shape,i);return e.runWebGLProgram(p,[n],n.dtype)}var lE={kernelName:Mn,backendName:"webgl",kernelFunc:Qq};var Wh=class{constructor(t,e){this.variableNames=["Image"],this.outputShape=[],this.customUniforms=[{name:"params",type:"vec4"}];let o=t[1],n=t[2];this.outputShape=t;let s="";typeof e=="number"?s=`float outputValue = ${e.toFixed(2)};`:s=`
        vec3 fill = vec3(${e.join(",")});
        float outputValue = fill[coords[3]];`,this.userCode=`
        void main() {
          ivec4 coords = getOutputCoords();
          int x = coords[2];
          int y = coords[1];
          float coordXFloat = (float(x) - params[0]) * params[3] -
            (float(y) - params[1]) * params[2];
          float coordYFloat = (float(x) - params[0]) * params[2] +
            (float(y) - params[1]) * params[3];
          int coordX = int(round(coordXFloat + params[0]));
          int coordY = int(round(coordYFloat + params[1]));
          ${s}
          if(coordX >= 0 && coordX < ${n} && coordY >= 0 && coordY < ${o}) {
            outputValue = getImage(coords[0], coordY, coordX, coords[3]);
          }
          setOutput(outputValue);
        }
    `}};var mE={kernelName:Yn,backendName:"webgl",kernelFunc:({inputs:r,attrs:t,backend:e})=>{let{image:o}=r,{radians:n,fillValue:s,center:a}=t,i=e,p=new Wh(o.shape,s),[u,c]=v.getImageCenter(a,o.shape[1],o.shape[2]),l=[[u,c,Math.sin(n),Math.cos(n)]];return i.runWebGLProgram(p,[o],o.dtype,l)}};var Zq=`
  // OpenGL ES does not support round function.
  // The algorithm is based on banker's rounding.
  float base = floor(x);
  if ((x - base) < 0.5) {
    return floor(x);
  } else if ((x - base) > 0.5) {
    return ceil(x);
  } else {
    if (mod(base, 2.0) == 0.0) {
      return base;
    } else {
      return base + 1.0;
    }
  }
`,Jq=mt({opSnippet:Zq}),fE={kernelName:Ln,backendName:"webgl",kernelFunc:Jq};var tK="return inversesqrt(x);",eK=mt({opSnippet:tK,cpuKernelImpl:jN}),dE={kernelName:Bn,backendName:"webgl",kernelFunc:eK};var nc=class{constructor(t,e,o,n,s,a,i=!0){this.variableNames=["updates","indices","defaultValue"],this.outputShape=a;let p=vt(s.length),u=vt(a.length),c="";o===1?c="i":o===2&&(c="i, j");let l=`getIndices(${c})`,m="";n===1?m="i":n===2&&(m="i, coords[1]");let f=`getUpdates(${m})`,d=e>1?"strides[j]":"strides";this.userCode=`
        ${p} strides = ${p}(${s});

        void main() {
          ${u} coords = getOutputCoords();
          float sum = 0.0;
          bool found = false;
          for (int i = 0; i < ${t}; i++) {
            int flattenedIndex = 0;
            for (int j = 0; j < ${e}; j++) {
              int index = round(${l});
              flattenedIndex += index * ${d};
            }
            if (flattenedIndex == coords[0]) {
              sum += ${f};
              found = true;
            }
          }
          setOutput(mix(getDefaultValue(), sum, float(found)));
        }
      `}};function rK(r){let{inputs:t,backend:e,attrs:o}=r,{indices:n,updates:s}=t,{shape:a}=o,{sliceRank:i,numUpdates:p,sliceSize:u,strides:c,outputSize:l}=v.calculateShapes(s,n,a),m=[l/u,u];if(l===0)return e.makeTensorInfo(a,n.dtype);let f=J({inputs:{x:n},backend:e,attrs:{shape:[p,i]}}),d=J({inputs:{x:s},backend:e,attrs:{shape:[p,u]}}),h=e.makeTensorInfo([],"float32",new Float32Array([0])),g=new nc(p,i,f.shape.length,d.shape.length,c,m),x=e.runWebGLProgram(g,[d,f,h],d.dtype),b=J({inputs:{x},backend:e,attrs:{shape:a}});return e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(d),e.disposeIntermediateTensorInfo(x),e.disposeIntermediateTensorInfo(h),b}var hE={kernelName:Vn,backendName:"webgl",kernelFunc:rK};var zh=class{constructor(t,e,o,n){this.variableNames=["sortedSequence","values"],this.customUniforms=[{name:"numInputs",type:"int"}],this.outputShape=[t,o];let s="while (left < right) {",a=`for (int i = 0; i < ${Math.ceil(Math.log2(e+1))}; ++i) { if (left >= right) break;`,i=P().getNumber("WEBGL_VERSION")===2?s:a,p=n==="left"?"<":"<=";this.userCode=`
       int findBound(int batch, float value) {
         int left = 0;
         int right = numInputs;
         int mid;
         ${i}
           mid = (left + right) / 2;
           if (getSortedSequence(batch, mid) ${p} value) {
             left = mid + 1;
           } else {
             right = mid;
           }
         }
         return right;
       }

       void main() {
         ivec2 coords = getOutputCoords();
         int batch = coords[0];
         int valueIndex = coords[1];

         float value = getValues(batch, valueIndex);

         setOutput(float(findBound(batch, value)));
       }
     `}};function oK(r){let{inputs:t,backend:e,attrs:o}=r,{sortedSequence:n,values:s}=t,{side:a}=o,i=new zh(n.shape[0],n.shape[1],s.shape[1],a),p=[[n.shape[1]]];return e.runWebGLProgram(i,[n,s],"int32",p)}var gE={kernelName:zi,backendName:"webgl",kernelFunc:oK};var Gh=class{constructor(t,e,o){this.variableNames=["c","a","b"],this.outputShape=e;let n,s;if(o>4)throw Error(`Where for rank ${o} is not yet supported`);if(o===1)s="resRC",n="resRC";else{let i=["resRC.x","resRC.y","resRC.z","resRC.w"],p=[],u=[];for(let c=0;c<e.length;c++)u.push(`${i[c]}`),c<t&&p.push(`${i[c]}`);n=p.join(),s=u.join()}let a=vt(o);this.userCode=`
      void main() {
        ${a} resRC = getOutputCoords();
        float cVal = getC(${n});
        if (cVal >= 1.0) {
          setOutput(getA(${s}));
        } else {
          setOutput(getB(${s}));
        }
      }
    `}};function nK(r){let{inputs:t,backend:e}=r,{condition:o,t:n,e:s}=t,a=new Gh(o.shape.length,n.shape,n.shape.length);return e.runWebGLProgram(a,[o,n,s],Ie(n.dtype,s.dtype))}var xE={kernelName:Ws,backendName:"webgl",kernelFunc:nK};var sK=`
  // Stable and Attracting Fixed Point (0, 1) for Normalized Weights.
  // see: https://arxiv.org/abs/1706.02515
  float scaleAlpha = ${v.SELU_SCALEALPHA};
  float scale = ${v.SELU_SCALE};
  return (x >= 0.0) ? scale * x : scaleAlpha * (exp(x) - 1.0);
`,aK=mt({opSnippet:sK}),yE={kernelName:Wa,backendName:"webgl",kernelFunc:aK};var iK=lo+`
  return 1.0 / (1.0 + exp(-1.0 * x));
`,uK=`
  vec4 result = 1.0 / (1.0 + exp(-1.0 * x));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,pK=mt({opSnippet:iK,packedOpSnippet:uK,cpuKernelImpl:YN}),bE={kernelName:Wn,backendName:"webgl",kernelFunc:pK};var cK=`
  if (isnan(x)) { return 0.0; }
  return sign(x);
`,lK=mt({opSnippet:cK}),wE={kernelName:Ga,backendName:"webgl",kernelFunc:lK};var mK=lo+`
  return sin(x);
`,fK=mt({opSnippet:mK}),IE={kernelName:"Sin",backendName:"webgl",kernelFunc:fK};var dK=`
  float e2x = exp(x);
  return (e2x - 1.0 / e2x) / 2.0;
`,hK=mt({opSnippet:dK}),CE={kernelName:za,backendName:"webgl",kernelFunc:hK};var gK=`
  float epsilon = 1.1920928955078125e-7;
  float threshold = log(epsilon) + 2.0;

  bool too_large = x > -threshold;
  bool too_small = x < threshold;

  float result;
  float exp_x = exp(x);

  if (too_large){
    result = x;
  }
  else if (too_small){
    result = exp_x;
  }
  else{
    result = log(exp_x + 1.0);
  }
  return result;
`,xK=mt({opSnippet:gK}),SE={kernelName:Ua,backendName:"webgl",kernelFunc:xK};var yK=r=>{let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{blockShape:s,paddings:a}=o;y.assert(n.shape.length<=4,()=>"spaceToBatchND for rank > 4 with a WebGL backend not implemented yet");let i=s.reduce((x,b)=>x*b),p=[[0,0]];p.push(...a);for(let x=1+s.length;x<n.shape.length;++x)p.push([0,0]);let u=[],c=SI({inputs:{x:n},backend:e,attrs:{paddings:p,constantValue:0}}),l=v.getReshaped(c.shape,s,i,!1),m=v.getPermuted(l.length,s.length,!1),f=v.getReshapedPermuted(c.shape,s,i,!1),d=J({inputs:{x:c},backend:e,attrs:{shape:l}}),h=ue({inputs:{x:d},backend:e,attrs:{perm:m}}),g=J({inputs:{x:h},backend:e,attrs:{shape:f}});return u.push(c),u.push(d),u.push(h),u.forEach(x=>e.disposeIntermediateTensorInfo(x)),g},vE={kernelName:Hs,backendName:"webgl",kernelFunc:yK};function bK(r){let{inputs:t,backend:e}=r,{indices:o,values:n,denseShape:s,defaultValue:a}=t;if(s.shape.length!==1)throw new Error(`Dense shape must be a vector, saw:
         ${s.shape}`);if(o.shape.length!==2)throw new Error(`Indices must be a matrix, saw:
         ${o.shape}`);if(n.shape.length!==1)throw new Error(`Values must be a vector, saw:
         ${n.shape}`);if(a.shape.length!==0)throw new Error(`Default value must be a scalar, saw:
        ${a.shape}`);let i=e.readSync(o.dataId),p=e.readSync(n.dataId),u=e.readSync(s.dataId),c=e.readSync(a.dataId)[0],[l,m,f,d,h]=ZN(i,o.shape,o.dtype,p,n.dtype,u,c);return[e.makeTensorInfo(m,o.dtype,l),e.makeTensorInfo([m[0]],n.dtype,f),e.makeTensorInfo([d.length],"bool",new Uint8Array(d.map(g=>Number(g)))),e.makeTensorInfo([h.length],o.dtype,new Int32Array(h))]}var TE={kernelName:Ks,backendName:"webgl",kernelFunc:bK};function wK(r){let{inputs:t,backend:e}=r,{inputIndices:o,inputShape:n,newShape:s}=t;if(o.shape.length!==2)throw new Error(`Input indices should be a matrix but received shape ${o.shape}`);if(n.shape.length!==1)throw new Error(`Input shape should be a vector but received shape ${n.shape}`);if(s.shape.length!==1)throw new Error(`Target shape should be a vector but received shape ${s.shape}`);let a=Array.from(e.readSync(n.dataId)),i=e.readSync(o.dataId),p=Array.from(e.readSync(s.dataId)),[u,c,l]=JN(i,o.shape,o.dtype,a,p);return[e.makeTensorInfo(c,o.dtype,u),e.makeTensorInfo([l.length],s.dtype,new Int32Array(l))]}var NE={kernelName:Un,backendName:"webgl",kernelFunc:wK};function IK(r){let{inputs:t,backend:e}=r,{data:o,indices:n,segmentIds:s}=t;if(o.shape.length<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(n.shape.length!==1)throw new Error(`Indices should be a vector but received shape
              ${n.shape}`);if(s.shape.length!==1)throw new Error(`Segment ids should be a vector but received shape
              ${s.shape}`);let a=e.readSync(o.dataId),i=e.readSync(n.dataId),p=e.readSync(s.dataId),[u,c]=Nd(a,o.shape,o.dtype,i,p,!0);return e.makeTensorInfo(c,o.dtype,u)}var kE={kernelName:js,backendName:"webgl",kernelFunc:IK};function CK(r){let{inputs:t,backend:e}=r,{data:o,indices:n,segmentIds:s}=t;if(o.shape.length<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(n.shape.length!==1)throw new Error(`Indices should be a vector but received shape
             ${n.shape}`);if(s.shape.length!==1)throw new Error(`Segment ids should be a vector but received shape
             ${s.shape}`);let a=e.readSync(o.dataId),i=e.readSync(n.dataId),p=e.readSync(s.dataId),[u,c]=Nd(a,o.shape,o.dtype,i,p);return e.makeTensorInfo(c,o.dtype,u)}var _E={kernelName:Xs,backendName:"webgl",kernelFunc:CK};function SK(r){let{inputs:t,backend:e,attrs:o}=r,{sparseIndices:n,sparseValues:s,defaultValue:a}=t,{outputShape:i}=o,{sliceRank:p,numUpdates:u,sliceSize:c,strides:l,outputSize:m}=v.calculateShapes(s,n,i),f=!1;if(s.dtype==="string"){let x=e.bufferSync(n),b=e.bufferSync(s),w=y.decodeString(e.readSync(a.dataId)[0]),I=XN(x,b,i,m,c,u,p,l,w,f);return e.makeTensorInfo(i,I.dtype,I.values)}let d=new nc(u,p,n.shape.length,s.shape.length,l,[m,1],f),h=e.runWebGLProgram(d,[s,n,a],s.dtype),g=J({inputs:{x:h},backend:e,attrs:{shape:i}});return e.disposeIntermediateTensorInfo(h),g}var EE={kernelName:Gi,backendName:"webgl",kernelFunc:SK};function vK(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{numOrSizeSplits:s,axis:a}=o,i=y.parseAxisParam(a,n.shape)[0],p=v.prepareSplitSize(n,s,i),u=n.shape.length,c=new Array(u).fill(0),l=n.shape.slice();return p.map(m=>{let f=[...l];f[i]=m;let d=Lo({inputs:{x:n},backend:e,attrs:{begin:c,size:f}});return c[i]+=m,d})}var $E={kernelName:qs,backendName:"webgl",kernelFunc:vK};var AE="return sqrt(x);",TK=mt({opSnippet:AE,packedOpSnippet:AE,cpuKernelImpl:t1}),RE={kernelName:zn,backendName:"webgl",kernelFunc:TK};var NK="return x * x;",kK=mt({opSnippet:NK}),DE={kernelName:Ui,backendName:"webgl",kernelFunc:kK};var FE="return (a - b) * (a - b);",_K=Yt({opSnippet:FE,packedOpSnippet:FE}),OE={kernelName:Hn,backendName:"webgl",kernelFunc:_K};function EK({inputs:r,attrs:t,backend:e}){let{x:o}=r,n=Ee+`
    return x > 0.0 ? 1.0 : float(${t.alpha});
  `,s=new or(o.shape,n);return e.runWebGLProgram(s,[o],o.dtype)}var PE={kernelName:Co,backendName:"webgl",kernelFunc:EK};var Uh=class{constructor(t,e,o){this.variableNames=["x"],this.outputShape=o;let n=o.length,s=vt(o.length),a=vt(o.length),i="";if(n===1)i="coords * strides + begin";else{let p=0;i=o.map((u,c)=>(p++,o.length===1?`coords * strides[${c}] + begin[${c}]`:`coords[${p-1}] * strides[${c}] + begin[${c}]`)).join(",")}this.userCode=`
      ${s} begin = ${s}(${t});
      ${s} strides = ${s}(${e});

      void main() {
        ${a} coords = getOutputCoords();
        setOutput(getX(${i}));
      }
    `}};function $K(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{begin:s,end:a,strides:i,beginMask:p,endMask:u,ellipsisMask:c,newAxisMask:l,shrinkAxisMask:m}=o,{finalShapeSparse:f,finalShape:d,isIdentity:h,sliceDim0:g,isSimpleSlice:x,begin:b,end:w,strides:I}=ie.sliceInfo(n.shape,s,a,i,p,u,c,l,m),N;if(h)N=J({inputs:{x:n},backend:e,attrs:{shape:d}});else if(g||x){y.assert(n.shape.length>=1,()=>`Input must have rank at least 1, got: ${n.shape.length}`);let $=ie.computeOutShape(b,w,I),A=Lo({inputs:{x:n},backend:e,attrs:{begin:b,size:$}});N=J({inputs:{x:A},backend:e,attrs:{shape:d}}),e.disposeIntermediateTensorInfo(A)}else if(e.shouldExecuteOnCPU([n])){let A=e.readSync(n.dataId),F=pt(n.shape,n.dtype,A),O=e1(f,F,I,b);N=e.makeTensorInfo(d,n.dtype,O.values)}else{let A=new Uh(b,I,f);N=e.runWebGLProgram(A,[n],n.dtype)}let E=J({inputs:{x:N},backend:e,attrs:{shape:d}});return e.disposeIntermediateTensorInfo(N),E}var ME={kernelName:qn,backendName:"webgl",kernelFunc:$K};function AK(r){let{inputs:t,backend:e,attrs:o}=r,{separator:n,nGramWidths:s,leftPad:a,rightPad:i,padWidth:p,preserveShortSequences:u}=o,{data:c,dataSplits:l}=t,m=e.readSync(c.dataId),f=e.readSync(l.dataId),[d,h]=r1(m,f,n,s,a,i,p,u);return[e.makeTensorInfo([d.length],"string",d),e.makeTensorInfo(l.shape,"int32",h)]}var LE={kernelName:Ys,backendName:"webgl",kernelFunc:AK};function RK(r){let{inputs:t,backend:e,attrs:o}=r,{skipEmpty:n}=o,{input:s,delimiter:a}=t;if(s.dtype!=="string")throw new Error("Input must be of datatype string");if(s.shape.length!==1)throw new Error(`Input must be a vector, got shape: ${s.shape}`);if(a.shape.length!==0)throw new Error(`Delimiter must be a scalar, got shape: ${a.shape}`);let i=e.readSync(s.dataId),p=e.readSync(a.dataId)[0],[u,c,l]=o1(i,p,n),m=c.length;return[e.makeTensorInfo([m,2],"int32",u),e.makeTensorInfo([m],"string",c),e.makeTensorInfo([2],"int32",new Int32Array(l))]}var BE={kernelName:Qs,backendName:"webgl",kernelFunc:RK};function DK(r){let{inputs:t,backend:e,attrs:o}=r,{numBuckets:n}=o,{input:s}=t;if(s.dtype!=="string")throw new Error("Input must be of datatype string");if(n<=0)throw new Error("Number of buckets must be at least 1");let a=e.readSync(s.dataId),i=n1(a,n);return e.makeTensorInfo(s.shape,"int32",i)}var VE={kernelName:Zs,backendName:"webgl",kernelFunc:DK};var FK="return tan(x);",OK=mt({opSnippet:FK}),WE={kernelName:"Tan",backendName:"webgl",kernelFunc:OK};var PK=`
  float e2x = exp(-2.0 * abs(x));
  return sign(x) * (1.0 - e2x) / (1.0 + e2x);
`,MK=mt({opSnippet:PK}),zE={kernelName:Kn,backendName:"webgl",kernelFunc:MK};var Hh=class{constructor(t,e){this.variableNames=["A"];let o=new Array(t.length);for(let a=0;a<o.length;a++)o[a]=t[a]*e[a];this.outputShape=o,this.rank=o.length;let n=vt(this.rank),s=LK(t);this.userCode=`
      void main() {
        ${n} resRC = getOutputCoords();
        setOutput(getA(${s}));
      }
    `}};function LK(r){let t=r.length;if(t>5)throw Error(`Tile for rank ${t} is not yet supported`);if(t===1)return`imod(resRC, ${r[0]})`;let e=["resRC.x","resRC.y","resRC.z","resRC.w","resRC.u"],o=[];for(let n=0;n<r.length;n++)o.push(`imod(${e[n]}, ${r[n]})`);return o.join()}function TI(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{reps:s}=o;if(n.dtype==="string"||n.shape.length>5){let p=e.readSync(n.dataId),u=n.dtype==="string"?p.map(m=>y.decodeString(m)):p,c=pt(n.shape,n.dtype,u),l=a1(c,s);return e.makeTensorInfo(l.shape,l.dtype,l.values)}let a=new Hh(n.shape,s);return e.runWebGLProgram(a,[n],n.dtype)}var GE={kernelName:Xr,backendName:"webgl",kernelFunc:TI};var qh=class{constructor(t){this.variableNames=["x","indices"],this.customUniforms=[{name:"n",type:"int"},{name:"firstPass",type:"int"},{name:"negativeInf",type:"float"},{name:"dir",type:"int"},{name:"inc",type:"int"}],this.outputShape=t,this.userCode=`
       void main() {
         ivec2 coords = getOutputCoords();
         int batch = coords[0];
         int elemIdx = coords[1];

         // We compare elements pair-wise within a group of size 2 * inc.
         // The comparing rule for each group alternates between ascending
         // and descending. Within each group, we compare each pair at
         // positions i and i+inc. To decide whether an element at position i
         // is x0 or x1, we mod it by 2 * inc, if the result is smaller than
         // inc, it is in the first half of the group, we denote it as x0,
         // otherwise we denote it as x1.
         // For example, as shown in the Bitonic top K paper referenced above,
         // Figure5(a) shows that element[1] is in the
         // second half of the group when group size is 2, but it is in the
         // first half of the group when group size is 4.

         bool isFirstInPair = imod(elemIdx, 2 * inc) < inc;
         int i = isFirstInPair ? elemIdx : elemIdx - inc;

         int i0 = firstPass == 1 ? i : int(getIndices(batch, i));
         int i1 = firstPass == 1 ? i + inc : int(getIndices(batch, i + inc));
         float x0 = i0 < n ? getX(batch, i0) : negativeInf;
         float x1 = i1 < n ? getX(batch, i1) : negativeInf;

         // Denotes which direction indices are in (ascending or descending).
         bool reverse = imod(elemIdx, 2 * dir) >= dir;
         bool isGreater = x0 > x1 || (x0 == x1 && i1 > i0);
         if (reverse == isGreater) { // Elements in opposite order of direction
           int iTemp = i0;
           i0 = i1;
           i1 = iTemp;
         }
         if (isFirstInPair) {
            setOutput(float(i0));
         } else {
            setOutput(float(i1));
         }
       }
     `}},Kh=class{constructor(t){this.variableNames=["x","indices"],this.customUniforms=[{name:"n",type:"int"},{name:"firstPass",type:"int"},{name:"k",type:"int"}],this.outputShape=t,this.userCode=`
    void main() {
         // Takes max of indices (0, k), (1, k + 1), (2, k + 2) ...
         ivec2 coords = getOutputCoords();
         int batch = coords[0];
         int elemIdx = coords[1];

         // The output size is half of the previous size.
         // If the previous sequence is | | | | _ _ _ _  | | | |  _ _ _ _ (k=4),
         // we only need to output the indices at positions |, the indices at
         // positions _ can be thrown away, see Figure5(b) After Phase 2
         // (Merge phase) in the Bitonic Top K paper referenced above.
         // For example, the paper shows we only need to output the orange bars.
         // The output sequence should look like this | | | | | | | |.
         // Because the sequence is halved, to map the output index back
         // to the previous sequence to find the corresponding value,
         // we need to double the index. When we double the index,
         // we basically interpolate a position, so 2i looks like
         // | _ | _ | _ | _ | _ | _ | _. We move the | to the first k position
         // of each 2k positions by - elemIdx % k. E.g. for output at
         // index 4,5,6,7, we want to get the corresponding element at
         // original index 8,9,10,11, for output at index 8,9,10,11,
         // we want to get the corresponding element at original index
         // 16,17,18,19, so on and so forth.

         int i = elemIdx < k ? elemIdx : (elemIdx * 2 - imod(elemIdx, k));
         int i0 = firstPass == 1 ? i : int(getIndices(batch, i));
         int i1 = firstPass == 1 ? i + k : int(getIndices(batch, i + k));

         float x0 = getX(batch, i0);
         float x1 = i1 < n ? getX(batch, i1) : x0;

         setOutput(x0 >= x1 ? float(i0) : float(i1));
       }
     `}};function Ju(r,t){t!==null&&r.disposeIntermediateTensorInfo(t)}function UE(r){let t=1;for(;t<r;)t*=2;return t}function BK(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{k:s,sorted:a}=o,i=P().getNumber("TOPK_LAST_DIM_CPU_HANDOFF_SIZE_THRESHOLD"),p=P().getNumber("TOPK_K_CPU_HANDOFF_THRESHOLD"),u=n.shape,c=u[u.length-1];if(e.shouldExecuteOnCPU([n])||c<i||s>p){let O=e.readSync(n.dataId),[M,L]=i1(O,u,n.dtype,s,a);return[e.makeTensorInfo(M.shape,M.dtype,M.values),e.makeTensorInfo(L.shape,L.dtype,L.values)]}if(s===0)return u[u.length-1]=0,[e.makeTensorInfo(u,n.dtype,[]),e.makeTensorInfo(u,"int32",[])];if(c===1)return[n,wa({attrs:{shape:u,dtype:"int32",value:0},backend:e})];let l=e.texData.get(n.dataId),m=l!==null&&l.isPacked,f=m?e.unpackTensor(n):n,h=y.sizeFromShape(u)/c,g=J({inputs:{x:f},attrs:{shape:[h,c]},backend:e});m&&Ju(e,f);let x=UE(s),b=UE(c),w=null,I=()=>w===null?[g,g]:[g,w],N=(O,M,L)=>{let V=I(),G=new qh(L),H=[[c],[w===null?1:0],[Number.NEGATIVE_INFINITY],[O],[M]],q=w;w=e.runWebGLProgram(G,V,"int32",H),Ju(e,q)};for(let O=1;O<x;O*=2){let M=O*2;for(let L=O;L>=1;L/=2)N(M,L,[h,b])}for(let O=b;O>x;O/=2){let M=I(),L=new Kh([h,O/2]),G=[[c],[w===null?1:0],[x]],z=w;w=e.runWebGLProgram(L,M,"int32",G),Ju(e,z);let H=x/2,q=H*2;for(let K=H;K>=1;K/=2)N(q,K,w.shape)}let E=w;w=Lo({inputs:{x:w},backend:e,attrs:{begin:0,size:[h,s]}}),Ju(e,E);let $=yI({inputs:{x:g,indices:w},backend:e,attrs:{axis:1,batchDims:1}});Ju(e,g);let A=u.slice(0,-1);A.push(s),E=w,w=J({inputs:{x:w},attrs:{shape:A},backend:e}),Ju(e,E);let F=$;return $=J({inputs:{x:$},attrs:{shape:A},backend:e}),Ju(e,F),[$,w]}var HE={kernelName:jn,backendName:"webgl",kernelFunc:BK};var jh=class{constructor(t,e,o,n,s,a){this.variableNames=["Image","Transforms"],this.outputShape=a;let i=o==="nearest"?1:2,p;switch(n){case"constant":p=1;break;case"reflect":p=2;break;case"wrap":p=3;break;case"nearest":p=4;break;default:p=1;break}this.userCode=`
            float mapCoord(float outCoord, float len) {
              float inCoord = outCoord;
              if(${p} == 2) {
                if (inCoord < 0.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz2 = 2.0 * len;
                    if (inCoord < sz2) {
                      inCoord = sz2 * float(int(float(-inCoord / sz2))) +
                      inCoord;
                    }
                    inCoord = inCoord < -len ? inCoord + sz2 : -inCoord - 1.0;
                  }
                } else if (inCoord > len - 1.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz2 = 2.0 * len;
                    inCoord -= sz2 * float(int(float(inCoord / sz2)));
                    if (inCoord >= len) {
                      inCoord = sz2 - inCoord - 1.0;
                    }
                  }
                }
                return clamp(inCoord, 0.0, len - 1.0);
              } else if (${p} == 3) {
                if (inCoord < 0.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz = len - 1.0;
                    inCoord += len * (float(int(float(-inCoord / sz))) + 1.0);
                  }
                } else if (inCoord > len - 1.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz = len - 1.0;
                    inCoord -= len * float(int(float(inCoord / sz)));
                  }
                }
                return clamp(inCoord, 0.0, len - 1.0);
              } else if (${p} == 4) {
                return clamp(outCoord, 0.0, len - 1.0);
              } else {
                return outCoord;
              }
            }

            float readWithFillValue(int batch, int coordY, int coordX,
              int channel) {
              float outputValue;
              if (0 <= coordY && coordY < ${t} && 0 <= coordX && coordX < ${e}) {
                  outputValue = getImage(batch, coordY, coordX, channel);
              } else {
                outputValue = float(${s});
              }
              return outputValue;
            }

            void main() {
              ivec4 coords = getOutputCoords();
              float outputValue;
              int batch = coords[0];
              int x = coords[2];
              int y = coords[1];
              int channel = coords[3];
              float xf = float(x);
              float yf = float(y);
              float a1 = getTransforms(batch, 0);
              float a2 = getTransforms(batch, 1);
              float a3 = getTransforms(batch, 2);
              float b1 = getTransforms(batch, 3);
              float b2 = getTransforms(batch, 4);
              float b3 = getTransforms(batch, 5);
              float c1 = getTransforms(batch, 6);
              float c2 = getTransforms(batch, 7);
              float projection = c1 * xf + c2 * yf + 1.0;
              if (projection == 0.0) {
                outputValue = float(${s});
              } else {
                float inX = (a1 * xf + a2 * yf + a3) / projection;
                float inY = (b1 * xf + b2 * yf + b3) / projection;
                float mapX = mapCoord(inX, float(${e}));
                float mapY = mapCoord(inY, float(${t}));

                if (${i} == 1) {
                  int coordY = int(round(mapY));
                  int coordX = int(round(mapX));
                  outputValue = readWithFillValue(batch, coordY, coordX,
                    channel);
                } else {
                  float yFloor = floor(mapY);
                  float xFloor = floor(mapX);
                  float yCeil = yFloor + 1.0;
                  float xCeil = xFloor + 1.0;
                  float valueYFloor = (xCeil - mapX) *
                  readWithFillValue(batch, int(yFloor), int(xFloor), channel) +
                  (mapX - xFloor) *
                  readWithFillValue(batch, int(yFloor), int(xCeil), channel);
                  float valueYCeil = (xCeil - mapX) *
                  readWithFillValue(batch, int(yCeil), int(xFloor), channel) +
                  (mapX - xFloor) *
                  readWithFillValue(batch, int(yCeil), int(xCeil), channel);
                  outputValue = (yCeil - mapY) * valueYFloor +
                  (mapY - yFloor) * valueYCeil;
                }
              }
              setOutput(outputValue);
            }
        `}};function VK(r){let{inputs:t,backend:e,attrs:o}=r,{image:n,transforms:s}=t,{interpolation:a,fillMode:i,fillValue:p,outputShape:u}=o,[c,l,m,f]=n.shape,[d,h]=u??[l,m],g=[c,d,h,f],x=new jh(l,m,a,i,p,g);return e.runWebGLProgram(x,[n,s],"float32")}var qE={kernelName:Xn,backendName:"webgl",kernelFunc:VK};function WK(r){let{inputs:t,attrs:e,backend:o}=r,{axis:n}=e,{x:s}=t;ms(s,"unique"),console.warn("WARNING: ","UI might be locked temporarily as data is being downloaded");let a=o.readSync(s.dataId),{outputValues:i,outputShape:p,indices:u}=u1(a,n,s.shape,s.dtype);return[o.makeTensorInfo(p,s.dtype,i),o.makeTensorInfo([u.length],"int32",u)]}var KE={kernelName:Hi,backendName:"webgl",kernelFunc:WK};function zK(r){let{inputs:t,backend:e,attrs:o}=r,{value:n}=t,{axis:s}=o;s<0&&(s+=n.shape.length);let a=n,i=a.shape.length,p=n.shape[s],u=new Array(i-1),c=0;for(let h=0;h<i;h++)h!==s&&(u[c++]=a.shape[h]);let l=[],m=new Array(i).fill(0),f=a.shape.slice();f[s]=1;let d=new Array(p);for(let h=0;h<d.length;h++){m[s]=h;let g=Lo({inputs:{x:a},backend:e,attrs:{begin:m,size:f}}),x=J({inputs:{x:g},backend:e,attrs:{shape:u}});d[h]=x,l.push(g)}return l.forEach(h=>e.disposeIntermediateTensorInfo(h)),d}var jE={kernelName:ea,backendName:"webgl",kernelFunc:zK};var Xh=class{constructor(t,e){this.variableNames=["x","segmentIds"];let o=t.windowSize,n=t.batchSize,s=t.inSize,a=t.numSegments,i=a*Math.ceil(s/o);this.outputShape=[n,i];let p="0.0",u="sumValue",c=Math.floor(o/4)*4,l=o%4,m=`
        sumValue += dot(values, segFilter);
    `,f="";s%o>0&&(f=`
        if (inIdx < 0 || inIdx >= ${s}) {
          return initializationValue;
        }
      `);let d="";s%o>0&&(d=`
        if (inIdx < 0 || inIdx >= ${s}) {
          return -1.0;
        }
      `),this.userCode=`
      const float initializationValue = ${p};

      float getValue(int batch, int inIdx) {
        ${f}
        return getX(batch, inIdx);
      }

      float getSegmentIdAtIndex(int inIdx) {
        ${d}
        return getSegmentIds(inIdx);
      }

      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = int(floor(float(outIdx) / float(
          ${a})) * float(${o}));
        int currentSeg = int(mod(float(outIdx), float(${a})));

        float sumValue = 0.0;

        for (int i = 0; i < ${c}; i += 4) {
          int inIdx = inOffset + i;
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            getValue(batch, inIdx + 3)
          );

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 1)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 2)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 3)) == currentSeg ? 1 : 0
          );

          ${m}
        }

        int inIdx = inOffset + ${c};
        if (${l===1}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            initializationValue,
            initializationValue,
            initializationValue
          );

          int inIdxSeg = int(getSegmentIdAtIndex(inIdx));

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            0,
            0,
            0
          );

          ${m}
        } else if (${l===2}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            initializationValue,
            initializationValue
          );

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 1)) == currentSeg ? 1 : 0,
              0,
              0
          );

          ${m}
        } else if (${l===3}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            initializationValue
          );

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 1)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 2)) == currentSeg ? 1 : 0,
            0
          );

          ${m}
        }
        setOutput(${u});
      }
    `}};function GK(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,segmentIds:s}=t,{numSegments:a}=o,i=n.shape.length,p=[],u=0,c=v.getAxesPermutation([u],i),l=n;c!=null&&(l=ue({inputs:{x:n},backend:e,attrs:{perm:c}}),p.push(l),u=v.getInnerMostAxes(1,i)[0]);let m=v.segment_util.computeOutShape(l.shape,u,a),f=y.sizeFromShape([l.shape[u]]),d=J({inputs:{x:l},backend:e,attrs:{shape:[-1,f]}});p.push(d);let h=ja(n.dtype),g=(I,N,E,$,A)=>{let F=I.shape[0],O=I.shape[1],M=v.segment_util.segOpComputeOptimalWindowSize(O,A),L={windowSize:M,inSize:O,batchSize:F,numSegments:A},V=new Xh(L,N),G=e.compileAndRun(V,[I,E],$);if(p.push(G),G.shape[1]===A)return G;let z=vI({backend:e,attrs:{start:0,stop:A,step:1,dtype:"float32"}}),H=TI({inputs:{x:z},backend:e,attrs:{reps:[O/M]}});return p.push(z),p.push(H),g(G,N,H,$,A)},x=g(d,"unsortedSegmentSum",s,h,a),b=J({inputs:{x},backend:e,attrs:{shape:m}}),w=b;if(c!=null){p.push(b);let I=v.getUndoAxesPermutation(c);w=ue({inputs:{x:w},backend:e,attrs:{perm:I}})}return p.forEach(I=>e.disposeIntermediateTensorInfo(I)),w}var XE={kernelName:qi,backendName:"webgl",kernelFunc:GK};var UK=[O1,M1,L1,B1,W1,z1,G1,U1,K1,j1,X1,Y1,Q1,Z1,J1,tk,ek,rk,ok,nk,sk,ik,uk,pk,fk,hk,gk,T1,yk,wk,Ik,Ck,Sk,vk,Tk,Nk,kk,_k,Ek,Rk,Dk,Fk,Ok,Pk,Mk,Lk,Bk,Vk,Wk,zk,Gk,Uk,Hk,qk,Kk,Xk,Yk,Qk,Zk,t_,e_,r_,o_,n_,s_,a_,i_,u_,v1,p_,bk,c_,l_,m_,N1,f_,d_,h_,g_,x_,y_,b_,w_,I_,C_,v_,T_,N_,k_,__,E_,A_,D_,F_,O_,P_,M_,z_,E1,G_,U_,H_,q_,ck,K_,Y_,Q_,Z_,J_,k1,tE,eE,rE,oE,lk,L_,nE,sE,aE,A1,iE,uE,pE,cE,lE,mE,fE,dE,hE,gE,xE,yE,bE,wE,IE,CE,ak,W_,SE,vE,TE,NE,kE,_E,EE,$E,RE,DE,OE,PE,ME,LE,BE,VE,V_,D1,WE,zE,GE,HE,qE,F1,KE,jE,XE,j_];for(let r of UK)Ha(r);var HK=ze.whereImpl,fm=class r extends jr{constructor(){super(),this.blockSize=48,this.firstUse=!0,this.data=new Wo(this,zr())}nextDataId(){return r.nextDataId++}write(t,e,o){this.firstUse&&(this.firstUse=!1,P().get("IS_NODE")&&v.warn(`
============================
Hi, looks like you are running TensorFlow.js in Node.js. To speed things up dramatically, install our node backend, visit https://github.com/tensorflow/tfjs-node for more details. 
============================`));let n={id:this.nextDataId()};return this.data.set(n,{values:t,dtype:o,refCount:1}),n}makeTensorInfo(t,e,o){let n;if(e==="string"&&o!=null&&o.length>0&&y.isString(o[0])){let s=o.map(a=>y.encodeString(a));n=this.write(s,t,e)}else n=this.write(o,t,e);return{dataId:n,shape:t,dtype:e}}refCount(t){return this.data.has(t)?this.data.get(t).refCount:0}incRef(t){let e=this.data.get(t);e.refCount++}decRef(t){if(this.data.has(t)){let e=this.data.get(t);e.refCount--}}move(t,e,o,n,s){this.data.set(t,{values:e,dtype:n,refCount:s})}numDataIds(){return this.data.numDataIds()}async read(t){return this.readSync(t)}readSync(t){let{dtype:e,complexTensorInfos:o}=this.data.get(t);if(e==="complex64"){let n=this.readSync(o.real.dataId),s=this.readSync(o.imag.dataId);return v.mergeRealAndImagArrays(n,s)}return this.data.get(t).values}bufferSync(t){let e=this.readSync(t.dataId);if(t.dtype==="string")try{let o=e.map(n=>y.decodeString(n));return pt(t.shape,t.dtype,o)}catch{throw new Error("Failed to decode encoded string bytes into utf-8")}return pt(t.shape,t.dtype,e)}makeOutput(t,e,o){return zr().makeTensorFromTensorInfo(this.makeTensorInfo(e,o,t),this)}disposeData(t,e=!1){if(this.data.has(t)){if(this.data.get(t).refCount--,!e&&this.data.get(t).refCount>0)return!1;let{complexTensorInfos:o}=this.data.get(t);o!=null&&(this.disposeData(o.real.dataId,!0),this.disposeData(o.imag.dataId,!0)),this.data.delete(t)}return!0}disposeIntermediateTensorInfo(t){this.disposeData(t.dataId)}async time(t){let e=y.now();return t(),{kernelMs:y.now()-e}}memory(){return{unreliable:!0,reasons:["The reported memory is an upper bound. Due to automatic garbage collection, the true allocated memory may be less."]}}where(t){j([t],"where");let e=this.readSync(t.dataId);return HK(t.shape,e)}dispose(){}floatPrecision(){return 32}epsilon(){return super.epsilon()}};fm.nextDataId=0;_u("cpu",()=>new fm,1);var NI=yt("Elu",r=>r>=0?r:Math.exp(r)-1),YE={kernelName:"Elu",backendName:"cpu",kernelFunc:NI};function kI(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{alpha:s}=o;j([n],"leakyRelu");let a=y.sizeFromShape(n.shape),i=e.data.get(n.dataId).values,p=y.getTypedArrayFromDType("float32",a);for(let u=0;u<i.length;u++)p[u]=i[u]<0?s*i[u]:i[u];return e.makeTensorInfo(n.shape,"float32",p)}var QE={kernelName:fn,backendName:"cpu",kernelFunc:kI};var qK=Pt((r,t)=>r<0?t*r:r);function _I(r){let{inputs:t,backend:e}=r,{x:o,alpha:n}=t;j([o,n],"prelu");let s=e.data.get(o.dataId).values,a=e.data.get(n.dataId).values,[i,p]=qK(o.shape,n.shape,s,a,"float32");return e.makeTensorInfo(p,"float32",i)}var ZE={kernelName:An,backendName:"cpu",kernelFunc:_I};var EI=yt(Dn,r=>Math.max(0,r)),JE={kernelName:Dn,backendName:"cpu",kernelFunc:EI};var $I=yt(Pn,r=>Math.min(Math.max(0,r),6)),t2={kernelName:Pn,backendName:"cpu",kernelFunc:$I};function tp(r,t,e,o,n){if(e==="linear")return Ze({inputs:{x:t},backend:r});if(e==="relu")return EI({inputs:{x:t},backend:r});if(e==="elu")return NI({inputs:{x:t},backend:r});if(e==="relu6")return $I({inputs:{x:t},backend:r});if(e==="prelu")return _I({inputs:{x:t,alpha:o},backend:r});if(e==="leakyrelu")return kI({inputs:{x:t},backend:r,attrs:{alpha:n}});if(e==="sigmoid")return Jw({inputs:{x:t},backend:r});throw new Error(`Activation ${e} has not been implemented for the CPU backend.`)}function Dt(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{shape:s}=o,a=y.sizeFromShape(n.shape),i=y.inferFromImplicitShape(s,a),p=y.sizeFromShape(i);y.assert(a===p,()=>`The new shape (${i}) has ${p} elements and the old shape (${n.shape}) has ${a} elements. The new shape and old shape must have the same number of elements.`),e.incRef(n.dataId);let u=e.data.get(n.dataId);if(u.complexTensorInfos!=null){let c=u.complexTensorInfos.real,l=u.complexTensorInfos.imag;c.shape=i,l.shape=i}return{dataId:n.dataId,shape:i,dtype:n.dtype}}var e2={kernelName:Vs,backendName:"cpu",kernelFunc:Dt};function AI(r){let{inputs:t,backend:e,attrs:o}=r,{a:n,b:s}=t,{transposeA:a,transposeB:i}=o;j([n,s],"matMul");let p=n.shape.length,u=s.shape.length,c=a?n.shape[p-2]:n.shape[p-1],l=i?s.shape[u-1]:s.shape[u-2],m=a?n.shape[p-1]:n.shape[p-2],f=i?s.shape[u-2]:s.shape[u-1],d=n.shape.slice(0,-2),h=s.shape.slice(0,-2),g=y.sizeFromShape(d),x=y.sizeFromShape(h),w=hr.assertAndGetBroadcastShape(n.shape.slice(0,-2),s.shape.slice(0,-2)).concat([m,f]);y.assert(c===l,()=>`Error in matMul: inner shapes (${c}) and (${l}) of Tensors with shapes ${n.shape} and ${s.shape} and transposeA=${a} and transposeB=${i} must match.`);let I=a?[g,c,m]:[g,m,c],N=i?[x,f,l]:[x,l,f],E=Dt({inputs:{x:n},backend:e,attrs:{shape:I}}),$=Dt({inputs:{x:s},backend:e,attrs:{shape:N}}),A=a?E.shape[1]:E.shape[2],F=a?E.shape[2]:E.shape[1],O=i?$.shape[1]:$.shape[2],M=Math.max(g,x),L=e.data.get(E.dataId).values,V=e.data.get($.dataId).values,G=y.computeStrides(E.shape),z=y.computeStrides($.shape),[H,q,K]=a?[G[0],1,G[1]]:[G[0],G[1],1],[X,Q,tt]=i?[1,z[1],z[0]]:[z[1],1,z[0]],nt=F*O,Y=pt([M,F,O],E.dtype),Z=Y.values,st=e.blockSize;for(let at=0;at<M;at++)for(let ct=0;ct<F;ct+=st)for(let xt=0;xt<O;xt+=st)for(let bt=0;bt<A;bt+=st){let Tt=Math.min(ct+st,F),Ft=Math.min(xt+st,O),Jt=Math.min(bt+st,A);for(let ee=ct;ee<Tt;ee++)for(let At=xt;At<Ft;At++){let ne=0;for(let te=bt;te<Jt;te++){let se=Math.min(at,g-1)*H,me=Math.min(at,x-1)*tt,wr=L[se+ee*q+te*K],Se=V[te*X+At*Q+me];ne+=wr*Se}Z[at*nt+(ee*O+At)]+=ne}}return e.disposeIntermediateTensorInfo(E),e.disposeIntermediateTensorInfo($),e.makeTensorInfo(w,Y.dtype,Y.values)}var r2={kernelName:Ko,backendName:"cpu",kernelFunc:AI};function KK(r){let{inputs:t,backend:e,attrs:o}=r,{a:n,b:s,bias:a,preluActivationWeights:i}=t,{transposeA:p,transposeB:u,activation:c,leakyreluAlpha:l}=o,m,f,d,h=[];m=AI({inputs:{a:n,b:s},attrs:{transposeA:p,transposeB:u},backend:e}),a&&(f=fs({inputs:{a:m,b:a},backend:e}),h.push(m),m=f),c&&(d=tp(e,m,c,i,l),h.push(m),m=d);for(let x of h)e.disposeIntermediateTensorInfo(x);return m}var o2={kernelName:So,backendName:"cpu",kernelFunc:KK};var jK=yt(ka,r=>Math.acos(r)),n2={kernelName:ka,backendName:"cpu",kernelFunc:jK};var XK=yt(_a,r=>Math.acosh(r)),s2={kernelName:_a,backendName:"cpu",kernelFunc:XK};function YK(r){let{inputs:t,backend:e}=r,o=t;j(t,"addN");let n=o.map(i=>e.data.get(i.dataId).values),s=pt(o[0].shape,o[0].dtype),a=s.values;for(let i=0;i<o.length;i++){let p=n[i];for(let u=0;u<a.length;u++)a[u]+=p[u]}return e.makeTensorInfo(s.shape,s.dtype,s.values)}var a2={kernelName:Uo,backendName:"cpu",kernelFunc:YK};function QK(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o;j(n,"all");let i=y.parseAxisParam(s,n.shape),p=i,u=v.getAxesPermutation(p,n.shape.length),c=n;u!=null&&(c=le({inputs:{x:n},backend:e,attrs:{perm:u}}),p=v.getInnerMostAxes(p.length,n.shape.length)),v.assertAxesAreInnerMostDims("all",p,c.shape.length);let[l,m]=v.computeOutAndReduceShapes(c.shape,p),f=y.sizeFromShape(m),d=y.makeZerosTypedArray(y.sizeFromShape(l),c.dtype),h=e.data.get(c.dataId).values;for(let x=0;x<d.length;++x){let b=x*f,w=h[b];for(let I=0;I<f;++I){let N=h[b+I];w=w&&N}d[x]=w}u!=null&&e.disposeIntermediateTensorInfo(c);let g=e.makeTensorInfo(l,c.dtype,d);if(a){let x=v.expandShapeToKeepDim(l,i),b=Dt({inputs:{x:g},backend:e,attrs:{shape:x}});return e.disposeIntermediateTensorInfo(g),b}return g}var i2={kernelName:"All",backendName:"cpu",kernelFunc:QK};function ZK(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o;j(n,"any");let i=y.parseAxisParam(s,n.shape),p=i,u=v.getAxesPermutation(p,n.shape.length),c=n;u!=null&&(c=le({inputs:{x:n},backend:e,attrs:{perm:u}}),p=v.getInnerMostAxes(p.length,n.shape.length)),v.assertAxesAreInnerMostDims("any",p,c.shape.length);let[l,m]=v.computeOutAndReduceShapes(c.shape,p),f=y.sizeFromShape(m),d=y.makeZerosTypedArray(y.sizeFromShape(l),c.dtype),h=e.data.get(c.dataId).values;for(let x=0;x<d.length;++x){let b=x*f,w=h[b];for(let I=0;I<f;++I){let N=h[b+I];w=w||N}d[x]=w}u!=null&&e.disposeIntermediateTensorInfo(c);let g=e.makeTensorInfo(l,c.dtype,d);if(a){let x=v.expandShapeToKeepDim(l,i),b=Dt({inputs:{x:g},backend:e,attrs:{shape:x}});return e.disposeIntermediateTensorInfo(g),b}return g}var u2={kernelName:"Any",backendName:"cpu",kernelFunc:ZK};function JK(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s}=o;j(n,"argMax");let a=y.parseAxisParam(s,n.shape),i=v.getAxesPermutation(a,n.shape.length),p=n,u=[];i!=null&&(p=le({inputs:{x:n},backend:e,attrs:{perm:i}}),u.push(p),a=v.getInnerMostAxes(a.length,p.shape.length)),a=[a[0]],v.assertAxesAreInnerMostDims("argMax",a,p.shape.length);let[c,l]=v.computeOutAndReduceShapes(p.shape,a),m=y.sizeFromShape(c),f=y.makeZerosTypedArray(m,"int32"),d=y.sizeFromShape(l),h=e.data.get(p.dataId).values;for(let g=0;g<f.length;++g){let x=g*d,b=h[x],w=0;for(let I=0;I<d;++I){let N=h[x+I];N>b&&(b=N,w=I)}f[g]=w}return u.forEach(g=>e.disposeIntermediateTensorInfo(g)),e.makeTensorInfo(c,"int32",f)}var p2={kernelName:Ho,backendName:"cpu",kernelFunc:JK};function t6(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s}=o;j(n,"argMin");let a=y.parseAxisParam(s,n.shape),i=v.getAxesPermutation(a,n.shape.length),p=n,u=[];i!=null&&(p=le({inputs:{x:n},backend:e,attrs:{perm:i}}),u.push(p),a=v.getInnerMostAxes(a.length,p.shape.length)),a=[a[0]],v.assertAxesAreInnerMostDims("argMin",a,p.shape.length);let[c,l]=v.computeOutAndReduceShapes(p.shape,a),m=y.sizeFromShape(c),f=y.makeZerosTypedArray(m,"int32"),d=y.sizeFromShape(l),h=e.data.get(p.dataId).values;for(let g=0;g<f.length;++g){let x=g*d,b=h[x],w=0;for(let I=0;I<d;++I){let N=h[x+I];N<b&&(b=N,w=I)}f[g]=w}return u.forEach(g=>e.disposeIntermediateTensorInfo(g)),e.makeTensorInfo(c,"int32",f)}var c2={kernelName:gi,backendName:"cpu",kernelFunc:t6};var e6=yt(Ea,r=>Math.asin(r)),l2={kernelName:Ea,backendName:"cpu",kernelFunc:e6};var r6=yt($a,r=>Math.asinh(r)),m2={kernelName:$a,backendName:"cpu",kernelFunc:r6};var o6=yt(Aa,r=>Math.atan(r)),f2={kernelName:Aa,backendName:"cpu",kernelFunc:o6};var n6=Pt((r,t)=>Math.atan2(r,t)),s6=Ht(Da,n6),d2={kernelName:Da,backendName:"cpu",kernelFunc:s6};var a6=yt(Ra,r=>Math.atanh(r)),h2={kernelName:Ra,backendName:"cpu",kernelFunc:a6};function sc(r,t,e,o,n,s){let a=n.strideHeight,i=n.strideWidth,p=n.dilationHeight,u=n.dilationWidth,c=n.effectiveFilterHeight,l=n.effectiveFilterWidth,m=n.padInfo.top,f=n.padInfo.left,d=s==="max"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,h=pt(n.outShape,e),g=h.values,x=n.outShape[1]*n.outShape[2]*n.outShape[3],b=n.outShape[2]*n.outShape[3],w=n.outShape[3];for(let I=0;I<n.batchSize;++I){let N=I*x,E=I*o[0];for(let $=0;$<n.inChannels;++$)for(let A=0;A<n.outHeight;++A){let F=A*a-m,O=Math.max(0,F),M=Math.min(n.inHeight,c+F),L=N+A*b;for(let V=0;V<n.outWidth;++V){let G=V*i-f,z=Math.max(0,G),H=Math.min(n.inWidth,l+G),q=d,K=0,X=0;for(let tt=O;tt<M;tt+=p){let nt=E+tt*o[1];for(let Y=z;Y<H;Y+=u){let Z=nt+Y*o[2],st=r[Z+$];s==="max"&&st>q?q=st:s==="avg"&&(K+=st,X++)}if(isNaN(q))break}let Q=L+V*w+$;g[Q]=s==="avg"?K/X:q}}}return h}function Yh(r,t,e,o,n=!1,s=!1){let a=pt(o.outShape,"int32"),i=o.strideHeight,p=o.strideWidth,u=o.dilationHeight,c=o.dilationWidth,l=o.effectiveFilterHeight,m=o.effectiveFilterWidth,f=o.padInfo.top,d=o.padInfo.left,h=pt(t,e,r);for(let g=0;g<o.batchSize;++g)for(let x=0;x<o.inChannels;++x)for(let b=0;b<o.outHeight;++b){let w=b*i-f,I=w;for(;I<0;)I+=u;let N=Math.min(o.inHeight,l+w);for(let E=0;E<o.outWidth;++E){let $=E*p-d,A=$;for(;A<0;)A+=c;let F=Math.min(o.inWidth,m+$),O=Number.NEGATIVE_INFINITY,M=-1;for(let L=I;L<N;L+=u){let V=L-w;for(let G=A;G<F;G+=c){let z=G-$,H=h.get(g,L,G,x);H>O&&(O=H,n?M=s?((g*o.inHeight+L)*o.inWidth+G)*o.inChannels+x:(L*o.inWidth+G)*o.inChannels+x:M=V*m+z)}}a.set(M,g,b,E,x)}}return a}function Qh(r,t,e,o,n,s){let a=n.strideDepth,i=n.strideHeight,p=n.strideWidth,u=n.dilationDepth,c=n.dilationHeight,l=n.dilationWidth,m=n.effectiveFilterDepth,f=n.effectiveFilterHeight,d=n.effectiveFilterWidth,h=n.padInfo.front,g=n.padInfo.top,x=n.padInfo.left,b=s==="max"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,w=pt(n.outShape,e),I=w.values,N=n.outShape[1]*n.outShape[2]*n.outShape[3]*n.outShape[4],E=n.outShape[2]*n.outShape[3]*n.outShape[4],$=n.outShape[3]*n.outShape[4],A=n.outShape[4];for(let F=0;F<n.batchSize;++F){let O=F*N,M=F*o[0];for(let L=0;L<n.inChannels;++L)for(let V=0;V<n.outDepth;++V){let G=V*a-h,z=G;for(;z<0;)z+=u;let H=Math.min(n.inDepth,m+G),q=O+V*E;for(let K=0;K<n.outHeight;++K){let X=K*i-g,Q=X;for(;Q<0;)Q+=c;let tt=Math.min(n.inHeight,f+X),nt=q+K*$;for(let Y=0;Y<n.outWidth;++Y){let Z=Y*p-x,st=Z;for(;st<0;)st+=l;let at=Math.min(n.inWidth,d+Z),ct=nt+Y*A,xt=b,bt=0,Tt=0;for(let Jt=z;Jt<H;Jt+=u){let ee=M+Jt*o[1];for(let At=Q;At<tt;At+=c){let ne=ee+At*o[2];for(let te=st;te<at;te+=l){let se=ne+te*o[3],me=r[se+L];if(s==="max"&&me>xt?xt=me:s==="avg"&&(bt+=me,Tt++),isNaN(xt))break}if(isNaN(xt))break}if(isNaN(xt))break}let Ft=ct+L;I[Ft]=s==="avg"?bt/Tt:xt}}}}return w}function g2(r,t){let e=pt(t.outShape,"int32"),o=t.strideDepth,n=t.strideHeight,s=t.strideWidth,a=t.dilationDepth,i=t.dilationHeight,p=t.dilationWidth,u=t.effectiveFilterDepth,c=t.effectiveFilterHeight,l=t.effectiveFilterWidth,m=t.padInfo.front,f=t.padInfo.top,d=t.padInfo.left;for(let h=0;h<t.batchSize;++h)for(let g=0;g<t.inChannels;++g)for(let x=0;x<t.outDepth;++x){let b=x*o-m,w=b;for(;w<0;)w+=a;let I=Math.min(t.inDepth,u+b);for(let N=0;N<t.outHeight;++N){let E=N*n-f,$=E;for(;$<0;)$+=i;let A=Math.min(t.inHeight,c+E);for(let F=0;F<t.outWidth;++F){let O=F*s-d,M=O;for(;M<0;)M+=p;let L=Math.min(t.inWidth,l+O),V=Number.NEGATIVE_INFINITY,G=-1;for(let z=w;z<I;z+=a){let H=z-b;for(let q=$;q<A;q+=i){let K=q-E;for(let X=M;X<L;X+=p){let Q=X-O,tt=r.get(h,z,q,X,g);tt>=V&&(V=tt,G=H*c*l+K*c+Q)}}}e.set(G,h,x,N,F,g)}}}return e}function i6(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t;j(n,"avgPool");let{filterSize:s,strides:a,pad:i,dimRoundingMode:p}=o,u=1;y.assert(v.eitherStridesOrDilationsAreOne(a,u),()=>`Error in avgPool: Either strides or dilations must be 1. Got strides ${a} and dilations '${u}'`);let c=v.computePool2DInfo(n.shape,s,a,u,i,p),l;if(c.filterWidth===1&&c.filterHeight===1&&y.arraysEqual(c.inShape,c.outShape))l=Ze({inputs:{x:n},backend:e});else{let m=e.data.get(n.dataId).values,f=y.computeStrides(n.shape),d=sc(m,n.shape,n.dtype,f,c,"avg");l=e.makeTensorInfo(c.outShape,n.dtype,d.values)}return l}var x2={kernelName:qo,backendName:"cpu",kernelFunc:i6};function u6(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{filterSize:s,strides:a,pad:i,dimRoundingMode:p,dataFormat:u}=o;j(n,"avgPool3d");let c=v.computePool3DInfo(n.shape,s,a,1,i,p,u),l=e.data.get(n.dataId).values,m=Qh(l,n.shape,n.dtype,y.computeStrides(n.shape),c,"avg");return e.makeTensorInfo(m.shape,"float32",m.values)}var y2={kernelName:xi,backendName:"cpu",kernelFunc:u6};function p6(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s}=t,{filterSize:a,strides:i,pad:p,dimRoundingMode:u}=o;j([n,s],"avgPool3DGrad");let c=v.computePool3DInfo(s.shape,a,i,1,p,u),l=c.strideDepth,m=c.strideHeight,f=c.strideWidth,d=c.filterDepth,h=c.filterHeight,g=c.filterWidth,x=c.dilationDepth,b=c.dilationHeight,w=c.dilationWidth,I=c.effectiveFilterDepth,N=c.effectiveFilterHeight,E=c.effectiveFilterWidth,$=I-1-c.padInfo.front,A=E-1-c.padInfo.left,F=N-1-c.padInfo.top,O=pt(s.shape,"float32"),M=1/(d*h*g),L=e.bufferSync(n);for(let V=0;V<c.batchSize;++V)for(let G=0;G<c.inChannels;++G)for(let z=0;z<c.inDepth;++z)for(let H=0;H<c.inHeight;++H)for(let q=0;q<c.inWidth;++q){let K=z-$,X=H-F,Q=q-A,tt=0;for(let nt=0;nt<I;nt+=x){let Y=(K+nt)/l;if(!(Y<0||Y>=c.outDepth||Math.floor(Y)!==Y))for(let Z=0;Z<N;Z+=b){let st=(X+Z)/m;if(!(st<0||st>=c.outHeight||Math.floor(st)!==st))for(let at=0;at<E;at+=w){let ct=(Q+at)/f;if(ct<0||ct>=c.outWidth||Math.floor(ct)!==ct)continue;let xt=L.get(V,Y,st,ct,G);tt+=xt}}}O.set(tt*M,V,z,H,q,G)}return e.makeTensorInfo(O.shape,O.dtype,O.values)}var b2={kernelName:Tc,backendName:"cpu",kernelFunc:p6};function c6(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s}=t,a=s;j([n,s],"avgPoolGrad");let{filterSize:i,strides:p,pad:u}=o,c=v.computePool2DInfo(a.shape,i,p,1,u),l=c.strideHeight,m=c.strideWidth,f=c.filterHeight,d=c.filterWidth,h=c.dilationHeight,g=c.dilationWidth,x=c.effectiveFilterHeight,b=c.effectiveFilterWidth,w=b-1-c.padInfo.left,I=x-1-c.padInfo.top,N=pt(a.shape,"float32"),E=1/(f*d),$=e.data.get(n.dataId).values,A=pt(n.shape,"float32",$);for(let F=0;F<c.batchSize;++F)for(let O=0;O<c.inChannels;++O)for(let M=0;M<c.inHeight;++M)for(let L=0;L<c.inWidth;++L){let V=M-I,G=L-w,z=0;for(let H=0;H<x;H+=h){let q=(V+H)/l;if(!(q<0||q>=c.outHeight||Math.floor(q)!==q))for(let K=0;K<b;K+=g){let X=(G+K)/m;if(X<0||X>=c.outWidth||Math.floor(X)!==X)continue;let Q=A.get(F,q,X,O);z+=Q}}N.set(z*E,F,M,L,O)}return e.makeTensorInfo(N.shape,N.dtype,N.values)}var w2={kernelName:vc,backendName:"cpu",kernelFunc:c6};function l6(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,scale:s,offset:a,mean:i,variance:p}=t;y.assert(i.shape.length===p.shape.length,()=>"Batch normalization gradient requires mean and variance to have equal ranks."),y.assert(a==null||i.shape.length===a.shape.length,()=>"Batch normalization gradient requires mean and offset to have equal ranks."),y.assert(s==null||i.shape.length===s.shape.length,()=>"Batch normalization gradient requires mean and scale to have equal ranks."),j([n,i,p,s,a],"batchNorm");let{varianceEpsilon:u}=o;u==null&&(u=.001);let c=e.data.get(n.dataId).values,l=e.data.get(i.dataId).values,m=e.data.get(p.dataId).values,f=s?e.data.get(s.dataId).values:new Float32Array([1]),d=a?e.data.get(a.dataId).values:new Float32Array([0]),h=new Float32Array(c.length),g=d.length,x=f.length,b=m.length,w=l.length,I=0,N=0,E=0,$=0;for(let A=0;A<c.length;++A)h[A]=d[I++]+(c[A]-l[N++])*f[E++]/Math.sqrt(m[$++]+u),I>=g&&(I=0),N>=w&&(N=0),E>=x&&(E=0),$>=b&&($=0);return e.makeTensorInfo(n.shape,n.dtype,h)}var I2={kernelName:pn,backendName:"cpu",kernelFunc:l6};function m6(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{blockShape:s,crops:a}=o;j([n],"batchToSpaceND");let i=s.reduce((x,b)=>x*b),p=v.getReshaped(n.shape,s,i),u=v.getPermuted(p.length,s.length),c=v.getReshapedPermuted(n.shape,s,i),l=v.getSliceBeginCoords(a,s.length),m=v.getSliceSize(c,a,s.length),f=Dt({inputs:{x:n},backend:e,attrs:{shape:p}}),d=le({inputs:{x:f},backend:e,attrs:{perm:u}}),h=Dt({inputs:{x:d},backend:e,attrs:{shape:c}}),g=po({inputs:{x:h},backend:e,attrs:{begin:l,size:m}});return e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(d),e.disposeIntermediateTensorInfo(h),g}var C2={kernelName:Ts,backendName:"cpu",kernelFunc:m6};function f6(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,weights:s}=t,{size:a}=o,i=e.data.get(n.dataId).values,p=e.data.get(s.dataId).values,u=qp(i,p,s.dtype,s.shape,a);return e.makeTensorInfo([a],s.dtype,u)}var S2={kernelName:yi,backendName:"cpu",kernelFunc:f6};function d6(r){let{inputs:t,backend:e}=r,{s0:o,s1:n}=t,s=e.data.get(o.dataId).values,a=e.data.get(n.dataId).values,i=v.assertAndGetBroadcastShape(Array.from(s),Array.from(a));return e.makeTensorInfo([i.length],"int32",Int32Array.from(i))}var v2={kernelName:bi,backendName:"cpu",kernelFunc:d6};var h6=yt(wo,(r,t)=>{let e=t;return r>e.clipValueMax?e.clipValueMax:r<e.clipValueMin?e.clipValueMin:r}),T2={kernelName:wo,backendName:"cpu",kernelFunc:h6};var g6=r=>{let{x:t}=r.inputs,e=r.backend,o=new Float32Array(y.sizeFromShape(t.shape)),n=e.data.get(t.dataId),s=n.complexTensorInfos.real,a=n.complexTensorInfos.imag,i=e.data.get(s.dataId).values,p=e.data.get(a.dataId).values;for(let u=0;u<i.length;u++){let c=i[u],l=p[u];o[u]=Math.hypot(c,l)}return e.makeOutput(o,t.shape,"float32")},N2={kernelName:Ii,backendName:"cpu",kernelFunc:g6};function hs(r){let{inputs:t,backend:e}=r,{input:o}=t,n=e.data.get(o.dataId).complexTensorInfos.imag,s=e.data.get(n.dataId).values;return e.makeTensorInfo(n.shape,n.dtype,s)}var k2={kernelName:Di,backendName:"cpu",kernelFunc:hs};function ci(r){let{inputs:t,backend:e,attrs:o}=r,{axis:n}=o,s=y.parseAxisParam(n,t[0].shape)[0],a=t.map(h=>h.shape);v.assertParamsConsistent(a,s);let i=v.computeOutShape(t.map(h=>h.shape),s);if(y.sizeFromShape(i)===0)return e.makeTensorInfo(i,t[0].dtype,[]);let p=t.filter(h=>y.sizeFromShape(h.shape)>0);if(p.length===1)return Ze({inputs:{x:p[0]},backend:e});if(p[0].dtype==="complex64"){let h=p.map(I=>so({inputs:{input:I},backend:e})),g=p.map(I=>hs({inputs:{input:I},backend:e})),x=ci({inputs:h,backend:e,attrs:{axis:s}}),b=ci({inputs:g,backend:e,attrs:{axis:s}}),w=De({inputs:{real:x,imag:b},backend:e});return h.forEach(I=>e.disposeIntermediateTensorInfo(I)),g.forEach(I=>e.disposeIntermediateTensorInfo(I)),e.disposeIntermediateTensorInfo(x),e.disposeIntermediateTensorInfo(b),w}let u=p.map(h=>{let x=[-1,y.sizeFromShape(h.shape.slice(s))];return Dt({inputs:{x:h},backend:e,attrs:{shape:x}})}),c=u.map(h=>({vals:e.data.get(h.dataId).values,shape:h.shape}));i=v.computeOutShape(u.map(h=>h.shape),1);let l=u[0].shape[0]===1,m=Vu(c,i,t[0].dtype,l),f=v.computeOutShape(p.map(h=>h.shape),s),d=e.makeTensorInfo(f,t[0].dtype,m);return u.forEach(h=>e.disposeIntermediateTensorInfo(h)),d}var _2={kernelName:Ns,backendName:"cpu",kernelFunc:ci};function RI(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:a,pad:i,dataFormat:p,dilations:u,dimRoundingMode:c}=o;j([n,s],"conv2d");let l=v.convertConv2DDataFormat(p),m=v.computeConv2DInfo(n.shape,s.shape,a,u,i,c,!1,l),f=m.filterHeight,d=m.filterWidth,h=m.dilationHeight,g=m.dilationWidth,x=m.padInfo.left,b=m.padInfo.top,w=m.dataFormat==="channelsLast",I=new Xt(m.outShape,n.dtype),N=y.computeStrides(n.shape),E=y.computeStrides(s.shape),$=N[0],A=w?N[1]:N[2],F=w?N[2]:1,O=w?1:N[1],M=I.strides[0],L=w?I.strides[1]:I.strides[2],V=w?I.strides[2]:1,G=w?1:I.strides[1],z=e.data.get(n.dataId).values,H=e.data.get(s.dataId).values,q=I.values;for(let K=0;K<m.batchSize;++K){let X=K*$,Q=K*M;for(let tt=0;tt<m.outHeight;++tt){let nt=Q+tt*L,Y=tt*m.strideHeight-b;for(let Z=0;Z<f;++Z){let st=Y+Z*h;if(st<0||st>=m.inHeight)continue;let at=Z*E[0],ct=X+st*A;for(let xt=0;xt<m.outWidth;++xt){let bt=nt+xt*V,Tt=xt*m.strideWidth-x;for(let Ft=0;Ft<d;++Ft){let Jt=Tt+Ft*g;if(Jt<0||Jt>=m.inWidth)continue;let ee=at+Ft*E[1],At=ct+Jt*F,ne=ee;for(let te=0;te<m.inChannels;++te){let se=z[At+te*O];for(let me=0;me<m.outChannels;++me)q[bt+me*G]+=se*H[ne+me];ne+=m.outChannels}}}}}}return e.makeTensorInfo(I.shape,I.dtype,q)}var E2={kernelName:Xo,backendName:"cpu",kernelFunc:RI};function x6(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,dy:s}=t,{strides:a,pad:i,dataFormat:p,dimRoundingMode:u,filterShape:c}=o;j([n,s],"conv2dBackpropFilter");let l=v.convertConv2DDataFormat(p),m=v.computeConv2DInfo(n.shape,c,a,1,i,u,!1,l),{strideHeight:f,strideWidth:d,filterHeight:h,filterWidth:g}=m,x=m.dataFormat==="channelsLast",b=new Xt(m.filterShape,"float32"),w=m.padInfo.left,I=m.padInfo.top,N=e.data.get(n.dataId).values,E=e.data.get(s.dataId).values,$=new Xt(n.shape,n.dtype,N),A=new Xt(s.shape,s.dtype,E);for(let F=0;F<h;++F){let O=Math.max(0,Math.ceil((I-F)/f)),M=Math.min(m.outHeight,(m.inHeight+I-F)/f);for(let L=0;L<g;++L){let V=Math.max(0,Math.ceil((w-L)/d)),G=Math.min(m.outWidth,(m.inWidth+w-L)/d);for(let z=0;z<m.inChannels;++z)for(let H=0;H<m.outChannels;++H){let q=0;for(let K=0;K<m.batchSize;++K)for(let X=O;X<M;++X){let Q=F+X*f-I;for(let tt=V;tt<G;++tt){let nt=L+tt*d-w;x?q+=$.get(K,Q,nt,z)*A.get(K,X,tt,H):q+=$.get(K,z,Q,nt)*A.get(K,H,X,tt)}}b.set(q,F,L,z,H)}}}return e.makeTensorInfo(b.shape,b.dtype,b.values)}var $2={kernelName:Ci,backendName:"cpu",kernelFunc:x6};function y6(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,filter:s}=t,{inputShape:a,strides:i,pad:p,dataFormat:u,dimRoundingMode:c}=o;j([n,s],"conv2dBackpropInput");let l=y.computeStrides(s.shape),m=y.computeStrides(n.shape),f=v.convertConv2DDataFormat(u),d=v.computeConv2DInfo(a,s.shape,i,1,p,c,!1,f),h=new Xt(d.inShape,"float32"),g=h.values,x=e.data.get(n.dataId).values,b=e.data.get(s.dataId).values,[w,I,N]=l,{batchSize:E,filterHeight:$,filterWidth:A,inChannels:F,inHeight:O,inWidth:M,outChannels:L,outHeight:V,outWidth:G,strideHeight:z,strideWidth:H}=d;f=d.dataFormat;let q=$-1-d.padInfo.top,K=A-1-d.padInfo.left,X=f==="channelsLast",Q=h.strides[0],tt=X?h.strides[1]:h.strides[2],nt=X?h.strides[2]:1,Y=X?1:h.strides[1],Z=m[0],st=X?m[1]:m[2],at=X?m[2]:1,ct=X?1:m[1];for(let xt=0;xt<E;++xt)for(let bt=0;bt<F;++bt)for(let Tt=0;Tt<O;++Tt){let Ft=Tt-q,Jt=Math.max(0,Math.ceil(Ft/z)),ee=Math.min(V,($+Ft)/z);for(let At=0;At<M;++At){let ne=At-K,te=Math.max(0,Math.ceil(ne/H)),se=Math.min(G,(A+ne)/H),me=0;for(let Se=Jt;Se<ee;++Se){let Rr=Se*z-Ft;for(let Ue=te;Ue<se;++Ue){let ge=Ue*H-ne,He=Z*xt+st*Se+at*Ue,qe=w*($-1-Rr)+I*(A-1-ge)+N*bt;for(let Dr=0;Dr<L;++Dr){let Fr=x[He+ct*Dr],Je=b[qe+Dr];me+=Fr*Je}}}let wr=Q*xt+tt*Tt+nt*At+Y*bt;g[wr]=me}}return e.makeTensorInfo(h.shape,h.dtype,h.values)}var A2={kernelName:Yo,backendName:"cpu",kernelFunc:y6};function b6(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:a,pad:i,dilations:p}=o;j([n,s],"conv3d");let u=v.computeConv3DInfo(n.shape,s.shape,a,p,i),{filterDepth:c,filterHeight:l,filterWidth:m,dilationDepth:f,dilationHeight:d,dilationWidth:h,padInfo:g}=u,x=g.front,b=g.left,w=g.top,I=new Xt(u.outShape,n.dtype),N=e.data.get(n.dataId).values,E=e.data.get(s.dataId).values,$=I.values,A=y.computeStrides(n.shape),F=y.computeStrides(s.shape);for(let O=0;O<u.batchSize;++O){let M=O*A[0],L=O*I.strides[0];for(let V=0;V<u.outDepth;++V){let G=L+V*I.strides[1],z=V*u.strideDepth-x;for(let H=0;H<c;++H){let q=z+H*f;if(q<0||q>=u.inDepth)continue;let K=H*F[0],X=M+q*A[1];for(let Q=0;Q<u.outHeight;++Q){let tt=G+Q*I.strides[2],nt=Q*u.strideHeight-w;for(let Y=0;Y<l;++Y){let Z=nt+Y*d;if(Z<0||Z>=u.inHeight)continue;let st=K+Y*F[1],at=X+Z*A[2];for(let ct=0;ct<u.outWidth;++ct){let xt=tt+ct*u.outChannels,bt=ct*u.strideWidth-b;for(let Tt=0;Tt<m;++Tt){let Ft=bt+Tt*h;if(Ft<0||Ft>=u.inWidth)continue;let Jt=st+Tt*F[2],ee=at+Ft*u.inChannels,At=Jt;for(let ne=0;ne<u.inChannels;++ne){let te=N[ee+ne];for(let se=0;se<u.outChannels;++se)$[xt+se]+=te*E[At+se];At+=u.outChannels}}}}}}}}return e.makeTensorInfo(I.shape,I.dtype,I.values)}var R2={kernelName:Si,backendName:"cpu",kernelFunc:b6};function w6(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,dy:s}=t,{strides:a,pad:i,filterShape:p}=o;j([n,s],"conv3dBackpropFilterV2");let u=y.computeStrides(n.shape),c=y.computeStrides(s.shape),l=v.computeConv3DInfo(n.shape,p,a,1,i),m=l.strideDepth,f=l.strideHeight,d=l.strideWidth,h=l.filterDepth,g=l.filterHeight,x=l.filterWidth,b=new Xt(l.filterShape,"float32"),w=b.values,[I,N,E,$]=b.strides,A=e.data.get(s.dataId).values,[F,O,M,L]=c,V=e.data.get(n.dataId).values,[G,z,H,q]=u,K=l.padInfo.front,X=l.padInfo.left,Q=l.padInfo.top;for(let tt=0;tt<h;++tt){let nt=Math.max(0,Math.ceil((K-tt)/m)),Y=Math.min(l.outDepth,(l.inDepth+K-tt)/m),Z=tt*I;for(let st=0;st<g;++st){let at=Math.max(0,Math.ceil((Q-st)/f)),ct=Math.min(l.outHeight,(l.inHeight+Q-st)/f),xt=st*N+Z;for(let bt=0;bt<x;++bt){let Tt=Math.max(0,Math.ceil((X-bt)/d)),Ft=Math.min(l.outWidth,(l.inWidth+X-bt)/d),Jt=bt*E+xt;for(let ee=0;ee<l.inChannels;++ee){let At=ee*$+Jt;for(let ne=0;ne<l.outChannels;++ne){let te=0;for(let se=0;se<l.batchSize;++se){let me=se*G,wr=se*F;for(let Se=nt;Se<Y;++Se){let Ue=(tt+Se*m-K)*z+me,ge=Se*O+wr;for(let He=at;He<ct;++He){let Dr=(st+He*f-Q)*H+Ue,Fr=He*M+ge;for(let Je=Tt;Je<Ft;++Je){let ho=(bt+Je*d-X)*q+Dr,Ca=Je*L+Fr;te+=V[ho+ee]*A[Ca+ne]}}}}w[At+ne]=te}}}}}return e.makeTensorInfo(b.shape,b.dtype,b.values)}var D2={kernelName:Nc,backendName:"cpu",kernelFunc:w6};function I6(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,filter:s}=t,{pad:a,strides:i,inputShape:p}=o;j([n],"conv3dBackpropInputV2");let u=y.computeStrides(n.shape),c=y.computeStrides(s.shape),l=v.computeConv3DInfo(p,s.shape,i,1,a),m=new Xt(l.inShape,"float32"),f=m.values,[d,h,g,x]=m.strides,b=e.data.get(n.dataId).values,[w,I,N,E]=u,$=e.data.get(s.dataId).values,[A,F,O,M]=c,{batchSize:L,filterDepth:V,filterHeight:G,filterWidth:z,inChannels:H,inDepth:q,inHeight:K,inWidth:X,outChannels:Q,outDepth:tt,outHeight:nt,outWidth:Y,strideDepth:Z,strideHeight:st,strideWidth:at}=l,ct=V-1-l.padInfo.front,xt=G-1-l.padInfo.top,bt=z-1-l.padInfo.left;for(let Tt=0;Tt<L;++Tt)for(let Ft=0;Ft<H;++Ft)for(let Jt=0;Jt<q;++Jt){let ee=Jt-ct,At=Math.max(0,Math.ceil(ee/Z)),ne=Math.min(tt,(V+ee)/Z);for(let te=0;te<K;++te){let se=te-xt,me=Math.max(0,Math.ceil(se/st)),wr=Math.min(nt,(G+se)/st);for(let Se=0;Se<X;++Se){let Rr=Se-bt,Ue=Math.max(0,Math.ceil(Rr/at)),ge=Math.min(Y,(z+Rr)/at),He=0;for(let qe=At;qe<ne;++qe){let Dr=qe*Z-ee;for(let Fr=me;Fr<wr;++Fr){let Je=Fr*st-se;for(let gs=Ue;gs<ge;++gs){let ho=gs*at-Rr,Ca=w*Tt+I*qe+N*Fr+E*gs,Me=A*(V-1-Dr)+F*(G-1-Je)+O*(z-1-ho)+M*Ft;for(let xs=0;xs<Q;++xs){let cc=b[Ca+xs],lc=$[Me+xs];He+=cc*lc}}}}f[d*Tt+h*Jt+g*te+x*Se+Ft]=He}}}return e.makeTensorInfo(m.shape,m.dtype,m.values)}var F2={kernelName:vi,backendName:"cpu",kernelFunc:I6};var C6=yt("Cos",r=>Math.cos(r)),O2={kernelName:"Cos",backendName:"cpu",kernelFunc:C6};var S6=yt(Qo,r=>Math.cosh(r)),P2={kernelName:Qo,backendName:"cpu",kernelFunc:S6};function v6(r){let{inputs:t,backend:e,attrs:o}=r,{image:n,boxes:s,boxInd:a}=t,{cropSize:i,method:p,extrapolationValue:u}=o,[c,l,m,f]=n.shape,d=s.shape[0],[h,g]=i,x=pt([d,h,g,f],"float32"),b=e.data.get(s.dataId).values,w=e.data.get(a.dataId).values,I=e.data.get(n.dataId).values,N=y.computeStrides(n.shape),E=y.computeStrides(x.shape);for(let $=0;$<d;$++){let A=$*4,F=b[A],O=b[A+1],M=b[A+2],L=b[A+3],V=w[$];if(V>=c)continue;let G=h>1?(M-F)*(l-1)/(h-1):0,z=g>1?(L-O)*(m-1)/(g-1):0;for(let H=0;H<h;H++){let q=h>1?F*(l-1)+H*G:.5*(F+M)*(l-1);if(q<0||q>l-1){for(let K=0;K<g;K++)for(let X=0;X<f;X++){let Q=X+K*E[2]+H*E[1]+$*E[0];x.values[Q]=u}continue}if(p==="bilinear"){let K=Math.floor(q),X=Math.ceil(q),Q=q-K;for(let tt=0;tt<g;tt++){let nt=g>1?O*(m-1)+tt*z:.5*(O+L)*(m-1);if(nt<0||nt>m-1){for(let at=0;at<f;at++){let ct=at+tt*E[2]+H*E[1]+$*E[0];x.values[ct]=u}continue}let Y=Math.floor(nt),Z=Math.ceil(nt),st=nt-Y;for(let at=0;at<f;at++){let ct=at+Y*N[2]+K*N[1]+V*N[0],xt=I[ct];ct=at+Z*N[2]+K*N[1]+V*N[0];let bt=I[ct];ct=at+Y*N[2]+X*N[1]+V*N[0];let Tt=I[ct];ct=at+Z*N[2]+X*N[1]+V*N[0];let Ft=I[ct],Jt=xt+(bt-xt)*st,ee=Tt+(Ft-Tt)*st;ct=at+tt*E[2]+H*E[1]+$*E[0],x.values[ct]=Jt+(ee-Jt)*Q}}}else for(let K=0;K<g;++K){let X=g>1?O*(m-1)+K*z:.5*(O+L)*(m-1);if(X<0||X>m-1){for(let nt=0;nt<f;nt++){let Y=nt+K*E[2]+H*E[1]+$*E[0];x.values[Y]=u}continue}let Q=Math.round(X),tt=Math.round(q);for(let nt=0;nt<f;nt++){let Y=nt+Q*N[2]+tt*N[1]+V*N[0],Z=nt+K*E[2]+H*E[1]+$*E[0];x.values[Z]=I[Y]}}}}return e.makeTensorInfo(x.shape,x.dtype,x.values)}var M2={kernelName:tn,backendName:"cpu",kernelFunc:v6};function T6(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,exclusive:a,reverse:i}=o;j(n,"cumprod");let p=v.getAxesPermutation([s],n.shape.length),u=n;p!=null&&(u=le({inputs:{x:n},backend:e,attrs:{perm:p}}));let c=v.getInnerMostAxes(1,n.shape.length)[0];if(c!==u.shape.length-1)throw new Error(`backend.cumprod in CPU expects an inner-most axis=${u.shape.length-1} but got axis=${c}`);let l=Ie(u.dtype,"int32"),m=y.makeOnesTypedArray(y.sizeFromShape(u.shape),l),f=e.data.get(u.dataId).values,d=u.shape[u.shape.length-1],h=i?(x,b)=>x+d-b-1:(x,b)=>x+b;for(let x=0;x<f.length;x+=d)for(let b=0;b<d;b++){let w=h(x,b);if(b===0)m[w]=a?1:f[w];else{let I=h(x,b-1);m[w]=a?f[I]*m[I]:f[w]*m[I]}}let g=e.makeTensorInfo(u.shape,l,m);if(p!=null){let x=v.getUndoAxesPermutation(p),b=le({inputs:{x:g},backend:e,attrs:{perm:x}});return e.disposeIntermediateTensorInfo(g),e.disposeIntermediateTensorInfo(u),b}return g}var L2={kernelName:Zo,backendName:"cpu",kernelFunc:T6};function N6(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,exclusive:a,reverse:i}=o;j(n,"cumsum");let p=v.getAxesPermutation([s],n.shape.length),u=n;p!=null&&(u=le({inputs:{x:n},backend:e,attrs:{perm:p}}));let c=v.getInnerMostAxes(1,n.shape.length)[0];if(c!==u.shape.length-1)throw new Error(`backend.cumsum in CPU expects an inner-most axis=${u.shape.length-1} but got axis=${c}`);let l=Ie(u.dtype,"int32"),m=y.makeZerosTypedArray(y.sizeFromShape(u.shape),l),f=e.data.get(u.dataId).values,d=u.shape[u.shape.length-1],h=i?(x,b)=>x+d-b-1:(x,b)=>x+b;for(let x=0;x<f.length;x+=d)for(let b=0;b<d;b++){let w=h(x,b);if(b===0)m[w]=a?0:f[w];else{let I=h(x,b-1);m[w]=a?f[I]+m[I]:f[w]+m[I]}}let g=e.makeTensorInfo(u.shape,l,m);if(p!=null){let x=v.getUndoAxesPermutation(p),b=le({inputs:{x:g},backend:e,attrs:{perm:x}});return e.disposeIntermediateTensorInfo(g),e.disposeIntermediateTensorInfo(u),b}return g}var B2={kernelName:Jo,backendName:"cpu",kernelFunc:N6};function k6(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,weights:s}=t,{size:a,binaryOutput:i}=o;if(n.shape.length===1){let p=e.data.get(n.dataId).values,u=e.data.get(s.dataId).values,c=qp(p,u,s.dtype,s.shape,a);return e.makeTensorInfo([a],s.dtype,c)}else if(n.shape.length===2){let p=e.bufferSync(n),u=e.bufferSync(s),c=ld(p,u,a,i);return e.makeTensorInfo(c.shape,s.dtype,c.values)}throw new Error(`Error in denseBincount: input must be at most rank 2, but got rank${n.shape.length}.`)}var V2={kernelName:Ti,backendName:"cpu",kernelFunc:k6};function _6(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{blockSize:s,dataFormat:a}=o;y.assert(a==="NHWC",()=>`Only NHWC dataFormat supported on CPU for depthToSpace. Got ${a}`);let i=n.shape[0],p=n.shape[1],u=n.shape[2],c=n.shape[3],l=p*s,m=u*s,f=c/(s*s),d=e.data.get(n.dataId).values,h=new Float32Array(i*l*m*f),g=0;for(let x=0;x<i;++x)for(let b=0;b<l;++b){let w=Math.floor(b/s),I=b%s;for(let N=0;N<m;++N){let E=Math.floor(N/s),$=N%s,A=(I*s+$)*f;for(let F=0;F<f;++F){let M=F+A+c*(E+u*(w+p*x));h[g++]=d[M]}}}return e.makeTensorInfo([i,l,m,f],n.dtype,h)}var W2={kernelName:en,backendName:"cpu",kernelFunc:_6};function DI(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:a,pad:i,dilations:p,dimRoundingMode:u}=o;j([n,s],"depthwiseConv2DNative");let c=y.computeStrides(n.shape),l=y.computeStrides(s.shape),m=p;m==null&&(m=[1,1]),y.assert(v.eitherStridesOrDilationsAreOne(a,m),()=>`Error in depthwiseConv2d: Either strides or dilations must be 1. Got strides ${a} and dilations '${m}'`);let f=v.computeConv2DInfo(n.shape,s.shape,a,m,i,u,!0),{filterHeight:d,filterWidth:h,dilationHeight:g,dilationWidth:x,padInfo:b}=f,w=b.left,I=b.top,N=f.outChannels/f.inChannels,E=new Xt(f.outShape,n.dtype),$=e.data.get(n.dataId).values,A=e.data.get(s.dataId).values,F=E.values;for(let O=0;O<f.batchSize;++O){let M=O*c[0],L=O*E.strides[0];for(let V=0;V<f.outHeight;++V){let G=L+V*E.strides[1],z=V*f.strideHeight-I;for(let H=0;H<d;++H){let q=z+H*g;if(q<0||q>=f.inHeight)continue;let K=H*l[0],X=M+q*c[1];for(let Q=0;Q<f.outWidth;++Q){let tt=G+Q*E.strides[2],nt=Q*f.strideWidth-w;for(let Y=0;Y<h;++Y){let Z=nt+Y*x;if(Z<0||Z>=f.inWidth)continue;let st=K+Y*l[1],at=X+Z*f.inChannels,ct=tt,xt=st;for(let bt=0;bt<f.inChannels;++bt){let Tt=$[at+bt];for(let Ft=0;Ft<N;++Ft)F[ct+Ft]+=Tt*A[xt+Ft];ct+=N,xt+=N}}}}}}return e.makeTensorInfo(E.shape,E.dtype,E.values)}var z2={kernelName:rn,backendName:"cpu",kernelFunc:DI};function E6(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,dy:s}=t,{strides:a,dilations:i,pad:p,dimRoundingMode:u,filterShape:c}=o;j([n,s],"depthwiseConv2dNativeBackpropFilter");let l=v.computeConv2DInfo(n.shape,c,a,i,p,u,!0),{strideHeight:m,strideWidth:f,filterHeight:d,filterWidth:h}=l,g=new Xt(l.filterShape,"float32"),x=l.padInfo.left,b=l.padInfo.top,w=l.outChannels/l.inChannels,I=e.data.get(n.dataId).values,N=new Xt(n.shape,n.dtype,I),E=e.data.get(s.dataId).values,$=new Xt(s.shape,s.dtype,E);for(let A=0;A<d;++A){let F=Math.max(0,Math.ceil((b-A)/m)),O=Math.min(l.outHeight,(l.inHeight+b-A)/m);for(let M=0;M<h;++M){let L=Math.max(0,Math.ceil((x-M)/f)),V=Math.min(l.outWidth,(l.inWidth+x-M)/f);for(let G=0;G<l.outChannels;++G){let z=Math.trunc(G/w),H=G%w,q=0;for(let K=0;K<l.batchSize;++K)for(let X=F;X<O;++X){let Q=A+X*m-b;for(let tt=L;tt<V;++tt){let nt=M+tt*f-x;q+=N.get(K,Q,nt,z)*$.get(K,X,tt,G)}}g.set(q,A,M,z,H)}}}return e.makeTensorInfo(g.shape,g.dtype,g.values)}var G2={kernelName:Ni,backendName:"cpu",kernelFunc:E6};function $6(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,filter:s}=t,{strides:a,dilations:i,pad:p,dimRoundingMode:u,inputShape:c}=o;j([n,s],"depthwiseConv2DNativeBackpropInput");let l=y.computeStrides(n.shape),m=y.computeStrides(s.shape),f=v.computeConv2DInfo(c,s.shape,a,i,p,u,!0),d=new Xt(f.inShape,"float32"),h=d.values,[g,x,b]=d.strides,w=e.data.get(n.dataId).values,[I,N,E]=l,$=e.data.get(s.dataId).values,[A,F,O]=m,{batchSize:M,filterHeight:L,filterWidth:V,inChannels:G,inHeight:z,inWidth:H,outChannels:q,outHeight:K,outWidth:X,strideHeight:Q,strideWidth:tt}=f,nt=L-1-f.padInfo.top,Y=V-1-f.padInfo.left,Z=q/G;for(let st=0;st<M;++st)for(let at=0;at<G;++at)for(let ct=0;ct<z;++ct){let xt=ct-nt,bt=Math.max(0,Math.ceil(xt/Q)),Tt=Math.min(K,(L+xt)/Q);for(let Ft=0;Ft<H;++Ft){let Jt=Ft-Y,ee=Math.max(0,Math.ceil(Jt/tt)),At=Math.min(X,(V+Jt)/tt),ne=0;for(let te=bt;te<Tt;++te){let se=te*Q-xt;for(let me=ee;me<At;++me){let wr=me*tt-Jt,Se=I*st+N*te+E*me,Rr=A*(L-1-se)+F*(V-1-wr)+O*at;for(let Ue=0;Ue<Z;++Ue){let ge=at*Z+Ue,He=w[Se+ge],qe=$[Rr+Ue];ne+=He*qe}}}h[g*st+x*ct+b*Ft+at]=ne}}return e.makeTensorInfo(d.shape,d.dtype,d.values)}var U2={kernelName:ki,backendName:"cpu",kernelFunc:$6};function A6(r){let{inputs:t,backend:e}=r,{x:o}=t,n=y.sizeFromShape(o.shape),s=e.data.get(o.dataId).values,a=pt([n,n],o.dtype),i=a.values;for(let u=0;u<s.length;u++)i[u*n+u]=s[u];let p=[...o.shape,...o.shape];return e.makeTensorInfo(p,a.dtype,a.values)}var H2={kernelName:_i,backendName:"cpu",kernelFunc:A6};var q2={kernelName:Ei,backendName:"cpu",kernelFunc:({inputs:r,backend:t,attrs:e})=>{let{x:o,filter:n}=r,{strides:s,pad:a,dilations:i}=e,p=t,u=p.data.get(o.dataId).values,c=o.shape.length,l=p.data.get(n.dataId).values,m=n.shape.length,{batchSize:f,inHeight:d,inWidth:h,inChannels:g,outHeight:x,outWidth:b,padInfo:w,strideHeight:I,strideWidth:N,filterHeight:E,filterWidth:$,dilationHeight:A,dilationWidth:F,outShape:O}=v.computeDilation2DInfo(o.shape,n.shape,s,a,"NHWC",i),M=y.sizeFromShape(O),L=O.length,V=y.getArrayFromDType(o.dtype,M);for(let z=0;z<f;++z)for(let H=0;H<x;++H){let q=H*I-w.top;for(let K=0;K<b;++K){let X=K*N-w.left;for(let Q=0;Q<g;++Q){let tt=Number.MIN_SAFE_INTEGER;for(let Y=0;Y<E;++Y){let Z=q+Y*A;if(Z>=0&&Z<d)for(let st=0;st<$;++st){let at=X+st*F;if(at>=0&&at<h){let ct=y.locToIndex([z,Z,at,Q],c,y.computeStrides(o.shape)),xt=y.locToIndex([Y,st,Q],m,y.computeStrides(n.shape)),bt=u[ct]+l[xt];bt>tt&&(tt=bt)}}}let nt=y.locToIndex([z,H,K,Q],L,y.computeStrides(O));V[nt]=tt}}}return{dataId:p.write(y.toTypedArray(V,o.dtype),O,o.dtype),shape:O,dtype:o.dtype}}};var K2={kernelName:af,backendName:"cpu",kernelFunc:({inputs:r,backend:t,attrs:e})=>{let{x:o,filter:n,dy:s}=r,{strides:a,pad:i,dilations:p}=e,u=t,c=y.toNestedArray(o.shape,u.data.get(o.dataId).values),l=y.toNestedArray(n.shape,u.data.get(n.dataId).values),{batchSize:m,inHeight:f,inWidth:d,inChannels:h,outHeight:g,outWidth:x,padInfo:b,strideHeight:w,strideWidth:I,filterHeight:N,filterWidth:E,dilationHeight:$,dilationWidth:A,outShape:F}=v.computeDilation2DInfo(o.shape,n.shape,a,i,"NHWC",p);y.assert(s.rank===F.length,()=>`Error in ${af}, dy must have the same rank as output ${F.length}, but got ${s.rank}`);let O=y.toNestedArray(F,u.data.get(s.dataId).values),M=y.makeZerosNestedTypedArray(n.shape,n.dtype);for(let V=0;V<m;++V)for(let G=0;G<g;++G){let z=G*w-b.top;for(let H=0;H<x;++H){let q=H*I-b.left;for(let K=0;K<h;++K){let X=Number.MIN_SAFE_INTEGER,Q=0,tt=0;for(let nt=0;nt<N;++nt){let Y=z+nt*$;if(Y>=0&&Y<f)for(let Z=0;Z<E;++Z){let st=q+Z*A;if(st>=0&&st<d){let at=c[V][Y][st][K]+l[nt][Z][K];at>X&&(X=at,Q=nt,tt=Z)}}}M[Q][tt][K]+=O[V][G][H][K]}}}return{dataId:u.write(y.toTypedArray(M,o.dtype),n.shape,n.dtype),shape:n.shape,dtype:n.dtype}}};var j2={kernelName:sf,backendName:"cpu",kernelFunc:({inputs:r,backend:t,attrs:e})=>{let{x:o,filter:n,dy:s}=r,{strides:a,pad:i,dilations:p}=e,u=t,c=y.toNestedArray(o.shape,u.data.get(o.dataId).values),l=y.toNestedArray(n.shape,u.data.get(n.dataId).values),{batchSize:m,inHeight:f,inWidth:d,inChannels:h,outHeight:g,outWidth:x,padInfo:b,strideHeight:w,strideWidth:I,filterHeight:N,filterWidth:E,dilationHeight:$,dilationWidth:A,outShape:F}=v.computeDilation2DInfo(o.shape,n.shape,a,i,"NHWC",p);y.assert(s.rank===F.length,()=>`Error in ${sf}, dy must have the same rank as output ${F.length}, but got ${s.rank}`);let O=y.toNestedArray(F,u.data.get(s.dataId).values),M=y.makeZerosNestedTypedArray(o.shape,o.dtype);for(let V=0;V<m;++V)for(let G=0;G<g;++G){let z=G*w-b.top;for(let H=0;H<x;++H){let q=H*I-b.left;for(let K=0;K<h;++K){let X=Number.MIN_SAFE_INTEGER,Q=z<0?0:z,tt=q<0?0:q;for(let nt=0;nt<N;++nt){let Y=z+nt*$;if(Y>=0&&Y<f)for(let Z=0;Z<E;++Z){let st=q+Z*A;if(st>=0&&st<d){let at=c[V][Y][st][K]+l[nt][Z][K];at>X&&(X=at,Q=Y,tt=st)}}}M[V][Q][tt][K]+=O[V][G][H][K]}}}return{dataId:u.write(y.toTypedArray(M,o.dtype),o.shape,o.dtype),shape:o.shape,dtype:o.dtype}}};function Ia(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o;j(n,"sum");let i;n.dtype==="bool"?i=ao({inputs:{x:n},backend:e,attrs:{dtype:"int32"}}):i=Ze({inputs:{x:n},backend:e});let p=i.shape.length,u=y.parseAxisParam(s,i.shape),c=v.getAxesPermutation(u,p),l=u,m=i;c!=null&&(m=le({inputs:{x:i},backend:e,attrs:{perm:c}}),l=v.getInnerMostAxes(l.length,p)),v.assertAxesAreInnerMostDims("sum",l,m.shape.length);let[f,d]=v.computeOutAndReduceShapes(m.shape,l),h=v.upcastType(m.dtype,"int32"),g=Up(e,f,h),x=y.sizeFromShape(d),b=e.data.get(g.dataId).values,w=e.data.get(m.dataId).values;for(let I=0;I<b.length;++I){let N=I*x,E=0;for(let $=0;$<x;++$)E+=w[N+$];b[I]=E}if(a){let I=v.expandShapeToKeepDim(g.shape,u),N=g;g=Dt({inputs:{x:g},backend:e,attrs:{shape:I}}),e.disposeIntermediateTensorInfo(N)}return e.disposeIntermediateTensorInfo(i),c!=null&&e.disposeIntermediateTensorInfo(m),g}var X2={kernelName:"Sum",backendName:"cpu",kernelFunc:Ia};function R6(r){let{inputs:t,backend:e,attrs:o}=r,{equation:n}=o,s=t,{allDims:a,summedDims:i,idDims:p}=v.decodeEinsumEquation(n,s.length);v.checkEinsumDimSizes(a.length,p,s);let{path:u,steps:c}=v.getEinsumComputePath(i,p),l=c.length,m=null,f=a.length,d=[];for(let h=0;h<l;++h){for(let g of c[h]){let{permutationIndices:x,expandDims:b}=v.getEinsumPermutation(f,p[g]),w;v.isIdentityPermutation(x)?w=s[g]:(w=le({inputs:{x:s[g]},backend:e,attrs:{perm:x}}),d.push(w));let I=w.shape.slice();for(let N=0;N<b.length;++N)I.splice(b[N],0,1);y.arraysEqual(w.shape,I)||(w=Dt({inputs:{x:w},backend:e,attrs:{shape:I}}),d.push(w)),m===null?m=w:(m=Wu({inputs:{a:w,b:m},backend:e}),d.push(m))}h<l-1&&(u[h]>=0&&(m=Ia({inputs:{x:m},backend:e,attrs:{axis:u[h]-(a.length-f),keepDims:!1}}),d.push(m)),f--)}for(let h of d)h!==m&&e.disposeIntermediateTensorInfo(h);return m}var Y2={kernelName:$i,backendName:"cpu",kernelFunc:R6};function D6(r){let{inputs:t,backend:e}=r,{dy:o,y:n}=t;j([o,n],"eluGrad");let s=new Float32Array(y.sizeFromShape(n.shape)),a=e.data.get(n.dataId).values,i=e.data.get(o.dataId).values;for(let p=0;p<a.length;++p){let u=a[p];u>=1?s[p]=i[p]:s[p]=i[p]*(u+1)}return e.makeTensorInfo(n.shape,"float32",s)}var Q2={kernelName:kc,backendName:"cpu",kernelFunc:D6};var F6=v.ERF_P,O6=v.ERF_A1,P6=v.ERF_A2,M6=v.ERF_A3,L6=v.ERF_A4,B6=v.ERF_A5,V6=yt("Erf",r=>{let t=Math.sign(r),e=Math.abs(r),o=1/(1+F6*e);return t*(1-((((B6*o+L6)*o+M6)*o+P6)*o+O6)*o*Math.exp(-e*e))}),Z2={kernelName:"Erf",backendName:"cpu",kernelFunc:V6};function ac(r){let{inputs:t,backend:e,attrs:o}=r,{input:n}=t,{dim:s}=o,a=n.shape.length,i=n.shape.slice(),p=s;return s<0&&(y.assert(-(a+1)<=s,()=>`Axis must be in the interval [${-(a+1)}, ${a}]`),p=a+s+1),i.splice(p,0,1),Dt({inputs:{x:n},backend:e,attrs:{shape:i}})}var J2={kernelName:$s,backendName:"cpu",kernelFunc:ac};var W6=Pt((r,t)=>r/t),dm=Ht(on,W6),hm={kernelName:on,backendName:"cpu",kernelFunc:dm};function Zh(r,t,e){let o=r.shape,n=o[0],s=o[1],a=e.data.get(r.dataId),i=a.complexTensorInfos.real,p=a.complexTensorInfos.imag,u=[n,s],c=y.sizeFromShape(u),l=y.getTypedArrayFromDType("float32",c),m=y.getTypedArrayFromDType("float32",c);for(let g=0;g<n;g++){let x=po({inputs:{x:i},backend:e,attrs:{begin:[g,0],size:[1,s]}}),b=po({inputs:{x:p},backend:e,attrs:{begin:[g,0],size:[1,s]}}),w=De({inputs:{real:x,imag:b},backend:e}),{real:I,imag:N}=z6(w,t,e),E=v.mergeRealAndImagArrays(I,N);for(let $=0;$<s;$++){let A=v.getComplexWithIndex(E,$);l[g*s+$]=A.real,m[g*s+$]=A.imag}e.disposeIntermediateTensorInfo(x),e.disposeIntermediateTensorInfo(b),e.disposeIntermediateTensorInfo(w)}let f=e.makeTensorInfo(u,"float32",l),d=e.makeTensorInfo(u,"float32",m),h=De({inputs:{real:f,imag:d},backend:e});return e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(d),h}function z6(r,t,e){let o=y.sizeFromShape(r.shape),n=e.data.get(r.dataId),s=e.data.get(n.complexTensorInfos.real.dataId).values,a=e.data.get(n.complexTensorInfos.imag.dataId).values;if(G6(o)){let i=FI(s,a,o,t,e),p=[r.shape[0],r.shape[1]];if(t){let u=e.makeTensorInfo(p,"float32",i.real),c=e.makeTensorInfo(p,"float32",i.imag),l=e.makeTensorInfo([],"float32",y.createScalarValue(o,"float32")),m=Ze({inputs:{x:l},backend:e}),f=hm.kernelFunc({inputs:{a:u,b:l},backend:e}),d=hm.kernelFunc({inputs:{a:c,b:m},backend:e}),h=e.data.get(f.dataId).values,g=e.data.get(d.dataId).values;return e.disposeIntermediateTensorInfo(u),e.disposeIntermediateTensorInfo(c),e.disposeIntermediateTensorInfo(l),e.disposeIntermediateTensorInfo(m),e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(d),{real:h,imag:g}}return i}else{let i=v.mergeRealAndImagArrays(s,a),p=U6(i,o,t);return v.splitRealAndImagArrays(p)}}function G6(r){return(r&r-1)===0}function FI(r,t,e,o,n){if(e===1)return{real:r,imag:t};let s=v.mergeRealAndImagArrays(r,t),a=e/2,i=v.complexWithEvenIndex(s),p=i.real,u=i.imag,c=[p.length],l=n.makeTensorInfo(c,"float32",p),m=n.makeTensorInfo(c,"float32",u),f=De({inputs:{real:l,imag:m},backend:n}),d=v.complexWithOddIndex(s),h=d.real,g=d.imag,x=[h.length],b=n.makeTensorInfo(x,"float32",h),w=n.makeTensorInfo(x,"float32",g),I=De({inputs:{real:b,imag:w},backend:n}),N=FI(p,u,a,o,n),E=N.real,$=N.imag,A=[E.length],F=n.makeTensorInfo(A,"float32",E),O=n.makeTensorInfo(A,"float32",$),M=De({inputs:{real:F,imag:O},backend:n}),L=FI(h,g,a,o,n),V=L.real,G=L.imag,z=[V.length],H=n.makeTensorInfo(z,"float32",V),q=n.makeTensorInfo(z,"float32",G),K=De({inputs:{real:H,imag:q},backend:n}),X=v.exponents(e,o),Q=[X.real.length],tt=n.makeTensorInfo(Q,"float32",X.real),nt=n.makeTensorInfo(Q,"float32",X.imag),Y=De({inputs:{real:tt,imag:nt},backend:n}),Z=Wu({inputs:{a:Y,b:K},backend:n}),st=fs({inputs:{a:M,b:Z},backend:n}),at=nm({inputs:{a:M,b:Z},backend:n}),ct=so({inputs:{input:st},backend:n}),xt=so({inputs:{input:at},backend:n}),bt=hs({inputs:{input:st},backend:n}),Tt=hs({inputs:{input:at},backend:n}),Ft=ci({inputs:[ct,xt],backend:n,attrs:{axis:0}}),Jt=ci({inputs:[bt,Tt],backend:n,attrs:{axis:0}}),ee=n.data.get(Ft.dataId).values,At=n.data.get(Jt.dataId).values;return n.disposeIntermediateTensorInfo(l),n.disposeIntermediateTensorInfo(m),n.disposeIntermediateTensorInfo(f),n.disposeIntermediateTensorInfo(b),n.disposeIntermediateTensorInfo(w),n.disposeIntermediateTensorInfo(I),n.disposeIntermediateTensorInfo(F),n.disposeIntermediateTensorInfo(O),n.disposeIntermediateTensorInfo(M),n.disposeIntermediateTensorInfo(H),n.disposeIntermediateTensorInfo(q),n.disposeIntermediateTensorInfo(K),n.disposeIntermediateTensorInfo(tt),n.disposeIntermediateTensorInfo(nt),n.disposeIntermediateTensorInfo(Y),n.disposeIntermediateTensorInfo(Z),n.disposeIntermediateTensorInfo(st),n.disposeIntermediateTensorInfo(at),n.disposeIntermediateTensorInfo(ct),n.disposeIntermediateTensorInfo(bt),n.disposeIntermediateTensorInfo(xt),n.disposeIntermediateTensorInfo(Tt),n.disposeIntermediateTensorInfo(Ft),n.disposeIntermediateTensorInfo(Jt),{real:ee,imag:At}}function U6(r,t,e){let o=new Float32Array(t*2);for(let n=0;n<t;n++){let s=0,a=0;for(let i=0;i<t;i++){let p=v.exponent(n*i,t,e),u=v.getComplexWithIndex(r,i);s+=u.real*p.real-u.imag*p.imag,a+=u.real*p.imag+u.imag*p.real}e&&(s/=t,a/=t),v.assignToTypedArray(o,s,a,n)}return o}function H6(r){let{inputs:t,backend:e}=r,{input:o}=t,n=y.sizeFromShape(o.shape),s=o.shape[o.shape.length-1],a=n/s,i=Dt({inputs:{x:o},backend:e,attrs:{shape:[a,s]}}),p=Zh(i,!1,e),u=Dt({inputs:{x:p},backend:e,attrs:{shape:o.shape}});return e.disposeIntermediateTensorInfo(i),e.disposeIntermediateTensorInfo(p),u}var t$={kernelName:"FFT",backendName:"cpu",kernelFunc:H6};function gm(r){let{backend:t,attrs:e}=r,{shape:o,value:n,dtype:s}=e,a=s||y.inferDtype(n),i=y.getArrayFromDType(a,y.sizeFromShape(o));return q6(i,n,a),t.makeTensorInfo(o,a,i)}var e$={kernelName:As,backendName:"cpu",kernelFunc:gm};function q6(r,t,e){r.fill(t)}var r$={kernelName:sn,backendName:"cpu",kernelFunc:({inputs:r,attrs:t,backend:e})=>{let{image:o}=r,n=e,s=y.getTypedArrayFromDType(o.dtype,y.sizeFromShape(o.shape)),[a,i,p,u]=o.shape,c=n.data.get(o.dataId).values;for(let m=0;m<a;m++){let f=m*p*i*u;for(let d=0;d<i;d++){let h=d*(p*u);for(let g=0;g<p;g++){let x=g*u;for(let b=0;b<u;b++){let w=Math.round(p-g-1),I=f+h+x+b,N=c[I];if(w>=0&&w<p){let E=w*u,$=f+h+E+b;N=c[$]}s[I]=N}}}}return{dataId:n.write(s,o.shape,o.dtype),shape:o.shape,dtype:o.dtype}}};var K6=Pt((r,t)=>Math.floor(r/t)),j6=Ht(un,K6,null,"int32"),o$={kernelName:un,backendName:"cpu",kernelFunc:j6};function X6(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s,bias:a,preluActivationWeights:i}=t,{strides:p,pad:u,dataFormat:c,dilations:l,dimRoundingMode:m,activation:f,leakyreluAlpha:d}=o,h=RI({inputs:{x:n,filter:s},backend:e,attrs:{strides:p,pad:u,dataFormat:c,dilations:l,dimRoundingMode:m}});if(a){let g=h;if(c==="NCHW"&&a.shape.length===1&&a.shape[0]!==1){let x=Dt({inputs:{x:a},backend:e,attrs:{shape:[a.shape[0],1,1]}});h=fs({inputs:{a:h,b:x},backend:e}),e.disposeIntermediateTensorInfo(x)}else h=fs({inputs:{a:h,b:a},backend:e});e.disposeIntermediateTensorInfo(g)}if(f){let g=h;if(c==="NCHW"&&f==="prelu"&&i.shape.length===1&&i.shape[0]!==1){let x=Dt({inputs:{x:i},backend:e,attrs:{shape:[i.shape[0],1,1]}});h=tp(e,h,f,x,d),e.disposeIntermediateTensorInfo(x)}else h=tp(e,h,f,i,d);e.disposeIntermediateTensorInfo(g)}return h}var n$={kernelName:vo,backendName:"cpu",kernelFunc:X6};function Y6(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s,bias:a,preluActivationWeights:i}=t,{strides:p,pad:u,dataFormat:c,dilations:l,dimRoundingMode:m,activation:f,leakyreluAlpha:d}=o,h=DI({inputs:{x:n,filter:s},backend:e,attrs:{strides:p,pad:u,dataFormat:c,dilations:l,dimRoundingMode:m}});if(a){let g=h;h=fs({inputs:{a:h,b:a},backend:e}),e.disposeIntermediateTensorInfo(g)}if(f){let g=h;h=tp(e,h,f,i,d),e.disposeIntermediateTensorInfo(g)}return h}var s$={kernelName:To,backendName:"cpu",kernelFunc:Y6};function Q6(r){let{inputs:t,backend:e}=r,{params:o,indices:n}=t,s=y.sizeFromShape(o.shape),a=n.shape,i=a[a.length-1],[p,u,c,l]=v.prepareAndValidate(o,n);if(u===0)return e.makeTensorInfo(p,o.dtype,[]);let m=e.data.get(n.dataId).values,f=e.bufferSync(o),d=md(m,f,o.dtype,u,i,c,l,o.shape,s);return e.makeTensorInfo(p,o.dtype,d.values)}var a$={kernelName:cn,backendName:"cpu",kernelFunc:Q6};function Z6(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,indices:s}=t,{axis:a,batchDims:i}=o;j([n,s],"gatherV2");let p=y.parseAxisParam(a,n.shape)[0],u=e.data.get(s.dataId).values,c=n.shape[p];for(let I=0;I<u.length;++I){let N=u[I];y.assert(N<=c-1&&N>=0,()=>`GatherV2: the index value ${N} is not in [0, ${c-1}]`)}let l=i;i==null&&(l=0);let m=y.sizeFromShape(s.shape),f=v.segment_util.collectGatherOpShapeInfo(n,s,p,l),d=Dt({inputs:{x:n},backend:e,attrs:{shape:[f.batchSize,f.outerSize,f.dimSize,f.sliceSize]}}),h=Dt({inputs:{x:s},backend:e,attrs:{shape:[f.batchSize,m/f.batchSize]}}),g=[f.batchSize,f.outerSize,m/f.batchSize,f.sliceSize],x=e.bufferSync(h),b=e.bufferSync(d),w=fd(b,x,g);return e.disposeIntermediateTensorInfo(d),e.disposeIntermediateTensorInfo(h),e.makeTensorInfo(f.outputShape,w.dtype,w.values)}var i$={kernelName:Rs,backendName:"cpu",kernelFunc:Z6};function J6(r){let{inputs:t,backend:e}=r,{input:o}=t,n=y.sizeFromShape(o.shape),s=o.shape[o.shape.length-1],a=n/s,i=Dt({inputs:{x:o},backend:e,attrs:{shape:[a,s]}}),p=Zh(i,!0,e),u=Dt({inputs:{x:p},backend:e,attrs:{shape:o.shape}});return e.disposeIntermediateTensorInfo(i),e.disposeIntermediateTensorInfo(p),u}var u$={kernelName:Ri,backendName:"cpu",kernelFunc:J6};var tj=yt(Oa,r=>Number.isFinite(r)?1:0,"bool"),p$={kernelName:Oa,backendName:"cpu",kernelFunc:tj};var ej=yt(Pa,r=>Math.abs(r)===1/0?1:0,"bool"),c$={kernelName:Pa,backendName:"cpu",kernelFunc:ej};var rj=yt(Ma,r=>Number.isNaN(r)?1:0,"bool"),l$={kernelName:Ma,backendName:"cpu",kernelFunc:rj};function oj(r){let{backend:t,attrs:e}=r,{start:o,stop:n,num:s}=e,a=dd(o,n,s);return t.makeTensorInfo([a.length],"float32",a)}var m$={kernelName:Fi,backendName:"cpu",kernelFunc:oj};var nj=yt(La,r=>Math.log1p(r)),f$={kernelName:La,backendName:"cpu",kernelFunc:nj};var sj=Pt((r,t)=>r&&t),aj=Ht(gn,sj,null,"bool"),d$={kernelName:gn,backendName:"cpu",kernelFunc:aj};var ij=yt(xn,r=>r?0:1,"bool"),h$={kernelName:xn,backendName:"cpu",kernelFunc:ij};var uj=Pt((r,t)=>r||t),pj=Ht(yn,uj,null,"bool"),g$={kernelName:yn,backendName:"cpu",kernelFunc:pj};function cj(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{depthRadius:s,bias:a,alpha:i,beta:p}=o;j(n,"LRN");let u=n.shape[3],c=u-1,l=e.data.get(n.dataId).values,m=y.sizeFromShape(n.shape),f=new Float32Array(m);function d(h){let g=h%u,x=h-g+Math.max(0,g-s),b=h-g+Math.min(g+s,c),w=0;for(;x<=b;x++){let I=l[x];w+=I*I}return w}for(let h=0;h<m;h++){let g=d(h),x=l[h]*Math.pow(a+i*g,-p);f[h]=x}return e.makeTensorInfo(n.shape,n.dtype,f)}var x$={kernelName:"LRN",backendName:"cpu",kernelFunc:cj};function lj(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,y:s,dy:a}=t,{depthRadius:i,bias:p,alpha:u,beta:c}=o;j(a,"LRNGrad");let l=y.sizeFromShape(a.shape),m=a.shape[3],f=e.data.get(a.dataId).values,d=e.data.get(n.dataId).values,h=e.data.get(s.dataId).values,g=new Float32Array(l),x=l;for(let b=0;b<x;b++){let w=b%m,I=b-w+Math.max(0,w-i),N=b-w+Math.min(m,w+i+1),E=0;for(let $=I;$<N;$++)E+=Math.pow(d[$],2);E=u*E+p;for(let $=I;$<N;$++){let A=-2*u*c*d[$]*h[b]/E;b===$&&(A+=Math.pow(E,-c)),A*=f[b],g[$]+=A}}return e.makeTensorInfo(a.shape,n.dtype,g)}var y$={kernelName:_c,backendName:"cpu",kernelFunc:lj};function OI(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{reductionIndices:s,keepDims:a}=o,i=e,p=n.shape,u=p.length,c=y.parseAxisParam(s,p),l=c,m=v.getAxesPermutation(l,u),f=i.data.get(n.dataId).values;if(m!=null){let I=new Array(u);for(let N=0;N<I.length;N++)I[N]=p[m[N]];f=Kp(f,p,n.dtype,m,I),l=v.getInnerMostAxes(l.length,u),p=I}j(n,"max"),v.assertAxesAreInnerMostDims("max",l,u);let[d,h]=v.computeOutAndReduceShapes(p,l),g=y.sizeFromShape(h),x=hd(f,g,d,n.dtype),b=i.write(x,d,n.dtype),w=d;return a&&(w=v.expandShapeToKeepDim(d,c)),{dataId:b,shape:w,dtype:n.dtype}}var b$={kernelName:"Max",backendName:"cpu",kernelFunc:OI};function mj(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t;j(n,"maxPool");let{filterSize:s,strides:a,pad:i,dimRoundingMode:p}=o,u=1;y.assert(v.eitherStridesOrDilationsAreOne(a,u),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${a} and dilations '${u}'`);let c=v.computePool2DInfo(n.shape,s,a,u,i,p),l;if(c.filterWidth===1&&c.filterHeight===1&&y.arraysEqual(c.inShape,c.outShape))l=Ze({inputs:{x:n},backend:e});else{let m=e.data.get(n.dataId).values,f=y.computeStrides(n.shape),d=sc(m,n.shape,n.dtype,f,c,"max");l=e.makeTensorInfo(c.outShape,n.dtype,d.values)}return l}var w$={kernelName:wn,backendName:"cpu",kernelFunc:mj};function fj(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{filterSize:s,strides:a,pad:i,dimRoundingMode:p,dataFormat:u}=o;j(n,"maxPool3d");let c=v.computePool3DInfo(n.shape,s,a,1,i,p,u),l=e.data.get(n.dataId).values,m=Qh(l,n.shape,n.dtype,y.computeStrides(n.shape),c,"max");return e.makeTensorInfo(m.shape,"float32",m.values)}var I$={kernelName:Oi,backendName:"cpu",kernelFunc:fj};function dj(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s}=t,{filterSize:a,strides:i,pad:p,dimRoundingMode:u}=o;j([n,s],"maxPool3DGrad");let c=v.computePool3DInfo(s.shape,a,i,1,p,u),l=e.bufferSync(s),m=g2(l,c),f=c.strideDepth,d=c.strideHeight,h=c.strideWidth,g=c.dilationDepth,x=c.dilationHeight,b=c.dilationWidth,w=c.effectiveFilterDepth,I=c.effectiveFilterHeight,N=c.effectiveFilterWidth,E=w-1-c.padInfo.front,$=N-1-c.padInfo.left,A=I-1-c.padInfo.top,F=pt(s.shape,"float32"),O=e.bufferSync(n);for(let M=0;M<c.batchSize;++M)for(let L=0;L<c.inChannels;++L)for(let V=0;V<c.inDepth;++V)for(let G=0;G<c.inHeight;++G)for(let z=0;z<c.inWidth;++z){let H=V-E,q=G-A,K=z-$,X=0;for(let Q=0;Q<w;Q+=g){let tt=(H+Q)/f;if(!(tt<0||tt>=c.outDepth||Math.floor(tt)!==tt))for(let nt=0;nt<I;nt+=x){let Y=(q+nt)/d;if(!(Y<0||Y>=c.outHeight||Math.floor(Y)!==Y))for(let Z=0;Z<N;Z+=b){let st=(K+Z)/h;if(st<0||st>=c.outWidth||Math.floor(st)!==st)continue;let at=w*I*N-1-m.get(M,tt,Y,st,L),ct=Q*I*N+nt*N+Z,xt=at===ct?1:0;if(xt===0)continue;let bt=O.get(M,tt,Y,st,L);X+=bt*xt}}}F.set(X,M,V,G,z,L)}return e.makeTensorInfo(F.shape,F.dtype,F.values)}var C$={kernelName:$c,backendName:"cpu",kernelFunc:dj};function hj(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s,output:a}=t,i=s;j([s,a],"maxPoolGrad");let{filterSize:p,strides:u,pad:c,dimRoundingMode:l}=o,m=v.computePool2DInfo(i.shape,p,u,1,c,l),f=e.data.get(i.dataId).values,d=pt(m.outShape,i.dtype,Yh(f,i.shape,i.dtype,m).values),h=m.strideHeight,g=m.strideWidth,x=m.dilationHeight,b=m.dilationWidth,w=m.effectiveFilterHeight,I=m.effectiveFilterWidth,N=I-1-m.padInfo.left,E=w-1-m.padInfo.top,$=pt(i.shape,"float32"),A=e.data.get(n.dataId).values,F=pt(n.shape,"float32",A);for(let O=0;O<m.batchSize;++O)for(let M=0;M<m.inChannels;++M)for(let L=0;L<m.inHeight;++L)for(let V=0;V<m.inWidth;++V){let G=L-E,z=V-N,H=0;for(let q=0;q<w;q+=x){let K=(G+q)/h;if(!(K<0||K>=m.outHeight||Math.floor(K)!==K))for(let X=0;X<I;X+=b){let Q=(z+X)/g;if(Q<0||Q>=m.outWidth||Math.floor(Q)!==Q)continue;let tt=w*I-1-d.get(O,K,Q,M),nt=q*I+X,Y=tt===nt?1:0;if(Y===0)continue;let Z=F.get(O,K,Q,M);H+=Z*Y}}$.set(H,O,L,V,M)}return e.makeTensorInfo($.shape,$.dtype,$.values)}var S$={kernelName:Ec,backendName:"cpu",kernelFunc:hj};function v$(r,t,e,o,n){let s=y.computeStrides(t),a=sc(r,t,e,s,n,"max"),i=Yh(r,t,e,n,!0,o);return[a.values,i.values]}var T$={kernelName:Pi,backendName:"cpu",kernelFunc:({inputs:r,attrs:t,backend:e})=>{let{x:o}=r,{filterSize:n,strides:s,pad:a,includeBatchInIndex:i}=t,p=e;j(o,"MaxPoolWithArgmax");let u=p.data.get(o.dataId).values,c=v.computePool2DInfo(o.shape,n,s,[1,1],a),[l,m]=v$(u,o.shape,o.dtype,i,c),f=p.write(l,c.outShape,o.dtype),d=p.write(m,c.outShape,o.dtype);return[{dataId:f,shape:c.outShape,dtype:o.dtype},{dataId:d,shape:c.outShape,dtype:"int32"}]}};function gj(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o,i=y.parseAxisParam(s,n.shape),u=v.computeOutAndReduceShapes(n.shape,i)[1],c=y.sizeFromShape(u),l=[],m=e.makeTensorInfo([],"float32",new Float32Array([c]));l.push(m);let f=ao({inputs:{x:n},backend:e,attrs:{dtype:"float32"}});l.push(f);let d=dm({inputs:{a:f,b:m},backend:e});l.push(d);let h=Ia({inputs:{x:d},backend:e,attrs:{axis:s,keepDims:a}});return l.forEach(g=>e.disposeIntermediateTensorInfo(g)),h}var N$={kernelName:In,backendName:"cpu",kernelFunc:gj};function xj(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o;j(n,"min");let i=y.parseAxisParam(s,n.shape),p=i,u=v.getAxesPermutation(p,n.shape.length),c=n;u!=null&&(c=le({inputs:{x:n},backend:e,attrs:{perm:u}}),p=v.getInnerMostAxes(p.length,n.shape.length)),v.assertAxesAreInnerMostDims("min",p,c.shape.length);let[l,m]=v.computeOutAndReduceShapes(c.shape,p),f=y.sizeFromShape(m),d=y.makeZerosTypedArray(y.sizeFromShape(l),c.dtype),h=e.data.get(c.dataId).values;for(let x=0;x<d.length;++x){let b=x*f,w=h[b];for(let I=0;I<f;++I){let N=h[b+I];(Number.isNaN(N)||N<w)&&(w=N)}d[x]=w}u!=null&&e.disposeIntermediateTensorInfo(c);let g=e.makeTensorInfo(l,c.dtype,d);if(a){let x=v.expandShapeToKeepDim(l,i),b=Dt({inputs:{x:g},backend:e,attrs:{shape:x}});return e.disposeIntermediateTensorInfo(g),b}return g}var k$={kernelName:"Min",backendName:"cpu",kernelFunc:xj};function yj(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{paddings:s,mode:a}=o;j(n,"mirrorPad");let i=s.map((w,I)=>w[0]+n.shape[I]+w[1]),p=s.map(w=>w[0]),u=s.map((w,I)=>w[0]+n.shape[I]),c=a==="reflect"?0:1,l=e.data.get(n.dataId).values,m=n.shape.length,f=y.computeStrides(n.shape),d=y.sizeFromShape(i),h=i.length,g=y.computeStrides(i),x=y.getTypedArrayFromDType(n.dtype,d);for(let w=0;w<d;w++){let I=y.indexToLoc(w,h,g);for(let E=0;E<h;E++)I[E]<p[E]?I[E]=p[E]*2-I[E]-c:I[E]>=u[E]&&(I[E]=(u[E]-1)*2-I[E]+c);I=I.map((E,$)=>E-p[$]);let N=y.locToIndex(I,m,f);x[w]=l[N]}return{dataId:e.write(x,i,n.dtype),shape:i,dtype:n.dtype}}var _$={kernelName:Sn,backendName:"cpu",kernelFunc:yj};var bj=Pt(((r,t)=>{let e=r%t;return r<0&&t<0||r>=0&&t>=0?e:(e+t)%t})),wj=Ht("Mod",bj),E$={kernelName:"Mod",backendName:"cpu",kernelFunc:wj};var A$=cp(Sb());function PI(r){let{inputs:t,backend:e,attrs:o}=r,{logits:n}=t,{dim:s}=o,a=n.shape.length,i=s;if(i===-1&&(i=a-1),i!==a-1)throw Error(`Softmax along a non-last dimension is not yet supported. Logits was rank ${a} and dim was ${i}`);let p=y.parseAxisParam([i],n.shape),u=OI({inputs:{x:n},backend:e,attrs:{reductionIndices:p,keepDims:!1}}),c=v.expandShapeToKeepDim(u.shape,p),l=Dt({inputs:{x:u},backend:e,attrs:{shape:c}}),m=nm({inputs:{a:n,b:l},backend:e}),f=Lw({inputs:{x:m},backend:e}),d=Ia({inputs:{x:f},backend:e,attrs:{axis:p,keepDims:!1}}),h=Dt({inputs:{x:d},backend:e,attrs:{shape:c}}),g=dm({inputs:{a:f,b:h},backend:e});return e.disposeIntermediateTensorInfo(u),e.disposeIntermediateTensorInfo(l),e.disposeIntermediateTensorInfo(m),e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(d),e.disposeIntermediateTensorInfo(h),g}var $$={kernelName:Gn,backendName:"cpu",kernelFunc:PI};function Ij(r){let{inputs:t,backend:e,attrs:o}=r,{logits:n}=t,{numSamples:s,seed:a,normalized:i}=o;j(n,"multinomial");let p=i?n:PI({inputs:{logits:n},backend:e,attrs:{dim:-1}}),u=p.shape[0],c=p.shape[1],l=e.data.get(p.dataId).values,m=[u,s],f=y.makeZerosTypedArray(y.sizeFromShape(m),"int32");for(let d=0;d<u;++d){let h=d*c,g=new Float32Array(c-1);g[0]=l[h];for(let w=1;w<g.length;++w)g[w]=g[w-1]+l[h+w];let x=A$.alea(a.toString()),b=d*s;for(let w=0;w<s;++w){let I=x();f[b+w]=g.length;for(let N=0;N<g.length;N++)if(I<g[N]){f[b+w]=N;break}}}return i||e.disposeIntermediateTensorInfo(p),e.makeTensorInfo(m,"int32",f)}var R$={kernelName:Li,backendName:"cpu",kernelFunc:Ij};var Cj=ze.nonMaxSuppressionV3Impl;function Sj(r){let{inputs:t,backend:e,attrs:o}=r,{boxes:n,scores:s}=t,{maxOutputSize:a,iouThreshold:i,scoreThreshold:p}=o;j(n,"NonMaxSuppression");let u=e.data.get(n.dataId).values,c=e.data.get(s.dataId).values,{selectedIndices:l}=Cj(u,c,a,i,p);return e.makeTensorInfo([l.length],"int32",new Int32Array(l))}var D$={kernelName:Nn,backendName:"cpu",kernelFunc:Sj};var vj=ze.nonMaxSuppressionV4Impl;function Tj(r){let{inputs:t,backend:e,attrs:o}=r,{boxes:n,scores:s}=t,{maxOutputSize:a,iouThreshold:i,scoreThreshold:p,padToMaxOutputSize:u}=o;j(n,"NonMaxSuppressionPadded");let c=e.data.get(n.dataId).values,l=e.data.get(s.dataId).values,{selectedIndices:m,validOutputs:f}=vj(c,l,a,i,p,u);return[e.makeTensorInfo([m.length],"int32",new Int32Array(m)),e.makeTensorInfo([],"int32",new Int32Array([f]))]}var F$={kernelName:kn,backendName:"cpu",kernelFunc:Tj};var Nj=ze.nonMaxSuppressionV5Impl;function kj(r){let{inputs:t,backend:e,attrs:o}=r,{boxes:n,scores:s}=t,{maxOutputSize:a,iouThreshold:i,scoreThreshold:p,softNmsSigma:u}=o;j(n,"NonMaxSuppressionWithScore");let c=e.data.get(n.dataId).values,l=e.data.get(s.dataId).values,m=a,f=i,d=p,h=u,{selectedIndices:g,selectedScores:x}=Nj(c,l,m,f,d,h);return[e.makeTensorInfo([g.length],"int32",new Int32Array(g)),e.makeTensorInfo([x.length],"float32",new Float32Array(x))]}var O$={kernelName:_n,backendName:"cpu",kernelFunc:kj};function _j(r){let{inputs:t,backend:e,attrs:o}=r,{indices:n}=t,{dtype:s,depth:a,onValue:i,offValue:p}=o;j(n,"oneHot");let u=y.sizeFromShape(n.shape),c=new Float32Array(u*a);c.fill(p);let l=e.data.get(n.dataId).values;for(let m=0;m<u;++m)l[m]>=0&&l[m]<a&&(c[m*a+l[m]]=i);return e.makeTensorInfo([...n.shape,a],s,c)}var P$={kernelName:En,backendName:"cpu",kernelFunc:_j};function xm(r){let{inputs:t,backend:e}=r,{x:o}=t;if(o.dtype==="string")throw new Error("zerosLike is not supported for string tensors");if(o.dtype==="complex64"){let n=so({inputs:{input:o},backend:e}),s=xm({inputs:{x:n},backend:e}),a=hs({inputs:{input:o},backend:e}),i=xm({inputs:{x:a},backend:e}),p=De({inputs:{real:s,imag:i},backend:e});return e.disposeIntermediateTensorInfo(n),e.disposeIntermediateTensorInfo(s),e.disposeIntermediateTensorInfo(a),e.disposeIntermediateTensorInfo(i),p}else return gm({backend:e,attrs:{shape:o.shape,value:0,dtype:o.dtype}})}var M$={kernelName:ra,backendName:"cpu",kernelFunc:xm};function L$(r){let{inputs:t,backend:e}=r,{x:o}=t;if(o.dtype==="string")throw new Error("onesLike is not supported for string tensors");if(o.dtype==="complex64"){let n=so({inputs:{input:o},backend:e}),s=L$({inputs:{x:n},backend:e}),a=hs({inputs:{input:o},backend:e}),i=xm({inputs:{x:a},backend:e}),p=De({inputs:{real:s,imag:i},backend:e});return e.disposeIntermediateTensorInfo(n),e.disposeIntermediateTensorInfo(s),e.disposeIntermediateTensorInfo(a),e.disposeIntermediateTensorInfo(i),p}else return gm({backend:e,attrs:{shape:o.shape,value:1,dtype:o.dtype}})}var B$={kernelName:Ps,backendName:"cpu",kernelFunc:L$};function MI(r){let{inputs:t,backend:e,attrs:o}=r,{axis:n}=o;if(t.length===1)return ac({inputs:{input:t[0]},backend:e,attrs:{dim:n}});let s=t[0].shape,a=t[0].dtype;t.forEach(c=>{y.assertShapesMatch(s,c.shape,"All tensors passed to stack must have matching shapes"),y.assert(a===c.dtype,()=>"All tensors passed to stack must have matching dtypes")});let i=[],p=t.map(c=>{let l=ac({inputs:{input:c},backend:e,attrs:{dim:n}});return i.push(l),l}),u=ci({inputs:p,backend:e,attrs:{axis:n}});return i.forEach(c=>e.disposeIntermediateTensorInfo(c)),u}var V$={kernelName:Ms,backendName:"cpu",kernelFunc:MI};function Ej(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{paddings:s,constantValue:a}=o;j(n,"pad");let i=s.map((b,w)=>b[0]+n.shape[w]+b[1]),p=s.map(b=>b[0]),u=e.data.get(n.dataId).values,c=y.sizeFromShape(n.shape),l=n.shape.length,m=y.computeStrides(n.shape),f=y.sizeFromShape(i),d=i.length,h=y.computeStrides(i),g=y.getTypedArrayFromDType(n.dtype,f);a!==0&&g.fill(a);for(let b=0;b<c;b++){let I=y.indexToLoc(b,l,m).map((E,$)=>E+p[$]),N=y.locToIndex(I,d,h);g[N]=u[b]}return{dataId:e.write(g,i,n.dtype),shape:i,dtype:n.dtype}}var Jh={kernelName:$n,backendName:"cpu",kernelFunc:Ej};var $j=Pt((r,t)=>Math.pow(r,t)),Aj=Ht("Pow",$j),W$={kernelName:"Pow",backendName:"cpu",kernelFunc:Aj};function Rj(r){let{inputs:t,backend:e,attrs:o}=r,{paramsNestedSplits:n,paramsDenseValues:s,indices:a}=t,{outputRaggedRank:i}=o,p=n.map(x=>e.data.get(x.dataId).values),u=n.map(x=>x.shape),c=e.data.get(s.dataId).values,l=e.data.get(a.dataId).values,[m,f,d]=gd(p,u,c,s.shape,s.dtype,l,a.shape,i),h=m.map(x=>e.makeTensorInfo([x.length],"int32",x)),g=e.makeTensorInfo(d,s.dtype,f);return h.concat([g])}var z$={kernelName:Bi,backendName:"cpu",kernelFunc:Rj};function Dj(r){let{inputs:t,backend:e,attrs:o}=r,{shape:n,values:s,defaultValue:a,rowPartitionTensors:i}=t,{rowPartitionTypes:p}=o,u=e.data.get(n.dataId).values,c=e.data.get(s.dataId).values,l=e.data.get(a.dataId).values,m=i.map(g=>e.data.get(g.dataId).values),f=i.map(g=>g.shape),[d,h]=xd(u,n.shape,c,s.shape,s.dtype,l,a.shape,m,f,p);return e.makeTensorInfo(d,s.dtype,h)}var G$={kernelName:Vi,backendName:"cpu",kernelFunc:Dj};function Fj(r){let{backend:t,attrs:e}=r,{start:o,stop:n,dtype:s,step:a}=e,i=zu(o,n,a,s);return t.makeTensorInfo([i.length],s,i)}var U$={kernelName:Bs,backendName:"cpu",kernelFunc:Fj};var Oj=yt(Va,r=>1/r),H$={kernelName:Va,backendName:"cpu",kernelFunc:Oj};function Pj(r){let{inputs:t,backend:e,attrs:o}=r,{images:n}=t,{alignCorners:s,halfPixelCenters:a,size:i}=o;j(n,"resizeBilinear");let p=y.computeStrides(n.shape),[u,c]=i,[l,m,f,d]=n.shape,h=e.data.get(n.dataId).values,g=new Float32Array(y.sizeFromShape([l,u,c,d])),x=[s&&u>1?m-1:m,s&&c>1?f-1:f],b=[s&&u>1?u-1:u,s&&c>1?c-1:c],w=0,I=x[0]/b[0],N=x[1]/b[1];for(let E=0;E<l;E++)for(let $=0;$<u;$++){let A;a?A=I*($+.5)-.5:A=I*$;let F=Math.max(0,Math.floor(A)),O=A-F,M=Math.min(m-1,Math.ceil(A)),L=E*p[0]+F*p[1],V=E*p[0]+M*p[1];for(let G=0;G<c;G++){let z;a?z=N*(G+.5)-.5:z=N*G;let H=Math.max(0,Math.floor(z)),q=z-H,K=Math.min(f-1,Math.ceil(z)),X=L+H*p[2],Q=V+H*p[2],tt=L+K*p[2],nt=V+K*p[2];for(let Y=0;Y<d;Y++){let Z=h[X+Y],st=h[Q+Y],at=h[tt+Y],ct=h[nt+Y],xt=Z+(at-Z)*q,bt=st+(ct-st)*q,Tt=xt+(bt-xt)*O;g[w++]=Tt}}}return e.makeTensorInfo([l,u,c,d],"float32",g)}var q$={kernelName:On,backendName:"cpu",kernelFunc:Pj};function Mj(r){let{inputs:t,backend:e,attrs:o}=r,{images:n,dy:s}=t,{alignCorners:a}=o;j([s,n],"resizeBilinearGrad");let i=y.computeStrides(n.shape),[p,u,c,l]=n.shape,[,m,f]=s.shape,d=new Float32Array(p*u*c*l),h=[a&&m>1?u-1:u,a&&f>1?c-1:c],g=[a&&m>1?m-1:m,a&&f>1?f-1:f],x=h[0]/g[0],b=h[1]/g[1],w=e.data.get(s.dataId).values,I=0;for(let N=0;N<p;N++){let E=N*i[0];for(let $=0;$<m;$++){let A=$*x,F=Math.floor(A),O=Math.min(Math.ceil(A),u-1),M=E+F*i[1],L=E+O*i[1],V=A-F,G=1-V;for(let z=0;z<f;z++){let H=z*b,q=Math.floor(H),K=Math.min(Math.ceil(H),c-1),X=H-q,Q=1-X,tt=M+q*i[2],nt=M+K*i[2],Y=L+q*i[2],Z=L+K*i[2],st=G*Q,at=G*X,ct=V*Q,xt=V*X;for(let bt=0;bt<l;bt++){let Tt=w[I++];d[tt+bt]+=Tt*st,d[nt+bt]+=Tt*at,d[Y+bt]+=Tt*ct,d[Z+bt]+=Tt*xt}}}}return e.makeTensorInfo([p,c,u,l],"float32",d)}var K$={kernelName:Rc,backendName:"cpu",kernelFunc:Mj};function Lj(r){let{inputs:t,backend:e,attrs:o}=r,{images:n}=t,{alignCorners:s,halfPixelCenters:a,size:i}=o;j(n,"resizeNearestNeighbor");let p=y.computeStrides(n.shape),[u,c]=i,[l,m,f,d]=n.shape,h=e.data.get(n.dataId).values,g=new Float32Array(l*u*c*d),x=[s&&u>1?m-1:m,s&&c>1?f-1:f],b=[s&&u>1?u-1:u,s&&c>1?c-1:c],w=x[0]/b[0],I=x[1]/b[1],N=0;for(let E=0;E<l;E++){let $=E*p[0];for(let A=0;A<u;A++){let F=a?w*(A+.5):w*A,O=Math.min(m-1,s?Math.round(F):Math.floor(F));a&&(O=Math.max(0,O));let M=$+O*p[1];for(let L=0;L<c;L++){let V=a?I*(L+.5):I*L,G=Math.min(f-1,s?Math.round(V):Math.floor(V));a&&(G=Math.max(0,G));let z=M+G*p[2];for(let H=0;H<d;H++){let q=h[z+H];g[N++]=q}}}}return e.makeTensorInfo([l,u,c,d],n.dtype,g)}var j$={kernelName:Fn,backendName:"cpu",kernelFunc:Lj};function Bj(r){let{inputs:t,backend:e,attrs:o}=r,{images:n,dy:s}=t,{alignCorners:a}=o;j([s,n],"resizeNearestNeighborGrad");let i=y.computeStrides(n.shape),p=y.computeStrides(s.shape),[u,c,l,m]=n.shape,[,f,d]=s.shape,h=new Float32Array(u*c*l*m),g=e.data.get(s.dataId).values,x=[a&&f>1?c-1:c,a&&d>1?l-1:l],b=[a&&f>1?f-1:f,a&&d>1?d-1:d],w=x[0]/b[0],I=x[1]/b[1],N=1/w,E=1/I,$=Math.ceil(N)*2+2,A=Math.ceil(E)*2+2;for(let F=0;F<u;F++){let O=F*i[0];for(let M=0;M<c;M++){let L=O+M*i[1],V=Math.floor(M*N),G=Math.floor(V-$/2);for(let z=0;z<l;z++){let H=L+z*i[2],q=Math.floor(z*E),K=Math.floor(q-A/2);for(let X=0;X<m;X++){let Q=0;for(let tt=0;tt<$;tt++){let nt=tt+G;if(nt<0||nt>=f)continue;let Y=O+nt*p[1],Z=nt*w,st=Math.min(c-1,a?Math.round(Z):Math.floor(Z));if(M===st)for(let at=0;at<A;at++){let ct=at+K;if(ct<0||ct>=d)continue;let xt=Y+ct*p[2],bt=ct*I,Tt=Math.min(l-1,a?Math.round(bt):Math.floor(bt));z===Tt&&(Q+=g[xt+X])}}h[H+X]=Q}}}}return e.makeTensorInfo(n.shape,n.dtype,h)}var X$={kernelName:Ac,backendName:"cpu",kernelFunc:Bj};function Vj(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{dims:s}=o;j(n,"reverse");let a=n.shape.length,i=y.parseAxisParam(s,n.shape);if(a===0)return Ze({inputs:{x:n},backend:e});let p=new Xt(n.shape,n.dtype),u=e.bufferSync(n);for(let c=0;c<p.size;c++){let l=p.indexToLoc(c),m=l.slice();i.forEach(f=>m[f]=n.shape[f]-1-m[f]),p.set(u.get(...m),...l)}return e.makeTensorInfo(p.shape,p.dtype,p.values)}var Y$={kernelName:Mn,backendName:"cpu",kernelFunc:Vj};var Q$={kernelName:Yn,backendName:"cpu",kernelFunc:({inputs:r,attrs:t,backend:e})=>{let{image:o}=r,{radians:n,fillValue:s,center:a}=t,i=e,p=y.getTypedArrayFromDType(o.dtype,y.sizeFromShape(o.shape)),[u,c,l,m]=o.shape,[f,d]=v.getImageCenter(a,c,l),h=255,g=Math.sin(n),x=Math.cos(n),b=i.data.get(o.dataId).values;for(let I=0;I<u;I++){let N=I*l*c*m;for(let E=0;E<c;E++){let $=E*(l*m);for(let A=0;A<l;A++){let F=A*m;for(let O=0;O<m;O++){let M=[u,E,A,O],L=M[2],V=M[1],G=(L-f)*x-(V-d)*g,z=(L-f)*g+(V-d)*x;G=Math.round(G+f),z=Math.round(z+d);let H=s;if(typeof s!="number"&&(O===3?H=h:H=s[O]),G>=0&&G<l&&z>=0&&z<c){let K=z*(l*m),X=G*m,Q=N+K+X+O;H=b[Q]}let q=N+$+F+O;p[q]=H}}}}return{dataId:i.write(p,o.shape,o.dtype),shape:o.shape,dtype:o.dtype}}};var Wj=yt(Ln,r=>{let t=Math.floor(r);return r-t<.5?Math.floor(r):r-t>.5?Math.ceil(r):t%2===0?t:t+1}),Z$={kernelName:Ln,backendName:"cpu",kernelFunc:Wj};function zj(r){let{inputs:t,backend:e,attrs:o}=r,{indices:n,updates:s}=t,{shape:a}=o,{sliceRank:i,numUpdates:p,sliceSize:u,strides:c,outputSize:l}=v.calculateShapes(s,n,a),m=!0,f=e.bufferSync(n),d=e.bufferSync(s),h=xa(f,d,a,l,u,p,i,c,0,m);return e.makeTensorInfo(a,h.dtype,h.values)}var J$={kernelName:Vn,backendName:"cpu",kernelFunc:zj};function Gj(r,t){let e=0,o=r.length,n=0;for(;e<o;)n=Math.floor((e+o)/2),r[n]<t?e=n+1:o=n;return o}function Uj(r,t){let e=0,o=r.length,n=0;for(;e<o;)n=Math.floor((e+o)/2),r[n]<=t?e=n+1:o=n;return o}function tA(r,t,e,o,n,s){let a=y.getArrayFromDType("int32",e*n);for(let i=0;i<e;++i){let p=r.slice(i*o,(i+1)*o),u=i*n;for(let c=0;c<n;++c)a[u+c]=s==="left"?Gj(p,t[c+u]):Uj(p,t[c+u])}return a}function Hj(r){let{inputs:t,backend:e,attrs:o}=r,{sortedSequence:n,values:s}=t,{side:a}=o,i=e.data.get(n.dataId).values,p=e.data.get(s.dataId).values,u=tA(i,p,n.shape[0],n.shape[1],s.shape[1],a);return e.makeTensorInfo(s.shape,"int32",u)}var eA={kernelName:zi,backendName:"cpu",kernelFunc:Hj};function qj(r){let{inputs:t,backend:e}=r,{condition:o,t:n,e:s}=t;j([o,n,s],"select");let a=o.shape.length,i=e.data.get(o.dataId).values,p=e.data.get(n.dataId).values,u=e.data.get(s.dataId).values,c=Ie(n.dtype,s.dtype),l=y.makeZerosTypedArray(y.sizeFromShape(n.shape),c),m=0,f=a===0||a>1||n.shape.length===1?1:y.sizeFromShape(n.shape.slice(1));for(let d=0;d<i.length;d++)for(let h=0;h<f;h++)i[d]===1?l[m++]=p[d]:l[m++]=u[d];return e.makeTensorInfo(n.shape,c,l)}var rA={kernelName:Ws,backendName:"cpu",kernelFunc:qj};var Kj=v.SELU_SCALEALPHA,jj=v.SELU_SCALE,Xj=yt(Wa,r=>r>=0?jj*r:Kj*(Math.exp(r)-1)),oA={kernelName:Wa,backendName:"cpu",kernelFunc:Xj};var Yj=yt(Ga,r=>r<0?-1:r>0?1:0),nA={kernelName:Ga,backendName:"cpu",kernelFunc:Yj};var Qj=yt("Sin",r=>Math.sin(r)),sA={kernelName:"Sin",backendName:"cpu",kernelFunc:Qj};var Zj=yt(za,r=>Math.sinh(r)),aA={kernelName:za,backendName:"cpu",kernelFunc:Zj};var Jj=11920928955078125e-23,iA=Math.log(Jj)+2,tX=yt(Ua,r=>{let t=r>-iA,e=r<iA,o=Math.exp(r),n;return e?n=o:t?n=r:n=Math.log(1+o),n}),uA={kernelName:Ua,backendName:"cpu",kernelFunc:tX};function eX(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{blockShape:s,paddings:a}=o;j([n],"spaceToBatchND");let i=y.sizeFromShape(s),p=[[0,0]];p.push(...a);for(let E=1+s.length;E<n.shape.length;++E)p.push([0,0]);let u=Jh.kernelFunc({inputs:{x:n},backend:e,attrs:{paddings:p,constantValue:0}}),c=v.getReshaped(u.shape,s,i,!1),l=v.getPermuted(c.length,s.length,!1),m=v.getReshapedPermuted(u.shape,s,i,!1),h=Dt({inputs:{x:u},backend:e,attrs:{shape:c}}),b=le({inputs:{x:h},backend:e,attrs:{perm:l}}),N=Dt({inputs:{x:b},backend:e,attrs:{shape:m}});return e.disposeIntermediateTensorInfo(u),e.disposeIntermediateTensorInfo(h),e.disposeIntermediateTensorInfo(b),N}var pA={kernelName:Hs,backendName:"cpu",kernelFunc:eX};function rX(r){let{inputs:t,backend:e}=r,{indices:o,values:n,denseShape:s,defaultValue:a}=t;if(s.shape.length!==1)throw new Error(`Dense shape must be a vector, saw:
        ${s.shape}`);if(o.shape.length!==2)throw new Error(`Indices must be a matrix, saw:
        ${o.shape}`);if(n.shape.length!==1)throw new Error(`Values must be a vector, saw:
        ${n.shape}`);if(a.shape.length!==0)throw new Error(`Default value must be a scalar, saw:
        ${a.shape}`);let i=e.data.get(o.dataId).values,p=e.data.get(n.dataId).values,u=e.data.get(s.dataId).values,c=e.data.get(a.dataId).values[0],[l,m,f,d,h]=yd(i,o.shape,o.dtype,p,n.dtype,u,c);return[e.makeTensorInfo(m,o.dtype,l),e.makeTensorInfo([m[0]],n.dtype,f),e.makeTensorInfo([d.length],"bool",new Uint8Array(d.map(g=>Number(g)))),e.makeTensorInfo([h.length],o.dtype,new Int32Array(h))]}var cA={kernelName:Ks,backendName:"cpu",kernelFunc:rX};function oX(r){let{inputs:t,backend:e}=r,{inputIndices:o,inputShape:n,newShape:s}=t;if(o.shape.length!==2)throw new Error(`Input indices should be a matrix but received shape
        ${o.shape}`);if(n.shape.length!==1)throw new Error(`Input shape should be a vector but received shape
        ${n.shape}`);if(s.shape.length!==1)throw new Error(`Target shape should be a vector but received shape ${s.shape}`);let a=Array.from(e.data.get(n.dataId).values),i=e.data.get(o.dataId).values,p=Array.from(e.data.get(s.dataId).values),[u,c,l]=bd(i,o.shape,o.dtype,a,p);return[e.makeTensorInfo(c,o.dtype,u),e.makeTensorInfo([l.length],s.dtype,new Int32Array(l))]}var lA={kernelName:Un,backendName:"cpu",kernelFunc:oX};function nX(r){let{inputs:t,backend:e}=r,{data:o,indices:n,segmentIds:s}=t;if(o.shape.length<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(n.shape.length!==1)throw new Error(`Indices should be a vector but received shape
          ${n.shape}`);if(s.shape.length!==1)throw new Error(`Segment ids should be a vector but received shape
          ${s.shape}`);if(n.shape[0]!==s.shape[0])throw new Error("segmentIds and indices should have same size.");let a=e.data.get(o.dataId).values,i=e.data.get(n.dataId).values,p=e.data.get(s.dataId).values,[u,c]=jp(a,o.shape,o.dtype,i,p,!0);return e.makeTensorInfo(c,o.dtype,u)}var mA={kernelName:js,backendName:"cpu",kernelFunc:nX};function sX(r){let{inputs:t,backend:e}=r,{data:o,indices:n,segmentIds:s}=t;if(o.shape.length<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(n.shape.length!==1)throw new Error(`Indices should be a vector but received shape
         ${n.shape}`);if(s.shape.length!==1)throw new Error(`Segment ids should be a vector but received shape
         ${s.shape}`);if(n.shape[0]!==s.shape[0])throw new Error("segmentIds and indices should have same size.");let a=e.data.get(o.dataId).values,i=e.data.get(n.dataId).values,p=e.data.get(s.dataId).values,[u,c]=jp(a,o.shape,o.dtype,i,p);return e.makeTensorInfo(c,o.dtype,u)}var fA={kernelName:Xs,backendName:"cpu",kernelFunc:sX};function aX(r){let{inputs:t,backend:e,attrs:o}=r,{sparseIndices:n,sparseValues:s,defaultValue:a}=t,{outputShape:i}=o,{sliceRank:p,numUpdates:u,sliceSize:c,strides:l,outputSize:m}=v.calculateShapes(s,n,i),f=!1,d=e.bufferSync(n),h;switch(s.dtype){case"bool":{let g=e.bufferSync(s),x=!!e.data.get(a.dataId).values[0];h=xa(d,g,i,m,c,u,p,l,x,f);break}case"float32":{let g=e.bufferSync(s),x=e.data.get(a.dataId).values[0];h=xa(d,g,i,m,c,u,p,l,x,f);break}case"int32":{let g=e.bufferSync(s),x=e.data.get(a.dataId).values[0];h=xa(d,g,i,m,c,u,p,l,x,f);break}case"string":{let g=e.bufferSync(s),x=y.decodeString(e.data.get(a.dataId).values[0]);h=xa(d,g,i,m,c,u,p,l,x,f);break}default:throw new Error(`Unsupported type ${s.dtype}`)}return e.makeTensorInfo(i,h.dtype,h.values)}var dA={kernelName:Gi,backendName:"cpu",kernelFunc:aX};function iX(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{numOrSizeSplits:s,axis:a}=o,i=y.parseAxisParam(a,n.shape)[0],p=v.prepareSplitSize(n,s,i),u=new Array(n.shape.length).fill(0),c=n.shape.slice();return p.map(l=>{let m=[...c];m[i]=l;let f=po({inputs:{x:n},backend:e,attrs:{begin:u,size:m}});return u[i]+=l,f})}var hA={kernelName:qs,backendName:"cpu",kernelFunc:iX};var gA={kernelName:Ui,backendName:"cpu",kernelFunc:({inputs:r,backend:t})=>{let{x:e}=r,o=t;j(e,"square");let n=o.data.get(e.dataId).values,s=new Float32Array(n.length);for(let i=0;i<n.length;++i){let p=n[i];s[i]=p*p}return{dataId:o.write(s,e.shape,e.dtype),shape:e.shape,dtype:e.dtype}}};var uX=yt(Co,(r,t)=>{let e=t;return isNaN(r)?NaN:r>0?1:e.alpha}),xA={kernelName:Co,backendName:"cpu",kernelFunc:uX};function pX(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{begin:s,end:a,strides:i,beginMask:p,endMask:u,ellipsisMask:c,newAxisMask:l,shrinkAxisMask:m}=o;j(n,"stridedSlice");let{finalShapeSparse:f,finalShape:d,isIdentity:h,sliceDim0:g,isSimpleSlice:x,begin:b,end:w,strides:I}=ie.sliceInfo(n.shape,s,a,i,p,u,c,l,m),N;if(h)N=Dt({inputs:{x:n},backend:e,attrs:{shape:d}});else if(g||x){y.assert(n.shape.length>=1,()=>`Input must have rank at least 1, got: ${n.shape.length}`);let E=ie.computeOutShape(b,w,I),$=po({inputs:{x:n},backend:e,attrs:{begin:b,size:E}});N=Dt({inputs:{x:$},backend:e,attrs:{shape:d}}),e.disposeIntermediateTensorInfo($)}else{let E=e.bufferSync(n),$=wd(f,E,I,b);N=e.makeTensorInfo(d,$.dtype,$.values)}return N}var yA={kernelName:qn,backendName:"cpu",kernelFunc:pX};function cX(r){let{inputs:t,backend:e,attrs:o}=r,{separator:n,nGramWidths:s,leftPad:a,rightPad:i,padWidth:p,preserveShortSequences:u}=o,{data:c,dataSplits:l}=t,m=e.data.get(c.dataId).values,f=e.data.get(l.dataId).values,[d,h]=Uu(m,f,n,s,a,i,p,u);return[e.makeTensorInfo([d.length],"string",d),e.makeTensorInfo(l.shape,"int32",h)]}var bA={kernelName:Ys,backendName:"cpu",kernelFunc:cX};function lX(r){let{inputs:t,backend:e,attrs:o}=r,{skipEmpty:n}=o,{input:s,delimiter:a}=t;if(s.dtype!=="string")throw new Error("Input must be of datatype string");if(s.shape.length!==1)throw new Error(`Input must be a vector, got shape: ${s.shape}`);if(a.shape.length!==0)throw new Error(`Delimiter must be a scalar, got shape: ${a.shape}`);let i=e.data.get(s.dataId).values,p=e.data.get(a.dataId).values[0],[u,c,l]=Hu(i,p,n),m=c.length;return[e.makeTensorInfo([m,2],"int32",u),e.makeTensorInfo([m],"string",c),e.makeTensorInfo([2],"int32",new Int32Array(l))]}var wA={kernelName:Qs,backendName:"cpu",kernelFunc:lX};function mX(r){let{inputs:t,backend:e,attrs:o}=r,{numBuckets:n}=o,{input:s}=t;if(s.dtype!=="string")throw new Error("Input must be of datatype string");if(n<=0)throw new Error("Number of buckets must be at least 1");let a=e.data.get(s.dataId).values,i=qu(a,n);return e.makeTensorInfo(s.shape,"int32",i)}var IA={kernelName:Zs,backendName:"cpu",kernelFunc:mX};var fX=yt("Tan",r=>Math.tan(r)),CA={kernelName:"Tan",backendName:"cpu",kernelFunc:fX};var dX=yt(Kn,r=>Math.tanh(r)),SA={kernelName:Kn,backendName:"cpu",kernelFunc:dX};function hX(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{reps:s}=o;j(n,"tile");let a=Id(e.bufferSync(n),s);return e.makeTensorInfo(a.shape,a.dtype,a.values)}var vA={kernelName:Xr,backendName:"cpu",kernelFunc:hX};function gX(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{k:s,sorted:a}=o;j(n,"topk");let i=e.data.get(n.dataId).values,[p,u]=Cd(i,n.shape,n.dtype,s,a);return[e.makeTensorInfo(p.shape,p.dtype,p.values),e.makeTensorInfo(u.shape,u.dtype,u.values)]}var TA={kernelName:jn,backendName:"cpu",kernelFunc:gX};function xX(r){let{inputs:t,attrs:e,backend:o}=r,{image:n,transforms:s}=t,{interpolation:a,fillMode:i,fillValue:p,outputShape:u}=e,[c,l,m,f]=n.shape,[d,h]=u??[l,m],g=[c,d,h,f],x=y.computeStrides(n.shape),b=x[0],w=x[1],I=x[2],N=y.computeStrides(g),E=N[0],$=N[1],A=N[2],F=y.getTypedArrayFromDType(n.dtype,y.sizeFromShape(g));F.fill(p);let O=o.data.get(n.dataId).values,M=o.data.get(s.dataId).values;for(let V=0;V<c;++V){let G=s.shape[0]===1?M:M.subarray(V*8,V*8+8);for(let z=0;z<d;++z)for(let H=0;H<h;++H)for(let q=0;q<f;++q){let K,X=G[6]*H+G[7]*z+1;if(X===0)continue;let Q=(G[0]*H+G[1]*z+G[2])/X,tt=(G[3]*H+G[4]*z+G[5])/X,nt=NA(Q,m,i),Y=NA(tt,l,i);switch(a){case"nearest":K=CX(O,l,m,b,w,I,V,Y,nt,q,p);break;case"bilinear":K=SX(O,l,m,b,w,I,V,Y,nt,q,p);break;default:throw new Error(`Error in Transform: Expect 'nearest' or 'bilinear', but got ${a}`)}let Z=V*E+z*$+H*A+q;F[Z]=K}return o.makeTensorInfo(g,n.dtype,F)}return{dataId:o.write(F,g,n.dtype),shape:n.shape,dtype:n.dtype}}var kA={kernelName:Xn,backendName:"cpu",kernelFunc:xX};function NA(r,t,e){switch(e){case"reflect":return yX(r,t);case"wrap":return bX(r,t);case"nearest":return IX(r,t);default:return wX(r,t)}}function yX(r,t){let e=r;if(e<0)if(t<=1)e=0;else{let o=2*t;e<o&&(e=o*Math.trunc(-e/o)+e),e=e<-t?e+o:-e-1}else if(e>t-1)if(t<=1)e=0;else{let o=2*t;e-=o*Math.trunc(e/o),e>=t&&(e=o-e-1)}return y.clamp(0,e,t-1)}function bX(r,t){let e=r;if(e<0)if(t<=1)e=0;else{let o=t-1;e+=t*(Math.trunc(-e/o)+1)}else if(e>t-1)if(t<=1)e=0;else{let o=t-1;e-=t*Math.trunc(e/o)}return y.clamp(0,e,t-1)}function wX(r,t){return r}function IX(r,t){return y.clamp(0,r,t-1)}function ym(r,t,e,o,n,s,a,i,p,u,c){let l=a*o+i*n+p*s+u;return 0<=i&&i<t&&0<=p&&p<e?r[l]:c}function CX(r,t,e,o,n,s,a,i,p,u,c){let l=Math.round(i),m=Math.round(p);return ym(r,t,e,o,n,s,a,l,m,u,c)}function SX(r,t,e,o,n,s,a,i,p,u,c){let l=Math.floor(i),m=Math.floor(p),f=l+1,d=m+1,h=(d-p)*ym(r,t,e,o,n,s,a,l,m,u,c)+(p-m)*ym(r,t,e,o,n,s,a,l,d,u,c),g=(d-p)*ym(r,t,e,o,n,s,a,f,m,u,c)+(p-m)*ym(r,t,e,o,n,s,a,f,d,u,c);return(f-i)*h+(i-l)*g}function vX(r){let{inputs:t,attrs:e,backend:o}=r,{axis:n}=e,{x:s}=t;j(s,"unique");let a=o.data.get(s.dataId).values,{outputValues:i,outputShape:p,indices:u}=Sd(a,n,s.shape,s.dtype);return[o.makeTensorInfo(p,s.dtype,i),o.makeTensorInfo([u.length],"int32",u)]}var _A={kernelName:Hi,backendName:"cpu",kernelFunc:vX};function TX(r){let{inputs:t,backend:e,attrs:o}=r,{value:n}=t,{axis:s}=o;s<0&&(s+=n.shape.length);let a=n.shape.length,i=n.shape[s],p=new Array(a-1),u=0;for(let f=0;f<a;f++)f!==s&&(p[u++]=n.shape[f]);let c=new Array(a).fill(0),l=n.shape.slice();l[s]=1;let m=new Array(i);for(let f=0;f<m.length;f++){c[s]=f;let d=po({inputs:{x:n},backend:e,attrs:{begin:c,size:l}});m[f]=Dt({inputs:{x:d},backend:e,attrs:{shape:p}}),e.disposeIntermediateTensorInfo(d)}return m}var EA={kernelName:ea,backendName:"cpu",kernelFunc:TX};function NX(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,segmentIds:s}=t,{numSegments:a}=o;j(n,"unsortedSegmentSum");let i=n.shape.length,p=s.shape.length,u=[],c=[],l=i-p,m=s;for(let d=0;d<l;++d){let h=ac({inputs:{input:m},backend:e,attrs:{dim:d+1}});m=h,c.push(h)}for(let d=0;d<a;++d){let h=y.createScalarValue(d,"int32"),g=e.makeTensorInfo([],"int32",h),x=Pw({inputs:{a:g,b:m},backend:e}),b=ao({inputs:{x},backend:e,attrs:{dtype:"float32"}}),w=Wu({inputs:{a:b,b:n},backend:e}),I=Ia({inputs:{x:w},backend:e,attrs:{axis:0,keepDims:!1}});u.push(I),c.push(g),c.push(x),c.push(b),c.push(w),c.push(I)}let f=MI({inputs:u,backend:e,attrs:{axis:0}});return c.forEach(d=>e.disposeIntermediateTensorInfo(d)),f}var $A={kernelName:qi,backendName:"cpu",kernelFunc:NX};var kX=[o2,VT,n2,s2,HT,a2,i2,u2,p2,c2,l2,m2,f2,d2,h2,x2,y2,b2,w2,r2,I2,C2,S2,v2,UT,qT,T2,WT,N2,_2,E2,$2,A2,R2,D2,F2,O2,P2,M2,L2,B2,V2,W2,z2,G2,U2,H2,q2,K2,j2,Y2,YE,Q2,KT,Z2,jT,J2,XT,t$,e$,r$,YT,o$,n$,s$,a$,i$,QT,ZT,zT,u$,k2,p$,c$,l$,QE,JT,tN,m$,eN,f$,d$,h$,g$,x$,y$,b$,rN,w$,I$,C$,S$,T$,N$,k$,oN,_$,E$,R$,nN,sN,D$,F$,O$,aN,P$,B$,V$,Jh,W$,ZE,uN,z$,G$,U$,GT,hm,H$,JE,t2,e2,q$,K$,j$,X$,Y$,Q$,Z$,mN,J$,eA,rA,oA,dN,nA,sA,aA,hN,$$,uA,pA,cA,lA,mA,fA,dA,hA,xN,gA,yN,xA,yA,bA,wA,IA,bN,X2,CA,SA,vA,TA,kA,iN,_A,EA,$A,M$];for(let r of kX)Ha(r);var _t;(function(r){r[r.float32=0]="float32",r[r.int32=1]="int32",r[r.bool=2]="bool",r[r.string=3]="string",r[r.complex64=4]="complex64"})(_t||(_t={}));var li;(function(r){r[r.linear=0]="linear",r[r.relu=1]="relu",r[r.relu6=2]="relu6",r[r.prelu=3]="prelu",r[r.leakyrelu=4]="leakyrelu",r[r.sigmoid=5]="sigmoid",r[r.elu=6]="elu"})(li||(li={}));var AA;function _X(r){AA=r.wasm.cwrap(So,null,["number","array","number","number","array","number","number","number","number","number","number","number","number"])}function EX(r){let{inputs:t,backend:e,attrs:o}=r,{a:n,b:s,bias:a,preluActivationWeights:i}=t;if(n.dtype!=="float32"||s.dtype!=="float32")throw new Error("_FusedMatMul for non non-float32 tensors not yet supported.");let{transposeA:p,transposeB:u,activation:c,leakyreluAlpha:l}=o,m=e.dataIdMap.get(n.dataId).id,f=e.dataIdMap.get(s.dataId).id,d=0;if(a!=null){let A=e.dataIdMap.get(a.dataId);if(A.shape.length!==1)throw new Error(`_FusedMatMul only supports rank-1 bias but got rank ${A.shape.length}.`);d=A.id}let h=i==null?0:e.dataIdMap.get(i.dataId).id,g=li[c];if(g==null)throw new Error(`${c} activation not yet supported for FusedConv2D in the wasm backend.`);let x=p?n.shape[2]:n.shape[1],b=u?s.shape[1]:s.shape[2],w=hr.assertAndGetBroadcastShape(n.shape.slice(0,-2),s.shape.slice(0,-2)),I=e.makeOutput([...w,x,b],n.dtype),N=e.dataIdMap.get(I.dataId).id,E=new Uint8Array(new Int32Array(n.shape).buffer),$=new Uint8Array(new Int32Array(s.shape).buffer);return AA(m,E,n.shape.length,f,$,s.shape.length,p,u,g,d,h,l||0,N),I}var RA={kernelName:So,backendName:"wasm",setupFunc:_X,kernelFunc:EX};function qt(r,t){let e;function o(s){e=s.wasm.cwrap(r,null,["number","number","number"])}function n(s){let{backend:a,inputs:{x:i}}=s,p=a.dataIdMap.get(i.dataId).id,u=a.makeOutput(i.shape,t||i.dtype),c=a.dataIdMap.get(u.dataId).id;return y.sizeFromShape(u.shape)===0||e(p,_t[i.dtype],c),u}return{kernelName:r,backendName:"wasm",setupFunc:o,kernelFunc:n}}var DA=qt("Abs");function Qt(r,t,e){let o;function n(a){o=a.wasm.cwrap(r,null,["number","array","number","number","array","number","number","number"])}function s(a){let{backend:i,inputs:p}=a,{a:u,b:c}=p,l=i.dataIdMap.get(u.dataId).id,m=i.dataIdMap.get(c.dataId).id,f=e??u.dtype,d=v.assertAndGetBroadcastShape(u.shape,c.shape),h=i.makeOutput(d,f);if(y.sizeFromShape(d)===0)return h;let g=new Uint8Array(new Int32Array(u.shape).buffer),x=new Uint8Array(new Int32Array(c.shape).buffer),b=i.dataIdMap.get(h.dataId).id;return o(l,g,u.shape.length,m,x,c.shape.length,_t[u.dtype],b),h}return{kernelName:r,backendName:"wasm",setupFunc:n,kernelFunc:s}}var $X=!0,FA=Qt("Add",$X);var OA;function AX(r){OA=r.wasm.cwrap(Uo,null,["array","number","number","number"])}function RX(r){let{inputs:t,backend:e}=r,o=e.makeOutput(t[0].shape,t[0].dtype);if(y.sizeFromShape(o.shape)===0)return o;let n=t.map(i=>e.dataIdMap.get(i.dataId).id),s=new Uint8Array(new Int32Array(n).buffer),a=e.dataIdMap.get(o.dataId).id;return OA(s,n.length,_t[o.dtype],a),o}var PA={kernelName:Uo,backendName:"wasm",setupFunc:AX,kernelFunc:RX};function ep(r){let{inputs:{x:t},backend:e}=r,o=e.makeOutput(t.shape,t.dtype),n=e.typedArrayFromHeap(t);return e.typedArrayFromHeap(o).set(n),o}var MA={kernelName:Io,backendName:"wasm",kernelFunc:ep};var LA;function DX(r){LA=r.wasm.cwrap(Yr,null,["number","array","number","number","number","array","number"])}function qr(r){let{inputs:t,backend:e,attrs:o}=r,[n,s]=OX(t.x.shape,o.perm),a=!0;for(let d=0;d<s.length;d++)s[d]!==d&&(a=!1);let i=FX(t.x.shape,o.perm),p={dataId:t.x.dataId,shape:n,dtype:t.x.dtype};if(a){let d=ep({inputs:t,backend:e});return d.shape=i,d}let u=e.makeOutput(i,p.dtype),c=e.dataIdMap.get(p.dataId).id,l=e.dataIdMap.get(u.dataId).id,m=new Uint8Array(new Int32Array(s).buffer),f=new Uint8Array(new Int32Array(p.shape).buffer);return LA(c,f,p.shape.length,_t[p.dtype],l,m,s.length),u}function FX(r,t){let e=new Array(r.length);for(let o=0;o<e.length;o++)e[o]=r[t[o]];return e}function OX(r,t){let e=[],o=[];for(let n=0;n<r.length;++n)r[n]!==1&&e.push(r[n]),r[t[n]]!==1&&o.push(t[n]);for(let n=0;n<o.length;++n){let s=-1;for(let a=0;a<o.length;++a)o[a]>=n&&(s===-1||o[s]>o[a])&&(s=a);o[s]=n}return[e,o]}var BA={kernelName:Yr,backendName:"wasm",kernelFunc:qr,setupFunc:DX};function mr(r,t,e){let o=r.shape,n=r.shape.length,s=y.parseAxisParam(t,o),a=s,i=v.getAxesPermutation(a,n),p=null,u=!1;if(i!=null){let c=new Array(n);for(let f=0;f<c.length;f++)c[f]=o[i[f]];a=v.getInnerMostAxes(a.length,n),p=qr({inputs:{x:r},attrs:{perm:i},backend:e});let l=e.dataIdMap.get(r.dataId).id;e.dataIdMap.get(p.dataId).id!==l&&(u=!0)}return{transposed:p,originalAxes:s,axes:a,inputWasTransposed:u}}var VA;function PX(r){VA=r.wasm.cwrap("All",null,["number, number, number"])}function MX(r){let{backend:t,inputs:e,attrs:o}=r,{axis:n,keepDims:s}=o,{x:a}=e,p=t.dataIdMap.get(a.dataId).id,u=a,{transposed:c,axes:l,originalAxes:m,inputWasTransposed:f}=mr(a,n,t);if(f){let w=t.dataIdMap.get(c.dataId).id;u=c,p=w}let d=u.shape.length;v.assertAxesAreInnerMostDims("all",l,d);let[h,g]=v.computeOutAndReduceShapes(u.shape,l),x=y.sizeFromShape(g),b=t.makeOutput(h,a.dtype);if(y.sizeFromShape(u.shape)!==0){let w=t.dataIdMap.get(b.dataId).id;VA(p,x,w)}if(f&&t.disposeData(c.dataId),s){let w=v.expandShapeToKeepDim(b.shape,m);b.shape=w}return b}var WA={kernelName:"All",backendName:"wasm",setupFunc:PX,kernelFunc:MX};var zA;function LX(r){zA=r.wasm.cwrap("Any",null,["number, number, number"])}function BX(r){let{backend:t,inputs:e,attrs:o}=r,{axis:n,keepDims:s}=o,{x:a}=e,p=t.dataIdMap.get(a.dataId).id,u=a,{transposed:c,axes:l,originalAxes:m,inputWasTransposed:f}=mr(a,n,t);if(f){let w=t.dataIdMap.get(c.dataId).id;u=c,p=w}let d=u.shape.length;v.assertAxesAreInnerMostDims("any",l,d);let[h,g]=v.computeOutAndReduceShapes(u.shape,l),x=y.sizeFromShape(g),b=t.makeOutput(h,a.dtype);if(y.sizeFromShape(u.shape)!==0){let w=t.dataIdMap.get(b.dataId).id;zA(p,x,w)}if(f&&t.disposeData(c.dataId),s){let w=v.expandShapeToKeepDim(b.shape,m);b.shape=w}return b}var GA={kernelName:"Any",backendName:"wasm",setupFunc:LX,kernelFunc:BX};var UA;function VX(r){UA=r.wasm.cwrap(Ho,null,["number","number","number","number","number"])}function WX(r){let{backend:t,inputs:e,attrs:o}=r,{axis:n}=o,{x:s}=e,a=t.dataIdMap.get(s.dataId).id,i=a,p=s,{transposed:u,axes:c,inputWasTransposed:l}=mr(s,n,t);if(l){let x=t.dataIdMap.get(u.dataId).id;x!==a&&(p=u,i=x)}let m=p.shape.slice(0,-1),f=t.makeOutput(m,"int32"),d=t.dataIdMap.get(f.dataId).id,h=y.sizeFromShape(f.shape),g=p.shape[c[0]];return UA(i,_t[p.dtype],h,g,d),l&&t.disposeData(u.dataId),f}var HA={kernelName:Ho,backendName:"wasm",kernelFunc:WX,setupFunc:VX};var qA;function zX(r){qA=r.wasm.cwrap(qo,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function GX(r){let{inputs:t,attrs:e,backend:o}=r,n=t.x,s=o.dataIdMap.get(n.dataId).id,{filterSize:a,strides:i,pad:p,dimRoundingMode:u}=e,c=v.computePool2DInfo(n.shape,a,i,1,p,u),l=c.filterHeight,m=c.filterWidth,f=c.padInfo.top,d=c.padInfo.right,h=c.padInfo.bottom,g=c.padInfo.left,x=c.strideHeight,b=c.strideWidth,w=c.inChannels;if(c.dataFormat!=="channelsLast")throw new Error(`wasm backend does not support dataFormat:'${c.dataFormat}'. Please use 'channelsLast'.`);if(c.dilationWidth!==1||c.dilationHeight!==1)throw new Error(`was backend only supports average pooling with dilation = [1, 1], got [${c.dilationHeight}, ${c.dilationWidth}].`);let I=o.makeOutput(c.outShape,"float32"),N=o.dataIdMap.get(I.dataId).id;return qA(s,n.shape[0],n.shape[1],n.shape[2],l,m,f,d,h,g,x,b,w,N),I}var KA={kernelName:qo,backendName:"wasm",setupFunc:zX,kernelFunc:GX};function Ne(r){let{inputs:t,attrs:e}=r,{x:o}=t,{shape:n}=e,s=y.sizeFromShape(o.shape),a=y.inferFromImplicitShape(n,s);return y.assert(s===y.sizeFromShape(a),()=>`new shape: ${a}, old shape: ${o.shape}. New shape and old shape must have the same number of elements.`),r.backend.incRef(o.dataId),{dataId:o.dataId,shape:a,dtype:o.dtype}}var jA={kernelName:Vs,backendName:"wasm",kernelFunc:Ne};var XA;function UX(r){XA=r.wasm.cwrap(Ko,null,["number","array","number","number","array","number","number","number","number"])}function HX(r){let{inputs:t,backend:e,attrs:o}=r,{a:n,b:s}=t,{transposeA:a,transposeB:i}=o;if(n.dtype!=="float32"||s.dtype!=="float32")throw new Error("BatchMatMul for non non-float32 tensors not yet supported.");let p=n.shape.length,u=s.shape.length,c=a?n.shape[p-2]:n.shape[p-1],l=i?s.shape[u-1]:s.shape[u-2],m=a?n.shape[p-1]:n.shape[p-2],f=i?s.shape[u-2]:s.shape[u-1],d=n.shape.slice(0,-2),h=s.shape.slice(0,-2),g=y.sizeFromShape(d),x=y.sizeFromShape(h),w=hr.assertAndGetBroadcastShape(n.shape.slice(0,-2),s.shape.slice(0,-2)).concat([m,f]);y.assert(c===l,()=>`Error in matMul: inner shapes (${c}) and (${l}) of Tensors with shapes ${n.shape} and ${s.shape} and transposeA=${a} and transposeB=${i} must match.`);let I=a?[g,c,m]:[g,m,c],N=i?[x,f,l]:[x,l,f],E=Ne({inputs:{x:n},backend:e,attrs:{shape:I}}),$=Ne({inputs:{x:s},backend:e,attrs:{shape:N}}),A=e.dataIdMap.get(E.dataId).id,F=e.dataIdMap.get($.dataId).id,O=a?E.shape[2]:E.shape[1],M=i?$.shape[1]:$.shape[2],L=Math.max(g,x),V=e.makeOutput([L,O,M],E.dtype),G=e.dataIdMap.get(V.dataId).id,z=new Uint8Array(new Int32Array(E.shape).buffer),H=new Uint8Array(new Int32Array($.shape).buffer);return XA(A,z,E.shape.length,F,H,$.shape.length,a,i,G),e.disposeData(E.dataId),e.disposeData($.dataId),V.shape=w,V}var YA={kernelName:Ko,backendName:"wasm",setupFunc:UX,kernelFunc:HX};function mo(r){let{inputs:{x:t},attrs:{begin:e,size:o},backend:n}=r,[s,a]=ie.parseSliceParams(t,e,o),i=ie.isSliceContinous(t.shape,s,a),p=n.readSync(t.dataId),u=n.makeOutput(a,t.dtype),c=y.computeStrides(t.shape),l=n.dataIdMap.get(u.dataId);if(i){let d=ie.computeFlatOffset(s,c);return t.dtype==="string"?l.stringBytes=p.slice(d,d+y.sizeFromShape(a)):n.typedArrayFromHeap(u).set(p.subarray(d,d+y.sizeFromShape(a))),u}if(t.dtype==="string"){let d=Gu(p,s,a,t.shape,t.dtype);return l.stringBytes=d,u}let m=n.typedArrayFromHeap(u),f=t.shape.length;if(f===2)qX(p,c[0],m,s,a);else if(f===3)KX(p,c[0],c[1],m,s,a);else if(f===4)jX(p,c[0],c[1],c[2],m,s,a);else{let d=Gu(p,s,a,t.shape,t.dtype);m.set(d)}return u}function qX(r,t,e,o,n){let s=0,a=o[0],i=o[1],p=a+n[0];for(let u=a;u<p;u++){let c=u*t+i;e.set(r.subarray(c,c+n[1]),s),s+=n[1]}}function KX(r,t,e,o,n,s){let a=0,i=n[0],p=n[1],u=n[2],c=i+s[0],l=p+s[1];for(let m=i;m<c;m++)for(let f=p;f<l;f++){let d=m*t+f*e+u;o.set(r.subarray(d,d+s[2]),a),a+=s[2]}}function jX(r,t,e,o,n,s,a){let i=0,p=s[0],u=s[1],c=s[2],l=p+a[0],m=u+a[1],f=c+a[2],d=s[3];for(let h=p;h<l;h++)for(let g=u;g<m;g++)for(let x=c;x<f;x++){let b=h*t+g*e+x*o+d;n.set(r.subarray(b,b+a[3]),i),i+=a[3]}}var QA={kernelName:zs,backendName:"wasm",kernelFunc:mo};function XX(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{blockShape:s,crops:a}=o,i=s.reduce((x,b)=>x*b),p=v.getReshaped(n.shape,s,i),u=v.getPermuted(p.length,s.length),c=v.getReshapedPermuted(n.shape,s,i),l=v.getSliceBeginCoords(a,s.length),m=v.getSliceSize(c,a,s.length),f=Ne({inputs:{x:n},backend:e,attrs:{shape:p}}),d=qr({inputs:{x:f},backend:e,attrs:{perm:u}}),h=Ne({inputs:{x:d},backend:e,attrs:{shape:c}}),g=mo({inputs:{x:h},backend:e,attrs:{begin:l,size:m}});return e.disposeData(f.dataId),e.disposeData(d.dataId),e.disposeData(f.dataId),g}var ZA={kernelName:Ts,backendName:"wasm",kernelFunc:XX};function Bo(r){let{inputs:{x:t},attrs:{dtype:e},backend:o}=r,n=o.makeOutput(t.shape,e),s=o.typedArrayFromHeap(t);return o.typedArrayFromHeap(n).set(s),n}var JA={kernelName:bo,backendName:"wasm",kernelFunc:Bo};var tR=qt(jo);var eR;function YX(r){eR=r.wasm.cwrap(wo,null,["number","number","number","number"])}function QX(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{clipValueMin:s,clipValueMax:a}=o,i=e.dataIdMap.get(n.dataId).id,p=e.makeOutput(n.shape,n.dtype),u=e.dataIdMap.get(p.dataId).id;return eR(i,s,a,u),p}var rR={kernelName:wo,backendName:"wasm",setupFunc:YX,kernelFunc:QX};function LI(r){let{inputs:t,backend:e}=r,o=y.parseAxisParam(r.attrs.axis,t[0].shape)[0],n=t.map(f=>f.shape);v.assertParamsConsistent(n,o);let s=v.computeOutShape(t.map(f=>f.shape),o),a=t.filter(f=>y.sizeFromShape(f.shape)>0);if(a.length===1)return ep({inputs:{x:a[0]},backend:e});let i=e.makeOutput(s,t[0].dtype);if(y.sizeFromShape(s)===0)return i;if(a[0].dtype==="string"){let f=a.map(w=>{let N=[-1,y.sizeFromShape(w.shape.slice(o))];return Ne({inputs:{x:w},backend:e,attrs:{shape:N}})}),d=f.map(w=>({vals:e.readSync(w.dataId),shape:w.shape}));s=v.computeOutShape(f.map(w=>w.shape),1);let h=f[0].shape[0]===1,g=Vu(d,s,t[0].dtype,h),x=v.computeOutShape(a.map(w=>w.shape),o);i.shape=x;let b=e.dataIdMap.get(i.dataId);return b.stringBytes=v.fromStringArrayToUint8(g),f.forEach(w=>e.disposeData(w.dataId)),i}let p=y.sizeFromShape(a[0].shape.slice(0,o)),u=0,c=a.map(f=>{let d=y.sizeFromShape(f.shape.slice(o));return u+=d,d}),l=a.map(f=>e.typedArrayFromHeap(f)),m=e.typedArrayFromHeap(i);for(let f=0;f<p;f++){let d=f*u;for(let h=0;h<l.length;h++){let g=c[h],x=f*g,b=l[h].subarray(x,x+g);m.set(b,d),d+=g}}return i}var oR={kernelName:Ns,backendName:"wasm",kernelFunc:LI};var nR;function ZX(r){nR=r.wasm.cwrap(Xo,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function JX(r){let{inputs:t,attrs:e,backend:o}=r,{x:n,filter:s}=t,a=o.dataIdMap.get(n.dataId).id,i=o.dataIdMap.get(s.dataId).id,{strides:p,dilations:u,pad:c,dimRoundingMode:l,dataFormat:m}=e,f=v.convertConv2DDataFormat(m),d=v.computeConv2DInfo(n.shape,s.shape,p,u,c,l,!1,f),h=d.filterHeight,g=d.filterWidth,x=d.padInfo.top,b=d.padInfo.right,w=d.padInfo.bottom,I=d.padInfo.left,N=d.dilationHeight,E=d.dilationWidth,$=d.strideHeight,A=d.strideWidth,F=d.inChannels,O=d.outChannels,M=d.padInfo.type==="SAME"?1:0;if(d.dataFormat!=="channelsLast")throw new Error(`wasm backend Conv2D does not support dataFormat:'${d.dataFormat}'. Please use 'channelsLast'.`);let L=o.makeOutput(d.outShape,"float32"),V=o.dataIdMap.get(L.dataId).id;return nR(a,n.shape[0],n.shape[1],n.shape[2],i,h,g,x,b,w,I,M,N,E,$,A,F,O,V),L}var sR={kernelName:Xo,backendName:"wasm",setupFunc:ZX,kernelFunc:JX};var aR;function t5(r){aR=r.wasm.cwrap(Yo,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function e5(r){let{backend:t,inputs:e,attrs:o}=r,{dy:n,filter:s}=e,{strides:a,pad:i,dataFormat:p,dimRoundingMode:u,inputShape:c}=o,l=1,m=v.convertConv2DDataFormat(p),f=v.computeConv2DInfo(c,s.shape,a,l,i,u,!1,m),{batchSize:d,filterHeight:h,filterWidth:g,inChannels:x,inHeight:b,inWidth:w,outChannels:I,outHeight:N,outWidth:E,strideHeight:$,strideWidth:A}=f,F=h-1-f.padInfo.top,O=g-1-f.padInfo.left,M=f.dataFormat==="channelsLast",L=y.computeStrides(f.inShape),V=y.computeStrides(n.shape),[G,z,H]=y.computeStrides(s.shape),q=L[0],K=M?L[1]:L[2],X=M?L[2]:1,Q=M?1:L[1],tt=V[0],nt=M?V[1]:V[2],Y=M?V[2]:1,Z=M?1:V[1],st=t.makeOutput(f.inShape,"float32"),at=t.dataIdMap.get(st.dataId).id,ct=t.dataIdMap.get(n.dataId).id,xt=t.dataIdMap.get(s.dataId).id;return aR(ct,xt,d,h,g,b,w,x,N,E,I,$,A,F,O,G,z,H,q,K,X,Q,tt,nt,Y,Z,at),st}var iR={kernelName:Yo,backendName:"wasm",setupFunc:t5,kernelFunc:e5};var uR=qt("Cos");var pR=qt(Qo);var BI;(function(r){r[r.bilinear=0]="bilinear",r[r.nearest=1]="nearest"})(BI||(BI={}));var cR;function r5(r){cR=r.wasm.cwrap(tn,null,["number","number","number","number","array","number","number","number","number","number"])}function o5(r){let{backend:t,inputs:e,attrs:o}=r,{method:n,extrapolationValue:s,cropSize:a}=o,{image:i,boxes:p,boxInd:u}=e,c=p.shape[0],[l,m]=a,f=[c,l,m,i.shape[3]],d=t.dataIdMap.get(i.dataId),h;i.dtype!=="float32"&&(h=Bo({backend:t,inputs:{x:i},attrs:{dtype:"float32"}}),d=t.dataIdMap.get(h.dataId));let g=d.id,x=t.dataIdMap.get(p.dataId).id,b=t.dataIdMap.get(u.dataId).id,w=t.makeOutput(f,"float32"),I=t.dataIdMap.get(w.dataId).id,N=new Uint8Array(new Int32Array(i.shape).buffer);return cR(g,x,b,c,N,l,m,BI[n],s,I),h!=null&&t.disposeData(h.dataId),w}var lR={kernelName:tn,backendName:"wasm",setupFunc:r5,kernelFunc:o5};var mR;function n5(r){mR=r.wasm.cwrap(Zo,null,["number","number","number","number","number","number"])}function s5(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,exclusive:a,reverse:i}=o,p=n.shape.length;y.assert(n.dtype==="float32"||n.dtype==="int32",()=>`cumprod does not support ${n.dtype} tensors in the WASM backend`);let u=v.getAxesPermutation([s],p),c=n;u!==null&&(c=qr({inputs:{x:n},attrs:{perm:u},backend:e}));let l=v.getInnerMostAxes(1,p)[0];v.assertAxesAreInnerMostDims("cumprod",[l],p);let m=e.makeOutput(c.shape,c.dtype),f=c.shape[l],d=e.dataIdMap.get(c.dataId).id,h=e.dataIdMap.get(m.dataId).id;mR(d,a?1:0,i?1:0,f,h,_t[n.dtype]);let g=m;if(u!==null){let x=v.getUndoAxesPermutation(u);g=qr({inputs:{x:m},attrs:{perm:x},backend:e}),e.disposeData(c.dataId),e.disposeData(m.dataId)}return g}var fR={kernelName:Zo,backendName:"wasm",setupFunc:n5,kernelFunc:s5};var dR;function a5(r){dR=r.wasm.cwrap(Jo,null,["number","number","number","number","number","number"])}function i5(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,exclusive:a,reverse:i}=o,p=n.shape.length;y.assert(n.dtype==="float32"||n.dtype==="int32",()=>`cumsum does not support ${n.dtype} tensors in the WASM backend`);let u=v.getAxesPermutation([s],p),c=n;u!==null&&(c=qr({inputs:{x:n},attrs:{perm:u},backend:e}));let l=v.getInnerMostAxes(1,p)[0];v.assertAxesAreInnerMostDims("cumsum",[l],p);let m=e.makeOutput(c.shape,c.dtype),f=c.shape[l],d=e.dataIdMap.get(c.dataId).id,h=e.dataIdMap.get(m.dataId).id;dR(d,a?1:0,i?1:0,f,h,_t[n.dtype]);let g=m;if(u!==null){let x=v.getUndoAxesPermutation(u);g=qr({inputs:{x:m},attrs:{perm:x},backend:e}),e.disposeData(c.dataId),e.disposeData(m.dataId)}return g}var hR={kernelName:Jo,backendName:"wasm",setupFunc:a5,kernelFunc:i5};var gR;function u5(r){gR=r.wasm.cwrap(en,null,["number","number","number","array","number","array","array","number","number"])}function p5(r){let{backend:t,inputs:e,attrs:o}=r,{x:n}=e,{blockSize:s,dataFormat:a}=o,i=n.shape[0],p=a==="NHWC"?n.shape[1]:n.shape[2],u=a==="NHWC"?n.shape[2]:n.shape[3],c=a==="NHWC"?n.shape[3]:n.shape[1],l=p*s,m=u*s,f=c/(s*s),d=a==="NHWC"?[i,l,m,f]:[i,f,l,m],h=t.makeOutput(d,"float32"),x=t.dataIdMap.get(n.dataId).id,b=new Uint8Array(new Int32Array(y.computeStrides(n.shape)).buffer),w=new Uint8Array(new Int32Array(d).buffer),I=new Uint8Array(new Int32Array(y.computeStrides(d)).buffer),N=t.dataIdMap.get(h.dataId).id;return gR(x,s,a==="NHWC"?1:0,b,n.shape.length-1,w,I,d.length,N),h}var xR={kernelName:en,backendName:"wasm",setupFunc:u5,kernelFunc:p5};var yR;function c5(r){yR=r.wasm.cwrap(rn,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function l5(r){let{inputs:t,attrs:e,backend:o}=r,{x:n,filter:s}=t,a=o.dataIdMap.get(n.dataId).id,i=o.dataIdMap.get(s.dataId).id,{strides:p,dilations:u,pad:c,dimRoundingMode:l}=e,m=u??[1,1],f=v.computeConv2DInfo(n.shape,s.shape,p,m,c,l,!0),d=f.filterHeight,h=f.filterWidth,g=f.padInfo.top,x=f.padInfo.right,b=f.padInfo.bottom,w=f.padInfo.left,I=f.dilationHeight,N=f.dilationWidth,E=f.strideHeight,$=f.strideWidth,A=f.inChannels,F=f.outChannels,O=f.padInfo.type==="SAME"?1:0;if(f.dataFormat!=="channelsLast")throw new Error(`wasm backend DepthwiseConv2dNative does not support dataFormat:'${f.dataFormat}'. Please use 'channelsLast'.`);let M=o.makeOutput(f.outShape,"float32"),L=o.dataIdMap.get(M.dataId).id;return yR(a,n.shape[0],n.shape[1],n.shape[2],i,d,h,g,x,b,w,O,I,N,E,$,A,F,L),M}var bR={kernelName:rn,backendName:"wasm",setupFunc:c5,kernelFunc:l5};var wR=qt("Elu");var m5=!1,IR=Qt(nn,m5,"bool");var CR=qt("Exp","float32");function tg(r){let{inputs:t,attrs:e,backend:o}=r,{input:n}=t,{dim:s}=e,a=n.shape.length,i=n.shape.slice(),p=s;return s<0&&(y.assert(-(a+1)<=s,()=>`Axis must be in the interval [${-(a+1)}, ${a}]`),p=a+s+1),i.splice(p,0,1),Ne({inputs:{x:n},backend:o,attrs:{shape:i}})}var SR={kernelName:$s,backendName:"wasm",kernelFunc:tg};function VI(r){let{attrs:{shape:t,value:e,dtype:o},backend:n}=r,s=n.makeOutput(t,o);return n.typedArrayFromHeap(s).fill(e),s}var vR={kernelName:As,backendName:"wasm",kernelFunc:VI};var TR;function f5(r){TR=r.wasm.cwrap(sn,null,["number","number","number","number","number","number"])}function d5(r){let{inputs:t,backend:e}=r,{image:o}=t,n=e.makeOutput(o.shape,o.dtype),s=e.dataIdMap.get(o.dataId).id,a=e.dataIdMap.get(n.dataId).id,[i,p,u,c]=o.shape;return TR(s,i,p,u,c,a),n}var NR={kernelName:sn,backendName:"wasm",kernelFunc:d5,setupFunc:f5};var kR=qt(an);var h5=!1,_R=Qt(un,h5);var ER;function g5(r){ER=r.wasm.cwrap(pn,null,["number","number","number","number","number","number","number"])}function x5(r){let{backend:t,inputs:e,attrs:o}=r,{varianceEpsilon:n}=o,{x:s,mean:a,variance:i,offset:p,scale:u}=e,c=t.dataIdMap.get(s.dataId).id,l=t.dataIdMap.get(a.dataId).id,m=t.dataIdMap.get(i.dataId).id,f=p!=null?t.dataIdMap.get(p.dataId).id:0,d=u!=null?t.dataIdMap.get(u.dataId).id:0,h=t.makeOutput(s.shape,s.dtype);if(y.sizeFromShape(s.shape)===0)return h;let g=t.dataIdMap.get(h.dataId).id;return ER(c,l,m,f,d,n,g),h}var $R={kernelName:pn,backendName:"wasm",setupFunc:g5,kernelFunc:x5};var AR;function y5(r){AR=r.wasm.cwrap(vo,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function b5(r){let{inputs:t,attrs:e,backend:o}=r,{x:n,filter:s,bias:a,preluActivationWeights:i}=t,{strides:p,pad:u,dilations:c,dataFormat:l,dimRoundingMode:m,activation:f,leakyreluAlpha:d}=e,h=v.computeConv2DInfo(n.shape,s.shape,p,c,u,m),g=li[f];if(g==null)throw new Error(`${f} activation not yet supported for FusedConv2D in the wasm backend.`);let x=o.dataIdMap.get(n.dataId).id,b=o.dataIdMap.get(s.dataId).id,w=h.outChannels,I=0;if(a!=null){let Y=o.dataIdMap.get(a.dataId);if(Y.shape.length!==1)throw new Error(`FusedConv2D only supports rank-1 bias but got rank ${Y.shape.length}.`);if(Y.shape[0]!==w)throw new Error(`FusedConv2D bias shape (${Y.shape}) does not match the number of output channels (${w})`);I=Y.id}let N=h.filterHeight,E=h.filterWidth,$=h.padInfo.top,A=h.padInfo.right,F=h.padInfo.bottom,O=h.padInfo.left,M=h.dilationHeight,L=h.dilationWidth,V=h.strideHeight,G=h.strideWidth,z=h.inChannels,H=h.padInfo.type==="SAME"?1:0,q=h.batchSize,K=h.inHeight,X=h.inWidth;if(l!=="NHWC")throw new Error(`wasm backend FusedConv2D does not support dataFormat:'${l}'. Please use 'NHWC'.`);let Q=o.makeOutput(h.outShape,"float32"),tt=o.dataIdMap.get(Q.dataId).id,nt=i==null?0:o.dataIdMap.get(i.dataId).id;return AR(x,q,K,X,b,N,E,I,$,A,F,O,H,M,L,V,G,z,w,g,nt,d||0,tt),Q}var RR={kernelName:vo,backendName:"wasm",setupFunc:y5,kernelFunc:b5};var DR;function w5(r){DR=r.wasm.cwrap(To,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function I5(r){let{inputs:t,attrs:e,backend:o}=r,{x:n,filter:s,bias:a,preluActivationWeights:i}=t,{strides:p,pad:u,dilations:c,dataFormat:l,dimRoundingMode:m,activation:f,leakyreluAlpha:d}=e,h=v.computeConv2DInfo(n.shape,s.shape,p,c,u,m,!0),g=li[f];if(g==null)throw new Error(`${f} activation not yet supported for FusedDepthwiseConv2D in the wasm backend.`);let x=o.dataIdMap.get(n.dataId).id,b=o.dataIdMap.get(s.dataId).id,w=h.outChannels,I=0;if(a!=null){let Y=o.dataIdMap.get(a.dataId);if(Y.shape.length!==1)throw new Error(`FusedDepthwiseConv2D only supports rank-1 bias but got rank ${Y.shape.length}.`);if(Y.shape[0]!==w)throw new Error(`FusedDepthwiseConv2D bias shape (${Y.shape}) does not match the number of output channels (${w})`);I=Y.id}let N=h.filterHeight,E=h.filterWidth,$=h.padInfo.top,A=h.padInfo.right,F=h.padInfo.bottom,O=h.padInfo.left,M=h.dilationHeight,L=h.dilationWidth,V=h.strideHeight,G=h.strideWidth,z=h.inChannels,H=h.padInfo.type==="SAME"?1:0,q=h.batchSize,K=h.inHeight,X=h.inWidth;if(l!=="NHWC")throw new Error(`wasm backend FusedDepthwiseConv2D does not support dataFormat:'${l}'. Please use 'NHWC'.`);let Q=o.makeOutput(h.outShape,"float32"),tt=o.dataIdMap.get(Q.dataId).id,nt=i==null?0:o.dataIdMap.get(i.dataId).id;return DR(x,q,K,X,b,N,E,I,$,A,F,O,H,M,L,V,G,z,w,g,nt,d||0,tt),Q}var FR={kernelName:To,backendName:"wasm",setupFunc:w5,kernelFunc:I5};var OR;function C5(r){OR=r.wasm.cwrap(cn,null,["number","number","number","number","number","number","array","number"])}function S5(r){let{backend:t,inputs:e}=r,{params:o,indices:n}=e,[s,a,i,p]=Yl.prepareAndValidate(o,n),u=t.makeOutput(s,o.dtype);if(a===0)return u;let c=n.shape,l=c[c.length-1],f=t.dataIdMap.get(o.dataId).id,h=t.dataIdMap.get(n.dataId).id,g=new Uint8Array(new Int32Array(p).buffer),x=t.dataIdMap.get(u.dataId).id;return OR(f,_t[o.dtype],h,a,l,i,g,x),u}var PR={kernelName:cn,backendName:"wasm",setupFunc:C5,kernelFunc:S5};var MR;function v5(r){MR=r.wasm.cwrap("Gather",null,["number","number","array","number","number","number","array","number"])}function T5(r){let{backend:t,inputs:e,attrs:o}=r,{x:n,indices:s}=e,{axis:a,batchDims:i}=o,p=y.parseAxisParam(a,n.shape)[0],u=t.readSync(s.dataId),c=n.shape[p];for(let F=0;F<u.length;++F){let O=u[F];y.assert(O<=c-1&&O>=0,()=>`GatherV2: the index value ${O} is not in [0, ${c-1}]`)}let l=v.segment_util.collectGatherOpShapeInfo(n,s,p,i),m=Ne({inputs:{x:n},attrs:{shape:[l.batchSize,l.outerSize,l.dimSize,l.sliceSize]},backend:t}),f=y.sizeFromShape(s.shape),d=Ne({inputs:{x:s},attrs:{shape:[l.batchSize,f/l.batchSize]},backend:t}),h=[l.batchSize,l.outerSize,f/l.batchSize,l.sliceSize],g=t.makeOutput(h,n.dtype);if(y.sizeFromShape(n.shape)===0)return g;let x=m.shape.length-1,w=t.dataIdMap.get(m.dataId).id,N=t.dataIdMap.get(d.dataId).id,E=t.dataIdMap.get(g.dataId).id,$=new Uint8Array(new Int32Array(y.computeStrides(m.shape)).buffer),A=new Uint8Array(new Int32Array(y.computeStrides(h)).buffer);return MR(w,_t[n.dtype],$,x,N,l.batchSize,A,E),t.disposeData(m.dataId),t.disposeData(d.dataId),g.shape=l.outputShape,g}var LR={kernelName:Rs,backendName:"wasm",setupFunc:v5,kernelFunc:T5};var N5=!1,BR=Qt(ln,N5,"bool");var k5=!1,VR=Qt(mn,k5,"bool");var WR;function _5(r){WR=r.wasm.cwrap(fn,null,["number","number","number","number"])}function E5(r){let{inputs:{x:t},attrs:{alpha:e},backend:o}=r,n=o.dataIdMap.get(t.dataId).id,s=o.makeOutput(t.shape,"float32");if(y.sizeFromShape(t.shape)!==0){let a=o.dataIdMap.get(s.dataId).id;WR(n,_t[t.dtype],e,a)}return s}var zR={kernelName:fn,backendName:"wasm",setupFunc:_5,kernelFunc:E5};var $5=!1,GR=Qt(dn,$5,"bool");var A5=!1,UR=Qt(hn,A5,"bool");var HR=qt("Log");var R5=!1,qR=Qt(gn,R5,"bool");var KR=qt(xn);var D5=!1,jR=Qt(yn,D5,"bool");var F5=!1,XR=Qt(wy,F5,"bool");var YR;function O5(r){YR=r.wasm.cwrap("Max",null,["number","number","number","number"])}function P5(r){let{backend:t,inputs:e,attrs:o}=r,{reductionIndices:n,keepDims:s}=o,{x:a}=e,p=t.dataIdMap.get(a.dataId).id,u=a,{transposed:c,axes:l,originalAxes:m,inputWasTransposed:f}=mr(a,n,t);if(f){let w=t.dataIdMap.get(c.dataId).id;u=c,p=w}let d=u.shape.length;v.assertAxesAreInnerMostDims("max",l,d);let[h,g]=v.computeOutAndReduceShapes(u.shape,l),x=y.sizeFromShape(g),b=t.makeOutput(h,a.dtype);if(y.sizeFromShape(u.shape)!==0){let w=t.dataIdMap.get(b.dataId).id;YR(p,_t[a.dtype],x,w)}if(f&&t.disposeData(c.dataId),s){let w=v.expandShapeToKeepDim(b.shape,m);b.shape=w}return b}var QR={kernelName:"Max",backendName:"wasm",setupFunc:O5,kernelFunc:P5};var M5=!1,ZR=Qt(bn,M5);var JR;function L5(r){JR=r.wasm.cwrap(wn,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function B5(r){let{inputs:t,attrs:e,backend:o}=r,n=t.x,s=o.dataIdMap.get(n.dataId).id;y.assert(n.dtype==="float32",()=>`Error in MaxPool: only float32 input is supported. Got ${n.dtype}.`);let{filterSize:a,strides:i,pad:p,dimRoundingMode:u}=e,c=v.computePool2DInfo(n.shape,a,i,1,p,u),l=c.filterHeight,m=c.filterWidth,f=c.padInfo.top,d=c.padInfo.right,h=c.padInfo.bottom,g=c.padInfo.left,x=c.dilationHeight,b=c.dilationWidth,w=c.strideHeight,I=c.strideWidth,N=c.inChannels,E=c.outChannels;if(c.dataFormat!=="channelsLast")throw new Error(`wasm backend does not support dataFormat:'${c.dataFormat}'. Please use 'channelsLast'.`);let $=o.makeOutput(c.outShape,"float32"),A=o.dataIdMap.get($.dataId).id;return JR(s,n.shape[0],n.shape[1],n.shape[2],l,m,f,d,h,g,x,b,w,I,N,E,A),$}var tD={kernelName:wn,backendName:"wasm",setupFunc:L5,kernelFunc:B5};var eD;function V5(r){eD=r.wasm.cwrap(In,null,["number, number, number"])}function W5(r){let{backend:t,inputs:e,attrs:o}=r,{axis:n,keepDims:s}=o,{x:a}=e,i=t.dataIdMap.get(a.dataId).id,p=i,u=a,{transposed:c,axes:l,originalAxes:m,inputWasTransposed:f}=mr(a,n,t),d=l;if(f){let I=t.dataIdMap.get(c.dataId).id;I!==i&&(u=c,p=I,d=v.getInnerMostAxes(d.length,u.shape.length))}v.assertAxesAreInnerMostDims("mean",d,u.shape.length);let[h,g]=v.computeOutAndReduceShapes(u.shape,d),x=y.sizeFromShape(g),b=u;u.dtype!=="float32"&&(b=Bo({backend:t,inputs:{x:u},attrs:{dtype:"float32"}}),p=t.dataIdMap.get(b.dataId).id);let w=t.makeOutput(h,"float32");if(y.sizeFromShape(u.shape)!==0){let I=t.dataIdMap.get(w.dataId).id;eD(p,x,I)}if(f&&t.disposeData(c.dataId),s){let I=v.expandShapeToKeepDim(w.shape,m);w.shape=I}return u.dtype!=="float32"&&t.disposeData(b.dataId),w}var rD={kernelName:In,backendName:"wasm",setupFunc:V5,kernelFunc:W5};var oD;function z5(r){oD=r.wasm.cwrap("Min",null,["number","number","number","number"])}function G5(r){let{backend:t,inputs:e,attrs:o}=r,{axis:n,keepDims:s}=o,{x:a}=e,i=t.dataIdMap.get(a.dataId).id,p=i,u=a,{transposed:c,axes:l,originalAxes:m,inputWasTransposed:f}=mr(a,n,t);if(f){let w=t.dataIdMap.get(c.dataId).id;w!==i&&(u=c,p=w)}let d=u.shape.length;v.assertAxesAreInnerMostDims("min",l,d);let[h,g]=v.computeOutAndReduceShapes(u.shape,l),x=y.sizeFromShape(g),b=t.makeOutput(h,u.dtype);if(y.sizeFromShape(u.shape)!==0){let w=t.dataIdMap.get(b.dataId).id;oD(p,_t[a.dtype],x,w)}if(f&&t.disposeData(c.dataId),s){let w=v.expandShapeToKeepDim(b.shape,m);b.shape=w}return b}var nD={kernelName:"Min",backendName:"wasm",setupFunc:z5,kernelFunc:G5};var U5=!1,sD=Qt(Cn,U5);var WI;(function(r){r[r.reflect=0]="reflect",r[r.symmetric=1]="symmetric"})(WI||(WI={}));var aD;function H5(r){aD=r.wasm.cwrap(Sn,null,["number","array","number","number","array","array","number","number"])}function q5(r){let{inputs:{x:t},backend:e,attrs:{paddings:o,mode:n}}=r,s=o.map((d,h)=>d[0]+t.shape[h]+d[1]),a=e.dataIdMap.get(t.dataId).id,i=e.makeOutput(s,t.dtype),p=e.dataIdMap.get(i.dataId).id,u=new Uint8Array(new Int32Array(t.shape).buffer),c=o.map(d=>d[0]),l=o.map(d=>d[1]),m=new Uint8Array(new Int32Array(c).buffer),f=new Uint8Array(new Int32Array(l).buffer);return aD(a,u,t.shape.length,_t[t.dtype],m,f,WI[n],p),i}var iD={kernelName:Sn,backendName:"wasm",kernelFunc:q5,setupFunc:H5};var K5=!0,uD=Qt(vn,K5);var pD=qt("Neg");function ic(r,t){let e=new Int32Array(r.wasm.HEAPU8.buffer,t,4),o=e[0],n=e[1],s=e[2],a=e[3];return r.wasm._free(t),{pSelectedIndices:o,selectedSize:n,pSelectedScores:s,pValidOutputs:a}}var cD;function j5(r){cD=r.wasm.cwrap(Nn,"number",["number","number","number","number","number"])}function X5(r){let{backend:t,inputs:e,attrs:o}=r,{iouThreshold:n,maxOutputSize:s,scoreThreshold:a}=o,{boxes:i,scores:p}=e,u=t.dataIdMap.get(i.dataId).id,c=t.dataIdMap.get(p.dataId).id,l=cD(u,c,s,n,a),{pSelectedIndices:m,selectedSize:f,pSelectedScores:d,pValidOutputs:h}=ic(t,l);return t.wasm._free(d),t.wasm._free(h),t.makeOutput([f],"int32",m)}var lD={kernelName:Nn,backendName:"wasm",setupFunc:j5,kernelFunc:X5};var mD;function Y5(r){mD=r.wasm.cwrap(kn,"number",["number","number","number","number","number","bool"])}function Q5(r){let{backend:t,inputs:e,attrs:o}=r,{iouThreshold:n,maxOutputSize:s,scoreThreshold:a,padToMaxOutputSize:i}=o,{boxes:p,scores:u}=e,c=t.dataIdMap.get(p.dataId).id,l=t.dataIdMap.get(u.dataId).id,m=mD(c,l,s,n,a,i),{pSelectedIndices:f,selectedSize:d,pSelectedScores:h,pValidOutputs:g}=ic(t,m);t.wasm._free(h);let x=t.makeOutput([d],"int32",f),b=t.makeOutput([],"int32",g);return[x,b]}var fD={kernelName:kn,backendName:"wasm",setupFunc:Y5,kernelFunc:Q5};var dD;function Z5(r){dD=r.wasm.cwrap(_n,"number",["number","number","number","number","number","number"])}function J5(r){let{backend:t,inputs:e,attrs:o}=r,{iouThreshold:n,maxOutputSize:s,scoreThreshold:a,softNmsSigma:i}=o,{boxes:p,scores:u}=e,c=t.dataIdMap.get(p.dataId).id,l=t.dataIdMap.get(u.dataId).id,m=dD(c,l,s,n,a,i),{pSelectedIndices:f,selectedSize:d,pSelectedScores:h,pValidOutputs:g}=ic(t,m);t.wasm._free(g);let x=t.makeOutput([d],"int32",f),b=t.makeOutput([d],"float32",h);return[x,b]}var hD={kernelName:_n,backendName:"wasm",setupFunc:Z5,kernelFunc:J5};var t8=!1,gD=Qt(Tn,t8,"bool");var xD;function e8(r){xD=r.wasm.cwrap(En,null,["number","number","number","number","number"])}function r8(r){let{inputs:t,backend:e,attrs:o}=r,{indices:n}=t,{dtype:s,depth:a,onValue:i,offValue:p}=o,u=e.makeOutput([...n.shape,a],s),c=e.dataIdMap.get(u.dataId).id,m=e.dataIdMap.get(n.dataId).id;return xD(m,a,i,p,c),u}var yD={kernelName:En,backendName:"wasm",setupFunc:e8,kernelFunc:r8};function o8(r){let{inputs:{x:t},backend:e}=r,o=e.makeOutput(t.shape,t.dtype);return e.typedArrayFromHeap(o).fill(1),o}var bD={kernelName:Ps,backendName:"wasm",kernelFunc:o8};function n8(r){let{inputs:t,backend:e,attrs:o}=r,{axis:n}=o;if(t.length===1)return tg({inputs:{input:t[0]},backend:e,attrs:{dim:n}});let s=t[0].shape,a=t[0].dtype;t.forEach(c=>{y.assertShapesMatch(s,c.shape,"All tensors passed to stack must have matching shapes"),y.assert(a===c.dtype,()=>"All tensors passed to stack must have matching dtypes")});let i=[],p=t.map(c=>{let l=tg({inputs:{input:c},backend:e,attrs:{dim:n}});return i.push(l),l}),u=LI({inputs:p,backend:e,attrs:{axis:n}});return i.forEach(c=>e.disposeData(c.dataId)),u}var wD={kernelName:Ms,backendName:"wasm",kernelFunc:n8};var ID;function s8(r){ID=r.wasm.cwrap($n,null,["number","array","number","number","array","array","number","number"])}function a8(r){let{inputs:{x:t},backend:e,attrs:{paddings:o,constantValue:n}}=r,s=o.map((h,g)=>h[0]+t.shape[g]+h[1]);if(y.sizeFromShape(t.shape)===0)return VI({backend:e,attrs:{shape:s,value:n,dtype:t.dtype}});let a=e.dataIdMap.get(t.dataId).id,i=e.makeOutput(s,t.dtype),u=e.dataIdMap.get(i.dataId).id,c=new Uint8Array(new Int32Array(t.shape).buffer),l=o.map(h=>h[0]),m=o.map(h=>h[1]),f=new Uint8Array(new Int32Array(l).buffer),d=new Uint8Array(new Int32Array(m).buffer);return ID(a,c,t.shape.length,_t[t.dtype],f,d,n,u),i}var eg={kernelName:$n,backendName:"wasm",kernelFunc:a8,setupFunc:s8};var i8=!1,CD=Qt("Pow",i8);var SD;function u8(r){SD=r.wasm.cwrap(An,null,["number","number","number"])}function p8(r){let{inputs:t,backend:e}=r,{x:o,alpha:n}=t,s=e.dataIdMap.get(o.dataId).id,a=e.dataIdMap.get(n.dataId).id,i=s,p=o,u=p;p.dtype!=="float32"&&(u=Bo({backend:e,inputs:{x:o},attrs:{dtype:"float32"}}),i=e.dataIdMap.get(u.dataId).id);let c=e.makeOutput(o.shape,"float32"),l=e.dataIdMap.get(c.dataId).id;return SD(i,a,l),p.dtype!=="float32"&&e.disposeData(u.dataId),c}var vD={kernelName:An,backendName:"wasm",setupFunc:u8,kernelFunc:p8};var TD;function c8(r){TD=r.wasm.cwrap(Rn,null,["number","number","number","number"])}function l8(r){let{backend:t,inputs:e,attrs:o}=r,{axis:n,keepDims:s}=o,{x:a}=e,i=t.dataIdMap.get(a.dataId).id,p=i,u=a,{transposed:c,axes:l,originalAxes:m,inputWasTransposed:f}=mr(a,n,t),d=l;if(f){let w=t.dataIdMap.get(c.dataId).id;w!==i&&(u=c,p=w,d=v.getInnerMostAxes(d.length,u.shape.length))}v.assertAxesAreInnerMostDims("prod",d,u.shape.length);let[h,g]=v.computeOutAndReduceShapes(u.shape,d),x=y.sizeFromShape(g),b=t.makeOutput(h,u.dtype);if(y.sizeFromShape(u.shape)!==0){let w=t.dataIdMap.get(b.dataId).id;TD(p,x,_t[b.dtype],w)}if(f&&t.disposeData(c.dataId),s){let w=v.expandShapeToKeepDim(b.shape,m);b.shape=w}return b}var ND={kernelName:Rn,backendName:"wasm",setupFunc:c8,kernelFunc:l8};var m8=r=>{let{backend:t,attrs:e}=r,{start:o,stop:n,step:s,dtype:a}=e,i=zu(o,n,s,a),p=t.makeOutput([i.length],a);return t.typedArrayFromHeap(p).set(i),p},kD={kernelName:Bs,backendName:"wasm",kernelFunc:m8};var f8=!0,_D=Qt(on,f8);var ED=qt(Dn);var $D=qt(Pn);var AD;function d8(r){AD=r.wasm.cwrap(On,null,["number","number","number","number","number","number","number","number","number","number"])}function h8(r){let{backend:t,inputs:e,attrs:o}=r,{images:n}=e,{alignCorners:s,halfPixelCenters:a,size:i}=o,[p,u]=i,[c,l,m,f]=n.shape,d=[c,p,u,f],h=t.dataIdMap.get(n.dataId),g;h.dtype!=="float32"&&(g=Bo({backend:t,inputs:{x:n},attrs:{dtype:"float32"}}),h=t.dataIdMap.get(g.dataId));let x=h.id,b=t.makeOutput(d,"float32");if(y.sizeFromShape(n.shape)===0)return b;let w=t.dataIdMap.get(b.dataId).id;return AD(x,c,l,m,f,p,u,s?1:0,a?1:0,w),g!=null&&t.disposeData(g.dataId),b}var RD={kernelName:On,backendName:"wasm",setupFunc:d8,kernelFunc:h8};var DD;function g8(r){DD=r.wasm.cwrap(Fn,null,["number","number","number","number","number","number","number","number","number","number"])}function x8(r){let{backend:t,inputs:e,attrs:o}=r,{images:n}=e,{alignCorners:s,halfPixelCenters:a,size:i}=o,[p,u]=i,[c,l,m,f]=n.shape,d=[c,p,u,f],h=t.makeOutput(d,"float32");if(y.sizeFromShape(n.shape)===0)return h;let g=t.dataIdMap.get(n.dataId),x;g.dtype!=="float32"&&(x=Bo({backend:t,inputs:{x:n},attrs:{dtype:"float32"}}),g=t.dataIdMap.get(x.dataId));let b=g.id,w=t.dataIdMap.get(h.dataId).id;return DD(b,c,l,m,f,p,u,s?1:0,a?1:0,w),x!=null&&t.disposeData(x.dataId),h}var FD={kernelName:Fn,backendName:"wasm",setupFunc:g8,kernelFunc:x8};var OD;function y8(r){OD=r.wasm.cwrap(Mn,null,["number","array","number","array","number","number"])}function b8(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{dims:s}=o,a=y.parseAxisParam(s,n.shape);if(n.shape.length===0)return ep({inputs:{x:n},backend:e});let i=e.makeOutput(n.shape,n.dtype),p=e.dataIdMap.get(n.dataId).id,u=e.dataIdMap.get(i.dataId).id,c=new Uint8Array(new Int32Array(a).buffer),l=new Uint8Array(new Int32Array(n.shape).buffer);OD(p,c,a.length,l,n.shape.length,u);let m=Ne({inputs:{x:i},attrs:{shape:n.shape},backend:e});return e.disposeData(i.dataId),m}var PD={kernelName:Mn,backendName:"wasm",kernelFunc:b8,setupFunc:y8};var MD;function w8(r){MD=r.wasm.cwrap(Yn,null,["number","number","number","number","number","number","number","number","array","number","number"])}function I8(r){let{inputs:t,backend:e,attrs:o}=r,{image:n}=t,{radians:s,fillValue:a,center:i}=o,p=e.makeOutput(n.shape,n.dtype),u=e.dataIdMap.get(n.dataId).id,c=e.dataIdMap.get(p.dataId).id,[l,m,f,d]=n.shape,[h,g]=v.getImageCenter(i,m,f),x=a===0,b=255,w=typeof a=="number"?[a,a,a,x?0:b]:[...a,b],I=new Uint8Array(new Int32Array(w).buffer);return MD(u,l,m,f,d,s,h,g,I,w.length,c),p}var LD={kernelName:Yn,backendName:"wasm",kernelFunc:I8,setupFunc:w8};var BD=qt(Ln);var VD=qt(Bn);var WD;function C8(r){WD=r.wasm.cwrap(Vn,null,["number","number","number","number","number","number","array","number","number"])}function S8(r){let{backend:t,inputs:e,attrs:o}=r,{indices:n,updates:s}=e,{shape:a}=o,i=t.makeOutput(a,s.dtype);if(y.sizeFromShape(a)===0)return i;let{sliceRank:p,numUpdates:u,sliceSize:c,strides:l,outputSize:m}=_p.calculateShapes(s,n,a),d=t.dataIdMap.get(n.dataId).id,g=t.dataIdMap.get(s.dataId).id,x=new Uint8Array(new Int32Array(l).buffer),b=t.dataIdMap.get(i.dataId).id;return WD(d,g,_t[s.dtype],p,u,c,x,m,b),i}var zD={kernelName:Vn,backendName:"wasm",setupFunc:C8,kernelFunc:S8};var GD;function v8(r){GD=r.wasm.cwrap("SelectV2",null,["number","number","number","number","number"])}function T8(r){let{inputs:t,backend:e}=r,{condition:o,t:n,e:s}=t,a=e.dataIdMap.get(o.dataId).id,i=e.dataIdMap.get(n.dataId).id,p=e.dataIdMap.get(s.dataId).id,u=e.makeOutput(n.shape,n.dtype),c=e.dataIdMap.get(u.dataId).id,l=o.shape.length,m=n.shape.length,f=l===0||l>1||m===1?1:y.sizeFromShape(n.shape.slice(1));return GD(a,i,p,f,c),u}var UD={kernelName:Ws,backendName:"wasm",kernelFunc:T8,setupFunc:v8};var HD;function N8(r){HD=r.wasm.cwrap(Wn,null,["number","number"])}function k8(r){let{backend:t,inputs:{x:e}}=r,o=t.dataIdMap.get(e.dataId).id,n=t.makeOutput(e.shape,e.dtype),s=t.dataIdMap.get(n.dataId).id;return y.sizeFromShape(n.shape)===0||HD(o,s),n}var qD={kernelName:"Sigmoid",backendName:"wasm",setupFunc:N8,kernelFunc:k8};var KD=qt("Sin");var jD;function _8(r){jD=r.wasm.cwrap(Gn,null,["number","number","number","number"])}function E8(r){let{backend:t,inputs:{logits:e},attrs:{dim:o}}=r,n=t.dataIdMap.get(e.dataId).id,s=t.makeOutput(e.shape,e.dtype),a=t.dataIdMap.get(s.dataId).id,i=e.shape[o],p=y.sizeFromShape(e.shape)/i;return y.sizeFromShape(s.shape)===0||jD(n,a,i,p),s}var XD={kernelName:Gn,backendName:"wasm",setupFunc:_8,kernelFunc:E8};function $8(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{blockShape:s,paddings:a}=o,i=y.sizeFromShape(s),p=[[0,0]];p.push(...a);for(let E=1+s.length;E<n.shape.length;++E)p.push([0,0]);let u=eg.kernelFunc({inputs:{x:n},backend:e,attrs:{paddings:p,constantValue:0}}),c=v.getReshaped(u.shape,s,i,!1),l=v.getPermuted(c.length,s.length,!1),m=v.getReshapedPermuted(u.shape,s,i,!1),h=Ne({inputs:{x:u},backend:e,attrs:{shape:c}}),b=qr({inputs:{x:h},backend:e,attrs:{perm:l}}),N=Ne({inputs:{x:b},backend:e,attrs:{shape:m}});return e.disposeData(u.dataId),e.disposeData(h.dataId),e.disposeData(b.dataId),N}var YD={kernelName:Hs,backendName:"wasm",kernelFunc:$8};var QD;function A8(r){QD=r.wasm.cwrap("SparseFillEmptyRows","number",["number","number","number","number","number","number","number","number","number","number","number","number"])}function R8(r){let{backend:t,inputs:e}=r,{indices:o,values:n,denseShape:s,defaultValue:a}=e,i=o.shape[0],p=o.shape[1],u=t.readSync(s.dataId)[0],c=[i+u,p],l=t.dataIdMap.get(o.dataId).id,m=t.dataIdMap.get(n.dataId).id,f=t.dataIdMap.get(a.dataId).id,d=t.makeOutput(c,o.dtype),h=t.dataIdMap.get(d.dataId).id,g=t.makeOutput(c.slice(0,1),n.dtype),x=t.dataIdMap.get(g.dataId).id,b=t.makeOutput([u],"bool"),w=t.dataIdMap.get(b.dataId).id,I=t.makeOutput([i],o.dtype),N=t.dataIdMap.get(I.dataId).id,E=t.makeOutput([4],"int32"),$=t.dataIdMap.get(E.dataId).id,A=QD(l,m,_t[n.dtype],i,u,p,f,h,x,w,N,$),F=t.readSync(E.dataId),O;switch(F[0]){case 1:{O=v.getSparseFillEmptyRowsIndicesDenseShapeMismatch(F[1]);break}case 2:{O=v.getSparseFillEmptyRowsNegativeIndexErrorMessage(F[1],F[2]);break}case 3:O=v.getSparseFillEmptyRowsOutOfRangeIndexErrorMessage(F[1],F[2],F[3]);break;default:O=""}if(t.disposeData(E.dataId),O)throw t.disposeData(d.dataId),t.disposeData(g.dataId),t.disposeData(b.dataId),t.disposeData(I.dataId),new Error(O);let M=d,L=g;return A!==c[0]&&(M=mo({inputs:{x:d},attrs:{begin:0,size:[A,p]},backend:t}),L=mo({inputs:{x:g},attrs:{begin:0,size:A},backend:t}),t.disposeData(d.dataId),t.disposeData(g.dataId)),[M,L,b,I]}var ZD={kernelName:Ks,backendName:"wasm",setupFunc:A8,kernelFunc:R8};var JD;function D8(r){JD=r.wasm.cwrap(Un,null,["number","number","number","number","number","number","number"])}function F8(r){let{backend:t,inputs:e}=r,{inputIndices:o,inputShape:n,newShape:s}=e;if(o.shape.length!==2)throw new Error(`Input indices should be a matrix but received shape
        ${o.shape}`);if(n.shape.length!==1)throw new Error(`Input shape should be a vector but received shape
        ${n.shape}`);if(s.shape.length!==1)throw new Error(`Target shape should be a vector but received shape ${s.shape}`);let a=t.dataIdMap.get(o.dataId).id,i=t.dataIdMap.get(n.dataId).id,p=t.dataIdMap.get(s.dataId).id,u=o.shape[0],c=y.sizeFromShape(s.shape),l=t.makeOutput([u,c],o.dtype),m=t.dataIdMap.get(l.dataId).id,f=t.makeOutput([c],s.dtype),d=t.dataIdMap.get(f.dataId).id,h=t.makeOutput([3],"int32"),g=t.dataIdMap.get(h.dataId).id;JD(a,i,p,u,m,d,g);let x=t.readSync(h.dataId),b;switch(x[0]){case 0:{b=v.getSparseReshapeMultipleNegativeOneOutputDimErrorMessage(x[1],x[2]);break}case 1:{b=v.getSparseReshapeNegativeOutputDimErrorMessage(x[1],x[2]);break}case 2:b=v.getSparseReshapeEmptyTensorZeroOutputDimErrorMessage();break;case 3:{let w=Array.from(t.readSync(n.dataId)),I=Array.from(t.readSync(f.dataId));b=v.getSparseReshapeInputOutputMultipleErrorMessage(w,I);break}case 4:{let w=Array.from(t.readSync(n.dataId)),I=Array.from(t.readSync(f.dataId));b=v.getSparseReshapeInputOutputMismatchErrorMessage(w,I);break}default:b=""}if(t.disposeData(h.dataId),b)throw t.disposeData(l.dataId),t.disposeData(f.dataId),new Error(b);return[l,f]}var tF={kernelName:Un,backendName:"wasm",setupFunc:D8,kernelFunc:F8};var eF;function rg(r){eF=r.wasm.cwrap("SparseSegmentReduction",null,["number","number","number","number","number","number","number","number","number"])}function og(r,t){let{backend:e,inputs:o}=r,{data:n,indices:s,segmentIds:a}=o,i=s.shape[0],p=e.readSync(a.dataId,i-1,i)[0],c=i>0?p+1:0;if(c<0)throw new Error(v.getSparseSegmentReductionNegativeSegmentIdsErrorMessage());let l=n.shape.slice();l[0]=c;let m=e.dataIdMap.get(n.dataId).id,f=e.dataIdMap.get(s.dataId).id,d=e.dataIdMap.get(a.dataId).id,h=e.makeOutput(l,n.dtype),g=e.dataIdMap.get(h.dataId).id,x=e.makeOutput([4],"int32"),b=e.dataIdMap.get(x.dataId).id;eF(m,_t[n.dtype],n.shape[0],f,d,g,b,t,0);let w=e.readSync(x.dataId),I;switch(w[0]){case 0:{I=v.getSparseSegmentReductionNegativeSegmentIdsErrorMessage();break}case 1:{I=v.getSparseSegmentReductionNonIncreasingSegmentIdsErrorMessage();break}case 2:I=v.getSparseSegmentReductionSegmentIdOutOfRangeErrorMessage(w[1],w[2]);break;case 3:I=v.getSparseSegmentReductionIndicesOutOfRangeErrorMessage(w[1],w[2],w[3]);break;default:I=""}if(e.disposeData(x.dataId),I)throw e.disposeData(h.dataId),new Error(I);return h}function O8(r){return og(r,!0)}var rF={kernelName:js,backendName:"wasm",setupFunc:rg,kernelFunc:O8};function P8(r){return og(r,!1)}var oF={kernelName:Xs,backendName:"wasm",setupFunc:rg,kernelFunc:P8};function M8(r){let{inputs:t,attrs:e,backend:o}=r,{x:n}=t,{numOrSizeSplits:s,axis:a}=e,i=y.parseAxisParam(a,n.shape)[0],p=v.prepareSplitSize(n,s,i),u=new Array(n.shape.length).fill(0),c=n.shape.slice();return p.map(l=>{let m=[...c];m[i]=l;let f=mo({inputs:{x:n},attrs:{begin:u,size:m},backend:o});return u[i]+=l,f})}var nF={kernelName:qs,backendName:"wasm",kernelFunc:M8};var sF=qt(zn);var aF=qt(Ui);var L8=!0,iF=Qt(Hn,L8);var uF;function B8(r){uF=r.wasm.cwrap(Co,null,["number","number","number","number"])}function V8(r){let{backend:t,inputs:e,attrs:o}=r,{alpha:n}=o,{x:s}=e,a=t.dataIdMap.get(s.dataId).id,i=t.makeOutput(s.shape,s.dtype),p=t.dataIdMap.get(i.dataId).id;return uF(a,n,_t[s.dtype],p),i}var pF={kernelName:Co,backendName:"wasm",setupFunc:B8,kernelFunc:V8};var cF;function W8(r){cF=r.wasm.cwrap(qn,null,["number","array","number","array","array","array","array","array","number","number"])}function z8(r){let{backend:t,inputs:e,attrs:o}=r,{x:n}=e,{begin:s,end:a,strides:i,beginMask:p,endMask:u,ellipsisMask:c,newAxisMask:l,shrinkAxisMask:m}=o,{finalShapeSparse:f,finalShape:d,isIdentity:h,sliceDim0:g,isSimpleSlice:x,begin:b,end:w,strides:I}=ie.sliceInfo(n.shape,s,a,i,p,u,c,l,m),N;if(h)N=Ne({inputs:{x:n},backend:t,attrs:{shape:d}});else if(g||x){y.assert(n.shape.length>=1,()=>`Input must have rank at least 1, got: ${n.shape.length}`);let E=ie.computeOutShape(b,w,I),$=mo({inputs:{x:n},backend:t,attrs:{begin:b,size:E}});N=Ne({inputs:{x:$},backend:t,attrs:{shape:d}}),t.disposeData($.dataId)}else{let E=t.makeOutput(f,"float32"),$=t.dataIdMap.get(n.dataId).id,A=new Uint8Array(new Int32Array(y.computeStrides(n.shape)).buffer),F=new Uint8Array(new Int32Array(b).buffer),O=new Uint8Array(new Int32Array(w).buffer),M=new Uint8Array(new Int32Array(I).buffer),L=new Uint8Array(new Int32Array(f).buffer),V=new Uint8Array(new Int32Array(y.computeStrides(f)).buffer),G=t.dataIdMap.get(E.dataId).id;cF($,A,n.shape.length,F,O,M,L,V,f.length,G),N=Ne({inputs:{x:E},backend:t,attrs:{shape:d}}),t.disposeData(E.dataId)}return N}var lF={kernelName:qn,backendName:"wasm",setupFunc:W8,kernelFunc:z8};function G8(r){let{backend:t,inputs:e,attrs:o}=r,{data:n,dataSplits:s}=e,{separator:a,nGramWidths:i,leftPad:p,rightPad:u,padWidth:c,preserveShortSequences:l}=o,m=t.readSync(n.dataId),f=t.readSync(s.dataId),[d,h]=Uu(m,f,a,i,p,u,c,l),g=t.makeOutput([d.length],"string"),x=t.dataIdMap.get(g.dataId);x.stringBytes=d;let b=t.makeOutput(s.shape,"int32");return t.typedArrayFromHeap(b).set(h),[g,b]}var mF={kernelName:Ys,backendName:"wasm",kernelFunc:G8};function U8(r){let{backend:t,inputs:e,attrs:o}=r,{input:n,delimiter:s}=e,{skipEmpty:a}=o,i=t.readSync(n.dataId),p=t.readSync(s.dataId),[u,c,l]=Hu(i,p[0],a),m=c.length,f=t.makeOutput([m,2],"int32");t.typedArrayFromHeap(f).set(u);let h=t.makeOutput([m],"string"),g=t.dataIdMap.get(h.dataId);g.stringBytes=c;let x=t.makeOutput([2],"int32");return t.typedArrayFromHeap(x).set(l),[f,h,x]}var fF={kernelName:Qs,backendName:"wasm",kernelFunc:U8};function H8(r){let{backend:t,inputs:e,attrs:o}=r,{input:n}=e,{numBuckets:s}=o,a=t.readSync(n.dataId),i=qu(a,s),p=t.makeOutput(n.shape,"int32");return t.typedArrayFromHeap(p).set(i),p}var dF={kernelName:Zs,backendName:"wasm",kernelFunc:H8};var q8=!0,hF=Qt("Sub",q8);var gF;function K8(r){gF=r.wasm.cwrap("Sum",null,["number","number","number","number"])}function j8(r){let{backend:t,inputs:e,attrs:o}=r,{axis:n,keepDims:s}=o,{x:a}=e,i=t.dataIdMap.get(a.dataId).id,p=i,u=a,{transposed:c,axes:l,originalAxes:m,inputWasTransposed:f}=mr(a,n,t),d=l;if(f){let w=t.dataIdMap.get(c.dataId).id;w!==i&&(u=c,p=w,d=v.getInnerMostAxes(d.length,u.shape.length))}v.assertAxesAreInnerMostDims("sum",d,u.shape.length);let[h,g]=v.computeOutAndReduceShapes(u.shape,d),x=y.sizeFromShape(g),b=t.makeOutput(h,u.dtype);if(y.sizeFromShape(u.shape)!==0){let w=t.dataIdMap.get(b.dataId).id;gF(p,x,_t[b.dtype],w)}if(f&&t.disposeData(c.dataId),s){let w=v.expandShapeToKeepDim(b.shape,m);b.shape=w}return b}var xF={kernelName:"Sum",backendName:"wasm",setupFunc:K8,kernelFunc:j8};var yF=qt("Tan");var bF=qt(Kn);var wF;function X8(r){wF=r.wasm.cwrap(Xr,null,["number","array","number","array","number","number"])}function Y8(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,s=e.dataIdMap.get(n.dataId).id,{reps:a}=o,i=new Array(n.shape.length);for(let m=0;m<i.length;m++)i[m]=n.shape[m]*a[m];let p=new Uint8Array(new Int32Array(n.shape).buffer),u=new Uint8Array(new Int32Array(i).buffer),c=e.makeOutput(i,n.dtype),l=e.dataIdMap.get(c.dataId).id;return wF(s,p,n.shape.length,u,i.length,_t[c.dtype],l),c}var IF={kernelName:Xr,backendName:"wasm",setupFunc:X8,kernelFunc:Y8};var CF;function Q8(r){CF=r.wasm.cwrap(jn,null,["number","array","number","number","number","bool","number","number"])}var Z8=({inputs:r,backend:t,attrs:e})=>{let{x:o}=r,{k:n,sorted:s}=e,a=t.dataIdMap.get(o.dataId).id,i=new Uint8Array(new Int32Array(o.shape).buffer),p=o.shape.slice();p[p.length-1]=n;let u=t.makeOutput(p,o.dtype),c=t.dataIdMap.get(u.dataId).id,l=t.makeOutput(p,"int32"),m=t.dataIdMap.get(l.dataId).id;return CF(a,i,o.shape.length,_t[o.dtype],n,s,c,m),[u,l]},SF={kernelName:jn,backendName:"wasm",setupFunc:Q8,kernelFunc:Z8};var vF;function J8(r){vF=r.wasm.cwrap(Xn,null,["number","number","bool","number","number","number","number","number","number","array","number","array","number","number","number","number","number"])}function tY(r){let{backend:t,inputs:e,attrs:o}=r,{image:n,transforms:s}=e,{interpolation:a,fillMode:i,fillValue:p,outputShape:u}=o,[c,l,m,f]=n.shape,[d,h]=u??[l,m],g=[c,d,h,f],x=new Uint8Array(new Int32Array(y.computeStrides(n.shape)).buffer),b=new Uint8Array(new Int32Array(y.computeStrides(g)).buffer),w=t.makeOutput(g,n.dtype),I=t.dataIdMap.get(w.dataId).id,E=t.dataIdMap.get(n.dataId).id,A=t.dataIdMap.get(s.dataId).id,F=a==="nearest"?1:2,O;switch(i){case"constant":O=1;break;case"reflect":O=2;break;case"wrap":O=3;break;case"nearest":O=4;break;default:O=1;break}return vF(E,A,s.shape[0]>1,c,d,h,f,m,l,x,n.shape.length-1,b,g.length-1,F,O,p,I),w}var TF={kernelName:Xn,backendName:"wasm",setupFunc:J8,kernelFunc:tY};function eY(r){let{inputs:t,backend:e,attrs:o}=r,{value:n}=t,{axis:s}=o;s<0&&(s+=n.shape.length);let a=n.shape[s],i=n.shape.length,p=new Array(i-1),u=0;for(let f=0;f<i;f++)f!==s&&(p[u++]=n.shape[f]);let c=new Array(a),l=new Array(i).fill(0),m=n.shape.slice();m[s]=1;for(let f=0;f<c.length;f++)l[s]=f,c[f]=mo({inputs:{x:n},attrs:{begin:l,size:m},backend:e});return c.map(({dataId:f,dtype:d})=>({dataId:f,dtype:d,shape:p}))}var NF={kernelName:ea,backendName:"wasm",kernelFunc:eY};function rY(r){let{inputs:{x:t},backend:e}=r,o=e.makeOutput(t.shape,t.dtype);return e.typedArrayFromHeap(o).fill(0),o}var kF={kernelName:ra,backendName:"wasm",kernelFunc:rY};var oY=[RA,DA,FA,PA,WA,GA,HA,KA,YA,ZA,JA,tR,rR,oR,sR,iR,uR,pR,lR,fR,hR,xR,bR,wR,IR,CR,SR,vR,NR,kR,_R,$R,RR,FR,PR,LR,BR,VR,MA,zR,GR,UR,HR,qR,KR,jR,XR,QR,ZR,tD,rD,nD,sD,iD,uD,pD,lD,fD,hD,gD,yD,bD,wD,eg,CD,vD,ND,kD,_D,ED,$D,jA,RD,FD,PD,LD,BD,VD,zD,UD,qD,KD,QA,XD,YD,ZD,tF,rF,oF,nF,sF,aF,iF,pF,lF,mF,fF,dF,hF,xF,yF,bF,IF,SF,TF,BA,NF,kF];for(let r of oY)Ha(r);var zI=P();zI.registerFlag("WASM_HAS_SIMD_SUPPORT",async()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,10,9,1,7,0,65,0,253,15,26,11]))}catch{return!1}});zI.registerFlag("WASM_HAS_MULTITHREAD_SUPPORT",async()=>{if(zI.get("IS_NODE"))return!1;try{return new MessageChannel().port1.postMessage(new SharedArrayBuffer(1)),WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,5,4,1,3,1,1,10,11,1,9,0,65,0,254,16,2,0,26,11]))}catch{return!1}});var XI=cp(AF()),MF=cp(DF()),YI=cp(FF());var OF=XI.default||XI,nY=YI.default||YI,Cm=class extends jr{constructor(t){super(),this.wasm=t,this.dataIdNextNumber=1,this.wasm.tfjs.initWithThreadsCount(uY),pY=this.wasm.tfjs.getThreadsCount(),this.dataIdMap=new Wo(this,zr())}write(t,e,o){let n={id:this.dataIdNextNumber++};return this.move(n,t,e,o,1),n}numDataIds(){return this.dataIdMap.numDataIds()}async time(t){let e=y.now();return t(),{kernelMs:y.now()-e}}move(t,e,o,n,s){let a=this.dataIdNextNumber++;if(n==="string"){let c=e;this.dataIdMap.set(t,{id:a,stringBytes:c,shape:o,dtype:n,memoryOffset:null,refCount:s});return}let i=y.sizeFromShape(o),p=i*y.bytesPerElement(n),u=this.wasm._malloc(p);this.dataIdMap.set(t,{id:a,memoryOffset:u,shape:o,dtype:n,refCount:s}),this.wasm.tfjs.registerTensor(a,i,u),e!=null&&this.wasm.HEAPU8.set(new Uint8Array(e.buffer,e.byteOffset,p),u)}async read(t){return this.readSync(t)}readSync(t,e,o){let{memoryOffset:n,dtype:s,shape:a,stringBytes:i}=this.dataIdMap.get(t);if(s==="string")return(e==null||e===0)&&(o==null||o>=i.length)?i:i.slice(e,o);e=e||0,o=o||y.sizeFromShape(a);let p=y.bytesPerElement(s),u=this.wasm.HEAPU8.slice(n+e*p,n+o*p);return aY(u.buffer,s)}disposeData(t,e=!1){if(this.dataIdMap.has(t)){let o=this.dataIdMap.get(t);if(o.refCount--,!e&&o.refCount>0)return!1;this.wasm._free(o.memoryOffset),this.wasm.tfjs.disposeData(o.id),this.dataIdMap.delete(t)}return!0}refCount(t){return this.dataIdMap.has(t)?this.dataIdMap.get(t).refCount:0}incRef(t){let e=this.dataIdMap.get(t);e!=null&&e.refCount++}floatPrecision(){return 32}getMemoryOffset(t){return this.dataIdMap.get(t).memoryOffset}dispose(){this.wasm.tfjs.dispose(),"PThread"in this.wasm&&this.wasm.PThread.terminateAllThreads(),this.wasm=null}memory(){return{unreliable:!1}}makeOutput(t,e,o){let n;if(o==null)n=this.write(null,t,e);else{let s=this.dataIdNextNumber++;n={id:s},this.dataIdMap.set(n,{id:s,memoryOffset:o,shape:t,dtype:e,refCount:1});let a=y.sizeFromShape(t);this.wasm.tfjs.registerTensor(s,a,o)}return{dataId:n,shape:t,dtype:e}}typedArrayFromHeap({shape:t,dtype:e,dataId:o}){let n=this.wasm.HEAPU8.buffer,{memoryOffset:s}=this.dataIdMap.get(o),a=y.sizeFromShape(t);switch(e){case"float32":return new Float32Array(n,s,a);case"int32":return new Int32Array(n,s,a);case"bool":return new Uint8Array(n,s,a);default:throw new Error(`Unknown dtype ${e}`)}}};function sY(r){return(t,e)=>(y.fetch(r,{credentials:"same-origin"}).then(o=>{o.ok||t.env.a(`failed to load wasm binary file at '${r}'`),o.arrayBuffer().then(n=>{WebAssembly.instantiate(n,t).then(s=>{e(s.instance,s.module)})})}),{})}function PF(r,t,e){if(jI!=null)return jI;let o="tfjs-backend-wasm.wasm";return r&&t?o="tfjs-backend-wasm-threaded-simd.wasm":r&&(o="tfjs-backend-wasm-simd.wasm"),Im!=null&&Im[o]!=null?Im[o]:e+o}async function LF(){let[r,t]=await Promise.all([P().getAsync("WASM_HAS_SIMD_SUPPORT"),P().getAsync("WASM_HAS_MULTITHREAD_SUPPORT")]);return new Promise((e,o)=>{let n={};n.locateFile=(i,p)=>{if(i.endsWith(".worker.js")){let u=MF.wasmWorkerContents.replace(/\n/g,"\\n"),c=new Blob([u],{type:"application/javascript"});return URL.createObjectURL(c)}return i.endsWith(".wasm")?PF(r,t,wm??p):p+i},BF&&(n.instantiateWasm=sY(PF(r,t,wm??"")));let s=!1;n.onAbort=()=>{if(s||ag)return;ag=!0,o({message:"Make sure the server can serve the `.wasm` file relative to the bundled js file. For more details see https://github.com/tensorflow/tfjs/blob/master/tfjs-backend-wasm/README.md#using-bundlers"})};let a;t&&r&&jI==null?(n.mainScriptUrlOrBlob=new Blob(["var WasmBackendModuleThreadedSimd = "+OF.toString()],{type:"text/javascript"}),a=OF(n)):a=nY(n),a.then(i=>{s=!0,ag=!1;let p=null;i.tfjs={init:i.cwrap("init",null,[]),initWithThreadsCount:i.cwrap("init_with_threads_count",null,["number"]),getThreadsCount:i.cwrap("get_threads_count","number",[]),registerTensor:i.cwrap("register_tensor",null,["number","number","number"]),disposeData:i.cwrap("dispose_data",p,["number"]),dispose:i.cwrap("dispose",p,[])},e({wasm:i})}).catch(o)})}function aY(r,t){switch(t){case"float32":return new Float32Array(r);case"int32":return new Int32Array(r);case"bool":return new Uint8Array(r);default:throw new Error(`Unknown dtype ${t}`)}}var iY=["tfjs-backend-wasm.wasm","tfjs-backend-wasm-simd.wasm","tfjs-backend-wasm-threaded-simd.wasm"],jI=null,wm=null,Im={},ag=!1,BF=!1;function VF(r,t=!1){if(ag)throw new Error("The WASM backend was already initialized. Make sure you call `setWasmPaths()` before you call `tf.setBackend()` or `tf.ready()`");if(typeof r=="string")wm=r;else{Im=r;let e=iY.filter(o=>Im[o]==null);if(e.length>0)throw new Error(`There were no entries found for the following binaries: ${e.join(",")}. Please either call setWasmPaths with a map providing a path for each binary, or with a string indicating the directory where all the binaries can be found.`)}BF=t}var uY=-1,pY=-1;var cY=2;_u("wasm",async()=>{let{wasm:r}=await LF();return new Cm(r)},cY);var IC={};Gt(IC,{Abs:()=>Cs,Acos:()=>ka,Acosh:()=>_a,AdadeltaOptimizer:()=>Ja,AdagradOptimizer:()=>ti,AdamOptimizer:()=>ei,AdamaxOptimizer:()=>ri,Add:()=>yo,AddN:()=>Uo,All:()=>Ss,Any:()=>vs,ArgMax:()=>Ho,ArgMin:()=>gi,Asin:()=>Ea,Asinh:()=>$a,Atan:()=>Aa,Atan2:()=>Da,Atanh:()=>Ra,AvgPool:()=>qo,AvgPool3D:()=>xi,AvgPool3DGrad:()=>Tc,AvgPoolGrad:()=>vc,BatchMatMul:()=>Ko,BatchToSpaceND:()=>Ts,Bincount:()=>yi,BroadcastArgs:()=>bi,BroadcastTo:()=>$P,Cast:()=>bo,Ceil:()=>jo,ClipByValue:()=>wo,Complex:()=>wi,ComplexAbs:()=>Ii,Concat:()=>Ns,Conv2D:()=>Xo,Conv2DBackpropFilter:()=>Ci,Conv2DBackpropInput:()=>Yo,Conv3D:()=>Si,Conv3DBackpropFilterV2:()=>Nc,Conv3DBackpropInputV2:()=>vi,Cos:()=>ks,Cosh:()=>Qo,CropAndResize:()=>tn,Cumprod:()=>Zo,Cumsum:()=>Jo,DataStorage:()=>Wo,DenseBincount:()=>Ti,DepthToSpace:()=>en,DepthwiseConv2dNative:()=>rn,DepthwiseConv2dNativeBackpropFilter:()=>Ni,DepthwiseConv2dNativeBackpropInput:()=>ki,Diag:()=>_i,Dilation2D:()=>Ei,Dilation2DBackpropFilter:()=>af,Dilation2DBackpropInput:()=>sf,ENV:()=>nf,Einsum:()=>$i,Elu:()=>_s,EluGrad:()=>kc,Environment:()=>hp,Equal:()=>nn,Erf:()=>Ai,Exp:()=>Es,ExpandDims:()=>$s,Expm1:()=>Fa,FFT:()=>gp,Fill:()=>As,FlipLeftRight:()=>sn,Floor:()=>an,FloorDiv:()=>un,FromPixels:()=>yp,FusedBatchNorm:()=>pn,FusedConv2D:()=>vo,FusedDepthwiseConv2D:()=>To,GatherNd:()=>cn,GatherV2:()=>Rs,Greater:()=>ln,GreaterEqual:()=>mn,IFFT:()=>Ri,Identity:()=>Io,Imag:()=>Di,IsFinite:()=>Oa,IsInf:()=>Pa,IsNan:()=>Ma,KernelBackend:()=>jr,LRN:()=>xp,LRNGrad:()=>_c,LeakyRelu:()=>fn,Less:()=>dn,LessEqual:()=>hn,LinSpace:()=>Fi,Log:()=>Ds,Log1p:()=>La,LogSoftmax:()=>AP,LogicalAnd:()=>gn,LogicalNot:()=>xn,LogicalOr:()=>yn,LogicalXor:()=>wy,LowerBound:()=>RP,Max:()=>Fs,MaxPool:()=>wn,MaxPool3D:()=>Oi,MaxPool3DGrad:()=>$c,MaxPoolGrad:()=>Ec,MaxPoolWithArgmax:()=>Pi,Maximum:()=>bn,Mean:()=>In,Min:()=>Os,Minimum:()=>Cn,MirrorPad:()=>Sn,Mod:()=>Mi,MomentumOptimizer:()=>oi,Multinomial:()=>Li,Multiply:()=>vn,Neg:()=>Ba,NonMaxSuppressionV3:()=>Nn,NonMaxSuppressionV4:()=>kn,NonMaxSuppressionV5:()=>_n,NotEqual:()=>Tn,OP_SCOPE_SUFFIX:()=>hf,OneHot:()=>En,OnesLike:()=>Ps,Optimizer:()=>rr,OptimizerConstructors:()=>no,Pack:()=>Ms,PadV2:()=>$n,Pool:()=>DP,Pow:()=>Ls,Prelu:()=>An,Prod:()=>Rn,RMSPropOptimizer:()=>ni,RaggedGather:()=>Bi,RaggedTensorToTensor:()=>Vi,Range:()=>Bs,Rank:()=>ff,Real:()=>Wi,RealDiv:()=>on,Reciprocal:()=>Va,Reduction:()=>he,Relu:()=>Dn,Relu6:()=>Pn,Reshape:()=>Vs,ResizeBilinear:()=>On,ResizeBilinearGrad:()=>Rc,ResizeNearestNeighbor:()=>Fn,ResizeNearestNeighborGrad:()=>Ac,Reverse:()=>Mn,RotateWithOffset:()=>Yn,Round:()=>Ln,Rsqrt:()=>Bn,SGDOptimizer:()=>ps,ScatterNd:()=>Vn,SearchSorted:()=>zi,Select:()=>Ws,Selu:()=>Wa,Sigmoid:()=>Wn,Sign:()=>Ga,Sin:()=>Gs,Sinh:()=>za,Slice:()=>zs,Softmax:()=>Gn,Softplus:()=>Ua,SpaceToBatchND:()=>Hs,SparseFillEmptyRows:()=>Ks,SparseReshape:()=>Un,SparseSegmentMean:()=>js,SparseSegmentSum:()=>Xs,SparseToDense:()=>Gi,SplitV:()=>qs,Sqrt:()=>zn,Square:()=>Ui,SquaredDifference:()=>Hn,Step:()=>Co,StridedSlice:()=>qn,StringNGrams:()=>Ys,StringSplit:()=>Qs,StringToHashBucketFast:()=>Zs,Sub:()=>Js,Sum:()=>Us,Tan:()=>ta,Tanh:()=>Kn,Tensor:()=>Ut,TensorBuffer:()=>Xt,Tile:()=>Xr,TopK:()=>jn,Transform:()=>Xn,Transpose:()=>Yr,Unique:()=>Hi,Unpack:()=>ea,UnsortedSegmentSum:()=>qi,UpperBound:()=>FP,Variable:()=>Zn,ZerosLike:()=>ra,_FusedMatMul:()=>So,abs:()=>ke,acos:()=>Wc,acosh:()=>zc,add:()=>lt,addN:()=>Py,all:()=>Gc,any:()=>Uc,argMax:()=>Hc,argMin:()=>qc,asin:()=>Kc,asinh:()=>jc,atan:()=>Xc,atan2:()=>Yc,atanh:()=>Qc,avgPool:()=>eu,avgPool3d:()=>Vy,backend:()=>sV,backend_util:()=>v,basicLSTMCell:()=>Wy,batchNorm:()=>_o,batchNorm2d:()=>zy,batchNorm3d:()=>Gy,batchNorm4d:()=>Uy,batchToSpaceND:()=>ru,bincount:()=>Zc,booleanMaskAsync:()=>Z0,broadcastArgs:()=>Hy,broadcastTo:()=>Eo,broadcast_util:()=>hr,browser:()=>mw,buffer:()=>pt,cast:()=>Ct,ceil:()=>Jc,clipByValue:()=>tl,clone:()=>dr,complex:()=>ir,concat:()=>oe,concat1d:()=>el,concat2d:()=>qy,concat3d:()=>Ky,concat4d:()=>jy,conv1d:()=>rl,conv2d:()=>Ao,conv2dTranspose:()=>ol,conv3d:()=>Xy,conv3dTranspose:()=>Yy,copyRegisteredKernels:()=>BP,cos:()=>nl,cosh:()=>sl,cosineWindow:()=>Ep,cumprod:()=>al,cumsum:()=>il,customGrad:()=>er,denseBincount:()=>Qy,deprecationWarn:()=>Hb,depthToSpace:()=>ul,depthwiseConv2d:()=>na,device_util:()=>da,diag:()=>Zy,dilation2d:()=>pl,disableDeprecationWarnings:()=>jB,dispose:()=>Te,disposeVariables:()=>XB,div:()=>Ot,divNoNan:()=>cl,dot:()=>ll,dropout:()=>aS,einsum:()=>Jy,elu:()=>su,enableDebugMode:()=>KB,enableProdMode:()=>qB,enclosingPowerOfTwo:()=>_f,engine:()=>zr,env:()=>P,equal:()=>nu,erf:()=>ml,euclideanNorm:()=>fl,exp:()=>gr,expandDims:()=>Nr,expm1:()=>dl,eye:()=>hl,fft:()=>pa,fill:()=>$o,findBackend:()=>oV,findBackendFactory:()=>nV,floor:()=>au,floorDiv:()=>ou,fused:()=>Ef,gather:()=>iu,gatherND:()=>nS,gather_util:()=>Yl,getBackend:()=>eV,getGradient:()=>uf,getKernel:()=>wp,getKernelsForBackend:()=>Fc,grad:()=>$0,grads:()=>A0,greater:()=>es,greaterEqual:()=>uu,ifft:()=>ss,imag:()=>aa,image:()=>YS,inTopKAsync:()=>iS,io:()=>Op,irfft:()=>Tu,isFinite:()=>gl,isInf:()=>xl,isNaN:()=>yl,keep:()=>kr,kernel_impls:()=>ze,leakyRelu:()=>pu,less:()=>bl,lessEqual:()=>ia,linalg:()=>QS,linspace:()=>eb,loadGraphModel:()=>km,localResponseNormalization:()=>wl,log:()=>eo,log1p:()=>cu,logSigmoid:()=>Il,logSoftmax:()=>Cl,logSumExp:()=>mu,logicalAnd:()=>rs,logicalNot:()=>fu,logicalOr:()=>du,logicalXor:()=>Sl,losses:()=>ZS,lowerBound:()=>rb,matMul:()=>Lt,math:()=>lw,max:()=>Vr,maxPool:()=>hu,maxPool3d:()=>ob,maxPoolWithArgmax:()=>nb,maximum:()=>gu,mean:()=>os,memory:()=>YB,meshgrid:()=>sb,min:()=>Ya,minimum:()=>xu,mirrorPad:()=>vl,mod:()=>Tl,moments:()=>ab,movingAverage:()=>J0,mul:()=>et,multiRNNCell:()=>ib,multinomial:()=>ub,neg:()=>Be,nextFrame:()=>Xf,norm:()=>ts,notEqual:()=>yu,oneHot:()=>Qa,ones:()=>Do,onesLike:()=>Nl,op:()=>T,outerProduct:()=>pb,pad:()=>Wr,pad1d:()=>cb,pad2d:()=>lb,pad3d:()=>mb,pad4d:()=>fb,pool:()=>kl,pow:()=>to,prelu:()=>wu,print:()=>_l,prod:()=>El,profile:()=>QB,raggedGather:()=>db,raggedTensorToTensor:()=>hb,rand:()=>gb,randomGamma:()=>_b,randomNormal:()=>$l,randomStandardNormal:()=>Eb,randomUniform:()=>Al,range:()=>ua,ready:()=>tV,real:()=>ns,reciprocal:()=>Rl,registerBackend:()=>_u,registerGradient:()=>PP,registerKernel:()=>Ha,relu:()=>Fo,relu6:()=>Su,removeBackend:()=>rV,reshape:()=>B,reverse:()=>pr,reverse1d:()=>$b,reverse2d:()=>Ab,reverse3d:()=>Rb,reverse4d:()=>Db,rfft:()=>ca,round:()=>vu,rsqrt:()=>Dl,scalar:()=>dt,scatterND:()=>eS,scatter_util:()=>_p,searchSorted:()=>kp,selu:()=>Fl,separableConv2d:()=>Ol,serialization:()=>dw,setBackend:()=>JB,setPlatform:()=>aV,setdiff1dAsync:()=>Fb,sigmoid:()=>Br,sign:()=>Pl,signal:()=>Mf,sin:()=>Ml,sinh:()=>Ll,slice:()=>$t,slice1d:()=>Ob,slice2d:()=>Pb,slice3d:()=>Mb,slice4d:()=>Lb,slice_util:()=>ie,softmax:()=>Bl,softplus:()=>lu,spaceToBatchND:()=>bu,sparse:()=>JS,sparseToDense:()=>oS,spectral:()=>XS,split:()=>ro,sqrt:()=>je,square:()=>_e,squaredDifference:()=>Nu,squeeze:()=>la,stack:()=>Ve,step:()=>ku,stridedSlice:()=>Vl,string:()=>tv,sub:()=>ht,sum:()=>Wt,sumOutType:()=>ja,tan:()=>Wl,tanh:()=>Xa,tensor:()=>We,tensor1d:()=>Xe,tensor2d:()=>ma,tensor3d:()=>zl,tensor4d:()=>Bb,tensor5d:()=>Vb,tensor6d:()=>Wb,tensor_util:()=>Dy,test_util:()=>kb,tidy:()=>St,tile:()=>Ro,time:()=>ZB,topk:()=>Gl,train:()=>oz,transpose:()=>fa,truncatedNormal:()=>zb,unique:()=>Ul,unregisterGradient:()=>LP,unregisterKernel:()=>MP,unsortedSegmentSum:()=>Hl,unstack:()=>cr,upcastType:()=>Ie,upperBound:()=>Gb,util:()=>y,valueAndGrad:()=>R0,valueAndGrads:()=>D0,variable:()=>Ub,variableGrads:()=>bf,version_core:()=>zv,where:()=>Tr,whereAsync:()=>ql,zeros:()=>xr,zerosLike:()=>Ce});var lY=P();lY.registerFlag("KEEP_INTERMEDIATE_TENSORS",()=>!1,r=>{r&&console.warn("Keep intermediate tensors is ON. This will print the values of all intermediate tensors during model inference. Not all models support this mode. For details, check e2e/benchmarks/ model_config.js. This significantly impacts performance.")});var Kr;(function(r){r[r.DT_INVALID=0]="DT_INVALID",r[r.DT_FLOAT=1]="DT_FLOAT",r[r.DT_DOUBLE=2]="DT_DOUBLE",r[r.DT_INT32=3]="DT_INT32",r[r.DT_UINT8=4]="DT_UINT8",r[r.DT_INT16=5]="DT_INT16",r[r.DT_INT8=6]="DT_INT8",r[r.DT_STRING=7]="DT_STRING",r[r.DT_COMPLEX64=8]="DT_COMPLEX64",r[r.DT_INT64=9]="DT_INT64",r[r.DT_BOOL=10]="DT_BOOL",r[r.DT_QINT8=11]="DT_QINT8",r[r.DT_QUINT8=12]="DT_QUINT8",r[r.DT_QINT32=13]="DT_QINT32",r[r.DT_BFLOAT16=14]="DT_BFLOAT16",r[r.DT_QINT16=15]="DT_QINT16",r[r.DT_QUINT16=16]="DT_QUINT16",r[r.DT_UINT16=17]="DT_UINT16",r[r.DT_COMPLEX128=18]="DT_COMPLEX128",r[r.DT_HALF=19]="DT_HALF",r[r.DT_RESOURCE=20]="DT_RESOURCE",r[r.DT_VARIANT=21]="DT_VARIANT",r[r.DT_UINT32=22]="DT_UINT32",r[r.DT_UINT64=23]="DT_UINT64",r[r.DT_FLOAT_REF=101]="DT_FLOAT_REF",r[r.DT_DOUBLE_REF=102]="DT_DOUBLE_REF",r[r.DT_INT32_REF=103]="DT_INT32_REF",r[r.DT_UINT8_REF=104]="DT_UINT8_REF",r[r.DT_INT16_REF=105]="DT_INT16_REF",r[r.DT_INT8_REF=106]="DT_INT8_REF",r[r.DT_STRING_REF=107]="DT_STRING_REF",r[r.DT_COMPLEX64_REF=108]="DT_COMPLEX64_REF",r[r.DT_INT64_REF=109]="DT_INT64_REF",r[r.DT_BOOL_REF=110]="DT_BOOL_REF",r[r.DT_QINT8_REF=111]="DT_QINT8_REF",r[r.DT_QUINT8_REF=112]="DT_QUINT8_REF",r[r.DT_QINT32_REF=113]="DT_QINT32_REF",r[r.DT_BFLOAT16_REF=114]="DT_BFLOAT16_REF",r[r.DT_QINT16_REF=115]="DT_QINT16_REF",r[r.DT_QUINT16_REF=116]="DT_QUINT16_REF",r[r.DT_UINT16_REF=117]="DT_UINT16_REF",r[r.DT_COMPLEX128_REF=118]="DT_COMPLEX128_REF",r[r.DT_HALF_REF=119]="DT_HALF_REF",r[r.DT_RESOURCE_REF=120]="DT_RESOURCE_REF",r[r.DT_VARIANT_REF=121]="DT_VARIANT_REF",r[r.DT_UINT32_REF=122]="DT_UINT32_REF",r[r.DT_UINT64_REF=123]="DT_UINT64_REF"})(Kr||(Kr={}));var WF;(function(r){let t;(function(e){e[e.LEGACY=0]="LEGACY",e[e.V1=1]="V1",e[e.V2=2]="V2"})(t=r.CheckpointFormatVersion||(r.CheckpointFormatVersion={}))})(WF||(WF={}));var fY={};function ig(r){return fY[r]}function C(r,t,e,o,n){let s=t.inputParams[r];if(s&&s.inputIndexStart!==void 0){let i=s.inputIndexStart,p=s.inputIndexEnd===0?void 0:s.inputIndexEnd===void 0?i+1:s.inputIndexEnd;if(s.type==="tensor")return Fe(t.inputNames[s.inputIndexStart],e,o,n);if(s.type==="tensors")return t.inputNames.slice(i,p).map(m=>Fe(m,e,o,n));let u=Fe(t.inputNames.slice(i)[0],e,o,n),c=u.dataSync();return s.type==="number"?c[0]:y.toNestedArray(u.shape,c)}let a=t.attrParams[r];return a&&a.value}function Fe(r,t,e,o){let[n,s]=fr(r);if(o!=null){let i=o.getHashTableHandleByName(n);if(i!=null)return i}let a=e.currentContextIds.find(i=>!!t[ug(n,i)]);return a!==void 0?t[ug(n,a)][s]:void 0}function zF(r,t,e){return t[ug(r,e.currentContextId)]}function fo(r,t){let[e,o,n]=fr(r);return[ug(e,t&&t.currentContextId),o,n]}function ug(r,t){return t?`${r}-${t}`:r}function fr(r){let t=r.split(":");if(t.length===1)return[r,0,void 0];let e=t[0],o=t.length===3?t[1]:void 0,n=Number(t[t.length-1]);return[e,n,o]}function Sm(r,t,e){let o=C("pad",r,t,e);if(o==="explicit"){o=C("explicitPaddings",r,t,e);let n=[[0,0],[0,0],[0,0],[0,0]];for(let s=0;s<4;s++)n[s][0]=o[s*2],n[s][1]=o[s*2+1];return n}return o}function Vo(r){return r.kept?r:dr(r)}var QI={};Gt(QI,{json:()=>dY});var dY=[{tfOpName:"Add",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"AddV2",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"AddN",category:"arithmetic",inputs:[{start:0,end:0,name:"tensors",type:"tensors"}]},{tfOpName:"BiasAdd",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0}]},{tfOpName:"Sub",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"RealDiv",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Div",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"DivNoNan",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"FloorDiv",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Mul",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Maximum",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Minimum",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Pow",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"SquaredDifference",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Mod",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"FloorMod",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]}];var ZI={};Gt(ZI,{json:()=>hY});var hY=[{tfOpName:"Abs",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Acos",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Asin",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Atan",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Atan2",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"y",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Ceil",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"ClipByValue",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"clipValueMin",type:"number"},{start:2,name:"clipValueMax",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Complex",category:"basic_math",inputs:[{start:0,name:"real",type:"tensor"},{start:1,name:"imag",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"ComplexAbs",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Cos",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Cosh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Elu",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Exp",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Floor",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Log",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Imag",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"Tout",name:"outputType",type:"dtype",notSupported:!0}]},{tfOpName:"Neg",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Real",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"Tout",name:"outputType",type:"dtype",notSupported:!0}]},{tfOpName:"Prelu",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"alpha",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Relu",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Relu6",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Selu",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Sigmoid",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Sin",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Sinh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Sqrt",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Rsqrt",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Square",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Tan",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Tanh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Sign",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Round",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Expm1",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Log1p",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Reciprocal",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Softplus",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Asinh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Acosh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Atanh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Erf",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Prod",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axes",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool",notSupported:!0},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"LeakyRelu",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"alpha",name:"alpha",type:"number",defaultValue:.2},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"IsNan",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]}];var JI={};Gt(JI,{json:()=>gY});var gY=[{tfOpName:"EmptyTensorList",category:"control",inputs:[{start:0,name:"elementShape",type:"shape"},{start:1,name:"maxNumElements",type:"number"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"LoopCond",category:"control",inputs:[{start:0,name:"pred",type:"tensor"}]},{tfOpName:"Switch",category:"control",inputs:[{start:0,name:"data",type:"tensor"},{start:1,name:"pred",type:"tensor"}]},{tfOpName:"Merge",category:"control",inputs:[{start:0,end:0,name:"tensors",type:"tensors"}]},{tfOpName:"Enter",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"frame_name",name:"frameName",type:"string"},{tfName:"is_constant",name:"isConstant",type:"bool"}]},{tfOpName:"Exit",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"NextIteration",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"TensorArrayV3",category:"control",inputs:[{start:0,name:"size",type:"number"}],attrs:[{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"element_shape",name:"elementShape",type:"shape"},{tfName:"dynamic_size",name:"dynamicSize",type:"bool"},{tfName:"clear_after_read",name:"clearAfterRead",type:"bool"},{tfName:"identical_element_shapes",name:"identicalElementShapes",type:"bool"},{tfName:"tensor_array_name",name:"name",type:"string"}]},{tfOpName:"TensorArrayWriteV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"index",type:"number"},{start:2,name:"tensor",type:"tensor"},{start:3,name:"flowIn",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"TensorArrayReadV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"index",type:"number"},{start:2,name:"flowIn",type:"number"}],attrs:[{tfName:"dtype",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"TensorArrayGatherV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"indices",type:"number[]"},{start:2,name:"flowIn",type:"number"}],attrs:[{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"element_shape",name:"elementShape",type:"shape"}]},{tfOpName:"TensorArrayScatterV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"indices",type:"number[]"},{start:2,name:"tensor",type:"tensor"},{start:3,name:"flowIn",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"TensorArrayConcatV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"flowIn",type:"number"}],attrs:[{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"element_shape_except0",name:"elementShapeExcept0",type:"shape",notSupported:!0}]},{tfOpName:"TensorArraySplitV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"tensor",type:"tensor"},{start:2,name:"lengths",type:"number[]"},{start:3,name:"flowIn",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"TensorArraySizeV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"flowIn",type:"number"}]},{tfOpName:"TensorArrayCloseV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"}]},{tfOpName:"StatelessIf",category:"control",inputs:[{start:0,name:"cond",type:"tensor"},{start:1,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"then_branch",name:"thenBranch",type:"func"},{tfName:"else_branch",name:"elseBranch",type:"func"}]},{tfOpName:"If",category:"control",inputs:[{start:0,name:"cond",type:"tensor"},{start:1,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"then_branch",name:"thenBranch",type:"func"},{tfName:"else_branch",name:"elseBranch",type:"func"}]},{tfOpName:"StatelessWhile",category:"control",inputs:[{start:0,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"cond",name:"cond",type:"func"},{tfName:"body",name:"body",type:"func"}]},{tfOpName:"While",category:"control",inputs:[{start:0,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"cond",name:"cond",type:"func"},{tfName:"body",name:"body",type:"func"}]},{tfOpName:"TensorListScatter",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"},{start:1,name:"indices",type:"number[]"},{start:2,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListScatterV2",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"},{start:1,name:"indices",type:"number[]"},{start:2,name:"elementShape",type:"shape"},{start:3,name:"numElements",type:"number"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListGather",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"indices",type:"number[]"},{start:2,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListGetItem",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"index",type:"number"},{start:2,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListSetItem",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"index",type:"number"},{start:2,name:"tensor",type:"tensor"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListReserve",category:"control",inputs:[{start:0,name:"elementShape",type:"shape"},{start:1,name:"numElements",type:"number"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListFromTensor",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"},{start:1,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListStack",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"},{tfName:"num_elements",name:"numElements",type:"dtype"}]},{tfOpName:"TensorListSplit",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"},{start:1,name:"elementShape",type:"shape"},{start:2,name:"lengths",type:"number[]"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListConcat",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"}],attrs:[{tfName:"element_shape",name:"elementShape",type:"shape"},{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListConcatV2",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"}],attrs:[{tfName:"element_shape",name:"elementShape",type:"shape"},{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListPopBack",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListPushBack",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"tensor",type:"tensor"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListLength",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"}]},{tfOpName:"TensorListResize",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"size",type:"number"}]}];var tC={};Gt(tC,{json:()=>xY});var xY=[{tfOpName:"AvgPool",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0},{tfName:"ksize",name:"kernelSize",type:"number[]"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"MaxPool",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0},{tfName:"ksize",name:"kernelSize",type:"number[]"},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[],notSupported:!0},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"MaxPoolWithArgmax",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"ksize",name:"kernelSize",type:"number[]"},{tfName:"include_batch_in_index",name:"includeBatchInIndex",type:"bool"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"AvgPool3D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0},{tfName:"ksize",name:"kernelSize",type:"number[]"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"MaxPool3D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0},{tfName:"ksize",name:"kernelSize",type:"number[]"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Conv1D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"stride",name:"stride",type:"number"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NWC"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"dilation",name:"dilation",type:"number",defaultValue:1}]},{tfOpName:"Conv2D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"useCudnnOnGpu",name:"useCudnnOnGpu",type:"bool"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]},{tfName:"dilations",name:"dilations",type:"number[]"}]},{tfOpName:"_FusedConv2D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"},{start:2,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"num_args",name:"numArgs",type:"number"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]},{tfName:"use_cudnn_on_gpu",name:"useCudnnOnGpu",type:"bool",defaultValue:!0},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"dilations",name:"dilations",type:"number[]",defaultValue:[1,1,1,1]},{tfName:"fused_ops",name:"fusedOps",type:"string[]",defaultValue:[]},{tfName:"epsilon",name:"epsilon",type:"number",defaultValue:1e-4},{tfName:"leakyrelu_alpha",name:"leakyreluAlpha",type:"number",defaultValue:.2}]},{tfOpName:"Conv2DBackpropInput",category:"convolution",inputs:[{start:2,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"},{start:0,name:"outputShape",type:"number[]"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]},{tfName:"dilations",name:"dilations",type:"number[]",notSupported:!0}]},{tfOpName:"DepthwiseConv2d",category:"convolution",inputs:[{start:0,name:"input",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]},{tfName:"dilations",name:"dilations",type:"number[]"}]},{tfOpName:"DepthwiseConv2dNative",category:"convolution",inputs:[{start:0,name:"input",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]},{tfName:"dilations",name:"dilations",type:"number[]"}]},{tfOpName:"FusedDepthwiseConv2dNative",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"},{start:2,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"num_args",name:"numArgs",type:"number"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"dilations",name:"dilations",type:"number[]",defaultValue:[1,1,1,1]},{tfName:"fused_ops",name:"fusedOps",type:"string[]",defaultValue:[]},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]}]},{tfOpName:"Conv3D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"dilations",name:"dilations",type:"number[]"}]},{tfOpName:"Dilation2D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"rates",name:"dilations",type:"number[]"},{tfName:"padding",name:"pad",type:"string"}]}];var eC={};Gt(eC,{json:()=>yY});var yY=[{tfOpName:"Fill",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"},{start:1,name:"value",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"LinSpace",category:"creation",inputs:[{start:0,name:"start",type:"number"},{start:1,name:"stop",type:"number"},{start:2,name:"num",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"OneHot",category:"creation",inputs:[{start:0,name:"indices",type:"tensor"},{start:1,name:"depth",type:"number"},{start:2,name:"onValue",type:"number",defaultValue:1},{start:3,name:"offValue",type:"number",defaultValue:0}],attrs:[{tfName:"axis",name:"axis",type:"number",notSupported:!0},{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"Ones",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"OnesLike",category:"creation",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"dtype",name:"dtype",type:"dtype"}]},{tfOpName:"RandomStandardNormal",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"}],attrs:[{tfName:"seed",name:"seed",type:"number",defaultValue:0},{tfName:"seed2",name:"seed2",type:"number",defaultValue:0,notSupported:!0},{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"T",name:"T",type:"number",notSupported:!0}]},{tfOpName:"RandomUniform",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"}],attrs:[{tfName:"minval",name:"minval",type:"number",defaultValue:0},{tfName:"maxval",name:"maxval",type:"number",defaultValue:1},{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"seed",name:"seed",type:"number",defaultValue:0},{tfName:"seed2",name:"seed2",type:"number",defaultValue:0,notSupported:!0},{tfName:"T",name:"T",type:"number",notSupported:!0}]},{tfOpName:"Range",category:"creation",inputs:[{start:0,name:"start",type:"number"},{start:1,name:"stop",type:"number"},{start:2,name:"step",type:"number",defaultValue:0}],attrs:[{tfName:"Tidx",name:"dtype",type:"dtype"}]},{tfOpName:"TruncatedNormal",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"}],attrs:[{tfName:"means",name:"mean",type:"number",defaultValue:0},{tfName:"stddev",name:"stdDev",type:"number",defaultValue:1},{tfName:"seed",name:"seed",type:"number"},{tfName:"seed2",name:"seed2",type:"number",defaultValue:0,notSupported:!0},{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"T",name:"T",type:"number",notSupported:!0}]},{tfOpName:"Zeros",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"ZerosLike",category:"creation",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"Multinomial",category:"creation",inputs:[{start:0,name:"logits",type:"tensor"},{start:1,name:"numSamples",type:"number"}],attrs:[{tfName:"seed",name:"seed",type:"number"},{tfName:"seed2",name:"seed2",type:"number"},{tfName:"T",name:"dtype",type:"dtype"},{tfName:"output_dtype",name:"output_dtype",type:"dtype"}]}];var rC={};Gt(rC,{json:()=>bY});var bY=[{tfOpName:"NonMaxSuppressionV2",category:"dynamic",inputs:[{start:0,name:"boxes",type:"tensor"},{start:1,name:"scores",type:"tensor"},{start:2,name:"maxOutputSize",type:"number"},{start:3,name:"iouThreshold",type:"number"}]},{tfOpName:"NonMaxSuppressionV3",category:"dynamic",inputs:[{start:0,name:"boxes",type:"tensor"},{start:1,name:"scores",type:"tensor"},{start:2,name:"maxOutputSize",type:"number"},{start:3,name:"iouThreshold",type:"number"},{start:4,name:"scoreThreshold",type:"number"}]},{tfOpName:"NonMaxSuppressionV4",category:"dynamic",inputs:[{start:0,name:"boxes",type:"tensor"},{start:1,name:"scores",type:"tensor"},{start:2,name:"maxOutputSize",type:"number"},{start:3,name:"iouThreshold",type:"number"},{start:4,name:"scoreThreshold",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"T_threshold",name:"threshold",type:"dtype",notSupported:!0},{tfName:"pad_to_max_output_size",name:"padToMaxOutputSize",type:"bool"}]},{tfOpName:"NonMaxSuppressionV5",category:"dynamic",inputs:[{start:0,name:"boxes",type:"tensor"},{start:1,name:"scores",type:"tensor"},{start:2,name:"maxOutputSize",type:"number"},{start:3,name:"iouThreshold",type:"number"},{start:4,name:"scoreThreshold",type:"number"},{start:5,name:"softNmsSigma",type:"number"}]},{tfOpName:"Where",category:"dynamic",inputs:[{start:0,name:"condition",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"ListDiff",category:"dynamic",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"y",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]}];var oC={};Gt(oC,{json:()=>wY});var wY=[{tfOpName:"LowerBound",category:"evaluation",inputs:[{start:0,name:"sortedSequence",type:"tensor"},{start:1,name:"values",type:"tensor"}]},{tfOpName:"TopKV2",category:"evaluation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"k",type:"number"}],attrs:[{tfName:"sorted",name:"sorted",type:"bool"}]},{tfOpName:"UpperBound",category:"evaluation",inputs:[{start:0,name:"sortedSequence",type:"tensor"},{start:1,name:"values",type:"tensor"}]},{tfOpName:"Unique",category:"evaluation",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"UniqueV2",category:"evaluation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}]}];var nC={};Gt(nC,{json:()=>IY});var IY=[{tfOpName:"PlaceholderWithDefault",category:"graph",inputs:[{start:0,name:"default",type:"tensor"}],attrs:[{tfName:"shape",name:"shape",type:"shape"},{tfName:"dtype",name:"dtype",type:"dtype"}]},{tfOpName:"Placeholder",category:"graph",attrs:[{tfName:"shape",name:"shape",type:"shape"},{tfName:"dtype",name:"dtype",type:"dtype"}]},{tfOpName:"Const",category:"graph"},{tfOpName:"Identity",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"IdentityN",category:"graph",inputs:[{start:0,end:0,name:"x",type:"tensors"}]},{tfOpName:"Snapshot",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"Rank",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"Size",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"Shape",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"ShapeN",category:"graph",inputs:[{start:0,end:0,name:"x",type:"tensors"}]},{tfOpName:"Print",category:"graph",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"data",type:"tensors"}],attrs:[{tfName:"message",name:"message",type:"string"},{tfName:"first_n",name:"firstN",type:"number",notSupported:!0},{tfName:"summarize",name:"summarize",type:"number",defaultValue:3}]},{tfOpName:"NoOp",category:"graph",inputs:[]},{tfOpName:"StopGradient",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"FakeQuantWithMinMaxVars",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"min",name:"min",type:"number"},{tfName:"max",name:"max",type:"number"}]}];var sC={};Gt(sC,{json:()=>CY});var CY=[{tfOpName:"HashTable",category:"hash_table",inputs:[],attrs:[{tfName:"shared_name",name:"sharedName",type:"string"},{tfName:"use_node_name_sharing",name:"useNodeNameSharing",type:"bool"},{tfName:"key_dtype",name:"keyDType",type:"dtype"},{tfName:"value_dtype",name:"valueDType",type:"dtype"}]},{tfOpName:"HashTableV2",category:"hash_table",inputs:[],attrs:[{tfName:"shared_name",name:"sharedName",type:"string"},{tfName:"use_node_name_sharing",name:"useNodeNameSharing",type:"bool"},{tfName:"key_dtype",name:"keyDType",type:"dtype"},{tfName:"value_dtype",name:"valueDType",type:"dtype"}]},{tfOpName:"LookupTableImport",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"},{start:1,name:"keys",type:"tensor"},{start:2,name:"values",type:"tensor"}],attrs:[{tfName:"Tin",name:"tIn",type:"dtype",notSupported:!0},{tfName:"Tout",name:"tOut",type:"dtype",notSupported:!0}]},{tfOpName:"LookupTableImportV2",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"},{start:1,name:"keys",type:"tensor"},{start:2,name:"values",type:"tensor"}],attrs:[{tfName:"Tin",name:"tIn",type:"dtype",notSupported:!0},{tfName:"Tout",name:"tOut",type:"dtype",notSupported:!0}]},{tfOpName:"LookupTableFind",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"},{start:1,name:"keys",type:"tensor"},{start:2,name:"defaultValue",type:"tensor"}],attrs:[{tfName:"Tin",name:"tIn",type:"dtype",notSupported:!0},{tfName:"Tout",name:"tOut",type:"dtype",notSupported:!0}]},{tfOpName:"LookupTableFindV2",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"},{start:1,name:"keys",type:"tensor"},{start:2,name:"defaultValue",type:"tensor"}],attrs:[{tfName:"Tin",name:"tIn",type:"dtype",notSupported:!0},{tfName:"Tout",name:"tOut",type:"dtype",notSupported:!0}]},{tfOpName:"LookupTableSize",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"}]},{tfOpName:"LookupTableSizeV2",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"}]}];var aC={};Gt(aC,{json:()=>SY});var SY=[{tfOpName:"ResizeBilinear",category:"image",inputs:[{start:0,name:"images",type:"tensor"},{start:1,name:"size",type:"number[]"}],attrs:[{tfName:"align_corners",name:"alignCorners",type:"bool"},{tfName:"half_pixel_centers",name:"halfPixelCenters",type:"bool"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"ResizeNearestNeighbor",category:"image",inputs:[{start:0,name:"images",type:"tensor"},{start:1,name:"size",type:"number[]"}],attrs:[{tfName:"align_corners",name:"alignCorners",type:"bool"},{tfName:"half_pixel_centers",name:"halfPixelCenters",type:"bool"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"CropAndResize",category:"image",inputs:[{start:0,name:"image",type:"tensor"},{start:1,name:"boxes",type:"tensor"},{start:2,name:"boxInd",type:"tensor"},{start:3,name:"cropSize",type:"number[]"}],attrs:[{tfName:"method",name:"method",type:"string"},{tfName:"extrapolation_value",name:"extrapolationValue",type:"number"}]},{tfOpName:"ImageProjectiveTransformV3",category:"image",inputs:[{start:0,name:"images",type:"tensor"},{start:1,name:"transforms",type:"tensor"},{start:2,name:"outputShape",type:"number[]"},{start:3,name:"fillValue",type:"number"}],attrs:[{tfName:"interpolation",name:"interpolation",type:"string"},{tfName:"fill_mode",name:"fillMode",type:"string"}]}];var iC={};Gt(iC,{json:()=>vY});var vY=[{tfOpName:"Equal",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"NotEqual",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Greater",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"GreaterEqual",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Less",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"LessEqual",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"LogicalAnd",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"LogicalNot",category:"logical",inputs:[{start:0,name:"a",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"LogicalOr",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Select",category:"logical",inputs:[{start:0,name:"condition",type:"tensor"},{start:1,name:"a",type:"tensor"},{start:2,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"SelectV2",category:"logical",inputs:[{start:0,name:"condition",type:"tensor"},{start:1,name:"a",type:"tensor"},{start:2,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]}];var uC={};Gt(uC,{json:()=>TY});var TY=[{tfOpName:"_FusedMatMul",category:"matrices",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"},{start:2,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"num_args",name:"numArgs",type:"number"},{tfName:"fused_ops",name:"fusedOps",type:"string[]",defaultValue:[]},{tfName:"epsilon",name:"epsilon",type:"number",defaultValue:1e-4},{tfName:"transpose_a",name:"transposeA",type:"bool",defaultValue:!1},{tfName:"transpose_b",name:"transposeB",type:"bool",defaultValue:!1},{tfName:"leakyrelu_alpha",name:"leakyreluAlpha",type:"number",defaultValue:.2},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"MatMul",category:"matrices",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"transpose_a",name:"transposeA",type:"bool",defaultValue:!1},{tfName:"transpose_b",name:"transposeB",type:"bool",defaultValue:!1},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"BatchMatMul",category:"matrices",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"adj_x",name:"transposeA",type:"bool",defaultValue:!1},{tfName:"adj_y",name:"transposeB",type:"bool",defaultValue:!1},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"BatchMatMulV2",category:"matrices",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"adj_x",name:"transposeA",type:"bool",defaultValue:!1},{tfName:"adj_y",name:"transposeB",type:"bool",defaultValue:!1},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Transpose",category:"matrices",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"perm",type:"number[]"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Einsum",category:"matrices",inputs:[{start:0,end:0,name:"tensors",type:"tensors"}],attrs:[{tfName:"equation",name:"equation",type:"string"},{tfName:"N",name:"n",type:"number",defaultValue:2},{tfName:"T",name:"dtype",type:"dtype"}]}];var pC={};Gt(pC,{json:()=>NY});var NY=[{tfOpName:"EuclideanNorm",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool",defaultValue:!1}]},{tfOpName:"FusedBatchNorm",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"scale",type:"tensor"},{start:2,name:"offset",type:"tensor"},{start:3,name:"mean",type:"tensor"},{start:4,name:"variance",type:"tensor"}],attrs:[{tfName:"epsilon",name:"epsilon",type:"number",defaultValue:.001},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0}]},{tfOpName:"FusedBatchNormV2",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"scale",type:"tensor"},{start:2,name:"offset",type:"tensor"},{start:3,name:"mean",type:"tensor"},{start:4,name:"variance",type:"tensor"}],attrs:[{tfName:"epsilon",name:"epsilon",type:"number",defaultValue:.001},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0}]},{tfOpName:"FusedBatchNormV3",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"scale",type:"tensor"},{start:2,name:"offset",type:"tensor"},{start:3,name:"mean",type:"tensor"},{start:4,name:"variance",type:"tensor"}],attrs:[{tfName:"epsilon",name:"epsilon",type:"number",defaultValue:.001},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0}]},{tfOpName:"LRN",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"depth_radius",name:"radius",type:"number",defaultValue:5},{tfName:"bias",name:"bias",type:"number",defaultValue:1},{tfName:"alpha",name:"alpha",type:"number",defaultValue:1},{tfName:"beta",name:"beta",type:"number",defaultValue:.5}]},{tfOpName:"Softmax",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"LogSoftmax",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"SparseToDense",category:"normalization",inputs:[{start:0,name:"sparseIndices",type:"tensor"},{start:1,name:"outputShape",type:"number[]"},{start:2,name:"sparseValues",type:"tensor"},{start:3,name:"defaultValue",type:"tensor"}],attrs:[{tfName:"validate_indices",name:"validateIndices",type:"bool",defaultValue:!0,notSupported:!0}]}];var cC={};Gt(cC,{json:()=>kY});var kY=[{tfOpName:"Bincount",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"size",type:"number"},{start:2,name:"weights",type:"tensor"}]},{tfOpName:"DenseBincount",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"size",type:"number"},{start:2,name:"weights",type:"tensor"}],attrs:[{tfName:"binary_output",name:"binaryOutput",type:"bool"}]},{tfOpName:"Max",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"Mean",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"Min",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"Sum",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"All",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"Any",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"ArgMax",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}]},{tfOpName:"ArgMin",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}]},{tfOpName:"Prod",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"Cumprod",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}],attrs:[{tfName:"exclusive",name:"exclusive",type:"bool"},{tfName:"reverse",name:"reverse",type:"bool"}]},{tfOpName:"Cumsum",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}],attrs:[{tfName:"exclusive",name:"exclusive",type:"bool"},{tfName:"reverse",name:"reverse",type:"bool"}]}];var lC={};Gt(lC,{json:()=>_Y});var _Y=[{tfOpName:"ConcatV2",category:"slice_join",inputs:[{start:0,end:-1,name:"tensors",type:"tensors"},{start:-1,name:"axis",type:"number"}],attrs:[{tfName:"N",name:"n",type:"number",defaultValue:2}]},{tfOpName:"Concat",category:"slice_join",inputs:[{start:1,end:0,name:"tensors",type:"tensors"},{start:0,name:"axis",type:"number"}],attrs:[{tfName:"N",name:"n",type:"number",defaultValue:2}]},{tfOpName:"GatherV2",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"indices",type:"tensor"},{start:2,name:"axis",type:"number",defaultValue:0}],attrs:[{tfName:"batch_dims",name:"batchDims",type:"number",defaultValue:0}]},{tfOpName:"Gather",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"indices",type:"tensor"}],attrs:[{tfName:"validate_indices",name:"validateIndices",type:"bool",notSupported:!0}]},{tfOpName:"Reverse",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"dims",type:"bool[]"}]},{tfOpName:"ReverseV2",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}]},{tfOpName:"Slice",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"begin",type:"number[]"},{start:2,name:"size",type:"number[]"}]},{tfOpName:"StridedSlice",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"begin",type:"number[]"},{start:2,name:"end",type:"number[]"},{start:3,name:"strides",type:"number[]"}],attrs:[{tfName:"begin_mask",name:"beginMask",type:"number",defaultValue:0},{tfName:"end_mask",name:"endMask",type:"number",defaultValue:0},{tfName:"new_axis_mask",name:"newAxisMask",type:"number",defaultValue:0},{tfName:"ellipsis_mask",name:"ellipsisMask",type:"number",defaultValue:0},{tfName:"shrink_axis_mask",name:"shrinkAxisMask",type:"number",defaultValue:0}]},{tfOpName:"Pack",category:"slice_join",inputs:[{start:0,end:0,name:"tensors",type:"tensors"}],attrs:[{tfName:"axis",name:"axis",type:"number",defaultValue:0}]},{tfOpName:"Unpack",category:"slice_join",inputs:[{start:0,name:"tensor",type:"tensor"}],attrs:[{tfName:"axis",name:"axis",type:"number",defaultValue:0},{tfName:"num",name:"num",type:"number",defaultValue:0,notSupported:!0}]},{tfOpName:"Tile",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"reps",type:"number[]"}]},{tfOpName:"Split",category:"slice_join",inputs:[{start:0,name:"axis",type:"number",defaultValue:0},{start:1,name:"x",type:"tensor"}],attrs:[{tfName:"num_split",name:"numOrSizeSplits",type:"number",defaultValue:1}]},{tfOpName:"SplitV",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"numOrSizeSplits",type:"number[]"},{start:2,name:"axis",type:"number",defaultValue:0}]},{tfOpName:"ScatterNd",category:"slice_join",inputs:[{start:0,name:"indices",type:"tensor"},{start:1,name:"values",type:"tensor"},{start:2,name:"shape",type:"number[]"}]},{tfOpName:"GatherNd",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"indices",type:"tensor"}]},{tfOpName:"SparseToDense",category:"slice_join",inputs:[{start:0,name:"sparseIndices",type:"tensor"},{start:1,name:"outputShape",type:"number[]"},{start:2,name:"sparseValues",type:"tensor"},{start:3,name:"defaultValue",type:"tensor"}],attrs:[{tfName:"validate_indices",name:"validateIndices",type:"bool",defaultValue:!1,notSupported:!0}]}];var mC={};Gt(mC,{json:()=>EY});var EY=[{tfOpName:"SparseFillEmptyRows",category:"sparse",inputs:[{start:0,name:"indices",type:"tensor"},{start:1,name:"values",type:"tensor"},{start:2,name:"denseShape",type:"tensor"},{start:3,name:"defaultValue",type:"tensor"}]},{tfOpName:"SparseReshape",category:"sparse",inputs:[{start:0,name:"inputIndices",type:"tensor"},{start:1,name:"inputShape",type:"tensor"},{start:2,name:"newShape",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"SparseSegmentMean",category:"sparse",inputs:[{start:0,name:"data",type:"tensor"},{start:1,name:"indices",type:"tensor"},{start:2,name:"segmentIds",type:"tensor"}]},{tfOpName:"SparseSegmentSum",category:"sparse",inputs:[{start:0,name:"data",type:"tensor"},{start:1,name:"indices",type:"tensor"},{start:2,name:"segmentIds",type:"tensor"}]}];var fC={};Gt(fC,{json:()=>$Y});var $Y=[{tfOpName:"FFT",category:"spectral",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"IFFT",category:"spectral",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"RFFT",category:"spectral",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"fft_length",type:"number",notSupported:!0}]},{tfOpName:"IRFFT",category:"spectral",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"fft_length",type:"number",notSupported:!0}]}];var dC={};Gt(dC,{json:()=>AY});var AY=[{tfOpName:"StringNGrams",category:"string",inputs:[{start:0,name:"data",type:"tensor"},{start:1,name:"dataSplits",type:"tensor"}],attrs:[{tfName:"separator",name:"separator",type:"string"},{tfName:"ngram_widths",name:"nGramWidths",type:"number[]"},{tfName:"left_pad",name:"leftPad",type:"string"},{tfName:"right_pad",name:"rightPad",type:"string"},{tfName:"pad_width",name:"padWidth",type:"number"},{tfName:"preserve_short_sequences",name:"preserveShortSequences",type:"bool"}],outputs:["ngrams","ngrams_splits"]},{tfOpName:"StringSplit",category:"string",inputs:[{start:0,name:"input",type:"tensor"},{start:1,name:"delimiter",type:"tensor"}],attrs:[{tfName:"skip_empty",name:"skipEmpty",type:"bool"}],outputs:["indices","values","shape"]},{tfOpName:"StringToHashBucketFast",category:"string",inputs:[{start:0,name:"input",type:"tensor"}],attrs:[{tfName:"num_buckets",name:"numBuckets",type:"number"}]}];var hC={};Gt(hC,{json:()=>RY});var RY=[{tfOpName:"Cast",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"SrcT",name:"sdtype",type:"dtype",notSupported:!0},{tfName:"DstT",name:"dtype",type:"dtype"}]},{tfOpName:"ExpandDims",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}]},{tfOpName:"MirrorPad",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"padding",type:"number[]"}],attrs:[{tfName:"mode",name:"mode",type:"string"}]},{tfOpName:"Pad",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"padding",type:"number[]"}],attrs:[{tfName:"constant_value",name:"constantValue",type:"number",defaultValue:0}]},{tfOpName:"PadV2",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"padding",type:"number[]"},{start:2,name:"constantValue",type:"number",defaultValue:0}]},{tfOpName:"Reshape",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"shape",type:"number[]"}]},{tfOpName:"Squeeze",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"axis",tfDeprecatedName:"squeeze_dims",name:"axis",type:"number[]"}]},{tfOpName:"SpaceToBatchND",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"blockShape",type:"number[]"},{start:2,name:"paddings",type:"number[]"}]},{tfOpName:"BatchToSpaceND",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"blockShape",type:"number[]"},{start:2,name:"crops",type:"number[]"}]},{tfOpName:"DepthToSpace",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"block_size",name:"blockSize",type:"number"},{tfName:"data_format",name:"dataFormat",type:"string"}]},{tfOpName:"BroadcastTo",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"shape",type:"number[]"}],attrs:[]},{tfOpName:"BroadcastArgs",category:"transformation",inputs:[{start:0,name:"s0",type:"tensor"},{start:1,name:"s1",type:"tensor"}],attrs:[]}];var vm=class{static get Instance(){return this._instance||(this._instance=new this)}constructor(){let t=[QI,ZI,JI,tC,eC,rC,oC,nC,sC,aC,iC,uC,pC,cC,lC,mC,fC,dC,hC],e=[].concat(...t.map(o=>o.json));this.opMappers=e.reduce((o,n)=>(o[n.tfOpName]=n,o),{})}transformGraph(t,e={}){let o=t.node,n=[],s=[],a=[],i=o.reduce((h,g)=>(h[g.name]=this.mapNode(g),g.op.startsWith("Placeholder")?n.push(h[g.name]):g.op==="Const"?s.push(h[g.name]):(g.input==null||g.input.length===0)&&a.push(h[g.name]),h),{}),p=[],u=[],c={},l={};e!=null&&(c=this.mapSignatureEntries(e.inputs),l=this.mapSignatureEntries(e.outputs));let m=Object.keys(i);m.forEach(h=>{let g=i[h];g.inputNames.forEach((x,b)=>{let[w,,I]=fo(x),N=i[w];if(N.outputs!=null){let E=N.outputs.indexOf(I);if(E!==-1){let $=`${w}:${E}`;g.inputNames[b]=$}}g.inputs.push(N),N.children.push(g)})}),Object.keys(l).length===0?m.forEach(h=>{let g=i[h];g.children.length===0&&u.push(g)}):Object.keys(l).forEach(h=>{let[g]=fo(h),x=i[g];x!=null&&(x.signatureKey=l[h],u.push(x))}),Object.keys(c).length>0?Object.keys(c).forEach(h=>{let[g]=fo(h),x=i[g];x&&(x.signatureKey=c[h],p.push(x))}):p=n;let f={};t.library!=null&&t.library.function!=null&&(f=t.library.function.reduce((h,g)=>(h[g.signature.name]=this.mapFunction(g),h),{}));let d={nodes:i,inputs:p,outputs:u,weights:s,placeholders:n,signature:e,functions:f};return a.length>0&&(d.initNodes=a),d}mapSignatureEntries(t){return Object.keys(t||{}).reduce((e,o)=>(e[t[o].name]=o,e),{})}mapNode(t){let e=ig(t.op)||this.opMappers[t.op]||{};t.attr==null&&(t.attr={});let o={name:t.name,op:t.op,category:e.category,inputNames:(t.input||[]).map(n=>n.startsWith("^")?n.slice(1):n),inputs:[],children:[],inputParams:{},attrParams:{},rawAttrs:t.attr,outputs:e.outputs};return e.inputs!=null&&(o.inputParams=e.inputs.reduce((n,s)=>(n[s.name]={type:s.type,inputIndexStart:s.start,inputIndexEnd:s.end},n),{})),e.attrs!=null&&(o.attrParams=e.attrs.reduce((n,s)=>{let a=s.type,i;switch(s.type){case"string":i=pg(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=pg(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"string[]":i=gg(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=gg(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"number":i=lg(t.attr,s.tfName,s.defaultValue||0),i===void 0&&s.tfDeprecatedName&&(i=lg(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"number[]":i=hg(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=hg(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"bool":i=cg(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=cg(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"bool[]":i=yg(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=yg(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"shape":i=dg(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=dg(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"shape[]":i=xg(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=xg(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"dtype":i=mg(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=mg(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"dtype[]":i=fg(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=fg(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"func":i=GF(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=GF(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"tensor":case"tensors":break;default:throw new Error(`Unsupported param type: ${s.type} for op: ${t.op}`)}return n[s.name]={value:i,type:a},n},{})),o}mapFunction(t){let e=t.nodeDef,o=[],n=[],s={};e!=null&&(s=e.reduce((l,m)=>(l[m.name]=this.mapNode(m),m.op==="Const"&&n.push(l[m.name]),l),{}));let a=[],i=[];t.signature.inputArg.forEach(l=>{let[m]=fo(l.name),f={name:m,op:"Placeholder",inputs:[],inputNames:[],category:"graph",inputParams:{},attrParams:{dtype:{value:gC(l.type),type:"dtype"}},children:[]};f.signatureKey=l.name,a.push(f),s[m]=f}),Object.keys(s).forEach(l=>{let m=s[l];m.inputNames.forEach((f,d)=>{let[h,,g]=fo(f),x=s[h];if(x.outputs!=null){let b=x.outputs.indexOf(g);if(b!==-1){let w=`${h}:${b}`;m.inputNames[d]=w}}m.inputs.push(x),x.children.push(m)})});let u=t.ret;t.signature.outputArg.forEach(l=>{let[m,f]=fo(u[l.name]),d=s[m];d!=null&&(d.defaultOutput=f,i.push(d))});let c=this.mapArgsToSignature(t);return{nodes:s,inputs:a,outputs:i,weights:n,placeholders:o,signature:c}}mapArgsToSignature(t){return{methodName:t.signature.name,inputs:t.signature.inputArg.reduce((e,o)=>(e[o.name]=this.mapArgToTensorInfo(o),e),{}),outputs:t.signature.outputArg.reduce((e,o)=>(e[o.name]=this.mapArgToTensorInfo(o,t.ret),e),{})}}mapArgToTensorInfo(t,e){let o=t.name;return e!=null&&(o=e[o]),{name:o,dtype:t.type}}};function DY(r){let t=P().global;if(typeof t.atob<"u")return t.atob(r);if(typeof Buffer<"u")return new Buffer(r,"base64").toString();throw new Error("Unable to decode base64 in this environment. Missing built-in atob() or Buffer()")}function UF(r,t){let e=Array.isArray(r)?String.fromCharCode.apply(null,r):DY(r);return t?e:e.toLowerCase()}function pg(r,t,e,o=!1){let n=r[t];return n!=null?UF(n.s,o):e}function cg(r,t,e){let o=r[t];return o?o.b:e}function lg(r,t,e){let o=r[t]||{},n=o.i!=null?o.i:o.f!=null?o.f:e;return typeof n=="number"?n:parseInt(n,10)}function gC(r){switch(typeof r=="string"&&(r=Kr[r]),r){case Kr.DT_FLOAT:case Kr.DT_HALF:return"float32";case Kr.DT_INT32:case Kr.DT_INT64:case Kr.DT_INT8:case Kr.DT_UINT8:return"int32";case Kr.DT_BOOL:return"bool";case Kr.DT_DOUBLE:return"float32";case Kr.DT_STRING:return"string";default:return null}}function GF(r,t,e){let o=r[t];return o&&o.func?o.func.name:e}function mg(r,t,e){let o=r[t];return o&&o.type?gC(o.type):e}function fg(r,t,e){let o=r[t];return o&&o.list&&o.list.type?o.list.type.map(n=>gC(n)):e}function HF(r){if(!r.unknownRank)return r.dim!=null?r.dim.map(t=>typeof t.size=="number"?t.size:parseInt(t.size,10)):[]}function dg(r,t,e){let o=r[t];return o&&o.shape?HF(o.shape):e}function hg(r,t,e){let o=r[t];return o?((o.list.f&&o.list.f.length?o.list.f:o.list.i)||[]).map(n=>typeof n=="number"?n:parseInt(n,10)):e}function gg(r,t,e,o=!1){let n=r[t];return n&&n.list&&n.list.s?n.list.s.map(s=>UF(s,o)):e}function xg(r,t,e){let o=r[t];return o&&o.list&&o.list.shape?o.list.shape.map(n=>HF(n)):e}function yg(r,t,e){let o=r[t];return o&&o.list&&o.list.b?o.list.b:e}var bg=class{constructor(t,e,o){this.node=t,this.tensorMap=e,this.context=o,this.inputs=[],this.attrs={},this.inputs=t.inputNames.map(n=>this.getInput(n)),t.rawAttrs!=null&&(this.attrs=Object.keys(t.rawAttrs).reduce((n,s)=>(n[s]=this.getAttr(s),n),{}))}getInput(t){return Fe(t,this.tensorMap,this.context)}getAttr(t,e){let o=this.node.rawAttrs[t];if(o.tensor!=null)return Fe(t,this.tensorMap,this.context);if(o.i!=null||o.f!=null)return lg(this.node.rawAttrs,t,e);if(o.s!=null)return pg(this.node.rawAttrs,t,e);if(o.b!=null)return cg(this.node.rawAttrs,t,e);if(o.shape!=null)return dg(this.node.rawAttrs,t,e);if(o.type!=null)return mg(this.node.rawAttrs,t,e);if(o.list!=null){if(o.list.i!=null||o.list.f!=null)return hg(this.node.rawAttrs,t,e);if(o.list.s!=null)return gg(this.node.rawAttrs,t,e);if(o.list.shape!=null)return xg(this.node.rawAttrs,t,e);if(o.list.b!=null)return yg(this.node.rawAttrs,t,e);if(o.list.type!=null)return fg(this.node.rawAttrs,t,e)}return e}};var Zt={};Gt(Zt,{OP_SCOPE_SUFFIX:()=>hf,abs:()=>ke,acos:()=>Wc,acosh:()=>zc,add:()=>lt,addN:()=>Py,all:()=>Gc,any:()=>Uc,argMax:()=>Hc,argMin:()=>qc,asin:()=>Kc,asinh:()=>jc,atan:()=>Xc,atan2:()=>Yc,atanh:()=>Qc,avgPool:()=>eu,avgPool3d:()=>Vy,basicLSTMCell:()=>Wy,batchNorm:()=>_o,batchNorm2d:()=>zy,batchNorm3d:()=>Gy,batchNorm4d:()=>Uy,batchToSpaceND:()=>ru,bincount:()=>Zc,booleanMaskAsync:()=>Z0,broadcastArgs:()=>Hy,broadcastTo:()=>Eo,buffer:()=>pt,cast:()=>Ct,ceil:()=>Jc,clipByValue:()=>tl,clone:()=>dr,complex:()=>ir,concat:()=>oe,concat1d:()=>el,concat2d:()=>qy,concat3d:()=>Ky,concat4d:()=>jy,conv1d:()=>rl,conv2d:()=>Ao,conv2dTranspose:()=>ol,conv3d:()=>Xy,conv3dTranspose:()=>Yy,cos:()=>nl,cosh:()=>sl,cosineWindow:()=>Ep,cumprod:()=>al,cumsum:()=>il,denseBincount:()=>Qy,depthToSpace:()=>ul,depthwiseConv2d:()=>na,diag:()=>Zy,dilation2d:()=>pl,div:()=>Ot,divNoNan:()=>cl,dot:()=>ll,dropout:()=>aS,einsum:()=>Jy,elu:()=>su,enclosingPowerOfTwo:()=>_f,equal:()=>nu,erf:()=>ml,euclideanNorm:()=>fl,exp:()=>gr,expandDims:()=>Nr,expm1:()=>dl,eye:()=>hl,fft:()=>pa,fill:()=>$o,floor:()=>au,floorDiv:()=>ou,fused:()=>Ef,gather:()=>iu,gatherND:()=>nS,greater:()=>es,greaterEqual:()=>uu,ifft:()=>ss,imag:()=>aa,image:()=>YS,inTopKAsync:()=>iS,irfft:()=>Tu,isFinite:()=>gl,isInf:()=>xl,isNaN:()=>yl,leakyRelu:()=>pu,less:()=>bl,lessEqual:()=>ia,linalg:()=>QS,linspace:()=>eb,localResponseNormalization:()=>wl,log:()=>eo,log1p:()=>cu,logSigmoid:()=>Il,logSoftmax:()=>Cl,logSumExp:()=>mu,logicalAnd:()=>rs,logicalNot:()=>fu,logicalOr:()=>du,logicalXor:()=>Sl,losses:()=>ZS,lowerBound:()=>rb,matMul:()=>Lt,max:()=>Vr,maxPool:()=>hu,maxPool3d:()=>ob,maxPoolWithArgmax:()=>nb,maximum:()=>gu,mean:()=>os,meshgrid:()=>sb,min:()=>Ya,minimum:()=>xu,mirrorPad:()=>vl,mod:()=>Tl,moments:()=>ab,movingAverage:()=>J0,mul:()=>et,multiRNNCell:()=>ib,multinomial:()=>ub,neg:()=>Be,norm:()=>ts,notEqual:()=>yu,oneHot:()=>Qa,ones:()=>Do,onesLike:()=>Nl,op:()=>T,outerProduct:()=>pb,pad:()=>Wr,pad1d:()=>cb,pad2d:()=>lb,pad3d:()=>mb,pad4d:()=>fb,pool:()=>kl,pow:()=>to,prelu:()=>wu,print:()=>_l,prod:()=>El,raggedGather:()=>db,raggedTensorToTensor:()=>hb,rand:()=>gb,randomGamma:()=>_b,randomNormal:()=>$l,randomStandardNormal:()=>Eb,randomUniform:()=>Al,range:()=>ua,real:()=>ns,reciprocal:()=>Rl,relu:()=>Fo,relu6:()=>Su,reshape:()=>B,reverse:()=>pr,reverse1d:()=>$b,reverse2d:()=>Ab,reverse3d:()=>Rb,reverse4d:()=>Db,rfft:()=>ca,round:()=>vu,rsqrt:()=>Dl,scalar:()=>dt,scatterND:()=>eS,searchSorted:()=>kp,selu:()=>Fl,separableConv2d:()=>Ol,setdiff1dAsync:()=>Fb,sigmoid:()=>Br,sign:()=>Pl,signal:()=>Mf,sin:()=>Ml,sinh:()=>Ll,slice:()=>$t,slice1d:()=>Ob,slice2d:()=>Pb,slice3d:()=>Mb,slice4d:()=>Lb,softmax:()=>Bl,softplus:()=>lu,spaceToBatchND:()=>bu,sparse:()=>JS,sparseToDense:()=>oS,spectral:()=>XS,split:()=>ro,sqrt:()=>je,square:()=>_e,squaredDifference:()=>Nu,squeeze:()=>la,stack:()=>Ve,step:()=>ku,stridedSlice:()=>Vl,string:()=>tv,sub:()=>ht,sum:()=>Wt,tan:()=>Wl,tanh:()=>Xa,tensor:()=>We,tensor1d:()=>Xe,tensor2d:()=>ma,tensor3d:()=>zl,tensor4d:()=>Bb,tensor5d:()=>Vb,tensor6d:()=>Wb,tile:()=>Ro,topk:()=>Gl,transpose:()=>fa,truncatedNormal:()=>zb,unique:()=>Ul,unsortedSegmentSum:()=>Hl,unstack:()=>cr,upperBound:()=>Gb,variable:()=>Ub,where:()=>Tr,whereAsync:()=>ql,zeros:()=>xr,zerosLike:()=>Ce});var qF=(r,t,e,o=Zt)=>{switch(r.op){case"BiasAdd":case"AddV2":case"Add":return[o.add(C("a",r,t,e),C("b",r,t,e))];case"AddN":return[o.addN(C("tensors",r,t,e))];case"FloorMod":case"Mod":return[o.mod(C("a",r,t,e),C("b",r,t,e))];case"Mul":return[o.mul(C("a",r,t,e),C("b",r,t,e))];case"RealDiv":case"Div":return[o.div(C("a",r,t,e),C("b",r,t,e))];case"DivNoNan":return[o.divNoNan(C("a",r,t,e),C("b",r,t,e))];case"FloorDiv":return[o.floorDiv(C("a",r,t,e),C("b",r,t,e))];case"Sub":return[o.sub(C("a",r,t,e),C("b",r,t,e))];case"Minimum":return[o.minimum(C("a",r,t,e),C("b",r,t,e))];case"Maximum":return[o.maximum(C("a",r,t,e),C("b",r,t,e))];case"Pow":return[o.pow(C("a",r,t,e),C("b",r,t,e))];case"SquaredDifference":return[o.squaredDifference(C("a",r,t,e),C("b",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var KF=(r,t,e,o=Zt)=>{switch(r.op){case"Abs":case"ComplexAbs":return[o.abs(C("x",r,t,e))];case"Acos":return[o.acos(C("x",r,t,e))];case"Acosh":return[o.acosh(C("x",r,t,e))];case"Asin":return[o.asin(C("x",r,t,e))];case"Asinh":return[o.asinh(C("x",r,t,e))];case"Atan":return[o.atan(C("x",r,t,e))];case"Atan2":return[o.atan2(C("x",r,t,e),C("y",r,t,e))];case"Atanh":return[o.atanh(C("x",r,t,e))];case"Ceil":return[o.ceil(C("x",r,t,e))];case"Complex":return[o.complex(C("real",r,t,e),C("imag",r,t,e))];case"Cos":return[o.cos(C("x",r,t,e))];case"Cosh":return[o.cosh(C("x",r,t,e))];case"Elu":return[o.elu(C("x",r,t,e))];case"Erf":return[o.erf(C("x",r,t,e))];case"Exp":return[o.exp(C("x",r,t,e))];case"Expm1":return[o.expm1(C("x",r,t,e))];case"Floor":return[o.floor(C("x",r,t,e))];case"Log":return[o.log(C("x",r,t,e))];case"Log1p":return[o.log1p(C("x",r,t,e))];case"Imag":return[o.imag(C("x",r,t,e))];case"Neg":return[o.neg(C("x",r,t,e))];case"Reciprocal":return[o.reciprocal(C("x",r,t,e))];case"Real":return[o.real(C("x",r,t,e))];case"Relu":return[o.relu(C("x",r,t,e))];case"Round":return[o.round(C("x",r,t,e))];case"Selu":return[o.selu(C("x",r,t,e))];case"Sigmoid":return[o.sigmoid(C("x",r,t,e))];case"Sin":return[o.sin(C("x",r,t,e))];case"Sign":return[o.sign(C("x",r,t,e))];case"Sinh":return[o.sinh(C("x",r,t,e))];case"Softplus":return[o.softplus(C("x",r,t,e))];case"Sqrt":return[o.sqrt(C("x",r,t,e))];case"Square":return[o.square(C("x",r,t,e))];case"Tanh":return[o.tanh(C("x",r,t,e))];case"Tan":return[o.tan(C("x",r,t,e))];case"ClipByValue":return[o.clipByValue(C("x",r,t,e),C("clipValueMin",r,t,e),C("clipValueMax",r,t,e))];case"Relu6":return[o.relu6(C("x",r,t,e))];case"Rsqrt":return[o.rsqrt(Fe(r.inputNames[0],t,e))];case"Prod":return[o.prod(C("x",r,t,e),C("axes",r,t,e))];case"LeakyRelu":return[o.leakyRelu(C("x",r,t,e),C("alpha",r,t,e))];case"Prelu":return[o.prelu(C("x",r,t,e),C("alpha",r,t,e))];case"IsNan":return[o.isNaN(Fe(r.inputNames[0],t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};function Ar(r,t,e=""){if(!(typeof r=="number"||typeof t=="number")){y.assert(r.length===t.length,()=>e+` Shapes ${r} and ${t} must match`);for(let o=0;o<r.length;o++){let n=r[o],s=t[o];y.assert(n<0||s<0||n===s,()=>e+` Shapes ${r} and ${t} must match`)}}}function jF(r){return!(typeof r=="number"||r.some(t=>t<0))}function uc(r,t,e){let o=wg(r,e),n=!jF(o);if(n&&t.length===0)throw new Error(`Tried to calculate elements of an empty list with non-fully-defined elementShape: ${o}`);if(n&&t.forEach(s=>{o=wg(s.shape,o)}),!jF(o))throw new Error(`Non-fully-defined elementShape: ${o}`);return o}function wg(r,t){if(typeof r=="number")return t;if(typeof t=="number")return r;if(r.length!==t.length)throw new Error(`Incompatible ranks during merge: ${r} vs. ${t}`);let e=[];for(let o=0;o<r.length;++o){let n=r[o],s=t[o];if(n>=0&&s>=0&&n!==s)throw new Error(`Incompatible shape during merge: ${r} vs. ${t}`);e[o]=n>=0?n:s}return e}var Ig=class{constructor(t,e,o,n,s,a,i){this.name=t,this.dtype=e,this.maxSize=o,this.elementShape=n,this.identicalElementShapes=s,this.dynamicSize=a,this.clearAfterRead=i,this.tensors=[],this.closed_=!1,this.idTensor=dt(0),kr(this.idTensor)}get id(){return this.idTensor.id}get closed(){return this.closed_}clearAndClose(t){this.tensors.forEach(e=>{(t==null||!t.has(e.tensor.id))&&e.tensor.dispose()}),this.tensors=[],this.closed_=!0,this.idTensor.dispose()}size(){return this.tensors.length}read(t){if(this.closed_)throw new Error(`TensorArray ${this.name} has already been closed.`);if(t<0||t>=this.size())throw new Error(`Tried to read from index ${t}, but array size is: ${this.size()}`);let e=this.tensors[t];if(e.cleared)throw new Error(`TensorArray ${this.name}: Could not read index ${t} twice because it was cleared after a previous read (perhaps try setting clear_after_read = false?).`);return this.clearAfterRead&&(e.cleared=!0),e.read=!0,e.tensor}readMany(t){return t.map(e=>this.read(e))}write(t,e){if(this.closed_)throw new Error(`TensorArray ${this.name} has already been closed.`);if(t<0||!this.dynamicSize&&t>=this.maxSize)throw new Error(`Tried to write to index ${t}, but array is not resizeable and size is: ${this.maxSize}`);let o=this.tensors[t]||{};if(e.dtype!==this.dtype)throw new Error(`TensorArray ${this.name}: Could not write to TensorArray index ${t},
          because the value dtype is ${e.dtype}, but TensorArray dtype is ${this.dtype}.`);if(this.size()===0&&(this.elementShape==null||this.elementShape.length===0)&&(this.elementShape=e.shape),Ar(this.elementShape,e.shape,`TensorArray ${this.name}: Could not write to TensorArray index ${t}.`),o.read)throw new Error(`TensorArray ${this.name}: Could not write to TensorArray index ${t}, because it has already been read.`);if(o.written)throw new Error(`TensorArray ${this.name}: Could not write to TensorArray index ${t}, because it has already been written.`);o.tensor=e,kr(e),o.written=!0,this.tensors[t]=o}writeMany(t,e){if(t.length!==e.length)throw new Error(`TensorArray ${this.name}: could not write multiple tensors,because the index size: ${t.length} is not the same as tensors size: ${e.length}.`);t.forEach((o,n)=>this.write(o,e[n]))}gather(t,e){if(e&&e!==this.dtype)throw new Error(`TensorArray dtype is ${this.dtype} but gather requested dtype ${e}`);if(t)t=t.slice(0,this.size());else{t=[];for(let n=0;n<this.size();n++)t.push(n)}if(t.length===0)return We([],[0].concat(this.elementShape));let o=this.readMany(t);return Ar(this.elementShape,o[0].shape,"TensorArray shape mismatch: "),Ve(o,0)}concat(t){if(t&&t!==this.dtype)throw new Error(`TensorArray dtype is ${this.dtype} but concat requested dtype ${t}`);if(this.size()===0)return We([],[0].concat(this.elementShape));let e=[];for(let n=0;n<this.size();n++)e.push(n);let o=this.readMany(e);return Ar(this.elementShape,o[0].shape,`TensorArray shape mismatch: tensor array shape (${this.elementShape}) vs first tensor shape (${o[0].shape})`),oe(o,0)}scatter(t,e){if(e.dtype!==this.dtype)throw new Error(`TensorArray dtype is ${this.dtype} but tensor has dtype ${e.dtype}`);if(t.length!==e.shape[0])throw new Error(`Expected len(indices) == tensor.shape[0], but saw: ${t.length} vs. ${e.shape[0]}`);let o=Math.max(...t);if(!this.dynamicSize&&o>=this.maxSize)throw new Error(`Max index must be < array size (${o}  vs. ${this.maxSize})`);this.writeMany(t,cr(e,0))}split(t,e){if(e.dtype!==this.dtype)throw new Error(`TensorArray dtype is ${this.dtype} but tensor has dtype ${e.dtype}`);let o=0,n=t.map(p=>(o+=p,o));if(o!==e.shape[0])throw new Error(`Expected sum of lengths to be equal to
          tensor.shape[0], but sum of lengths is
        ${o}, and tensor's shape is: ${e.shape}`);if(!this.dynamicSize&&t.length!==this.maxSize)throw new Error(`TensorArray's size is not equal to the size of lengths (${this.maxSize} vs. ${t.length}), and the TensorArray is not marked as dynamically resizeable`);let s=o===0?0:e.size/o,a=[];St(()=>{e=B(e,[1,o,s]);for(let p=0;p<t.length;++p){let c=[0,p===0?0:n[p-1],0],l=[1,t[p],s];a[p]=B($t(e,c,l),this.elementShape)}return a});let i=[];for(let p=0;p<t.length;p++)i[p]=p;this.writeMany(i,a)}};var pc=class r{constructor(t,e,o,n=-1){this.tensors=t,this.elementShape=e,this.elementDtype=o,t?.forEach(s=>{if(o!==s.dtype)throw new Error(`Invalid data types; op elements ${o}, but list elements ${s.dtype}`);Ar(e,s.shape,"TensorList shape mismatch: "),kr(s)}),this.idTensor=dt(0),this.maxNumElements=n,kr(this.idTensor)}get id(){return this.idTensor.id}copy(){return new r([...this.tensors],this.elementShape,this.elementDtype)}clearAndClose(t){this.tensors.forEach(e=>{(t==null||!t.has(e.id))&&e.dispose()}),this.tensors.length=0,this.idTensor.dispose()}size(){return this.tensors.length}stack(t,e,o=-1){if(e!==this.elementDtype)throw new Error(`Invalid data types; op elements ${e}, but list elements ${this.elementDtype}`);if(o!==-1&&this.tensors.length!==o)throw new Error(`Operation expected a list with ${o} elements but got a list with ${this.tensors.length} elements.`);Ar(t,this.elementShape,"TensorList shape mismatch: ");let n=uc(this.elementShape,this.tensors,t);return St(()=>{let s=this.tensors.map(a=>B(a,n));return Ve(s,0)})}popBack(t,e){if(e!==this.elementDtype)throw new Error(`Invalid data types; op elements ${e}, but list elements ${this.elementDtype}`);if(this.size()===0)throw new Error("Trying to pop from an empty list.");let o=uc(this.elementShape,this.tensors,t),n=this.tensors.pop();return n.kept=!1,Ar(n.shape,t,"TensorList shape mismatch: "),B(n,o)}pushBack(t){if(t.dtype!==this.elementDtype)throw new Error(`Invalid data types; op elements ${t.dtype}, but list elements ${this.elementDtype}`);if(Ar(t.shape,this.elementShape,"TensorList shape mismatch: "),this.maxNumElements===this.size())throw new Error("Trying to push element into a full list.");kr(t),this.tensors.push(t)}resize(t){if(t<0)throw new Error(`TensorListResize expects size to be non-negative. Got: ${t}`);if(this.maxNumElements!==-1&&t>this.maxNumElements)throw new Error(`TensorListResize input size ${t} is greater maxNumElement ${this.maxNumElements}.`);let e=new r([],this.elementShape,this.elementDtype,this.maxNumElements);e.tensors.length=t;for(let o=0;o<Math.min(this.tensors.length,t);++o)e.tensors[o]=this.tensors[o];return e}getItem(t,e,o){if(o!==this.elementDtype)throw new Error(`Invalid data types; op elements ${o}, but list elements ${this.elementDtype}`);if(t<0||t>this.tensors.length)throw new Error(`Trying to access element ${t} in a list with ${this.tensors.length} elements.`);if(this.tensors[t]==null)throw new Error(`element at index ${t} is null.`);Ar(this.tensors[t].shape,e,"TensorList shape mismatch: ");let n=uc(this.elementShape,this.tensors,e);return B(this.tensors[t],n)}setItem(t,e){if(e.dtype!==this.elementDtype)throw new Error(`Invalid data types; op elements ${e.dtype}, but list elements ${this.elementDtype}`);if(t<0||this.maxNumElements!==-1&&t>=this.maxNumElements)throw new Error(`Trying to set element ${t} in a list with max ${this.maxNumElements} elements.`);Ar(this.elementShape,e.shape,"TensorList shape mismatch: "),kr(e),this.tensors[t]!=null&&(this.tensors[t].kept=!1),this.tensors[t]=e}gather(t,e,o){if(e!==this.elementDtype)throw new Error(`Invalid data types; op elements ${e}, but list elements ${this.elementDtype}`);Ar(this.elementShape,o,"TensorList shape mismatch: "),t=t.slice(0,this.size());let n=uc(this.elementShape,this.tensors,o);return t.length===0?We([],[0].concat(n)):St(()=>{let s=t.map(a=>B(this.tensors[a],n));return Ve(s,0)})}concat(t,e){if(t&&t!==this.elementDtype)throw new Error(`TensorList dtype is ${this.elementDtype} but concat requested dtype ${t}`);Ar(this.elementShape,e,"TensorList shape mismatch: ");let o=uc(this.elementShape,this.tensors,e);return this.size()===0?We([],[0].concat(o)):St(()=>{let n=this.tensors.map(s=>B(s,o));return oe(n,0)})}};function XF(r,t,e){let o=r.dtype;if(r.shape.length<1)throw new Error(`Tensor must be at least a vector, but saw shape: ${r.shape}`);if(r.dtype!==e)throw new Error(`Invalid data types; op elements ${r.dtype}, but list elements ${e}`);let n=r.shape.slice(1);Ar(n,t,"TensorList shape mismatch: ");let s=cr(r);return new pc(s,t,o)}function YF(r,t,e,o){return new pc([],r,t,o)}function QF(r,t,e,o){if(t.length!==r.shape[0])throw new Error(`Expected len(indices) == tensor.shape[0], but saw: ${t.length} vs. ${r.shape[0]}`);let n=Math.max(...t);if(o!=null&&o!==-1&&n>=o)throw new Error(`Max index must be < array size (${n}  vs. ${o})`);let s=new pc([],e,r.dtype,o),a=cr(r,0);return t.forEach((i,p)=>{s.setItem(i,a[p])}),s}function ZF(r,t,e){let o=0,n=t.map(c=>(o+=c,o));if(o!==r.shape[0])throw new Error(`Expected sum of lengths to be equal to
          tensor.shape[0], but sum of lengths is
        ${o}, and tensor's shape is: ${r.shape}`);let s=r.shape.slice(1),a=wg(s,e),i=o===0?0:r.size/o,p=St(()=>{let c=[];r=B(r,[1,o,i]);for(let l=0;l<t.length;++l){let f=[0,l===0?0:n[l-1],0],d=[1,t[l],i];c[l]=B($t(r,f,d),a)}return r.dispose(),c}),u=new pc([],e,r.dtype,t.length);for(let c=0;c<p.length;c++)u.setItem(c,p[c]);return u}var JF=async(r,t,e)=>{switch(r.op){case"If":case"StatelessIf":{let o=C("thenBranch",r,t,e),n=C("elseBranch",r,t,e),s=C("cond",r,t,e),a=C("args",r,t,e);return(await s.data())[0]?e.functionMap[o].executeFunctionAsync(a,e.tensorArrayMap,e.tensorListMap):e.functionMap[n].executeFunctionAsync(a,e.tensorArrayMap,e.tensorListMap)}case"While":case"StatelessWhile":{let o=C("body",r,t,e),n=C("cond",r,t,e),s=C("args",r,t,e),a=await e.functionMap[n].executeFunctionAsync(s,e.tensorArrayMap,e.tensorListMap),i=s.map(c=>c.id),p=await a[0].data();a.forEach(c=>{!c.kept&&i.indexOf(c.id)===-1&&c.dispose()});let u=s;for(;p[0];){let c=u;u=await e.functionMap[o].executeFunctionAsync(u,e.tensorArrayMap,e.tensorListMap);let l=u.map(f=>f.id);c.forEach(f=>{!f.kept&&i.indexOf(f.id)===-1&&l.indexOf(f.id)===-1&&f.dispose()});let m=await e.functionMap[n].executeFunctionAsync(u,e.tensorArrayMap,e.tensorListMap);p=await m[0].data(),m.forEach(f=>{!f.kept&&i.indexOf(f.id)===-1&&l.indexOf(f.id)===-1&&f.dispose()})}return u}case"LoopCond":{let o=C("pred",r,t,e);return[Vo(o)]}case"Switch":{let o=C("pred",r,t,e),n=C("data",r,t,e);return n.kept||(n=Vo(n)),(await o.data())[0]?[void 0,n]:[n,void 0]}case"Merge":{let o=r.inputNames.find(n=>Fe(n,t,e)!==void 0);if(o){let n=Fe(o,t,e);return[Vo(n)]}return}case"Enter":{let o=C("frameName",r,t,e),n=C("tensor",r,t,e);return e.enterFrame(o),[Vo(n)]}case"Exit":{let o=C("tensor",r,t,e);return e.exitFrame(),[Vo(o)]}case"NextIteration":{let o=C("tensor",r,t,e);return e.nextIteration(),[Vo(o)]}case"TensorArrayV3":{let o=C("size",r,t,e),n=C("dtype",r,t,e),s=C("elementShape",r,t,e),a=C("dynamicSize",r,t,e),i=C("clearAfterRead",r,t,e),p=C("identicalElementShapes",r,t,e),u=C("name",r,t,e),c=new Ig(u,n,o,s,p,a,i);return e.addTensorArray(c),[c.idTensor,dt(1)]}case"TensorArrayWriteV3":{let o=C("tensorArrayId",r,t,e),n=C("index",r,t,e),s=C("tensor",r,t,e),a=e.getTensorArray(o.id);return a.write(n,s),[a.idTensor]}case"TensorArrayReadV3":{let o=C("tensorArrayId",r,t,e),n=C("index",r,t,e);return[e.getTensorArray(o.id).read(n)]}case"TensorArrayGatherV3":{let o=C("tensorArrayId",r,t,e),n=C("indices",r,t,e),s=C("dtype",r,t,e);return[e.getTensorArray(o.id).gather(n,s)]}case"TensorArrayScatterV3":{let o=C("tensorArrayId",r,t,e),n=C("indices",r,t,e),s=C("tensor",r,t,e),a=e.getTensorArray(o.id);return a.scatter(n,s),[a.idTensor]}case"TensorArrayConcatV3":{let o=C("tensorArrayId",r,t,e),n=e.getTensorArray(o.id),s=C("dtype",r,t,e);return[n.concat(s)]}case"TensorArraySplitV3":{let o=C("tensorArrayId",r,t,e),n=C("tensor",r,t,e),s=C("lengths",r,t,e),a=e.getTensorArray(o.id);return a.split(s,n),[a.idTensor]}case"TensorArraySizeV3":{let o=C("tensorArrayId",r,t,e),n=e.getTensorArray(o.id);return[dt(n.size(),"int32")]}case"TensorArrayCloseV3":{let o=C("tensorArrayId",r,t,e),n=e.getTensorArray(o.id);return n.clearAndClose(),[n.idTensor]}case"TensorListSetItem":{let o=C("tensorListId",r,t,e),n=C("index",r,t,e),s=C("tensor",r,t,e),a=e.getTensorList(o.id);return a.setItem(n,s),[a.idTensor]}case"TensorListGetItem":{let o=C("tensorListId",r,t,e),n=C("index",r,t,e),s=C("elementShape",r,t,e),a=C("elementDType",r,t,e);return[e.getTensorList(o.id).getItem(n,s,a)]}case"TensorListScatterV2":case"TensorListScatter":{let o=C("indices",r,t,e),n=C("tensor",r,t,e),s=C("elementShape",r,t,e),a=C("numElements",r,t,e),i=QF(n,o,s,a);return e.addTensorList(i),[i.idTensor]}case"TensorListReserve":case"EmptyTensorList":{let o=C("elementShape",r,t,e),n=C("elementDType",r,t,e),s;r.op==="TensorListReserve"?s="numElements":s="maxNumElements";let a=C(s,r,t,e),i=r.op==="TensorListReserve"?-1:a,p=YF(o,n,a,i);return e.addTensorList(p),[p.idTensor]}case"TensorListGather":{let o=C("tensorListId",r,t,e),n=C("indices",r,t,e),s=C("elementShape",r,t,e),a=C("elementDType",r,t,e);return[e.getTensorList(o.id).gather(n,a,s)]}case"TensorListStack":{let o=C("tensorListId",r,t,e),n=C("elementShape",r,t,e),s=C("elementDType",r,t,e),a=C("numElements",r,t,e);return[e.getTensorList(o.id).stack(n,s,a)]}case"TensorListFromTensor":{let o=C("tensor",r,t,e),n=C("elementShape",r,t,e),s=C("elementDType",r,t,e),a=XF(o,n,s);return e.addTensorList(a),[a.idTensor]}case"TensorListConcat":case"TensorListConcatV2":{let o=C("tensorListId",r,t,e),n=e.getTensorList(o.id),s=C("dtype",r,t,e),a=C("elementShape",r,t,e);return[n.concat(s,a)]}case"TensorListPushBack":{let o=C("tensorListId",r,t,e),n=C("tensor",r,t,e),s=e.getTensorList(o.id);return s.pushBack(n),[s.idTensor]}case"TensorListPopBack":{let o=C("tensorListId",r,t,e),n=C("elementShape",r,t,e),s=C("elementDType",r,t,e);return[e.getTensorList(o.id).popBack(n,s)]}case"TensorListSplit":{let o=C("tensor",r,t,e),n=C("elementShape",r,t,e),s=C("lengths",r,t,e),a=ZF(o,s,n);return e.addTensorList(a),[a.idTensor]}case"TensorListLength":{let o=C("tensorListId",r,t,e),n=e.getTensorList(o.id);return[dt(n.size(),"int32")]}case"TensorListResize":{let o=C("tensorListId",r,t,e),n=C("size",r,t,e),a=e.getTensorList(o.id).resize(n);return e.addTensorList(a),[a.idTensor]}default:throw TypeError(`Node type ${r.op} is not implemented`)}};function tO(r,t,e){let[o,n]=C("fusedOps",r,t,e),s=o==="biasadd",a=!s,i=n==="prelu",p=o==="fusedbatchnorm",u=C("numArgs",r,t,e);if(s){if(i&&u!==2)throw new Error("FusedConv2d and DepthwiseConv2d with BiasAdd and Prelu must have two extra arguments: bias and alpha.");if(!i&&s&&u!==1)throw new Error("FusedConv2d and DepthwiseConv2d with BiasAdd must have one extra argument: bias.")}if(p)throw new Error("FusedConv2d and DepthwiseConv2d with FusedBatchNorm is not supported");let c=C("strides",r,t,e),l=Sm(r,t,e),m=C("dataFormat",r,t,e).toUpperCase(),f=C("dilations",r,t,e),[d,h]=C("args",r,t,e);a&&(h=d,d=void 0);let g=C("leakyreluAlpha",r,t,e);return{stride:c,pad:l,dataFormat:m,dilations:f,biasArg:d,preluArg:h,activationFunc:n,leakyreluAlpha:g}}var eO=(r,t,e,o=Zt)=>{switch(r.op){case"Conv1D":{let n=C("stride",r,t,e),s=C("pad",r,t,e),a=C("dataFormat",r,t,e).toUpperCase(),i=C("dilation",r,t,e);return[o.conv1d(C("x",r,t,e),C("filter",r,t,e),n,s,a,i)]}case"Conv2D":{let n=C("strides",r,t,e),s=Sm(r,t,e),a=C("dataFormat",r,t,e).toUpperCase(),i=C("dilations",r,t,e);return[o.conv2d(C("x",r,t,e),C("filter",r,t,e),[n[1],n[2]],s,a,[i[1],i[2]])]}case"_FusedConv2D":{let{stride:n,pad:s,dataFormat:a,dilations:i,biasArg:p,preluArg:u,activationFunc:c,leakyreluAlpha:l}=tO(r,t,e);return[o.fused.conv2d({x:C("x",r,t,e),filter:C("filter",r,t,e),strides:[n[1],n[2]],pad:s,dataFormat:a,dilations:[i[1],i[2]],bias:p,activation:c,preluActivationWeights:u,leakyreluAlpha:l})]}case"FusedDepthwiseConv2dNative":{let{stride:n,pad:s,dataFormat:a,dilations:i,biasArg:p,preluArg:u,activationFunc:c,leakyreluAlpha:l}=tO(r,t,e);return[o.fused.depthwiseConv2d({x:C("x",r,t,e),filter:C("filter",r,t,e),strides:[n[1],n[2]],pad:s,dataFormat:a,dilations:[i[1],i[2]],bias:p,activation:c,preluActivationWeights:u,leakyreluAlpha:l})]}case"Conv2DBackpropInput":case"Conv2dTranspose":{let n=C("outputShape",r,t,e),s=C("strides",r,t,e),a=Sm(r,t,e);return[o.conv2dTranspose(C("x",r,t,e),C("filter",r,t,e),n,[s[1],s[2]],a)]}case"DepthwiseConv2dNative":case"DepthwiseConv2d":{let n=C("strides",r,t,e),s=Sm(r,t,e),a=C("dilations",r,t,e),i=C("dataFormat",r,t,e).toUpperCase();return[o.depthwiseConv2d(C("input",r,t,e),C("filter",r,t,e),[n[1],n[2]],s,i,[a[1],a[2]])]}case"Conv3D":{let n=C("strides",r,t,e),s=C("pad",r,t,e),a=C("dataFormat",r,t,e).toUpperCase(),i=C("dilations",r,t,e);return[o.conv3d(C("x",r,t,e),C("filter",r,t,e),[n[1],n[2],n[3]],s,a,[i[1],i[2],i[3]])]}case"AvgPool":{let n=C("strides",r,t,e),s=C("pad",r,t,e),a=C("kernelSize",r,t,e);return[o.avgPool(C("x",r,t,e),[a[1],a[2]],[n[1],n[2]],s)]}case"MaxPool":{let n=C("strides",r,t,e),s=C("pad",r,t,e),a=C("kernelSize",r,t,e);return[o.maxPool(C("x",r,t,e),[a[1],a[2]],[n[1],n[2]],s)]}case"MaxPoolWithArgmax":{let n=C("strides",r,t,e),s=C("pad",r,t,e),a=C("kernelSize",r,t,e),i=C("includeBatchInIndex",r,t,e),{result:p,indexes:u}=o.maxPoolWithArgmax(C("x",r,t,e),[a[1],a[2]],[n[1],n[2]],s,i);return[p,u]}case"AvgPool3D":{let n=C("strides",r,t,e),s=C("pad",r,t,e),a=C("kernelSize",r,t,e);return[o.avgPool3d(C("x",r,t,e),[a[1],a[2],a[3]],[n[1],n[2],n[3]],s)]}case"MaxPool3D":{let n=C("strides",r,t,e),s=C("pad",r,t,e),a=C("kernelSize",r,t,e);return[o.maxPool3d(C("x",r,t,e),[a[1],a[2],a[3]],[n[1],n[2],n[3]],s)]}case"Dilation2D":{let n=C("strides",r,t,e),s=C("pad",r,t,e),a=C("dilations",r,t,e),i=n[1],p=n[2],u=a[1],c=a[2];return[o.dilation2d(C("x",r,t,e),C("filter",r,t,e),[i,p],s,[u,c],"NHWC")]}default:throw TypeError(`Node type ${r.op} is not implemented`)}};var rO=(r,t,e,o=Zt)=>{switch(r.op){case"Fill":{let n=C("shape",r,t,e),s=C("dtype",r,t,e),a=C("value",r,t,e);return[o.fill(n,a,s)]}case"LinSpace":{let n=C("start",r,t,e),s=C("stop",r,t,e),a=C("num",r,t,e);return[o.linspace(n,s,a)]}case"Multinomial":{let n=C("logits",r,t,e),s=C("numSamples",r,t,e),a=C("seed",r,t,e);return[o.multinomial(n,s,a)]}case"OneHot":{let n=C("indices",r,t,e),s=C("depth",r,t,e),a=C("onValue",r,t,e),i=C("offValue",r,t,e),p=C("dtype",r,t,e);return[o.oneHot(n,s,a,i,p)]}case"Ones":return[o.ones(C("shape",r,t,e),C("dtype",r,t,e))];case"OnesLike":return[o.onesLike(C("x",r,t,e))];case"RandomStandardNormal":return[o.randomStandardNormal(C("shape",r,t,e),C("dtype",r,t,e),C("seed",r,t,e))];case"RandomUniform":return[o.randomUniform(C("shape",r,t,e),C("minval",r,t,e),C("maxval",r,t,e),C("dtype",r,t,e))];case"Range":{let n=C("start",r,t,e),s=C("stop",r,t,e),a=C("step",r,t,e);return[o.range(n,s,a,C("dtype",r,t,e))]}case"TruncatedNormal":{let n=C("shape",r,t,e),s=C("mean",r,t,e),a=C("stdDev",r,t,e),i=C("seed",r,t,e);return[o.truncatedNormal(n,s,a,C("dtype",r,t,e),i)]}case"Zeros":return[o.zeros(C("shape",r,t,e),C("dtype",r,t,e))];case"ZerosLike":return[o.zerosLike(C("x",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};function xC(r,t,e){let o=C("boxes",r,t,e),n=C("scores",r,t,e),s=C("maxOutputSize",r,t,e),a=C("iouThreshold",r,t,e),i=C("scoreThreshold",r,t,e),p=C("softNmsSigma",r,t,e);return{boxes:o,scores:n,maxOutputSize:s,iouThreshold:a,scoreThreshold:i,softNmsSigma:p}}var oO=async(r,t,e,o,n=Zt)=>{switch(r.op){case"NonMaxSuppressionV5":{let{boxes:s,scores:a,maxOutputSize:i,iouThreshold:p,scoreThreshold:u,softNmsSigma:c}=xC(r,t,e),l=await n.image.nonMaxSuppressionWithScoreAsync(s,a,i,p,u,c);return[l.selectedIndices,l.selectedScores]}case"NonMaxSuppressionV4":{let{boxes:s,scores:a,maxOutputSize:i,iouThreshold:p,scoreThreshold:u}=xC(r,t,e),c=C("padToMaxOutputSize",r,t,e),l=await n.image.nonMaxSuppressionPaddedAsync(s,a,i,p,u,c);return[l.selectedIndices,l.validOutputs]}case"NonMaxSuppressionV3":case"NonMaxSuppressionV2":{let{boxes:s,scores:a,maxOutputSize:i,iouThreshold:p,scoreThreshold:u}=xC(r,t,e);return[await n.image.nonMaxSuppressionAsync(s,a,i,p,u)]}case"Where":{let s=n.cast(C("condition",r,t,e),"bool"),a=[await n.whereAsync(s)];return s.dispose(),a}case"ListDiff":return n.setdiff1dAsync(C("x",r,t,e),C("y",r,t,e));default:throw TypeError(`Node type ${r.op} is not implemented`)}};var nO=(r,t,e,o=Zt)=>{switch(r.op){case"LowerBound":{let n=C("sortedSequence",r,t,e),s=C("values",r,t,e);return[o.lowerBound(n,s)]}case"TopKV2":{let n=C("x",r,t,e),s=C("k",r,t,e),a=C("sorted",r,t,e),i=o.topk(n,s,a);return[i.values,i.indices]}case"UpperBound":{let n=C("sortedSequence",r,t,e),s=C("values",r,t,e);return[o.upperBound(n,s)]}case"Unique":{let n=C("x",r,t,e),s=o.unique(n);return[s.values,s.indices]}case"UniqueV2":{let n=C("x",r,t,e),s=C("axis",r,t,e),a=o.unique(n,s);return[a.values,a.indices]}default:throw TypeError(`Node type ${r.op} is not implemented`)}};var sO=(r,t,e,o=Zt)=>{switch(r.op){case"Const":return t[r.name];case"PlaceholderWithDefault":let n=C("default",r,t,e);return[Fe(r.name,t,e)||n];case"Placeholder":return[Fe(r.name,t,e)];case"Identity":case"StopGradient":case"FakeQuantWithMinMaxVars":{let c=C("x",r,t,e);return[Vo(c)]}case"IdentityN":return C("x",r,t,e).map(c=>Vo(c));case"Snapshot":let s=C("x",r,t,e);return[Vo(s)];case"Shape":return[o.tensor1d(C("x",r,t,e).shape,"int32")];case"ShapeN":return C("x",r,t,e).map(c=>o.tensor1d(c.shape));case"Size":return[o.scalar(C("x",r,t,e).size,"int32")];case"Rank":return[o.scalar(C("x",r,t,e).rank,"int32")];case"NoOp":return[o.scalar(1)];case"Print":let a=C("x",r,t,e),i=C("data",r,t,e),p=C("message",r,t,e),u=C("summarize",r,t,e);console.warn("The graph has a tf.print() operation,usually used for debugging, which slows down performance."),console.log(p);for(let c=0;c<i.length;c++)console.log(Array.prototype.slice.call(i[c].dataSync()).slice(0,u));return[a];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var Cg=class{constructor(t,e){this.keyDType=t,this.valueDType=e,this.handle=dt(0),this.tensorMap=new Map,kr(this.handle)}get id(){return this.handle.id}clearAndClose(){this.tensorMap.forEach(t=>t.dispose()),this.tensorMap.clear(),this.handle.dispose()}size(){return this.tensorMap.size}tensorSize(){return dt(this.size(),"int32")}async import(t,e){this.checkKeyAndValueTensor(t,e);let o=await t.data();return this.tensorMap.forEach(n=>n.dispose()),this.tensorMap.clear(),St(()=>{let n=cr(e),s=o.length,a=n.length;y.assert(s===a,()=>`The number of elements doesn't match, keys has ${s} elements, the values has ${a} elements.`);for(let i=0;i<s;i++){let p=o[i],u=n[i];kr(u),this.tensorMap.set(p,u)}return this.handle})}async find(t,e){this.checkKeyAndValueTensor(t,e);let o=await t.data();return St(()=>{let n=[];for(let s=0;s<o.length;s++){let a=o[s],i=this.findWithDefault(a,e);n.push(i)}return Ve(n)})}findWithDefault(t,e){let o=this.tensorMap.get(t);return o??e}checkKeyAndValueTensor(t,e){if(t.dtype!==this.keyDType)throw new Error(`Expect key dtype ${this.keyDType}, but got ${t.dtype}`);if(e.dtype!==this.valueDType)throw new Error(`Expect value dtype ${this.valueDType}, but got ${e.dtype}`)}};var aO=async(r,t,e,o)=>{switch(r.op){case"HashTable":case"HashTableV2":{let n=C("keyDType",r,t,e),s=C("valueDType",r,t,e),a=new Cg(n,s);return o.addHashTable(r.name,a),[a.handle]}case"LookupTableImport":case"LookupTableImportV2":{let n=C("tableHandle",r,t,e,o),s=C("keys",r,t,e),a=C("values",r,t,e);return[await o.getHashTableById(n.id).import(s,a)]}case"LookupTableFind":case"LookupTableFindV2":{let n=C("tableHandle",r,t,e,o),s=C("keys",r,t,e),a=C("defaultValue",r,t,e);return[await o.getHashTableById(n.id).find(s,a)]}case"LookupTableSize":case"LookupTableSizeV2":{let n=C("tableHandle",r,t,e,o);return[o.getHashTableById(n.id).tensorSize()]}default:throw TypeError(`Node type ${r.op} is not implemented`)}};var iO=(r,t,e,o=Zt)=>{switch(r.op){case"ResizeBilinear":{let n=C("images",r,t,e),s=C("size",r,t,e),a=C("alignCorners",r,t,e),i=C("halfPixelCenters",r,t,e);return[o.image.resizeBilinear(n,[s[0],s[1]],a,i)]}case"ResizeNearestNeighbor":{let n=C("images",r,t,e),s=C("size",r,t,e),a=C("alignCorners",r,t,e),i=C("halfPixelCenters",r,t,e);return[o.image.resizeNearestNeighbor(n,[s[0],s[1]],a,i)]}case"CropAndResize":{let n=C("image",r,t,e),s=C("boxes",r,t,e),a=C("boxInd",r,t,e),i=C("cropSize",r,t,e),p=C("method",r,t,e),u=C("extrapolationValue",r,t,e);return[o.image.cropAndResize(n,s,a,i,p,u)]}case"ImageProjectiveTransformV3":{let n=C("images",r,t,e),s=C("transforms",r,t,e),a=C("outputShape",r,t,e),i=C("fillValue",r,t,e),p=C("interpolation",r,t,e),u=C("fillMode",r,t,e);return[o.image.transform(n,s,p.toLowerCase(),u.toLowerCase(),i,a)]}default:throw TypeError(`Node type ${r.op} is not implemented`)}};var uO=(r,t,e,o=Zt)=>{switch(r.op){case"Equal":return[o.equal(C("a",r,t,e),C("b",r,t,e))];case"NotEqual":return[o.notEqual(C("a",r,t,e),C("b",r,t,e))];case"Greater":return[o.greater(C("a",r,t,e),C("b",r,t,e))];case"GreaterEqual":return[o.greaterEqual(C("a",r,t,e),C("b",r,t,e))];case"Less":return[o.less(C("a",r,t,e),C("b",r,t,e))];case"LessEqual":return[o.lessEqual(C("a",r,t,e),C("b",r,t,e))];case"LogicalAnd":return[o.logicalAnd(C("a",r,t,e),C("b",r,t,e))];case"LogicalNot":return[o.logicalNot(C("a",r,t,e))];case"LogicalOr":return[o.logicalOr(C("a",r,t,e),C("b",r,t,e))];case"Select":case"SelectV2":return[o.where(C("condition",r,t,e),C("a",r,t,e),C("b",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var pO=(r,t,e,o=Zt)=>{switch(r.op){case"BatchMatMul":case"BatchMatMulV2":case"MatMul":return[o.matMul(C("a",r,t,e),C("b",r,t,e),C("transposeA",r,t,e),C("transposeB",r,t,e))];case"Einsum":return[o.einsum(C("equation",r,t,e),...C("tensors",r,t,e))];case"Transpose":return[o.transpose(C("x",r,t,e),C("perm",r,t,e))];case"_FusedMatMul":let[n,s]=C("fusedOps",r,t,e),a=n==="biasadd",i=s==="prelu",p=C("numArgs",r,t,e),u=C("leakyreluAlpha",r,t,e);if(a){if(i&&p!==2)throw new Error("Fused MatMul with BiasAdd and Prelu must have two extra arguments: bias and alpha.");if(!i&&p!==1)throw new Error("Fused MatMul with BiasAdd must have one extra argument: bias.")}let[c,l]=C("args",r,t,e);return[o.fused.matMul({a:C("a",r,t,e),b:C("b",r,t,e),transposeA:C("transposeA",r,t,e),transposeB:C("transposeB",r,t,e),bias:c,activation:s,preluActivationWeights:l,leakyreluAlpha:u})];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var cO=(r,t,e,o=Zt)=>{switch(r.op){case"EuclideanNorm":return[o.euclideanNorm(C("x",r,t,e),C("axis",r,t,e),C("keepDims",r,t,e))];case"FusedBatchNorm":case"FusedBatchNormV2":return[o.batchNorm(C("x",r,t,e),C("mean",r,t,e),C("variance",r,t,e),C("offset",r,t,e),C("scale",r,t,e),C("epsilon",r,t,e))];case"FusedBatchNormV3":return[o.batchNorm(C("x",r,t,e),C("mean",r,t,e),C("variance",r,t,e),C("offset",r,t,e),C("scale",r,t,e),C("epsilon",r,t,e))];case"LRN":return[o.localResponseNormalization(C("x",r,t,e),C("radius",r,t,e),C("bias",r,t,e),C("alpha",r,t,e),C("beta",r,t,e))];case"Softmax":return[o.softmax(C("x",r,t,e))];case"LogSoftmax":return[o.logSoftmax(C("x",r,t,e))];case"SparseToDense":return[o.sparseToDense(C("sparseIndices",r,t,e),C("outputShape",r,t,e),C("sparseValues",r,t,e),C("defaultValue",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var lO=(r,t,e,o=Zt)=>{switch(r.op){case"Max":{let i=C("axis",r,t,e),p=C("keepDims",r,t,e);return[o.max(C("x",r,t,e),i,p)]}case"Mean":{let i=C("axis",r,t,e),p=C("keepDims",r,t,e);return[o.mean(C("x",r,t,e),i,p)]}case"Min":{let i=C("axis",r,t,e),p=C("keepDims",r,t,e);return[o.min(C("x",r,t,e),i,p)]}case"Sum":{let i=C("axis",r,t,e),p=C("keepDims",r,t,e);return[o.sum(C("x",r,t,e),i,p)]}case"All":{let i=C("axis",r,t,e),p=C("keepDims",r,t,e);return[o.all(C("x",r,t,e),i,p)]}case"Any":{let i=C("axis",r,t,e),p=C("keepDims",r,t,e);return[o.any(C("x",r,t,e),i,p)]}case"ArgMax":{let i=C("axis",r,t,e);return[o.argMax(C("x",r,t,e),i)]}case"ArgMin":{let i=C("axis",r,t,e);return[o.argMin(C("x",r,t,e),i)]}case"Prod":{let i=C("axis",r,t,e),p=C("keepDims",r,t,e);return[o.prod(C("x",r,t,e),i,p)]}case"Cumprod":{let i=C("axis",r,t,e),p=C("exclusive",r,t,e),u=C("reverse",r,t,e);return[o.cumprod(C("x",r,t,e),i,p,u)]}case"Cumsum":{let i=C("axis",r,t,e),p=C("exclusive",r,t,e),u=C("reverse",r,t,e);return[o.cumsum(C("x",r,t,e),i,p,u)]}case"Bincount":let n=C("x",r,t,e),s=C("weights",r,t,e),a=C("size",r,t,e);return[o.bincount(n,s,a)];case"DenseBincount":{let i=C("x",r,t,e),p=C("weights",r,t,e),u=C("size",r,t,e),c=C("binaryOutput",r,t,e);return[o.denseBincount(i,p,u,c)]}default:throw TypeError(`Node type ${r.op} is not implemented`)}};var mO=(r,t,e,o=Zt)=>{switch(r.op){case"ConcatV2":case"Concat":{let n=C("n",r,t,e),s=C("axis",r,t,e),a=C("tensors",r,t,e);return a=a.slice(0,n),[o.concat(a,s)]}case"Gather":{let n=C("x",r,t,e),s=C("indices",r,t,e);return[o.gather(n,o.cast(s,"int32"),0)]}case"GatherV2":{let n=C("axis",r,t,e),s=C("batchDims",r,t,e),a=C("x",r,t,e),i=C("indices",r,t,e);return[o.gather(a,o.cast(i,"int32"),n,s)]}case"Reverse":{let n=C("dims",r,t,e),s=[];for(let i=0;i<n.length;i++)n[i]&&s.push(i);let a=C("x",r,t,e);return[o.reverse(a,s)]}case"ReverseV2":{let n=C("axis",r,t,e),s=C("x",r,t,e);return[o.reverse(s,n)]}case"Slice":{let n=C("begin",r,t,e),s=C("size",r,t,e);return[o.slice(C("x",r,t,e),n,s)]}case"StridedSlice":{let n=C("begin",r,t,e),s=C("end",r,t,e),a=C("strides",r,t,e),i=C("beginMask",r,t,e),p=C("endMask",r,t,e),u=C("ellipsisMask",r,t,e),c=C("newAxisMask",r,t,e),l=C("shrinkAxisMask",r,t,e),m=C("x",r,t,e);return[o.stridedSlice(m,n,s,a,i,p,u,c,l)]}case"Pack":return St(()=>{let n=C("axis",r,t,e),s=C("tensors",r,t,e),a=s[0].shape,i=o.squeeze(s[0]).shape,p=s.map(u=>{let c=y.arraysEqual(u.shape,a);if(!c&&!y.arraysEqual(o.squeeze(u).shape,i))throw new Error("the input tensors shape does not match");return c?u:o.reshape(u,a)});return[o.stack(p,n)]});case"Unpack":{let n=C("axis",r,t,e),s=C("tensor",r,t,e);return o.unstack(s,n)}case"Tile":{let n=C("reps",r,t,e);return[o.tile(C("x",r,t,e),n)]}case"Split":case"SplitV":{let n=C("axis",r,t,e),s=C("numOrSizeSplits",r,t,e),a=C("x",r,t,e);return o.split(a,s,n)}case"ScatterNd":{let n=C("indices",r,t,e),s=C("values",r,t,e),a=C("shape",r,t,e);return[o.scatterND(n,s,a)]}case"GatherNd":{let n=C("x",r,t,e),s=C("indices",r,t,e);return[o.gatherND(n,s)]}case"SparseToDense":{let n=C("sparseIndices",r,t,e),s=C("outputShape",r,t,e),a=C("sparseValues",r,t,e),i=C("defaultValue",r,t,e);return[o.sparseToDense(n,a,s,a.dtype===i.dtype?i:o.cast(i,a.dtype))]}default:throw TypeError(`Node type ${r.op} is not implemented`)}};var fO=(r,t,e,o=Zt)=>{switch(r.op){case"SparseFillEmptyRows":{let{outputIndices:n,outputValues:s,emptyRowIndicator:a,reverseIndexMap:i}=o.sparse.sparseFillEmptyRows(C("indices",r,t,e),C("values",r,t,e),C("denseShape",r,t,e),C("defaultValue",r,t,e));return[n,s,a,i]}case"SparseReshape":{let{outputIndices:n,outputShape:s}=o.sparse.sparseReshape(C("inputIndices",r,t,e),C("inputShape",r,t,e),C("newShape",r,t,e));return[n,s]}case"SparseSegmentMean":return[o.sparse.sparseSegmentMean(C("data",r,t,e),C("indices",r,t,e),C("segmentIds",r,t,e))];case"SparseSegmentSum":return[o.sparse.sparseSegmentSum(C("data",r,t,e),C("indices",r,t,e),C("segmentIds",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var dO=(r,t,e,o=Zt)=>{switch(r.op){case"FFT":return[o.fft(C("x",r,t,e))];case"IFFT":return[o.ifft(C("x",r,t,e))];case"RFFT":return[o.rfft(C("x",r,t,e))];case"IRFFT":return[o.irfft(C("x",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var hO=(r,t,e,o=Zt)=>{switch(r.op){case"StringNGrams":{let{nGrams:n,nGramsSplits:s}=o.string.stringNGrams(C("data",r,t,e),C("dataSplits",r,t,e),C("separator",r,t,e),C("nGramWidths",r,t,e),C("leftPad",r,t,e),C("rightPad",r,t,e),C("padWidth",r,t,e),C("preserveShortSequences",r,t,e));return[n,s]}case"StringSplit":{let{indices:n,values:s,shape:a}=o.string.stringSplit(C("input",r,t,e),C("delimiter",r,t,e),C("skipEmpty",r,t,e));return[n,s,a]}case"StringToHashBucketFast":return[o.string.stringToHashBucketFast(C("input",r,t,e),C("numBuckets",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var gO=(r,t,e,o=Zt)=>{switch(r.op){case"Cast":return[o.cast(C("x",r,t,e),C("dtype",r,t,e))];case"ExpandDims":{let n=C("axis",r,t,e);return[o.expandDims(C("x",r,t,e),n)]}case"Squeeze":{let n=C("axis",r,t,e);return[o.squeeze(C("x",r,t,e),n)]}case"Reshape":return[o.reshape(C("x",r,t,e),C("shape",r,t,e))];case"MirrorPad":return[o.mirrorPad(C("x",r,t,e),C("padding",r,t,e),C("mode",r,t,e))];case"PadV2":case"Pad":return[o.pad(C("x",r,t,e),C("padding",r,t,e),C("constantValue",r,t,e))];case"SpaceToBatchND":{let n=C("blockShape",r,t,e),s=C("paddings",r,t,e);return[o.spaceToBatchND(C("x",r,t,e),n,s)]}case"BatchToSpaceND":{let n=C("blockShape",r,t,e),s=C("crops",r,t,e);return[o.batchToSpaceND(C("x",r,t,e),n,s)]}case"DepthToSpace":{let n=C("blockSize",r,t,e),s=C("dataFormat",r,t,e).toUpperCase();return[o.depthToSpace(C("x",r,t,e),n,s)]}case"BroadcastTo":return[o.broadcastTo(C("x",r,t,e),C("shape",r,t,e))];case"BroadcastArgs":return[o.broadcastArgs(C("s0",r,t,e),C("s1",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};function yC(r,t,e,o,n=St){let s=((a,i,p)=>{switch(a.category){case"arithmetic":return n(()=>qF(a,i,p));case"basic_math":return n(()=>KF(a,i,p));case"control":return JF(a,i,p);case"convolution":return n(()=>eO(a,i,p));case"creation":return n(()=>rO(a,i,p));case"dynamic":return oO(a,i,p);case"evaluation":return n(()=>nO(a,i,p));case"image":return n(()=>iO(a,i,p));case"graph":return n(()=>sO(a,i,p));case"logical":return n(()=>uO(a,i,p));case"matrices":return n(()=>pO(a,i,p));case"normalization":return n(()=>cO(a,i,p));case"reduction":return n(()=>lO(a,i,p));case"slice_join":return n(()=>mO(a,i,p));case"sparse":return n(()=>fO(a,i,p));case"spectral":return n(()=>dO(a,i,p));case"string":return n(()=>hO(a,i,p));case"transformation":return n(()=>gO(a,i,p));case"hash_table":return aO(a,i,p,o);case"custom":let u=ig(a.op);if(u&&u.customExecutor)return u.customExecutor(new bg(a,i,p));throw TypeError(`Custom op ${a.op} is not registered.`);default:throw TypeError(`Unknown op '${a.op}'. File an issue at https://github.com/tensorflow/tfjs/issues so we can add it, or register a custom execution with tf.registerOp()`)}})(r,t,e);return y.isPromise(s)?s.then(a=>[].concat(a)):[].concat(s)}var Tm=class{constructor(t={},e={},o={},n={}){this.weightMap=t,this.tensorArrayMap=e,this.tensorListMap=o,this.functionMap=n,this.rootContext={id:0,frameName:"",iterationId:0},this.contexts=[this.rootContext],this.lastId=0,this.generateCurrentContextIds()}newFrame(t,e){return{id:t,frameName:e,iterationId:0}}set currentContext(t){this.contexts!==t&&(this.contexts=t,this.generateCurrentContextIds())}get currentContext(){return this.contexts}get currentContextId(){return this._currentContextIds[0]}get currentContextIds(){return this._currentContextIds}generateCurrentContextIds(){let t=[];for(let e=0;e<this.contexts.length-1;e++){let o=this.contexts.slice(0,this.contexts.length-e);t.push(this.contextIdforContexts(o))}t.push(""),this._currentContextIds=t}contextIdforContexts(t){return t?t.map(e=>e.id===0&&e.iterationId===0?"":`${e.frameName}-${e.iterationId}`).join("/"):""}enterFrame(t){this.contexts&&(this.lastId++,this.contexts=this.contexts.slice(),this.contexts.push(this.newFrame(this.lastId,t)),this._currentContextIds.unshift(this.contextIdforContexts(this.contexts)))}exitFrame(){if(this.contexts&&this.contexts.length>1)this.contexts=this.contexts.slice(),this.contexts.splice(-1),this.currentContextIds.shift();else throw new Error("Cannot exit frame, the context is empty")}nextIteration(){if(this.contexts&&this.contexts.length>0){this.contexts=this.contexts.slice(),this.lastId++;let t=Object.assign({},this.contexts[this.contexts.length-1]);t.iterationId+=1,t.id=this.lastId,this.contexts.splice(-1,1,t),this._currentContextIds.splice(0,1,this.contextIdforContexts(this.contexts))}else throw new Error("Cannot increase frame iteration, the context is empty")}getWeight(t){return this.weightMap[t]}addTensorArray(t){this.tensorArrayMap[t.id]=t}getTensorArray(t){return this.tensorArrayMap[t]}addTensorList(t){this.tensorListMap[t.id]=t}getTensorList(t){return this.tensorListMap[t]}dispose(t){for(let e in this.tensorArrayMap)this.tensorArrayMap[e].clearAndClose(t);for(let e in this.tensorListMap)this.tensorListMap[e].clearAndClose(t)}};function bC(r,t,e,o){let n=new Set,s=[],a=null,i=null,p=new Set,u=Object.keys(r).map(m=>fr(m)[0]),c=[];o!=null&&(c=o.map(m=>fr(m.name)[0]));let l=[...t];for(;l.length>0;){let m=l.pop();if((wC(m)||r7(m)||o7(m))&&a==null&&(a=m,i=a.children.map(f=>f.name).filter(f=>n.has(f))),n.add(m.name),e[m.name]==null&&u.indexOf(m.name)===-1&&c.indexOf(m.name)===-1){if(m.inputs.length===0){s.push(m.name);continue}m.inputs.forEach(f=>{p.has(f.name)||(p.add(f.name),l.push(f))})}}return{inputs:r,outputs:t,usedNodes:n,missingInputs:s,dynamicNode:a,syncInputs:i}}function xO(r,t,e){let{usedNodes:o,inputs:n}=e,s=[],a=Object.keys(n).map(c=>fr(c)[0]).map(c=>r.nodes[c]),i=r.initNodes;a.forEach(c=>{o.has(c.name)&&s.push(c)}),r.weights.forEach(c=>{o.has(c.name)&&s.push(c)}),i?.forEach(c=>{o.has(c.name)&&s.push(c)});let p=new Set,u=[];for(;s.length>0;){let c=s.pop();p.add(c.name),t[c.name]||u.push(c),c.children.forEach(l=>{!p.has(l.name)&&o.has(l.name)&&l.inputs.every(m=>p.has(m.name))&&s.push(l)})}return u}var JY=["Switch","Merge","Enter","Exit","NextIteration","StatelessIf","StatelessWhile","if","While"],t7=["NonMaxSuppressionV2","NonMaxSuppressionV3","NonMaxSuppressionV5","Where"],e7=["HashTable","HashTableV2","LookupTableImport","LookupTableImportV2","LookupTableFind","LookupTableFindV2","LookupTableSize","LookupTableSizeV2"];function wC(r){return JY.indexOf(r.op)>=0}function r7(r){return t7.indexOf(r.op)>=0}function o7(r){return e7.indexOf(r.op)>=0}var Nm=class r{constructor(t,e){this.graph=t,this.parent=e,this.compiledMap=new Map,this._weightMap={},this.SEPERATOR=",",this._functions={},this._functionExecutorMap={},this.intermediateTensors={},this.keepTensorForDebug=!1,this._outputs=t.outputs,this._inputs=t.inputs,this._initNodes=t.initNodes,this._signature=t.signature,this._functions=t.functions,t.functions!=null&&Object.keys(t.functions).forEach(o=>{this._functionExecutorMap[o]=new r(t.functions[o],this)})}get weightIds(){return this.parent?this.parent.weightIds:this._weightIds}get functionExecutorMap(){return this.parent?this.parent.functionExecutorMap:this._functionExecutorMap}get weightMap(){return this.parent?this.parent.weightMap:this._weightMap}set weightMap(t){let e=Object.keys(t).map(o=>t[o].map(n=>n.id));this._weightIds=[].concat(...e),this._weightMap=t}set resourceManager(t){this._resourceManager=t}get inputs(){return this._inputs.map(t=>({name:t.name,shape:t.attrParams.shape?t.attrParams.shape.value:void 0,dtype:t.attrParams.dtype?t.attrParams.dtype.value:void 0}))}get outputs(){return this._outputs.map(t=>({name:t.name,shape:t.attrParams.shape?t.attrParams.shape.value:void 0,dtype:t.attrParams.dtype?t.attrParams.dtype.value:void 0}))}get inputNodes(){return this._inputs.map(t=>t.signatureKey||t.name)}get outputNodes(){return this._outputs.map(t=>{let e=t.signatureKey||t.name;return t.defaultOutput?`${e}:${t.defaultOutput}`:e})}get functions(){return Object.keys(this._functions).reduce((t,e)=>(t[e]=this._functions[e].signature,t),{})}getCompilationKey(t,e){let o=t.map(s=>s.name).sort(),n=e.map(s=>s.name).sort();return o.join(this.SEPERATOR)+"--"+n.join(this.SEPERATOR)}compile(t,e){let o=bC(t,e,this.weightMap,this._initNodes),{missingInputs:n,dynamicNode:s,syncInputs:a}=o;if(s!=null)throw new Error(`This execution contains the node '${s.name}', which has the dynamic op '${s.op}'. Please use model.executeAsync() instead. Alternatively, to avoid the dynamic ops, specify the inputs [${a}]`);if(n.length>0){let i=e.map(u=>u.name),p=Object.keys(t);throw new Error(`Cannot compute the outputs [${i}] from the provided inputs [${p}]. Missing the following inputs: [${n}]`)}return xO(this.graph,this.weightMap,o)}execute(t,e){t=this.mapInputs(t);let o=Object.keys(t).sort();this.checkInputs(t),this.checkInputShapeAndType(t),e=this.mapOutputs(e),this.checkOutputs(e);let n=o.map(l=>this.graph.nodes[fr(l)[0]]),s=e.map(l=>fr(l)[0]),a=s.map(l=>this.graph.nodes[l]);this.resetIntermediateTensors(),a.length===0&&(a=this._outputs);let i=this.getCompilationKey(n,a),p=this.compiledMap.get(i);p==null&&(p=this.compile(t,a),this.compiledMap.set(i,p));let u={},c={};return St(()=>{let l=new Tm(this.weightMap,u,c,this.functionExecutorMap),m=Object.assign({},this.weightMap);Object.keys(t).forEach(h=>{let[g,x]=fr(h),b=[];b[x]=t[h],m[g]=b});let f=this.getFrozenTensorIds(m),d={};for(let h=0;h<p.length;h++){let g=p[h];if(!m[g.name]){let x=yC(g,m,l,this._resourceManager);if(y.isPromise(x))throw new Error(`The execution of the op '${g.op}' returned a promise. Please use model.executeAsync() instead.`);m[g.name]=x,this.checkTensorForDisposal(g.name,g,m,l,f,s,d)}}return this.parent==null&&l.dispose(f),e.map(h=>Fe(h,m,l))})}getFrozenTensorIds(t){let e=[].concat.apply([],Object.keys(t).map(o=>t[o]).map(o=>o.map(n=>n.id)));return new Set(e)}checkTensorForDisposal(t,e,o,n,s,a,i){e.category==="control"||a.indexOf(t)!==-1||(o[t].forEach(p=>{p!=null&&(i[p.id]=(i[p.id]||0)+e.children.length)}),e.inputs.forEach(p=>{if(p.category!=="control"){let u=zF(p.name,o,n);u?.forEach(c=>{if(c&&!c.kept&&!s.has(c.id)){let l=i[c.id];if(l===1){if(!this.keepTensorForDebug)c.dispose();else{let[m,f]=fo(e.name,n);this.intermediateTensors[m]?this.intermediateTensors[m][f]=c:(this.intermediateTensors[m]=[],this.intermediateTensors[m][f]=c)}delete i[c.id]}else l!=null&&i[c.id]--}})}}))}async executeAsync(t,e){return this._executeAsync(t,e)}disposeIntermediateTensors(){this.intermediateTensors&&(Object.keys(this.intermediateTensors).forEach(t=>this.intermediateTensors[t].forEach(e=>e.dispose())),this.disposeTensorsMap())}disposeTensorsMap(){this.tensorsMap&&Object.keys(this.tensorsMap).forEach(t=>{this.tensorsMap[t].forEach(o=>{o&&!o.kept&&!o.isDisposed&&!this.keepIds.has(o.id)&&o.dispose()})})}getIntermediateTensors(){return this.tensorsMap}resetIntermediateTensors(){for(let t in this.intermediateTensors)this.intermediateTensors[t].forEach(e=>e.dispose()),delete this.intermediateTensors[t]}async _executeAsync(t,e,o=!1,n={},s={}){o||(t=this.mapInputs(t),this.checkInputs(t),this.checkInputShapeAndType(t),e=this.mapOutputs(e),this.checkOutputs(e));try{this.keepTensorForDebug=P().getBool("KEEP_INTERMEDIATE_TENSORS")}catch(c){console.warn(c.message)}this.resetIntermediateTensors();let a=new Tm(this.weightMap,n,s,this.functionExecutorMap);this.tensorsMap=await this.executeWithControlFlow(t,a,e,o);let i=e.map(c=>Fe(c,this.tensorsMap,a)),p=i.map(c=>c.id),u=Object.keys(t).map(c=>t[c].id);return this.keepIds=new Set([...p,...u,...this.weightIds]),this.keepTensorForDebug||this.disposeTensorsMap(),this.parent==null&&a.dispose(this.keepIds),i}async executeFunctionAsync(t,e,o){let n=t.reduce((s,a,i)=>(s[this.inputs[i].name]=a,s),{});return this._executeAsync(n,this.outputNodes,!0,e,o)}async executeWithControlFlow(t,e,o,n){let s=Object.keys(t),a=s.map(w=>this.graph.nodes[fr(w)[0]]),i=o.map(w=>fr(w)[0]),p=i.map(w=>this.graph.nodes[w]);p.length===0&&(p=this._outputs);let{usedNodes:u,missingInputs:c,dynamicNode:l,syncInputs:m}=bC(t,p,this.weightMap,this._initNodes),f=[...a,...this.graph.weights,...this._initNodes||[]].map(w=>({node:w,contexts:e.currentContext})),d=Object.assign({},this.weightMap);Object.keys(t).forEach(w=>{let[I,N]=fr(w),E=[];E[N]=t[w],d[I]=E});let h={},g=this.getFrozenTensorIds(d),x={};for(;f.length>0;){let w=this.processStack(a,f,e,d,x,g,i,h,u);await Promise.all(w)}l==null&&!n&&console.warn("This model execution did not contain any nodes with control flow or dynamic output shapes. You can use model.execute() instead.");let b=p.filter(w=>!wC(w)&&!Fe(w.name,d,e)).map(w=>w.name);if(b.length>0){let w="";throw l!=null&&(w=`Alternatively, to avoid the dynamic ops, use model.execute() and specify the inputs [${m}]`),new Error(`Cannot compute the outputs [${b}] from the provided inputs [${s}]. Consider providing the following inputs: [${c}]. ${w}`)}return d}processStack(t,e,o,n,s,a,i,p,u){let c=[];for(;e.length>0;){let l=e.pop();o.currentContext=l.contexts;let m="";if(l.node.op==="Enter"&&C("isConstant",l.node,n,o)&&([m]=fo(l.node.name,o)),n[l.node.name]==null){let f=yC(l.node,n,o,this._resourceManager);m||([m]=fo(l.node.name,o));let d=o.currentContext;y.isPromise(f)?c.push(f.then(h=>(n[m]=h,o.currentContext=d,this.checkTensorForDisposal(m,l.node,n,o,a,i,p),this.processChildNodes(l.node,e,o,n,s,u),h))):(n[m]=f,this.checkTensorForDisposal(m,l.node,n,o,a,i,p),this.processChildNodes(l.node,e,o,n,s,u))}else this.processChildNodes(l.node,e,o,n,s,u)}return c}processChildNodes(t,e,o,n,s,a){t.children.forEach(i=>{let[p]=fo(i.name,o);s[p]||!a.has(i.name)||(i.op==="Merge"?i.inputNames.some(u=>!!Fe(u,n,o))&&(s[p]=!0,e.push({contexts:o.currentContext,node:i})):i.inputNames.every(u=>!!Fe(u,n,o))&&(s[p]=!0,e.push({contexts:o.currentContext,node:i})))})}dispose(){Object.keys(this.weightMap).forEach(t=>this.weightMap[t].forEach(e=>e.dispose()))}checkInputShapeAndType(t){Object.keys(t).forEach(e=>{let o=t[e],[n]=fr(e),s=this.graph.nodes[n];if(s.attrParams.shape&&s.attrParams.shape.value){let a=s.attrParams.shape.value,i=a.length===o.shape.length&&o.shape.every((p,u)=>a[u]===-1||a[u]===p);y.assert(i,()=>`The shape of dict['${s.name}'] provided in model.execute(dict) must be [${a}], but was [${o.shape}]`)}s.attrParams.dtype&&s.attrParams.dtype.value&&y.assert(o.dtype===s.attrParams.dtype.value,()=>`The dtype of dict['${s.name}'] provided in model.execute(dict) must be ${s.attrParams.dtype.value}, but was ${o.dtype}`)})}mapInputs(t){let e={};for(let o in t)if(this._signature!=null&&this._signature.inputs!=null&&this._signature.inputs[o]!=null){let n=this._signature.inputs[o];e[n.name]=t[o]}else e[o]=t[o];return e}checkInputs(t){let e=Object.keys(t).filter(o=>{let[n]=fr(o);return this.graph.nodes[n]==null});if(e.length>0)throw new Error(`The dict provided in model.execute(dict) has keys: [${e}] that are not part of graph`)}mapOutputs(t){return t.map(e=>this._signature!=null&&this._signature.outputs!=null&&this._signature.outputs[e]!=null?this._signature.outputs[e].name:e,{})}checkOutputs(t){t.forEach(e=>{let[o]=fr(e);if(!this.graph.nodes[o])throw new Error(`The output '${e}' is not found in the graph`)})}};var Sg=class{constructor(t={},e={}){this.hashTableNameToHandle=t,this.hashTableMap=e}addHashTable(t,e){this.hashTableNameToHandle[t]=e.handle,this.hashTableMap[e.id]=e}getHashTableHandleByName(t){return this.hashTableNameToHandle[t]}getHashTableById(t){return this.hashTableMap[t]}dispose(){for(let t in this.hashTableMap)this.hashTableMap[t].clearAndClose(),delete this.hashTableMap[t];for(let t in this.hashTableNameToHandle)this.hashTableNameToHandle[t].dispose(),delete this.hashTableNameToHandle[t]}};var n7="?tfjs-format=file",s7="model.json",vg=class{constructor(t,e={},o=Op){this.modelUrl=t,this.loadOptions=e,this.version="n/a",this.io=o,e==null&&(this.loadOptions={}),this.resourceManager=new Sg}get modelVersion(){return this.version}get inputNodes(){return this.executor.inputNodes}get outputNodes(){return this.executor.outputNodes}get inputs(){return this.executor.inputs}get outputs(){return this.executor.outputs}get weights(){return this.executor.weightMap}get metadata(){return this.artifacts.userDefinedMetadata}get modelSignature(){return this.signature}get modelStructuredOutputKeys(){return this.structuredOutputKeys}findIOHandler(){let t=this.modelUrl;if(t.load!=null)this.handler=t;else if(this.loadOptions.requestInit!=null)this.handler=this.io.browserHTTPRequest(t,this.loadOptions);else{let e=this.io.getLoadHandlers(t,this.loadOptions);if(e.length===0)e.push(this.io.browserHTTPRequest(t,this.loadOptions));else if(e.length>1)throw new Error(`Found more than one (${e.length}) load handlers for URL '${[t]}'`);this.handler=e[0]}}load(){if(this.findIOHandler(),this.handler.load==null)throw new Error("Cannot proceed with model loading because the IOHandler provided does not have the `load` method implemented.");let t=this.handler.load();return y.isPromise(t)?t.then(e=>this.loadSync(e)):this.loadSync(t)}loadSync(t){this.artifacts=t;let e=this.artifacts.modelTopology,o=this.artifacts.signature;if(this.artifacts.userDefinedMetadata!=null){let s=this.artifacts.userDefinedMetadata;s.signature!=null&&(o=s.signature),s.structuredOutputKeys!=null&&(this.structuredOutputKeys=s.structuredOutputKeys)}this.signature=o,this.version=`${e.versions.producer}.${e.versions.minConsumer}`;let n=this.io.decodeWeights(this.artifacts.weightData,this.artifacts.weightSpecs);if(this.executor=new Nm(vm.Instance.transformGraph(e,this.signature)),this.executor.weightMap=this.convertTensorMapToTensorsMap(n),this.executor.resourceManager=this.resourceManager,t.modelInitializer!=null&&t.modelInitializer.node!=null){let s=vm.Instance.transformGraph(t.modelInitializer);this.initializer=new Nm(s),this.initializer.weightMap=this.executor.weightMap,this.initializer.resourceManager=this.resourceManager,this.initializer.executeAsync({},[])}return!0}async save(t,e){if(typeof t=="string"){let o=this.io.getSaveHandlers(t);if(o.length===0)throw new Error(`Cannot find any save handlers for URL '${t}'`);if(o.length>1)throw new Error(`Found more than one (${o.length}) save handlers for URL '${t}'`);t=o[0]}if(t.save==null)throw new Error("GraphModel.save() cannot proceed because the IOHandler provided does not have the `save` attribute defined.");return t.save(this.artifacts)}predict(t,e){let o=this.execute(t,this.outputNodes);if(this.structuredOutputKeys){let n=o instanceof Ut?[o]:o,s={};return n.forEach((a,i)=>s[this.structuredOutputKeys[i]]=a),s}return o}normalizeInputs(t){if(!(t instanceof Ut)&&!Array.isArray(t))return t;if(t=Array.isArray(t)?t:[t],t.length!==this.inputNodes.length)throw new Error(`Input tensor count mismatch,the graph model has ${this.inputNodes.length} placeholders, while there are ${t.length} input tensors.`);return this.inputNodes.reduce((e,o,n)=>(e[o]=t[n],e),{})}normalizeOutputs(t){return t=t||this.outputNodes,Array.isArray(t)?t:[t]}execute(t,e){t=this.normalizeInputs(t),e=this.normalizeOutputs(e);let o=this.executor.execute(t,e);return o.length>1?o:o[0]}async executeAsync(t,e){t=this.normalizeInputs(t),e=this.normalizeOutputs(e);let o=await this.executor.executeAsync(t,e);return o.length>1?o:o[0]}getIntermediateTensors(){return this.executor.getIntermediateTensors()}disposeIntermediateTensors(){this.executor.disposeIntermediateTensors()}convertTensorMapToTensorsMap(t){return Object.keys(t).reduce((e,o)=>(e[o]=[t[o]],e),{})}dispose(){this.executor.dispose(),this.initializer&&this.initializer.dispose(),this.resourceManager.dispose()}};async function km(r,t={},e=Op){if(r==null)throw new Error("modelUrl in loadGraphModel() cannot be null. Please provide a url or an IOHandler that loads the model");t==null&&(t={}),t.fromTFHub&&typeof r=="string"&&(r=a7(r));let o=new vg(r,t,e);return await o.load(),o}function a7(r){return r.endsWith("/")||(r=r+"/"),`${r}${s7}${n7}`}var CC={contours:"Identity",onsets:"Identity_2",frames:"Identity_1"},yO=1,_m=22050,vC=256,i7=Math.floor(_m/vC),u7=2,wO=_m*u7-vC,IO=30,bO=Math.floor(IO/2),Tg=IO*vC,p7=wO-Tg,SC=class{constructor(t){if(Tg%2!==0)throw new Error(`OVERLAP_LENGTH_FRAMES is not divisible by 2! Is ${Tg}`);this.model=typeof t=="string"?km(t):t}adjustNoteStart(t,e){return t.map(o=>({startTimeSeconds:o.startTimeSeconds+e,durationSeconds:o.durationSeconds,pitch_midi:o.pitchMidi,amplitude:o.amplitude,pitchBends:o.pitchBends}))}async evaluateSingleFrame(t,e){let o=await this.model,n=$t(t,e,1),s=o.execute(n,[CC.frames,CC.onsets,CC.contours]);return[s[0],s[1],s[2]]}async prepareData(t){let e=el([xr([Math.floor(Tg/2)],"float32"),We(t)]);return[Nr(Mf.frame(e,wO,p7,!0,0),-1),t.length]}unwrapOutput(t){let e=t;e=t.slice([0,bO,0],[-1,t.shape[1]-2*bO,-1]);let o=e.shape;return e.reshape([o[0]*o[1],o[2]])}async evaluateModel(t,e,o){let n;if(t instanceof Float32Array)n=t;else{if(t.sampleRate!==_m)throw new Error(`Input audio buffer is not at correct sample rate! Is ${t.sampleRate}. Should be ${_m}`);if(t.numberOfChannels!==yO)throw new Error(`Input audio buffer is not mono! Number of channels is ${t.numberOfChannels}. Should be ${yO}`);n=t.getChannelData(0)}let[s,a]=await this.prepareData(n),i=Math.floor(a*(i7/_m)),p=0;for(let u=0;u<s.shape[0];++u){o(u/s.shape[0]);let[c,l,m]=await this.evaluateSingleFrame(s,u),f=this.unwrapOutput(c),d=this.unwrapOutput(l),h=this.unwrapOutput(m),g=f.shape[0];if(!(p>=i)){if(g+p>=i){let x=i-p;f=f.slice([0,0],[x,-1]),d=d.slice([0,0],[x,-1]),h=h.slice([0,0],[x,-1])}p+=g,e(await f.array(),await d.array(),await h.array())}}o(1)}};var Ng=21,kg=22050,SO=2,Em=256,c7=Math.floor(kg/Em),vO=c7*SO,l7=kg*SO-Em,m7=Em/kg*(vO-l7/Em)+.0018,TC=87,f7=3;var d7=88,j0e=d7*f7,CO=r=>12*(Math.log2(r)-Math.log2(440))+69;var NC=r=>r*Em/kg-m7*Math.floor(r/vO);function h7(r){return r.length===0?null:r.reduce((t,e,o)=>r[t]>e?t:o,-1)}function g7(r,t){let e=[],o=[];for(let n=0;n<r.length;n++)for(let s=0;s<r[n].length;s++)r[n][s]>t&&(e.push(n),o.push(s));return[e,o]}function x7(r){let[t,e,o]=r.reduce((a,i)=>{let[p,u,c]=i.reduce((l,m)=>[l[0]+m,l[1]+m*m,l[2]+1],[0,0,0]);return[a[0]+p,a[1]+u,a[2]+c]},[0,0,0]),n=t/o,s=Math.sqrt(1/(o-1)*(e-t*t/o));return[n,s]}function kC(r){return r.reduce((t,e)=>Math.max(t,...e),0)}function y7(r){let t=r[0].map(e=>e.slice());for(let e=1;e<r.length;++e)for(let o=0;o<r[0].length;++o)for(let n=0;n<r[0][0].length;++n)t[o][n]=Math.min(t[o][n],r[e][o][n]);return t}function b7(r,t=1){let e=[];for(let o=0;o<r[0].length;++o)for(let n=0;n<r.length;++n){let s=!0;for(let a=Math.max(0,n-t);s&&a<=Math.min(r.length-1,n+t);++a)a!==n&&(s=s&&r[n][o]>r[a][o]);s&&e.push([n,o])}return e}function w7(r){let t=r[0].map(e=>e.slice());for(let e=1;e<r.length;++e)for(let o=0;o<r[0].length;++o)for(let n=0;n<r[0][0].length;++n)t[o][n]=Math.max(t[o][n],r[e][o][n]);return t}function I7(r){return r!==null}function C7(r,t,e,o){if(e){let n=CO(e)-Ng;for(let s=0;s<r.length;s++)r[s].fill(0,n);for(let s=0;s<t.length;s++)t[s].fill(0,n)}if(o){let n=CO(o)-Ng;for(let s=0;s<r.length;s++)r[s].fill(0,0,n);for(let s=0;s<t.length;s++)t[s].fill(0,0,n)}}function S7(r,t,e=2){let o=Array.from(Array(e).keys()).map(i=>i+1).map(i=>{let p=Array(i).fill(Array(t[0].length).fill(0)).concat(t),u=p.slice(i),c=p.slice(0,-i);if(u.length!==c.length)throw new Error(`nPlus length !== minusN length: ${u.length} !== ${c.length}`);return u.map((l,m)=>l.map((f,d)=>f-c[m][d]))}),n=y7(o);n=n.map(i=>i.map(p=>Math.max(p,0))),n=n.map((i,p)=>p<e?i.fill(0):i);let s=kC(r),a=kC(n);return n=n.map(i=>i.map(p=>s*p/a)),w7([r,n])}function v7(r,t,e=.5,o=.3,n=5,s=!0,a=null,i=null,p=!0,u=11){let c=o;if(c===null){let[b,w]=x7(r);c=b+w}let l=r.length;C7(t,r,a,i);let m=t;s&&(m=S7(t,r));let f=m.map(b=>b.map(()=>0));b7(m).forEach(([b,w])=>{f[b][w]=m[b][w]});let[d,h]=g7(f,e);d.reverse(),h.reverse();let g=r.map(b=>b.slice()),x=d.map((b,w)=>{let I=h[w];if(b>=l-1)return null;let N=b+1,E=0;for(;N<l-1&&E<u;)g[N][I]<c?E+=1:E=0,N+=1;if(N-=E,N-b<=n)return null;for(let A=b;A<N;++A)g[A][I]=0,I<TC&&(g[A][I+1]=0),I>0&&(g[A][I-1]=0);let $=r.slice(b,N).reduce((A,F)=>A+F[I],0)/(N-b);return{startFrame:b,durationFrames:N-b,pitchMidi:I+Ng,amplitude:$}}).filter(I7);if(p===!0)for(;kC(g)>c;){let[b,w]=g.reduce((F,O,M)=>{let L=h7(O);return O[L]>g[F[0]][F[1]]?[M,L]:F},[0,0]);g[b][w]=0;let I=b+1,N=0;for(;I<l-1&&N<u;)g[I][w]<c?N+=1:N=0,g[I][w]=0,w<TC&&(g[I][w+1]=0),w>0&&(g[I][w-1]=0),I+=1;let E=I-1-N;for(I=b-1,N=0;I>0&&N<u;)g[I][w]<c?N+=1:N=0,g[I][w]=0,w<TC&&(g[I][w+1]=0),w>0&&(g[I][w-1]=0),I-=1;let $=I+1+N;if($<0)throw new Error(`iStart is not positive! value: ${$}`);if(E>=l)throw new Error(`iEnd is past end of times. (iEnd, times.length): (${E}, ${l})`);let A=r.slice($,E).reduce((F,O)=>F+O[w],0)/(E-$);E-$<=n||x.push({startFrame:$,durationFrames:E-$,pitchMidi:w+Ng,amplitude:A})}return x}var T7=r=>r.map(t=>({pitchMidi:t.pitchMidi,amplitude:t.amplitude,pitchBends:t.pitchBends,startTimeSeconds:NC(t.startFrame),durationSeconds:NC(t.startFrame+t.durationFrames)-NC(t.startFrame)}));export{SC as BasicPitch,T7 as noteFramesToTime,v7 as outputToNotesPoly,VF as setWasmPaths,IC as tf};

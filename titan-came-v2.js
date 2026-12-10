var Zv=Object.defineProperty;var Qv=(s,e,t)=>e in s?Zv(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var Me=(s,e,t)=>Qv(s,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const l of o)if(l.type==="childList")for(const u of l.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&r(u)}).observe(document,{childList:!0,subtree:!0});function t(o){const l={};return o.integrity&&(l.integrity=o.integrity),o.referrerPolicy&&(l.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?l.credentials="include":o.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function r(o){if(o.ep)return;o.ep=!0;const l=t(o);fetch(o.href,l)}})();function wg(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var Vu={exports:{}},Qo={},Wu={exports:{}},Mt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var im;function e_(){if(im)return Mt;im=1;var s=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),u=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),f=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),m=Symbol.for("react.lazy"),_=Symbol.iterator;function x(k){return k===null||typeof k!="object"?null:(k=_&&k[_]||k["@@iterator"],typeof k=="function"?k:null)}var g={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},S=Object.assign,E={};function M(k,ie,De){this.props=k,this.context=ie,this.refs=E,this.updater=De||g}M.prototype.isReactComponent={},M.prototype.setState=function(k,ie){if(typeof k!="object"&&typeof k!="function"&&k!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,k,ie,"setState")},M.prototype.forceUpdate=function(k){this.updater.enqueueForceUpdate(this,k,"forceUpdate")};function y(){}y.prototype=M.prototype;function R(k,ie,De){this.props=k,this.context=ie,this.refs=E,this.updater=De||g}var N=R.prototype=new y;N.constructor=R,S(N,M.prototype),N.isPureReactComponent=!0;var w=Array.isArray,B=Object.prototype.hasOwnProperty,D={current:null},I={key:!0,ref:!0,__self:!0,__source:!0};function F(k,ie,De){var ee,pe={},j=null,Z=null;if(ie!=null)for(ee in ie.ref!==void 0&&(Z=ie.ref),ie.key!==void 0&&(j=""+ie.key),ie)B.call(ie,ee)&&!I.hasOwnProperty(ee)&&(pe[ee]=ie[ee]);var ue=arguments.length-2;if(ue===1)pe.children=De;else if(1<ue){for(var xe=Array(ue),Ne=0;Ne<ue;Ne++)xe[Ne]=arguments[Ne+2];pe.children=xe}if(k&&k.defaultProps)for(ee in ue=k.defaultProps,ue)pe[ee]===void 0&&(pe[ee]=ue[ee]);return{$$typeof:s,type:k,key:j,ref:Z,props:pe,_owner:D.current}}function b(k,ie){return{$$typeof:s,type:k.type,key:ie,ref:k.ref,props:k.props,_owner:k._owner}}function A(k){return typeof k=="object"&&k!==null&&k.$$typeof===s}function z(k){var ie={"=":"=0",":":"=2"};return"$"+k.replace(/[=:]/g,function(De){return ie[De]})}var J=/\/+/g;function K(k,ie){return typeof k=="object"&&k!==null&&k.key!=null?z(""+k.key):ie.toString(36)}function le(k,ie,De,ee,pe){var j=typeof k;(j==="undefined"||j==="boolean")&&(k=null);var Z=!1;if(k===null)Z=!0;else switch(j){case"string":case"number":Z=!0;break;case"object":switch(k.$$typeof){case s:case e:Z=!0}}if(Z)return Z=k,pe=pe(Z),k=ee===""?"."+K(Z,0):ee,w(pe)?(De="",k!=null&&(De=k.replace(J,"$&/")+"/"),le(pe,ie,De,"",function(Ne){return Ne})):pe!=null&&(A(pe)&&(pe=b(pe,De+(!pe.key||Z&&Z.key===pe.key?"":(""+pe.key).replace(J,"$&/")+"/")+k)),ie.push(pe)),1;if(Z=0,ee=ee===""?".":ee+":",w(k))for(var ue=0;ue<k.length;ue++){j=k[ue];var xe=ee+K(j,ue);Z+=le(j,ie,De,xe,pe)}else if(xe=x(k),typeof xe=="function")for(k=xe.call(k),ue=0;!(j=k.next()).done;)j=j.value,xe=ee+K(j,ue++),Z+=le(j,ie,De,xe,pe);else if(j==="object")throw ie=String(k),Error("Objects are not valid as a React child (found: "+(ie==="[object Object]"?"object with keys {"+Object.keys(k).join(", ")+"}":ie)+"). If you meant to render a collection of children, use an array instead.");return Z}function me(k,ie,De){if(k==null)return k;var ee=[],pe=0;return le(k,ee,"","",function(j){return ie.call(De,j,pe++)}),ee}function ae(k){if(k._status===-1){var ie=k._result;ie=ie(),ie.then(function(De){(k._status===0||k._status===-1)&&(k._status=1,k._result=De)},function(De){(k._status===0||k._status===-1)&&(k._status=2,k._result=De)}),k._status===-1&&(k._status=0,k._result=ie)}if(k._status===1)return k._result.default;throw k._result}var fe={current:null},H={transition:null},de={ReactCurrentDispatcher:fe,ReactCurrentBatchConfig:H,ReactCurrentOwner:D};function ce(){throw Error("act(...) is not supported in production builds of React.")}return Mt.Children={map:me,forEach:function(k,ie,De){me(k,function(){ie.apply(this,arguments)},De)},count:function(k){var ie=0;return me(k,function(){ie++}),ie},toArray:function(k){return me(k,function(ie){return ie})||[]},only:function(k){if(!A(k))throw Error("React.Children.only expected to receive a single React element child.");return k}},Mt.Component=M,Mt.Fragment=t,Mt.Profiler=o,Mt.PureComponent=R,Mt.StrictMode=r,Mt.Suspense=f,Mt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=de,Mt.act=ce,Mt.cloneElement=function(k,ie,De){if(k==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+k+".");var ee=S({},k.props),pe=k.key,j=k.ref,Z=k._owner;if(ie!=null){if(ie.ref!==void 0&&(j=ie.ref,Z=D.current),ie.key!==void 0&&(pe=""+ie.key),k.type&&k.type.defaultProps)var ue=k.type.defaultProps;for(xe in ie)B.call(ie,xe)&&!I.hasOwnProperty(xe)&&(ee[xe]=ie[xe]===void 0&&ue!==void 0?ue[xe]:ie[xe])}var xe=arguments.length-2;if(xe===1)ee.children=De;else if(1<xe){ue=Array(xe);for(var Ne=0;Ne<xe;Ne++)ue[Ne]=arguments[Ne+2];ee.children=ue}return{$$typeof:s,type:k.type,key:pe,ref:j,props:ee,_owner:Z}},Mt.createContext=function(k){return k={$$typeof:u,_currentValue:k,_currentValue2:k,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},k.Provider={$$typeof:l,_context:k},k.Consumer=k},Mt.createElement=F,Mt.createFactory=function(k){var ie=F.bind(null,k);return ie.type=k,ie},Mt.createRef=function(){return{current:null}},Mt.forwardRef=function(k){return{$$typeof:h,render:k}},Mt.isValidElement=A,Mt.lazy=function(k){return{$$typeof:m,_payload:{_status:-1,_result:k},_init:ae}},Mt.memo=function(k,ie){return{$$typeof:p,type:k,compare:ie===void 0?null:ie}},Mt.startTransition=function(k){var ie=H.transition;H.transition={};try{k()}finally{H.transition=ie}},Mt.unstable_act=ce,Mt.useCallback=function(k,ie){return fe.current.useCallback(k,ie)},Mt.useContext=function(k){return fe.current.useContext(k)},Mt.useDebugValue=function(){},Mt.useDeferredValue=function(k){return fe.current.useDeferredValue(k)},Mt.useEffect=function(k,ie){return fe.current.useEffect(k,ie)},Mt.useId=function(){return fe.current.useId()},Mt.useImperativeHandle=function(k,ie,De){return fe.current.useImperativeHandle(k,ie,De)},Mt.useInsertionEffect=function(k,ie){return fe.current.useInsertionEffect(k,ie)},Mt.useLayoutEffect=function(k,ie){return fe.current.useLayoutEffect(k,ie)},Mt.useMemo=function(k,ie){return fe.current.useMemo(k,ie)},Mt.useReducer=function(k,ie,De){return fe.current.useReducer(k,ie,De)},Mt.useRef=function(k){return fe.current.useRef(k)},Mt.useState=function(k){return fe.current.useState(k)},Mt.useSyncExternalStore=function(k,ie,De){return fe.current.useSyncExternalStore(k,ie,De)},Mt.useTransition=function(){return fe.current.useTransition()},Mt.version="18.3.1",Mt}var rm;function md(){return rm||(rm=1,Wu.exports=e_()),Wu.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var sm;function t_(){if(sm)return Qo;sm=1;var s=md(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,o=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function u(h,f,p){var m,_={},x=null,g=null;p!==void 0&&(x=""+p),f.key!==void 0&&(x=""+f.key),f.ref!==void 0&&(g=f.ref);for(m in f)r.call(f,m)&&!l.hasOwnProperty(m)&&(_[m]=f[m]);if(h&&h.defaultProps)for(m in f=h.defaultProps,f)_[m]===void 0&&(_[m]=f[m]);return{$$typeof:e,type:h,key:x,ref:g,props:_,_owner:o.current}}return Qo.Fragment=t,Qo.jsx=u,Qo.jsxs=u,Qo}var om;function n_(){return om||(om=1,Vu.exports=t_()),Vu.exports}var L=n_(),Ft=md();const i_=wg(Ft);var El={},ju={exports:{}},Wn={},Xu={exports:{}},qu={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var am;function r_(){return am||(am=1,(function(s){function e(H,de){var ce=H.length;H.push(de);e:for(;0<ce;){var k=ce-1>>>1,ie=H[k];if(0<o(ie,de))H[k]=de,H[ce]=ie,ce=k;else break e}}function t(H){return H.length===0?null:H[0]}function r(H){if(H.length===0)return null;var de=H[0],ce=H.pop();if(ce!==de){H[0]=ce;e:for(var k=0,ie=H.length,De=ie>>>1;k<De;){var ee=2*(k+1)-1,pe=H[ee],j=ee+1,Z=H[j];if(0>o(pe,ce))j<ie&&0>o(Z,pe)?(H[k]=Z,H[j]=ce,k=j):(H[k]=pe,H[ee]=ce,k=ee);else if(j<ie&&0>o(Z,ce))H[k]=Z,H[j]=ce,k=j;else break e}}return de}function o(H,de){var ce=H.sortIndex-de.sortIndex;return ce!==0?ce:H.id-de.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;s.unstable_now=function(){return l.now()}}else{var u=Date,h=u.now();s.unstable_now=function(){return u.now()-h}}var f=[],p=[],m=1,_=null,x=3,g=!1,S=!1,E=!1,M=typeof setTimeout=="function"?setTimeout:null,y=typeof clearTimeout=="function"?clearTimeout:null,R=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function N(H){for(var de=t(p);de!==null;){if(de.callback===null)r(p);else if(de.startTime<=H)r(p),de.sortIndex=de.expirationTime,e(f,de);else break;de=t(p)}}function w(H){if(E=!1,N(H),!S)if(t(f)!==null)S=!0,ae(B);else{var de=t(p);de!==null&&fe(w,de.startTime-H)}}function B(H,de){S=!1,E&&(E=!1,y(F),F=-1),g=!0;var ce=x;try{for(N(de),_=t(f);_!==null&&(!(_.expirationTime>de)||H&&!z());){var k=_.callback;if(typeof k=="function"){_.callback=null,x=_.priorityLevel;var ie=k(_.expirationTime<=de);de=s.unstable_now(),typeof ie=="function"?_.callback=ie:_===t(f)&&r(f),N(de)}else r(f);_=t(f)}if(_!==null)var De=!0;else{var ee=t(p);ee!==null&&fe(w,ee.startTime-de),De=!1}return De}finally{_=null,x=ce,g=!1}}var D=!1,I=null,F=-1,b=5,A=-1;function z(){return!(s.unstable_now()-A<b)}function J(){if(I!==null){var H=s.unstable_now();A=H;var de=!0;try{de=I(!0,H)}finally{de?K():(D=!1,I=null)}}else D=!1}var K;if(typeof R=="function")K=function(){R(J)};else if(typeof MessageChannel<"u"){var le=new MessageChannel,me=le.port2;le.port1.onmessage=J,K=function(){me.postMessage(null)}}else K=function(){M(J,0)};function ae(H){I=H,D||(D=!0,K())}function fe(H,de){F=M(function(){H(s.unstable_now())},de)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(H){H.callback=null},s.unstable_continueExecution=function(){S||g||(S=!0,ae(B))},s.unstable_forceFrameRate=function(H){0>H||125<H?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):b=0<H?Math.floor(1e3/H):5},s.unstable_getCurrentPriorityLevel=function(){return x},s.unstable_getFirstCallbackNode=function(){return t(f)},s.unstable_next=function(H){switch(x){case 1:case 2:case 3:var de=3;break;default:de=x}var ce=x;x=de;try{return H()}finally{x=ce}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function(H,de){switch(H){case 1:case 2:case 3:case 4:case 5:break;default:H=3}var ce=x;x=H;try{return de()}finally{x=ce}},s.unstable_scheduleCallback=function(H,de,ce){var k=s.unstable_now();switch(typeof ce=="object"&&ce!==null?(ce=ce.delay,ce=typeof ce=="number"&&0<ce?k+ce:k):ce=k,H){case 1:var ie=-1;break;case 2:ie=250;break;case 5:ie=1073741823;break;case 4:ie=1e4;break;default:ie=5e3}return ie=ce+ie,H={id:m++,callback:de,priorityLevel:H,startTime:ce,expirationTime:ie,sortIndex:-1},ce>k?(H.sortIndex=ce,e(p,H),t(f)===null&&H===t(p)&&(E?(y(F),F=-1):E=!0,fe(w,ce-k))):(H.sortIndex=ie,e(f,H),S||g||(S=!0,ae(B))),H},s.unstable_shouldYield=z,s.unstable_wrapCallback=function(H){var de=x;return function(){var ce=x;x=de;try{return H.apply(this,arguments)}finally{x=ce}}}})(qu)),qu}var lm;function s_(){return lm||(lm=1,Xu.exports=r_()),Xu.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var cm;function o_(){if(cm)return Wn;cm=1;var s=md(),e=s_();function t(n){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+n,a=1;a<arguments.length;a++)i+="&args[]="+encodeURIComponent(arguments[a]);return"Minified React error #"+n+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,o={};function l(n,i){u(n,i),u(n+"Capture",i)}function u(n,i){for(o[n]=i,n=0;n<i.length;n++)r.add(i[n])}var h=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),f=Object.prototype.hasOwnProperty,p=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,m={},_={};function x(n){return f.call(_,n)?!0:f.call(m,n)?!1:p.test(n)?_[n]=!0:(m[n]=!0,!1)}function g(n,i,a,c){if(a!==null&&a.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return c?!1:a!==null?!a.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function S(n,i,a,c){if(i===null||typeof i>"u"||g(n,i,a,c))return!0;if(c)return!1;if(a!==null)switch(a.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function E(n,i,a,c,d,v,T){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=c,this.attributeNamespace=d,this.mustUseProperty=a,this.propertyName=n,this.type=i,this.sanitizeURL=v,this.removeEmptyString=T}var M={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){M[n]=new E(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var i=n[0];M[i]=new E(i,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){M[n]=new E(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){M[n]=new E(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){M[n]=new E(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){M[n]=new E(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){M[n]=new E(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){M[n]=new E(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){M[n]=new E(n,5,!1,n.toLowerCase(),null,!1,!1)});var y=/[\-:]([a-z])/g;function R(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var i=n.replace(y,R);M[i]=new E(i,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var i=n.replace(y,R);M[i]=new E(i,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var i=n.replace(y,R);M[i]=new E(i,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){M[n]=new E(n,1,!1,n.toLowerCase(),null,!1,!1)}),M.xlinkHref=new E("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){M[n]=new E(n,1,!1,n.toLowerCase(),null,!0,!0)});function N(n,i,a,c){var d=M.hasOwnProperty(i)?M[i]:null;(d!==null?d.type!==0:c||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(S(i,a,d,c)&&(a=null),c||d===null?x(i)&&(a===null?n.removeAttribute(i):n.setAttribute(i,""+a)):d.mustUseProperty?n[d.propertyName]=a===null?d.type===3?!1:"":a:(i=d.attributeName,c=d.attributeNamespace,a===null?n.removeAttribute(i):(d=d.type,a=d===3||d===4&&a===!0?"":""+a,c?n.setAttributeNS(c,i,a):n.setAttribute(i,a))))}var w=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,B=Symbol.for("react.element"),D=Symbol.for("react.portal"),I=Symbol.for("react.fragment"),F=Symbol.for("react.strict_mode"),b=Symbol.for("react.profiler"),A=Symbol.for("react.provider"),z=Symbol.for("react.context"),J=Symbol.for("react.forward_ref"),K=Symbol.for("react.suspense"),le=Symbol.for("react.suspense_list"),me=Symbol.for("react.memo"),ae=Symbol.for("react.lazy"),fe=Symbol.for("react.offscreen"),H=Symbol.iterator;function de(n){return n===null||typeof n!="object"?null:(n=H&&n[H]||n["@@iterator"],typeof n=="function"?n:null)}var ce=Object.assign,k;function ie(n){if(k===void 0)try{throw Error()}catch(a){var i=a.stack.trim().match(/\n( *(at )?)/);k=i&&i[1]||""}return`
`+k+n}var De=!1;function ee(n,i){if(!n||De)return"";De=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(re){var c=re}Reflect.construct(n,[],i)}else{try{i.call()}catch(re){c=re}n.call(i.prototype)}else{try{throw Error()}catch(re){c=re}n()}}catch(re){if(re&&c&&typeof re.stack=="string"){for(var d=re.stack.split(`
`),v=c.stack.split(`
`),T=d.length-1,O=v.length-1;1<=T&&0<=O&&d[T]!==v[O];)O--;for(;1<=T&&0<=O;T--,O--)if(d[T]!==v[O]){if(T!==1||O!==1)do if(T--,O--,0>O||d[T]!==v[O]){var V=`
`+d[T].replace(" at new "," at ");return n.displayName&&V.includes("<anonymous>")&&(V=V.replace("<anonymous>",n.displayName)),V}while(1<=T&&0<=O);break}}}finally{De=!1,Error.prepareStackTrace=a}return(n=n?n.displayName||n.name:"")?ie(n):""}function pe(n){switch(n.tag){case 5:return ie(n.type);case 16:return ie("Lazy");case 13:return ie("Suspense");case 19:return ie("SuspenseList");case 0:case 2:case 15:return n=ee(n.type,!1),n;case 11:return n=ee(n.type.render,!1),n;case 1:return n=ee(n.type,!0),n;default:return""}}function j(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case I:return"Fragment";case D:return"Portal";case b:return"Profiler";case F:return"StrictMode";case K:return"Suspense";case le:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case z:return(n.displayName||"Context")+".Consumer";case A:return(n._context.displayName||"Context")+".Provider";case J:var i=n.render;return n=n.displayName,n||(n=i.displayName||i.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case me:return i=n.displayName||null,i!==null?i:j(n.type)||"Memo";case ae:i=n._payload,n=n._init;try{return j(n(i))}catch{}}return null}function Z(n){var i=n.type;switch(n.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=i.render,n=n.displayName||n.name||"",i.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return j(i);case 8:return i===F?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function ue(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function xe(n){var i=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function Ne(n){var i=xe(n)?"checked":"value",a=Object.getOwnPropertyDescriptor(n.constructor.prototype,i),c=""+n[i];if(!n.hasOwnProperty(i)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var d=a.get,v=a.set;return Object.defineProperty(n,i,{configurable:!0,get:function(){return d.call(this)},set:function(T){c=""+T,v.call(this,T)}}),Object.defineProperty(n,i,{enumerable:a.enumerable}),{getValue:function(){return c},setValue:function(T){c=""+T},stopTracking:function(){n._valueTracker=null,delete n[i]}}}}function ot(n){n._valueTracker||(n._valueTracker=Ne(n))}function ze(n){if(!n)return!1;var i=n._valueTracker;if(!i)return!0;var a=i.getValue(),c="";return n&&(c=xe(n)?n.checked?"true":"false":n.value),n=c,n!==a?(i.setValue(n),!0):!1}function Ze(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function W(n,i){var a=i.checked;return ce({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:a??n._wrapperState.initialChecked})}function It(n,i){var a=i.defaultValue==null?"":i.defaultValue,c=i.checked!=null?i.checked:i.defaultChecked;a=ue(i.value!=null?i.value:a),n._wrapperState={initialChecked:c,initialValue:a,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function vt(n,i){i=i.checked,i!=null&&N(n,"checked",i,!1)}function mt(n,i){vt(n,i);var a=ue(i.value),c=i.type;if(a!=null)c==="number"?(a===0&&n.value===""||n.value!=a)&&(n.value=""+a):n.value!==""+a&&(n.value=""+a);else if(c==="submit"||c==="reset"){n.removeAttribute("value");return}i.hasOwnProperty("value")?Ct(n,i.type,a):i.hasOwnProperty("defaultValue")&&Ct(n,i.type,ue(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(n.defaultChecked=!!i.defaultChecked)}function et(n,i,a){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var c=i.type;if(!(c!=="submit"&&c!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+n._wrapperState.initialValue,a||i===n.value||(n.value=i),n.defaultValue=i}a=n.name,a!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,a!==""&&(n.name=a)}function Ct(n,i,a){(i!=="number"||Ze(n.ownerDocument)!==n)&&(a==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+a&&(n.defaultValue=""+a))}var Qe=Array.isArray;function U(n,i,a,c){if(n=n.options,i){i={};for(var d=0;d<a.length;d++)i["$"+a[d]]=!0;for(a=0;a<n.length;a++)d=i.hasOwnProperty("$"+n[a].value),n[a].selected!==d&&(n[a].selected=d),d&&c&&(n[a].defaultSelected=!0)}else{for(a=""+ue(a),i=null,d=0;d<n.length;d++){if(n[d].value===a){n[d].selected=!0,c&&(n[d].defaultSelected=!0);return}i!==null||n[d].disabled||(i=n[d])}i!==null&&(i.selected=!0)}}function C(n,i){if(i.dangerouslySetInnerHTML!=null)throw Error(t(91));return ce({},i,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function te(n,i){var a=i.value;if(a==null){if(a=i.children,i=i.defaultValue,a!=null){if(i!=null)throw Error(t(92));if(Qe(a)){if(1<a.length)throw Error(t(93));a=a[0]}i=a}i==null&&(i=""),a=i}n._wrapperState={initialValue:ue(a)}}function ye(n,i){var a=ue(i.value),c=ue(i.defaultValue);a!=null&&(a=""+a,a!==n.value&&(n.value=a),i.defaultValue==null&&n.defaultValue!==a&&(n.defaultValue=a)),c!=null&&(n.defaultValue=""+c)}function Se(n){var i=n.textContent;i===n._wrapperState.initialValue&&i!==""&&i!==null&&(n.value=i)}function ve(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function je(n,i){return n==null||n==="http://www.w3.org/1999/xhtml"?ve(i):n==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Ee,Le=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,a,c,d){MSApp.execUnsafeLocalFunction(function(){return n(i,a,c,d)})}:n})(function(n,i){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=i;else{for(Ee=Ee||document.createElement("div"),Ee.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=Ee.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;i.firstChild;)n.appendChild(i.firstChild)}});function nt(n,i){if(i){var a=n.firstChild;if(a&&a===n.lastChild&&a.nodeType===3){a.nodeValue=i;return}}n.textContent=i}var Ae={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Be=["Webkit","ms","Moz","O"];Object.keys(Ae).forEach(function(n){Be.forEach(function(i){i=i+n.charAt(0).toUpperCase()+n.substring(1),Ae[i]=Ae[n]})});function tt(n,i,a){return i==null||typeof i=="boolean"||i===""?"":a||typeof i!="number"||i===0||Ae.hasOwnProperty(n)&&Ae[n]?(""+i).trim():i+"px"}function lt(n,i){n=n.style;for(var a in i)if(i.hasOwnProperty(a)){var c=a.indexOf("--")===0,d=tt(a,i[a],c);a==="float"&&(a="cssFloat"),c?n.setProperty(a,d):n[a]=d}}var He=ce({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function xt(n,i){if(i){if(He[n]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(t(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(t(61))}if(i.style!=null&&typeof i.style!="object")throw Error(t(62))}}function ft(n,i){if(n.indexOf("-")===-1)return typeof i.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Nt=null;function q(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Ie=null,he=null,_e=null;function Oe(n){if(n=ko(n)){if(typeof Ie!="function")throw Error(t(280));var i=n.stateNode;i&&(i=za(i),Ie(n.stateNode,n.type,i))}}function Fe(n){he?_e?_e.push(n):_e=[n]:he=n}function pt(){if(he){var n=he,i=_e;if(_e=he=null,Oe(n),i)for(n=0;n<i.length;n++)Oe(i[n])}}function Vt(n,i){return n(i)}function tn(){}var Et=!1;function On(n,i,a){if(Et)return n(i,a);Et=!0;try{return Vt(n,i,a)}finally{Et=!1,(he!==null||_e!==null)&&(tn(),pt())}}function bn(n,i){var a=n.stateNode;if(a===null)return null;var c=za(a);if(c===null)return null;a=c[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(c=!c.disabled)||(n=n.type,c=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!c;break e;default:n=!1}if(n)return null;if(a&&typeof a!="function")throw Error(t(231,i,typeof a));return a}var xs=!1;if(h)try{var lr={};Object.defineProperty(lr,"passive",{get:function(){xs=!0}}),window.addEventListener("test",lr,lr),window.removeEventListener("test",lr,lr)}catch{xs=!1}function Oi(n,i,a,c,d,v,T,O,V){var re=Array.prototype.slice.call(arguments,3);try{i.apply(a,re)}catch(Te){this.onError(Te)}}var ki=!1,Vr=null,Wr=!1,cr=null,ya={onError:function(n){ki=!0,Vr=n}};function Ms(n,i,a,c,d,v,T,O,V){ki=!1,Vr=null,Oi.apply(ya,arguments)}function xa(n,i,a,c,d,v,T,O,V){if(Ms.apply(this,arguments),ki){if(ki){var re=Vr;ki=!1,Vr=null}else throw Error(t(198));Wr||(Wr=!0,cr=re)}}function Ci(n){var i=n,a=n;if(n.alternate)for(;i.return;)i=i.return;else{n=i;do i=n,(i.flags&4098)!==0&&(a=i.return),n=i.return;while(n)}return i.tag===3?a:null}function Ma(n){if(n.tag===13){var i=n.memoizedState;if(i===null&&(n=n.alternate,n!==null&&(i=n.memoizedState)),i!==null)return i.dehydrated}return null}function Sa(n){if(Ci(n)!==n)throw Error(t(188))}function hc(n){var i=n.alternate;if(!i){if(i=Ci(n),i===null)throw Error(t(188));return i!==n?null:n}for(var a=n,c=i;;){var d=a.return;if(d===null)break;var v=d.alternate;if(v===null){if(c=d.return,c!==null){a=c;continue}break}if(d.child===v.child){for(v=d.child;v;){if(v===a)return Sa(d),n;if(v===c)return Sa(d),i;v=v.sibling}throw Error(t(188))}if(a.return!==c.return)a=d,c=v;else{for(var T=!1,O=d.child;O;){if(O===a){T=!0,a=d,c=v;break}if(O===c){T=!0,c=d,a=v;break}O=O.sibling}if(!T){for(O=v.child;O;){if(O===a){T=!0,a=v,c=d;break}if(O===c){T=!0,c=v,a=d;break}O=O.sibling}if(!T)throw Error(t(189))}}if(a.alternate!==c)throw Error(t(190))}if(a.tag!==3)throw Error(t(188));return a.stateNode.current===a?n:i}function P(n){return n=hc(n),n!==null?Y(n):null}function Y(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var i=Y(n);if(i!==null)return i;n=n.sibling}return null}var se=e.unstable_scheduleCallback,oe=e.unstable_cancelCallback,$=e.unstable_shouldYield,Pe=e.unstable_requestPaint,Re=e.unstable_now,Ye=e.unstable_getCurrentPriorityLevel,Xe=e.unstable_ImmediatePriority,ct=e.unstable_UserBlockingPriority,ht=e.unstable_NormalPriority,$e=e.unstable_LowPriority,wt=e.unstable_IdlePriority,Pt=null,St=null;function xn(n){if(St&&typeof St.onCommitFiberRoot=="function")try{St.onCommitFiberRoot(Pt,n,void 0,(n.current.flags&128)===128)}catch{}}var gt=Math.clz32?Math.clz32:Rt,Je=Math.log,hi=Math.LN2;function Rt(n){return n>>>=0,n===0?32:31-(Je(n)/hi|0)|0}var Mn=64,di=4194304;function nn(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Ri(n,i){var a=n.pendingLanes;if(a===0)return 0;var c=0,d=n.suspendedLanes,v=n.pingedLanes,T=a&268435455;if(T!==0){var O=T&~d;O!==0?c=nn(O):(v&=T,v!==0&&(c=nn(v)))}else T=a&~d,T!==0?c=nn(T):v!==0&&(c=nn(v));if(c===0)return 0;if(i!==0&&i!==c&&(i&d)===0&&(d=c&-c,v=i&-i,d>=v||d===16&&(v&4194240)!==0))return i;if((c&4)!==0&&(c|=a&16),i=n.entangledLanes,i!==0)for(n=n.entanglements,i&=c;0<i;)a=31-gt(i),d=1<<a,c|=n[a],i&=~d;return c}function Bt(n,i){switch(n){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function ti(n,i){for(var a=n.suspendedLanes,c=n.pingedLanes,d=n.expirationTimes,v=n.pendingLanes;0<v;){var T=31-gt(v),O=1<<T,V=d[T];V===-1?((O&a)===0||(O&c)!==0)&&(d[T]=Bt(O,i)):V<=i&&(n.expiredLanes|=O),v&=~O}}function zi(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Pn(){var n=Mn;return Mn<<=1,(Mn&4194240)===0&&(Mn=64),n}function ni(n){for(var i=[],a=0;31>a;a++)i.push(n);return i}function kn(n,i,a){n.pendingLanes|=i,i!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,i=31-gt(i),n[i]=a}function wa(n,i){var a=n.pendingLanes&~i;n.pendingLanes=i,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=i,n.mutableReadLanes&=i,n.entangledLanes&=i,i=n.entanglements;var c=n.eventTimes;for(n=n.expirationTimes;0<a;){var d=31-gt(a),v=1<<d;i[d]=0,c[d]=-1,n[d]=-1,a&=~v}}function dc(n,i){var a=n.entangledLanes|=i;for(n=n.entanglements;a;){var c=31-gt(a),d=1<<c;d&i|n[c]&i&&(n[c]|=i),a&=~d}}var Ut=0;function Id(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var Ud,fc,Fd,Od,kd,pc=!1,Ea=[],ur=null,hr=null,dr=null,So=new Map,wo=new Map,fr=[],x0="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function zd(n,i){switch(n){case"focusin":case"focusout":ur=null;break;case"dragenter":case"dragleave":hr=null;break;case"mouseover":case"mouseout":dr=null;break;case"pointerover":case"pointerout":So.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":wo.delete(i.pointerId)}}function Eo(n,i,a,c,d,v){return n===null||n.nativeEvent!==v?(n={blockedOn:i,domEventName:a,eventSystemFlags:c,nativeEvent:v,targetContainers:[d]},i!==null&&(i=ko(i),i!==null&&fc(i)),n):(n.eventSystemFlags|=c,i=n.targetContainers,d!==null&&i.indexOf(d)===-1&&i.push(d),n)}function M0(n,i,a,c,d){switch(i){case"focusin":return ur=Eo(ur,n,i,a,c,d),!0;case"dragenter":return hr=Eo(hr,n,i,a,c,d),!0;case"mouseover":return dr=Eo(dr,n,i,a,c,d),!0;case"pointerover":var v=d.pointerId;return So.set(v,Eo(So.get(v)||null,n,i,a,c,d)),!0;case"gotpointercapture":return v=d.pointerId,wo.set(v,Eo(wo.get(v)||null,n,i,a,c,d)),!0}return!1}function Bd(n){var i=jr(n.target);if(i!==null){var a=Ci(i);if(a!==null){if(i=a.tag,i===13){if(i=Ma(a),i!==null){n.blockedOn=i,kd(n.priority,function(){Fd(a)});return}}else if(i===3&&a.stateNode.current.memoizedState.isDehydrated){n.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}n.blockedOn=null}function Ta(n){if(n.blockedOn!==null)return!1;for(var i=n.targetContainers;0<i.length;){var a=gc(n.domEventName,n.eventSystemFlags,i[0],n.nativeEvent);if(a===null){a=n.nativeEvent;var c=new a.constructor(a.type,a);Nt=c,a.target.dispatchEvent(c),Nt=null}else return i=ko(a),i!==null&&fc(i),n.blockedOn=a,!1;i.shift()}return!0}function Gd(n,i,a){Ta(n)&&a.delete(i)}function S0(){pc=!1,ur!==null&&Ta(ur)&&(ur=null),hr!==null&&Ta(hr)&&(hr=null),dr!==null&&Ta(dr)&&(dr=null),So.forEach(Gd),wo.forEach(Gd)}function To(n,i){n.blockedOn===i&&(n.blockedOn=null,pc||(pc=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,S0)))}function Ao(n){function i(d){return To(d,n)}if(0<Ea.length){To(Ea[0],n);for(var a=1;a<Ea.length;a++){var c=Ea[a];c.blockedOn===n&&(c.blockedOn=null)}}for(ur!==null&&To(ur,n),hr!==null&&To(hr,n),dr!==null&&To(dr,n),So.forEach(i),wo.forEach(i),a=0;a<fr.length;a++)c=fr[a],c.blockedOn===n&&(c.blockedOn=null);for(;0<fr.length&&(a=fr[0],a.blockedOn===null);)Bd(a),a.blockedOn===null&&fr.shift()}var Ss=w.ReactCurrentBatchConfig,Aa=!0;function w0(n,i,a,c){var d=Ut,v=Ss.transition;Ss.transition=null;try{Ut=1,mc(n,i,a,c)}finally{Ut=d,Ss.transition=v}}function E0(n,i,a,c){var d=Ut,v=Ss.transition;Ss.transition=null;try{Ut=4,mc(n,i,a,c)}finally{Ut=d,Ss.transition=v}}function mc(n,i,a,c){if(Aa){var d=gc(n,i,a,c);if(d===null)Dc(n,i,c,Ca,a),zd(n,c);else if(M0(d,n,i,a,c))c.stopPropagation();else if(zd(n,c),i&4&&-1<x0.indexOf(n)){for(;d!==null;){var v=ko(d);if(v!==null&&Ud(v),v=gc(n,i,a,c),v===null&&Dc(n,i,c,Ca,a),v===d)break;d=v}d!==null&&c.stopPropagation()}else Dc(n,i,c,null,a)}}var Ca=null;function gc(n,i,a,c){if(Ca=null,n=q(c),n=jr(n),n!==null)if(i=Ci(n),i===null)n=null;else if(a=i.tag,a===13){if(n=Ma(i),n!==null)return n;n=null}else if(a===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;n=null}else i!==n&&(n=null);return Ca=n,null}function Hd(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Ye()){case Xe:return 1;case ct:return 4;case ht:case $e:return 16;case wt:return 536870912;default:return 16}default:return 16}}var pr=null,vc=null,Ra=null;function Vd(){if(Ra)return Ra;var n,i=vc,a=i.length,c,d="value"in pr?pr.value:pr.textContent,v=d.length;for(n=0;n<a&&i[n]===d[n];n++);var T=a-n;for(c=1;c<=T&&i[a-c]===d[v-c];c++);return Ra=d.slice(n,1<c?1-c:void 0)}function ba(n){var i=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&i===13&&(n=13)):n=i,n===10&&(n=13),32<=n||n===13?n:0}function Pa(){return!0}function Wd(){return!1}function Yn(n){function i(a,c,d,v,T){this._reactName=a,this._targetInst=d,this.type=c,this.nativeEvent=v,this.target=T,this.currentTarget=null;for(var O in n)n.hasOwnProperty(O)&&(a=n[O],this[O]=a?a(v):v[O]);return this.isDefaultPrevented=(v.defaultPrevented!=null?v.defaultPrevented:v.returnValue===!1)?Pa:Wd,this.isPropagationStopped=Wd,this}return ce(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Pa)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Pa)},persist:function(){},isPersistent:Pa}),i}var ws={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},_c=Yn(ws),Co=ce({},ws,{view:0,detail:0}),T0=Yn(Co),yc,xc,Ro,La=ce({},Co,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Sc,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Ro&&(Ro&&n.type==="mousemove"?(yc=n.screenX-Ro.screenX,xc=n.screenY-Ro.screenY):xc=yc=0,Ro=n),yc)},movementY:function(n){return"movementY"in n?n.movementY:xc}}),jd=Yn(La),A0=ce({},La,{dataTransfer:0}),C0=Yn(A0),R0=ce({},Co,{relatedTarget:0}),Mc=Yn(R0),b0=ce({},ws,{animationName:0,elapsedTime:0,pseudoElement:0}),P0=Yn(b0),L0=ce({},ws,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),N0=Yn(L0),D0=ce({},ws,{data:0}),Xd=Yn(D0),I0={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},U0={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},F0={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function O0(n){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(n):(n=F0[n])?!!i[n]:!1}function Sc(){return O0}var k0=ce({},Co,{key:function(n){if(n.key){var i=I0[n.key]||n.key;if(i!=="Unidentified")return i}return n.type==="keypress"?(n=ba(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?U0[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Sc,charCode:function(n){return n.type==="keypress"?ba(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?ba(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),z0=Yn(k0),B0=ce({},La,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),qd=Yn(B0),G0=ce({},Co,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Sc}),H0=Yn(G0),V0=ce({},ws,{propertyName:0,elapsedTime:0,pseudoElement:0}),W0=Yn(V0),j0=ce({},La,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),X0=Yn(j0),q0=[9,13,27,32],wc=h&&"CompositionEvent"in window,bo=null;h&&"documentMode"in document&&(bo=document.documentMode);var Y0=h&&"TextEvent"in window&&!bo,Yd=h&&(!wc||bo&&8<bo&&11>=bo),$d=" ",Kd=!1;function Jd(n,i){switch(n){case"keyup":return q0.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Zd(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var Es=!1;function $0(n,i){switch(n){case"compositionend":return Zd(i);case"keypress":return i.which!==32?null:(Kd=!0,$d);case"textInput":return n=i.data,n===$d&&Kd?null:n;default:return null}}function K0(n,i){if(Es)return n==="compositionend"||!wc&&Jd(n,i)?(n=Vd(),Ra=vc=pr=null,Es=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return Yd&&i.locale!=="ko"?null:i.data;default:return null}}var J0={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Qd(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i==="input"?!!J0[n.type]:i==="textarea"}function ef(n,i,a,c){Fe(c),i=Fa(i,"onChange"),0<i.length&&(a=new _c("onChange","change",null,a,c),n.push({event:a,listeners:i}))}var Po=null,Lo=null;function Z0(n){yf(n,0)}function Na(n){var i=bs(n);if(ze(i))return n}function Q0(n,i){if(n==="change")return i}var tf=!1;if(h){var Ec;if(h){var Tc="oninput"in document;if(!Tc){var nf=document.createElement("div");nf.setAttribute("oninput","return;"),Tc=typeof nf.oninput=="function"}Ec=Tc}else Ec=!1;tf=Ec&&(!document.documentMode||9<document.documentMode)}function rf(){Po&&(Po.detachEvent("onpropertychange",sf),Lo=Po=null)}function sf(n){if(n.propertyName==="value"&&Na(Lo)){var i=[];ef(i,Lo,n,q(n)),On(Z0,i)}}function ev(n,i,a){n==="focusin"?(rf(),Po=i,Lo=a,Po.attachEvent("onpropertychange",sf)):n==="focusout"&&rf()}function tv(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Na(Lo)}function nv(n,i){if(n==="click")return Na(i)}function iv(n,i){if(n==="input"||n==="change")return Na(i)}function rv(n,i){return n===i&&(n!==0||1/n===1/i)||n!==n&&i!==i}var fi=typeof Object.is=="function"?Object.is:rv;function No(n,i){if(fi(n,i))return!0;if(typeof n!="object"||n===null||typeof i!="object"||i===null)return!1;var a=Object.keys(n),c=Object.keys(i);if(a.length!==c.length)return!1;for(c=0;c<a.length;c++){var d=a[c];if(!f.call(i,d)||!fi(n[d],i[d]))return!1}return!0}function of(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function af(n,i){var a=of(n);n=0;for(var c;a;){if(a.nodeType===3){if(c=n+a.textContent.length,n<=i&&c>=i)return{node:a,offset:i-n};n=c}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=of(a)}}function lf(n,i){return n&&i?n===i?!0:n&&n.nodeType===3?!1:i&&i.nodeType===3?lf(n,i.parentNode):"contains"in n?n.contains(i):n.compareDocumentPosition?!!(n.compareDocumentPosition(i)&16):!1:!1}function cf(){for(var n=window,i=Ze();i instanceof n.HTMLIFrameElement;){try{var a=typeof i.contentWindow.location.href=="string"}catch{a=!1}if(a)n=i.contentWindow;else break;i=Ze(n.document)}return i}function Ac(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i&&(i==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||i==="textarea"||n.contentEditable==="true")}function sv(n){var i=cf(),a=n.focusedElem,c=n.selectionRange;if(i!==a&&a&&a.ownerDocument&&lf(a.ownerDocument.documentElement,a)){if(c!==null&&Ac(a)){if(i=c.start,n=c.end,n===void 0&&(n=i),"selectionStart"in a)a.selectionStart=i,a.selectionEnd=Math.min(n,a.value.length);else if(n=(i=a.ownerDocument||document)&&i.defaultView||window,n.getSelection){n=n.getSelection();var d=a.textContent.length,v=Math.min(c.start,d);c=c.end===void 0?v:Math.min(c.end,d),!n.extend&&v>c&&(d=c,c=v,v=d),d=af(a,v);var T=af(a,c);d&&T&&(n.rangeCount!==1||n.anchorNode!==d.node||n.anchorOffset!==d.offset||n.focusNode!==T.node||n.focusOffset!==T.offset)&&(i=i.createRange(),i.setStart(d.node,d.offset),n.removeAllRanges(),v>c?(n.addRange(i),n.extend(T.node,T.offset)):(i.setEnd(T.node,T.offset),n.addRange(i)))}}for(i=[],n=a;n=n.parentNode;)n.nodeType===1&&i.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof a.focus=="function"&&a.focus(),a=0;a<i.length;a++)n=i[a],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var ov=h&&"documentMode"in document&&11>=document.documentMode,Ts=null,Cc=null,Do=null,Rc=!1;function uf(n,i,a){var c=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Rc||Ts==null||Ts!==Ze(c)||(c=Ts,"selectionStart"in c&&Ac(c)?c={start:c.selectionStart,end:c.selectionEnd}:(c=(c.ownerDocument&&c.ownerDocument.defaultView||window).getSelection(),c={anchorNode:c.anchorNode,anchorOffset:c.anchorOffset,focusNode:c.focusNode,focusOffset:c.focusOffset}),Do&&No(Do,c)||(Do=c,c=Fa(Cc,"onSelect"),0<c.length&&(i=new _c("onSelect","select",null,i,a),n.push({event:i,listeners:c}),i.target=Ts)))}function Da(n,i){var a={};return a[n.toLowerCase()]=i.toLowerCase(),a["Webkit"+n]="webkit"+i,a["Moz"+n]="moz"+i,a}var As={animationend:Da("Animation","AnimationEnd"),animationiteration:Da("Animation","AnimationIteration"),animationstart:Da("Animation","AnimationStart"),transitionend:Da("Transition","TransitionEnd")},bc={},hf={};h&&(hf=document.createElement("div").style,"AnimationEvent"in window||(delete As.animationend.animation,delete As.animationiteration.animation,delete As.animationstart.animation),"TransitionEvent"in window||delete As.transitionend.transition);function Ia(n){if(bc[n])return bc[n];if(!As[n])return n;var i=As[n],a;for(a in i)if(i.hasOwnProperty(a)&&a in hf)return bc[n]=i[a];return n}var df=Ia("animationend"),ff=Ia("animationiteration"),pf=Ia("animationstart"),mf=Ia("transitionend"),gf=new Map,vf="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function mr(n,i){gf.set(n,i),l(i,[n])}for(var Pc=0;Pc<vf.length;Pc++){var Lc=vf[Pc],av=Lc.toLowerCase(),lv=Lc[0].toUpperCase()+Lc.slice(1);mr(av,"on"+lv)}mr(df,"onAnimationEnd"),mr(ff,"onAnimationIteration"),mr(pf,"onAnimationStart"),mr("dblclick","onDoubleClick"),mr("focusin","onFocus"),mr("focusout","onBlur"),mr(mf,"onTransitionEnd"),u("onMouseEnter",["mouseout","mouseover"]),u("onMouseLeave",["mouseout","mouseover"]),u("onPointerEnter",["pointerout","pointerover"]),u("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Io="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),cv=new Set("cancel close invalid load scroll toggle".split(" ").concat(Io));function _f(n,i,a){var c=n.type||"unknown-event";n.currentTarget=a,xa(c,i,void 0,n),n.currentTarget=null}function yf(n,i){i=(i&4)!==0;for(var a=0;a<n.length;a++){var c=n[a],d=c.event;c=c.listeners;e:{var v=void 0;if(i)for(var T=c.length-1;0<=T;T--){var O=c[T],V=O.instance,re=O.currentTarget;if(O=O.listener,V!==v&&d.isPropagationStopped())break e;_f(d,O,re),v=V}else for(T=0;T<c.length;T++){if(O=c[T],V=O.instance,re=O.currentTarget,O=O.listener,V!==v&&d.isPropagationStopped())break e;_f(d,O,re),v=V}}}if(Wr)throw n=cr,Wr=!1,cr=null,n}function Wt(n,i){var a=i[zc];a===void 0&&(a=i[zc]=new Set);var c=n+"__bubble";a.has(c)||(xf(i,n,2,!1),a.add(c))}function Nc(n,i,a){var c=0;i&&(c|=4),xf(a,n,c,i)}var Ua="_reactListening"+Math.random().toString(36).slice(2);function Uo(n){if(!n[Ua]){n[Ua]=!0,r.forEach(function(a){a!=="selectionchange"&&(cv.has(a)||Nc(a,!1,n),Nc(a,!0,n))});var i=n.nodeType===9?n:n.ownerDocument;i===null||i[Ua]||(i[Ua]=!0,Nc("selectionchange",!1,i))}}function xf(n,i,a,c){switch(Hd(i)){case 1:var d=w0;break;case 4:d=E0;break;default:d=mc}a=d.bind(null,i,a,n),d=void 0,!xs||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(d=!0),c?d!==void 0?n.addEventListener(i,a,{capture:!0,passive:d}):n.addEventListener(i,a,!0):d!==void 0?n.addEventListener(i,a,{passive:d}):n.addEventListener(i,a,!1)}function Dc(n,i,a,c,d){var v=c;if((i&1)===0&&(i&2)===0&&c!==null)e:for(;;){if(c===null)return;var T=c.tag;if(T===3||T===4){var O=c.stateNode.containerInfo;if(O===d||O.nodeType===8&&O.parentNode===d)break;if(T===4)for(T=c.return;T!==null;){var V=T.tag;if((V===3||V===4)&&(V=T.stateNode.containerInfo,V===d||V.nodeType===8&&V.parentNode===d))return;T=T.return}for(;O!==null;){if(T=jr(O),T===null)return;if(V=T.tag,V===5||V===6){c=v=T;continue e}O=O.parentNode}}c=c.return}On(function(){var re=v,Te=q(a),Ce=[];e:{var we=gf.get(n);if(we!==void 0){var ke=_c,We=n;switch(n){case"keypress":if(ba(a)===0)break e;case"keydown":case"keyup":ke=z0;break;case"focusin":We="focus",ke=Mc;break;case"focusout":We="blur",ke=Mc;break;case"beforeblur":case"afterblur":ke=Mc;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":ke=jd;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":ke=C0;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":ke=H0;break;case df:case ff:case pf:ke=P0;break;case mf:ke=W0;break;case"scroll":ke=T0;break;case"wheel":ke=X0;break;case"copy":case"cut":case"paste":ke=N0;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":ke=qd}var qe=(i&4)!==0,Jt=!qe&&n==="scroll",Q=qe?we!==null?we+"Capture":null:we;qe=[];for(var X=re,ne;X!==null;){ne=X;var be=ne.stateNode;if(ne.tag===5&&be!==null&&(ne=be,Q!==null&&(be=bn(X,Q),be!=null&&qe.push(Fo(X,be,ne)))),Jt)break;X=X.return}0<qe.length&&(we=new ke(we,We,null,a,Te),Ce.push({event:we,listeners:qe}))}}if((i&7)===0){e:{if(we=n==="mouseover"||n==="pointerover",ke=n==="mouseout"||n==="pointerout",we&&a!==Nt&&(We=a.relatedTarget||a.fromElement)&&(jr(We)||We[Bi]))break e;if((ke||we)&&(we=Te.window===Te?Te:(we=Te.ownerDocument)?we.defaultView||we.parentWindow:window,ke?(We=a.relatedTarget||a.toElement,ke=re,We=We?jr(We):null,We!==null&&(Jt=Ci(We),We!==Jt||We.tag!==5&&We.tag!==6)&&(We=null)):(ke=null,We=re),ke!==We)){if(qe=jd,be="onMouseLeave",Q="onMouseEnter",X="mouse",(n==="pointerout"||n==="pointerover")&&(qe=qd,be="onPointerLeave",Q="onPointerEnter",X="pointer"),Jt=ke==null?we:bs(ke),ne=We==null?we:bs(We),we=new qe(be,X+"leave",ke,a,Te),we.target=Jt,we.relatedTarget=ne,be=null,jr(Te)===re&&(qe=new qe(Q,X+"enter",We,a,Te),qe.target=ne,qe.relatedTarget=Jt,be=qe),Jt=be,ke&&We)t:{for(qe=ke,Q=We,X=0,ne=qe;ne;ne=Cs(ne))X++;for(ne=0,be=Q;be;be=Cs(be))ne++;for(;0<X-ne;)qe=Cs(qe),X--;for(;0<ne-X;)Q=Cs(Q),ne--;for(;X--;){if(qe===Q||Q!==null&&qe===Q.alternate)break t;qe=Cs(qe),Q=Cs(Q)}qe=null}else qe=null;ke!==null&&Mf(Ce,we,ke,qe,!1),We!==null&&Jt!==null&&Mf(Ce,Jt,We,qe,!0)}}e:{if(we=re?bs(re):window,ke=we.nodeName&&we.nodeName.toLowerCase(),ke==="select"||ke==="input"&&we.type==="file")var Ke=Q0;else if(Qd(we))if(tf)Ke=iv;else{Ke=tv;var it=ev}else(ke=we.nodeName)&&ke.toLowerCase()==="input"&&(we.type==="checkbox"||we.type==="radio")&&(Ke=nv);if(Ke&&(Ke=Ke(n,re))){ef(Ce,Ke,a,Te);break e}it&&it(n,we,re),n==="focusout"&&(it=we._wrapperState)&&it.controlled&&we.type==="number"&&Ct(we,"number",we.value)}switch(it=re?bs(re):window,n){case"focusin":(Qd(it)||it.contentEditable==="true")&&(Ts=it,Cc=re,Do=null);break;case"focusout":Do=Cc=Ts=null;break;case"mousedown":Rc=!0;break;case"contextmenu":case"mouseup":case"dragend":Rc=!1,uf(Ce,a,Te);break;case"selectionchange":if(ov)break;case"keydown":case"keyup":uf(Ce,a,Te)}var rt;if(wc)e:{switch(n){case"compositionstart":var ut="onCompositionStart";break e;case"compositionend":ut="onCompositionEnd";break e;case"compositionupdate":ut="onCompositionUpdate";break e}ut=void 0}else Es?Jd(n,a)&&(ut="onCompositionEnd"):n==="keydown"&&a.keyCode===229&&(ut="onCompositionStart");ut&&(Yd&&a.locale!=="ko"&&(Es||ut!=="onCompositionStart"?ut==="onCompositionEnd"&&Es&&(rt=Vd()):(pr=Te,vc="value"in pr?pr.value:pr.textContent,Es=!0)),it=Fa(re,ut),0<it.length&&(ut=new Xd(ut,n,null,a,Te),Ce.push({event:ut,listeners:it}),rt?ut.data=rt:(rt=Zd(a),rt!==null&&(ut.data=rt)))),(rt=Y0?$0(n,a):K0(n,a))&&(re=Fa(re,"onBeforeInput"),0<re.length&&(Te=new Xd("onBeforeInput","beforeinput",null,a,Te),Ce.push({event:Te,listeners:re}),Te.data=rt))}yf(Ce,i)})}function Fo(n,i,a){return{instance:n,listener:i,currentTarget:a}}function Fa(n,i){for(var a=i+"Capture",c=[];n!==null;){var d=n,v=d.stateNode;d.tag===5&&v!==null&&(d=v,v=bn(n,a),v!=null&&c.unshift(Fo(n,v,d)),v=bn(n,i),v!=null&&c.push(Fo(n,v,d))),n=n.return}return c}function Cs(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function Mf(n,i,a,c,d){for(var v=i._reactName,T=[];a!==null&&a!==c;){var O=a,V=O.alternate,re=O.stateNode;if(V!==null&&V===c)break;O.tag===5&&re!==null&&(O=re,d?(V=bn(a,v),V!=null&&T.unshift(Fo(a,V,O))):d||(V=bn(a,v),V!=null&&T.push(Fo(a,V,O)))),a=a.return}T.length!==0&&n.push({event:i,listeners:T})}var uv=/\r\n?/g,hv=/\u0000|\uFFFD/g;function Sf(n){return(typeof n=="string"?n:""+n).replace(uv,`
`).replace(hv,"")}function Oa(n,i,a){if(i=Sf(i),Sf(n)!==i&&a)throw Error(t(425))}function ka(){}var Ic=null,Uc=null;function Fc(n,i){return n==="textarea"||n==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var Oc=typeof setTimeout=="function"?setTimeout:void 0,dv=typeof clearTimeout=="function"?clearTimeout:void 0,wf=typeof Promise=="function"?Promise:void 0,fv=typeof queueMicrotask=="function"?queueMicrotask:typeof wf<"u"?function(n){return wf.resolve(null).then(n).catch(pv)}:Oc;function pv(n){setTimeout(function(){throw n})}function kc(n,i){var a=i,c=0;do{var d=a.nextSibling;if(n.removeChild(a),d&&d.nodeType===8)if(a=d.data,a==="/$"){if(c===0){n.removeChild(d),Ao(i);return}c--}else a!=="$"&&a!=="$?"&&a!=="$!"||c++;a=d}while(a);Ao(i)}function gr(n){for(;n!=null;n=n.nextSibling){var i=n.nodeType;if(i===1||i===3)break;if(i===8){if(i=n.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return n}function Ef(n){n=n.previousSibling;for(var i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="$"||a==="$!"||a==="$?"){if(i===0)return n;i--}else a==="/$"&&i++}n=n.previousSibling}return null}var Rs=Math.random().toString(36).slice(2),bi="__reactFiber$"+Rs,Oo="__reactProps$"+Rs,Bi="__reactContainer$"+Rs,zc="__reactEvents$"+Rs,mv="__reactListeners$"+Rs,gv="__reactHandles$"+Rs;function jr(n){var i=n[bi];if(i)return i;for(var a=n.parentNode;a;){if(i=a[Bi]||a[bi]){if(a=i.alternate,i.child!==null||a!==null&&a.child!==null)for(n=Ef(n);n!==null;){if(a=n[bi])return a;n=Ef(n)}return i}n=a,a=n.parentNode}return null}function ko(n){return n=n[bi]||n[Bi],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function bs(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function za(n){return n[Oo]||null}var Bc=[],Ps=-1;function vr(n){return{current:n}}function jt(n){0>Ps||(n.current=Bc[Ps],Bc[Ps]=null,Ps--)}function Gt(n,i){Ps++,Bc[Ps]=n.current,n.current=i}var _r={},Sn=vr(_r),zn=vr(!1),Xr=_r;function Ls(n,i){var a=n.type.contextTypes;if(!a)return _r;var c=n.stateNode;if(c&&c.__reactInternalMemoizedUnmaskedChildContext===i)return c.__reactInternalMemoizedMaskedChildContext;var d={},v;for(v in a)d[v]=i[v];return c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=i,n.__reactInternalMemoizedMaskedChildContext=d),d}function Bn(n){return n=n.childContextTypes,n!=null}function Ba(){jt(zn),jt(Sn)}function Tf(n,i,a){if(Sn.current!==_r)throw Error(t(168));Gt(Sn,i),Gt(zn,a)}function Af(n,i,a){var c=n.stateNode;if(i=i.childContextTypes,typeof c.getChildContext!="function")return a;c=c.getChildContext();for(var d in c)if(!(d in i))throw Error(t(108,Z(n)||"Unknown",d));return ce({},a,c)}function Ga(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||_r,Xr=Sn.current,Gt(Sn,n),Gt(zn,zn.current),!0}function Cf(n,i,a){var c=n.stateNode;if(!c)throw Error(t(169));a?(n=Af(n,i,Xr),c.__reactInternalMemoizedMergedChildContext=n,jt(zn),jt(Sn),Gt(Sn,n)):jt(zn),Gt(zn,a)}var Gi=null,Ha=!1,Gc=!1;function Rf(n){Gi===null?Gi=[n]:Gi.push(n)}function vv(n){Ha=!0,Rf(n)}function yr(){if(!Gc&&Gi!==null){Gc=!0;var n=0,i=Ut;try{var a=Gi;for(Ut=1;n<a.length;n++){var c=a[n];do c=c(!0);while(c!==null)}Gi=null,Ha=!1}catch(d){throw Gi!==null&&(Gi=Gi.slice(n+1)),se(Xe,yr),d}finally{Ut=i,Gc=!1}}return null}var Ns=[],Ds=0,Va=null,Wa=0,ii=[],ri=0,qr=null,Hi=1,Vi="";function Yr(n,i){Ns[Ds++]=Wa,Ns[Ds++]=Va,Va=n,Wa=i}function bf(n,i,a){ii[ri++]=Hi,ii[ri++]=Vi,ii[ri++]=qr,qr=n;var c=Hi;n=Vi;var d=32-gt(c)-1;c&=~(1<<d),a+=1;var v=32-gt(i)+d;if(30<v){var T=d-d%5;v=(c&(1<<T)-1).toString(32),c>>=T,d-=T,Hi=1<<32-gt(i)+d|a<<d|c,Vi=v+n}else Hi=1<<v|a<<d|c,Vi=n}function Hc(n){n.return!==null&&(Yr(n,1),bf(n,1,0))}function Vc(n){for(;n===Va;)Va=Ns[--Ds],Ns[Ds]=null,Wa=Ns[--Ds],Ns[Ds]=null;for(;n===qr;)qr=ii[--ri],ii[ri]=null,Vi=ii[--ri],ii[ri]=null,Hi=ii[--ri],ii[ri]=null}var $n=null,Kn=null,qt=!1,pi=null;function Pf(n,i){var a=li(5,null,null,0);a.elementType="DELETED",a.stateNode=i,a.return=n,i=n.deletions,i===null?(n.deletions=[a],n.flags|=16):i.push(a)}function Lf(n,i){switch(n.tag){case 5:var a=n.type;return i=i.nodeType!==1||a.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(n.stateNode=i,$n=n,Kn=gr(i.firstChild),!0):!1;case 6:return i=n.pendingProps===""||i.nodeType!==3?null:i,i!==null?(n.stateNode=i,$n=n,Kn=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(a=qr!==null?{id:Hi,overflow:Vi}:null,n.memoizedState={dehydrated:i,treeContext:a,retryLane:1073741824},a=li(18,null,null,0),a.stateNode=i,a.return=n,n.child=a,$n=n,Kn=null,!0):!1;default:return!1}}function Wc(n){return(n.mode&1)!==0&&(n.flags&128)===0}function jc(n){if(qt){var i=Kn;if(i){var a=i;if(!Lf(n,i)){if(Wc(n))throw Error(t(418));i=gr(a.nextSibling);var c=$n;i&&Lf(n,i)?Pf(c,a):(n.flags=n.flags&-4097|2,qt=!1,$n=n)}}else{if(Wc(n))throw Error(t(418));n.flags=n.flags&-4097|2,qt=!1,$n=n}}}function Nf(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;$n=n}function ja(n){if(n!==$n)return!1;if(!qt)return Nf(n),qt=!0,!1;var i;if((i=n.tag!==3)&&!(i=n.tag!==5)&&(i=n.type,i=i!=="head"&&i!=="body"&&!Fc(n.type,n.memoizedProps)),i&&(i=Kn)){if(Wc(n))throw Df(),Error(t(418));for(;i;)Pf(n,i),i=gr(i.nextSibling)}if(Nf(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="/$"){if(i===0){Kn=gr(n.nextSibling);break e}i--}else a!=="$"&&a!=="$!"&&a!=="$?"||i++}n=n.nextSibling}Kn=null}}else Kn=$n?gr(n.stateNode.nextSibling):null;return!0}function Df(){for(var n=Kn;n;)n=gr(n.nextSibling)}function Is(){Kn=$n=null,qt=!1}function Xc(n){pi===null?pi=[n]:pi.push(n)}var _v=w.ReactCurrentBatchConfig;function zo(n,i,a){if(n=a.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(a._owner){if(a=a._owner,a){if(a.tag!==1)throw Error(t(309));var c=a.stateNode}if(!c)throw Error(t(147,n));var d=c,v=""+n;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===v?i.ref:(i=function(T){var O=d.refs;T===null?delete O[v]:O[v]=T},i._stringRef=v,i)}if(typeof n!="string")throw Error(t(284));if(!a._owner)throw Error(t(290,n))}return n}function Xa(n,i){throw n=Object.prototype.toString.call(i),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":n))}function If(n){var i=n._init;return i(n._payload)}function Uf(n){function i(Q,X){if(n){var ne=Q.deletions;ne===null?(Q.deletions=[X],Q.flags|=16):ne.push(X)}}function a(Q,X){if(!n)return null;for(;X!==null;)i(Q,X),X=X.sibling;return null}function c(Q,X){for(Q=new Map;X!==null;)X.key!==null?Q.set(X.key,X):Q.set(X.index,X),X=X.sibling;return Q}function d(Q,X){return Q=Cr(Q,X),Q.index=0,Q.sibling=null,Q}function v(Q,X,ne){return Q.index=ne,n?(ne=Q.alternate,ne!==null?(ne=ne.index,ne<X?(Q.flags|=2,X):ne):(Q.flags|=2,X)):(Q.flags|=1048576,X)}function T(Q){return n&&Q.alternate===null&&(Q.flags|=2),Q}function O(Q,X,ne,be){return X===null||X.tag!==6?(X=Ou(ne,Q.mode,be),X.return=Q,X):(X=d(X,ne),X.return=Q,X)}function V(Q,X,ne,be){var Ke=ne.type;return Ke===I?Te(Q,X,ne.props.children,be,ne.key):X!==null&&(X.elementType===Ke||typeof Ke=="object"&&Ke!==null&&Ke.$$typeof===ae&&If(Ke)===X.type)?(be=d(X,ne.props),be.ref=zo(Q,X,ne),be.return=Q,be):(be=gl(ne.type,ne.key,ne.props,null,Q.mode,be),be.ref=zo(Q,X,ne),be.return=Q,be)}function re(Q,X,ne,be){return X===null||X.tag!==4||X.stateNode.containerInfo!==ne.containerInfo||X.stateNode.implementation!==ne.implementation?(X=ku(ne,Q.mode,be),X.return=Q,X):(X=d(X,ne.children||[]),X.return=Q,X)}function Te(Q,X,ne,be,Ke){return X===null||X.tag!==7?(X=ns(ne,Q.mode,be,Ke),X.return=Q,X):(X=d(X,ne),X.return=Q,X)}function Ce(Q,X,ne){if(typeof X=="string"&&X!==""||typeof X=="number")return X=Ou(""+X,Q.mode,ne),X.return=Q,X;if(typeof X=="object"&&X!==null){switch(X.$$typeof){case B:return ne=gl(X.type,X.key,X.props,null,Q.mode,ne),ne.ref=zo(Q,null,X),ne.return=Q,ne;case D:return X=ku(X,Q.mode,ne),X.return=Q,X;case ae:var be=X._init;return Ce(Q,be(X._payload),ne)}if(Qe(X)||de(X))return X=ns(X,Q.mode,ne,null),X.return=Q,X;Xa(Q,X)}return null}function we(Q,X,ne,be){var Ke=X!==null?X.key:null;if(typeof ne=="string"&&ne!==""||typeof ne=="number")return Ke!==null?null:O(Q,X,""+ne,be);if(typeof ne=="object"&&ne!==null){switch(ne.$$typeof){case B:return ne.key===Ke?V(Q,X,ne,be):null;case D:return ne.key===Ke?re(Q,X,ne,be):null;case ae:return Ke=ne._init,we(Q,X,Ke(ne._payload),be)}if(Qe(ne)||de(ne))return Ke!==null?null:Te(Q,X,ne,be,null);Xa(Q,ne)}return null}function ke(Q,X,ne,be,Ke){if(typeof be=="string"&&be!==""||typeof be=="number")return Q=Q.get(ne)||null,O(X,Q,""+be,Ke);if(typeof be=="object"&&be!==null){switch(be.$$typeof){case B:return Q=Q.get(be.key===null?ne:be.key)||null,V(X,Q,be,Ke);case D:return Q=Q.get(be.key===null?ne:be.key)||null,re(X,Q,be,Ke);case ae:var it=be._init;return ke(Q,X,ne,it(be._payload),Ke)}if(Qe(be)||de(be))return Q=Q.get(ne)||null,Te(X,Q,be,Ke,null);Xa(X,be)}return null}function We(Q,X,ne,be){for(var Ke=null,it=null,rt=X,ut=X=0,un=null;rt!==null&&ut<ne.length;ut++){rt.index>ut?(un=rt,rt=null):un=rt.sibling;var bt=we(Q,rt,ne[ut],be);if(bt===null){rt===null&&(rt=un);break}n&&rt&&bt.alternate===null&&i(Q,rt),X=v(bt,X,ut),it===null?Ke=bt:it.sibling=bt,it=bt,rt=un}if(ut===ne.length)return a(Q,rt),qt&&Yr(Q,ut),Ke;if(rt===null){for(;ut<ne.length;ut++)rt=Ce(Q,ne[ut],be),rt!==null&&(X=v(rt,X,ut),it===null?Ke=rt:it.sibling=rt,it=rt);return qt&&Yr(Q,ut),Ke}for(rt=c(Q,rt);ut<ne.length;ut++)un=ke(rt,Q,ut,ne[ut],be),un!==null&&(n&&un.alternate!==null&&rt.delete(un.key===null?ut:un.key),X=v(un,X,ut),it===null?Ke=un:it.sibling=un,it=un);return n&&rt.forEach(function(Rr){return i(Q,Rr)}),qt&&Yr(Q,ut),Ke}function qe(Q,X,ne,be){var Ke=de(ne);if(typeof Ke!="function")throw Error(t(150));if(ne=Ke.call(ne),ne==null)throw Error(t(151));for(var it=Ke=null,rt=X,ut=X=0,un=null,bt=ne.next();rt!==null&&!bt.done;ut++,bt=ne.next()){rt.index>ut?(un=rt,rt=null):un=rt.sibling;var Rr=we(Q,rt,bt.value,be);if(Rr===null){rt===null&&(rt=un);break}n&&rt&&Rr.alternate===null&&i(Q,rt),X=v(Rr,X,ut),it===null?Ke=Rr:it.sibling=Rr,it=Rr,rt=un}if(bt.done)return a(Q,rt),qt&&Yr(Q,ut),Ke;if(rt===null){for(;!bt.done;ut++,bt=ne.next())bt=Ce(Q,bt.value,be),bt!==null&&(X=v(bt,X,ut),it===null?Ke=bt:it.sibling=bt,it=bt);return qt&&Yr(Q,ut),Ke}for(rt=c(Q,rt);!bt.done;ut++,bt=ne.next())bt=ke(rt,Q,ut,bt.value,be),bt!==null&&(n&&bt.alternate!==null&&rt.delete(bt.key===null?ut:bt.key),X=v(bt,X,ut),it===null?Ke=bt:it.sibling=bt,it=bt);return n&&rt.forEach(function(Jv){return i(Q,Jv)}),qt&&Yr(Q,ut),Ke}function Jt(Q,X,ne,be){if(typeof ne=="object"&&ne!==null&&ne.type===I&&ne.key===null&&(ne=ne.props.children),typeof ne=="object"&&ne!==null){switch(ne.$$typeof){case B:e:{for(var Ke=ne.key,it=X;it!==null;){if(it.key===Ke){if(Ke=ne.type,Ke===I){if(it.tag===7){a(Q,it.sibling),X=d(it,ne.props.children),X.return=Q,Q=X;break e}}else if(it.elementType===Ke||typeof Ke=="object"&&Ke!==null&&Ke.$$typeof===ae&&If(Ke)===it.type){a(Q,it.sibling),X=d(it,ne.props),X.ref=zo(Q,it,ne),X.return=Q,Q=X;break e}a(Q,it);break}else i(Q,it);it=it.sibling}ne.type===I?(X=ns(ne.props.children,Q.mode,be,ne.key),X.return=Q,Q=X):(be=gl(ne.type,ne.key,ne.props,null,Q.mode,be),be.ref=zo(Q,X,ne),be.return=Q,Q=be)}return T(Q);case D:e:{for(it=ne.key;X!==null;){if(X.key===it)if(X.tag===4&&X.stateNode.containerInfo===ne.containerInfo&&X.stateNode.implementation===ne.implementation){a(Q,X.sibling),X=d(X,ne.children||[]),X.return=Q,Q=X;break e}else{a(Q,X);break}else i(Q,X);X=X.sibling}X=ku(ne,Q.mode,be),X.return=Q,Q=X}return T(Q);case ae:return it=ne._init,Jt(Q,X,it(ne._payload),be)}if(Qe(ne))return We(Q,X,ne,be);if(de(ne))return qe(Q,X,ne,be);Xa(Q,ne)}return typeof ne=="string"&&ne!==""||typeof ne=="number"?(ne=""+ne,X!==null&&X.tag===6?(a(Q,X.sibling),X=d(X,ne),X.return=Q,Q=X):(a(Q,X),X=Ou(ne,Q.mode,be),X.return=Q,Q=X),T(Q)):a(Q,X)}return Jt}var Us=Uf(!0),Ff=Uf(!1),qa=vr(null),Ya=null,Fs=null,qc=null;function Yc(){qc=Fs=Ya=null}function $c(n){var i=qa.current;jt(qa),n._currentValue=i}function Kc(n,i,a){for(;n!==null;){var c=n.alternate;if((n.childLanes&i)!==i?(n.childLanes|=i,c!==null&&(c.childLanes|=i)):c!==null&&(c.childLanes&i)!==i&&(c.childLanes|=i),n===a)break;n=n.return}}function Os(n,i){Ya=n,qc=Fs=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&i)!==0&&(Gn=!0),n.firstContext=null)}function si(n){var i=n._currentValue;if(qc!==n)if(n={context:n,memoizedValue:i,next:null},Fs===null){if(Ya===null)throw Error(t(308));Fs=n,Ya.dependencies={lanes:0,firstContext:n}}else Fs=Fs.next=n;return i}var $r=null;function Jc(n){$r===null?$r=[n]:$r.push(n)}function Of(n,i,a,c){var d=i.interleaved;return d===null?(a.next=a,Jc(i)):(a.next=d.next,d.next=a),i.interleaved=a,Wi(n,c)}function Wi(n,i){n.lanes|=i;var a=n.alternate;for(a!==null&&(a.lanes|=i),a=n,n=n.return;n!==null;)n.childLanes|=i,a=n.alternate,a!==null&&(a.childLanes|=i),a=n,n=n.return;return a.tag===3?a.stateNode:null}var xr=!1;function Zc(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function kf(n,i){n=n.updateQueue,i.updateQueue===n&&(i.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function ji(n,i){return{eventTime:n,lane:i,tag:0,payload:null,callback:null,next:null}}function Mr(n,i,a){var c=n.updateQueue;if(c===null)return null;if(c=c.shared,(Tt&2)!==0){var d=c.pending;return d===null?i.next=i:(i.next=d.next,d.next=i),c.pending=i,Wi(n,a)}return d=c.interleaved,d===null?(i.next=i,Jc(c)):(i.next=d.next,d.next=i),c.interleaved=i,Wi(n,a)}function $a(n,i,a){if(i=i.updateQueue,i!==null&&(i=i.shared,(a&4194240)!==0)){var c=i.lanes;c&=n.pendingLanes,a|=c,i.lanes=a,dc(n,a)}}function zf(n,i){var a=n.updateQueue,c=n.alternate;if(c!==null&&(c=c.updateQueue,a===c)){var d=null,v=null;if(a=a.firstBaseUpdate,a!==null){do{var T={eventTime:a.eventTime,lane:a.lane,tag:a.tag,payload:a.payload,callback:a.callback,next:null};v===null?d=v=T:v=v.next=T,a=a.next}while(a!==null);v===null?d=v=i:v=v.next=i}else d=v=i;a={baseState:c.baseState,firstBaseUpdate:d,lastBaseUpdate:v,shared:c.shared,effects:c.effects},n.updateQueue=a;return}n=a.lastBaseUpdate,n===null?a.firstBaseUpdate=i:n.next=i,a.lastBaseUpdate=i}function Ka(n,i,a,c){var d=n.updateQueue;xr=!1;var v=d.firstBaseUpdate,T=d.lastBaseUpdate,O=d.shared.pending;if(O!==null){d.shared.pending=null;var V=O,re=V.next;V.next=null,T===null?v=re:T.next=re,T=V;var Te=n.alternate;Te!==null&&(Te=Te.updateQueue,O=Te.lastBaseUpdate,O!==T&&(O===null?Te.firstBaseUpdate=re:O.next=re,Te.lastBaseUpdate=V))}if(v!==null){var Ce=d.baseState;T=0,Te=re=V=null,O=v;do{var we=O.lane,ke=O.eventTime;if((c&we)===we){Te!==null&&(Te=Te.next={eventTime:ke,lane:0,tag:O.tag,payload:O.payload,callback:O.callback,next:null});e:{var We=n,qe=O;switch(we=i,ke=a,qe.tag){case 1:if(We=qe.payload,typeof We=="function"){Ce=We.call(ke,Ce,we);break e}Ce=We;break e;case 3:We.flags=We.flags&-65537|128;case 0:if(We=qe.payload,we=typeof We=="function"?We.call(ke,Ce,we):We,we==null)break e;Ce=ce({},Ce,we);break e;case 2:xr=!0}}O.callback!==null&&O.lane!==0&&(n.flags|=64,we=d.effects,we===null?d.effects=[O]:we.push(O))}else ke={eventTime:ke,lane:we,tag:O.tag,payload:O.payload,callback:O.callback,next:null},Te===null?(re=Te=ke,V=Ce):Te=Te.next=ke,T|=we;if(O=O.next,O===null){if(O=d.shared.pending,O===null)break;we=O,O=we.next,we.next=null,d.lastBaseUpdate=we,d.shared.pending=null}}while(!0);if(Te===null&&(V=Ce),d.baseState=V,d.firstBaseUpdate=re,d.lastBaseUpdate=Te,i=d.shared.interleaved,i!==null){d=i;do T|=d.lane,d=d.next;while(d!==i)}else v===null&&(d.shared.lanes=0);Zr|=T,n.lanes=T,n.memoizedState=Ce}}function Bf(n,i,a){if(n=i.effects,i.effects=null,n!==null)for(i=0;i<n.length;i++){var c=n[i],d=c.callback;if(d!==null){if(c.callback=null,c=a,typeof d!="function")throw Error(t(191,d));d.call(c)}}}var Bo={},Pi=vr(Bo),Go=vr(Bo),Ho=vr(Bo);function Kr(n){if(n===Bo)throw Error(t(174));return n}function Qc(n,i){switch(Gt(Ho,i),Gt(Go,n),Gt(Pi,Bo),n=i.nodeType,n){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:je(null,"");break;default:n=n===8?i.parentNode:i,i=n.namespaceURI||null,n=n.tagName,i=je(i,n)}jt(Pi),Gt(Pi,i)}function ks(){jt(Pi),jt(Go),jt(Ho)}function Gf(n){Kr(Ho.current);var i=Kr(Pi.current),a=je(i,n.type);i!==a&&(Gt(Go,n),Gt(Pi,a))}function eu(n){Go.current===n&&(jt(Pi),jt(Go))}var Yt=vr(0);function Ja(n){for(var i=n;i!==null;){if(i.tag===13){var a=i.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var tu=[];function nu(){for(var n=0;n<tu.length;n++)tu[n]._workInProgressVersionPrimary=null;tu.length=0}var Za=w.ReactCurrentDispatcher,iu=w.ReactCurrentBatchConfig,Jr=0,$t=null,rn=null,ln=null,Qa=!1,Vo=!1,Wo=0,yv=0;function wn(){throw Error(t(321))}function ru(n,i){if(i===null)return!1;for(var a=0;a<i.length&&a<n.length;a++)if(!fi(n[a],i[a]))return!1;return!0}function su(n,i,a,c,d,v){if(Jr=v,$t=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,Za.current=n===null||n.memoizedState===null?wv:Ev,n=a(c,d),Vo){v=0;do{if(Vo=!1,Wo=0,25<=v)throw Error(t(301));v+=1,ln=rn=null,i.updateQueue=null,Za.current=Tv,n=a(c,d)}while(Vo)}if(Za.current=nl,i=rn!==null&&rn.next!==null,Jr=0,ln=rn=$t=null,Qa=!1,i)throw Error(t(300));return n}function ou(){var n=Wo!==0;return Wo=0,n}function Li(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ln===null?$t.memoizedState=ln=n:ln=ln.next=n,ln}function oi(){if(rn===null){var n=$t.alternate;n=n!==null?n.memoizedState:null}else n=rn.next;var i=ln===null?$t.memoizedState:ln.next;if(i!==null)ln=i,rn=n;else{if(n===null)throw Error(t(310));rn=n,n={memoizedState:rn.memoizedState,baseState:rn.baseState,baseQueue:rn.baseQueue,queue:rn.queue,next:null},ln===null?$t.memoizedState=ln=n:ln=ln.next=n}return ln}function jo(n,i){return typeof i=="function"?i(n):i}function au(n){var i=oi(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var c=rn,d=c.baseQueue,v=a.pending;if(v!==null){if(d!==null){var T=d.next;d.next=v.next,v.next=T}c.baseQueue=d=v,a.pending=null}if(d!==null){v=d.next,c=c.baseState;var O=T=null,V=null,re=v;do{var Te=re.lane;if((Jr&Te)===Te)V!==null&&(V=V.next={lane:0,action:re.action,hasEagerState:re.hasEagerState,eagerState:re.eagerState,next:null}),c=re.hasEagerState?re.eagerState:n(c,re.action);else{var Ce={lane:Te,action:re.action,hasEagerState:re.hasEagerState,eagerState:re.eagerState,next:null};V===null?(O=V=Ce,T=c):V=V.next=Ce,$t.lanes|=Te,Zr|=Te}re=re.next}while(re!==null&&re!==v);V===null?T=c:V.next=O,fi(c,i.memoizedState)||(Gn=!0),i.memoizedState=c,i.baseState=T,i.baseQueue=V,a.lastRenderedState=c}if(n=a.interleaved,n!==null){d=n;do v=d.lane,$t.lanes|=v,Zr|=v,d=d.next;while(d!==n)}else d===null&&(a.lanes=0);return[i.memoizedState,a.dispatch]}function lu(n){var i=oi(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var c=a.dispatch,d=a.pending,v=i.memoizedState;if(d!==null){a.pending=null;var T=d=d.next;do v=n(v,T.action),T=T.next;while(T!==d);fi(v,i.memoizedState)||(Gn=!0),i.memoizedState=v,i.baseQueue===null&&(i.baseState=v),a.lastRenderedState=v}return[v,c]}function Hf(){}function Vf(n,i){var a=$t,c=oi(),d=i(),v=!fi(c.memoizedState,d);if(v&&(c.memoizedState=d,Gn=!0),c=c.queue,cu(Xf.bind(null,a,c,n),[n]),c.getSnapshot!==i||v||ln!==null&&ln.memoizedState.tag&1){if(a.flags|=2048,Xo(9,jf.bind(null,a,c,d,i),void 0,null),cn===null)throw Error(t(349));(Jr&30)!==0||Wf(a,i,d)}return d}function Wf(n,i,a){n.flags|=16384,n={getSnapshot:i,value:a},i=$t.updateQueue,i===null?(i={lastEffect:null,stores:null},$t.updateQueue=i,i.stores=[n]):(a=i.stores,a===null?i.stores=[n]:a.push(n))}function jf(n,i,a,c){i.value=a,i.getSnapshot=c,qf(i)&&Yf(n)}function Xf(n,i,a){return a(function(){qf(i)&&Yf(n)})}function qf(n){var i=n.getSnapshot;n=n.value;try{var a=i();return!fi(n,a)}catch{return!0}}function Yf(n){var i=Wi(n,1);i!==null&&_i(i,n,1,-1)}function $f(n){var i=Li();return typeof n=="function"&&(n=n()),i.memoizedState=i.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:jo,lastRenderedState:n},i.queue=n,n=n.dispatch=Sv.bind(null,$t,n),[i.memoizedState,n]}function Xo(n,i,a,c){return n={tag:n,create:i,destroy:a,deps:c,next:null},i=$t.updateQueue,i===null?(i={lastEffect:null,stores:null},$t.updateQueue=i,i.lastEffect=n.next=n):(a=i.lastEffect,a===null?i.lastEffect=n.next=n:(c=a.next,a.next=n,n.next=c,i.lastEffect=n)),n}function Kf(){return oi().memoizedState}function el(n,i,a,c){var d=Li();$t.flags|=n,d.memoizedState=Xo(1|i,a,void 0,c===void 0?null:c)}function tl(n,i,a,c){var d=oi();c=c===void 0?null:c;var v=void 0;if(rn!==null){var T=rn.memoizedState;if(v=T.destroy,c!==null&&ru(c,T.deps)){d.memoizedState=Xo(i,a,v,c);return}}$t.flags|=n,d.memoizedState=Xo(1|i,a,v,c)}function Jf(n,i){return el(8390656,8,n,i)}function cu(n,i){return tl(2048,8,n,i)}function Zf(n,i){return tl(4,2,n,i)}function Qf(n,i){return tl(4,4,n,i)}function ep(n,i){if(typeof i=="function")return n=n(),i(n),function(){i(null)};if(i!=null)return n=n(),i.current=n,function(){i.current=null}}function tp(n,i,a){return a=a!=null?a.concat([n]):null,tl(4,4,ep.bind(null,i,n),a)}function uu(){}function np(n,i){var a=oi();i=i===void 0?null:i;var c=a.memoizedState;return c!==null&&i!==null&&ru(i,c[1])?c[0]:(a.memoizedState=[n,i],n)}function ip(n,i){var a=oi();i=i===void 0?null:i;var c=a.memoizedState;return c!==null&&i!==null&&ru(i,c[1])?c[0]:(n=n(),a.memoizedState=[n,i],n)}function rp(n,i,a){return(Jr&21)===0?(n.baseState&&(n.baseState=!1,Gn=!0),n.memoizedState=a):(fi(a,i)||(a=Pn(),$t.lanes|=a,Zr|=a,n.baseState=!0),i)}function xv(n,i){var a=Ut;Ut=a!==0&&4>a?a:4,n(!0);var c=iu.transition;iu.transition={};try{n(!1),i()}finally{Ut=a,iu.transition=c}}function sp(){return oi().memoizedState}function Mv(n,i,a){var c=Tr(n);if(a={lane:c,action:a,hasEagerState:!1,eagerState:null,next:null},op(n))ap(i,a);else if(a=Of(n,i,a,c),a!==null){var d=Nn();_i(a,n,c,d),lp(a,i,c)}}function Sv(n,i,a){var c=Tr(n),d={lane:c,action:a,hasEagerState:!1,eagerState:null,next:null};if(op(n))ap(i,d);else{var v=n.alternate;if(n.lanes===0&&(v===null||v.lanes===0)&&(v=i.lastRenderedReducer,v!==null))try{var T=i.lastRenderedState,O=v(T,a);if(d.hasEagerState=!0,d.eagerState=O,fi(O,T)){var V=i.interleaved;V===null?(d.next=d,Jc(i)):(d.next=V.next,V.next=d),i.interleaved=d;return}}catch{}finally{}a=Of(n,i,d,c),a!==null&&(d=Nn(),_i(a,n,c,d),lp(a,i,c))}}function op(n){var i=n.alternate;return n===$t||i!==null&&i===$t}function ap(n,i){Vo=Qa=!0;var a=n.pending;a===null?i.next=i:(i.next=a.next,a.next=i),n.pending=i}function lp(n,i,a){if((a&4194240)!==0){var c=i.lanes;c&=n.pendingLanes,a|=c,i.lanes=a,dc(n,a)}}var nl={readContext:si,useCallback:wn,useContext:wn,useEffect:wn,useImperativeHandle:wn,useInsertionEffect:wn,useLayoutEffect:wn,useMemo:wn,useReducer:wn,useRef:wn,useState:wn,useDebugValue:wn,useDeferredValue:wn,useTransition:wn,useMutableSource:wn,useSyncExternalStore:wn,useId:wn,unstable_isNewReconciler:!1},wv={readContext:si,useCallback:function(n,i){return Li().memoizedState=[n,i===void 0?null:i],n},useContext:si,useEffect:Jf,useImperativeHandle:function(n,i,a){return a=a!=null?a.concat([n]):null,el(4194308,4,ep.bind(null,i,n),a)},useLayoutEffect:function(n,i){return el(4194308,4,n,i)},useInsertionEffect:function(n,i){return el(4,2,n,i)},useMemo:function(n,i){var a=Li();return i=i===void 0?null:i,n=n(),a.memoizedState=[n,i],n},useReducer:function(n,i,a){var c=Li();return i=a!==void 0?a(i):i,c.memoizedState=c.baseState=i,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:i},c.queue=n,n=n.dispatch=Mv.bind(null,$t,n),[c.memoizedState,n]},useRef:function(n){var i=Li();return n={current:n},i.memoizedState=n},useState:$f,useDebugValue:uu,useDeferredValue:function(n){return Li().memoizedState=n},useTransition:function(){var n=$f(!1),i=n[0];return n=xv.bind(null,n[1]),Li().memoizedState=n,[i,n]},useMutableSource:function(){},useSyncExternalStore:function(n,i,a){var c=$t,d=Li();if(qt){if(a===void 0)throw Error(t(407));a=a()}else{if(a=i(),cn===null)throw Error(t(349));(Jr&30)!==0||Wf(c,i,a)}d.memoizedState=a;var v={value:a,getSnapshot:i};return d.queue=v,Jf(Xf.bind(null,c,v,n),[n]),c.flags|=2048,Xo(9,jf.bind(null,c,v,a,i),void 0,null),a},useId:function(){var n=Li(),i=cn.identifierPrefix;if(qt){var a=Vi,c=Hi;a=(c&~(1<<32-gt(c)-1)).toString(32)+a,i=":"+i+"R"+a,a=Wo++,0<a&&(i+="H"+a.toString(32)),i+=":"}else a=yv++,i=":"+i+"r"+a.toString(32)+":";return n.memoizedState=i},unstable_isNewReconciler:!1},Ev={readContext:si,useCallback:np,useContext:si,useEffect:cu,useImperativeHandle:tp,useInsertionEffect:Zf,useLayoutEffect:Qf,useMemo:ip,useReducer:au,useRef:Kf,useState:function(){return au(jo)},useDebugValue:uu,useDeferredValue:function(n){var i=oi();return rp(i,rn.memoizedState,n)},useTransition:function(){var n=au(jo)[0],i=oi().memoizedState;return[n,i]},useMutableSource:Hf,useSyncExternalStore:Vf,useId:sp,unstable_isNewReconciler:!1},Tv={readContext:si,useCallback:np,useContext:si,useEffect:cu,useImperativeHandle:tp,useInsertionEffect:Zf,useLayoutEffect:Qf,useMemo:ip,useReducer:lu,useRef:Kf,useState:function(){return lu(jo)},useDebugValue:uu,useDeferredValue:function(n){var i=oi();return rn===null?i.memoizedState=n:rp(i,rn.memoizedState,n)},useTransition:function(){var n=lu(jo)[0],i=oi().memoizedState;return[n,i]},useMutableSource:Hf,useSyncExternalStore:Vf,useId:sp,unstable_isNewReconciler:!1};function mi(n,i){if(n&&n.defaultProps){i=ce({},i),n=n.defaultProps;for(var a in n)i[a]===void 0&&(i[a]=n[a]);return i}return i}function hu(n,i,a,c){i=n.memoizedState,a=a(c,i),a=a==null?i:ce({},i,a),n.memoizedState=a,n.lanes===0&&(n.updateQueue.baseState=a)}var il={isMounted:function(n){return(n=n._reactInternals)?Ci(n)===n:!1},enqueueSetState:function(n,i,a){n=n._reactInternals;var c=Nn(),d=Tr(n),v=ji(c,d);v.payload=i,a!=null&&(v.callback=a),i=Mr(n,v,d),i!==null&&(_i(i,n,d,c),$a(i,n,d))},enqueueReplaceState:function(n,i,a){n=n._reactInternals;var c=Nn(),d=Tr(n),v=ji(c,d);v.tag=1,v.payload=i,a!=null&&(v.callback=a),i=Mr(n,v,d),i!==null&&(_i(i,n,d,c),$a(i,n,d))},enqueueForceUpdate:function(n,i){n=n._reactInternals;var a=Nn(),c=Tr(n),d=ji(a,c);d.tag=2,i!=null&&(d.callback=i),i=Mr(n,d,c),i!==null&&(_i(i,n,c,a),$a(i,n,c))}};function cp(n,i,a,c,d,v,T){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(c,v,T):i.prototype&&i.prototype.isPureReactComponent?!No(a,c)||!No(d,v):!0}function up(n,i,a){var c=!1,d=_r,v=i.contextType;return typeof v=="object"&&v!==null?v=si(v):(d=Bn(i)?Xr:Sn.current,c=i.contextTypes,v=(c=c!=null)?Ls(n,d):_r),i=new i(a,v),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=il,n.stateNode=i,i._reactInternals=n,c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=d,n.__reactInternalMemoizedMaskedChildContext=v),i}function hp(n,i,a,c){n=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(a,c),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(a,c),i.state!==n&&il.enqueueReplaceState(i,i.state,null)}function du(n,i,a,c){var d=n.stateNode;d.props=a,d.state=n.memoizedState,d.refs={},Zc(n);var v=i.contextType;typeof v=="object"&&v!==null?d.context=si(v):(v=Bn(i)?Xr:Sn.current,d.context=Ls(n,v)),d.state=n.memoizedState,v=i.getDerivedStateFromProps,typeof v=="function"&&(hu(n,i,v,a),d.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof d.getSnapshotBeforeUpdate=="function"||typeof d.UNSAFE_componentWillMount!="function"&&typeof d.componentWillMount!="function"||(i=d.state,typeof d.componentWillMount=="function"&&d.componentWillMount(),typeof d.UNSAFE_componentWillMount=="function"&&d.UNSAFE_componentWillMount(),i!==d.state&&il.enqueueReplaceState(d,d.state,null),Ka(n,a,d,c),d.state=n.memoizedState),typeof d.componentDidMount=="function"&&(n.flags|=4194308)}function zs(n,i){try{var a="",c=i;do a+=pe(c),c=c.return;while(c);var d=a}catch(v){d=`
Error generating stack: `+v.message+`
`+v.stack}return{value:n,source:i,stack:d,digest:null}}function fu(n,i,a){return{value:n,source:null,stack:a??null,digest:i??null}}function pu(n,i){try{console.error(i.value)}catch(a){setTimeout(function(){throw a})}}var Av=typeof WeakMap=="function"?WeakMap:Map;function dp(n,i,a){a=ji(-1,a),a.tag=3,a.payload={element:null};var c=i.value;return a.callback=function(){ul||(ul=!0,bu=c),pu(n,i)},a}function fp(n,i,a){a=ji(-1,a),a.tag=3;var c=n.type.getDerivedStateFromError;if(typeof c=="function"){var d=i.value;a.payload=function(){return c(d)},a.callback=function(){pu(n,i)}}var v=n.stateNode;return v!==null&&typeof v.componentDidCatch=="function"&&(a.callback=function(){pu(n,i),typeof c!="function"&&(wr===null?wr=new Set([this]):wr.add(this));var T=i.stack;this.componentDidCatch(i.value,{componentStack:T!==null?T:""})}),a}function pp(n,i,a){var c=n.pingCache;if(c===null){c=n.pingCache=new Av;var d=new Set;c.set(i,d)}else d=c.get(i),d===void 0&&(d=new Set,c.set(i,d));d.has(a)||(d.add(a),n=Bv.bind(null,n,i,a),i.then(n,n))}function mp(n){do{var i;if((i=n.tag===13)&&(i=n.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return n;n=n.return}while(n!==null);return null}function gp(n,i,a,c,d){return(n.mode&1)===0?(n===i?n.flags|=65536:(n.flags|=128,a.flags|=131072,a.flags&=-52805,a.tag===1&&(a.alternate===null?a.tag=17:(i=ji(-1,1),i.tag=2,Mr(a,i,1))),a.lanes|=1),n):(n.flags|=65536,n.lanes=d,n)}var Cv=w.ReactCurrentOwner,Gn=!1;function Ln(n,i,a,c){i.child=n===null?Ff(i,null,a,c):Us(i,n.child,a,c)}function vp(n,i,a,c,d){a=a.render;var v=i.ref;return Os(i,d),c=su(n,i,a,c,v,d),a=ou(),n!==null&&!Gn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~d,Xi(n,i,d)):(qt&&a&&Hc(i),i.flags|=1,Ln(n,i,c,d),i.child)}function _p(n,i,a,c,d){if(n===null){var v=a.type;return typeof v=="function"&&!Fu(v)&&v.defaultProps===void 0&&a.compare===null&&a.defaultProps===void 0?(i.tag=15,i.type=v,yp(n,i,v,c,d)):(n=gl(a.type,null,c,i,i.mode,d),n.ref=i.ref,n.return=i,i.child=n)}if(v=n.child,(n.lanes&d)===0){var T=v.memoizedProps;if(a=a.compare,a=a!==null?a:No,a(T,c)&&n.ref===i.ref)return Xi(n,i,d)}return i.flags|=1,n=Cr(v,c),n.ref=i.ref,n.return=i,i.child=n}function yp(n,i,a,c,d){if(n!==null){var v=n.memoizedProps;if(No(v,c)&&n.ref===i.ref)if(Gn=!1,i.pendingProps=c=v,(n.lanes&d)!==0)(n.flags&131072)!==0&&(Gn=!0);else return i.lanes=n.lanes,Xi(n,i,d)}return mu(n,i,a,c,d)}function xp(n,i,a){var c=i.pendingProps,d=c.children,v=n!==null?n.memoizedState:null;if(c.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},Gt(Gs,Jn),Jn|=a;else{if((a&1073741824)===0)return n=v!==null?v.baseLanes|a:a,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:n,cachePool:null,transitions:null},i.updateQueue=null,Gt(Gs,Jn),Jn|=n,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},c=v!==null?v.baseLanes:a,Gt(Gs,Jn),Jn|=c}else v!==null?(c=v.baseLanes|a,i.memoizedState=null):c=a,Gt(Gs,Jn),Jn|=c;return Ln(n,i,d,a),i.child}function Mp(n,i){var a=i.ref;(n===null&&a!==null||n!==null&&n.ref!==a)&&(i.flags|=512,i.flags|=2097152)}function mu(n,i,a,c,d){var v=Bn(a)?Xr:Sn.current;return v=Ls(i,v),Os(i,d),a=su(n,i,a,c,v,d),c=ou(),n!==null&&!Gn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~d,Xi(n,i,d)):(qt&&c&&Hc(i),i.flags|=1,Ln(n,i,a,d),i.child)}function Sp(n,i,a,c,d){if(Bn(a)){var v=!0;Ga(i)}else v=!1;if(Os(i,d),i.stateNode===null)sl(n,i),up(i,a,c),du(i,a,c,d),c=!0;else if(n===null){var T=i.stateNode,O=i.memoizedProps;T.props=O;var V=T.context,re=a.contextType;typeof re=="object"&&re!==null?re=si(re):(re=Bn(a)?Xr:Sn.current,re=Ls(i,re));var Te=a.getDerivedStateFromProps,Ce=typeof Te=="function"||typeof T.getSnapshotBeforeUpdate=="function";Ce||typeof T.UNSAFE_componentWillReceiveProps!="function"&&typeof T.componentWillReceiveProps!="function"||(O!==c||V!==re)&&hp(i,T,c,re),xr=!1;var we=i.memoizedState;T.state=we,Ka(i,c,T,d),V=i.memoizedState,O!==c||we!==V||zn.current||xr?(typeof Te=="function"&&(hu(i,a,Te,c),V=i.memoizedState),(O=xr||cp(i,a,O,c,we,V,re))?(Ce||typeof T.UNSAFE_componentWillMount!="function"&&typeof T.componentWillMount!="function"||(typeof T.componentWillMount=="function"&&T.componentWillMount(),typeof T.UNSAFE_componentWillMount=="function"&&T.UNSAFE_componentWillMount()),typeof T.componentDidMount=="function"&&(i.flags|=4194308)):(typeof T.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=c,i.memoizedState=V),T.props=c,T.state=V,T.context=re,c=O):(typeof T.componentDidMount=="function"&&(i.flags|=4194308),c=!1)}else{T=i.stateNode,kf(n,i),O=i.memoizedProps,re=i.type===i.elementType?O:mi(i.type,O),T.props=re,Ce=i.pendingProps,we=T.context,V=a.contextType,typeof V=="object"&&V!==null?V=si(V):(V=Bn(a)?Xr:Sn.current,V=Ls(i,V));var ke=a.getDerivedStateFromProps;(Te=typeof ke=="function"||typeof T.getSnapshotBeforeUpdate=="function")||typeof T.UNSAFE_componentWillReceiveProps!="function"&&typeof T.componentWillReceiveProps!="function"||(O!==Ce||we!==V)&&hp(i,T,c,V),xr=!1,we=i.memoizedState,T.state=we,Ka(i,c,T,d);var We=i.memoizedState;O!==Ce||we!==We||zn.current||xr?(typeof ke=="function"&&(hu(i,a,ke,c),We=i.memoizedState),(re=xr||cp(i,a,re,c,we,We,V)||!1)?(Te||typeof T.UNSAFE_componentWillUpdate!="function"&&typeof T.componentWillUpdate!="function"||(typeof T.componentWillUpdate=="function"&&T.componentWillUpdate(c,We,V),typeof T.UNSAFE_componentWillUpdate=="function"&&T.UNSAFE_componentWillUpdate(c,We,V)),typeof T.componentDidUpdate=="function"&&(i.flags|=4),typeof T.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof T.componentDidUpdate!="function"||O===n.memoizedProps&&we===n.memoizedState||(i.flags|=4),typeof T.getSnapshotBeforeUpdate!="function"||O===n.memoizedProps&&we===n.memoizedState||(i.flags|=1024),i.memoizedProps=c,i.memoizedState=We),T.props=c,T.state=We,T.context=V,c=re):(typeof T.componentDidUpdate!="function"||O===n.memoizedProps&&we===n.memoizedState||(i.flags|=4),typeof T.getSnapshotBeforeUpdate!="function"||O===n.memoizedProps&&we===n.memoizedState||(i.flags|=1024),c=!1)}return gu(n,i,a,c,v,d)}function gu(n,i,a,c,d,v){Mp(n,i);var T=(i.flags&128)!==0;if(!c&&!T)return d&&Cf(i,a,!1),Xi(n,i,v);c=i.stateNode,Cv.current=i;var O=T&&typeof a.getDerivedStateFromError!="function"?null:c.render();return i.flags|=1,n!==null&&T?(i.child=Us(i,n.child,null,v),i.child=Us(i,null,O,v)):Ln(n,i,O,v),i.memoizedState=c.state,d&&Cf(i,a,!0),i.child}function wp(n){var i=n.stateNode;i.pendingContext?Tf(n,i.pendingContext,i.pendingContext!==i.context):i.context&&Tf(n,i.context,!1),Qc(n,i.containerInfo)}function Ep(n,i,a,c,d){return Is(),Xc(d),i.flags|=256,Ln(n,i,a,c),i.child}var vu={dehydrated:null,treeContext:null,retryLane:0};function _u(n){return{baseLanes:n,cachePool:null,transitions:null}}function Tp(n,i,a){var c=i.pendingProps,d=Yt.current,v=!1,T=(i.flags&128)!==0,O;if((O=T)||(O=n!==null&&n.memoizedState===null?!1:(d&2)!==0),O?(v=!0,i.flags&=-129):(n===null||n.memoizedState!==null)&&(d|=1),Gt(Yt,d&1),n===null)return jc(i),n=i.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((i.mode&1)===0?i.lanes=1:n.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(T=c.children,n=c.fallback,v?(c=i.mode,v=i.child,T={mode:"hidden",children:T},(c&1)===0&&v!==null?(v.childLanes=0,v.pendingProps=T):v=vl(T,c,0,null),n=ns(n,c,a,null),v.return=i,n.return=i,v.sibling=n,i.child=v,i.child.memoizedState=_u(a),i.memoizedState=vu,n):yu(i,T));if(d=n.memoizedState,d!==null&&(O=d.dehydrated,O!==null))return Rv(n,i,T,c,O,d,a);if(v){v=c.fallback,T=i.mode,d=n.child,O=d.sibling;var V={mode:"hidden",children:c.children};return(T&1)===0&&i.child!==d?(c=i.child,c.childLanes=0,c.pendingProps=V,i.deletions=null):(c=Cr(d,V),c.subtreeFlags=d.subtreeFlags&14680064),O!==null?v=Cr(O,v):(v=ns(v,T,a,null),v.flags|=2),v.return=i,c.return=i,c.sibling=v,i.child=c,c=v,v=i.child,T=n.child.memoizedState,T=T===null?_u(a):{baseLanes:T.baseLanes|a,cachePool:null,transitions:T.transitions},v.memoizedState=T,v.childLanes=n.childLanes&~a,i.memoizedState=vu,c}return v=n.child,n=v.sibling,c=Cr(v,{mode:"visible",children:c.children}),(i.mode&1)===0&&(c.lanes=a),c.return=i,c.sibling=null,n!==null&&(a=i.deletions,a===null?(i.deletions=[n],i.flags|=16):a.push(n)),i.child=c,i.memoizedState=null,c}function yu(n,i){return i=vl({mode:"visible",children:i},n.mode,0,null),i.return=n,n.child=i}function rl(n,i,a,c){return c!==null&&Xc(c),Us(i,n.child,null,a),n=yu(i,i.pendingProps.children),n.flags|=2,i.memoizedState=null,n}function Rv(n,i,a,c,d,v,T){if(a)return i.flags&256?(i.flags&=-257,c=fu(Error(t(422))),rl(n,i,T,c)):i.memoizedState!==null?(i.child=n.child,i.flags|=128,null):(v=c.fallback,d=i.mode,c=vl({mode:"visible",children:c.children},d,0,null),v=ns(v,d,T,null),v.flags|=2,c.return=i,v.return=i,c.sibling=v,i.child=c,(i.mode&1)!==0&&Us(i,n.child,null,T),i.child.memoizedState=_u(T),i.memoizedState=vu,v);if((i.mode&1)===0)return rl(n,i,T,null);if(d.data==="$!"){if(c=d.nextSibling&&d.nextSibling.dataset,c)var O=c.dgst;return c=O,v=Error(t(419)),c=fu(v,c,void 0),rl(n,i,T,c)}if(O=(T&n.childLanes)!==0,Gn||O){if(c=cn,c!==null){switch(T&-T){case 4:d=2;break;case 16:d=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:d=32;break;case 536870912:d=268435456;break;default:d=0}d=(d&(c.suspendedLanes|T))!==0?0:d,d!==0&&d!==v.retryLane&&(v.retryLane=d,Wi(n,d),_i(c,n,d,-1))}return Uu(),c=fu(Error(t(421))),rl(n,i,T,c)}return d.data==="$?"?(i.flags|=128,i.child=n.child,i=Gv.bind(null,n),d._reactRetry=i,null):(n=v.treeContext,Kn=gr(d.nextSibling),$n=i,qt=!0,pi=null,n!==null&&(ii[ri++]=Hi,ii[ri++]=Vi,ii[ri++]=qr,Hi=n.id,Vi=n.overflow,qr=i),i=yu(i,c.children),i.flags|=4096,i)}function Ap(n,i,a){n.lanes|=i;var c=n.alternate;c!==null&&(c.lanes|=i),Kc(n.return,i,a)}function xu(n,i,a,c,d){var v=n.memoizedState;v===null?n.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:c,tail:a,tailMode:d}:(v.isBackwards=i,v.rendering=null,v.renderingStartTime=0,v.last=c,v.tail=a,v.tailMode=d)}function Cp(n,i,a){var c=i.pendingProps,d=c.revealOrder,v=c.tail;if(Ln(n,i,c.children,a),c=Yt.current,(c&2)!==0)c=c&1|2,i.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=i.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&Ap(n,a,i);else if(n.tag===19)Ap(n,a,i);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===i)break e;for(;n.sibling===null;){if(n.return===null||n.return===i)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}c&=1}if(Gt(Yt,c),(i.mode&1)===0)i.memoizedState=null;else switch(d){case"forwards":for(a=i.child,d=null;a!==null;)n=a.alternate,n!==null&&Ja(n)===null&&(d=a),a=a.sibling;a=d,a===null?(d=i.child,i.child=null):(d=a.sibling,a.sibling=null),xu(i,!1,d,a,v);break;case"backwards":for(a=null,d=i.child,i.child=null;d!==null;){if(n=d.alternate,n!==null&&Ja(n)===null){i.child=d;break}n=d.sibling,d.sibling=a,a=d,d=n}xu(i,!0,a,null,v);break;case"together":xu(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function sl(n,i){(i.mode&1)===0&&n!==null&&(n.alternate=null,i.alternate=null,i.flags|=2)}function Xi(n,i,a){if(n!==null&&(i.dependencies=n.dependencies),Zr|=i.lanes,(a&i.childLanes)===0)return null;if(n!==null&&i.child!==n.child)throw Error(t(153));if(i.child!==null){for(n=i.child,a=Cr(n,n.pendingProps),i.child=a,a.return=i;n.sibling!==null;)n=n.sibling,a=a.sibling=Cr(n,n.pendingProps),a.return=i;a.sibling=null}return i.child}function bv(n,i,a){switch(i.tag){case 3:wp(i),Is();break;case 5:Gf(i);break;case 1:Bn(i.type)&&Ga(i);break;case 4:Qc(i,i.stateNode.containerInfo);break;case 10:var c=i.type._context,d=i.memoizedProps.value;Gt(qa,c._currentValue),c._currentValue=d;break;case 13:if(c=i.memoizedState,c!==null)return c.dehydrated!==null?(Gt(Yt,Yt.current&1),i.flags|=128,null):(a&i.child.childLanes)!==0?Tp(n,i,a):(Gt(Yt,Yt.current&1),n=Xi(n,i,a),n!==null?n.sibling:null);Gt(Yt,Yt.current&1);break;case 19:if(c=(a&i.childLanes)!==0,(n.flags&128)!==0){if(c)return Cp(n,i,a);i.flags|=128}if(d=i.memoizedState,d!==null&&(d.rendering=null,d.tail=null,d.lastEffect=null),Gt(Yt,Yt.current),c)break;return null;case 22:case 23:return i.lanes=0,xp(n,i,a)}return Xi(n,i,a)}var Rp,Mu,bp,Pp;Rp=function(n,i){for(var a=i.child;a!==null;){if(a.tag===5||a.tag===6)n.appendChild(a.stateNode);else if(a.tag!==4&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===i)break;for(;a.sibling===null;){if(a.return===null||a.return===i)return;a=a.return}a.sibling.return=a.return,a=a.sibling}},Mu=function(){},bp=function(n,i,a,c){var d=n.memoizedProps;if(d!==c){n=i.stateNode,Kr(Pi.current);var v=null;switch(a){case"input":d=W(n,d),c=W(n,c),v=[];break;case"select":d=ce({},d,{value:void 0}),c=ce({},c,{value:void 0}),v=[];break;case"textarea":d=C(n,d),c=C(n,c),v=[];break;default:typeof d.onClick!="function"&&typeof c.onClick=="function"&&(n.onclick=ka)}xt(a,c);var T;a=null;for(re in d)if(!c.hasOwnProperty(re)&&d.hasOwnProperty(re)&&d[re]!=null)if(re==="style"){var O=d[re];for(T in O)O.hasOwnProperty(T)&&(a||(a={}),a[T]="")}else re!=="dangerouslySetInnerHTML"&&re!=="children"&&re!=="suppressContentEditableWarning"&&re!=="suppressHydrationWarning"&&re!=="autoFocus"&&(o.hasOwnProperty(re)?v||(v=[]):(v=v||[]).push(re,null));for(re in c){var V=c[re];if(O=d!=null?d[re]:void 0,c.hasOwnProperty(re)&&V!==O&&(V!=null||O!=null))if(re==="style")if(O){for(T in O)!O.hasOwnProperty(T)||V&&V.hasOwnProperty(T)||(a||(a={}),a[T]="");for(T in V)V.hasOwnProperty(T)&&O[T]!==V[T]&&(a||(a={}),a[T]=V[T])}else a||(v||(v=[]),v.push(re,a)),a=V;else re==="dangerouslySetInnerHTML"?(V=V?V.__html:void 0,O=O?O.__html:void 0,V!=null&&O!==V&&(v=v||[]).push(re,V)):re==="children"?typeof V!="string"&&typeof V!="number"||(v=v||[]).push(re,""+V):re!=="suppressContentEditableWarning"&&re!=="suppressHydrationWarning"&&(o.hasOwnProperty(re)?(V!=null&&re==="onScroll"&&Wt("scroll",n),v||O===V||(v=[])):(v=v||[]).push(re,V))}a&&(v=v||[]).push("style",a);var re=v;(i.updateQueue=re)&&(i.flags|=4)}},Pp=function(n,i,a,c){a!==c&&(i.flags|=4)};function qo(n,i){if(!qt)switch(n.tailMode){case"hidden":i=n.tail;for(var a=null;i!==null;)i.alternate!==null&&(a=i),i=i.sibling;a===null?n.tail=null:a.sibling=null;break;case"collapsed":a=n.tail;for(var c=null;a!==null;)a.alternate!==null&&(c=a),a=a.sibling;c===null?i||n.tail===null?n.tail=null:n.tail.sibling=null:c.sibling=null}}function En(n){var i=n.alternate!==null&&n.alternate.child===n.child,a=0,c=0;if(i)for(var d=n.child;d!==null;)a|=d.lanes|d.childLanes,c|=d.subtreeFlags&14680064,c|=d.flags&14680064,d.return=n,d=d.sibling;else for(d=n.child;d!==null;)a|=d.lanes|d.childLanes,c|=d.subtreeFlags,c|=d.flags,d.return=n,d=d.sibling;return n.subtreeFlags|=c,n.childLanes=a,i}function Pv(n,i,a){var c=i.pendingProps;switch(Vc(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return En(i),null;case 1:return Bn(i.type)&&Ba(),En(i),null;case 3:return c=i.stateNode,ks(),jt(zn),jt(Sn),nu(),c.pendingContext&&(c.context=c.pendingContext,c.pendingContext=null),(n===null||n.child===null)&&(ja(i)?i.flags|=4:n===null||n.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,pi!==null&&(Nu(pi),pi=null))),Mu(n,i),En(i),null;case 5:eu(i);var d=Kr(Ho.current);if(a=i.type,n!==null&&i.stateNode!=null)bp(n,i,a,c,d),n.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!c){if(i.stateNode===null)throw Error(t(166));return En(i),null}if(n=Kr(Pi.current),ja(i)){c=i.stateNode,a=i.type;var v=i.memoizedProps;switch(c[bi]=i,c[Oo]=v,n=(i.mode&1)!==0,a){case"dialog":Wt("cancel",c),Wt("close",c);break;case"iframe":case"object":case"embed":Wt("load",c);break;case"video":case"audio":for(d=0;d<Io.length;d++)Wt(Io[d],c);break;case"source":Wt("error",c);break;case"img":case"image":case"link":Wt("error",c),Wt("load",c);break;case"details":Wt("toggle",c);break;case"input":It(c,v),Wt("invalid",c);break;case"select":c._wrapperState={wasMultiple:!!v.multiple},Wt("invalid",c);break;case"textarea":te(c,v),Wt("invalid",c)}xt(a,v),d=null;for(var T in v)if(v.hasOwnProperty(T)){var O=v[T];T==="children"?typeof O=="string"?c.textContent!==O&&(v.suppressHydrationWarning!==!0&&Oa(c.textContent,O,n),d=["children",O]):typeof O=="number"&&c.textContent!==""+O&&(v.suppressHydrationWarning!==!0&&Oa(c.textContent,O,n),d=["children",""+O]):o.hasOwnProperty(T)&&O!=null&&T==="onScroll"&&Wt("scroll",c)}switch(a){case"input":ot(c),et(c,v,!0);break;case"textarea":ot(c),Se(c);break;case"select":case"option":break;default:typeof v.onClick=="function"&&(c.onclick=ka)}c=d,i.updateQueue=c,c!==null&&(i.flags|=4)}else{T=d.nodeType===9?d:d.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=ve(a)),n==="http://www.w3.org/1999/xhtml"?a==="script"?(n=T.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof c.is=="string"?n=T.createElement(a,{is:c.is}):(n=T.createElement(a),a==="select"&&(T=n,c.multiple?T.multiple=!0:c.size&&(T.size=c.size))):n=T.createElementNS(n,a),n[bi]=i,n[Oo]=c,Rp(n,i,!1,!1),i.stateNode=n;e:{switch(T=ft(a,c),a){case"dialog":Wt("cancel",n),Wt("close",n),d=c;break;case"iframe":case"object":case"embed":Wt("load",n),d=c;break;case"video":case"audio":for(d=0;d<Io.length;d++)Wt(Io[d],n);d=c;break;case"source":Wt("error",n),d=c;break;case"img":case"image":case"link":Wt("error",n),Wt("load",n),d=c;break;case"details":Wt("toggle",n),d=c;break;case"input":It(n,c),d=W(n,c),Wt("invalid",n);break;case"option":d=c;break;case"select":n._wrapperState={wasMultiple:!!c.multiple},d=ce({},c,{value:void 0}),Wt("invalid",n);break;case"textarea":te(n,c),d=C(n,c),Wt("invalid",n);break;default:d=c}xt(a,d),O=d;for(v in O)if(O.hasOwnProperty(v)){var V=O[v];v==="style"?lt(n,V):v==="dangerouslySetInnerHTML"?(V=V?V.__html:void 0,V!=null&&Le(n,V)):v==="children"?typeof V=="string"?(a!=="textarea"||V!=="")&&nt(n,V):typeof V=="number"&&nt(n,""+V):v!=="suppressContentEditableWarning"&&v!=="suppressHydrationWarning"&&v!=="autoFocus"&&(o.hasOwnProperty(v)?V!=null&&v==="onScroll"&&Wt("scroll",n):V!=null&&N(n,v,V,T))}switch(a){case"input":ot(n),et(n,c,!1);break;case"textarea":ot(n),Se(n);break;case"option":c.value!=null&&n.setAttribute("value",""+ue(c.value));break;case"select":n.multiple=!!c.multiple,v=c.value,v!=null?U(n,!!c.multiple,v,!1):c.defaultValue!=null&&U(n,!!c.multiple,c.defaultValue,!0);break;default:typeof d.onClick=="function"&&(n.onclick=ka)}switch(a){case"button":case"input":case"select":case"textarea":c=!!c.autoFocus;break e;case"img":c=!0;break e;default:c=!1}}c&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return En(i),null;case 6:if(n&&i.stateNode!=null)Pp(n,i,n.memoizedProps,c);else{if(typeof c!="string"&&i.stateNode===null)throw Error(t(166));if(a=Kr(Ho.current),Kr(Pi.current),ja(i)){if(c=i.stateNode,a=i.memoizedProps,c[bi]=i,(v=c.nodeValue!==a)&&(n=$n,n!==null))switch(n.tag){case 3:Oa(c.nodeValue,a,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Oa(c.nodeValue,a,(n.mode&1)!==0)}v&&(i.flags|=4)}else c=(a.nodeType===9?a:a.ownerDocument).createTextNode(c),c[bi]=i,i.stateNode=c}return En(i),null;case 13:if(jt(Yt),c=i.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(qt&&Kn!==null&&(i.mode&1)!==0&&(i.flags&128)===0)Df(),Is(),i.flags|=98560,v=!1;else if(v=ja(i),c!==null&&c.dehydrated!==null){if(n===null){if(!v)throw Error(t(318));if(v=i.memoizedState,v=v!==null?v.dehydrated:null,!v)throw Error(t(317));v[bi]=i}else Is(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;En(i),v=!1}else pi!==null&&(Nu(pi),pi=null),v=!0;if(!v)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=a,i):(c=c!==null,c!==(n!==null&&n.memoizedState!==null)&&c&&(i.child.flags|=8192,(i.mode&1)!==0&&(n===null||(Yt.current&1)!==0?sn===0&&(sn=3):Uu())),i.updateQueue!==null&&(i.flags|=4),En(i),null);case 4:return ks(),Mu(n,i),n===null&&Uo(i.stateNode.containerInfo),En(i),null;case 10:return $c(i.type._context),En(i),null;case 17:return Bn(i.type)&&Ba(),En(i),null;case 19:if(jt(Yt),v=i.memoizedState,v===null)return En(i),null;if(c=(i.flags&128)!==0,T=v.rendering,T===null)if(c)qo(v,!1);else{if(sn!==0||n!==null&&(n.flags&128)!==0)for(n=i.child;n!==null;){if(T=Ja(n),T!==null){for(i.flags|=128,qo(v,!1),c=T.updateQueue,c!==null&&(i.updateQueue=c,i.flags|=4),i.subtreeFlags=0,c=a,a=i.child;a!==null;)v=a,n=c,v.flags&=14680066,T=v.alternate,T===null?(v.childLanes=0,v.lanes=n,v.child=null,v.subtreeFlags=0,v.memoizedProps=null,v.memoizedState=null,v.updateQueue=null,v.dependencies=null,v.stateNode=null):(v.childLanes=T.childLanes,v.lanes=T.lanes,v.child=T.child,v.subtreeFlags=0,v.deletions=null,v.memoizedProps=T.memoizedProps,v.memoizedState=T.memoizedState,v.updateQueue=T.updateQueue,v.type=T.type,n=T.dependencies,v.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),a=a.sibling;return Gt(Yt,Yt.current&1|2),i.child}n=n.sibling}v.tail!==null&&Re()>Hs&&(i.flags|=128,c=!0,qo(v,!1),i.lanes=4194304)}else{if(!c)if(n=Ja(T),n!==null){if(i.flags|=128,c=!0,a=n.updateQueue,a!==null&&(i.updateQueue=a,i.flags|=4),qo(v,!0),v.tail===null&&v.tailMode==="hidden"&&!T.alternate&&!qt)return En(i),null}else 2*Re()-v.renderingStartTime>Hs&&a!==1073741824&&(i.flags|=128,c=!0,qo(v,!1),i.lanes=4194304);v.isBackwards?(T.sibling=i.child,i.child=T):(a=v.last,a!==null?a.sibling=T:i.child=T,v.last=T)}return v.tail!==null?(i=v.tail,v.rendering=i,v.tail=i.sibling,v.renderingStartTime=Re(),i.sibling=null,a=Yt.current,Gt(Yt,c?a&1|2:a&1),i):(En(i),null);case 22:case 23:return Iu(),c=i.memoizedState!==null,n!==null&&n.memoizedState!==null!==c&&(i.flags|=8192),c&&(i.mode&1)!==0?(Jn&1073741824)!==0&&(En(i),i.subtreeFlags&6&&(i.flags|=8192)):En(i),null;case 24:return null;case 25:return null}throw Error(t(156,i.tag))}function Lv(n,i){switch(Vc(i),i.tag){case 1:return Bn(i.type)&&Ba(),n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 3:return ks(),jt(zn),jt(Sn),nu(),n=i.flags,(n&65536)!==0&&(n&128)===0?(i.flags=n&-65537|128,i):null;case 5:return eu(i),null;case 13:if(jt(Yt),n=i.memoizedState,n!==null&&n.dehydrated!==null){if(i.alternate===null)throw Error(t(340));Is()}return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 19:return jt(Yt),null;case 4:return ks(),null;case 10:return $c(i.type._context),null;case 22:case 23:return Iu(),null;case 24:return null;default:return null}}var ol=!1,Tn=!1,Nv=typeof WeakSet=="function"?WeakSet:Set,Ge=null;function Bs(n,i){var a=n.ref;if(a!==null)if(typeof a=="function")try{a(null)}catch(c){Kt(n,i,c)}else a.current=null}function Su(n,i,a){try{a()}catch(c){Kt(n,i,c)}}var Lp=!1;function Dv(n,i){if(Ic=Aa,n=cf(),Ac(n)){if("selectionStart"in n)var a={start:n.selectionStart,end:n.selectionEnd};else e:{a=(a=n.ownerDocument)&&a.defaultView||window;var c=a.getSelection&&a.getSelection();if(c&&c.rangeCount!==0){a=c.anchorNode;var d=c.anchorOffset,v=c.focusNode;c=c.focusOffset;try{a.nodeType,v.nodeType}catch{a=null;break e}var T=0,O=-1,V=-1,re=0,Te=0,Ce=n,we=null;t:for(;;){for(var ke;Ce!==a||d!==0&&Ce.nodeType!==3||(O=T+d),Ce!==v||c!==0&&Ce.nodeType!==3||(V=T+c),Ce.nodeType===3&&(T+=Ce.nodeValue.length),(ke=Ce.firstChild)!==null;)we=Ce,Ce=ke;for(;;){if(Ce===n)break t;if(we===a&&++re===d&&(O=T),we===v&&++Te===c&&(V=T),(ke=Ce.nextSibling)!==null)break;Ce=we,we=Ce.parentNode}Ce=ke}a=O===-1||V===-1?null:{start:O,end:V}}else a=null}a=a||{start:0,end:0}}else a=null;for(Uc={focusedElem:n,selectionRange:a},Aa=!1,Ge=i;Ge!==null;)if(i=Ge,n=i.child,(i.subtreeFlags&1028)!==0&&n!==null)n.return=i,Ge=n;else for(;Ge!==null;){i=Ge;try{var We=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(We!==null){var qe=We.memoizedProps,Jt=We.memoizedState,Q=i.stateNode,X=Q.getSnapshotBeforeUpdate(i.elementType===i.type?qe:mi(i.type,qe),Jt);Q.__reactInternalSnapshotBeforeUpdate=X}break;case 3:var ne=i.stateNode.containerInfo;ne.nodeType===1?ne.textContent="":ne.nodeType===9&&ne.documentElement&&ne.removeChild(ne.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(be){Kt(i,i.return,be)}if(n=i.sibling,n!==null){n.return=i.return,Ge=n;break}Ge=i.return}return We=Lp,Lp=!1,We}function Yo(n,i,a){var c=i.updateQueue;if(c=c!==null?c.lastEffect:null,c!==null){var d=c=c.next;do{if((d.tag&n)===n){var v=d.destroy;d.destroy=void 0,v!==void 0&&Su(i,a,v)}d=d.next}while(d!==c)}}function al(n,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var a=i=i.next;do{if((a.tag&n)===n){var c=a.create;a.destroy=c()}a=a.next}while(a!==i)}}function wu(n){var i=n.ref;if(i!==null){var a=n.stateNode;switch(n.tag){case 5:n=a;break;default:n=a}typeof i=="function"?i(n):i.current=n}}function Np(n){var i=n.alternate;i!==null&&(n.alternate=null,Np(i)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(i=n.stateNode,i!==null&&(delete i[bi],delete i[Oo],delete i[zc],delete i[mv],delete i[gv])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function Dp(n){return n.tag===5||n.tag===3||n.tag===4}function Ip(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||Dp(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Eu(n,i,a){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?a.nodeType===8?a.parentNode.insertBefore(n,i):a.insertBefore(n,i):(a.nodeType===8?(i=a.parentNode,i.insertBefore(n,a)):(i=a,i.appendChild(n)),a=a._reactRootContainer,a!=null||i.onclick!==null||(i.onclick=ka));else if(c!==4&&(n=n.child,n!==null))for(Eu(n,i,a),n=n.sibling;n!==null;)Eu(n,i,a),n=n.sibling}function Tu(n,i,a){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?a.insertBefore(n,i):a.appendChild(n);else if(c!==4&&(n=n.child,n!==null))for(Tu(n,i,a),n=n.sibling;n!==null;)Tu(n,i,a),n=n.sibling}var vn=null,gi=!1;function Sr(n,i,a){for(a=a.child;a!==null;)Up(n,i,a),a=a.sibling}function Up(n,i,a){if(St&&typeof St.onCommitFiberUnmount=="function")try{St.onCommitFiberUnmount(Pt,a)}catch{}switch(a.tag){case 5:Tn||Bs(a,i);case 6:var c=vn,d=gi;vn=null,Sr(n,i,a),vn=c,gi=d,vn!==null&&(gi?(n=vn,a=a.stateNode,n.nodeType===8?n.parentNode.removeChild(a):n.removeChild(a)):vn.removeChild(a.stateNode));break;case 18:vn!==null&&(gi?(n=vn,a=a.stateNode,n.nodeType===8?kc(n.parentNode,a):n.nodeType===1&&kc(n,a),Ao(n)):kc(vn,a.stateNode));break;case 4:c=vn,d=gi,vn=a.stateNode.containerInfo,gi=!0,Sr(n,i,a),vn=c,gi=d;break;case 0:case 11:case 14:case 15:if(!Tn&&(c=a.updateQueue,c!==null&&(c=c.lastEffect,c!==null))){d=c=c.next;do{var v=d,T=v.destroy;v=v.tag,T!==void 0&&((v&2)!==0||(v&4)!==0)&&Su(a,i,T),d=d.next}while(d!==c)}Sr(n,i,a);break;case 1:if(!Tn&&(Bs(a,i),c=a.stateNode,typeof c.componentWillUnmount=="function"))try{c.props=a.memoizedProps,c.state=a.memoizedState,c.componentWillUnmount()}catch(O){Kt(a,i,O)}Sr(n,i,a);break;case 21:Sr(n,i,a);break;case 22:a.mode&1?(Tn=(c=Tn)||a.memoizedState!==null,Sr(n,i,a),Tn=c):Sr(n,i,a);break;default:Sr(n,i,a)}}function Fp(n){var i=n.updateQueue;if(i!==null){n.updateQueue=null;var a=n.stateNode;a===null&&(a=n.stateNode=new Nv),i.forEach(function(c){var d=Hv.bind(null,n,c);a.has(c)||(a.add(c),c.then(d,d))})}}function vi(n,i){var a=i.deletions;if(a!==null)for(var c=0;c<a.length;c++){var d=a[c];try{var v=n,T=i,O=T;e:for(;O!==null;){switch(O.tag){case 5:vn=O.stateNode,gi=!1;break e;case 3:vn=O.stateNode.containerInfo,gi=!0;break e;case 4:vn=O.stateNode.containerInfo,gi=!0;break e}O=O.return}if(vn===null)throw Error(t(160));Up(v,T,d),vn=null,gi=!1;var V=d.alternate;V!==null&&(V.return=null),d.return=null}catch(re){Kt(d,i,re)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)Op(i,n),i=i.sibling}function Op(n,i){var a=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(vi(i,n),Ni(n),c&4){try{Yo(3,n,n.return),al(3,n)}catch(qe){Kt(n,n.return,qe)}try{Yo(5,n,n.return)}catch(qe){Kt(n,n.return,qe)}}break;case 1:vi(i,n),Ni(n),c&512&&a!==null&&Bs(a,a.return);break;case 5:if(vi(i,n),Ni(n),c&512&&a!==null&&Bs(a,a.return),n.flags&32){var d=n.stateNode;try{nt(d,"")}catch(qe){Kt(n,n.return,qe)}}if(c&4&&(d=n.stateNode,d!=null)){var v=n.memoizedProps,T=a!==null?a.memoizedProps:v,O=n.type,V=n.updateQueue;if(n.updateQueue=null,V!==null)try{O==="input"&&v.type==="radio"&&v.name!=null&&vt(d,v),ft(O,T);var re=ft(O,v);for(T=0;T<V.length;T+=2){var Te=V[T],Ce=V[T+1];Te==="style"?lt(d,Ce):Te==="dangerouslySetInnerHTML"?Le(d,Ce):Te==="children"?nt(d,Ce):N(d,Te,Ce,re)}switch(O){case"input":mt(d,v);break;case"textarea":ye(d,v);break;case"select":var we=d._wrapperState.wasMultiple;d._wrapperState.wasMultiple=!!v.multiple;var ke=v.value;ke!=null?U(d,!!v.multiple,ke,!1):we!==!!v.multiple&&(v.defaultValue!=null?U(d,!!v.multiple,v.defaultValue,!0):U(d,!!v.multiple,v.multiple?[]:"",!1))}d[Oo]=v}catch(qe){Kt(n,n.return,qe)}}break;case 6:if(vi(i,n),Ni(n),c&4){if(n.stateNode===null)throw Error(t(162));d=n.stateNode,v=n.memoizedProps;try{d.nodeValue=v}catch(qe){Kt(n,n.return,qe)}}break;case 3:if(vi(i,n),Ni(n),c&4&&a!==null&&a.memoizedState.isDehydrated)try{Ao(i.containerInfo)}catch(qe){Kt(n,n.return,qe)}break;case 4:vi(i,n),Ni(n);break;case 13:vi(i,n),Ni(n),d=n.child,d.flags&8192&&(v=d.memoizedState!==null,d.stateNode.isHidden=v,!v||d.alternate!==null&&d.alternate.memoizedState!==null||(Ru=Re())),c&4&&Fp(n);break;case 22:if(Te=a!==null&&a.memoizedState!==null,n.mode&1?(Tn=(re=Tn)||Te,vi(i,n),Tn=re):vi(i,n),Ni(n),c&8192){if(re=n.memoizedState!==null,(n.stateNode.isHidden=re)&&!Te&&(n.mode&1)!==0)for(Ge=n,Te=n.child;Te!==null;){for(Ce=Ge=Te;Ge!==null;){switch(we=Ge,ke=we.child,we.tag){case 0:case 11:case 14:case 15:Yo(4,we,we.return);break;case 1:Bs(we,we.return);var We=we.stateNode;if(typeof We.componentWillUnmount=="function"){c=we,a=we.return;try{i=c,We.props=i.memoizedProps,We.state=i.memoizedState,We.componentWillUnmount()}catch(qe){Kt(c,a,qe)}}break;case 5:Bs(we,we.return);break;case 22:if(we.memoizedState!==null){Bp(Ce);continue}}ke!==null?(ke.return=we,Ge=ke):Bp(Ce)}Te=Te.sibling}e:for(Te=null,Ce=n;;){if(Ce.tag===5){if(Te===null){Te=Ce;try{d=Ce.stateNode,re?(v=d.style,typeof v.setProperty=="function"?v.setProperty("display","none","important"):v.display="none"):(O=Ce.stateNode,V=Ce.memoizedProps.style,T=V!=null&&V.hasOwnProperty("display")?V.display:null,O.style.display=tt("display",T))}catch(qe){Kt(n,n.return,qe)}}}else if(Ce.tag===6){if(Te===null)try{Ce.stateNode.nodeValue=re?"":Ce.memoizedProps}catch(qe){Kt(n,n.return,qe)}}else if((Ce.tag!==22&&Ce.tag!==23||Ce.memoizedState===null||Ce===n)&&Ce.child!==null){Ce.child.return=Ce,Ce=Ce.child;continue}if(Ce===n)break e;for(;Ce.sibling===null;){if(Ce.return===null||Ce.return===n)break e;Te===Ce&&(Te=null),Ce=Ce.return}Te===Ce&&(Te=null),Ce.sibling.return=Ce.return,Ce=Ce.sibling}}break;case 19:vi(i,n),Ni(n),c&4&&Fp(n);break;case 21:break;default:vi(i,n),Ni(n)}}function Ni(n){var i=n.flags;if(i&2){try{e:{for(var a=n.return;a!==null;){if(Dp(a)){var c=a;break e}a=a.return}throw Error(t(160))}switch(c.tag){case 5:var d=c.stateNode;c.flags&32&&(nt(d,""),c.flags&=-33);var v=Ip(n);Tu(n,v,d);break;case 3:case 4:var T=c.stateNode.containerInfo,O=Ip(n);Eu(n,O,T);break;default:throw Error(t(161))}}catch(V){Kt(n,n.return,V)}n.flags&=-3}i&4096&&(n.flags&=-4097)}function Iv(n,i,a){Ge=n,kp(n)}function kp(n,i,a){for(var c=(n.mode&1)!==0;Ge!==null;){var d=Ge,v=d.child;if(d.tag===22&&c){var T=d.memoizedState!==null||ol;if(!T){var O=d.alternate,V=O!==null&&O.memoizedState!==null||Tn;O=ol;var re=Tn;if(ol=T,(Tn=V)&&!re)for(Ge=d;Ge!==null;)T=Ge,V=T.child,T.tag===22&&T.memoizedState!==null?Gp(d):V!==null?(V.return=T,Ge=V):Gp(d);for(;v!==null;)Ge=v,kp(v),v=v.sibling;Ge=d,ol=O,Tn=re}zp(n)}else(d.subtreeFlags&8772)!==0&&v!==null?(v.return=d,Ge=v):zp(n)}}function zp(n){for(;Ge!==null;){var i=Ge;if((i.flags&8772)!==0){var a=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:Tn||al(5,i);break;case 1:var c=i.stateNode;if(i.flags&4&&!Tn)if(a===null)c.componentDidMount();else{var d=i.elementType===i.type?a.memoizedProps:mi(i.type,a.memoizedProps);c.componentDidUpdate(d,a.memoizedState,c.__reactInternalSnapshotBeforeUpdate)}var v=i.updateQueue;v!==null&&Bf(i,v,c);break;case 3:var T=i.updateQueue;if(T!==null){if(a=null,i.child!==null)switch(i.child.tag){case 5:a=i.child.stateNode;break;case 1:a=i.child.stateNode}Bf(i,T,a)}break;case 5:var O=i.stateNode;if(a===null&&i.flags&4){a=O;var V=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":V.autoFocus&&a.focus();break;case"img":V.src&&(a.src=V.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var re=i.alternate;if(re!==null){var Te=re.memoizedState;if(Te!==null){var Ce=Te.dehydrated;Ce!==null&&Ao(Ce)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}Tn||i.flags&512&&wu(i)}catch(we){Kt(i,i.return,we)}}if(i===n){Ge=null;break}if(a=i.sibling,a!==null){a.return=i.return,Ge=a;break}Ge=i.return}}function Bp(n){for(;Ge!==null;){var i=Ge;if(i===n){Ge=null;break}var a=i.sibling;if(a!==null){a.return=i.return,Ge=a;break}Ge=i.return}}function Gp(n){for(;Ge!==null;){var i=Ge;try{switch(i.tag){case 0:case 11:case 15:var a=i.return;try{al(4,i)}catch(V){Kt(i,a,V)}break;case 1:var c=i.stateNode;if(typeof c.componentDidMount=="function"){var d=i.return;try{c.componentDidMount()}catch(V){Kt(i,d,V)}}var v=i.return;try{wu(i)}catch(V){Kt(i,v,V)}break;case 5:var T=i.return;try{wu(i)}catch(V){Kt(i,T,V)}}}catch(V){Kt(i,i.return,V)}if(i===n){Ge=null;break}var O=i.sibling;if(O!==null){O.return=i.return,Ge=O;break}Ge=i.return}}var Uv=Math.ceil,ll=w.ReactCurrentDispatcher,Au=w.ReactCurrentOwner,ai=w.ReactCurrentBatchConfig,Tt=0,cn=null,Zt=null,_n=0,Jn=0,Gs=vr(0),sn=0,$o=null,Zr=0,cl=0,Cu=0,Ko=null,Hn=null,Ru=0,Hs=1/0,qi=null,ul=!1,bu=null,wr=null,hl=!1,Er=null,dl=0,Jo=0,Pu=null,fl=-1,pl=0;function Nn(){return(Tt&6)!==0?Re():fl!==-1?fl:fl=Re()}function Tr(n){return(n.mode&1)===0?1:(Tt&2)!==0&&_n!==0?_n&-_n:_v.transition!==null?(pl===0&&(pl=Pn()),pl):(n=Ut,n!==0||(n=window.event,n=n===void 0?16:Hd(n.type)),n)}function _i(n,i,a,c){if(50<Jo)throw Jo=0,Pu=null,Error(t(185));kn(n,a,c),((Tt&2)===0||n!==cn)&&(n===cn&&((Tt&2)===0&&(cl|=a),sn===4&&Ar(n,_n)),Vn(n,c),a===1&&Tt===0&&(i.mode&1)===0&&(Hs=Re()+500,Ha&&yr()))}function Vn(n,i){var a=n.callbackNode;ti(n,i);var c=Ri(n,n===cn?_n:0);if(c===0)a!==null&&oe(a),n.callbackNode=null,n.callbackPriority=0;else if(i=c&-c,n.callbackPriority!==i){if(a!=null&&oe(a),i===1)n.tag===0?vv(Vp.bind(null,n)):Rf(Vp.bind(null,n)),fv(function(){(Tt&6)===0&&yr()}),a=null;else{switch(Id(c)){case 1:a=Xe;break;case 4:a=ct;break;case 16:a=ht;break;case 536870912:a=wt;break;default:a=ht}a=Jp(a,Hp.bind(null,n))}n.callbackPriority=i,n.callbackNode=a}}function Hp(n,i){if(fl=-1,pl=0,(Tt&6)!==0)throw Error(t(327));var a=n.callbackNode;if(Vs()&&n.callbackNode!==a)return null;var c=Ri(n,n===cn?_n:0);if(c===0)return null;if((c&30)!==0||(c&n.expiredLanes)!==0||i)i=ml(n,c);else{i=c;var d=Tt;Tt|=2;var v=jp();(cn!==n||_n!==i)&&(qi=null,Hs=Re()+500,es(n,i));do try{kv();break}catch(O){Wp(n,O)}while(!0);Yc(),ll.current=v,Tt=d,Zt!==null?i=0:(cn=null,_n=0,i=sn)}if(i!==0){if(i===2&&(d=zi(n),d!==0&&(c=d,i=Lu(n,d))),i===1)throw a=$o,es(n,0),Ar(n,c),Vn(n,Re()),a;if(i===6)Ar(n,c);else{if(d=n.current.alternate,(c&30)===0&&!Fv(d)&&(i=ml(n,c),i===2&&(v=zi(n),v!==0&&(c=v,i=Lu(n,v))),i===1))throw a=$o,es(n,0),Ar(n,c),Vn(n,Re()),a;switch(n.finishedWork=d,n.finishedLanes=c,i){case 0:case 1:throw Error(t(345));case 2:ts(n,Hn,qi);break;case 3:if(Ar(n,c),(c&130023424)===c&&(i=Ru+500-Re(),10<i)){if(Ri(n,0)!==0)break;if(d=n.suspendedLanes,(d&c)!==c){Nn(),n.pingedLanes|=n.suspendedLanes&d;break}n.timeoutHandle=Oc(ts.bind(null,n,Hn,qi),i);break}ts(n,Hn,qi);break;case 4:if(Ar(n,c),(c&4194240)===c)break;for(i=n.eventTimes,d=-1;0<c;){var T=31-gt(c);v=1<<T,T=i[T],T>d&&(d=T),c&=~v}if(c=d,c=Re()-c,c=(120>c?120:480>c?480:1080>c?1080:1920>c?1920:3e3>c?3e3:4320>c?4320:1960*Uv(c/1960))-c,10<c){n.timeoutHandle=Oc(ts.bind(null,n,Hn,qi),c);break}ts(n,Hn,qi);break;case 5:ts(n,Hn,qi);break;default:throw Error(t(329))}}}return Vn(n,Re()),n.callbackNode===a?Hp.bind(null,n):null}function Lu(n,i){var a=Ko;return n.current.memoizedState.isDehydrated&&(es(n,i).flags|=256),n=ml(n,i),n!==2&&(i=Hn,Hn=a,i!==null&&Nu(i)),n}function Nu(n){Hn===null?Hn=n:Hn.push.apply(Hn,n)}function Fv(n){for(var i=n;;){if(i.flags&16384){var a=i.updateQueue;if(a!==null&&(a=a.stores,a!==null))for(var c=0;c<a.length;c++){var d=a[c],v=d.getSnapshot;d=d.value;try{if(!fi(v(),d))return!1}catch{return!1}}}if(a=i.child,i.subtreeFlags&16384&&a!==null)a.return=i,i=a;else{if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function Ar(n,i){for(i&=~Cu,i&=~cl,n.suspendedLanes|=i,n.pingedLanes&=~i,n=n.expirationTimes;0<i;){var a=31-gt(i),c=1<<a;n[a]=-1,i&=~c}}function Vp(n){if((Tt&6)!==0)throw Error(t(327));Vs();var i=Ri(n,0);if((i&1)===0)return Vn(n,Re()),null;var a=ml(n,i);if(n.tag!==0&&a===2){var c=zi(n);c!==0&&(i=c,a=Lu(n,c))}if(a===1)throw a=$o,es(n,0),Ar(n,i),Vn(n,Re()),a;if(a===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=i,ts(n,Hn,qi),Vn(n,Re()),null}function Du(n,i){var a=Tt;Tt|=1;try{return n(i)}finally{Tt=a,Tt===0&&(Hs=Re()+500,Ha&&yr())}}function Qr(n){Er!==null&&Er.tag===0&&(Tt&6)===0&&Vs();var i=Tt;Tt|=1;var a=ai.transition,c=Ut;try{if(ai.transition=null,Ut=1,n)return n()}finally{Ut=c,ai.transition=a,Tt=i,(Tt&6)===0&&yr()}}function Iu(){Jn=Gs.current,jt(Gs)}function es(n,i){n.finishedWork=null,n.finishedLanes=0;var a=n.timeoutHandle;if(a!==-1&&(n.timeoutHandle=-1,dv(a)),Zt!==null)for(a=Zt.return;a!==null;){var c=a;switch(Vc(c),c.tag){case 1:c=c.type.childContextTypes,c!=null&&Ba();break;case 3:ks(),jt(zn),jt(Sn),nu();break;case 5:eu(c);break;case 4:ks();break;case 13:jt(Yt);break;case 19:jt(Yt);break;case 10:$c(c.type._context);break;case 22:case 23:Iu()}a=a.return}if(cn=n,Zt=n=Cr(n.current,null),_n=Jn=i,sn=0,$o=null,Cu=cl=Zr=0,Hn=Ko=null,$r!==null){for(i=0;i<$r.length;i++)if(a=$r[i],c=a.interleaved,c!==null){a.interleaved=null;var d=c.next,v=a.pending;if(v!==null){var T=v.next;v.next=d,c.next=T}a.pending=c}$r=null}return n}function Wp(n,i){do{var a=Zt;try{if(Yc(),Za.current=nl,Qa){for(var c=$t.memoizedState;c!==null;){var d=c.queue;d!==null&&(d.pending=null),c=c.next}Qa=!1}if(Jr=0,ln=rn=$t=null,Vo=!1,Wo=0,Au.current=null,a===null||a.return===null){sn=1,$o=i,Zt=null;break}e:{var v=n,T=a.return,O=a,V=i;if(i=_n,O.flags|=32768,V!==null&&typeof V=="object"&&typeof V.then=="function"){var re=V,Te=O,Ce=Te.tag;if((Te.mode&1)===0&&(Ce===0||Ce===11||Ce===15)){var we=Te.alternate;we?(Te.updateQueue=we.updateQueue,Te.memoizedState=we.memoizedState,Te.lanes=we.lanes):(Te.updateQueue=null,Te.memoizedState=null)}var ke=mp(T);if(ke!==null){ke.flags&=-257,gp(ke,T,O,v,i),ke.mode&1&&pp(v,re,i),i=ke,V=re;var We=i.updateQueue;if(We===null){var qe=new Set;qe.add(V),i.updateQueue=qe}else We.add(V);break e}else{if((i&1)===0){pp(v,re,i),Uu();break e}V=Error(t(426))}}else if(qt&&O.mode&1){var Jt=mp(T);if(Jt!==null){(Jt.flags&65536)===0&&(Jt.flags|=256),gp(Jt,T,O,v,i),Xc(zs(V,O));break e}}v=V=zs(V,O),sn!==4&&(sn=2),Ko===null?Ko=[v]:Ko.push(v),v=T;do{switch(v.tag){case 3:v.flags|=65536,i&=-i,v.lanes|=i;var Q=dp(v,V,i);zf(v,Q);break e;case 1:O=V;var X=v.type,ne=v.stateNode;if((v.flags&128)===0&&(typeof X.getDerivedStateFromError=="function"||ne!==null&&typeof ne.componentDidCatch=="function"&&(wr===null||!wr.has(ne)))){v.flags|=65536,i&=-i,v.lanes|=i;var be=fp(v,O,i);zf(v,be);break e}}v=v.return}while(v!==null)}qp(a)}catch(Ke){i=Ke,Zt===a&&a!==null&&(Zt=a=a.return);continue}break}while(!0)}function jp(){var n=ll.current;return ll.current=nl,n===null?nl:n}function Uu(){(sn===0||sn===3||sn===2)&&(sn=4),cn===null||(Zr&268435455)===0&&(cl&268435455)===0||Ar(cn,_n)}function ml(n,i){var a=Tt;Tt|=2;var c=jp();(cn!==n||_n!==i)&&(qi=null,es(n,i));do try{Ov();break}catch(d){Wp(n,d)}while(!0);if(Yc(),Tt=a,ll.current=c,Zt!==null)throw Error(t(261));return cn=null,_n=0,sn}function Ov(){for(;Zt!==null;)Xp(Zt)}function kv(){for(;Zt!==null&&!$();)Xp(Zt)}function Xp(n){var i=Kp(n.alternate,n,Jn);n.memoizedProps=n.pendingProps,i===null?qp(n):Zt=i,Au.current=null}function qp(n){var i=n;do{var a=i.alternate;if(n=i.return,(i.flags&32768)===0){if(a=Pv(a,i,Jn),a!==null){Zt=a;return}}else{if(a=Lv(a,i),a!==null){a.flags&=32767,Zt=a;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{sn=6,Zt=null;return}}if(i=i.sibling,i!==null){Zt=i;return}Zt=i=n}while(i!==null);sn===0&&(sn=5)}function ts(n,i,a){var c=Ut,d=ai.transition;try{ai.transition=null,Ut=1,zv(n,i,a,c)}finally{ai.transition=d,Ut=c}return null}function zv(n,i,a,c){do Vs();while(Er!==null);if((Tt&6)!==0)throw Error(t(327));a=n.finishedWork;var d=n.finishedLanes;if(a===null)return null;if(n.finishedWork=null,n.finishedLanes=0,a===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var v=a.lanes|a.childLanes;if(wa(n,v),n===cn&&(Zt=cn=null,_n=0),(a.subtreeFlags&2064)===0&&(a.flags&2064)===0||hl||(hl=!0,Jp(ht,function(){return Vs(),null})),v=(a.flags&15990)!==0,(a.subtreeFlags&15990)!==0||v){v=ai.transition,ai.transition=null;var T=Ut;Ut=1;var O=Tt;Tt|=4,Au.current=null,Dv(n,a),Op(a,n),sv(Uc),Aa=!!Ic,Uc=Ic=null,n.current=a,Iv(a),Pe(),Tt=O,Ut=T,ai.transition=v}else n.current=a;if(hl&&(hl=!1,Er=n,dl=d),v=n.pendingLanes,v===0&&(wr=null),xn(a.stateNode),Vn(n,Re()),i!==null)for(c=n.onRecoverableError,a=0;a<i.length;a++)d=i[a],c(d.value,{componentStack:d.stack,digest:d.digest});if(ul)throw ul=!1,n=bu,bu=null,n;return(dl&1)!==0&&n.tag!==0&&Vs(),v=n.pendingLanes,(v&1)!==0?n===Pu?Jo++:(Jo=0,Pu=n):Jo=0,yr(),null}function Vs(){if(Er!==null){var n=Id(dl),i=ai.transition,a=Ut;try{if(ai.transition=null,Ut=16>n?16:n,Er===null)var c=!1;else{if(n=Er,Er=null,dl=0,(Tt&6)!==0)throw Error(t(331));var d=Tt;for(Tt|=4,Ge=n.current;Ge!==null;){var v=Ge,T=v.child;if((Ge.flags&16)!==0){var O=v.deletions;if(O!==null){for(var V=0;V<O.length;V++){var re=O[V];for(Ge=re;Ge!==null;){var Te=Ge;switch(Te.tag){case 0:case 11:case 15:Yo(8,Te,v)}var Ce=Te.child;if(Ce!==null)Ce.return=Te,Ge=Ce;else for(;Ge!==null;){Te=Ge;var we=Te.sibling,ke=Te.return;if(Np(Te),Te===re){Ge=null;break}if(we!==null){we.return=ke,Ge=we;break}Ge=ke}}}var We=v.alternate;if(We!==null){var qe=We.child;if(qe!==null){We.child=null;do{var Jt=qe.sibling;qe.sibling=null,qe=Jt}while(qe!==null)}}Ge=v}}if((v.subtreeFlags&2064)!==0&&T!==null)T.return=v,Ge=T;else e:for(;Ge!==null;){if(v=Ge,(v.flags&2048)!==0)switch(v.tag){case 0:case 11:case 15:Yo(9,v,v.return)}var Q=v.sibling;if(Q!==null){Q.return=v.return,Ge=Q;break e}Ge=v.return}}var X=n.current;for(Ge=X;Ge!==null;){T=Ge;var ne=T.child;if((T.subtreeFlags&2064)!==0&&ne!==null)ne.return=T,Ge=ne;else e:for(T=X;Ge!==null;){if(O=Ge,(O.flags&2048)!==0)try{switch(O.tag){case 0:case 11:case 15:al(9,O)}}catch(Ke){Kt(O,O.return,Ke)}if(O===T){Ge=null;break e}var be=O.sibling;if(be!==null){be.return=O.return,Ge=be;break e}Ge=O.return}}if(Tt=d,yr(),St&&typeof St.onPostCommitFiberRoot=="function")try{St.onPostCommitFiberRoot(Pt,n)}catch{}c=!0}return c}finally{Ut=a,ai.transition=i}}return!1}function Yp(n,i,a){i=zs(a,i),i=dp(n,i,1),n=Mr(n,i,1),i=Nn(),n!==null&&(kn(n,1,i),Vn(n,i))}function Kt(n,i,a){if(n.tag===3)Yp(n,n,a);else for(;i!==null;){if(i.tag===3){Yp(i,n,a);break}else if(i.tag===1){var c=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof c.componentDidCatch=="function"&&(wr===null||!wr.has(c))){n=zs(a,n),n=fp(i,n,1),i=Mr(i,n,1),n=Nn(),i!==null&&(kn(i,1,n),Vn(i,n));break}}i=i.return}}function Bv(n,i,a){var c=n.pingCache;c!==null&&c.delete(i),i=Nn(),n.pingedLanes|=n.suspendedLanes&a,cn===n&&(_n&a)===a&&(sn===4||sn===3&&(_n&130023424)===_n&&500>Re()-Ru?es(n,0):Cu|=a),Vn(n,i)}function $p(n,i){i===0&&((n.mode&1)===0?i=1:(i=di,di<<=1,(di&130023424)===0&&(di=4194304)));var a=Nn();n=Wi(n,i),n!==null&&(kn(n,i,a),Vn(n,a))}function Gv(n){var i=n.memoizedState,a=0;i!==null&&(a=i.retryLane),$p(n,a)}function Hv(n,i){var a=0;switch(n.tag){case 13:var c=n.stateNode,d=n.memoizedState;d!==null&&(a=d.retryLane);break;case 19:c=n.stateNode;break;default:throw Error(t(314))}c!==null&&c.delete(i),$p(n,a)}var Kp;Kp=function(n,i,a){if(n!==null)if(n.memoizedProps!==i.pendingProps||zn.current)Gn=!0;else{if((n.lanes&a)===0&&(i.flags&128)===0)return Gn=!1,bv(n,i,a);Gn=(n.flags&131072)!==0}else Gn=!1,qt&&(i.flags&1048576)!==0&&bf(i,Wa,i.index);switch(i.lanes=0,i.tag){case 2:var c=i.type;sl(n,i),n=i.pendingProps;var d=Ls(i,Sn.current);Os(i,a),d=su(null,i,c,n,d,a);var v=ou();return i.flags|=1,typeof d=="object"&&d!==null&&typeof d.render=="function"&&d.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,Bn(c)?(v=!0,Ga(i)):v=!1,i.memoizedState=d.state!==null&&d.state!==void 0?d.state:null,Zc(i),d.updater=il,i.stateNode=d,d._reactInternals=i,du(i,c,n,a),i=gu(null,i,c,!0,v,a)):(i.tag=0,qt&&v&&Hc(i),Ln(null,i,d,a),i=i.child),i;case 16:c=i.elementType;e:{switch(sl(n,i),n=i.pendingProps,d=c._init,c=d(c._payload),i.type=c,d=i.tag=Wv(c),n=mi(c,n),d){case 0:i=mu(null,i,c,n,a);break e;case 1:i=Sp(null,i,c,n,a);break e;case 11:i=vp(null,i,c,n,a);break e;case 14:i=_p(null,i,c,mi(c.type,n),a);break e}throw Error(t(306,c,""))}return i;case 0:return c=i.type,d=i.pendingProps,d=i.elementType===c?d:mi(c,d),mu(n,i,c,d,a);case 1:return c=i.type,d=i.pendingProps,d=i.elementType===c?d:mi(c,d),Sp(n,i,c,d,a);case 3:e:{if(wp(i),n===null)throw Error(t(387));c=i.pendingProps,v=i.memoizedState,d=v.element,kf(n,i),Ka(i,c,null,a);var T=i.memoizedState;if(c=T.element,v.isDehydrated)if(v={element:c,isDehydrated:!1,cache:T.cache,pendingSuspenseBoundaries:T.pendingSuspenseBoundaries,transitions:T.transitions},i.updateQueue.baseState=v,i.memoizedState=v,i.flags&256){d=zs(Error(t(423)),i),i=Ep(n,i,c,a,d);break e}else if(c!==d){d=zs(Error(t(424)),i),i=Ep(n,i,c,a,d);break e}else for(Kn=gr(i.stateNode.containerInfo.firstChild),$n=i,qt=!0,pi=null,a=Ff(i,null,c,a),i.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(Is(),c===d){i=Xi(n,i,a);break e}Ln(n,i,c,a)}i=i.child}return i;case 5:return Gf(i),n===null&&jc(i),c=i.type,d=i.pendingProps,v=n!==null?n.memoizedProps:null,T=d.children,Fc(c,d)?T=null:v!==null&&Fc(c,v)&&(i.flags|=32),Mp(n,i),Ln(n,i,T,a),i.child;case 6:return n===null&&jc(i),null;case 13:return Tp(n,i,a);case 4:return Qc(i,i.stateNode.containerInfo),c=i.pendingProps,n===null?i.child=Us(i,null,c,a):Ln(n,i,c,a),i.child;case 11:return c=i.type,d=i.pendingProps,d=i.elementType===c?d:mi(c,d),vp(n,i,c,d,a);case 7:return Ln(n,i,i.pendingProps,a),i.child;case 8:return Ln(n,i,i.pendingProps.children,a),i.child;case 12:return Ln(n,i,i.pendingProps.children,a),i.child;case 10:e:{if(c=i.type._context,d=i.pendingProps,v=i.memoizedProps,T=d.value,Gt(qa,c._currentValue),c._currentValue=T,v!==null)if(fi(v.value,T)){if(v.children===d.children&&!zn.current){i=Xi(n,i,a);break e}}else for(v=i.child,v!==null&&(v.return=i);v!==null;){var O=v.dependencies;if(O!==null){T=v.child;for(var V=O.firstContext;V!==null;){if(V.context===c){if(v.tag===1){V=ji(-1,a&-a),V.tag=2;var re=v.updateQueue;if(re!==null){re=re.shared;var Te=re.pending;Te===null?V.next=V:(V.next=Te.next,Te.next=V),re.pending=V}}v.lanes|=a,V=v.alternate,V!==null&&(V.lanes|=a),Kc(v.return,a,i),O.lanes|=a;break}V=V.next}}else if(v.tag===10)T=v.type===i.type?null:v.child;else if(v.tag===18){if(T=v.return,T===null)throw Error(t(341));T.lanes|=a,O=T.alternate,O!==null&&(O.lanes|=a),Kc(T,a,i),T=v.sibling}else T=v.child;if(T!==null)T.return=v;else for(T=v;T!==null;){if(T===i){T=null;break}if(v=T.sibling,v!==null){v.return=T.return,T=v;break}T=T.return}v=T}Ln(n,i,d.children,a),i=i.child}return i;case 9:return d=i.type,c=i.pendingProps.children,Os(i,a),d=si(d),c=c(d),i.flags|=1,Ln(n,i,c,a),i.child;case 14:return c=i.type,d=mi(c,i.pendingProps),d=mi(c.type,d),_p(n,i,c,d,a);case 15:return yp(n,i,i.type,i.pendingProps,a);case 17:return c=i.type,d=i.pendingProps,d=i.elementType===c?d:mi(c,d),sl(n,i),i.tag=1,Bn(c)?(n=!0,Ga(i)):n=!1,Os(i,a),up(i,c,d),du(i,c,d,a),gu(null,i,c,!0,n,a);case 19:return Cp(n,i,a);case 22:return xp(n,i,a)}throw Error(t(156,i.tag))};function Jp(n,i){return se(n,i)}function Vv(n,i,a,c){this.tag=n,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=c,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function li(n,i,a,c){return new Vv(n,i,a,c)}function Fu(n){return n=n.prototype,!(!n||!n.isReactComponent)}function Wv(n){if(typeof n=="function")return Fu(n)?1:0;if(n!=null){if(n=n.$$typeof,n===J)return 11;if(n===me)return 14}return 2}function Cr(n,i){var a=n.alternate;return a===null?(a=li(n.tag,i,n.key,n.mode),a.elementType=n.elementType,a.type=n.type,a.stateNode=n.stateNode,a.alternate=n,n.alternate=a):(a.pendingProps=i,a.type=n.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=n.flags&14680064,a.childLanes=n.childLanes,a.lanes=n.lanes,a.child=n.child,a.memoizedProps=n.memoizedProps,a.memoizedState=n.memoizedState,a.updateQueue=n.updateQueue,i=n.dependencies,a.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},a.sibling=n.sibling,a.index=n.index,a.ref=n.ref,a}function gl(n,i,a,c,d,v){var T=2;if(c=n,typeof n=="function")Fu(n)&&(T=1);else if(typeof n=="string")T=5;else e:switch(n){case I:return ns(a.children,d,v,i);case F:T=8,d|=8;break;case b:return n=li(12,a,i,d|2),n.elementType=b,n.lanes=v,n;case K:return n=li(13,a,i,d),n.elementType=K,n.lanes=v,n;case le:return n=li(19,a,i,d),n.elementType=le,n.lanes=v,n;case fe:return vl(a,d,v,i);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case A:T=10;break e;case z:T=9;break e;case J:T=11;break e;case me:T=14;break e;case ae:T=16,c=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return i=li(T,a,i,d),i.elementType=n,i.type=c,i.lanes=v,i}function ns(n,i,a,c){return n=li(7,n,c,i),n.lanes=a,n}function vl(n,i,a,c){return n=li(22,n,c,i),n.elementType=fe,n.lanes=a,n.stateNode={isHidden:!1},n}function Ou(n,i,a){return n=li(6,n,null,i),n.lanes=a,n}function ku(n,i,a){return i=li(4,n.children!==null?n.children:[],n.key,i),i.lanes=a,i.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},i}function jv(n,i,a,c,d){this.tag=i,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=ni(0),this.expirationTimes=ni(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ni(0),this.identifierPrefix=c,this.onRecoverableError=d,this.mutableSourceEagerHydrationData=null}function zu(n,i,a,c,d,v,T,O,V){return n=new jv(n,i,a,O,V),i===1?(i=1,v===!0&&(i|=8)):i=0,v=li(3,null,null,i),n.current=v,v.stateNode=n,v.memoizedState={element:c,isDehydrated:a,cache:null,transitions:null,pendingSuspenseBoundaries:null},Zc(v),n}function Xv(n,i,a){var c=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:D,key:c==null?null:""+c,children:n,containerInfo:i,implementation:a}}function Zp(n){if(!n)return _r;n=n._reactInternals;e:{if(Ci(n)!==n||n.tag!==1)throw Error(t(170));var i=n;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(Bn(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(t(171))}if(n.tag===1){var a=n.type;if(Bn(a))return Af(n,a,i)}return i}function Qp(n,i,a,c,d,v,T,O,V){return n=zu(a,c,!0,n,d,v,T,O,V),n.context=Zp(null),a=n.current,c=Nn(),d=Tr(a),v=ji(c,d),v.callback=i??null,Mr(a,v,d),n.current.lanes=d,kn(n,d,c),Vn(n,c),n}function _l(n,i,a,c){var d=i.current,v=Nn(),T=Tr(d);return a=Zp(a),i.context===null?i.context=a:i.pendingContext=a,i=ji(v,T),i.payload={element:n},c=c===void 0?null:c,c!==null&&(i.callback=c),n=Mr(d,i,T),n!==null&&(_i(n,d,T,v),$a(n,d,T)),T}function yl(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function em(n,i){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var a=n.retryLane;n.retryLane=a!==0&&a<i?a:i}}function Bu(n,i){em(n,i),(n=n.alternate)&&em(n,i)}function qv(){return null}var tm=typeof reportError=="function"?reportError:function(n){console.error(n)};function Gu(n){this._internalRoot=n}xl.prototype.render=Gu.prototype.render=function(n){var i=this._internalRoot;if(i===null)throw Error(t(409));_l(n,i,null,null)},xl.prototype.unmount=Gu.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var i=n.containerInfo;Qr(function(){_l(null,n,null,null)}),i[Bi]=null}};function xl(n){this._internalRoot=n}xl.prototype.unstable_scheduleHydration=function(n){if(n){var i=Od();n={blockedOn:null,target:n,priority:i};for(var a=0;a<fr.length&&i!==0&&i<fr[a].priority;a++);fr.splice(a,0,n),a===0&&Bd(n)}};function Hu(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function Ml(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function nm(){}function Yv(n,i,a,c,d){if(d){if(typeof c=="function"){var v=c;c=function(){var re=yl(T);v.call(re)}}var T=Qp(i,c,n,0,null,!1,!1,"",nm);return n._reactRootContainer=T,n[Bi]=T.current,Uo(n.nodeType===8?n.parentNode:n),Qr(),T}for(;d=n.lastChild;)n.removeChild(d);if(typeof c=="function"){var O=c;c=function(){var re=yl(V);O.call(re)}}var V=zu(n,0,!1,null,null,!1,!1,"",nm);return n._reactRootContainer=V,n[Bi]=V.current,Uo(n.nodeType===8?n.parentNode:n),Qr(function(){_l(i,V,a,c)}),V}function Sl(n,i,a,c,d){var v=a._reactRootContainer;if(v){var T=v;if(typeof d=="function"){var O=d;d=function(){var V=yl(T);O.call(V)}}_l(i,T,n,d)}else T=Yv(a,i,n,d,c);return yl(T)}Ud=function(n){switch(n.tag){case 3:var i=n.stateNode;if(i.current.memoizedState.isDehydrated){var a=nn(i.pendingLanes);a!==0&&(dc(i,a|1),Vn(i,Re()),(Tt&6)===0&&(Hs=Re()+500,yr()))}break;case 13:Qr(function(){var c=Wi(n,1);if(c!==null){var d=Nn();_i(c,n,1,d)}}),Bu(n,1)}},fc=function(n){if(n.tag===13){var i=Wi(n,134217728);if(i!==null){var a=Nn();_i(i,n,134217728,a)}Bu(n,134217728)}},Fd=function(n){if(n.tag===13){var i=Tr(n),a=Wi(n,i);if(a!==null){var c=Nn();_i(a,n,i,c)}Bu(n,i)}},Od=function(){return Ut},kd=function(n,i){var a=Ut;try{return Ut=n,i()}finally{Ut=a}},Ie=function(n,i,a){switch(i){case"input":if(mt(n,a),i=a.name,a.type==="radio"&&i!=null){for(a=n;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<a.length;i++){var c=a[i];if(c!==n&&c.form===n.form){var d=za(c);if(!d)throw Error(t(90));ze(c),mt(c,d)}}}break;case"textarea":ye(n,a);break;case"select":i=a.value,i!=null&&U(n,!!a.multiple,i,!1)}},Vt=Du,tn=Qr;var $v={usingClientEntryPoint:!1,Events:[ko,bs,za,Fe,pt,Du]},Zo={findFiberByHostInstance:jr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Kv={bundleType:Zo.bundleType,version:Zo.version,rendererPackageName:Zo.rendererPackageName,rendererConfig:Zo.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:w.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=P(n),n===null?null:n.stateNode},findFiberByHostInstance:Zo.findFiberByHostInstance||qv,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var wl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!wl.isDisabled&&wl.supportsFiber)try{Pt=wl.inject(Kv),St=wl}catch{}}return Wn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=$v,Wn.createPortal=function(n,i){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Hu(i))throw Error(t(200));return Xv(n,i,null,a)},Wn.createRoot=function(n,i){if(!Hu(n))throw Error(t(299));var a=!1,c="",d=tm;return i!=null&&(i.unstable_strictMode===!0&&(a=!0),i.identifierPrefix!==void 0&&(c=i.identifierPrefix),i.onRecoverableError!==void 0&&(d=i.onRecoverableError)),i=zu(n,1,!1,null,null,a,!1,c,d),n[Bi]=i.current,Uo(n.nodeType===8?n.parentNode:n),new Gu(i)},Wn.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var i=n._reactInternals;if(i===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=P(i),n=n===null?null:n.stateNode,n},Wn.flushSync=function(n){return Qr(n)},Wn.hydrate=function(n,i,a){if(!Ml(i))throw Error(t(200));return Sl(null,n,i,!0,a)},Wn.hydrateRoot=function(n,i,a){if(!Hu(n))throw Error(t(405));var c=a!=null&&a.hydratedSources||null,d=!1,v="",T=tm;if(a!=null&&(a.unstable_strictMode===!0&&(d=!0),a.identifierPrefix!==void 0&&(v=a.identifierPrefix),a.onRecoverableError!==void 0&&(T=a.onRecoverableError)),i=Qp(i,null,n,1,a??null,d,!1,v,T),n[Bi]=i.current,Uo(n),c)for(n=0;n<c.length;n++)a=c[n],d=a._getVersion,d=d(a._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[a,d]:i.mutableSourceEagerHydrationData.push(a,d);return new xl(i)},Wn.render=function(n,i,a){if(!Ml(i))throw Error(t(200));return Sl(null,n,i,!1,a)},Wn.unmountComponentAtNode=function(n){if(!Ml(n))throw Error(t(40));return n._reactRootContainer?(Qr(function(){Sl(null,null,n,!1,function(){n._reactRootContainer=null,n[Bi]=null})}),!0):!1},Wn.unstable_batchedUpdates=Du,Wn.unstable_renderSubtreeIntoContainer=function(n,i,a,c){if(!Ml(a))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return Sl(n,i,a,!1,c)},Wn.version="18.3.1-next-f1338f8080-20240426",Wn}var um;function a_(){if(um)return ju.exports;um=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),ju.exports=o_(),ju.exports}var hm;function l_(){if(hm)return El;hm=1;var s=a_();return El.createRoot=s.createRoot,El.hydrateRoot=s.hydrateRoot,El}var c_=l_();const u_=wg(c_);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const gd="170",h_=0,dm=1,d_=2,Eg=1,Tg=2,Qi=3,Gr=0,qn=1,Xn=2,zr=0,ao=1,In=2,fm=3,pm=4,f_=5,ps=100,p_=101,m_=102,g_=103,v_=104,__=200,y_=201,x_=202,M_=203,Rh=204,bh=205,S_=206,w_=207,E_=208,T_=209,A_=210,C_=211,R_=212,b_=213,P_=214,Ph=0,Lh=1,Nh=2,uo=3,Dh=4,Ih=5,Uh=6,Fh=7,Ag=0,L_=1,N_=2,Br=0,D_=1,I_=2,U_=3,Cg=4,F_=5,O_=6,k_=7,Rg=300,ho=301,fo=302,Oh=303,kh=304,oc=306,zh=1e3,gs=1001,Bh=1002,Ti=1003,z_=1004,Tl=1005,Ii=1006,Yu=1007,vs=1008,ar=1009,bg=1010,Pg=1011,pa=1012,vd=1013,_s=1014,ir=1015,ga=1016,_d=1017,yd=1018,po=1020,Lg=35902,Ng=1021,Dg=1022,Ei=1023,Ig=1024,Ug=1025,lo=1026,mo=1027,Fg=1028,xd=1029,Og=1030,Md=1031,Sd=1033,$l=33776,Kl=33777,Jl=33778,Zl=33779,Gh=35840,Hh=35841,Vh=35842,Wh=35843,jh=36196,Xh=37492,qh=37496,Yh=37808,$h=37809,Kh=37810,Jh=37811,Zh=37812,Qh=37813,ed=37814,td=37815,nd=37816,id=37817,rd=37818,sd=37819,od=37820,ad=37821,Ql=36492,ld=36494,cd=36495,kg=36283,ud=36284,hd=36285,dd=36286,B_=3200,G_=3201,zg=0,H_=1,kr="",ui="srgb",vo="srgb-linear",ac="linear",Ot="srgb",Ws=7680,mm=519,V_=512,W_=513,j_=514,Bg=515,X_=516,q_=517,Y_=518,$_=519,gm=35044,vm="300 es",rr=2e3,nc=2001;class _o{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const r=this._listeners;return r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const o=this._listeners[e];if(o!==void 0){const l=o.indexOf(t);l!==-1&&o.splice(l,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const r=this._listeners[e.type];if(r!==void 0){e.target=this;const o=r.slice(0);for(let l=0,u=o.length;l<u;l++)o[l].call(this,e);e.target=null}}}const An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let _m=1234567;const ua=Math.PI/180,ma=180/Math.PI;function yo(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(An[s&255]+An[s>>8&255]+An[s>>16&255]+An[s>>24&255]+"-"+An[e&255]+An[e>>8&255]+"-"+An[e>>16&15|64]+An[e>>24&255]+"-"+An[t&63|128]+An[t>>8&255]+"-"+An[t>>16&255]+An[t>>24&255]+An[r&255]+An[r>>8&255]+An[r>>16&255]+An[r>>24&255]).toLowerCase()}function pn(s,e,t){return Math.max(e,Math.min(t,s))}function wd(s,e){return(s%e+e)%e}function K_(s,e,t,r,o){return r+(s-e)*(o-r)/(t-e)}function J_(s,e,t){return s!==e?(t-s)/(e-s):0}function ha(s,e,t){return(1-t)*s+t*e}function Z_(s,e,t,r){return ha(s,e,1-Math.exp(-t*r))}function Q_(s,e=1){return e-Math.abs(wd(s,e*2)-e)}function ey(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function ty(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function ny(s,e){return s+Math.floor(Math.random()*(e-s+1))}function iy(s,e){return s+Math.random()*(e-s)}function ry(s){return s*(.5-Math.random())}function sy(s){s!==void 0&&(_m=s);let e=_m+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function oy(s){return s*ua}function ay(s){return s*ma}function ly(s){return(s&s-1)===0&&s!==0}function cy(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function uy(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function hy(s,e,t,r,o){const l=Math.cos,u=Math.sin,h=l(t/2),f=u(t/2),p=l((e+r)/2),m=u((e+r)/2),_=l((e-r)/2),x=u((e-r)/2),g=l((r-e)/2),S=u((r-e)/2);switch(o){case"XYX":s.set(h*m,f*_,f*x,h*p);break;case"YZY":s.set(f*x,h*m,f*_,h*p);break;case"ZXZ":s.set(f*_,f*x,h*m,h*p);break;case"XZX":s.set(h*m,f*S,f*g,h*p);break;case"YXY":s.set(f*g,h*m,f*S,h*p);break;case"ZYZ":s.set(f*S,f*g,h*m,h*p);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+o)}}function ro(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Dn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const jn={DEG2RAD:ua,RAD2DEG:ma,generateUUID:yo,clamp:pn,euclideanModulo:wd,mapLinear:K_,inverseLerp:J_,lerp:ha,damp:Z_,pingpong:Q_,smoothstep:ey,smootherstep:ty,randInt:ny,randFloat:iy,randFloatSpread:ry,seededRandom:sy,degToRad:oy,radToDeg:ay,isPowerOfTwo:ly,ceilPowerOfTwo:cy,floorPowerOfTwo:uy,setQuaternionFromProperEuler:hy,normalize:Dn,denormalize:ro};class Ve{constructor(e=0,t=0){Ve.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,r=this.y,o=e.elements;return this.x=o[0]*t+o[3]*r+o[6],this.y=o[1]*t+o[4]*r+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(pn(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const r=Math.cos(t),o=Math.sin(t),l=this.x-e.x,u=this.y-e.y;return this.x=l*r-u*o+e.x,this.y=l*o+u*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class _t{constructor(e,t,r,o,l,u,h,f,p){_t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,o,l,u,h,f,p)}set(e,t,r,o,l,u,h,f,p){const m=this.elements;return m[0]=e,m[1]=o,m[2]=h,m[3]=t,m[4]=l,m[5]=f,m[6]=r,m[7]=u,m[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,l=this.elements,u=r[0],h=r[3],f=r[6],p=r[1],m=r[4],_=r[7],x=r[2],g=r[5],S=r[8],E=o[0],M=o[3],y=o[6],R=o[1],N=o[4],w=o[7],B=o[2],D=o[5],I=o[8];return l[0]=u*E+h*R+f*B,l[3]=u*M+h*N+f*D,l[6]=u*y+h*w+f*I,l[1]=p*E+m*R+_*B,l[4]=p*M+m*N+_*D,l[7]=p*y+m*w+_*I,l[2]=x*E+g*R+S*B,l[5]=x*M+g*N+S*D,l[8]=x*y+g*w+S*I,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],u=e[4],h=e[5],f=e[6],p=e[7],m=e[8];return t*u*m-t*h*p-r*l*m+r*h*f+o*l*p-o*u*f}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],u=e[4],h=e[5],f=e[6],p=e[7],m=e[8],_=m*u-h*p,x=h*f-m*l,g=p*l-u*f,S=t*_+r*x+o*g;if(S===0)return this.set(0,0,0,0,0,0,0,0,0);const E=1/S;return e[0]=_*E,e[1]=(o*p-m*r)*E,e[2]=(h*r-o*u)*E,e[3]=x*E,e[4]=(m*t-o*f)*E,e[5]=(o*l-h*t)*E,e[6]=g*E,e[7]=(r*f-p*t)*E,e[8]=(u*t-r*l)*E,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,o,l,u,h){const f=Math.cos(l),p=Math.sin(l);return this.set(r*f,r*p,-r*(f*u+p*h)+u+e,-o*p,o*f,-o*(-p*u+f*h)+h+t,0,0,1),this}scale(e,t){return this.premultiply($u.makeScale(e,t)),this}rotate(e){return this.premultiply($u.makeRotation(-e)),this}translate(e,t){return this.premultiply($u.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<9;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const $u=new _t;function Gg(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function ic(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function dy(){const s=ic("canvas");return s.style.display="block",s}const ym={};function aa(s){s in ym||(ym[s]=!0,console.warn(s))}function fy(s,e,t){return new Promise(function(r,o){function l(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:o();break;case s.TIMEOUT_EXPIRED:setTimeout(l,t);break;default:r()}}setTimeout(l,t)})}function py(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function my(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const At={enabled:!0,workingColorSpace:vo,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Ot&&(s.r=or(s.r),s.g=or(s.g),s.b=or(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Ot&&(s.r=co(s.r),s.g=co(s.g),s.b=co(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===kr?ac:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function or(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function co(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const xm=[.64,.33,.3,.6,.15,.06],Mm=[.2126,.7152,.0722],Sm=[.3127,.329],wm=new _t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Em=new _t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);At.define({[vo]:{primaries:xm,whitePoint:Sm,transfer:ac,toXYZ:wm,fromXYZ:Em,luminanceCoefficients:Mm,workingColorSpaceConfig:{unpackColorSpace:ui},outputColorSpaceConfig:{drawingBufferColorSpace:ui}},[ui]:{primaries:xm,whitePoint:Sm,transfer:Ot,toXYZ:wm,fromXYZ:Em,luminanceCoefficients:Mm,outputColorSpaceConfig:{drawingBufferColorSpace:ui}}});let js;class gy{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{js===void 0&&(js=ic("canvas")),js.width=e.width,js.height=e.height;const r=js.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),t=js}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ic("canvas");t.width=e.width,t.height=e.height;const r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const o=r.getImageData(0,0,e.width,e.height),l=o.data;for(let u=0;u<l.length;u++)l[u]=or(l[u]/255)*255;return r.putImageData(o,0,0),t}else if(e.data){const t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(or(t[r]/255)*255):t[r]=or(t[r]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let vy=0;class Hg{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:vy++}),this.uuid=yo(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},o=this.data;if(o!==null){let l;if(Array.isArray(o)){l=[];for(let u=0,h=o.length;u<h;u++)o[u].isDataTexture?l.push(Ku(o[u].image)):l.push(Ku(o[u]))}else l=Ku(o);r.url=l}return t||(e.images[this.uuid]=r),r}}function Ku(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?gy.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let _y=0;class Fn extends _o{constructor(e=Fn.DEFAULT_IMAGE,t=Fn.DEFAULT_MAPPING,r=gs,o=gs,l=Ii,u=vs,h=Ei,f=ar,p=Fn.DEFAULT_ANISOTROPY,m=kr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_y++}),this.uuid=yo(),this.name="",this.source=new Hg(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=r,this.wrapT=o,this.magFilter=l,this.minFilter=u,this.anisotropy=p,this.format=h,this.internalFormat=null,this.type=f,this.offset=new Ve(0,0),this.repeat=new Ve(1,1),this.center=new Ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Rg)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case zh:e.x=e.x-Math.floor(e.x);break;case gs:e.x=e.x<0?0:1;break;case Bh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case zh:e.y=e.y-Math.floor(e.y);break;case gs:e.y=e.y<0?0:1;break;case Bh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Fn.DEFAULT_IMAGE=null;Fn.DEFAULT_MAPPING=Rg;Fn.DEFAULT_ANISOTROPY=1;class kt{constructor(e=0,t=0,r=0,o=1){kt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=r,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,o){return this.x=e,this.y=t,this.z=r,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,l=this.w,u=e.elements;return this.x=u[0]*t+u[4]*r+u[8]*o+u[12]*l,this.y=u[1]*t+u[5]*r+u[9]*o+u[13]*l,this.z=u[2]*t+u[6]*r+u[10]*o+u[14]*l,this.w=u[3]*t+u[7]*r+u[11]*o+u[15]*l,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,r,o,l;const f=e.elements,p=f[0],m=f[4],_=f[8],x=f[1],g=f[5],S=f[9],E=f[2],M=f[6],y=f[10];if(Math.abs(m-x)<.01&&Math.abs(_-E)<.01&&Math.abs(S-M)<.01){if(Math.abs(m+x)<.1&&Math.abs(_+E)<.1&&Math.abs(S+M)<.1&&Math.abs(p+g+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const N=(p+1)/2,w=(g+1)/2,B=(y+1)/2,D=(m+x)/4,I=(_+E)/4,F=(S+M)/4;return N>w&&N>B?N<.01?(r=0,o=.707106781,l=.707106781):(r=Math.sqrt(N),o=D/r,l=I/r):w>B?w<.01?(r=.707106781,o=0,l=.707106781):(o=Math.sqrt(w),r=D/o,l=F/o):B<.01?(r=.707106781,o=.707106781,l=0):(l=Math.sqrt(B),r=I/l,o=F/l),this.set(r,o,l,t),this}let R=Math.sqrt((M-S)*(M-S)+(_-E)*(_-E)+(x-m)*(x-m));return Math.abs(R)<.001&&(R=1),this.x=(M-S)/R,this.y=(_-E)/R,this.z=(x-m)/R,this.w=Math.acos((p+g+y-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class yy extends _o{constructor(e=1,t=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new kt(0,0,e,t),this.scissorTest=!1,this.viewport=new kt(0,0,e,t);const o={width:e,height:t,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ii,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);const l=new Fn(o,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);l.flipY=!1,l.generateMipmaps=r.generateMipmaps,l.internalFormat=r.internalFormat,this.textures=[];const u=r.count;for(let h=0;h<u;h++)this.textures[h]=l.clone(),this.textures[h].isRenderTargetTexture=!0;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let o=0,l=this.textures.length;o<l;o++)this.textures[o].image.width=e,this.textures[o].image.height=t,this.textures[o].image.depth=r;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let r=0,o=e.textures.length;r<o;r++)this.textures[r]=e.textures[r].clone(),this.textures[r].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Hg(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ys extends yy{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}}class Vg extends Fn{constructor(e=null,t=1,r=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=Ti,this.minFilter=Ti,this.wrapR=gs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class xy extends Fn{constructor(e=null,t=1,r=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=Ti,this.minFilter=Ti,this.wrapR=gs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class va{constructor(e=0,t=0,r=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=o}static slerpFlat(e,t,r,o,l,u,h){let f=r[o+0],p=r[o+1],m=r[o+2],_=r[o+3];const x=l[u+0],g=l[u+1],S=l[u+2],E=l[u+3];if(h===0){e[t+0]=f,e[t+1]=p,e[t+2]=m,e[t+3]=_;return}if(h===1){e[t+0]=x,e[t+1]=g,e[t+2]=S,e[t+3]=E;return}if(_!==E||f!==x||p!==g||m!==S){let M=1-h;const y=f*x+p*g+m*S+_*E,R=y>=0?1:-1,N=1-y*y;if(N>Number.EPSILON){const B=Math.sqrt(N),D=Math.atan2(B,y*R);M=Math.sin(M*D)/B,h=Math.sin(h*D)/B}const w=h*R;if(f=f*M+x*w,p=p*M+g*w,m=m*M+S*w,_=_*M+E*w,M===1-h){const B=1/Math.sqrt(f*f+p*p+m*m+_*_);f*=B,p*=B,m*=B,_*=B}}e[t]=f,e[t+1]=p,e[t+2]=m,e[t+3]=_}static multiplyQuaternionsFlat(e,t,r,o,l,u){const h=r[o],f=r[o+1],p=r[o+2],m=r[o+3],_=l[u],x=l[u+1],g=l[u+2],S=l[u+3];return e[t]=h*S+m*_+f*g-p*x,e[t+1]=f*S+m*x+p*_-h*g,e[t+2]=p*S+m*g+h*x-f*_,e[t+3]=m*S-h*_-f*x-p*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,o){return this._x=e,this._y=t,this._z=r,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const r=e._x,o=e._y,l=e._z,u=e._order,h=Math.cos,f=Math.sin,p=h(r/2),m=h(o/2),_=h(l/2),x=f(r/2),g=f(o/2),S=f(l/2);switch(u){case"XYZ":this._x=x*m*_+p*g*S,this._y=p*g*_-x*m*S,this._z=p*m*S+x*g*_,this._w=p*m*_-x*g*S;break;case"YXZ":this._x=x*m*_+p*g*S,this._y=p*g*_-x*m*S,this._z=p*m*S-x*g*_,this._w=p*m*_+x*g*S;break;case"ZXY":this._x=x*m*_-p*g*S,this._y=p*g*_+x*m*S,this._z=p*m*S+x*g*_,this._w=p*m*_-x*g*S;break;case"ZYX":this._x=x*m*_-p*g*S,this._y=p*g*_+x*m*S,this._z=p*m*S-x*g*_,this._w=p*m*_+x*g*S;break;case"YZX":this._x=x*m*_+p*g*S,this._y=p*g*_+x*m*S,this._z=p*m*S-x*g*_,this._w=p*m*_-x*g*S;break;case"XZY":this._x=x*m*_-p*g*S,this._y=p*g*_-x*m*S,this._z=p*m*S+x*g*_,this._w=p*m*_+x*g*S;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+u)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const r=t/2,o=Math.sin(r);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,r=t[0],o=t[4],l=t[8],u=t[1],h=t[5],f=t[9],p=t[2],m=t[6],_=t[10],x=r+h+_;if(x>0){const g=.5/Math.sqrt(x+1);this._w=.25/g,this._x=(m-f)*g,this._y=(l-p)*g,this._z=(u-o)*g}else if(r>h&&r>_){const g=2*Math.sqrt(1+r-h-_);this._w=(m-f)/g,this._x=.25*g,this._y=(o+u)/g,this._z=(l+p)/g}else if(h>_){const g=2*Math.sqrt(1+h-r-_);this._w=(l-p)/g,this._x=(o+u)/g,this._y=.25*g,this._z=(f+m)/g}else{const g=2*Math.sqrt(1+_-r-h);this._w=(u-o)/g,this._x=(l+p)/g,this._y=(f+m)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pn(this.dot(e),-1,1)))}rotateTowards(e,t){const r=this.angleTo(e);if(r===0)return this;const o=Math.min(1,t/r);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const r=e._x,o=e._y,l=e._z,u=e._w,h=t._x,f=t._y,p=t._z,m=t._w;return this._x=r*m+u*h+o*p-l*f,this._y=o*m+u*f+l*h-r*p,this._z=l*m+u*p+r*f-o*h,this._w=u*m-r*h-o*f-l*p,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const r=this._x,o=this._y,l=this._z,u=this._w;let h=u*e._w+r*e._x+o*e._y+l*e._z;if(h<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,h=-h):this.copy(e),h>=1)return this._w=u,this._x=r,this._y=o,this._z=l,this;const f=1-h*h;if(f<=Number.EPSILON){const g=1-t;return this._w=g*u+t*this._w,this._x=g*r+t*this._x,this._y=g*o+t*this._y,this._z=g*l+t*this._z,this.normalize(),this}const p=Math.sqrt(f),m=Math.atan2(p,h),_=Math.sin((1-t)*m)/p,x=Math.sin(t*m)/p;return this._w=u*_+this._w*x,this._x=r*_+this._x*x,this._y=o*_+this._y*x,this._z=l*_+this._z*x,this._onChangeCallback(),this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),o=Math.sqrt(1-r),l=Math.sqrt(r);return this.set(o*Math.sin(e),o*Math.cos(e),l*Math.sin(t),l*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class G{constructor(e=0,t=0,r=0){G.prototype.isVector3=!0,this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Tm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Tm.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,r=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[3]*r+l[6]*o,this.y=l[1]*t+l[4]*r+l[7]*o,this.z=l[2]*t+l[5]*r+l[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,l=e.elements,u=1/(l[3]*t+l[7]*r+l[11]*o+l[15]);return this.x=(l[0]*t+l[4]*r+l[8]*o+l[12])*u,this.y=(l[1]*t+l[5]*r+l[9]*o+l[13])*u,this.z=(l[2]*t+l[6]*r+l[10]*o+l[14])*u,this}applyQuaternion(e){const t=this.x,r=this.y,o=this.z,l=e.x,u=e.y,h=e.z,f=e.w,p=2*(u*o-h*r),m=2*(h*t-l*o),_=2*(l*r-u*t);return this.x=t+f*p+u*_-h*m,this.y=r+f*m+h*p-l*_,this.z=o+f*_+l*m-u*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,r=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[4]*r+l[8]*o,this.y=l[1]*t+l[5]*r+l[9]*o,this.z=l[2]*t+l[6]*r+l[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const r=e.x,o=e.y,l=e.z,u=t.x,h=t.y,f=t.z;return this.x=o*f-l*h,this.y=l*u-r*f,this.z=r*h-o*u,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Ju.copy(this).projectOnVector(e),this.sub(Ju)}reflect(e){return this.sub(Ju.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(pn(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y,o=this.z-e.z;return t*t+r*r+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){const o=Math.sin(t)*e;return this.x=o*Math.sin(r),this.y=Math.cos(t)*e,this.z=o*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,r=Math.sqrt(1-t*t);return this.x=r*Math.cos(e),this.y=t,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ju=new G,Tm=new va;class _a{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(yi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(yi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const r=yi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const l=r.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0)for(let u=0,h=l.count;u<h;u++)e.isMesh===!0?e.getVertexPosition(u,yi):yi.fromBufferAttribute(l,u),yi.applyMatrix4(e.matrixWorld),this.expandByPoint(yi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Al.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),Al.copy(r.boundingBox)),Al.applyMatrix4(e.matrixWorld),this.union(Al)}const o=e.children;for(let l=0,u=o.length;l<u;l++)this.expandByObject(o[l],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,yi),yi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ea),Cl.subVectors(this.max,ea),Xs.subVectors(e.a,ea),qs.subVectors(e.b,ea),Ys.subVectors(e.c,ea),br.subVectors(qs,Xs),Pr.subVectors(Ys,qs),is.subVectors(Xs,Ys);let t=[0,-br.z,br.y,0,-Pr.z,Pr.y,0,-is.z,is.y,br.z,0,-br.x,Pr.z,0,-Pr.x,is.z,0,-is.x,-br.y,br.x,0,-Pr.y,Pr.x,0,-is.y,is.x,0];return!Zu(t,Xs,qs,Ys,Cl)||(t=[1,0,0,0,1,0,0,0,1],!Zu(t,Xs,qs,Ys,Cl))?!1:(Rl.crossVectors(br,Pr),t=[Rl.x,Rl.y,Rl.z],Zu(t,Xs,qs,Ys,Cl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,yi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(yi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Yi=[new G,new G,new G,new G,new G,new G,new G,new G],yi=new G,Al=new _a,Xs=new G,qs=new G,Ys=new G,br=new G,Pr=new G,is=new G,ea=new G,Cl=new G,Rl=new G,rs=new G;function Zu(s,e,t,r,o){for(let l=0,u=s.length-3;l<=u;l+=3){rs.fromArray(s,l);const h=o.x*Math.abs(rs.x)+o.y*Math.abs(rs.y)+o.z*Math.abs(rs.z),f=e.dot(rs),p=t.dot(rs),m=r.dot(rs);if(Math.max(-Math.max(f,p,m),Math.min(f,p,m))>h)return!1}return!0}const My=new _a,ta=new G,Qu=new G;class lc{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const r=this.center;t!==void 0?r.copy(t):My.setFromPoints(e).getCenter(r);let o=0;for(let l=0,u=e.length;l<u;l++)o=Math.max(o,r.distanceToSquared(e[l]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ta.subVectors(e,this.center);const t=ta.lengthSq();if(t>this.radius*this.radius){const r=Math.sqrt(t),o=(r-this.radius)*.5;this.center.addScaledVector(ta,o/r),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Qu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ta.copy(e.center).add(Qu)),this.expandByPoint(ta.copy(e.center).sub(Qu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const $i=new G,eh=new G,bl=new G,Lr=new G,th=new G,Pl=new G,nh=new G;class Wg{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$i)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=$i.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($i.copy(this.origin).addScaledVector(this.direction,t),$i.distanceToSquared(e))}distanceSqToSegment(e,t,r,o){eh.copy(e).add(t).multiplyScalar(.5),bl.copy(t).sub(e).normalize(),Lr.copy(this.origin).sub(eh);const l=e.distanceTo(t)*.5,u=-this.direction.dot(bl),h=Lr.dot(this.direction),f=-Lr.dot(bl),p=Lr.lengthSq(),m=Math.abs(1-u*u);let _,x,g,S;if(m>0)if(_=u*f-h,x=u*h-f,S=l*m,_>=0)if(x>=-S)if(x<=S){const E=1/m;_*=E,x*=E,g=_*(_+u*x+2*h)+x*(u*_+x+2*f)+p}else x=l,_=Math.max(0,-(u*x+h)),g=-_*_+x*(x+2*f)+p;else x=-l,_=Math.max(0,-(u*x+h)),g=-_*_+x*(x+2*f)+p;else x<=-S?(_=Math.max(0,-(-u*l+h)),x=_>0?-l:Math.min(Math.max(-l,-f),l),g=-_*_+x*(x+2*f)+p):x<=S?(_=0,x=Math.min(Math.max(-l,-f),l),g=x*(x+2*f)+p):(_=Math.max(0,-(u*l+h)),x=_>0?l:Math.min(Math.max(-l,-f),l),g=-_*_+x*(x+2*f)+p);else x=u>0?-l:l,_=Math.max(0,-(u*x+h)),g=-_*_+x*(x+2*f)+p;return r&&r.copy(this.origin).addScaledVector(this.direction,_),o&&o.copy(eh).addScaledVector(bl,x),g}intersectSphere(e,t){$i.subVectors(e.center,this.origin);const r=$i.dot(this.direction),o=$i.dot($i)-r*r,l=e.radius*e.radius;if(o>l)return null;const u=Math.sqrt(l-o),h=r-u,f=r+u;return f<0?null:h<0?this.at(f,t):this.at(h,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){const r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,o,l,u,h,f;const p=1/this.direction.x,m=1/this.direction.y,_=1/this.direction.z,x=this.origin;return p>=0?(r=(e.min.x-x.x)*p,o=(e.max.x-x.x)*p):(r=(e.max.x-x.x)*p,o=(e.min.x-x.x)*p),m>=0?(l=(e.min.y-x.y)*m,u=(e.max.y-x.y)*m):(l=(e.max.y-x.y)*m,u=(e.min.y-x.y)*m),r>u||l>o||((l>r||isNaN(r))&&(r=l),(u<o||isNaN(o))&&(o=u),_>=0?(h=(e.min.z-x.z)*_,f=(e.max.z-x.z)*_):(h=(e.max.z-x.z)*_,f=(e.min.z-x.z)*_),r>f||h>o)||((h>r||r!==r)&&(r=h),(f<o||o!==o)&&(o=f),o<0)?null:this.at(r>=0?r:o,t)}intersectsBox(e){return this.intersectBox(e,$i)!==null}intersectTriangle(e,t,r,o,l){th.subVectors(t,e),Pl.subVectors(r,e),nh.crossVectors(th,Pl);let u=this.direction.dot(nh),h;if(u>0){if(o)return null;h=1}else if(u<0)h=-1,u=-u;else return null;Lr.subVectors(this.origin,e);const f=h*this.direction.dot(Pl.crossVectors(Lr,Pl));if(f<0)return null;const p=h*this.direction.dot(th.cross(Lr));if(p<0||f+p>u)return null;const m=-h*Lr.dot(nh);return m<0?null:this.at(m/u,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Xt{constructor(e,t,r,o,l,u,h,f,p,m,_,x,g,S,E,M){Xt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,r,o,l,u,h,f,p,m,_,x,g,S,E,M)}set(e,t,r,o,l,u,h,f,p,m,_,x,g,S,E,M){const y=this.elements;return y[0]=e,y[4]=t,y[8]=r,y[12]=o,y[1]=l,y[5]=u,y[9]=h,y[13]=f,y[2]=p,y[6]=m,y[10]=_,y[14]=x,y[3]=g,y[7]=S,y[11]=E,y[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Xt().fromArray(this.elements)}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],t[9]=r[9],t[10]=r[10],t[11]=r[11],t[12]=r[12],t[13]=r[13],t[14]=r[14],t[15]=r[15],this}copyPosition(e){const t=this.elements,r=e.elements;return t[12]=r[12],t[13]=r[13],t[14]=r[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,r){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,t,r){return this.set(e.x,t.x,r.x,0,e.y,t.y,r.y,0,e.z,t.z,r.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,r=e.elements,o=1/$s.setFromMatrixColumn(e,0).length(),l=1/$s.setFromMatrixColumn(e,1).length(),u=1/$s.setFromMatrixColumn(e,2).length();return t[0]=r[0]*o,t[1]=r[1]*o,t[2]=r[2]*o,t[3]=0,t[4]=r[4]*l,t[5]=r[5]*l,t[6]=r[6]*l,t[7]=0,t[8]=r[8]*u,t[9]=r[9]*u,t[10]=r[10]*u,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,r=e.x,o=e.y,l=e.z,u=Math.cos(r),h=Math.sin(r),f=Math.cos(o),p=Math.sin(o),m=Math.cos(l),_=Math.sin(l);if(e.order==="XYZ"){const x=u*m,g=u*_,S=h*m,E=h*_;t[0]=f*m,t[4]=-f*_,t[8]=p,t[1]=g+S*p,t[5]=x-E*p,t[9]=-h*f,t[2]=E-x*p,t[6]=S+g*p,t[10]=u*f}else if(e.order==="YXZ"){const x=f*m,g=f*_,S=p*m,E=p*_;t[0]=x+E*h,t[4]=S*h-g,t[8]=u*p,t[1]=u*_,t[5]=u*m,t[9]=-h,t[2]=g*h-S,t[6]=E+x*h,t[10]=u*f}else if(e.order==="ZXY"){const x=f*m,g=f*_,S=p*m,E=p*_;t[0]=x-E*h,t[4]=-u*_,t[8]=S+g*h,t[1]=g+S*h,t[5]=u*m,t[9]=E-x*h,t[2]=-u*p,t[6]=h,t[10]=u*f}else if(e.order==="ZYX"){const x=u*m,g=u*_,S=h*m,E=h*_;t[0]=f*m,t[4]=S*p-g,t[8]=x*p+E,t[1]=f*_,t[5]=E*p+x,t[9]=g*p-S,t[2]=-p,t[6]=h*f,t[10]=u*f}else if(e.order==="YZX"){const x=u*f,g=u*p,S=h*f,E=h*p;t[0]=f*m,t[4]=E-x*_,t[8]=S*_+g,t[1]=_,t[5]=u*m,t[9]=-h*m,t[2]=-p*m,t[6]=g*_+S,t[10]=x-E*_}else if(e.order==="XZY"){const x=u*f,g=u*p,S=h*f,E=h*p;t[0]=f*m,t[4]=-_,t[8]=p*m,t[1]=x*_+E,t[5]=u*m,t[9]=g*_-S,t[2]=S*_-g,t[6]=h*m,t[10]=E*_+x}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Sy,e,wy)}lookAt(e,t,r){const o=this.elements;return Zn.subVectors(e,t),Zn.lengthSq()===0&&(Zn.z=1),Zn.normalize(),Nr.crossVectors(r,Zn),Nr.lengthSq()===0&&(Math.abs(r.z)===1?Zn.x+=1e-4:Zn.z+=1e-4,Zn.normalize(),Nr.crossVectors(r,Zn)),Nr.normalize(),Ll.crossVectors(Zn,Nr),o[0]=Nr.x,o[4]=Ll.x,o[8]=Zn.x,o[1]=Nr.y,o[5]=Ll.y,o[9]=Zn.y,o[2]=Nr.z,o[6]=Ll.z,o[10]=Zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,l=this.elements,u=r[0],h=r[4],f=r[8],p=r[12],m=r[1],_=r[5],x=r[9],g=r[13],S=r[2],E=r[6],M=r[10],y=r[14],R=r[3],N=r[7],w=r[11],B=r[15],D=o[0],I=o[4],F=o[8],b=o[12],A=o[1],z=o[5],J=o[9],K=o[13],le=o[2],me=o[6],ae=o[10],fe=o[14],H=o[3],de=o[7],ce=o[11],k=o[15];return l[0]=u*D+h*A+f*le+p*H,l[4]=u*I+h*z+f*me+p*de,l[8]=u*F+h*J+f*ae+p*ce,l[12]=u*b+h*K+f*fe+p*k,l[1]=m*D+_*A+x*le+g*H,l[5]=m*I+_*z+x*me+g*de,l[9]=m*F+_*J+x*ae+g*ce,l[13]=m*b+_*K+x*fe+g*k,l[2]=S*D+E*A+M*le+y*H,l[6]=S*I+E*z+M*me+y*de,l[10]=S*F+E*J+M*ae+y*ce,l[14]=S*b+E*K+M*fe+y*k,l[3]=R*D+N*A+w*le+B*H,l[7]=R*I+N*z+w*me+B*de,l[11]=R*F+N*J+w*ae+B*ce,l[15]=R*b+N*K+w*fe+B*k,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[4],o=e[8],l=e[12],u=e[1],h=e[5],f=e[9],p=e[13],m=e[2],_=e[6],x=e[10],g=e[14],S=e[3],E=e[7],M=e[11],y=e[15];return S*(+l*f*_-o*p*_-l*h*x+r*p*x+o*h*g-r*f*g)+E*(+t*f*g-t*p*x+l*u*x-o*u*g+o*p*m-l*f*m)+M*(+t*p*_-t*h*g-l*u*_+r*u*g+l*h*m-r*p*m)+y*(-o*h*m-t*f*_+t*h*x+o*u*_-r*u*x+r*f*m)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,r){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=r),this}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],u=e[4],h=e[5],f=e[6],p=e[7],m=e[8],_=e[9],x=e[10],g=e[11],S=e[12],E=e[13],M=e[14],y=e[15],R=_*M*p-E*x*p+E*f*g-h*M*g-_*f*y+h*x*y,N=S*x*p-m*M*p-S*f*g+u*M*g+m*f*y-u*x*y,w=m*E*p-S*_*p+S*h*g-u*E*g-m*h*y+u*_*y,B=S*_*f-m*E*f-S*h*x+u*E*x+m*h*M-u*_*M,D=t*R+r*N+o*w+l*B;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const I=1/D;return e[0]=R*I,e[1]=(E*x*l-_*M*l-E*o*g+r*M*g+_*o*y-r*x*y)*I,e[2]=(h*M*l-E*f*l+E*o*p-r*M*p-h*o*y+r*f*y)*I,e[3]=(_*f*l-h*x*l-_*o*p+r*x*p+h*o*g-r*f*g)*I,e[4]=N*I,e[5]=(m*M*l-S*x*l+S*o*g-t*M*g-m*o*y+t*x*y)*I,e[6]=(S*f*l-u*M*l-S*o*p+t*M*p+u*o*y-t*f*y)*I,e[7]=(u*x*l-m*f*l+m*o*p-t*x*p-u*o*g+t*f*g)*I,e[8]=w*I,e[9]=(S*_*l-m*E*l-S*r*g+t*E*g+m*r*y-t*_*y)*I,e[10]=(u*E*l-S*h*l+S*r*p-t*E*p-u*r*y+t*h*y)*I,e[11]=(m*h*l-u*_*l-m*r*p+t*_*p+u*r*g-t*h*g)*I,e[12]=B*I,e[13]=(m*E*o-S*_*o+S*r*x-t*E*x-m*r*M+t*_*M)*I,e[14]=(S*h*o-u*E*o-S*r*f+t*E*f+u*r*M-t*h*M)*I,e[15]=(u*_*o-m*h*o+m*r*f-t*_*f-u*r*x+t*h*x)*I,this}scale(e){const t=this.elements,r=e.x,o=e.y,l=e.z;return t[0]*=r,t[4]*=o,t[8]*=l,t[1]*=r,t[5]*=o,t[9]*=l,t[2]*=r,t[6]*=o,t[10]*=l,t[3]*=r,t[7]*=o,t[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,r,o))}makeTranslation(e,t,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,r,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,t,-r,0,0,r,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,0,r,0,0,1,0,0,-r,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,0,r,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const r=Math.cos(t),o=Math.sin(t),l=1-r,u=e.x,h=e.y,f=e.z,p=l*u,m=l*h;return this.set(p*u+r,p*h-o*f,p*f+o*h,0,p*h+o*f,m*h+r,m*f-o*u,0,p*f-o*h,m*f+o*u,l*f*f+r,0,0,0,0,1),this}makeScale(e,t,r){return this.set(e,0,0,0,0,t,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,t,r,o,l,u){return this.set(1,r,l,0,e,1,u,0,t,o,1,0,0,0,0,1),this}compose(e,t,r){const o=this.elements,l=t._x,u=t._y,h=t._z,f=t._w,p=l+l,m=u+u,_=h+h,x=l*p,g=l*m,S=l*_,E=u*m,M=u*_,y=h*_,R=f*p,N=f*m,w=f*_,B=r.x,D=r.y,I=r.z;return o[0]=(1-(E+y))*B,o[1]=(g+w)*B,o[2]=(S-N)*B,o[3]=0,o[4]=(g-w)*D,o[5]=(1-(x+y))*D,o[6]=(M+R)*D,o[7]=0,o[8]=(S+N)*I,o[9]=(M-R)*I,o[10]=(1-(x+E))*I,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,r){const o=this.elements;let l=$s.set(o[0],o[1],o[2]).length();const u=$s.set(o[4],o[5],o[6]).length(),h=$s.set(o[8],o[9],o[10]).length();this.determinant()<0&&(l=-l),e.x=o[12],e.y=o[13],e.z=o[14],xi.copy(this);const p=1/l,m=1/u,_=1/h;return xi.elements[0]*=p,xi.elements[1]*=p,xi.elements[2]*=p,xi.elements[4]*=m,xi.elements[5]*=m,xi.elements[6]*=m,xi.elements[8]*=_,xi.elements[9]*=_,xi.elements[10]*=_,t.setFromRotationMatrix(xi),r.x=l,r.y=u,r.z=h,this}makePerspective(e,t,r,o,l,u,h=rr){const f=this.elements,p=2*l/(t-e),m=2*l/(r-o),_=(t+e)/(t-e),x=(r+o)/(r-o);let g,S;if(h===rr)g=-(u+l)/(u-l),S=-2*u*l/(u-l);else if(h===nc)g=-u/(u-l),S=-u*l/(u-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return f[0]=p,f[4]=0,f[8]=_,f[12]=0,f[1]=0,f[5]=m,f[9]=x,f[13]=0,f[2]=0,f[6]=0,f[10]=g,f[14]=S,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(e,t,r,o,l,u,h=rr){const f=this.elements,p=1/(t-e),m=1/(r-o),_=1/(u-l),x=(t+e)*p,g=(r+o)*m;let S,E;if(h===rr)S=(u+l)*_,E=-2*_;else if(h===nc)S=l*_,E=-1*_;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return f[0]=2*p,f[4]=0,f[8]=0,f[12]=-x,f[1]=0,f[5]=2*m,f[9]=0,f[13]=-g,f[2]=0,f[6]=0,f[10]=E,f[14]=-S,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<16;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<16;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e[t+9]=r[9],e[t+10]=r[10],e[t+11]=r[11],e[t+12]=r[12],e[t+13]=r[13],e[t+14]=r[14],e[t+15]=r[15],e}}const $s=new G,xi=new Xt,Sy=new G(0,0,0),wy=new G(1,1,1),Nr=new G,Ll=new G,Zn=new G,Am=new Xt,Cm=new va;class Ui{constructor(e=0,t=0,r=0,o=Ui.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=r,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,r,o=this._order){return this._x=e,this._y=t,this._z=r,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,r=!0){const o=e.elements,l=o[0],u=o[4],h=o[8],f=o[1],p=o[5],m=o[9],_=o[2],x=o[6],g=o[10];switch(t){case"XYZ":this._y=Math.asin(pn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-m,g),this._z=Math.atan2(-u,l)):(this._x=Math.atan2(x,p),this._z=0);break;case"YXZ":this._x=Math.asin(-pn(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(h,g),this._z=Math.atan2(f,p)):(this._y=Math.atan2(-_,l),this._z=0);break;case"ZXY":this._x=Math.asin(pn(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-_,g),this._z=Math.atan2(-u,p)):(this._y=0,this._z=Math.atan2(f,l));break;case"ZYX":this._y=Math.asin(-pn(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(x,g),this._z=Math.atan2(f,l)):(this._x=0,this._z=Math.atan2(-u,p));break;case"YZX":this._z=Math.asin(pn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-m,p),this._y=Math.atan2(-_,l)):(this._x=0,this._y=Math.atan2(h,g));break;case"XZY":this._z=Math.asin(-pn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(x,p),this._y=Math.atan2(h,l)):(this._x=Math.atan2(-m,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,r){return Am.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Am,t,r)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Cm.setFromEuler(this),this.setFromQuaternion(Cm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ui.DEFAULT_ORDER="XYZ";class jg{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Ey=0;const Rm=new G,Ks=new va,Ki=new Xt,Nl=new G,na=new G,Ty=new G,Ay=new va,bm=new G(1,0,0),Pm=new G(0,1,0),Lm=new G(0,0,1),Nm={type:"added"},Cy={type:"removed"},Js={type:"childadded",child:null},ih={type:"childremoved",child:null};class mn extends _o{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ey++}),this.uuid=yo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=mn.DEFAULT_UP.clone();const e=new G,t=new Ui,r=new va,o=new G(1,1,1);function l(){r.setFromEuler(t,!1)}function u(){t.setFromQuaternion(r,void 0,!1)}t._onChange(l),r._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Xt},normalMatrix:{value:new _t}}),this.matrix=new Xt,this.matrixWorld=new Xt,this.matrixAutoUpdate=mn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jg,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ks.setFromAxisAngle(e,t),this.quaternion.multiply(Ks),this}rotateOnWorldAxis(e,t){return Ks.setFromAxisAngle(e,t),this.quaternion.premultiply(Ks),this}rotateX(e){return this.rotateOnAxis(bm,e)}rotateY(e){return this.rotateOnAxis(Pm,e)}rotateZ(e){return this.rotateOnAxis(Lm,e)}translateOnAxis(e,t){return Rm.copy(e).applyQuaternion(this.quaternion),this.position.add(Rm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bm,e)}translateY(e){return this.translateOnAxis(Pm,e)}translateZ(e){return this.translateOnAxis(Lm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ki.copy(this.matrixWorld).invert())}lookAt(e,t,r){e.isVector3?Nl.copy(e):Nl.set(e,t,r);const o=this.parent;this.updateWorldMatrix(!0,!1),na.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ki.lookAt(na,Nl,this.up):Ki.lookAt(Nl,na,this.up),this.quaternion.setFromRotationMatrix(Ki),o&&(Ki.extractRotation(o.matrixWorld),Ks.setFromRotationMatrix(Ki),this.quaternion.premultiply(Ks.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Nm),Js.child=e,this.dispatchEvent(Js),Js.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Cy),ih.child=e,this.dispatchEvent(ih),ih.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Nm),Js.child=e,this.dispatchEvent(Js),Js.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let r=0,o=this.children.length;r<o;r++){const u=this.children[r].getObjectByProperty(e,t);if(u!==void 0)return u}}getObjectsByProperty(e,t,r=[]){this[e]===t&&r.push(this);const o=this.children;for(let l=0,u=o.length;l<u;l++)o[l].getObjectsByProperty(e,t,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(na,e,Ty),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(na,Ay,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].updateMatrixWorld(e)}updateWorldMatrix(e,t){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const o=this.children;for(let l=0,u=o.length;l<u;l++)o[l].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",r={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.visibility=this._visibility,o.active=this._active,o.bounds=this._bounds.map(h=>({boxInitialized:h.boxInitialized,boxMin:h.box.min.toArray(),boxMax:h.box.max.toArray(),sphereInitialized:h.sphereInitialized,sphereRadius:h.sphere.radius,sphereCenter:h.sphere.center.toArray()})),o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.geometryCount=this._geometryCount,o.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere={center:o.boundingSphere.center.toArray(),radius:o.boundingSphere.radius}),this.boundingBox!==null&&(o.boundingBox={min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}));function l(h,f){return h[f.uuid]===void 0&&(h[f.uuid]=f.toJSON(e)),f.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=l(e.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const f=h.shapes;if(Array.isArray(f))for(let p=0,m=f.length;p<m;p++){const _=f[p];l(e.shapes,_)}else l(e.shapes,f)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let f=0,p=this.material.length;f<p;f++)h.push(l(e.materials,this.material[f]));o.material=h}else o.material=l(e.materials,this.material);if(this.children.length>0){o.children=[];for(let h=0;h<this.children.length;h++)o.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let h=0;h<this.animations.length;h++){const f=this.animations[h];o.animations.push(l(e.animations,f))}}if(t){const h=u(e.geometries),f=u(e.materials),p=u(e.textures),m=u(e.images),_=u(e.shapes),x=u(e.skeletons),g=u(e.animations),S=u(e.nodes);h.length>0&&(r.geometries=h),f.length>0&&(r.materials=f),p.length>0&&(r.textures=p),m.length>0&&(r.images=m),_.length>0&&(r.shapes=_),x.length>0&&(r.skeletons=x),g.length>0&&(r.animations=g),S.length>0&&(r.nodes=S)}return r.object=o,r;function u(h){const f=[];for(const p in h){const m=h[p];delete m.metadata,f.push(m)}return f}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let r=0;r<e.children.length;r++){const o=e.children[r];this.add(o.clone())}return this}}mn.DEFAULT_UP=new G(0,1,0);mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Mi=new G,Ji=new G,rh=new G,Zi=new G,Zs=new G,Qs=new G,Dm=new G,sh=new G,oh=new G,ah=new G,lh=new kt,ch=new kt,uh=new kt;class wi{constructor(e=new G,t=new G,r=new G){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,o){o.subVectors(r,t),Mi.subVectors(e,t),o.cross(Mi);const l=o.lengthSq();return l>0?o.multiplyScalar(1/Math.sqrt(l)):o.set(0,0,0)}static getBarycoord(e,t,r,o,l){Mi.subVectors(o,t),Ji.subVectors(r,t),rh.subVectors(e,t);const u=Mi.dot(Mi),h=Mi.dot(Ji),f=Mi.dot(rh),p=Ji.dot(Ji),m=Ji.dot(rh),_=u*p-h*h;if(_===0)return l.set(0,0,0),null;const x=1/_,g=(p*f-h*m)*x,S=(u*m-h*f)*x;return l.set(1-g-S,S,g)}static containsPoint(e,t,r,o){return this.getBarycoord(e,t,r,o,Zi)===null?!1:Zi.x>=0&&Zi.y>=0&&Zi.x+Zi.y<=1}static getInterpolation(e,t,r,o,l,u,h,f){return this.getBarycoord(e,t,r,o,Zi)===null?(f.x=0,f.y=0,"z"in f&&(f.z=0),"w"in f&&(f.w=0),null):(f.setScalar(0),f.addScaledVector(l,Zi.x),f.addScaledVector(u,Zi.y),f.addScaledVector(h,Zi.z),f)}static getInterpolatedAttribute(e,t,r,o,l,u){return lh.setScalar(0),ch.setScalar(0),uh.setScalar(0),lh.fromBufferAttribute(e,t),ch.fromBufferAttribute(e,r),uh.fromBufferAttribute(e,o),u.setScalar(0),u.addScaledVector(lh,l.x),u.addScaledVector(ch,l.y),u.addScaledVector(uh,l.z),u}static isFrontFacing(e,t,r,o){return Mi.subVectors(r,t),Ji.subVectors(e,t),Mi.cross(Ji).dot(o)<0}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,o){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,r,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Mi.subVectors(this.c,this.b),Ji.subVectors(this.a,this.b),Mi.cross(Ji).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return wi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return wi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,r,o,l){return wi.getInterpolation(e,this.a,this.b,this.c,t,r,o,l)}containsPoint(e){return wi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return wi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const r=this.a,o=this.b,l=this.c;let u,h;Zs.subVectors(o,r),Qs.subVectors(l,r),sh.subVectors(e,r);const f=Zs.dot(sh),p=Qs.dot(sh);if(f<=0&&p<=0)return t.copy(r);oh.subVectors(e,o);const m=Zs.dot(oh),_=Qs.dot(oh);if(m>=0&&_<=m)return t.copy(o);const x=f*_-m*p;if(x<=0&&f>=0&&m<=0)return u=f/(f-m),t.copy(r).addScaledVector(Zs,u);ah.subVectors(e,l);const g=Zs.dot(ah),S=Qs.dot(ah);if(S>=0&&g<=S)return t.copy(l);const E=g*p-f*S;if(E<=0&&p>=0&&S<=0)return h=p/(p-S),t.copy(r).addScaledVector(Qs,h);const M=m*S-g*_;if(M<=0&&_-m>=0&&g-S>=0)return Dm.subVectors(l,o),h=(_-m)/(_-m+(g-S)),t.copy(o).addScaledVector(Dm,h);const y=1/(M+E+x);return u=E*y,h=x*y,t.copy(r).addScaledVector(Zs,u).addScaledVector(Qs,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Xg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Dr={h:0,s:0,l:0},Dl={h:0,s:0,l:0};function hh(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class at{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ui){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,At.toWorkingColorSpace(this,t),this}setRGB(e,t,r,o=At.workingColorSpace){return this.r=e,this.g=t,this.b=r,At.toWorkingColorSpace(this,o),this}setHSL(e,t,r,o=At.workingColorSpace){if(e=wd(e,1),t=pn(t,0,1),r=pn(r,0,1),t===0)this.r=this.g=this.b=r;else{const l=r<=.5?r*(1+t):r+t-r*t,u=2*r-l;this.r=hh(u,l,e+1/3),this.g=hh(u,l,e),this.b=hh(u,l,e-1/3)}return At.toWorkingColorSpace(this,o),this}setStyle(e,t=ui){function r(l){l!==void 0&&parseFloat(l)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const u=o[1],h=o[2];switch(u){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(l[4]),this.setRGB(Math.min(100,parseInt(l[1],10))/100,Math.min(100,parseInt(l[2],10))/100,Math.min(100,parseInt(l[3],10))/100,t);break;case"hsl":case"hsla":if(l=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=o[1],u=l.length;if(u===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(u===6)return this.setHex(parseInt(l,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ui){const r=Xg[e.toLowerCase()];return r!==void 0?this.setHex(r,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=or(e.r),this.g=or(e.g),this.b=or(e.b),this}copyLinearToSRGB(e){return this.r=co(e.r),this.g=co(e.g),this.b=co(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ui){return At.fromWorkingColorSpace(Cn.copy(this),e),Math.round(pn(Cn.r*255,0,255))*65536+Math.round(pn(Cn.g*255,0,255))*256+Math.round(pn(Cn.b*255,0,255))}getHexString(e=ui){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=At.workingColorSpace){At.fromWorkingColorSpace(Cn.copy(this),t);const r=Cn.r,o=Cn.g,l=Cn.b,u=Math.max(r,o,l),h=Math.min(r,o,l);let f,p;const m=(h+u)/2;if(h===u)f=0,p=0;else{const _=u-h;switch(p=m<=.5?_/(u+h):_/(2-u-h),u){case r:f=(o-l)/_+(o<l?6:0);break;case o:f=(l-r)/_+2;break;case l:f=(r-o)/_+4;break}f/=6}return e.h=f,e.s=p,e.l=m,e}getRGB(e,t=At.workingColorSpace){return At.fromWorkingColorSpace(Cn.copy(this),t),e.r=Cn.r,e.g=Cn.g,e.b=Cn.b,e}getStyle(e=ui){At.fromWorkingColorSpace(Cn.copy(this),e);const t=Cn.r,r=Cn.g,o=Cn.b;return e!==ui?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(o*255)})`}offsetHSL(e,t,r){return this.getHSL(Dr),this.setHSL(Dr.h+e,Dr.s+t,Dr.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(Dr),e.getHSL(Dl);const r=ha(Dr.h,Dl.h,t),o=ha(Dr.s,Dl.s,t),l=ha(Dr.l,Dl.l,t);return this.setHSL(r,o,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,r=this.g,o=this.b,l=e.elements;return this.r=l[0]*t+l[3]*r+l[6]*o,this.g=l[1]*t+l[4]*r+l[7]*o,this.b=l[2]*t+l[5]*r+l[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Cn=new at;at.NAMES=Xg;let Ry=0;class xo extends _o{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ry++}),this.uuid=yo(),this.name="",this.blending=ao,this.side=Gr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rh,this.blendDst=bh,this.blendEquation=ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new at(0,0,0),this.blendAlpha=0,this.depthFunc=uo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ws,this.stencilZFail=Ws,this.stencilZPass=Ws,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const r=e[t];if(r===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(r):o&&o.isVector3&&r&&r.isVector3?o.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==ao&&(r.blending=this.blending),this.side!==Gr&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==Rh&&(r.blendSrc=this.blendSrc),this.blendDst!==bh&&(r.blendDst=this.blendDst),this.blendEquation!==ps&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==uo&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==mm&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ws&&(r.stencilFail=this.stencilFail),this.stencilZFail!==Ws&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==Ws&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function o(l){const u=[];for(const h in l){const f=l[h];delete f.metadata,u.push(f)}return u}if(t){const l=o(e.textures),u=o(e.images);l.length>0&&(r.textures=l),u.length>0&&(r.images=u)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let r=null;if(t!==null){const o=t.length;r=new Array(o);for(let l=0;l!==o;++l)r[l]=t[l].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class dn extends xo{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new at(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.combine=Ag,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Qt=new G,Il=new Ve;class Ai{constructor(e,t,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=gm,this.updateRanges=[],this.gpuType=ir,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let o=0,l=this.itemSize;o<l;o++)this.array[e+o]=t.array[r+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)Il.fromBufferAttribute(this,t),Il.applyMatrix3(e),this.setXY(t,Il.x,Il.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix3(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=ro(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=Dn(r,this.array)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ro(t,this.array)),t}setX(e,t){return this.normalized&&(t=Dn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ro(t,this.array)),t}setY(e,t){return this.normalized&&(t=Dn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ro(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Dn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ro(t,this.array)),t}setW(e,t){return this.normalized&&(t=Dn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=Dn(t,this.array),r=Dn(r,this.array)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,o){return e*=this.itemSize,this.normalized&&(t=Dn(t,this.array),r=Dn(r,this.array),o=Dn(o,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this}setXYZW(e,t,r,o,l){return e*=this.itemSize,this.normalized&&(t=Dn(t,this.array),r=Dn(r,this.array),o=Dn(o,this.array),l=Dn(l,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==gm&&(e.usage=this.usage),e}}class qg extends Ai{constructor(e,t,r){super(new Uint16Array(e),t,r)}}class Yg extends Ai{constructor(e,t,r){super(new Uint32Array(e),t,r)}}class zt extends Ai{constructor(e,t,r){super(new Float32Array(e),t,r)}}let by=0;const ci=new Xt,dh=new mn,eo=new G,Qn=new _a,ia=new _a,hn=new G;class Rn extends _o{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:by++}),this.uuid=yo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Gg(e)?Yg:qg)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const l=new _t().getNormalMatrix(e);r.applyNormalMatrix(l),r.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ci.makeRotationFromQuaternion(e),this.applyMatrix4(ci),this}rotateX(e){return ci.makeRotationX(e),this.applyMatrix4(ci),this}rotateY(e){return ci.makeRotationY(e),this.applyMatrix4(ci),this}rotateZ(e){return ci.makeRotationZ(e),this.applyMatrix4(ci),this}translate(e,t,r){return ci.makeTranslation(e,t,r),this.applyMatrix4(ci),this}scale(e,t,r){return ci.makeScale(e,t,r),this.applyMatrix4(ci),this}lookAt(e){return dh.lookAt(e),dh.updateMatrix(),this.applyMatrix4(dh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(eo).negate(),this.translate(eo.x,eo.y,eo.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const r=[];for(let o=0,l=e.length;o<l;o++){const u=e[o];r.push(u.x,u.y,u.z||0)}this.setAttribute("position",new zt(r,3))}else{for(let r=0,o=t.count;r<o;r++){const l=e[r];t.setXYZ(r,l.x,l.y,l.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _a);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const l=t[r];Qn.setFromBufferAttribute(l),this.morphTargetsRelative?(hn.addVectors(this.boundingBox.min,Qn.min),this.boundingBox.expandByPoint(hn),hn.addVectors(this.boundingBox.max,Qn.max),this.boundingBox.expandByPoint(hn)):(this.boundingBox.expandByPoint(Qn.min),this.boundingBox.expandByPoint(Qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new lc);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){const r=this.boundingSphere.center;if(Qn.setFromBufferAttribute(e),t)for(let l=0,u=t.length;l<u;l++){const h=t[l];ia.setFromBufferAttribute(h),this.morphTargetsRelative?(hn.addVectors(Qn.min,ia.min),Qn.expandByPoint(hn),hn.addVectors(Qn.max,ia.max),Qn.expandByPoint(hn)):(Qn.expandByPoint(ia.min),Qn.expandByPoint(ia.max))}Qn.getCenter(r);let o=0;for(let l=0,u=e.count;l<u;l++)hn.fromBufferAttribute(e,l),o=Math.max(o,r.distanceToSquared(hn));if(t)for(let l=0,u=t.length;l<u;l++){const h=t[l],f=this.morphTargetsRelative;for(let p=0,m=h.count;p<m;p++)hn.fromBufferAttribute(h,p),f&&(eo.fromBufferAttribute(e,p),hn.add(eo)),o=Math.max(o,r.distanceToSquared(hn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=t.position,o=t.normal,l=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ai(new Float32Array(4*r.count),4));const u=this.getAttribute("tangent"),h=[],f=[];for(let F=0;F<r.count;F++)h[F]=new G,f[F]=new G;const p=new G,m=new G,_=new G,x=new Ve,g=new Ve,S=new Ve,E=new G,M=new G;function y(F,b,A){p.fromBufferAttribute(r,F),m.fromBufferAttribute(r,b),_.fromBufferAttribute(r,A),x.fromBufferAttribute(l,F),g.fromBufferAttribute(l,b),S.fromBufferAttribute(l,A),m.sub(p),_.sub(p),g.sub(x),S.sub(x);const z=1/(g.x*S.y-S.x*g.y);isFinite(z)&&(E.copy(m).multiplyScalar(S.y).addScaledVector(_,-g.y).multiplyScalar(z),M.copy(_).multiplyScalar(g.x).addScaledVector(m,-S.x).multiplyScalar(z),h[F].add(E),h[b].add(E),h[A].add(E),f[F].add(M),f[b].add(M),f[A].add(M))}let R=this.groups;R.length===0&&(R=[{start:0,count:e.count}]);for(let F=0,b=R.length;F<b;++F){const A=R[F],z=A.start,J=A.count;for(let K=z,le=z+J;K<le;K+=3)y(e.getX(K+0),e.getX(K+1),e.getX(K+2))}const N=new G,w=new G,B=new G,D=new G;function I(F){B.fromBufferAttribute(o,F),D.copy(B);const b=h[F];N.copy(b),N.sub(B.multiplyScalar(B.dot(b))).normalize(),w.crossVectors(D,b);const z=w.dot(f[F])<0?-1:1;u.setXYZW(F,N.x,N.y,N.z,z)}for(let F=0,b=R.length;F<b;++F){const A=R[F],z=A.start,J=A.count;for(let K=z,le=z+J;K<le;K+=3)I(e.getX(K+0)),I(e.getX(K+1)),I(e.getX(K+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Ai(new Float32Array(t.count*3),3),this.setAttribute("normal",r);else for(let x=0,g=r.count;x<g;x++)r.setXYZ(x,0,0,0);const o=new G,l=new G,u=new G,h=new G,f=new G,p=new G,m=new G,_=new G;if(e)for(let x=0,g=e.count;x<g;x+=3){const S=e.getX(x+0),E=e.getX(x+1),M=e.getX(x+2);o.fromBufferAttribute(t,S),l.fromBufferAttribute(t,E),u.fromBufferAttribute(t,M),m.subVectors(u,l),_.subVectors(o,l),m.cross(_),h.fromBufferAttribute(r,S),f.fromBufferAttribute(r,E),p.fromBufferAttribute(r,M),h.add(m),f.add(m),p.add(m),r.setXYZ(S,h.x,h.y,h.z),r.setXYZ(E,f.x,f.y,f.z),r.setXYZ(M,p.x,p.y,p.z)}else for(let x=0,g=t.count;x<g;x+=3)o.fromBufferAttribute(t,x+0),l.fromBufferAttribute(t,x+1),u.fromBufferAttribute(t,x+2),m.subVectors(u,l),_.subVectors(o,l),m.cross(_),r.setXYZ(x+0,m.x,m.y,m.z),r.setXYZ(x+1,m.x,m.y,m.z),r.setXYZ(x+2,m.x,m.y,m.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)hn.fromBufferAttribute(e,t),hn.normalize(),e.setXYZ(t,hn.x,hn.y,hn.z)}toNonIndexed(){function e(h,f){const p=h.array,m=h.itemSize,_=h.normalized,x=new p.constructor(f.length*m);let g=0,S=0;for(let E=0,M=f.length;E<M;E++){h.isInterleavedBufferAttribute?g=f[E]*h.data.stride+h.offset:g=f[E]*m;for(let y=0;y<m;y++)x[S++]=p[g++]}return new Ai(x,m,_)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Rn,r=this.index.array,o=this.attributes;for(const h in o){const f=o[h],p=e(f,r);t.setAttribute(h,p)}const l=this.morphAttributes;for(const h in l){const f=[],p=l[h];for(let m=0,_=p.length;m<_;m++){const x=p[m],g=e(x,r);f.push(g)}t.morphAttributes[h]=f}t.morphTargetsRelative=this.morphTargetsRelative;const u=this.groups;for(let h=0,f=u.length;h<f;h++){const p=u[h];t.addGroup(p.start,p.count,p.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const f=this.parameters;for(const p in f)f[p]!==void 0&&(e[p]=f[p]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const r=this.attributes;for(const f in r){const p=r[f];e.data.attributes[f]=p.toJSON(e.data)}const o={};let l=!1;for(const f in this.morphAttributes){const p=this.morphAttributes[f],m=[];for(let _=0,x=p.length;_<x;_++){const g=p[_];m.push(g.toJSON(e.data))}m.length>0&&(o[f]=m,l=!0)}l&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const u=this.groups;u.length>0&&(e.data.groups=JSON.parse(JSON.stringify(u)));const h=this.boundingSphere;return h!==null&&(e.data.boundingSphere={center:h.center.toArray(),radius:h.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone(t));const o=e.attributes;for(const p in o){const m=o[p];this.setAttribute(p,m.clone(t))}const l=e.morphAttributes;for(const p in l){const m=[],_=l[p];for(let x=0,g=_.length;x<g;x++)m.push(_[x].clone(t));this.morphAttributes[p]=m}this.morphTargetsRelative=e.morphTargetsRelative;const u=e.groups;for(let p=0,m=u.length;p<m;p++){const _=u[p];this.addGroup(_.start,_.count,_.materialIndex)}const h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());const f=e.boundingSphere;return f!==null&&(this.boundingSphere=f.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Im=new Xt,ss=new Wg,Ul=new lc,Um=new G,Fl=new G,Ol=new G,kl=new G,fh=new G,zl=new G,Fm=new G,Bl=new G;class ge extends mn{constructor(e=new Rn,t=new dn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=o.length;l<u;l++){const h=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=l}}}}getVertexPosition(e,t){const r=this.geometry,o=r.attributes.position,l=r.morphAttributes.position,u=r.morphTargetsRelative;t.fromBufferAttribute(o,e);const h=this.morphTargetInfluences;if(l&&h){zl.set(0,0,0);for(let f=0,p=l.length;f<p;f++){const m=h[f],_=l[f];m!==0&&(fh.fromBufferAttribute(_,e),u?zl.addScaledVector(fh,m):zl.addScaledVector(fh.sub(t),m))}t.add(zl)}return t}raycast(e,t){const r=this.geometry,o=this.material,l=this.matrixWorld;o!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),Ul.copy(r.boundingSphere),Ul.applyMatrix4(l),ss.copy(e.ray).recast(e.near),!(Ul.containsPoint(ss.origin)===!1&&(ss.intersectSphere(Ul,Um)===null||ss.origin.distanceToSquared(Um)>(e.far-e.near)**2))&&(Im.copy(l).invert(),ss.copy(e.ray).applyMatrix4(Im),!(r.boundingBox!==null&&ss.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,ss)))}_computeIntersections(e,t,r){let o;const l=this.geometry,u=this.material,h=l.index,f=l.attributes.position,p=l.attributes.uv,m=l.attributes.uv1,_=l.attributes.normal,x=l.groups,g=l.drawRange;if(h!==null)if(Array.isArray(u))for(let S=0,E=x.length;S<E;S++){const M=x[S],y=u[M.materialIndex],R=Math.max(M.start,g.start),N=Math.min(h.count,Math.min(M.start+M.count,g.start+g.count));for(let w=R,B=N;w<B;w+=3){const D=h.getX(w),I=h.getX(w+1),F=h.getX(w+2);o=Gl(this,y,e,r,p,m,_,D,I,F),o&&(o.faceIndex=Math.floor(w/3),o.face.materialIndex=M.materialIndex,t.push(o))}}else{const S=Math.max(0,g.start),E=Math.min(h.count,g.start+g.count);for(let M=S,y=E;M<y;M+=3){const R=h.getX(M),N=h.getX(M+1),w=h.getX(M+2);o=Gl(this,u,e,r,p,m,_,R,N,w),o&&(o.faceIndex=Math.floor(M/3),t.push(o))}}else if(f!==void 0)if(Array.isArray(u))for(let S=0,E=x.length;S<E;S++){const M=x[S],y=u[M.materialIndex],R=Math.max(M.start,g.start),N=Math.min(f.count,Math.min(M.start+M.count,g.start+g.count));for(let w=R,B=N;w<B;w+=3){const D=w,I=w+1,F=w+2;o=Gl(this,y,e,r,p,m,_,D,I,F),o&&(o.faceIndex=Math.floor(w/3),o.face.materialIndex=M.materialIndex,t.push(o))}}else{const S=Math.max(0,g.start),E=Math.min(f.count,g.start+g.count);for(let M=S,y=E;M<y;M+=3){const R=M,N=M+1,w=M+2;o=Gl(this,u,e,r,p,m,_,R,N,w),o&&(o.faceIndex=Math.floor(M/3),t.push(o))}}}}function Py(s,e,t,r,o,l,u,h){let f;if(e.side===qn?f=r.intersectTriangle(u,l,o,!0,h):f=r.intersectTriangle(o,l,u,e.side===Gr,h),f===null)return null;Bl.copy(h),Bl.applyMatrix4(s.matrixWorld);const p=t.ray.origin.distanceTo(Bl);return p<t.near||p>t.far?null:{distance:p,point:Bl.clone(),object:s}}function Gl(s,e,t,r,o,l,u,h,f,p){s.getVertexPosition(h,Fl),s.getVertexPosition(f,Ol),s.getVertexPosition(p,kl);const m=Py(s,e,t,r,Fl,Ol,kl,Fm);if(m){const _=new G;wi.getBarycoord(Fm,Fl,Ol,kl,_),o&&(m.uv=wi.getInterpolatedAttribute(o,h,f,p,_,new Ve)),l&&(m.uv1=wi.getInterpolatedAttribute(l,h,f,p,_,new Ve)),u&&(m.normal=wi.getInterpolatedAttribute(u,h,f,p,_,new G),m.normal.dot(r.direction)>0&&m.normal.multiplyScalar(-1));const x={a:h,b:f,c:p,normal:new G,materialIndex:0};wi.getNormal(Fl,Ol,kl,x.normal),m.face=x,m.barycoord=_}return m}class Ht extends Rn{constructor(e=1,t=1,r=1,o=1,l=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:o,heightSegments:l,depthSegments:u};const h=this;o=Math.floor(o),l=Math.floor(l),u=Math.floor(u);const f=[],p=[],m=[],_=[];let x=0,g=0;S("z","y","x",-1,-1,r,t,e,u,l,0),S("z","y","x",1,-1,r,t,-e,u,l,1),S("x","z","y",1,1,e,r,t,o,u,2),S("x","z","y",1,-1,e,r,-t,o,u,3),S("x","y","z",1,-1,e,t,r,o,l,4),S("x","y","z",-1,-1,e,t,-r,o,l,5),this.setIndex(f),this.setAttribute("position",new zt(p,3)),this.setAttribute("normal",new zt(m,3)),this.setAttribute("uv",new zt(_,2));function S(E,M,y,R,N,w,B,D,I,F,b){const A=w/I,z=B/F,J=w/2,K=B/2,le=D/2,me=I+1,ae=F+1;let fe=0,H=0;const de=new G;for(let ce=0;ce<ae;ce++){const k=ce*z-K;for(let ie=0;ie<me;ie++){const De=ie*A-J;de[E]=De*R,de[M]=k*N,de[y]=le,p.push(de.x,de.y,de.z),de[E]=0,de[M]=0,de[y]=D>0?1:-1,m.push(de.x,de.y,de.z),_.push(ie/I),_.push(1-ce/F),fe+=1}}for(let ce=0;ce<F;ce++)for(let k=0;k<I;k++){const ie=x+k+me*ce,De=x+k+me*(ce+1),ee=x+(k+1)+me*(ce+1),pe=x+(k+1)+me*ce;f.push(ie,De,pe),f.push(De,ee,pe),H+=6}h.addGroup(g,H,b),g+=H,x+=fe}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ht(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function go(s){const e={};for(const t in s){e[t]={};for(const r in s[t]){const o=s[t][r];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][r]=null):e[t][r]=o.clone():Array.isArray(o)?e[t][r]=o.slice():e[t][r]=o}}return e}function Un(s){const e={};for(let t=0;t<s.length;t++){const r=go(s[t]);for(const o in r)e[o]=r[o]}return e}function Ly(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function $g(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:At.workingColorSpace}const Ny={clone:go,merge:Un};var Dy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Iy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Hr extends xo{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dy,this.fragmentShader=Iy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=go(e.uniforms),this.uniformsGroups=Ly(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const o in this.uniforms){const u=this.uniforms[o].value;u&&u.isTexture?t.uniforms[o]={type:"t",value:u.toJSON(e).uuid}:u&&u.isColor?t.uniforms[o]={type:"c",value:u.getHex()}:u&&u.isVector2?t.uniforms[o]={type:"v2",value:u.toArray()}:u&&u.isVector3?t.uniforms[o]={type:"v3",value:u.toArray()}:u&&u.isVector4?t.uniforms[o]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?t.uniforms[o]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?t.uniforms[o]={type:"m4",value:u.toArray()}:t.uniforms[o]={value:u}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const r={};for(const o in this.extensions)this.extensions[o]===!0&&(r[o]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}}class Kg extends mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xt,this.projectionMatrix=new Xt,this.projectionMatrixInverse=new Xt,this.coordinateSystem=rr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ir=new G,Om=new Ve,km=new Ve;class ei extends Kg{constructor(e=50,t=1,r=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ma*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ua*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ma*2*Math.atan(Math.tan(ua*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){Ir.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ir.x,Ir.y).multiplyScalar(-e/Ir.z),Ir.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Ir.x,Ir.y).multiplyScalar(-e/Ir.z)}getViewSize(e,t){return this.getViewBounds(e,Om,km),t.subVectors(km,Om)}setViewOffset(e,t,r,o,l,u){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ua*.5*this.fov)/this.zoom,r=2*t,o=this.aspect*r,l=-.5*o;const u=this.view;if(this.view!==null&&this.view.enabled){const f=u.fullWidth,p=u.fullHeight;l+=u.offsetX*o/f,t-=u.offsetY*r/p,o*=u.width/f,r*=u.height/p}const h=this.filmOffset;h!==0&&(l+=e*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+o,t,t-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const to=-90,no=1;class Uy extends mn{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new ei(to,no,e,t);o.layers=this.layers,this.add(o);const l=new ei(to,no,e,t);l.layers=this.layers,this.add(l);const u=new ei(to,no,e,t);u.layers=this.layers,this.add(u);const h=new ei(to,no,e,t);h.layers=this.layers,this.add(h);const f=new ei(to,no,e,t);f.layers=this.layers,this.add(f);const p=new ei(to,no,e,t);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[r,o,l,u,h,f]=t;for(const p of t)this.remove(p);if(e===rr)r.up.set(0,1,0),r.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),f.up.set(0,1,0),f.lookAt(0,0,-1);else if(e===nc)r.up.set(0,-1,0),r.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),f.up.set(0,-1,0),f.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const p of t)this.add(p),p.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,u,h,f,p,m]=this.children,_=e.getRenderTarget(),x=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),S=e.xr.enabled;e.xr.enabled=!1;const E=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,o),e.render(t,l),e.setRenderTarget(r,1,o),e.render(t,u),e.setRenderTarget(r,2,o),e.render(t,h),e.setRenderTarget(r,3,o),e.render(t,f),e.setRenderTarget(r,4,o),e.render(t,p),r.texture.generateMipmaps=E,e.setRenderTarget(r,5,o),e.render(t,m),e.setRenderTarget(_,x,g),e.xr.enabled=S,r.texture.needsPMREMUpdate=!0}}class Jg extends Fn{constructor(e,t,r,o,l,u,h,f,p,m){e=e!==void 0?e:[],t=t!==void 0?t:ho,super(e,t,r,o,l,u,h,f,p,m),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Fy extends ys{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},o=[r,r,r,r,r,r];this.texture=new Jg(o,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ii}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new Ht(5,5,5),l=new Hr({name:"CubemapFromEquirect",uniforms:go(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:qn,blending:zr});l.uniforms.tEquirect.value=t;const u=new ge(o,l),h=t.minFilter;return t.minFilter===vs&&(t.minFilter=Ii),new Uy(1,10,this).update(e,u),t.minFilter=h,u.geometry.dispose(),u.material.dispose(),this}clear(e,t,r,o){const l=e.getRenderTarget();for(let u=0;u<6;u++)e.setRenderTarget(this,u),e.clear(t,r,o);e.setRenderTarget(l)}}const ph=new G,Oy=new G,ky=new _t;class hs{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,o){return this.normal.set(e,t,r),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){const o=ph.subVectors(r,t).cross(Oy.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const r=e.delta(ph),o=this.normal.dot(r);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const l=-(e.start.dot(this.normal)+this.constant)/o;return l<0||l>1?null:t.copy(e.start).addScaledVector(r,l)}intersectsLine(e){const t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const r=t||ky.getNormalMatrix(e),o=this.coplanarPoint(ph).applyMatrix4(e),l=this.normal.applyMatrix3(r).normalize();return this.constant=-o.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const os=new lc,Hl=new G;class Ed{constructor(e=new hs,t=new hs,r=new hs,o=new hs,l=new hs,u=new hs){this.planes=[e,t,r,o,l,u]}set(e,t,r,o,l,u){const h=this.planes;return h[0].copy(e),h[1].copy(t),h[2].copy(r),h[3].copy(o),h[4].copy(l),h[5].copy(u),this}copy(e){const t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=rr){const r=this.planes,o=e.elements,l=o[0],u=o[1],h=o[2],f=o[3],p=o[4],m=o[5],_=o[6],x=o[7],g=o[8],S=o[9],E=o[10],M=o[11],y=o[12],R=o[13],N=o[14],w=o[15];if(r[0].setComponents(f-l,x-p,M-g,w-y).normalize(),r[1].setComponents(f+l,x+p,M+g,w+y).normalize(),r[2].setComponents(f+u,x+m,M+S,w+R).normalize(),r[3].setComponents(f-u,x-m,M-S,w-R).normalize(),r[4].setComponents(f-h,x-_,M-E,w-N).normalize(),t===rr)r[5].setComponents(f+h,x+_,M+E,w+N).normalize();else if(t===nc)r[5].setComponents(h,_,E,N).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),os.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),os.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(os)}intersectsSprite(e){return os.center.set(0,0,0),os.radius=.7071067811865476,os.applyMatrix4(e.matrixWorld),this.intersectsSphere(os)}intersectsSphere(e){const t=this.planes,r=e.center,o=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(r)<o)return!1;return!0}intersectsBox(e){const t=this.planes;for(let r=0;r<6;r++){const o=t[r];if(Hl.x=o.normal.x>0?e.max.x:e.min.x,Hl.y=o.normal.y>0?e.max.y:e.min.y,Hl.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(Hl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Zg(){let s=null,e=!1,t=null,r=null;function o(l,u){t(l,u),r=s.requestAnimationFrame(o)}return{start:function(){e!==!0&&t!==null&&(r=s.requestAnimationFrame(o),e=!0)},stop:function(){s.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){s=l}}}function zy(s){const e=new WeakMap;function t(h,f){const p=h.array,m=h.usage,_=p.byteLength,x=s.createBuffer();s.bindBuffer(f,x),s.bufferData(f,p,m),h.onUploadCallback();let g;if(p instanceof Float32Array)g=s.FLOAT;else if(p instanceof Uint16Array)h.isFloat16BufferAttribute?g=s.HALF_FLOAT:g=s.UNSIGNED_SHORT;else if(p instanceof Int16Array)g=s.SHORT;else if(p instanceof Uint32Array)g=s.UNSIGNED_INT;else if(p instanceof Int32Array)g=s.INT;else if(p instanceof Int8Array)g=s.BYTE;else if(p instanceof Uint8Array)g=s.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)g=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:x,type:g,bytesPerElement:p.BYTES_PER_ELEMENT,version:h.version,size:_}}function r(h,f,p){const m=f.array,_=f.updateRanges;if(s.bindBuffer(p,h),_.length===0)s.bufferSubData(p,0,m);else{_.sort((g,S)=>g.start-S.start);let x=0;for(let g=1;g<_.length;g++){const S=_[x],E=_[g];E.start<=S.start+S.count+1?S.count=Math.max(S.count,E.start+E.count-S.start):(++x,_[x]=E)}_.length=x+1;for(let g=0,S=_.length;g<S;g++){const E=_[g];s.bufferSubData(p,E.start*m.BYTES_PER_ELEMENT,m,E.start,E.count)}f.clearUpdateRanges()}f.onUploadCallback()}function o(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function l(h){h.isInterleavedBufferAttribute&&(h=h.data);const f=e.get(h);f&&(s.deleteBuffer(f.buffer),e.delete(h))}function u(h,f){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const m=e.get(h);(!m||m.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const p=e.get(h);if(p===void 0)e.set(h,t(h,f));else if(p.version<h.version){if(p.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(p.buffer,h,f),p.version=h.version}}return{get:o,remove:l,update:u}}class nr extends Rn{constructor(e=1,t=1,r=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:o};const l=e/2,u=t/2,h=Math.floor(r),f=Math.floor(o),p=h+1,m=f+1,_=e/h,x=t/f,g=[],S=[],E=[],M=[];for(let y=0;y<m;y++){const R=y*x-u;for(let N=0;N<p;N++){const w=N*_-l;S.push(w,-R,0),E.push(0,0,1),M.push(N/h),M.push(1-y/f)}}for(let y=0;y<f;y++)for(let R=0;R<h;R++){const N=R+p*y,w=R+p*(y+1),B=R+1+p*(y+1),D=R+1+p*y;g.push(N,w,D),g.push(w,B,D)}this.setIndex(g),this.setAttribute("position",new zt(S,3)),this.setAttribute("normal",new zt(E,3)),this.setAttribute("uv",new zt(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nr(e.width,e.height,e.widthSegments,e.heightSegments)}}var By=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gy=`#ifdef USE_ALPHAHASH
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
#endif`,Hy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xy=`#ifdef USE_AOMAP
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
#endif`,qy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Yy=`#ifdef USE_BATCHING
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
#endif`,$y=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ky=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qy=`#ifdef USE_IRIDESCENCE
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
#endif`,ex=`#ifdef USE_BUMPMAP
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
#endif`,tx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,nx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ix=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ox=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ax=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,lx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,cx=`#define PI 3.141592653589793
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
} // validated`,ux=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,hx=`vec3 transformedNormal = objectNormal;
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
#endif`,dx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,px=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gx="gl_FragColor = linearToOutputTexel( gl_FragColor );",vx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_x=`#ifdef USE_ENVMAP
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
#endif`,yx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,xx=`#ifdef USE_ENVMAP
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
#endif`,Mx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sx=`#ifdef USE_ENVMAP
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
#endif`,wx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ex=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ax=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cx=`#ifdef USE_GRADIENTMAP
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
}`,Rx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Px=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lx=`uniform bool receiveShadow;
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
#endif`,Nx=`#ifdef USE_ENVMAP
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
#endif`,Dx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ix=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ux=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ox=`PhysicalMaterial material;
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
#endif`,kx=`struct PhysicalMaterial {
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
}`,zx=`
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
#endif`,Bx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hx=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wx=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jx=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Xx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Yx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$x=`#if defined( USE_POINTS_UV )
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
#endif`,Kx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,e1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,t1=`#ifdef USE_MORPHTARGETS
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
#endif`,n1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,i1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,r1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,s1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,o1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,a1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,l1=`#ifdef USE_NORMALMAP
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
#endif`,c1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,u1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,h1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,d1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,f1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,p1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,m1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,g1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,v1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,y1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,x1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,M1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,S1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,w1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,E1=`float getShadowMask() {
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
}`,T1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,A1=`#ifdef USE_SKINNING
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
#endif`,C1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,R1=`#ifdef USE_SKINNING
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
#endif`,b1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,P1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,L1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,N1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,D1=`#ifdef USE_TRANSMISSION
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
#endif`,I1=`#ifdef USE_TRANSMISSION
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
#endif`,U1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const z1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,B1=`uniform sampler2D t2D;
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
}`,G1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,V1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,W1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j1=`#include <common>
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
}`,X1=`#if DEPTH_PACKING == 3200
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
}`,q1=`#define DISTANCE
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
}`,Y1=`#define DISTANCE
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
}`,$1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,K1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J1=`uniform float scale;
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
}`,Z1=`uniform vec3 diffuse;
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
}`,Q1=`#include <common>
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
}`,eM=`uniform vec3 diffuse;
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
}`,tM=`#define LAMBERT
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
}`,nM=`#define LAMBERT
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
}`,iM=`#define MATCAP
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
}`,rM=`#define MATCAP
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
}`,sM=`#define NORMAL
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
}`,oM=`#define NORMAL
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
}`,aM=`#define PHONG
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
}`,lM=`#define PHONG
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
}`,cM=`#define STANDARD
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
}`,uM=`#define STANDARD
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
}`,hM=`#define TOON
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
}`,dM=`#define TOON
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
}`,fM=`uniform float size;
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
}`,pM=`uniform vec3 diffuse;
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
}`,mM=`#include <common>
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
}`,gM=`uniform vec3 color;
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
}`,vM=`uniform float rotation;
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
}`,_M=`uniform vec3 diffuse;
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
}`,yt={alphahash_fragment:By,alphahash_pars_fragment:Gy,alphamap_fragment:Hy,alphamap_pars_fragment:Vy,alphatest_fragment:Wy,alphatest_pars_fragment:jy,aomap_fragment:Xy,aomap_pars_fragment:qy,batching_pars_vertex:Yy,batching_vertex:$y,begin_vertex:Ky,beginnormal_vertex:Jy,bsdfs:Zy,iridescence_fragment:Qy,bumpmap_pars_fragment:ex,clipping_planes_fragment:tx,clipping_planes_pars_fragment:nx,clipping_planes_pars_vertex:ix,clipping_planes_vertex:rx,color_fragment:sx,color_pars_fragment:ox,color_pars_vertex:ax,color_vertex:lx,common:cx,cube_uv_reflection_fragment:ux,defaultnormal_vertex:hx,displacementmap_pars_vertex:dx,displacementmap_vertex:fx,emissivemap_fragment:px,emissivemap_pars_fragment:mx,colorspace_fragment:gx,colorspace_pars_fragment:vx,envmap_fragment:_x,envmap_common_pars_fragment:yx,envmap_pars_fragment:xx,envmap_pars_vertex:Mx,envmap_physical_pars_fragment:Nx,envmap_vertex:Sx,fog_vertex:wx,fog_pars_vertex:Ex,fog_fragment:Tx,fog_pars_fragment:Ax,gradientmap_pars_fragment:Cx,lightmap_pars_fragment:Rx,lights_lambert_fragment:bx,lights_lambert_pars_fragment:Px,lights_pars_begin:Lx,lights_toon_fragment:Dx,lights_toon_pars_fragment:Ix,lights_phong_fragment:Ux,lights_phong_pars_fragment:Fx,lights_physical_fragment:Ox,lights_physical_pars_fragment:kx,lights_fragment_begin:zx,lights_fragment_maps:Bx,lights_fragment_end:Gx,logdepthbuf_fragment:Hx,logdepthbuf_pars_fragment:Vx,logdepthbuf_pars_vertex:Wx,logdepthbuf_vertex:jx,map_fragment:Xx,map_pars_fragment:qx,map_particle_fragment:Yx,map_particle_pars_fragment:$x,metalnessmap_fragment:Kx,metalnessmap_pars_fragment:Jx,morphinstance_vertex:Zx,morphcolor_vertex:Qx,morphnormal_vertex:e1,morphtarget_pars_vertex:t1,morphtarget_vertex:n1,normal_fragment_begin:i1,normal_fragment_maps:r1,normal_pars_fragment:s1,normal_pars_vertex:o1,normal_vertex:a1,normalmap_pars_fragment:l1,clearcoat_normal_fragment_begin:c1,clearcoat_normal_fragment_maps:u1,clearcoat_pars_fragment:h1,iridescence_pars_fragment:d1,opaque_fragment:f1,packing:p1,premultiplied_alpha_fragment:m1,project_vertex:g1,dithering_fragment:v1,dithering_pars_fragment:_1,roughnessmap_fragment:y1,roughnessmap_pars_fragment:x1,shadowmap_pars_fragment:M1,shadowmap_pars_vertex:S1,shadowmap_vertex:w1,shadowmask_pars_fragment:E1,skinbase_vertex:T1,skinning_pars_vertex:A1,skinning_vertex:C1,skinnormal_vertex:R1,specularmap_fragment:b1,specularmap_pars_fragment:P1,tonemapping_fragment:L1,tonemapping_pars_fragment:N1,transmission_fragment:D1,transmission_pars_fragment:I1,uv_pars_fragment:U1,uv_pars_vertex:F1,uv_vertex:O1,worldpos_vertex:k1,background_vert:z1,background_frag:B1,backgroundCube_vert:G1,backgroundCube_frag:H1,cube_vert:V1,cube_frag:W1,depth_vert:j1,depth_frag:X1,distanceRGBA_vert:q1,distanceRGBA_frag:Y1,equirect_vert:$1,equirect_frag:K1,linedashed_vert:J1,linedashed_frag:Z1,meshbasic_vert:Q1,meshbasic_frag:eM,meshlambert_vert:tM,meshlambert_frag:nM,meshmatcap_vert:iM,meshmatcap_frag:rM,meshnormal_vert:sM,meshnormal_frag:oM,meshphong_vert:aM,meshphong_frag:lM,meshphysical_vert:cM,meshphysical_frag:uM,meshtoon_vert:hM,meshtoon_frag:dM,points_vert:fM,points_frag:pM,shadow_vert:mM,shadow_frag:gM,sprite_vert:vM,sprite_frag:_M},Ue={common:{diffuse:{value:new at(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _t},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _t}},envmap:{envMap:{value:null},envMapRotation:{value:new _t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _t},normalScale:{value:new Ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new at(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new at(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0},uvTransform:{value:new _t}},sprite:{diffuse:{value:new at(16777215)},opacity:{value:1},center:{value:new Ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _t},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0}}},Di={basic:{uniforms:Un([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.fog]),vertexShader:yt.meshbasic_vert,fragmentShader:yt.meshbasic_frag},lambert:{uniforms:Un([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new at(0)}}]),vertexShader:yt.meshlambert_vert,fragmentShader:yt.meshlambert_frag},phong:{uniforms:Un([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new at(0)},specular:{value:new at(1118481)},shininess:{value:30}}]),vertexShader:yt.meshphong_vert,fragmentShader:yt.meshphong_frag},standard:{uniforms:Un([Ue.common,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.roughnessmap,Ue.metalnessmap,Ue.fog,Ue.lights,{emissive:{value:new at(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag},toon:{uniforms:Un([Ue.common,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.gradientmap,Ue.fog,Ue.lights,{emissive:{value:new at(0)}}]),vertexShader:yt.meshtoon_vert,fragmentShader:yt.meshtoon_frag},matcap:{uniforms:Un([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,{matcap:{value:null}}]),vertexShader:yt.meshmatcap_vert,fragmentShader:yt.meshmatcap_frag},points:{uniforms:Un([Ue.points,Ue.fog]),vertexShader:yt.points_vert,fragmentShader:yt.points_frag},dashed:{uniforms:Un([Ue.common,Ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:yt.linedashed_vert,fragmentShader:yt.linedashed_frag},depth:{uniforms:Un([Ue.common,Ue.displacementmap]),vertexShader:yt.depth_vert,fragmentShader:yt.depth_frag},normal:{uniforms:Un([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,{opacity:{value:1}}]),vertexShader:yt.meshnormal_vert,fragmentShader:yt.meshnormal_frag},sprite:{uniforms:Un([Ue.sprite,Ue.fog]),vertexShader:yt.sprite_vert,fragmentShader:yt.sprite_frag},background:{uniforms:{uvTransform:{value:new _t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:yt.background_vert,fragmentShader:yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _t}},vertexShader:yt.backgroundCube_vert,fragmentShader:yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:yt.cube_vert,fragmentShader:yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:yt.equirect_vert,fragmentShader:yt.equirect_frag},distanceRGBA:{uniforms:Un([Ue.common,Ue.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:yt.distanceRGBA_vert,fragmentShader:yt.distanceRGBA_frag},shadow:{uniforms:Un([Ue.lights,Ue.fog,{color:{value:new at(0)},opacity:{value:1}}]),vertexShader:yt.shadow_vert,fragmentShader:yt.shadow_frag}};Di.physical={uniforms:Un([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _t},clearcoatNormalScale:{value:new Ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _t},sheen:{value:0},sheenColor:{value:new at(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _t},transmissionSamplerSize:{value:new Ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _t},attenuationDistance:{value:0},attenuationColor:{value:new at(0)},specularColor:{value:new at(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _t},anisotropyVector:{value:new Ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _t}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag};const Vl={r:0,b:0,g:0},as=new Ui,yM=new Xt;function xM(s,e,t,r,o,l,u){const h=new at(0);let f=l===!0?0:1,p,m,_=null,x=0,g=null;function S(R){let N=R.isScene===!0?R.background:null;return N&&N.isTexture&&(N=(R.backgroundBlurriness>0?t:e).get(N)),N}function E(R){let N=!1;const w=S(R);w===null?y(h,f):w&&w.isColor&&(y(w,1),N=!0);const B=s.xr.getEnvironmentBlendMode();B==="additive"?r.buffers.color.setClear(0,0,0,1,u):B==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,u),(s.autoClear||N)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function M(R,N){const w=S(N);w&&(w.isCubeTexture||w.mapping===oc)?(m===void 0&&(m=new ge(new Ht(1,1,1),new Hr({name:"BackgroundCubeMaterial",uniforms:go(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(B,D,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(m)),as.copy(N.backgroundRotation),as.x*=-1,as.y*=-1,as.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(as.y*=-1,as.z*=-1),m.material.uniforms.envMap.value=w,m.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.material.uniforms.backgroundBlurriness.value=N.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(yM.makeRotationFromEuler(as)),m.material.toneMapped=At.getTransfer(w.colorSpace)!==Ot,(_!==w||x!==w.version||g!==s.toneMapping)&&(m.material.needsUpdate=!0,_=w,x=w.version,g=s.toneMapping),m.layers.enableAll(),R.unshift(m,m.geometry,m.material,0,0,null)):w&&w.isTexture&&(p===void 0&&(p=new ge(new nr(2,2),new Hr({name:"BackgroundMaterial",uniforms:go(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:Gr,depthTest:!1,depthWrite:!1,fog:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(p)),p.material.uniforms.t2D.value=w,p.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,p.material.toneMapped=At.getTransfer(w.colorSpace)!==Ot,w.matrixAutoUpdate===!0&&w.updateMatrix(),p.material.uniforms.uvTransform.value.copy(w.matrix),(_!==w||x!==w.version||g!==s.toneMapping)&&(p.material.needsUpdate=!0,_=w,x=w.version,g=s.toneMapping),p.layers.enableAll(),R.unshift(p,p.geometry,p.material,0,0,null))}function y(R,N){R.getRGB(Vl,$g(s)),r.buffers.color.setClear(Vl.r,Vl.g,Vl.b,N,u)}return{getClearColor:function(){return h},setClearColor:function(R,N=1){h.set(R),f=N,y(h,f)},getClearAlpha:function(){return f},setClearAlpha:function(R){f=R,y(h,f)},render:E,addToRenderList:M}}function MM(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},o=x(null);let l=o,u=!1;function h(A,z,J,K,le){let me=!1;const ae=_(K,J,z);l!==ae&&(l=ae,p(l.object)),me=g(A,K,J,le),me&&S(A,K,J,le),le!==null&&e.update(le,s.ELEMENT_ARRAY_BUFFER),(me||u)&&(u=!1,w(A,z,J,K),le!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(le).buffer))}function f(){return s.createVertexArray()}function p(A){return s.bindVertexArray(A)}function m(A){return s.deleteVertexArray(A)}function _(A,z,J){const K=J.wireframe===!0;let le=r[A.id];le===void 0&&(le={},r[A.id]=le);let me=le[z.id];me===void 0&&(me={},le[z.id]=me);let ae=me[K];return ae===void 0&&(ae=x(f()),me[K]=ae),ae}function x(A){const z=[],J=[],K=[];for(let le=0;le<t;le++)z[le]=0,J[le]=0,K[le]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:J,attributeDivisors:K,object:A,attributes:{},index:null}}function g(A,z,J,K){const le=l.attributes,me=z.attributes;let ae=0;const fe=J.getAttributes();for(const H in fe)if(fe[H].location>=0){const ce=le[H];let k=me[H];if(k===void 0&&(H==="instanceMatrix"&&A.instanceMatrix&&(k=A.instanceMatrix),H==="instanceColor"&&A.instanceColor&&(k=A.instanceColor)),ce===void 0||ce.attribute!==k||k&&ce.data!==k.data)return!0;ae++}return l.attributesNum!==ae||l.index!==K}function S(A,z,J,K){const le={},me=z.attributes;let ae=0;const fe=J.getAttributes();for(const H in fe)if(fe[H].location>=0){let ce=me[H];ce===void 0&&(H==="instanceMatrix"&&A.instanceMatrix&&(ce=A.instanceMatrix),H==="instanceColor"&&A.instanceColor&&(ce=A.instanceColor));const k={};k.attribute=ce,ce&&ce.data&&(k.data=ce.data),le[H]=k,ae++}l.attributes=le,l.attributesNum=ae,l.index=K}function E(){const A=l.newAttributes;for(let z=0,J=A.length;z<J;z++)A[z]=0}function M(A){y(A,0)}function y(A,z){const J=l.newAttributes,K=l.enabledAttributes,le=l.attributeDivisors;J[A]=1,K[A]===0&&(s.enableVertexAttribArray(A),K[A]=1),le[A]!==z&&(s.vertexAttribDivisor(A,z),le[A]=z)}function R(){const A=l.newAttributes,z=l.enabledAttributes;for(let J=0,K=z.length;J<K;J++)z[J]!==A[J]&&(s.disableVertexAttribArray(J),z[J]=0)}function N(A,z,J,K,le,me,ae){ae===!0?s.vertexAttribIPointer(A,z,J,le,me):s.vertexAttribPointer(A,z,J,K,le,me)}function w(A,z,J,K){E();const le=K.attributes,me=J.getAttributes(),ae=z.defaultAttributeValues;for(const fe in me){const H=me[fe];if(H.location>=0){let de=le[fe];if(de===void 0&&(fe==="instanceMatrix"&&A.instanceMatrix&&(de=A.instanceMatrix),fe==="instanceColor"&&A.instanceColor&&(de=A.instanceColor)),de!==void 0){const ce=de.normalized,k=de.itemSize,ie=e.get(de);if(ie===void 0)continue;const De=ie.buffer,ee=ie.type,pe=ie.bytesPerElement,j=ee===s.INT||ee===s.UNSIGNED_INT||de.gpuType===vd;if(de.isInterleavedBufferAttribute){const Z=de.data,ue=Z.stride,xe=de.offset;if(Z.isInstancedInterleavedBuffer){for(let Ne=0;Ne<H.locationSize;Ne++)y(H.location+Ne,Z.meshPerAttribute);A.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let Ne=0;Ne<H.locationSize;Ne++)M(H.location+Ne);s.bindBuffer(s.ARRAY_BUFFER,De);for(let Ne=0;Ne<H.locationSize;Ne++)N(H.location+Ne,k/H.locationSize,ee,ce,ue*pe,(xe+k/H.locationSize*Ne)*pe,j)}else{if(de.isInstancedBufferAttribute){for(let Z=0;Z<H.locationSize;Z++)y(H.location+Z,de.meshPerAttribute);A.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let Z=0;Z<H.locationSize;Z++)M(H.location+Z);s.bindBuffer(s.ARRAY_BUFFER,De);for(let Z=0;Z<H.locationSize;Z++)N(H.location+Z,k/H.locationSize,ee,ce,k*pe,k/H.locationSize*Z*pe,j)}}else if(ae!==void 0){const ce=ae[fe];if(ce!==void 0)switch(ce.length){case 2:s.vertexAttrib2fv(H.location,ce);break;case 3:s.vertexAttrib3fv(H.location,ce);break;case 4:s.vertexAttrib4fv(H.location,ce);break;default:s.vertexAttrib1fv(H.location,ce)}}}}R()}function B(){F();for(const A in r){const z=r[A];for(const J in z){const K=z[J];for(const le in K)m(K[le].object),delete K[le];delete z[J]}delete r[A]}}function D(A){if(r[A.id]===void 0)return;const z=r[A.id];for(const J in z){const K=z[J];for(const le in K)m(K[le].object),delete K[le];delete z[J]}delete r[A.id]}function I(A){for(const z in r){const J=r[z];if(J[A.id]===void 0)continue;const K=J[A.id];for(const le in K)m(K[le].object),delete K[le];delete J[A.id]}}function F(){b(),u=!0,l!==o&&(l=o,p(l.object))}function b(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:h,reset:F,resetDefaultState:b,dispose:B,releaseStatesOfGeometry:D,releaseStatesOfProgram:I,initAttributes:E,enableAttribute:M,disableUnusedAttributes:R}}function SM(s,e,t){let r;function o(p){r=p}function l(p,m){s.drawArrays(r,p,m),t.update(m,r,1)}function u(p,m,_){_!==0&&(s.drawArraysInstanced(r,p,m,_),t.update(m,r,_))}function h(p,m,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,p,0,m,0,_);let g=0;for(let S=0;S<_;S++)g+=m[S];t.update(g,r,1)}function f(p,m,_,x){if(_===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let S=0;S<p.length;S++)u(p[S],m[S],x[S]);else{g.multiDrawArraysInstancedWEBGL(r,p,0,m,0,x,0,_);let S=0;for(let E=0;E<_;E++)S+=m[E]*x[E];t.update(S,r,1)}}this.setMode=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function wM(s,e,t,r){let o;function l(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const I=e.get("EXT_texture_filter_anisotropic");o=s.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function u(I){return!(I!==Ei&&r.convert(I)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(I){const F=I===ga&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==ar&&r.convert(I)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==ir&&!F)}function f(I){if(I==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=t.precision!==void 0?t.precision:"highp";const m=f(p);m!==p&&(console.warn("THREE.WebGLRenderer:",p,"not supported, using",m,"instead."),p=m);const _=t.logarithmicDepthBuffer===!0,x=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),g=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),S=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=s.getParameter(s.MAX_TEXTURE_SIZE),M=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),y=s.getParameter(s.MAX_VERTEX_ATTRIBS),R=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),N=s.getParameter(s.MAX_VARYING_VECTORS),w=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),B=S>0,D=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:f,textureFormatReadable:u,textureTypeReadable:h,precision:p,logarithmicDepthBuffer:_,reverseDepthBuffer:x,maxTextures:g,maxVertexTextures:S,maxTextureSize:E,maxCubemapSize:M,maxAttributes:y,maxVertexUniforms:R,maxVaryings:N,maxFragmentUniforms:w,vertexTextures:B,maxSamples:D}}function EM(s){const e=this;let t=null,r=0,o=!1,l=!1;const u=new hs,h=new _t,f={value:null,needsUpdate:!1};this.uniform=f,this.numPlanes=0,this.numIntersection=0,this.init=function(_,x){const g=_.length!==0||x||r!==0||o;return o=x,r=_.length,g},this.beginShadows=function(){l=!0,m(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(_,x){t=m(_,x,0)},this.setState=function(_,x,g){const S=_.clippingPlanes,E=_.clipIntersection,M=_.clipShadows,y=s.get(_);if(!o||S===null||S.length===0||l&&!M)l?m(null):p();else{const R=l?0:r,N=R*4;let w=y.clippingState||null;f.value=w,w=m(S,x,N,g);for(let B=0;B!==N;++B)w[B]=t[B];y.clippingState=w,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=R}};function p(){f.value!==t&&(f.value=t,f.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function m(_,x,g,S){const E=_!==null?_.length:0;let M=null;if(E!==0){if(M=f.value,S!==!0||M===null){const y=g+E*4,R=x.matrixWorldInverse;h.getNormalMatrix(R),(M===null||M.length<y)&&(M=new Float32Array(y));for(let N=0,w=g;N!==E;++N,w+=4)u.copy(_[N]).applyMatrix4(R,h),u.normal.toArray(M,w),M[w+3]=u.constant}f.value=M,f.needsUpdate=!0}return e.numPlanes=E,e.numIntersection=0,M}}function TM(s){let e=new WeakMap;function t(u,h){return h===Oh?u.mapping=ho:h===kh&&(u.mapping=fo),u}function r(u){if(u&&u.isTexture){const h=u.mapping;if(h===Oh||h===kh)if(e.has(u)){const f=e.get(u).texture;return t(f,u.mapping)}else{const f=u.image;if(f&&f.height>0){const p=new Fy(f.height);return p.fromEquirectangularTexture(s,u),e.set(u,p),u.addEventListener("dispose",o),t(p.texture,u.mapping)}else return null}}return u}function o(u){const h=u.target;h.removeEventListener("dispose",o);const f=e.get(h);f!==void 0&&(e.delete(h),f.dispose())}function l(){e=new WeakMap}return{get:r,dispose:l}}class Qg extends Kg{constructor(e=-1,t=1,r=1,o=-1,l=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=o,this.near=l,this.far=u,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,o,l,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let l=r-e,u=r+e,h=o+t,f=o-t;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,m=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=p*this.view.offsetX,u=l+p*this.view.width,h-=m*this.view.offsetY,f=h-m*this.view.height}this.projectionMatrix.makeOrthographic(l,u,h,f,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const so=4,zm=[.125,.215,.35,.446,.526,.582],ms=20,mh=new Qg,Bm=new at;let gh=null,vh=0,_h=0,yh=!1;const ds=(1+Math.sqrt(5))/2,io=1/ds,Gm=[new G(-ds,io,0),new G(ds,io,0),new G(-io,0,ds),new G(io,0,ds),new G(0,ds,-io),new G(0,ds,io),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)];class Hm{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,r=.1,o=100){gh=this._renderer.getRenderTarget(),vh=this._renderer.getActiveCubeFace(),_h=this._renderer.getActiveMipmapLevel(),yh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,r,o,l),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(gh,vh,_h),this._renderer.xr.enabled=yh,e.scissorTest=!1,Wl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ho||e.mapping===fo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),gh=this._renderer.getRenderTarget(),vh=this._renderer.getActiveCubeFace(),_h=this._renderer.getActiveMipmapLevel(),yh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=t||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,r={magFilter:Ii,minFilter:Ii,generateMipmaps:!1,type:ga,format:Ei,colorSpace:vo,depthBuffer:!1},o=Vm(e,t,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Vm(e,t,r);const{_lodMax:l}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=AM(l)),this._blurMaterial=CM(l,e,t)}return o}_compileMaterial(e){const t=new ge(this._lodPlanes[0],e);this._renderer.compile(t,mh)}_sceneToCubeUV(e,t,r,o){const h=new ei(90,1,t,r),f=[1,-1,1,1,1,1],p=[1,1,1,-1,-1,-1],m=this._renderer,_=m.autoClear,x=m.toneMapping;m.getClearColor(Bm),m.toneMapping=Br,m.autoClear=!1;const g=new dn({name:"PMREM.Background",side:qn,depthWrite:!1,depthTest:!1}),S=new ge(new Ht,g);let E=!1;const M=e.background;M?M.isColor&&(g.color.copy(M),e.background=null,E=!0):(g.color.copy(Bm),E=!0);for(let y=0;y<6;y++){const R=y%3;R===0?(h.up.set(0,f[y],0),h.lookAt(p[y],0,0)):R===1?(h.up.set(0,0,f[y]),h.lookAt(0,p[y],0)):(h.up.set(0,f[y],0),h.lookAt(0,0,p[y]));const N=this._cubeSize;Wl(o,R*N,y>2?N:0,N,N),m.setRenderTarget(o),E&&m.render(S,h),m.render(e,h)}S.geometry.dispose(),S.material.dispose(),m.toneMapping=x,m.autoClear=_,e.background=M}_textureToCubeUV(e,t){const r=this._renderer,o=e.mapping===ho||e.mapping===fo;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=jm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Wm());const l=o?this._cubemapMaterial:this._equirectMaterial,u=new ge(this._lodPlanes[0],l),h=l.uniforms;h.envMap.value=e;const f=this._cubeSize;Wl(t,0,0,3*f,2*f),r.setRenderTarget(t),r.render(u,mh)}_applyPMREM(e){const t=this._renderer,r=t.autoClear;t.autoClear=!1;const o=this._lodPlanes.length;for(let l=1;l<o;l++){const u=Math.sqrt(this._sigmas[l]*this._sigmas[l]-this._sigmas[l-1]*this._sigmas[l-1]),h=Gm[(o-l-1)%Gm.length];this._blur(e,l-1,l,u,h)}t.autoClear=r}_blur(e,t,r,o,l){const u=this._pingPongRenderTarget;this._halfBlur(e,u,t,r,o,"latitudinal",l),this._halfBlur(u,e,r,r,o,"longitudinal",l)}_halfBlur(e,t,r,o,l,u,h){const f=this._renderer,p=this._blurMaterial;u!=="latitudinal"&&u!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const m=3,_=new ge(this._lodPlanes[o],p),x=p.uniforms,g=this._sizeLods[r]-1,S=isFinite(l)?Math.PI/(2*g):2*Math.PI/(2*ms-1),E=l/S,M=isFinite(l)?1+Math.floor(m*E):ms;M>ms&&console.warn(`sigmaRadians, ${l}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${ms}`);const y=[];let R=0;for(let I=0;I<ms;++I){const F=I/E,b=Math.exp(-F*F/2);y.push(b),I===0?R+=b:I<M&&(R+=2*b)}for(let I=0;I<y.length;I++)y[I]=y[I]/R;x.envMap.value=e.texture,x.samples.value=M,x.weights.value=y,x.latitudinal.value=u==="latitudinal",h&&(x.poleAxis.value=h);const{_lodMax:N}=this;x.dTheta.value=S,x.mipInt.value=N-r;const w=this._sizeLods[o],B=3*w*(o>N-so?o-N+so:0),D=4*(this._cubeSize-w);Wl(t,B,D,3*w,2*w),f.setRenderTarget(t),f.render(_,mh)}}function AM(s){const e=[],t=[],r=[];let o=s;const l=s-so+1+zm.length;for(let u=0;u<l;u++){const h=Math.pow(2,o);t.push(h);let f=1/h;u>s-so?f=zm[u-s+so-1]:u===0&&(f=0),r.push(f);const p=1/(h-2),m=-p,_=1+p,x=[m,m,_,m,_,_,m,m,_,_,m,_],g=6,S=6,E=3,M=2,y=1,R=new Float32Array(E*S*g),N=new Float32Array(M*S*g),w=new Float32Array(y*S*g);for(let D=0;D<g;D++){const I=D%3*2/3-1,F=D>2?0:-1,b=[I,F,0,I+2/3,F,0,I+2/3,F+1,0,I,F,0,I+2/3,F+1,0,I,F+1,0];R.set(b,E*S*D),N.set(x,M*S*D);const A=[D,D,D,D,D,D];w.set(A,y*S*D)}const B=new Rn;B.setAttribute("position",new Ai(R,E)),B.setAttribute("uv",new Ai(N,M)),B.setAttribute("faceIndex",new Ai(w,y)),e.push(B),o>so&&o--}return{lodPlanes:e,sizeLods:t,sigmas:r}}function Vm(s,e,t){const r=new ys(s,e,t);return r.texture.mapping=oc,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Wl(s,e,t,r,o){s.viewport.set(e,t,r,o),s.scissor.set(e,t,r,o)}function CM(s,e,t){const r=new Float32Array(ms),o=new G(0,1,0);return new Hr({name:"SphericalGaussianBlur",defines:{n:ms,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:Td(),fragmentShader:`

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
		`,blending:zr,depthTest:!1,depthWrite:!1})}function Wm(){return new Hr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Td(),fragmentShader:`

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
		`,blending:zr,depthTest:!1,depthWrite:!1})}function jm(){return new Hr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Td(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:zr,depthTest:!1,depthWrite:!1})}function Td(){return`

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
	`}function RM(s){let e=new WeakMap,t=null;function r(h){if(h&&h.isTexture){const f=h.mapping,p=f===Oh||f===kh,m=f===ho||f===fo;if(p||m){let _=e.get(h);const x=_!==void 0?_.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==x)return t===null&&(t=new Hm(s)),_=p?t.fromEquirectangular(h,_):t.fromCubemap(h,_),_.texture.pmremVersion=h.pmremVersion,e.set(h,_),_.texture;if(_!==void 0)return _.texture;{const g=h.image;return p&&g&&g.height>0||m&&g&&o(g)?(t===null&&(t=new Hm(s)),_=p?t.fromEquirectangular(h):t.fromCubemap(h),_.texture.pmremVersion=h.pmremVersion,e.set(h,_),h.addEventListener("dispose",l),_.texture):null}}}return h}function o(h){let f=0;const p=6;for(let m=0;m<p;m++)h[m]!==void 0&&f++;return f===p}function l(h){const f=h.target;f.removeEventListener("dispose",l);const p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:r,dispose:u}}function bM(s){const e={};function t(r){if(e[r]!==void 0)return e[r];let o;switch(r){case"WEBGL_depth_texture":o=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=s.getExtension(r)}return e[r]=o,o}return{has:function(r){return t(r)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(r){const o=t(r);return o===null&&aa("THREE.WebGLRenderer: "+r+" extension not supported."),o}}}function PM(s,e,t,r){const o={},l=new WeakMap;function u(_){const x=_.target;x.index!==null&&e.remove(x.index);for(const S in x.attributes)e.remove(x.attributes[S]);for(const S in x.morphAttributes){const E=x.morphAttributes[S];for(let M=0,y=E.length;M<y;M++)e.remove(E[M])}x.removeEventListener("dispose",u),delete o[x.id];const g=l.get(x);g&&(e.remove(g),l.delete(x)),r.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function h(_,x){return o[x.id]===!0||(x.addEventListener("dispose",u),o[x.id]=!0,t.memory.geometries++),x}function f(_){const x=_.attributes;for(const S in x)e.update(x[S],s.ARRAY_BUFFER);const g=_.morphAttributes;for(const S in g){const E=g[S];for(let M=0,y=E.length;M<y;M++)e.update(E[M],s.ARRAY_BUFFER)}}function p(_){const x=[],g=_.index,S=_.attributes.position;let E=0;if(g!==null){const R=g.array;E=g.version;for(let N=0,w=R.length;N<w;N+=3){const B=R[N+0],D=R[N+1],I=R[N+2];x.push(B,D,D,I,I,B)}}else if(S!==void 0){const R=S.array;E=S.version;for(let N=0,w=R.length/3-1;N<w;N+=3){const B=N+0,D=N+1,I=N+2;x.push(B,D,D,I,I,B)}}else return;const M=new(Gg(x)?Yg:qg)(x,1);M.version=E;const y=l.get(_);y&&e.remove(y),l.set(_,M)}function m(_){const x=l.get(_);if(x){const g=_.index;g!==null&&x.version<g.version&&p(_)}else p(_);return l.get(_)}return{get:h,update:f,getWireframeAttribute:m}}function LM(s,e,t){let r;function o(x){r=x}let l,u;function h(x){l=x.type,u=x.bytesPerElement}function f(x,g){s.drawElements(r,g,l,x*u),t.update(g,r,1)}function p(x,g,S){S!==0&&(s.drawElementsInstanced(r,g,l,x*u,S),t.update(g,r,S))}function m(x,g,S){if(S===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,g,0,l,x,0,S);let M=0;for(let y=0;y<S;y++)M+=g[y];t.update(M,r,1)}function _(x,g,S,E){if(S===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let y=0;y<x.length;y++)p(x[y]/u,g[y],E[y]);else{M.multiDrawElementsInstancedWEBGL(r,g,0,l,x,0,E,0,S);let y=0;for(let R=0;R<S;R++)y+=g[R]*E[R];t.update(y,r,1)}}this.setMode=o,this.setIndex=h,this.render=f,this.renderInstances=p,this.renderMultiDraw=m,this.renderMultiDrawInstances=_}function NM(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(l,u,h){switch(t.calls++,u){case s.TRIANGLES:t.triangles+=h*(l/3);break;case s.LINES:t.lines+=h*(l/2);break;case s.LINE_STRIP:t.lines+=h*(l-1);break;case s.LINE_LOOP:t.lines+=h*l;break;case s.POINTS:t.points+=h*l;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",u);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:r}}function DM(s,e,t){const r=new WeakMap,o=new kt;function l(u,h,f){const p=u.morphTargetInfluences,m=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,_=m!==void 0?m.length:0;let x=r.get(h);if(x===void 0||x.count!==_){let A=function(){F.dispose(),r.delete(h),h.removeEventListener("dispose",A)};var g=A;x!==void 0&&x.texture.dispose();const S=h.morphAttributes.position!==void 0,E=h.morphAttributes.normal!==void 0,M=h.morphAttributes.color!==void 0,y=h.morphAttributes.position||[],R=h.morphAttributes.normal||[],N=h.morphAttributes.color||[];let w=0;S===!0&&(w=1),E===!0&&(w=2),M===!0&&(w=3);let B=h.attributes.position.count*w,D=1;B>e.maxTextureSize&&(D=Math.ceil(B/e.maxTextureSize),B=e.maxTextureSize);const I=new Float32Array(B*D*4*_),F=new Vg(I,B,D,_);F.type=ir,F.needsUpdate=!0;const b=w*4;for(let z=0;z<_;z++){const J=y[z],K=R[z],le=N[z],me=B*D*4*z;for(let ae=0;ae<J.count;ae++){const fe=ae*b;S===!0&&(o.fromBufferAttribute(J,ae),I[me+fe+0]=o.x,I[me+fe+1]=o.y,I[me+fe+2]=o.z,I[me+fe+3]=0),E===!0&&(o.fromBufferAttribute(K,ae),I[me+fe+4]=o.x,I[me+fe+5]=o.y,I[me+fe+6]=o.z,I[me+fe+7]=0),M===!0&&(o.fromBufferAttribute(le,ae),I[me+fe+8]=o.x,I[me+fe+9]=o.y,I[me+fe+10]=o.z,I[me+fe+11]=le.itemSize===4?o.w:1)}}x={count:_,texture:F,size:new Ve(B,D)},r.set(h,x),h.addEventListener("dispose",A)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)f.getUniforms().setValue(s,"morphTexture",u.morphTexture,t);else{let S=0;for(let M=0;M<p.length;M++)S+=p[M];const E=h.morphTargetsRelative?1:1-S;f.getUniforms().setValue(s,"morphTargetBaseInfluence",E),f.getUniforms().setValue(s,"morphTargetInfluences",p)}f.getUniforms().setValue(s,"morphTargetsTexture",x.texture,t),f.getUniforms().setValue(s,"morphTargetsTextureSize",x.size)}return{update:l}}function IM(s,e,t,r){let o=new WeakMap;function l(f){const p=r.render.frame,m=f.geometry,_=e.get(f,m);if(o.get(_)!==p&&(e.update(_),o.set(_,p)),f.isInstancedMesh&&(f.hasEventListener("dispose",h)===!1&&f.addEventListener("dispose",h),o.get(f)!==p&&(t.update(f.instanceMatrix,s.ARRAY_BUFFER),f.instanceColor!==null&&t.update(f.instanceColor,s.ARRAY_BUFFER),o.set(f,p))),f.isSkinnedMesh){const x=f.skeleton;o.get(x)!==p&&(x.update(),o.set(x,p))}return _}function u(){o=new WeakMap}function h(f){const p=f.target;p.removeEventListener("dispose",h),t.remove(p.instanceMatrix),p.instanceColor!==null&&t.remove(p.instanceColor)}return{update:l,dispose:u}}class e0 extends Fn{constructor(e,t,r,o,l,u,h,f,p,m=lo){if(m!==lo&&m!==mo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&m===lo&&(r=_s),r===void 0&&m===mo&&(r=po),super(null,o,l,u,h,f,m,r,p),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=h!==void 0?h:Ti,this.minFilter=f!==void 0?f:Ti,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const t0=new Fn,Xm=new e0(1,1),n0=new Vg,i0=new xy,r0=new Jg,qm=[],Ym=[],$m=new Float32Array(16),Km=new Float32Array(9),Jm=new Float32Array(4);function Mo(s,e,t){const r=s[0];if(r<=0||r>0)return s;const o=e*t;let l=qm[o];if(l===void 0&&(l=new Float32Array(o),qm[o]=l),e!==0){r.toArray(l,0);for(let u=1,h=0;u!==e;++u)h+=t,s[u].toArray(l,h)}return l}function on(s,e){if(s.length!==e.length)return!1;for(let t=0,r=s.length;t<r;t++)if(s[t]!==e[t])return!1;return!0}function an(s,e){for(let t=0,r=e.length;t<r;t++)s[t]=e[t]}function cc(s,e){let t=Ym[e];t===void 0&&(t=new Int32Array(e),Ym[e]=t);for(let r=0;r!==e;++r)t[r]=s.allocateTextureUnit();return t}function UM(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function FM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;s.uniform2fv(this.addr,e),an(t,e)}}function OM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(on(t,e))return;s.uniform3fv(this.addr,e),an(t,e)}}function kM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;s.uniform4fv(this.addr,e),an(t,e)}}function zM(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(on(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),an(t,e)}else{if(on(t,r))return;Jm.set(r),s.uniformMatrix2fv(this.addr,!1,Jm),an(t,r)}}function BM(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(on(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),an(t,e)}else{if(on(t,r))return;Km.set(r),s.uniformMatrix3fv(this.addr,!1,Km),an(t,r)}}function GM(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(on(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),an(t,e)}else{if(on(t,r))return;$m.set(r),s.uniformMatrix4fv(this.addr,!1,$m),an(t,r)}}function HM(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function VM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;s.uniform2iv(this.addr,e),an(t,e)}}function WM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;s.uniform3iv(this.addr,e),an(t,e)}}function jM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;s.uniform4iv(this.addr,e),an(t,e)}}function XM(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function qM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;s.uniform2uiv(this.addr,e),an(t,e)}}function YM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;s.uniform3uiv(this.addr,e),an(t,e)}}function $M(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;s.uniform4uiv(this.addr,e),an(t,e)}}function KM(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o);let l;this.type===s.SAMPLER_2D_SHADOW?(Xm.compareFunction=Bg,l=Xm):l=t0,t.setTexture2D(e||l,o)}function JM(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTexture3D(e||i0,o)}function ZM(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTextureCube(e||r0,o)}function QM(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTexture2DArray(e||n0,o)}function eS(s){switch(s){case 5126:return UM;case 35664:return FM;case 35665:return OM;case 35666:return kM;case 35674:return zM;case 35675:return BM;case 35676:return GM;case 5124:case 35670:return HM;case 35667:case 35671:return VM;case 35668:case 35672:return WM;case 35669:case 35673:return jM;case 5125:return XM;case 36294:return qM;case 36295:return YM;case 36296:return $M;case 35678:case 36198:case 36298:case 36306:case 35682:return KM;case 35679:case 36299:case 36307:return JM;case 35680:case 36300:case 36308:case 36293:return ZM;case 36289:case 36303:case 36311:case 36292:return QM}}function tS(s,e){s.uniform1fv(this.addr,e)}function nS(s,e){const t=Mo(e,this.size,2);s.uniform2fv(this.addr,t)}function iS(s,e){const t=Mo(e,this.size,3);s.uniform3fv(this.addr,t)}function rS(s,e){const t=Mo(e,this.size,4);s.uniform4fv(this.addr,t)}function sS(s,e){const t=Mo(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function oS(s,e){const t=Mo(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function aS(s,e){const t=Mo(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function lS(s,e){s.uniform1iv(this.addr,e)}function cS(s,e){s.uniform2iv(this.addr,e)}function uS(s,e){s.uniform3iv(this.addr,e)}function hS(s,e){s.uniform4iv(this.addr,e)}function dS(s,e){s.uniform1uiv(this.addr,e)}function fS(s,e){s.uniform2uiv(this.addr,e)}function pS(s,e){s.uniform3uiv(this.addr,e)}function mS(s,e){s.uniform4uiv(this.addr,e)}function gS(s,e,t){const r=this.cache,o=e.length,l=cc(t,o);on(r,l)||(s.uniform1iv(this.addr,l),an(r,l));for(let u=0;u!==o;++u)t.setTexture2D(e[u]||t0,l[u])}function vS(s,e,t){const r=this.cache,o=e.length,l=cc(t,o);on(r,l)||(s.uniform1iv(this.addr,l),an(r,l));for(let u=0;u!==o;++u)t.setTexture3D(e[u]||i0,l[u])}function _S(s,e,t){const r=this.cache,o=e.length,l=cc(t,o);on(r,l)||(s.uniform1iv(this.addr,l),an(r,l));for(let u=0;u!==o;++u)t.setTextureCube(e[u]||r0,l[u])}function yS(s,e,t){const r=this.cache,o=e.length,l=cc(t,o);on(r,l)||(s.uniform1iv(this.addr,l),an(r,l));for(let u=0;u!==o;++u)t.setTexture2DArray(e[u]||n0,l[u])}function xS(s){switch(s){case 5126:return tS;case 35664:return nS;case 35665:return iS;case 35666:return rS;case 35674:return sS;case 35675:return oS;case 35676:return aS;case 5124:case 35670:return lS;case 35667:case 35671:return cS;case 35668:case 35672:return uS;case 35669:case 35673:return hS;case 5125:return dS;case 36294:return fS;case 36295:return pS;case 36296:return mS;case 35678:case 36198:case 36298:case 36306:case 35682:return gS;case 35679:case 36299:case 36307:return vS;case 35680:case 36300:case 36308:case 36293:return _S;case 36289:case 36303:case 36311:case 36292:return yS}}class MS{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=eS(t.type)}}class SS{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=xS(t.type)}}class wS{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){const o=this.seq;for(let l=0,u=o.length;l!==u;++l){const h=o[l];h.setValue(e,t[h.id],r)}}}const xh=/(\w+)(\])?(\[|\.)?/g;function Zm(s,e){s.seq.push(e),s.map[e.id]=e}function ES(s,e,t){const r=s.name,o=r.length;for(xh.lastIndex=0;;){const l=xh.exec(r),u=xh.lastIndex;let h=l[1];const f=l[2]==="]",p=l[3];if(f&&(h=h|0),p===void 0||p==="["&&u+2===o){Zm(t,p===void 0?new MS(h,s,e):new SS(h,s,e));break}else{let _=t.map[h];_===void 0&&(_=new wS(h),Zm(t,_)),t=_}}}class ec{constructor(e,t){this.seq=[],this.map={};const r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<r;++o){const l=e.getActiveUniform(t,o),u=e.getUniformLocation(t,l.name);ES(l,u,this)}}setValue(e,t,r,o){const l=this.map[t];l!==void 0&&l.setValue(e,r,o)}setOptional(e,t,r){const o=t[r];o!==void 0&&this.setValue(e,r,o)}static upload(e,t,r,o){for(let l=0,u=t.length;l!==u;++l){const h=t[l],f=r[h.id];f.needsUpdate!==!1&&h.setValue(e,f.value,o)}}static seqWithValue(e,t){const r=[];for(let o=0,l=e.length;o!==l;++o){const u=e[o];u.id in t&&r.push(u)}return r}}function Qm(s,e,t){const r=s.createShader(e);return s.shaderSource(r,t),s.compileShader(r),r}const TS=37297;let AS=0;function CS(s,e){const t=s.split(`
`),r=[],o=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let u=o;u<l;u++){const h=u+1;r.push(`${h===e?">":" "} ${h}: ${t[u]}`)}return r.join(`
`)}const eg=new _t;function RS(s){At._getMatrix(eg,At.workingColorSpace,s);const e=`mat3( ${eg.elements.map(t=>t.toFixed(4))} )`;switch(At.getTransfer(s)){case ac:return[e,"LinearTransferOETF"];case Ot:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function tg(s,e,t){const r=s.getShaderParameter(e,s.COMPILE_STATUS),o=s.getShaderInfoLog(e).trim();if(r&&o==="")return"";const l=/ERROR: 0:(\d+)/.exec(o);if(l){const u=parseInt(l[1]);return t.toUpperCase()+`

`+o+`

`+CS(s.getShaderSource(e),u)}else return o}function bS(s,e){const t=RS(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function PS(s,e){let t;switch(e){case D_:t="Linear";break;case I_:t="Reinhard";break;case U_:t="Cineon";break;case Cg:t="ACESFilmic";break;case O_:t="AgX";break;case k_:t="Neutral";break;case F_:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const jl=new G;function LS(){At.getLuminanceCoefficients(jl);const s=jl.x.toFixed(4),e=jl.y.toFixed(4),t=jl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function NS(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(la).join(`
`)}function DS(s){const e=[];for(const t in s){const r=s[t];r!==!1&&e.push("#define "+t+" "+r)}return e.join(`
`)}function IS(s,e){const t={},r=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let o=0;o<r;o++){const l=s.getActiveAttrib(e,o),u=l.name;let h=1;l.type===s.FLOAT_MAT2&&(h=2),l.type===s.FLOAT_MAT3&&(h=3),l.type===s.FLOAT_MAT4&&(h=4),t[u]={type:l.type,location:s.getAttribLocation(e,u),locationSize:h}}return t}function la(s){return s!==""}function ng(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ig(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const US=/^[ \t]*#include +<([\w\d./]+)>/gm;function fd(s){return s.replace(US,OS)}const FS=new Map;function OS(s,e){let t=yt[e];if(t===void 0){const r=FS.get(e);if(r!==void 0)t=yt[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return fd(t)}const kS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rg(s){return s.replace(kS,zS)}function zS(s,e,t,r){let o="";for(let l=parseInt(e);l<parseInt(t);l++)o+=r.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return o}function sg(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function BS(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Eg?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Tg?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Qi&&(e="SHADOWMAP_TYPE_VSM"),e}function GS(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ho:case fo:e="ENVMAP_TYPE_CUBE";break;case oc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function HS(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case fo:e="ENVMAP_MODE_REFRACTION";break}return e}function VS(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Ag:e="ENVMAP_BLENDING_MULTIPLY";break;case L_:e="ENVMAP_BLENDING_MIX";break;case N_:e="ENVMAP_BLENDING_ADD";break}return e}function WS(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:r,maxMip:t}}function jS(s,e,t,r){const o=s.getContext(),l=t.defines;let u=t.vertexShader,h=t.fragmentShader;const f=BS(t),p=GS(t),m=HS(t),_=VS(t),x=WS(t),g=NS(t),S=DS(l),E=o.createProgram();let M,y,R=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S].filter(la).join(`
`),M.length>0&&(M+=`
`),y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S].filter(la).join(`
`),y.length>0&&(y+=`
`)):(M=[sg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(la).join(`
`),y=[sg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.envMap?"#define "+m:"",t.envMap?"#define "+_:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Br?"#define TONE_MAPPING":"",t.toneMapping!==Br?yt.tonemapping_pars_fragment:"",t.toneMapping!==Br?PS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",yt.colorspace_pars_fragment,bS("linearToOutputTexel",t.outputColorSpace),LS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(la).join(`
`)),u=fd(u),u=ng(u,t),u=ig(u,t),h=fd(h),h=ng(h,t),h=ig(h,t),u=rg(u),h=rg(h),t.isRawShaderMaterial!==!0&&(R=`#version 300 es
`,M=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,y=["#define varying in",t.glslVersion===vm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===vm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const N=R+M+u,w=R+y+h,B=Qm(o,o.VERTEX_SHADER,N),D=Qm(o,o.FRAGMENT_SHADER,w);o.attachShader(E,B),o.attachShader(E,D),t.index0AttributeName!==void 0?o.bindAttribLocation(E,0,t.index0AttributeName):t.morphTargets===!0&&o.bindAttribLocation(E,0,"position"),o.linkProgram(E);function I(z){if(s.debug.checkShaderErrors){const J=o.getProgramInfoLog(E).trim(),K=o.getShaderInfoLog(B).trim(),le=o.getShaderInfoLog(D).trim();let me=!0,ae=!0;if(o.getProgramParameter(E,o.LINK_STATUS)===!1)if(me=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(o,E,B,D);else{const fe=tg(o,B,"vertex"),H=tg(o,D,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(E,o.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+J+`
`+fe+`
`+H)}else J!==""?console.warn("THREE.WebGLProgram: Program Info Log:",J):(K===""||le==="")&&(ae=!1);ae&&(z.diagnostics={runnable:me,programLog:J,vertexShader:{log:K,prefix:M},fragmentShader:{log:le,prefix:y}})}o.deleteShader(B),o.deleteShader(D),F=new ec(o,E),b=IS(o,E)}let F;this.getUniforms=function(){return F===void 0&&I(this),F};let b;this.getAttributes=function(){return b===void 0&&I(this),b};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=o.getProgramParameter(E,TS)),A},this.destroy=function(){r.releaseStatesOfProgram(this),o.deleteProgram(E),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=AS++,this.cacheKey=e,this.usedTimes=1,this.program=E,this.vertexShader=B,this.fragmentShader=D,this}let XS=0;class qS{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,r=e.fragmentShader,o=this._getShaderStage(t),l=this._getShaderStage(r),u=this._getShaderCacheForMaterial(e);return u.has(o)===!1&&(u.add(o),o.usedTimes++),u.has(l)===!1&&(u.add(l),l.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){const t=this.shaderCache;let r=t.get(e);return r===void 0&&(r=new YS(e),t.set(e,r)),r}}class YS{constructor(e){this.id=XS++,this.code=e,this.usedTimes=0}}function $S(s,e,t,r,o,l,u){const h=new jg,f=new qS,p=new Set,m=[],_=o.logarithmicDepthBuffer,x=o.vertexTextures;let g=o.precision;const S={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(b){return p.add(b),b===0?"uv":`uv${b}`}function M(b,A,z,J,K){const le=J.fog,me=K.geometry,ae=b.isMeshStandardMaterial?J.environment:null,fe=(b.isMeshStandardMaterial?t:e).get(b.envMap||ae),H=fe&&fe.mapping===oc?fe.image.height:null,de=S[b.type];b.precision!==null&&(g=o.getMaxPrecision(b.precision),g!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",g,"instead."));const ce=me.morphAttributes.position||me.morphAttributes.normal||me.morphAttributes.color,k=ce!==void 0?ce.length:0;let ie=0;me.morphAttributes.position!==void 0&&(ie=1),me.morphAttributes.normal!==void 0&&(ie=2),me.morphAttributes.color!==void 0&&(ie=3);let De,ee,pe,j;if(de){const Et=Di[de];De=Et.vertexShader,ee=Et.fragmentShader}else De=b.vertexShader,ee=b.fragmentShader,f.update(b),pe=f.getVertexShaderID(b),j=f.getFragmentShaderID(b);const Z=s.getRenderTarget(),ue=s.state.buffers.depth.getReversed(),xe=K.isInstancedMesh===!0,Ne=K.isBatchedMesh===!0,ot=!!b.map,ze=!!b.matcap,Ze=!!fe,W=!!b.aoMap,It=!!b.lightMap,vt=!!b.bumpMap,mt=!!b.normalMap,et=!!b.displacementMap,Ct=!!b.emissiveMap,Qe=!!b.metalnessMap,U=!!b.roughnessMap,C=b.anisotropy>0,te=b.clearcoat>0,ye=b.dispersion>0,Se=b.iridescence>0,ve=b.sheen>0,je=b.transmission>0,Ee=C&&!!b.anisotropyMap,Le=te&&!!b.clearcoatMap,nt=te&&!!b.clearcoatNormalMap,Ae=te&&!!b.clearcoatRoughnessMap,Be=Se&&!!b.iridescenceMap,tt=Se&&!!b.iridescenceThicknessMap,lt=ve&&!!b.sheenColorMap,He=ve&&!!b.sheenRoughnessMap,xt=!!b.specularMap,ft=!!b.specularColorMap,Nt=!!b.specularIntensityMap,q=je&&!!b.transmissionMap,Ie=je&&!!b.thicknessMap,he=!!b.gradientMap,_e=!!b.alphaMap,Oe=b.alphaTest>0,Fe=!!b.alphaHash,pt=!!b.extensions;let Vt=Br;b.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Vt=s.toneMapping);const tn={shaderID:de,shaderType:b.type,shaderName:b.name,vertexShader:De,fragmentShader:ee,defines:b.defines,customVertexShaderID:pe,customFragmentShaderID:j,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:g,batching:Ne,batchingColor:Ne&&K._colorsTexture!==null,instancing:xe,instancingColor:xe&&K.instanceColor!==null,instancingMorph:xe&&K.morphTexture!==null,supportsVertexTextures:x,outputColorSpace:Z===null?s.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:vo,alphaToCoverage:!!b.alphaToCoverage,map:ot,matcap:ze,envMap:Ze,envMapMode:Ze&&fe.mapping,envMapCubeUVHeight:H,aoMap:W,lightMap:It,bumpMap:vt,normalMap:mt,displacementMap:x&&et,emissiveMap:Ct,normalMapObjectSpace:mt&&b.normalMapType===H_,normalMapTangentSpace:mt&&b.normalMapType===zg,metalnessMap:Qe,roughnessMap:U,anisotropy:C,anisotropyMap:Ee,clearcoat:te,clearcoatMap:Le,clearcoatNormalMap:nt,clearcoatRoughnessMap:Ae,dispersion:ye,iridescence:Se,iridescenceMap:Be,iridescenceThicknessMap:tt,sheen:ve,sheenColorMap:lt,sheenRoughnessMap:He,specularMap:xt,specularColorMap:ft,specularIntensityMap:Nt,transmission:je,transmissionMap:q,thicknessMap:Ie,gradientMap:he,opaque:b.transparent===!1&&b.blending===ao&&b.alphaToCoverage===!1,alphaMap:_e,alphaTest:Oe,alphaHash:Fe,combine:b.combine,mapUv:ot&&E(b.map.channel),aoMapUv:W&&E(b.aoMap.channel),lightMapUv:It&&E(b.lightMap.channel),bumpMapUv:vt&&E(b.bumpMap.channel),normalMapUv:mt&&E(b.normalMap.channel),displacementMapUv:et&&E(b.displacementMap.channel),emissiveMapUv:Ct&&E(b.emissiveMap.channel),metalnessMapUv:Qe&&E(b.metalnessMap.channel),roughnessMapUv:U&&E(b.roughnessMap.channel),anisotropyMapUv:Ee&&E(b.anisotropyMap.channel),clearcoatMapUv:Le&&E(b.clearcoatMap.channel),clearcoatNormalMapUv:nt&&E(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ae&&E(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Be&&E(b.iridescenceMap.channel),iridescenceThicknessMapUv:tt&&E(b.iridescenceThicknessMap.channel),sheenColorMapUv:lt&&E(b.sheenColorMap.channel),sheenRoughnessMapUv:He&&E(b.sheenRoughnessMap.channel),specularMapUv:xt&&E(b.specularMap.channel),specularColorMapUv:ft&&E(b.specularColorMap.channel),specularIntensityMapUv:Nt&&E(b.specularIntensityMap.channel),transmissionMapUv:q&&E(b.transmissionMap.channel),thicknessMapUv:Ie&&E(b.thicknessMap.channel),alphaMapUv:_e&&E(b.alphaMap.channel),vertexTangents:!!me.attributes.tangent&&(mt||C),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!me.attributes.color&&me.attributes.color.itemSize===4,pointsUvs:K.isPoints===!0&&!!me.attributes.uv&&(ot||_e),fog:!!le,useFog:b.fog===!0,fogExp2:!!le&&le.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:_,reverseDepthBuffer:ue,skinning:K.isSkinnedMesh===!0,morphTargets:me.morphAttributes.position!==void 0,morphNormals:me.morphAttributes.normal!==void 0,morphColors:me.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:ie,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&z.length>0,shadowMapType:s.shadowMap.type,toneMapping:Vt,decodeVideoTexture:ot&&b.map.isVideoTexture===!0&&At.getTransfer(b.map.colorSpace)===Ot,decodeVideoTextureEmissive:Ct&&b.emissiveMap.isVideoTexture===!0&&At.getTransfer(b.emissiveMap.colorSpace)===Ot,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Xn,flipSided:b.side===qn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:pt&&b.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pt&&b.extensions.multiDraw===!0||Ne)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return tn.vertexUv1s=p.has(1),tn.vertexUv2s=p.has(2),tn.vertexUv3s=p.has(3),p.clear(),tn}function y(b){const A=[];if(b.shaderID?A.push(b.shaderID):(A.push(b.customVertexShaderID),A.push(b.customFragmentShaderID)),b.defines!==void 0)for(const z in b.defines)A.push(z),A.push(b.defines[z]);return b.isRawShaderMaterial===!1&&(R(A,b),N(A,b),A.push(s.outputColorSpace)),A.push(b.customProgramCacheKey),A.join()}function R(b,A){b.push(A.precision),b.push(A.outputColorSpace),b.push(A.envMapMode),b.push(A.envMapCubeUVHeight),b.push(A.mapUv),b.push(A.alphaMapUv),b.push(A.lightMapUv),b.push(A.aoMapUv),b.push(A.bumpMapUv),b.push(A.normalMapUv),b.push(A.displacementMapUv),b.push(A.emissiveMapUv),b.push(A.metalnessMapUv),b.push(A.roughnessMapUv),b.push(A.anisotropyMapUv),b.push(A.clearcoatMapUv),b.push(A.clearcoatNormalMapUv),b.push(A.clearcoatRoughnessMapUv),b.push(A.iridescenceMapUv),b.push(A.iridescenceThicknessMapUv),b.push(A.sheenColorMapUv),b.push(A.sheenRoughnessMapUv),b.push(A.specularMapUv),b.push(A.specularColorMapUv),b.push(A.specularIntensityMapUv),b.push(A.transmissionMapUv),b.push(A.thicknessMapUv),b.push(A.combine),b.push(A.fogExp2),b.push(A.sizeAttenuation),b.push(A.morphTargetsCount),b.push(A.morphAttributeCount),b.push(A.numDirLights),b.push(A.numPointLights),b.push(A.numSpotLights),b.push(A.numSpotLightMaps),b.push(A.numHemiLights),b.push(A.numRectAreaLights),b.push(A.numDirLightShadows),b.push(A.numPointLightShadows),b.push(A.numSpotLightShadows),b.push(A.numSpotLightShadowsWithMaps),b.push(A.numLightProbes),b.push(A.shadowMapType),b.push(A.toneMapping),b.push(A.numClippingPlanes),b.push(A.numClipIntersection),b.push(A.depthPacking)}function N(b,A){h.disableAll(),A.supportsVertexTextures&&h.enable(0),A.instancing&&h.enable(1),A.instancingColor&&h.enable(2),A.instancingMorph&&h.enable(3),A.matcap&&h.enable(4),A.envMap&&h.enable(5),A.normalMapObjectSpace&&h.enable(6),A.normalMapTangentSpace&&h.enable(7),A.clearcoat&&h.enable(8),A.iridescence&&h.enable(9),A.alphaTest&&h.enable(10),A.vertexColors&&h.enable(11),A.vertexAlphas&&h.enable(12),A.vertexUv1s&&h.enable(13),A.vertexUv2s&&h.enable(14),A.vertexUv3s&&h.enable(15),A.vertexTangents&&h.enable(16),A.anisotropy&&h.enable(17),A.alphaHash&&h.enable(18),A.batching&&h.enable(19),A.dispersion&&h.enable(20),A.batchingColor&&h.enable(21),b.push(h.mask),h.disableAll(),A.fog&&h.enable(0),A.useFog&&h.enable(1),A.flatShading&&h.enable(2),A.logarithmicDepthBuffer&&h.enable(3),A.reverseDepthBuffer&&h.enable(4),A.skinning&&h.enable(5),A.morphTargets&&h.enable(6),A.morphNormals&&h.enable(7),A.morphColors&&h.enable(8),A.premultipliedAlpha&&h.enable(9),A.shadowMapEnabled&&h.enable(10),A.doubleSided&&h.enable(11),A.flipSided&&h.enable(12),A.useDepthPacking&&h.enable(13),A.dithering&&h.enable(14),A.transmission&&h.enable(15),A.sheen&&h.enable(16),A.opaque&&h.enable(17),A.pointsUvs&&h.enable(18),A.decodeVideoTexture&&h.enable(19),A.decodeVideoTextureEmissive&&h.enable(20),A.alphaToCoverage&&h.enable(21),b.push(h.mask)}function w(b){const A=S[b.type];let z;if(A){const J=Di[A];z=Ny.clone(J.uniforms)}else z=b.uniforms;return z}function B(b,A){let z;for(let J=0,K=m.length;J<K;J++){const le=m[J];if(le.cacheKey===A){z=le,++z.usedTimes;break}}return z===void 0&&(z=new jS(s,A,b,l),m.push(z)),z}function D(b){if(--b.usedTimes===0){const A=m.indexOf(b);m[A]=m[m.length-1],m.pop(),b.destroy()}}function I(b){f.remove(b)}function F(){f.dispose()}return{getParameters:M,getProgramCacheKey:y,getUniforms:w,acquireProgram:B,releaseProgram:D,releaseShaderCache:I,programs:m,dispose:F}}function KS(){let s=new WeakMap;function e(u){return s.has(u)}function t(u){let h=s.get(u);return h===void 0&&(h={},s.set(u,h)),h}function r(u){s.delete(u)}function o(u,h,f){s.get(u)[h]=f}function l(){s=new WeakMap}return{has:e,get:t,remove:r,update:o,dispose:l}}function JS(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function og(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function ag(){const s=[];let e=0;const t=[],r=[],o=[];function l(){e=0,t.length=0,r.length=0,o.length=0}function u(_,x,g,S,E,M){let y=s[e];return y===void 0?(y={id:_.id,object:_,geometry:x,material:g,groupOrder:S,renderOrder:_.renderOrder,z:E,group:M},s[e]=y):(y.id=_.id,y.object=_,y.geometry=x,y.material=g,y.groupOrder=S,y.renderOrder=_.renderOrder,y.z=E,y.group=M),e++,y}function h(_,x,g,S,E,M){const y=u(_,x,g,S,E,M);g.transmission>0?r.push(y):g.transparent===!0?o.push(y):t.push(y)}function f(_,x,g,S,E,M){const y=u(_,x,g,S,E,M);g.transmission>0?r.unshift(y):g.transparent===!0?o.unshift(y):t.unshift(y)}function p(_,x){t.length>1&&t.sort(_||JS),r.length>1&&r.sort(x||og),o.length>1&&o.sort(x||og)}function m(){for(let _=e,x=s.length;_<x;_++){const g=s[_];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:r,transparent:o,init:l,push:h,unshift:f,finish:m,sort:p}}function ZS(){let s=new WeakMap;function e(r,o){const l=s.get(r);let u;return l===void 0?(u=new ag,s.set(r,[u])):o>=l.length?(u=new ag,l.push(u)):u=l[o],u}function t(){s=new WeakMap}return{get:e,dispose:t}}function QS(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new G,color:new at};break;case"SpotLight":t={position:new G,direction:new G,color:new at,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new at,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new at,groundColor:new at};break;case"RectAreaLight":t={color:new at,position:new G,halfWidth:new G,halfHeight:new G};break}return s[e.id]=t,t}}}function ew(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let tw=0;function nw(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function iw(s){const e=new QS,t=ew(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)r.probe.push(new G);const o=new G,l=new Xt,u=new Xt;function h(p){let m=0,_=0,x=0;for(let b=0;b<9;b++)r.probe[b].set(0,0,0);let g=0,S=0,E=0,M=0,y=0,R=0,N=0,w=0,B=0,D=0,I=0;p.sort(nw);for(let b=0,A=p.length;b<A;b++){const z=p[b],J=z.color,K=z.intensity,le=z.distance,me=z.shadow&&z.shadow.map?z.shadow.map.texture:null;if(z.isAmbientLight)m+=J.r*K,_+=J.g*K,x+=J.b*K;else if(z.isLightProbe){for(let ae=0;ae<9;ae++)r.probe[ae].addScaledVector(z.sh.coefficients[ae],K);I++}else if(z.isDirectionalLight){const ae=e.get(z);if(ae.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){const fe=z.shadow,H=t.get(z);H.shadowIntensity=fe.intensity,H.shadowBias=fe.bias,H.shadowNormalBias=fe.normalBias,H.shadowRadius=fe.radius,H.shadowMapSize=fe.mapSize,r.directionalShadow[g]=H,r.directionalShadowMap[g]=me,r.directionalShadowMatrix[g]=z.shadow.matrix,R++}r.directional[g]=ae,g++}else if(z.isSpotLight){const ae=e.get(z);ae.position.setFromMatrixPosition(z.matrixWorld),ae.color.copy(J).multiplyScalar(K),ae.distance=le,ae.coneCos=Math.cos(z.angle),ae.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),ae.decay=z.decay,r.spot[E]=ae;const fe=z.shadow;if(z.map&&(r.spotLightMap[B]=z.map,B++,fe.updateMatrices(z),z.castShadow&&D++),r.spotLightMatrix[E]=fe.matrix,z.castShadow){const H=t.get(z);H.shadowIntensity=fe.intensity,H.shadowBias=fe.bias,H.shadowNormalBias=fe.normalBias,H.shadowRadius=fe.radius,H.shadowMapSize=fe.mapSize,r.spotShadow[E]=H,r.spotShadowMap[E]=me,w++}E++}else if(z.isRectAreaLight){const ae=e.get(z);ae.color.copy(J).multiplyScalar(K),ae.halfWidth.set(z.width*.5,0,0),ae.halfHeight.set(0,z.height*.5,0),r.rectArea[M]=ae,M++}else if(z.isPointLight){const ae=e.get(z);if(ae.color.copy(z.color).multiplyScalar(z.intensity),ae.distance=z.distance,ae.decay=z.decay,z.castShadow){const fe=z.shadow,H=t.get(z);H.shadowIntensity=fe.intensity,H.shadowBias=fe.bias,H.shadowNormalBias=fe.normalBias,H.shadowRadius=fe.radius,H.shadowMapSize=fe.mapSize,H.shadowCameraNear=fe.camera.near,H.shadowCameraFar=fe.camera.far,r.pointShadow[S]=H,r.pointShadowMap[S]=me,r.pointShadowMatrix[S]=z.shadow.matrix,N++}r.point[S]=ae,S++}else if(z.isHemisphereLight){const ae=e.get(z);ae.skyColor.copy(z.color).multiplyScalar(K),ae.groundColor.copy(z.groundColor).multiplyScalar(K),r.hemi[y]=ae,y++}}M>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Ue.LTC_FLOAT_1,r.rectAreaLTC2=Ue.LTC_FLOAT_2):(r.rectAreaLTC1=Ue.LTC_HALF_1,r.rectAreaLTC2=Ue.LTC_HALF_2)),r.ambient[0]=m,r.ambient[1]=_,r.ambient[2]=x;const F=r.hash;(F.directionalLength!==g||F.pointLength!==S||F.spotLength!==E||F.rectAreaLength!==M||F.hemiLength!==y||F.numDirectionalShadows!==R||F.numPointShadows!==N||F.numSpotShadows!==w||F.numSpotMaps!==B||F.numLightProbes!==I)&&(r.directional.length=g,r.spot.length=E,r.rectArea.length=M,r.point.length=S,r.hemi.length=y,r.directionalShadow.length=R,r.directionalShadowMap.length=R,r.pointShadow.length=N,r.pointShadowMap.length=N,r.spotShadow.length=w,r.spotShadowMap.length=w,r.directionalShadowMatrix.length=R,r.pointShadowMatrix.length=N,r.spotLightMatrix.length=w+B-D,r.spotLightMap.length=B,r.numSpotLightShadowsWithMaps=D,r.numLightProbes=I,F.directionalLength=g,F.pointLength=S,F.spotLength=E,F.rectAreaLength=M,F.hemiLength=y,F.numDirectionalShadows=R,F.numPointShadows=N,F.numSpotShadows=w,F.numSpotMaps=B,F.numLightProbes=I,r.version=tw++)}function f(p,m){let _=0,x=0,g=0,S=0,E=0;const M=m.matrixWorldInverse;for(let y=0,R=p.length;y<R;y++){const N=p[y];if(N.isDirectionalLight){const w=r.directional[_];w.direction.setFromMatrixPosition(N.matrixWorld),o.setFromMatrixPosition(N.target.matrixWorld),w.direction.sub(o),w.direction.transformDirection(M),_++}else if(N.isSpotLight){const w=r.spot[g];w.position.setFromMatrixPosition(N.matrixWorld),w.position.applyMatrix4(M),w.direction.setFromMatrixPosition(N.matrixWorld),o.setFromMatrixPosition(N.target.matrixWorld),w.direction.sub(o),w.direction.transformDirection(M),g++}else if(N.isRectAreaLight){const w=r.rectArea[S];w.position.setFromMatrixPosition(N.matrixWorld),w.position.applyMatrix4(M),u.identity(),l.copy(N.matrixWorld),l.premultiply(M),u.extractRotation(l),w.halfWidth.set(N.width*.5,0,0),w.halfHeight.set(0,N.height*.5,0),w.halfWidth.applyMatrix4(u),w.halfHeight.applyMatrix4(u),S++}else if(N.isPointLight){const w=r.point[x];w.position.setFromMatrixPosition(N.matrixWorld),w.position.applyMatrix4(M),x++}else if(N.isHemisphereLight){const w=r.hemi[E];w.direction.setFromMatrixPosition(N.matrixWorld),w.direction.transformDirection(M),E++}}}return{setup:h,setupView:f,state:r}}function lg(s){const e=new iw(s),t=[],r=[];function o(m){p.camera=m,t.length=0,r.length=0}function l(m){t.push(m)}function u(m){r.push(m)}function h(){e.setup(t)}function f(m){e.setupView(t,m)}const p={lightsArray:t,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:o,state:p,setupLights:h,setupLightsView:f,pushLight:l,pushShadow:u}}function rw(s){let e=new WeakMap;function t(o,l=0){const u=e.get(o);let h;return u===void 0?(h=new lg(s),e.set(o,[h])):l>=u.length?(h=new lg(s),u.push(h)):h=u[l],h}function r(){e=new WeakMap}return{get:t,dispose:r}}class sw extends xo{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=B_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class ow extends xo{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const aw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lw=`uniform sampler2D shadow_pass;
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
}`;function cw(s,e,t){let r=new Ed;const o=new Ve,l=new Ve,u=new kt,h=new sw({depthPacking:G_}),f=new ow,p={},m=t.maxTextureSize,_={[Gr]:qn,[qn]:Gr,[Xn]:Xn},x=new Hr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ve},radius:{value:4}},vertexShader:aw,fragmentShader:lw}),g=x.clone();g.defines.HORIZONTAL_PASS=1;const S=new Rn;S.setAttribute("position",new Ai(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const E=new ge(S,x),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Eg;let y=this.type;this.render=function(D,I,F){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||D.length===0)return;const b=s.getRenderTarget(),A=s.getActiveCubeFace(),z=s.getActiveMipmapLevel(),J=s.state;J.setBlending(zr),J.buffers.color.setClear(1,1,1,1),J.buffers.depth.setTest(!0),J.setScissorTest(!1);const K=y!==Qi&&this.type===Qi,le=y===Qi&&this.type!==Qi;for(let me=0,ae=D.length;me<ae;me++){const fe=D[me],H=fe.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",fe,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;o.copy(H.mapSize);const de=H.getFrameExtents();if(o.multiply(de),l.copy(H.mapSize),(o.x>m||o.y>m)&&(o.x>m&&(l.x=Math.floor(m/de.x),o.x=l.x*de.x,H.mapSize.x=l.x),o.y>m&&(l.y=Math.floor(m/de.y),o.y=l.y*de.y,H.mapSize.y=l.y)),H.map===null||K===!0||le===!0){const k=this.type!==Qi?{minFilter:Ti,magFilter:Ti}:{};H.map!==null&&H.map.dispose(),H.map=new ys(o.x,o.y,k),H.map.texture.name=fe.name+".shadowMap",H.camera.updateProjectionMatrix()}s.setRenderTarget(H.map),s.clear();const ce=H.getViewportCount();for(let k=0;k<ce;k++){const ie=H.getViewport(k);u.set(l.x*ie.x,l.y*ie.y,l.x*ie.z,l.y*ie.w),J.viewport(u),H.updateMatrices(fe,k),r=H.getFrustum(),w(I,F,H.camera,fe,this.type)}H.isPointLightShadow!==!0&&this.type===Qi&&R(H,F),H.needsUpdate=!1}y=this.type,M.needsUpdate=!1,s.setRenderTarget(b,A,z)};function R(D,I){const F=e.update(E);x.defines.VSM_SAMPLES!==D.blurSamples&&(x.defines.VSM_SAMPLES=D.blurSamples,g.defines.VSM_SAMPLES=D.blurSamples,x.needsUpdate=!0,g.needsUpdate=!0),D.mapPass===null&&(D.mapPass=new ys(o.x,o.y)),x.uniforms.shadow_pass.value=D.map.texture,x.uniforms.resolution.value=D.mapSize,x.uniforms.radius.value=D.radius,s.setRenderTarget(D.mapPass),s.clear(),s.renderBufferDirect(I,null,F,x,E,null),g.uniforms.shadow_pass.value=D.mapPass.texture,g.uniforms.resolution.value=D.mapSize,g.uniforms.radius.value=D.radius,s.setRenderTarget(D.map),s.clear(),s.renderBufferDirect(I,null,F,g,E,null)}function N(D,I,F,b){let A=null;const z=F.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(z!==void 0)A=z;else if(A=F.isPointLight===!0?f:h,s.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){const J=A.uuid,K=I.uuid;let le=p[J];le===void 0&&(le={},p[J]=le);let me=le[K];me===void 0&&(me=A.clone(),le[K]=me,I.addEventListener("dispose",B)),A=me}if(A.visible=I.visible,A.wireframe=I.wireframe,b===Qi?A.side=I.shadowSide!==null?I.shadowSide:I.side:A.side=I.shadowSide!==null?I.shadowSide:_[I.side],A.alphaMap=I.alphaMap,A.alphaTest=I.alphaTest,A.map=I.map,A.clipShadows=I.clipShadows,A.clippingPlanes=I.clippingPlanes,A.clipIntersection=I.clipIntersection,A.displacementMap=I.displacementMap,A.displacementScale=I.displacementScale,A.displacementBias=I.displacementBias,A.wireframeLinewidth=I.wireframeLinewidth,A.linewidth=I.linewidth,F.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const J=s.properties.get(A);J.light=F}return A}function w(D,I,F,b,A){if(D.visible===!1)return;if(D.layers.test(I.layers)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&A===Qi)&&(!D.frustumCulled||r.intersectsObject(D))){D.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,D.matrixWorld);const K=e.update(D),le=D.material;if(Array.isArray(le)){const me=K.groups;for(let ae=0,fe=me.length;ae<fe;ae++){const H=me[ae],de=le[H.materialIndex];if(de&&de.visible){const ce=N(D,de,b,A);D.onBeforeShadow(s,D,I,F,K,ce,H),s.renderBufferDirect(F,null,K,ce,D,H),D.onAfterShadow(s,D,I,F,K,ce,H)}}}else if(le.visible){const me=N(D,le,b,A);D.onBeforeShadow(s,D,I,F,K,me,null),s.renderBufferDirect(F,null,K,me,D,null),D.onAfterShadow(s,D,I,F,K,me,null)}}const J=D.children;for(let K=0,le=J.length;K<le;K++)w(J[K],I,F,b,A)}function B(D){D.target.removeEventListener("dispose",B);for(const F in p){const b=p[F],A=D.target.uuid;A in b&&(b[A].dispose(),delete b[A])}}}const uw={[Ph]:Lh,[Nh]:Uh,[Dh]:Fh,[uo]:Ih,[Lh]:Ph,[Uh]:Nh,[Fh]:Dh,[Ih]:uo};function hw(s,e){function t(){let q=!1;const Ie=new kt;let he=null;const _e=new kt(0,0,0,0);return{setMask:function(Oe){he!==Oe&&!q&&(s.colorMask(Oe,Oe,Oe,Oe),he=Oe)},setLocked:function(Oe){q=Oe},setClear:function(Oe,Fe,pt,Vt,tn){tn===!0&&(Oe*=Vt,Fe*=Vt,pt*=Vt),Ie.set(Oe,Fe,pt,Vt),_e.equals(Ie)===!1&&(s.clearColor(Oe,Fe,pt,Vt),_e.copy(Ie))},reset:function(){q=!1,he=null,_e.set(-1,0,0,0)}}}function r(){let q=!1,Ie=!1,he=null,_e=null,Oe=null;return{setReversed:function(Fe){if(Ie!==Fe){const pt=e.get("EXT_clip_control");Ie?pt.clipControlEXT(pt.LOWER_LEFT_EXT,pt.ZERO_TO_ONE_EXT):pt.clipControlEXT(pt.LOWER_LEFT_EXT,pt.NEGATIVE_ONE_TO_ONE_EXT);const Vt=Oe;Oe=null,this.setClear(Vt)}Ie=Fe},getReversed:function(){return Ie},setTest:function(Fe){Fe?Z(s.DEPTH_TEST):ue(s.DEPTH_TEST)},setMask:function(Fe){he!==Fe&&!q&&(s.depthMask(Fe),he=Fe)},setFunc:function(Fe){if(Ie&&(Fe=uw[Fe]),_e!==Fe){switch(Fe){case Ph:s.depthFunc(s.NEVER);break;case Lh:s.depthFunc(s.ALWAYS);break;case Nh:s.depthFunc(s.LESS);break;case uo:s.depthFunc(s.LEQUAL);break;case Dh:s.depthFunc(s.EQUAL);break;case Ih:s.depthFunc(s.GEQUAL);break;case Uh:s.depthFunc(s.GREATER);break;case Fh:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}_e=Fe}},setLocked:function(Fe){q=Fe},setClear:function(Fe){Oe!==Fe&&(Ie&&(Fe=1-Fe),s.clearDepth(Fe),Oe=Fe)},reset:function(){q=!1,he=null,_e=null,Oe=null,Ie=!1}}}function o(){let q=!1,Ie=null,he=null,_e=null,Oe=null,Fe=null,pt=null,Vt=null,tn=null;return{setTest:function(Et){q||(Et?Z(s.STENCIL_TEST):ue(s.STENCIL_TEST))},setMask:function(Et){Ie!==Et&&!q&&(s.stencilMask(Et),Ie=Et)},setFunc:function(Et,On,bn){(he!==Et||_e!==On||Oe!==bn)&&(s.stencilFunc(Et,On,bn),he=Et,_e=On,Oe=bn)},setOp:function(Et,On,bn){(Fe!==Et||pt!==On||Vt!==bn)&&(s.stencilOp(Et,On,bn),Fe=Et,pt=On,Vt=bn)},setLocked:function(Et){q=Et},setClear:function(Et){tn!==Et&&(s.clearStencil(Et),tn=Et)},reset:function(){q=!1,Ie=null,he=null,_e=null,Oe=null,Fe=null,pt=null,Vt=null,tn=null}}}const l=new t,u=new r,h=new o,f=new WeakMap,p=new WeakMap;let m={},_={},x=new WeakMap,g=[],S=null,E=!1,M=null,y=null,R=null,N=null,w=null,B=null,D=null,I=new at(0,0,0),F=0,b=!1,A=null,z=null,J=null,K=null,le=null;const me=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let ae=!1,fe=0;const H=s.getParameter(s.VERSION);H.indexOf("WebGL")!==-1?(fe=parseFloat(/^WebGL (\d)/.exec(H)[1]),ae=fe>=1):H.indexOf("OpenGL ES")!==-1&&(fe=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),ae=fe>=2);let de=null,ce={};const k=s.getParameter(s.SCISSOR_BOX),ie=s.getParameter(s.VIEWPORT),De=new kt().fromArray(k),ee=new kt().fromArray(ie);function pe(q,Ie,he,_e){const Oe=new Uint8Array(4),Fe=s.createTexture();s.bindTexture(q,Fe),s.texParameteri(q,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(q,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let pt=0;pt<he;pt++)q===s.TEXTURE_3D||q===s.TEXTURE_2D_ARRAY?s.texImage3D(Ie,0,s.RGBA,1,1,_e,0,s.RGBA,s.UNSIGNED_BYTE,Oe):s.texImage2D(Ie+pt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Oe);return Fe}const j={};j[s.TEXTURE_2D]=pe(s.TEXTURE_2D,s.TEXTURE_2D,1),j[s.TEXTURE_CUBE_MAP]=pe(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[s.TEXTURE_2D_ARRAY]=pe(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),j[s.TEXTURE_3D]=pe(s.TEXTURE_3D,s.TEXTURE_3D,1,1),l.setClear(0,0,0,1),u.setClear(1),h.setClear(0),Z(s.DEPTH_TEST),u.setFunc(uo),vt(!1),mt(dm),Z(s.CULL_FACE),W(zr);function Z(q){m[q]!==!0&&(s.enable(q),m[q]=!0)}function ue(q){m[q]!==!1&&(s.disable(q),m[q]=!1)}function xe(q,Ie){return _[q]!==Ie?(s.bindFramebuffer(q,Ie),_[q]=Ie,q===s.DRAW_FRAMEBUFFER&&(_[s.FRAMEBUFFER]=Ie),q===s.FRAMEBUFFER&&(_[s.DRAW_FRAMEBUFFER]=Ie),!0):!1}function Ne(q,Ie){let he=g,_e=!1;if(q){he=x.get(Ie),he===void 0&&(he=[],x.set(Ie,he));const Oe=q.textures;if(he.length!==Oe.length||he[0]!==s.COLOR_ATTACHMENT0){for(let Fe=0,pt=Oe.length;Fe<pt;Fe++)he[Fe]=s.COLOR_ATTACHMENT0+Fe;he.length=Oe.length,_e=!0}}else he[0]!==s.BACK&&(he[0]=s.BACK,_e=!0);_e&&s.drawBuffers(he)}function ot(q){return S!==q?(s.useProgram(q),S=q,!0):!1}const ze={[ps]:s.FUNC_ADD,[p_]:s.FUNC_SUBTRACT,[m_]:s.FUNC_REVERSE_SUBTRACT};ze[g_]=s.MIN,ze[v_]=s.MAX;const Ze={[__]:s.ZERO,[y_]:s.ONE,[x_]:s.SRC_COLOR,[Rh]:s.SRC_ALPHA,[A_]:s.SRC_ALPHA_SATURATE,[E_]:s.DST_COLOR,[S_]:s.DST_ALPHA,[M_]:s.ONE_MINUS_SRC_COLOR,[bh]:s.ONE_MINUS_SRC_ALPHA,[T_]:s.ONE_MINUS_DST_COLOR,[w_]:s.ONE_MINUS_DST_ALPHA,[C_]:s.CONSTANT_COLOR,[R_]:s.ONE_MINUS_CONSTANT_COLOR,[b_]:s.CONSTANT_ALPHA,[P_]:s.ONE_MINUS_CONSTANT_ALPHA};function W(q,Ie,he,_e,Oe,Fe,pt,Vt,tn,Et){if(q===zr){E===!0&&(ue(s.BLEND),E=!1);return}if(E===!1&&(Z(s.BLEND),E=!0),q!==f_){if(q!==M||Et!==b){if((y!==ps||w!==ps)&&(s.blendEquation(s.FUNC_ADD),y=ps,w=ps),Et)switch(q){case ao:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case In:s.blendFunc(s.ONE,s.ONE);break;case fm:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case pm:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}else switch(q){case ao:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case In:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case fm:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case pm:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}R=null,N=null,B=null,D=null,I.set(0,0,0),F=0,M=q,b=Et}return}Oe=Oe||Ie,Fe=Fe||he,pt=pt||_e,(Ie!==y||Oe!==w)&&(s.blendEquationSeparate(ze[Ie],ze[Oe]),y=Ie,w=Oe),(he!==R||_e!==N||Fe!==B||pt!==D)&&(s.blendFuncSeparate(Ze[he],Ze[_e],Ze[Fe],Ze[pt]),R=he,N=_e,B=Fe,D=pt),(Vt.equals(I)===!1||tn!==F)&&(s.blendColor(Vt.r,Vt.g,Vt.b,tn),I.copy(Vt),F=tn),M=q,b=!1}function It(q,Ie){q.side===Xn?ue(s.CULL_FACE):Z(s.CULL_FACE);let he=q.side===qn;Ie&&(he=!he),vt(he),q.blending===ao&&q.transparent===!1?W(zr):W(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),u.setFunc(q.depthFunc),u.setTest(q.depthTest),u.setMask(q.depthWrite),l.setMask(q.colorWrite);const _e=q.stencilWrite;h.setTest(_e),_e&&(h.setMask(q.stencilWriteMask),h.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),h.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),Ct(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?Z(s.SAMPLE_ALPHA_TO_COVERAGE):ue(s.SAMPLE_ALPHA_TO_COVERAGE)}function vt(q){A!==q&&(q?s.frontFace(s.CW):s.frontFace(s.CCW),A=q)}function mt(q){q!==h_?(Z(s.CULL_FACE),q!==z&&(q===dm?s.cullFace(s.BACK):q===d_?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ue(s.CULL_FACE),z=q}function et(q){q!==J&&(ae&&s.lineWidth(q),J=q)}function Ct(q,Ie,he){q?(Z(s.POLYGON_OFFSET_FILL),(K!==Ie||le!==he)&&(s.polygonOffset(Ie,he),K=Ie,le=he)):ue(s.POLYGON_OFFSET_FILL)}function Qe(q){q?Z(s.SCISSOR_TEST):ue(s.SCISSOR_TEST)}function U(q){q===void 0&&(q=s.TEXTURE0+me-1),de!==q&&(s.activeTexture(q),de=q)}function C(q,Ie,he){he===void 0&&(de===null?he=s.TEXTURE0+me-1:he=de);let _e=ce[he];_e===void 0&&(_e={type:void 0,texture:void 0},ce[he]=_e),(_e.type!==q||_e.texture!==Ie)&&(de!==he&&(s.activeTexture(he),de=he),s.bindTexture(q,Ie||j[q]),_e.type=q,_e.texture=Ie)}function te(){const q=ce[de];q!==void 0&&q.type!==void 0&&(s.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function ye(){try{s.compressedTexImage2D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Se(){try{s.compressedTexImage3D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ve(){try{s.texSubImage2D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function je(){try{s.texSubImage3D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Ee(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Le(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function nt(){try{s.texStorage2D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Ae(){try{s.texStorage3D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Be(){try{s.texImage2D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function tt(){try{s.texImage3D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function lt(q){De.equals(q)===!1&&(s.scissor(q.x,q.y,q.z,q.w),De.copy(q))}function He(q){ee.equals(q)===!1&&(s.viewport(q.x,q.y,q.z,q.w),ee.copy(q))}function xt(q,Ie){let he=p.get(Ie);he===void 0&&(he=new WeakMap,p.set(Ie,he));let _e=he.get(q);_e===void 0&&(_e=s.getUniformBlockIndex(Ie,q.name),he.set(q,_e))}function ft(q,Ie){const _e=p.get(Ie).get(q);f.get(Ie)!==_e&&(s.uniformBlockBinding(Ie,_e,q.__bindingPointIndex),f.set(Ie,_e))}function Nt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),u.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),m={},de=null,ce={},_={},x=new WeakMap,g=[],S=null,E=!1,M=null,y=null,R=null,N=null,w=null,B=null,D=null,I=new at(0,0,0),F=0,b=!1,A=null,z=null,J=null,K=null,le=null,De.set(0,0,s.canvas.width,s.canvas.height),ee.set(0,0,s.canvas.width,s.canvas.height),l.reset(),u.reset(),h.reset()}return{buffers:{color:l,depth:u,stencil:h},enable:Z,disable:ue,bindFramebuffer:xe,drawBuffers:Ne,useProgram:ot,setBlending:W,setMaterial:It,setFlipSided:vt,setCullFace:mt,setLineWidth:et,setPolygonOffset:Ct,setScissorTest:Qe,activeTexture:U,bindTexture:C,unbindTexture:te,compressedTexImage2D:ye,compressedTexImage3D:Se,texImage2D:Be,texImage3D:tt,updateUBOMapping:xt,uniformBlockBinding:ft,texStorage2D:nt,texStorage3D:Ae,texSubImage2D:ve,texSubImage3D:je,compressedTexSubImage2D:Ee,compressedTexSubImage3D:Le,scissor:lt,viewport:He,reset:Nt}}function cg(s,e,t,r){const o=dw(r);switch(t){case Ng:return s*e;case Ig:return s*e;case Ug:return s*e*2;case Fg:return s*e/o.components*o.byteLength;case xd:return s*e/o.components*o.byteLength;case Og:return s*e*2/o.components*o.byteLength;case Md:return s*e*2/o.components*o.byteLength;case Dg:return s*e*3/o.components*o.byteLength;case Ei:return s*e*4/o.components*o.byteLength;case Sd:return s*e*4/o.components*o.byteLength;case $l:case Kl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Jl:case Zl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Hh:case Wh:return Math.max(s,16)*Math.max(e,8)/4;case Gh:case Vh:return Math.max(s,8)*Math.max(e,8)/2;case jh:case Xh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case qh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Yh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case $h:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Kh:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Jh:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Zh:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Qh:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case ed:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case td:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case nd:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case id:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case rd:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case sd:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case od:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case ad:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Ql:case ld:case cd:return Math.ceil(s/4)*Math.ceil(e/4)*16;case kg:case ud:return Math.ceil(s/4)*Math.ceil(e/4)*8;case hd:case dd:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function dw(s){switch(s){case ar:case bg:return{byteLength:1,components:1};case pa:case Pg:case ga:return{byteLength:2,components:1};case _d:case yd:return{byteLength:2,components:4};case _s:case vd:case ir:return{byteLength:4,components:1};case Lg:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function fw(s,e,t,r,o,l,u){const h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new Ve,m=new WeakMap;let _;const x=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function S(U,C){return g?new OffscreenCanvas(U,C):ic("canvas")}function E(U,C,te){let ye=1;const Se=Qe(U);if((Se.width>te||Se.height>te)&&(ye=te/Math.max(Se.width,Se.height)),ye<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const ve=Math.floor(ye*Se.width),je=Math.floor(ye*Se.height);_===void 0&&(_=S(ve,je));const Ee=C?S(ve,je):_;return Ee.width=ve,Ee.height=je,Ee.getContext("2d").drawImage(U,0,0,ve,je),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Se.width+"x"+Se.height+") to ("+ve+"x"+je+")."),Ee}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Se.width+"x"+Se.height+")."),U;return U}function M(U){return U.generateMipmaps}function y(U){s.generateMipmap(U)}function R(U){return U.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?s.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function N(U,C,te,ye,Se=!1){if(U!==null){if(s[U]!==void 0)return s[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let ve=C;if(C===s.RED&&(te===s.FLOAT&&(ve=s.R32F),te===s.HALF_FLOAT&&(ve=s.R16F),te===s.UNSIGNED_BYTE&&(ve=s.R8)),C===s.RED_INTEGER&&(te===s.UNSIGNED_BYTE&&(ve=s.R8UI),te===s.UNSIGNED_SHORT&&(ve=s.R16UI),te===s.UNSIGNED_INT&&(ve=s.R32UI),te===s.BYTE&&(ve=s.R8I),te===s.SHORT&&(ve=s.R16I),te===s.INT&&(ve=s.R32I)),C===s.RG&&(te===s.FLOAT&&(ve=s.RG32F),te===s.HALF_FLOAT&&(ve=s.RG16F),te===s.UNSIGNED_BYTE&&(ve=s.RG8)),C===s.RG_INTEGER&&(te===s.UNSIGNED_BYTE&&(ve=s.RG8UI),te===s.UNSIGNED_SHORT&&(ve=s.RG16UI),te===s.UNSIGNED_INT&&(ve=s.RG32UI),te===s.BYTE&&(ve=s.RG8I),te===s.SHORT&&(ve=s.RG16I),te===s.INT&&(ve=s.RG32I)),C===s.RGB_INTEGER&&(te===s.UNSIGNED_BYTE&&(ve=s.RGB8UI),te===s.UNSIGNED_SHORT&&(ve=s.RGB16UI),te===s.UNSIGNED_INT&&(ve=s.RGB32UI),te===s.BYTE&&(ve=s.RGB8I),te===s.SHORT&&(ve=s.RGB16I),te===s.INT&&(ve=s.RGB32I)),C===s.RGBA_INTEGER&&(te===s.UNSIGNED_BYTE&&(ve=s.RGBA8UI),te===s.UNSIGNED_SHORT&&(ve=s.RGBA16UI),te===s.UNSIGNED_INT&&(ve=s.RGBA32UI),te===s.BYTE&&(ve=s.RGBA8I),te===s.SHORT&&(ve=s.RGBA16I),te===s.INT&&(ve=s.RGBA32I)),C===s.RGB&&te===s.UNSIGNED_INT_5_9_9_9_REV&&(ve=s.RGB9_E5),C===s.RGBA){const je=Se?ac:At.getTransfer(ye);te===s.FLOAT&&(ve=s.RGBA32F),te===s.HALF_FLOAT&&(ve=s.RGBA16F),te===s.UNSIGNED_BYTE&&(ve=je===Ot?s.SRGB8_ALPHA8:s.RGBA8),te===s.UNSIGNED_SHORT_4_4_4_4&&(ve=s.RGBA4),te===s.UNSIGNED_SHORT_5_5_5_1&&(ve=s.RGB5_A1)}return(ve===s.R16F||ve===s.R32F||ve===s.RG16F||ve===s.RG32F||ve===s.RGBA16F||ve===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ve}function w(U,C){let te;return U?C===null||C===_s||C===po?te=s.DEPTH24_STENCIL8:C===ir?te=s.DEPTH32F_STENCIL8:C===pa&&(te=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===_s||C===po?te=s.DEPTH_COMPONENT24:C===ir?te=s.DEPTH_COMPONENT32F:C===pa&&(te=s.DEPTH_COMPONENT16),te}function B(U,C){return M(U)===!0||U.isFramebufferTexture&&U.minFilter!==Ti&&U.minFilter!==Ii?Math.log2(Math.max(C.width,C.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?C.mipmaps.length:1}function D(U){const C=U.target;C.removeEventListener("dispose",D),F(C),C.isVideoTexture&&m.delete(C)}function I(U){const C=U.target;C.removeEventListener("dispose",I),A(C)}function F(U){const C=r.get(U);if(C.__webglInit===void 0)return;const te=U.source,ye=x.get(te);if(ye){const Se=ye[C.__cacheKey];Se.usedTimes--,Se.usedTimes===0&&b(U),Object.keys(ye).length===0&&x.delete(te)}r.remove(U)}function b(U){const C=r.get(U);s.deleteTexture(C.__webglTexture);const te=U.source,ye=x.get(te);delete ye[C.__cacheKey],u.memory.textures--}function A(U){const C=r.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),r.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let ye=0;ye<6;ye++){if(Array.isArray(C.__webglFramebuffer[ye]))for(let Se=0;Se<C.__webglFramebuffer[ye].length;Se++)s.deleteFramebuffer(C.__webglFramebuffer[ye][Se]);else s.deleteFramebuffer(C.__webglFramebuffer[ye]);C.__webglDepthbuffer&&s.deleteRenderbuffer(C.__webglDepthbuffer[ye])}else{if(Array.isArray(C.__webglFramebuffer))for(let ye=0;ye<C.__webglFramebuffer.length;ye++)s.deleteFramebuffer(C.__webglFramebuffer[ye]);else s.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&s.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&s.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let ye=0;ye<C.__webglColorRenderbuffer.length;ye++)C.__webglColorRenderbuffer[ye]&&s.deleteRenderbuffer(C.__webglColorRenderbuffer[ye]);C.__webglDepthRenderbuffer&&s.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const te=U.textures;for(let ye=0,Se=te.length;ye<Se;ye++){const ve=r.get(te[ye]);ve.__webglTexture&&(s.deleteTexture(ve.__webglTexture),u.memory.textures--),r.remove(te[ye])}r.remove(U)}let z=0;function J(){z=0}function K(){const U=z;return U>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+o.maxTextures),z+=1,U}function le(U){const C=[];return C.push(U.wrapS),C.push(U.wrapT),C.push(U.wrapR||0),C.push(U.magFilter),C.push(U.minFilter),C.push(U.anisotropy),C.push(U.internalFormat),C.push(U.format),C.push(U.type),C.push(U.generateMipmaps),C.push(U.premultiplyAlpha),C.push(U.flipY),C.push(U.unpackAlignment),C.push(U.colorSpace),C.join()}function me(U,C){const te=r.get(U);if(U.isVideoTexture&&et(U),U.isRenderTargetTexture===!1&&U.version>0&&te.__version!==U.version){const ye=U.image;if(ye===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ye.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ee(te,U,C);return}}t.bindTexture(s.TEXTURE_2D,te.__webglTexture,s.TEXTURE0+C)}function ae(U,C){const te=r.get(U);if(U.version>0&&te.__version!==U.version){ee(te,U,C);return}t.bindTexture(s.TEXTURE_2D_ARRAY,te.__webglTexture,s.TEXTURE0+C)}function fe(U,C){const te=r.get(U);if(U.version>0&&te.__version!==U.version){ee(te,U,C);return}t.bindTexture(s.TEXTURE_3D,te.__webglTexture,s.TEXTURE0+C)}function H(U,C){const te=r.get(U);if(U.version>0&&te.__version!==U.version){pe(te,U,C);return}t.bindTexture(s.TEXTURE_CUBE_MAP,te.__webglTexture,s.TEXTURE0+C)}const de={[zh]:s.REPEAT,[gs]:s.CLAMP_TO_EDGE,[Bh]:s.MIRRORED_REPEAT},ce={[Ti]:s.NEAREST,[z_]:s.NEAREST_MIPMAP_NEAREST,[Tl]:s.NEAREST_MIPMAP_LINEAR,[Ii]:s.LINEAR,[Yu]:s.LINEAR_MIPMAP_NEAREST,[vs]:s.LINEAR_MIPMAP_LINEAR},k={[V_]:s.NEVER,[$_]:s.ALWAYS,[W_]:s.LESS,[Bg]:s.LEQUAL,[j_]:s.EQUAL,[Y_]:s.GEQUAL,[X_]:s.GREATER,[q_]:s.NOTEQUAL};function ie(U,C){if(C.type===ir&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===Ii||C.magFilter===Yu||C.magFilter===Tl||C.magFilter===vs||C.minFilter===Ii||C.minFilter===Yu||C.minFilter===Tl||C.minFilter===vs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(U,s.TEXTURE_WRAP_S,de[C.wrapS]),s.texParameteri(U,s.TEXTURE_WRAP_T,de[C.wrapT]),(U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY)&&s.texParameteri(U,s.TEXTURE_WRAP_R,de[C.wrapR]),s.texParameteri(U,s.TEXTURE_MAG_FILTER,ce[C.magFilter]),s.texParameteri(U,s.TEXTURE_MIN_FILTER,ce[C.minFilter]),C.compareFunction&&(s.texParameteri(U,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(U,s.TEXTURE_COMPARE_FUNC,k[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Ti||C.minFilter!==Tl&&C.minFilter!==vs||C.type===ir&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||r.get(C).__currentAnisotropy){const te=e.get("EXT_texture_filter_anisotropic");s.texParameterf(U,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,o.getMaxAnisotropy())),r.get(C).__currentAnisotropy=C.anisotropy}}}function De(U,C){let te=!1;U.__webglInit===void 0&&(U.__webglInit=!0,C.addEventListener("dispose",D));const ye=C.source;let Se=x.get(ye);Se===void 0&&(Se={},x.set(ye,Se));const ve=le(C);if(ve!==U.__cacheKey){Se[ve]===void 0&&(Se[ve]={texture:s.createTexture(),usedTimes:0},u.memory.textures++,te=!0),Se[ve].usedTimes++;const je=Se[U.__cacheKey];je!==void 0&&(Se[U.__cacheKey].usedTimes--,je.usedTimes===0&&b(C)),U.__cacheKey=ve,U.__webglTexture=Se[ve].texture}return te}function ee(U,C,te){let ye=s.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(ye=s.TEXTURE_2D_ARRAY),C.isData3DTexture&&(ye=s.TEXTURE_3D);const Se=De(U,C),ve=C.source;t.bindTexture(ye,U.__webglTexture,s.TEXTURE0+te);const je=r.get(ve);if(ve.version!==je.__version||Se===!0){t.activeTexture(s.TEXTURE0+te);const Ee=At.getPrimaries(At.workingColorSpace),Le=C.colorSpace===kr?null:At.getPrimaries(C.colorSpace),nt=C.colorSpace===kr||Ee===Le?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let Ae=E(C.image,!1,o.maxTextureSize);Ae=Ct(C,Ae);const Be=l.convert(C.format,C.colorSpace),tt=l.convert(C.type);let lt=N(C.internalFormat,Be,tt,C.colorSpace,C.isVideoTexture);ie(ye,C);let He;const xt=C.mipmaps,ft=C.isVideoTexture!==!0,Nt=je.__version===void 0||Se===!0,q=ve.dataReady,Ie=B(C,Ae);if(C.isDepthTexture)lt=w(C.format===mo,C.type),Nt&&(ft?t.texStorage2D(s.TEXTURE_2D,1,lt,Ae.width,Ae.height):t.texImage2D(s.TEXTURE_2D,0,lt,Ae.width,Ae.height,0,Be,tt,null));else if(C.isDataTexture)if(xt.length>0){ft&&Nt&&t.texStorage2D(s.TEXTURE_2D,Ie,lt,xt[0].width,xt[0].height);for(let he=0,_e=xt.length;he<_e;he++)He=xt[he],ft?q&&t.texSubImage2D(s.TEXTURE_2D,he,0,0,He.width,He.height,Be,tt,He.data):t.texImage2D(s.TEXTURE_2D,he,lt,He.width,He.height,0,Be,tt,He.data);C.generateMipmaps=!1}else ft?(Nt&&t.texStorage2D(s.TEXTURE_2D,Ie,lt,Ae.width,Ae.height),q&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Ae.width,Ae.height,Be,tt,Ae.data)):t.texImage2D(s.TEXTURE_2D,0,lt,Ae.width,Ae.height,0,Be,tt,Ae.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){ft&&Nt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ie,lt,xt[0].width,xt[0].height,Ae.depth);for(let he=0,_e=xt.length;he<_e;he++)if(He=xt[he],C.format!==Ei)if(Be!==null)if(ft){if(q)if(C.layerUpdates.size>0){const Oe=cg(He.width,He.height,C.format,C.type);for(const Fe of C.layerUpdates){const pt=He.data.subarray(Fe*Oe/He.data.BYTES_PER_ELEMENT,(Fe+1)*Oe/He.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,he,0,0,Fe,He.width,He.height,1,Be,pt)}C.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,he,0,0,0,He.width,He.height,Ae.depth,Be,He.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,he,lt,He.width,He.height,Ae.depth,0,He.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ft?q&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,he,0,0,0,He.width,He.height,Ae.depth,Be,tt,He.data):t.texImage3D(s.TEXTURE_2D_ARRAY,he,lt,He.width,He.height,Ae.depth,0,Be,tt,He.data)}else{ft&&Nt&&t.texStorage2D(s.TEXTURE_2D,Ie,lt,xt[0].width,xt[0].height);for(let he=0,_e=xt.length;he<_e;he++)He=xt[he],C.format!==Ei?Be!==null?ft?q&&t.compressedTexSubImage2D(s.TEXTURE_2D,he,0,0,He.width,He.height,Be,He.data):t.compressedTexImage2D(s.TEXTURE_2D,he,lt,He.width,He.height,0,He.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ft?q&&t.texSubImage2D(s.TEXTURE_2D,he,0,0,He.width,He.height,Be,tt,He.data):t.texImage2D(s.TEXTURE_2D,he,lt,He.width,He.height,0,Be,tt,He.data)}else if(C.isDataArrayTexture)if(ft){if(Nt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ie,lt,Ae.width,Ae.height,Ae.depth),q)if(C.layerUpdates.size>0){const he=cg(Ae.width,Ae.height,C.format,C.type);for(const _e of C.layerUpdates){const Oe=Ae.data.subarray(_e*he/Ae.data.BYTES_PER_ELEMENT,(_e+1)*he/Ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,_e,Ae.width,Ae.height,1,Be,tt,Oe)}C.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Ae.width,Ae.height,Ae.depth,Be,tt,Ae.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,lt,Ae.width,Ae.height,Ae.depth,0,Be,tt,Ae.data);else if(C.isData3DTexture)ft?(Nt&&t.texStorage3D(s.TEXTURE_3D,Ie,lt,Ae.width,Ae.height,Ae.depth),q&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Ae.width,Ae.height,Ae.depth,Be,tt,Ae.data)):t.texImage3D(s.TEXTURE_3D,0,lt,Ae.width,Ae.height,Ae.depth,0,Be,tt,Ae.data);else if(C.isFramebufferTexture){if(Nt)if(ft)t.texStorage2D(s.TEXTURE_2D,Ie,lt,Ae.width,Ae.height);else{let he=Ae.width,_e=Ae.height;for(let Oe=0;Oe<Ie;Oe++)t.texImage2D(s.TEXTURE_2D,Oe,lt,he,_e,0,Be,tt,null),he>>=1,_e>>=1}}else if(xt.length>0){if(ft&&Nt){const he=Qe(xt[0]);t.texStorage2D(s.TEXTURE_2D,Ie,lt,he.width,he.height)}for(let he=0,_e=xt.length;he<_e;he++)He=xt[he],ft?q&&t.texSubImage2D(s.TEXTURE_2D,he,0,0,Be,tt,He):t.texImage2D(s.TEXTURE_2D,he,lt,Be,tt,He);C.generateMipmaps=!1}else if(ft){if(Nt){const he=Qe(Ae);t.texStorage2D(s.TEXTURE_2D,Ie,lt,he.width,he.height)}q&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Be,tt,Ae)}else t.texImage2D(s.TEXTURE_2D,0,lt,Be,tt,Ae);M(C)&&y(ye),je.__version=ve.version,C.onUpdate&&C.onUpdate(C)}U.__version=C.version}function pe(U,C,te){if(C.image.length!==6)return;const ye=De(U,C),Se=C.source;t.bindTexture(s.TEXTURE_CUBE_MAP,U.__webglTexture,s.TEXTURE0+te);const ve=r.get(Se);if(Se.version!==ve.__version||ye===!0){t.activeTexture(s.TEXTURE0+te);const je=At.getPrimaries(At.workingColorSpace),Ee=C.colorSpace===kr?null:At.getPrimaries(C.colorSpace),Le=C.colorSpace===kr||je===Ee?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);const nt=C.isCompressedTexture||C.image[0].isCompressedTexture,Ae=C.image[0]&&C.image[0].isDataTexture,Be=[];for(let _e=0;_e<6;_e++)!nt&&!Ae?Be[_e]=E(C.image[_e],!0,o.maxCubemapSize):Be[_e]=Ae?C.image[_e].image:C.image[_e],Be[_e]=Ct(C,Be[_e]);const tt=Be[0],lt=l.convert(C.format,C.colorSpace),He=l.convert(C.type),xt=N(C.internalFormat,lt,He,C.colorSpace),ft=C.isVideoTexture!==!0,Nt=ve.__version===void 0||ye===!0,q=Se.dataReady;let Ie=B(C,tt);ie(s.TEXTURE_CUBE_MAP,C);let he;if(nt){ft&&Nt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Ie,xt,tt.width,tt.height);for(let _e=0;_e<6;_e++){he=Be[_e].mipmaps;for(let Oe=0;Oe<he.length;Oe++){const Fe=he[Oe];C.format!==Ei?lt!==null?ft?q&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Oe,0,0,Fe.width,Fe.height,lt,Fe.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Oe,xt,Fe.width,Fe.height,0,Fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ft?q&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Oe,0,0,Fe.width,Fe.height,lt,He,Fe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Oe,xt,Fe.width,Fe.height,0,lt,He,Fe.data)}}}else{if(he=C.mipmaps,ft&&Nt){he.length>0&&Ie++;const _e=Qe(Be[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Ie,xt,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(Ae){ft?q&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,Be[_e].width,Be[_e].height,lt,He,Be[_e].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,xt,Be[_e].width,Be[_e].height,0,lt,He,Be[_e].data);for(let Oe=0;Oe<he.length;Oe++){const pt=he[Oe].image[_e].image;ft?q&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Oe+1,0,0,pt.width,pt.height,lt,He,pt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Oe+1,xt,pt.width,pt.height,0,lt,He,pt.data)}}else{ft?q&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,lt,He,Be[_e]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,xt,lt,He,Be[_e]);for(let Oe=0;Oe<he.length;Oe++){const Fe=he[Oe];ft?q&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Oe+1,0,0,lt,He,Fe.image[_e]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Oe+1,xt,lt,He,Fe.image[_e])}}}M(C)&&y(s.TEXTURE_CUBE_MAP),ve.__version=Se.version,C.onUpdate&&C.onUpdate(C)}U.__version=C.version}function j(U,C,te,ye,Se,ve){const je=l.convert(te.format,te.colorSpace),Ee=l.convert(te.type),Le=N(te.internalFormat,je,Ee,te.colorSpace),nt=r.get(C),Ae=r.get(te);if(Ae.__renderTarget=C,!nt.__hasExternalTextures){const Be=Math.max(1,C.width>>ve),tt=Math.max(1,C.height>>ve);Se===s.TEXTURE_3D||Se===s.TEXTURE_2D_ARRAY?t.texImage3D(Se,ve,Le,Be,tt,C.depth,0,je,Ee,null):t.texImage2D(Se,ve,Le,Be,tt,0,je,Ee,null)}t.bindFramebuffer(s.FRAMEBUFFER,U),mt(C)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ye,Se,Ae.__webglTexture,0,vt(C)):(Se===s.TEXTURE_2D||Se>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Se<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ye,Se,Ae.__webglTexture,ve),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Z(U,C,te){if(s.bindRenderbuffer(s.RENDERBUFFER,U),C.depthBuffer){const ye=C.depthTexture,Se=ye&&ye.isDepthTexture?ye.type:null,ve=w(C.stencilBuffer,Se),je=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ee=vt(C);mt(C)?h.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ee,ve,C.width,C.height):te?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ee,ve,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,ve,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,je,s.RENDERBUFFER,U)}else{const ye=C.textures;for(let Se=0;Se<ye.length;Se++){const ve=ye[Se],je=l.convert(ve.format,ve.colorSpace),Ee=l.convert(ve.type),Le=N(ve.internalFormat,je,Ee,ve.colorSpace),nt=vt(C);te&&mt(C)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,nt,Le,C.width,C.height):mt(C)?h.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,nt,Le,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,Le,C.width,C.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ue(U,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,U),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ye=r.get(C.depthTexture);ye.__renderTarget=C,(!ye.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),me(C.depthTexture,0);const Se=ye.__webglTexture,ve=vt(C);if(C.depthTexture.format===lo)mt(C)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Se,0,ve):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Se,0);else if(C.depthTexture.format===mo)mt(C)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Se,0,ve):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Se,0);else throw new Error("Unknown depthTexture format")}function xe(U){const C=r.get(U),te=U.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==U.depthTexture){const ye=U.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),ye){const Se=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,ye.removeEventListener("dispose",Se)};ye.addEventListener("dispose",Se),C.__depthDisposeCallback=Se}C.__boundDepthTexture=ye}if(U.depthTexture&&!C.__autoAllocateDepthBuffer){if(te)throw new Error("target.depthTexture not supported in Cube render targets");ue(C.__webglFramebuffer,U)}else if(te){C.__webglDepthbuffer=[];for(let ye=0;ye<6;ye++)if(t.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer[ye]),C.__webglDepthbuffer[ye]===void 0)C.__webglDepthbuffer[ye]=s.createRenderbuffer(),Z(C.__webglDepthbuffer[ye],U,!1);else{const Se=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ve=C.__webglDepthbuffer[ye];s.bindRenderbuffer(s.RENDERBUFFER,ve),s.framebufferRenderbuffer(s.FRAMEBUFFER,Se,s.RENDERBUFFER,ve)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=s.createRenderbuffer(),Z(C.__webglDepthbuffer,U,!1);else{const ye=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Se=C.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Se),s.framebufferRenderbuffer(s.FRAMEBUFFER,ye,s.RENDERBUFFER,Se)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ne(U,C,te){const ye=r.get(U);C!==void 0&&j(ye.__webglFramebuffer,U,U.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),te!==void 0&&xe(U)}function ot(U){const C=U.texture,te=r.get(U),ye=r.get(C);U.addEventListener("dispose",I);const Se=U.textures,ve=U.isWebGLCubeRenderTarget===!0,je=Se.length>1;if(je||(ye.__webglTexture===void 0&&(ye.__webglTexture=s.createTexture()),ye.__version=C.version,u.memory.textures++),ve){te.__webglFramebuffer=[];for(let Ee=0;Ee<6;Ee++)if(C.mipmaps&&C.mipmaps.length>0){te.__webglFramebuffer[Ee]=[];for(let Le=0;Le<C.mipmaps.length;Le++)te.__webglFramebuffer[Ee][Le]=s.createFramebuffer()}else te.__webglFramebuffer[Ee]=s.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){te.__webglFramebuffer=[];for(let Ee=0;Ee<C.mipmaps.length;Ee++)te.__webglFramebuffer[Ee]=s.createFramebuffer()}else te.__webglFramebuffer=s.createFramebuffer();if(je)for(let Ee=0,Le=Se.length;Ee<Le;Ee++){const nt=r.get(Se[Ee]);nt.__webglTexture===void 0&&(nt.__webglTexture=s.createTexture(),u.memory.textures++)}if(U.samples>0&&mt(U)===!1){te.__webglMultisampledFramebuffer=s.createFramebuffer(),te.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,te.__webglMultisampledFramebuffer);for(let Ee=0;Ee<Se.length;Ee++){const Le=Se[Ee];te.__webglColorRenderbuffer[Ee]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,te.__webglColorRenderbuffer[Ee]);const nt=l.convert(Le.format,Le.colorSpace),Ae=l.convert(Le.type),Be=N(Le.internalFormat,nt,Ae,Le.colorSpace,U.isXRRenderTarget===!0),tt=vt(U);s.renderbufferStorageMultisample(s.RENDERBUFFER,tt,Be,U.width,U.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ee,s.RENDERBUFFER,te.__webglColorRenderbuffer[Ee])}s.bindRenderbuffer(s.RENDERBUFFER,null),U.depthBuffer&&(te.__webglDepthRenderbuffer=s.createRenderbuffer(),Z(te.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ve){t.bindTexture(s.TEXTURE_CUBE_MAP,ye.__webglTexture),ie(s.TEXTURE_CUBE_MAP,C);for(let Ee=0;Ee<6;Ee++)if(C.mipmaps&&C.mipmaps.length>0)for(let Le=0;Le<C.mipmaps.length;Le++)j(te.__webglFramebuffer[Ee][Le],U,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Le);else j(te.__webglFramebuffer[Ee],U,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0);M(C)&&y(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(je){for(let Ee=0,Le=Se.length;Ee<Le;Ee++){const nt=Se[Ee],Ae=r.get(nt);t.bindTexture(s.TEXTURE_2D,Ae.__webglTexture),ie(s.TEXTURE_2D,nt),j(te.__webglFramebuffer,U,nt,s.COLOR_ATTACHMENT0+Ee,s.TEXTURE_2D,0),M(nt)&&y(s.TEXTURE_2D)}t.unbindTexture()}else{let Ee=s.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Ee=U.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Ee,ye.__webglTexture),ie(Ee,C),C.mipmaps&&C.mipmaps.length>0)for(let Le=0;Le<C.mipmaps.length;Le++)j(te.__webglFramebuffer[Le],U,C,s.COLOR_ATTACHMENT0,Ee,Le);else j(te.__webglFramebuffer,U,C,s.COLOR_ATTACHMENT0,Ee,0);M(C)&&y(Ee),t.unbindTexture()}U.depthBuffer&&xe(U)}function ze(U){const C=U.textures;for(let te=0,ye=C.length;te<ye;te++){const Se=C[te];if(M(Se)){const ve=R(U),je=r.get(Se).__webglTexture;t.bindTexture(ve,je),y(ve),t.unbindTexture()}}}const Ze=[],W=[];function It(U){if(U.samples>0){if(mt(U)===!1){const C=U.textures,te=U.width,ye=U.height;let Se=s.COLOR_BUFFER_BIT;const ve=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,je=r.get(U),Ee=C.length>1;if(Ee)for(let Le=0;Le<C.length;Le++)t.bindFramebuffer(s.FRAMEBUFFER,je.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Le,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,je.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Le,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,je.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,je.__webglFramebuffer);for(let Le=0;Le<C.length;Le++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(Se|=s.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(Se|=s.STENCIL_BUFFER_BIT)),Ee){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,je.__webglColorRenderbuffer[Le]);const nt=r.get(C[Le]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,nt,0)}s.blitFramebuffer(0,0,te,ye,0,0,te,ye,Se,s.NEAREST),f===!0&&(Ze.length=0,W.length=0,Ze.push(s.COLOR_ATTACHMENT0+Le),U.depthBuffer&&U.resolveDepthBuffer===!1&&(Ze.push(ve),W.push(ve),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,W)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ze))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Ee)for(let Le=0;Le<C.length;Le++){t.bindFramebuffer(s.FRAMEBUFFER,je.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Le,s.RENDERBUFFER,je.__webglColorRenderbuffer[Le]);const nt=r.get(C[Le]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,je.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Le,s.TEXTURE_2D,nt,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,je.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&f){const C=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[C])}}}function vt(U){return Math.min(o.maxSamples,U.samples)}function mt(U){const C=r.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function et(U){const C=u.render.frame;m.get(U)!==C&&(m.set(U,C),U.update())}function Ct(U,C){const te=U.colorSpace,ye=U.format,Se=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||te!==vo&&te!==kr&&(At.getTransfer(te)===Ot?(ye!==Ei||Se!==ar)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",te)),C}function Qe(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(p.width=U.naturalWidth||U.width,p.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(p.width=U.displayWidth,p.height=U.displayHeight):(p.width=U.width,p.height=U.height),p}this.allocateTextureUnit=K,this.resetTextureUnits=J,this.setTexture2D=me,this.setTexture2DArray=ae,this.setTexture3D=fe,this.setTextureCube=H,this.rebindTextures=Ne,this.setupRenderTarget=ot,this.updateRenderTargetMipmap=ze,this.updateMultisampleRenderTarget=It,this.setupDepthRenderbuffer=xe,this.setupFrameBufferTexture=j,this.useMultisampledRTT=mt}function pw(s,e){function t(r,o=kr){let l;const u=At.getTransfer(o);if(r===ar)return s.UNSIGNED_BYTE;if(r===_d)return s.UNSIGNED_SHORT_4_4_4_4;if(r===yd)return s.UNSIGNED_SHORT_5_5_5_1;if(r===Lg)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===bg)return s.BYTE;if(r===Pg)return s.SHORT;if(r===pa)return s.UNSIGNED_SHORT;if(r===vd)return s.INT;if(r===_s)return s.UNSIGNED_INT;if(r===ir)return s.FLOAT;if(r===ga)return s.HALF_FLOAT;if(r===Ng)return s.ALPHA;if(r===Dg)return s.RGB;if(r===Ei)return s.RGBA;if(r===Ig)return s.LUMINANCE;if(r===Ug)return s.LUMINANCE_ALPHA;if(r===lo)return s.DEPTH_COMPONENT;if(r===mo)return s.DEPTH_STENCIL;if(r===Fg)return s.RED;if(r===xd)return s.RED_INTEGER;if(r===Og)return s.RG;if(r===Md)return s.RG_INTEGER;if(r===Sd)return s.RGBA_INTEGER;if(r===$l||r===Kl||r===Jl||r===Zl)if(u===Ot)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(r===$l)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Kl)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Jl)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Zl)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(r===$l)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Kl)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Jl)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Zl)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Gh||r===Hh||r===Vh||r===Wh)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(r===Gh)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Hh)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Vh)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Wh)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===jh||r===Xh||r===qh)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(r===jh||r===Xh)return u===Ot?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(r===qh)return u===Ot?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Yh||r===$h||r===Kh||r===Jh||r===Zh||r===Qh||r===ed||r===td||r===nd||r===id||r===rd||r===sd||r===od||r===ad)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(r===Yh)return u===Ot?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===$h)return u===Ot?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Kh)return u===Ot?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Jh)return u===Ot?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Zh)return u===Ot?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Qh)return u===Ot?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===ed)return u===Ot?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===td)return u===Ot?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===nd)return u===Ot?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===id)return u===Ot?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===rd)return u===Ot?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===sd)return u===Ot?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===od)return u===Ot?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===ad)return u===Ot?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Ql||r===ld||r===cd)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(r===Ql)return u===Ot?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===ld)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===cd)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===kg||r===ud||r===hd||r===dd)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(r===Ql)return l.COMPRESSED_RED_RGTC1_EXT;if(r===ud)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===hd)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===dd)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===po?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:t}}class mw extends ei{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Lt extends mn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const gw={type:"move"};class Mh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Lt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Lt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Lt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let o=null,l=null,u=null;const h=this._targetRay,f=this._grip,p=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(p&&e.hand){u=!0;for(const E of e.hand.values()){const M=t.getJointPose(E,r),y=this._getHandJoint(p,E);M!==null&&(y.matrix.fromArray(M.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=M.radius),y.visible=M!==null}const m=p.joints["index-finger-tip"],_=p.joints["thumb-tip"],x=m.position.distanceTo(_.position),g=.02,S=.005;p.inputState.pinching&&x>g+S?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!p.inputState.pinching&&x<=g-S&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else f!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,r),l!==null&&(f.matrix.fromArray(l.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,l.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(l.linearVelocity)):f.hasLinearVelocity=!1,l.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(l.angularVelocity)):f.hasAngularVelocity=!1));h!==null&&(o=t.getPose(e.targetRaySpace,r),o===null&&l!==null&&(o=l),o!==null&&(h.matrix.fromArray(o.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,o.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(o.linearVelocity)):h.hasLinearVelocity=!1,o.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(o.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(gw)))}return h!==null&&(h.visible=o!==null),f!==null&&(f.visible=l!==null),p!==null&&(p.visible=u!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const r=new Lt;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}}const vw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_w=`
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

}`;class yw{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,r){if(this.texture===null){const o=new Fn,l=e.properties.get(o);l.__webglTexture=t.texture,(t.depthNear!=r.depthNear||t.depthFar!=r.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=o}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,r=new Hr({vertexShader:vw,fragmentShader:_w,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ge(new nr(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class xw extends _o{constructor(e,t){super();const r=this;let o=null,l=1,u=null,h="local-floor",f=1,p=null,m=null,_=null,x=null,g=null,S=null;const E=new yw,M=t.getContextAttributes();let y=null,R=null;const N=[],w=[],B=new Ve;let D=null;const I=new ei;I.viewport=new kt;const F=new ei;F.viewport=new kt;const b=[I,F],A=new mw;let z=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let pe=N[ee];return pe===void 0&&(pe=new Mh,N[ee]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(ee){let pe=N[ee];return pe===void 0&&(pe=new Mh,N[ee]=pe),pe.getGripSpace()},this.getHand=function(ee){let pe=N[ee];return pe===void 0&&(pe=new Mh,N[ee]=pe),pe.getHandSpace()};function K(ee){const pe=w.indexOf(ee.inputSource);if(pe===-1)return;const j=N[pe];j!==void 0&&(j.update(ee.inputSource,ee.frame,p||u),j.dispatchEvent({type:ee.type,data:ee.inputSource}))}function le(){o.removeEventListener("select",K),o.removeEventListener("selectstart",K),o.removeEventListener("selectend",K),o.removeEventListener("squeeze",K),o.removeEventListener("squeezestart",K),o.removeEventListener("squeezeend",K),o.removeEventListener("end",le),o.removeEventListener("inputsourceschange",me);for(let ee=0;ee<N.length;ee++){const pe=w[ee];pe!==null&&(w[ee]=null,N[ee].disconnect(pe))}z=null,J=null,E.reset(),e.setRenderTarget(y),g=null,x=null,_=null,o=null,R=null,De.stop(),r.isPresenting=!1,e.setPixelRatio(D),e.setSize(B.width,B.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){l=ee,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){h=ee,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||u},this.setReferenceSpace=function(ee){p=ee},this.getBaseLayer=function(){return x!==null?x:g},this.getBinding=function(){return _},this.getFrame=function(){return S},this.getSession=function(){return o},this.setSession=async function(ee){if(o=ee,o!==null){if(y=e.getRenderTarget(),o.addEventListener("select",K),o.addEventListener("selectstart",K),o.addEventListener("selectend",K),o.addEventListener("squeeze",K),o.addEventListener("squeezestart",K),o.addEventListener("squeezeend",K),o.addEventListener("end",le),o.addEventListener("inputsourceschange",me),M.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(B),o.renderState.layers===void 0){const pe={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:l};g=new XRWebGLLayer(o,t,pe),o.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),R=new ys(g.framebufferWidth,g.framebufferHeight,{format:Ei,type:ar,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil})}else{let pe=null,j=null,Z=null;M.depth&&(Z=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=M.stencil?mo:lo,j=M.stencil?po:_s);const ue={colorFormat:t.RGBA8,depthFormat:Z,scaleFactor:l};_=new XRWebGLBinding(o,t),x=_.createProjectionLayer(ue),o.updateRenderState({layers:[x]}),e.setPixelRatio(1),e.setSize(x.textureWidth,x.textureHeight,!1),R=new ys(x.textureWidth,x.textureHeight,{format:Ei,type:ar,depthTexture:new e0(x.textureWidth,x.textureHeight,j,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(f),p=null,u=await o.requestReferenceSpace(h),De.setContext(o),De.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return E.getDepthTexture()};function me(ee){for(let pe=0;pe<ee.removed.length;pe++){const j=ee.removed[pe],Z=w.indexOf(j);Z>=0&&(w[Z]=null,N[Z].disconnect(j))}for(let pe=0;pe<ee.added.length;pe++){const j=ee.added[pe];let Z=w.indexOf(j);if(Z===-1){for(let xe=0;xe<N.length;xe++)if(xe>=w.length){w.push(j),Z=xe;break}else if(w[xe]===null){w[xe]=j,Z=xe;break}if(Z===-1)break}const ue=N[Z];ue&&ue.connect(j)}}const ae=new G,fe=new G;function H(ee,pe,j){ae.setFromMatrixPosition(pe.matrixWorld),fe.setFromMatrixPosition(j.matrixWorld);const Z=ae.distanceTo(fe),ue=pe.projectionMatrix.elements,xe=j.projectionMatrix.elements,Ne=ue[14]/(ue[10]-1),ot=ue[14]/(ue[10]+1),ze=(ue[9]+1)/ue[5],Ze=(ue[9]-1)/ue[5],W=(ue[8]-1)/ue[0],It=(xe[8]+1)/xe[0],vt=Ne*W,mt=Ne*It,et=Z/(-W+It),Ct=et*-W;if(pe.matrixWorld.decompose(ee.position,ee.quaternion,ee.scale),ee.translateX(Ct),ee.translateZ(et),ee.matrixWorld.compose(ee.position,ee.quaternion,ee.scale),ee.matrixWorldInverse.copy(ee.matrixWorld).invert(),ue[10]===-1)ee.projectionMatrix.copy(pe.projectionMatrix),ee.projectionMatrixInverse.copy(pe.projectionMatrixInverse);else{const Qe=Ne+et,U=ot+et,C=vt-Ct,te=mt+(Z-Ct),ye=ze*ot/U*Qe,Se=Ze*ot/U*Qe;ee.projectionMatrix.makePerspective(C,te,ye,Se,Qe,U),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert()}}function de(ee,pe){pe===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(pe.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(o===null)return;let pe=ee.near,j=ee.far;E.texture!==null&&(E.depthNear>0&&(pe=E.depthNear),E.depthFar>0&&(j=E.depthFar)),A.near=F.near=I.near=pe,A.far=F.far=I.far=j,(z!==A.near||J!==A.far)&&(o.updateRenderState({depthNear:A.near,depthFar:A.far}),z=A.near,J=A.far),I.layers.mask=ee.layers.mask|2,F.layers.mask=ee.layers.mask|4,A.layers.mask=I.layers.mask|F.layers.mask;const Z=ee.parent,ue=A.cameras;de(A,Z);for(let xe=0;xe<ue.length;xe++)de(ue[xe],Z);ue.length===2?H(A,I,F):A.projectionMatrix.copy(I.projectionMatrix),ce(ee,A,Z)};function ce(ee,pe,j){j===null?ee.matrix.copy(pe.matrixWorld):(ee.matrix.copy(j.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(pe.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(pe.projectionMatrix),ee.projectionMatrixInverse.copy(pe.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=ma*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(x===null&&g===null))return f},this.setFoveation=function(ee){f=ee,x!==null&&(x.fixedFoveation=ee),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=ee)},this.hasDepthSensing=function(){return E.texture!==null},this.getDepthSensingMesh=function(){return E.getMesh(A)};let k=null;function ie(ee,pe){if(m=pe.getViewerPose(p||u),S=pe,m!==null){const j=m.views;g!==null&&(e.setRenderTargetFramebuffer(R,g.framebuffer),e.setRenderTarget(R));let Z=!1;j.length!==A.cameras.length&&(A.cameras.length=0,Z=!0);for(let xe=0;xe<j.length;xe++){const Ne=j[xe];let ot=null;if(g!==null)ot=g.getViewport(Ne);else{const Ze=_.getViewSubImage(x,Ne);ot=Ze.viewport,xe===0&&(e.setRenderTargetTextures(R,Ze.colorTexture,x.ignoreDepthValues?void 0:Ze.depthStencilTexture),e.setRenderTarget(R))}let ze=b[xe];ze===void 0&&(ze=new ei,ze.layers.enable(xe),ze.viewport=new kt,b[xe]=ze),ze.matrix.fromArray(Ne.transform.matrix),ze.matrix.decompose(ze.position,ze.quaternion,ze.scale),ze.projectionMatrix.fromArray(Ne.projectionMatrix),ze.projectionMatrixInverse.copy(ze.projectionMatrix).invert(),ze.viewport.set(ot.x,ot.y,ot.width,ot.height),xe===0&&(A.matrix.copy(ze.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),Z===!0&&A.cameras.push(ze)}const ue=o.enabledFeatures;if(ue&&ue.includes("depth-sensing")){const xe=_.getDepthInformation(j[0]);xe&&xe.isValid&&xe.texture&&E.init(e,xe,o.renderState)}}for(let j=0;j<N.length;j++){const Z=w[j],ue=N[j];Z!==null&&ue!==void 0&&ue.update(Z,pe,p||u)}k&&k(ee,pe),pe.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:pe}),S=null}const De=new Zg;De.setAnimationLoop(ie),this.setAnimationLoop=function(ee){k=ee},this.dispose=function(){}}}const ls=new Ui,Mw=new Xt;function Sw(s,e){function t(M,y){M.matrixAutoUpdate===!0&&M.updateMatrix(),y.value.copy(M.matrix)}function r(M,y){y.color.getRGB(M.fogColor.value,$g(s)),y.isFog?(M.fogNear.value=y.near,M.fogFar.value=y.far):y.isFogExp2&&(M.fogDensity.value=y.density)}function o(M,y,R,N,w){y.isMeshBasicMaterial||y.isMeshLambertMaterial?l(M,y):y.isMeshToonMaterial?(l(M,y),_(M,y)):y.isMeshPhongMaterial?(l(M,y),m(M,y)):y.isMeshStandardMaterial?(l(M,y),x(M,y),y.isMeshPhysicalMaterial&&g(M,y,w)):y.isMeshMatcapMaterial?(l(M,y),S(M,y)):y.isMeshDepthMaterial?l(M,y):y.isMeshDistanceMaterial?(l(M,y),E(M,y)):y.isMeshNormalMaterial?l(M,y):y.isLineBasicMaterial?(u(M,y),y.isLineDashedMaterial&&h(M,y)):y.isPointsMaterial?f(M,y,R,N):y.isSpriteMaterial?p(M,y):y.isShadowMaterial?(M.color.value.copy(y.color),M.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function l(M,y){M.opacity.value=y.opacity,y.color&&M.diffuse.value.copy(y.color),y.emissive&&M.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(M.map.value=y.map,t(y.map,M.mapTransform)),y.alphaMap&&(M.alphaMap.value=y.alphaMap,t(y.alphaMap,M.alphaMapTransform)),y.bumpMap&&(M.bumpMap.value=y.bumpMap,t(y.bumpMap,M.bumpMapTransform),M.bumpScale.value=y.bumpScale,y.side===qn&&(M.bumpScale.value*=-1)),y.normalMap&&(M.normalMap.value=y.normalMap,t(y.normalMap,M.normalMapTransform),M.normalScale.value.copy(y.normalScale),y.side===qn&&M.normalScale.value.negate()),y.displacementMap&&(M.displacementMap.value=y.displacementMap,t(y.displacementMap,M.displacementMapTransform),M.displacementScale.value=y.displacementScale,M.displacementBias.value=y.displacementBias),y.emissiveMap&&(M.emissiveMap.value=y.emissiveMap,t(y.emissiveMap,M.emissiveMapTransform)),y.specularMap&&(M.specularMap.value=y.specularMap,t(y.specularMap,M.specularMapTransform)),y.alphaTest>0&&(M.alphaTest.value=y.alphaTest);const R=e.get(y),N=R.envMap,w=R.envMapRotation;N&&(M.envMap.value=N,ls.copy(w),ls.x*=-1,ls.y*=-1,ls.z*=-1,N.isCubeTexture&&N.isRenderTargetTexture===!1&&(ls.y*=-1,ls.z*=-1),M.envMapRotation.value.setFromMatrix4(Mw.makeRotationFromEuler(ls)),M.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1,M.reflectivity.value=y.reflectivity,M.ior.value=y.ior,M.refractionRatio.value=y.refractionRatio),y.lightMap&&(M.lightMap.value=y.lightMap,M.lightMapIntensity.value=y.lightMapIntensity,t(y.lightMap,M.lightMapTransform)),y.aoMap&&(M.aoMap.value=y.aoMap,M.aoMapIntensity.value=y.aoMapIntensity,t(y.aoMap,M.aoMapTransform))}function u(M,y){M.diffuse.value.copy(y.color),M.opacity.value=y.opacity,y.map&&(M.map.value=y.map,t(y.map,M.mapTransform))}function h(M,y){M.dashSize.value=y.dashSize,M.totalSize.value=y.dashSize+y.gapSize,M.scale.value=y.scale}function f(M,y,R,N){M.diffuse.value.copy(y.color),M.opacity.value=y.opacity,M.size.value=y.size*R,M.scale.value=N*.5,y.map&&(M.map.value=y.map,t(y.map,M.uvTransform)),y.alphaMap&&(M.alphaMap.value=y.alphaMap,t(y.alphaMap,M.alphaMapTransform)),y.alphaTest>0&&(M.alphaTest.value=y.alphaTest)}function p(M,y){M.diffuse.value.copy(y.color),M.opacity.value=y.opacity,M.rotation.value=y.rotation,y.map&&(M.map.value=y.map,t(y.map,M.mapTransform)),y.alphaMap&&(M.alphaMap.value=y.alphaMap,t(y.alphaMap,M.alphaMapTransform)),y.alphaTest>0&&(M.alphaTest.value=y.alphaTest)}function m(M,y){M.specular.value.copy(y.specular),M.shininess.value=Math.max(y.shininess,1e-4)}function _(M,y){y.gradientMap&&(M.gradientMap.value=y.gradientMap)}function x(M,y){M.metalness.value=y.metalness,y.metalnessMap&&(M.metalnessMap.value=y.metalnessMap,t(y.metalnessMap,M.metalnessMapTransform)),M.roughness.value=y.roughness,y.roughnessMap&&(M.roughnessMap.value=y.roughnessMap,t(y.roughnessMap,M.roughnessMapTransform)),y.envMap&&(M.envMapIntensity.value=y.envMapIntensity)}function g(M,y,R){M.ior.value=y.ior,y.sheen>0&&(M.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),M.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(M.sheenColorMap.value=y.sheenColorMap,t(y.sheenColorMap,M.sheenColorMapTransform)),y.sheenRoughnessMap&&(M.sheenRoughnessMap.value=y.sheenRoughnessMap,t(y.sheenRoughnessMap,M.sheenRoughnessMapTransform))),y.clearcoat>0&&(M.clearcoat.value=y.clearcoat,M.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(M.clearcoatMap.value=y.clearcoatMap,t(y.clearcoatMap,M.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,t(y.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(M.clearcoatNormalMap.value=y.clearcoatNormalMap,t(y.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===qn&&M.clearcoatNormalScale.value.negate())),y.dispersion>0&&(M.dispersion.value=y.dispersion),y.iridescence>0&&(M.iridescence.value=y.iridescence,M.iridescenceIOR.value=y.iridescenceIOR,M.iridescenceThicknessMinimum.value=y.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=y.iridescenceThicknessRange[1],y.iridescenceMap&&(M.iridescenceMap.value=y.iridescenceMap,t(y.iridescenceMap,M.iridescenceMapTransform)),y.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=y.iridescenceThicknessMap,t(y.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),y.transmission>0&&(M.transmission.value=y.transmission,M.transmissionSamplerMap.value=R.texture,M.transmissionSamplerSize.value.set(R.width,R.height),y.transmissionMap&&(M.transmissionMap.value=y.transmissionMap,t(y.transmissionMap,M.transmissionMapTransform)),M.thickness.value=y.thickness,y.thicknessMap&&(M.thicknessMap.value=y.thicknessMap,t(y.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=y.attenuationDistance,M.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(M.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(M.anisotropyMap.value=y.anisotropyMap,t(y.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=y.specularIntensity,M.specularColor.value.copy(y.specularColor),y.specularColorMap&&(M.specularColorMap.value=y.specularColorMap,t(y.specularColorMap,M.specularColorMapTransform)),y.specularIntensityMap&&(M.specularIntensityMap.value=y.specularIntensityMap,t(y.specularIntensityMap,M.specularIntensityMapTransform))}function S(M,y){y.matcap&&(M.matcap.value=y.matcap)}function E(M,y){const R=e.get(y).light;M.referencePosition.value.setFromMatrixPosition(R.matrixWorld),M.nearDistance.value=R.shadow.camera.near,M.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:o}}function ww(s,e,t,r){let o={},l={},u=[];const h=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function f(R,N){const w=N.program;r.uniformBlockBinding(R,w)}function p(R,N){let w=o[R.id];w===void 0&&(S(R),w=m(R),o[R.id]=w,R.addEventListener("dispose",M));const B=N.program;r.updateUBOMapping(R,B);const D=e.render.frame;l[R.id]!==D&&(x(R),l[R.id]=D)}function m(R){const N=_();R.__bindingPointIndex=N;const w=s.createBuffer(),B=R.__size,D=R.usage;return s.bindBuffer(s.UNIFORM_BUFFER,w),s.bufferData(s.UNIFORM_BUFFER,B,D),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,N,w),w}function _(){for(let R=0;R<h;R++)if(u.indexOf(R)===-1)return u.push(R),R;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(R){const N=o[R.id],w=R.uniforms,B=R.__cache;s.bindBuffer(s.UNIFORM_BUFFER,N);for(let D=0,I=w.length;D<I;D++){const F=Array.isArray(w[D])?w[D]:[w[D]];for(let b=0,A=F.length;b<A;b++){const z=F[b];if(g(z,D,b,B)===!0){const J=z.__offset,K=Array.isArray(z.value)?z.value:[z.value];let le=0;for(let me=0;me<K.length;me++){const ae=K[me],fe=E(ae);typeof ae=="number"||typeof ae=="boolean"?(z.__data[0]=ae,s.bufferSubData(s.UNIFORM_BUFFER,J+le,z.__data)):ae.isMatrix3?(z.__data[0]=ae.elements[0],z.__data[1]=ae.elements[1],z.__data[2]=ae.elements[2],z.__data[3]=0,z.__data[4]=ae.elements[3],z.__data[5]=ae.elements[4],z.__data[6]=ae.elements[5],z.__data[7]=0,z.__data[8]=ae.elements[6],z.__data[9]=ae.elements[7],z.__data[10]=ae.elements[8],z.__data[11]=0):(ae.toArray(z.__data,le),le+=fe.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,J,z.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function g(R,N,w,B){const D=R.value,I=N+"_"+w;if(B[I]===void 0)return typeof D=="number"||typeof D=="boolean"?B[I]=D:B[I]=D.clone(),!0;{const F=B[I];if(typeof D=="number"||typeof D=="boolean"){if(F!==D)return B[I]=D,!0}else if(F.equals(D)===!1)return F.copy(D),!0}return!1}function S(R){const N=R.uniforms;let w=0;const B=16;for(let I=0,F=N.length;I<F;I++){const b=Array.isArray(N[I])?N[I]:[N[I]];for(let A=0,z=b.length;A<z;A++){const J=b[A],K=Array.isArray(J.value)?J.value:[J.value];for(let le=0,me=K.length;le<me;le++){const ae=K[le],fe=E(ae),H=w%B,de=H%fe.boundary,ce=H+de;w+=de,ce!==0&&B-ce<fe.storage&&(w+=B-ce),J.__data=new Float32Array(fe.storage/Float32Array.BYTES_PER_ELEMENT),J.__offset=w,w+=fe.storage}}}const D=w%B;return D>0&&(w+=B-D),R.__size=w,R.__cache={},this}function E(R){const N={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(N.boundary=4,N.storage=4):R.isVector2?(N.boundary=8,N.storage=8):R.isVector3||R.isColor?(N.boundary=16,N.storage=12):R.isVector4?(N.boundary=16,N.storage=16):R.isMatrix3?(N.boundary=48,N.storage=48):R.isMatrix4?(N.boundary=64,N.storage=64):R.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",R),N}function M(R){const N=R.target;N.removeEventListener("dispose",M);const w=u.indexOf(N.__bindingPointIndex);u.splice(w,1),s.deleteBuffer(o[N.id]),delete o[N.id],delete l[N.id]}function y(){for(const R in o)s.deleteBuffer(o[R]);u=[],o={},l={}}return{bind:f,update:p,dispose:y}}class Ew{constructor(e={}){const{canvas:t=dy(),context:r=null,depth:o=!0,stencil:l=!1,alpha:u=!1,antialias:h=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:p=!1,powerPreference:m="default",failIfMajorPerformanceCaveat:_=!1,reverseDepthBuffer:x=!1}=e;this.isWebGLRenderer=!0;let g;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=r.getContextAttributes().alpha}else g=u;const S=new Uint32Array(4),E=new Int32Array(4);let M=null,y=null;const R=[],N=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ui,this.toneMapping=Br,this.toneMappingExposure=1;const w=this;let B=!1,D=0,I=0,F=null,b=-1,A=null;const z=new kt,J=new kt;let K=null;const le=new at(0);let me=0,ae=t.width,fe=t.height,H=1,de=null,ce=null;const k=new kt(0,0,ae,fe),ie=new kt(0,0,ae,fe);let De=!1;const ee=new Ed;let pe=!1,j=!1;const Z=new Xt,ue=new Xt,xe=new G,Ne=new kt,ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ze=!1;function Ze(){return F===null?H:1}let W=r;function It(P,Y){return t.getContext(P,Y)}try{const P={alpha:!0,depth:o,stencil:l,antialias:h,premultipliedAlpha:f,preserveDrawingBuffer:p,powerPreference:m,failIfMajorPerformanceCaveat:_};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${gd}`),t.addEventListener("webglcontextlost",_e,!1),t.addEventListener("webglcontextrestored",Oe,!1),t.addEventListener("webglcontextcreationerror",Fe,!1),W===null){const Y="webgl2";if(W=It(Y,P),W===null)throw It(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let vt,mt,et,Ct,Qe,U,C,te,ye,Se,ve,je,Ee,Le,nt,Ae,Be,tt,lt,He,xt,ft,Nt,q;function Ie(){vt=new bM(W),vt.init(),ft=new pw(W,vt),mt=new wM(W,vt,e,ft),et=new hw(W,vt),mt.reverseDepthBuffer&&x&&et.buffers.depth.setReversed(!0),Ct=new NM(W),Qe=new KS,U=new fw(W,vt,et,Qe,mt,ft,Ct),C=new TM(w),te=new RM(w),ye=new zy(W),Nt=new MM(W,ye),Se=new PM(W,ye,Ct,Nt),ve=new IM(W,Se,ye,Ct),lt=new DM(W,mt,U),Ae=new EM(Qe),je=new $S(w,C,te,vt,mt,Nt,Ae),Ee=new Sw(w,Qe),Le=new ZS,nt=new rw(vt),tt=new xM(w,C,te,et,ve,g,f),Be=new cw(w,ve,mt),q=new ww(W,Ct,mt,et),He=new SM(W,vt,Ct),xt=new LM(W,vt,Ct),Ct.programs=je.programs,w.capabilities=mt,w.extensions=vt,w.properties=Qe,w.renderLists=Le,w.shadowMap=Be,w.state=et,w.info=Ct}Ie();const he=new xw(w,W);this.xr=he,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){const P=vt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=vt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(P){P!==void 0&&(H=P,this.setSize(ae,fe,!1))},this.getSize=function(P){return P.set(ae,fe)},this.setSize=function(P,Y,se=!0){if(he.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ae=P,fe=Y,t.width=Math.floor(P*H),t.height=Math.floor(Y*H),se===!0&&(t.style.width=P+"px",t.style.height=Y+"px"),this.setViewport(0,0,P,Y)},this.getDrawingBufferSize=function(P){return P.set(ae*H,fe*H).floor()},this.setDrawingBufferSize=function(P,Y,se){ae=P,fe=Y,H=se,t.width=Math.floor(P*se),t.height=Math.floor(Y*se),this.setViewport(0,0,P,Y)},this.getCurrentViewport=function(P){return P.copy(z)},this.getViewport=function(P){return P.copy(k)},this.setViewport=function(P,Y,se,oe){P.isVector4?k.set(P.x,P.y,P.z,P.w):k.set(P,Y,se,oe),et.viewport(z.copy(k).multiplyScalar(H).round())},this.getScissor=function(P){return P.copy(ie)},this.setScissor=function(P,Y,se,oe){P.isVector4?ie.set(P.x,P.y,P.z,P.w):ie.set(P,Y,se,oe),et.scissor(J.copy(ie).multiplyScalar(H).round())},this.getScissorTest=function(){return De},this.setScissorTest=function(P){et.setScissorTest(De=P)},this.setOpaqueSort=function(P){de=P},this.setTransparentSort=function(P){ce=P},this.getClearColor=function(P){return P.copy(tt.getClearColor())},this.setClearColor=function(){tt.setClearColor.apply(tt,arguments)},this.getClearAlpha=function(){return tt.getClearAlpha()},this.setClearAlpha=function(){tt.setClearAlpha.apply(tt,arguments)},this.clear=function(P=!0,Y=!0,se=!0){let oe=0;if(P){let $=!1;if(F!==null){const Pe=F.texture.format;$=Pe===Sd||Pe===Md||Pe===xd}if($){const Pe=F.texture.type,Re=Pe===ar||Pe===_s||Pe===pa||Pe===po||Pe===_d||Pe===yd,Ye=tt.getClearColor(),Xe=tt.getClearAlpha(),ct=Ye.r,ht=Ye.g,$e=Ye.b;Re?(S[0]=ct,S[1]=ht,S[2]=$e,S[3]=Xe,W.clearBufferuiv(W.COLOR,0,S)):(E[0]=ct,E[1]=ht,E[2]=$e,E[3]=Xe,W.clearBufferiv(W.COLOR,0,E))}else oe|=W.COLOR_BUFFER_BIT}Y&&(oe|=W.DEPTH_BUFFER_BIT),se&&(oe|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W.clear(oe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",_e,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",Fe,!1),Le.dispose(),nt.dispose(),Qe.dispose(),C.dispose(),te.dispose(),ve.dispose(),Nt.dispose(),q.dispose(),je.dispose(),he.dispose(),he.removeEventListener("sessionstart",xs),he.removeEventListener("sessionend",lr),Oi.stop()};function _e(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),B=!0}function Oe(){console.log("THREE.WebGLRenderer: Context Restored."),B=!1;const P=Ct.autoReset,Y=Be.enabled,se=Be.autoUpdate,oe=Be.needsUpdate,$=Be.type;Ie(),Ct.autoReset=P,Be.enabled=Y,Be.autoUpdate=se,Be.needsUpdate=oe,Be.type=$}function Fe(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function pt(P){const Y=P.target;Y.removeEventListener("dispose",pt),Vt(Y)}function Vt(P){tn(P),Qe.remove(P)}function tn(P){const Y=Qe.get(P).programs;Y!==void 0&&(Y.forEach(function(se){je.releaseProgram(se)}),P.isShaderMaterial&&je.releaseShaderCache(P))}this.renderBufferDirect=function(P,Y,se,oe,$,Pe){Y===null&&(Y=ot);const Re=$.isMesh&&$.matrixWorld.determinant()<0,Ye=Ma(P,Y,se,oe,$);et.setMaterial(oe,Re);let Xe=se.index,ct=1;if(oe.wireframe===!0){if(Xe=Se.getWireframeAttribute(se),Xe===void 0)return;ct=2}const ht=se.drawRange,$e=se.attributes.position;let wt=ht.start*ct,Pt=(ht.start+ht.count)*ct;Pe!==null&&(wt=Math.max(wt,Pe.start*ct),Pt=Math.min(Pt,(Pe.start+Pe.count)*ct)),Xe!==null?(wt=Math.max(wt,0),Pt=Math.min(Pt,Xe.count)):$e!=null&&(wt=Math.max(wt,0),Pt=Math.min(Pt,$e.count));const St=Pt-wt;if(St<0||St===1/0)return;Nt.setup($,oe,Ye,se,Xe);let xn,gt=He;if(Xe!==null&&(xn=ye.get(Xe),gt=xt,gt.setIndex(xn)),$.isMesh)oe.wireframe===!0?(et.setLineWidth(oe.wireframeLinewidth*Ze()),gt.setMode(W.LINES)):gt.setMode(W.TRIANGLES);else if($.isLine){let Je=oe.linewidth;Je===void 0&&(Je=1),et.setLineWidth(Je*Ze()),$.isLineSegments?gt.setMode(W.LINES):$.isLineLoop?gt.setMode(W.LINE_LOOP):gt.setMode(W.LINE_STRIP)}else $.isPoints?gt.setMode(W.POINTS):$.isSprite&&gt.setMode(W.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)gt.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(vt.get("WEBGL_multi_draw"))gt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{const Je=$._multiDrawStarts,hi=$._multiDrawCounts,Rt=$._multiDrawCount,Mn=Xe?ye.get(Xe).bytesPerElement:1,di=Qe.get(oe).currentProgram.getUniforms();for(let nn=0;nn<Rt;nn++)di.setValue(W,"_gl_DrawID",nn),gt.render(Je[nn]/Mn,hi[nn])}else if($.isInstancedMesh)gt.renderInstances(wt,St,$.count);else if(se.isInstancedBufferGeometry){const Je=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,hi=Math.min(se.instanceCount,Je);gt.renderInstances(wt,St,hi)}else gt.render(wt,St)};function Et(P,Y,se){P.transparent===!0&&P.side===Xn&&P.forceSinglePass===!1?(P.side=qn,P.needsUpdate=!0,Ms(P,Y,se),P.side=Gr,P.needsUpdate=!0,Ms(P,Y,se),P.side=Xn):Ms(P,Y,se)}this.compile=function(P,Y,se=null){se===null&&(se=P),y=nt.get(se),y.init(Y),N.push(y),se.traverseVisible(function($){$.isLight&&$.layers.test(Y.layers)&&(y.pushLight($),$.castShadow&&y.pushShadow($))}),P!==se&&P.traverseVisible(function($){$.isLight&&$.layers.test(Y.layers)&&(y.pushLight($),$.castShadow&&y.pushShadow($))}),y.setupLights();const oe=new Set;return P.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;const Pe=$.material;if(Pe)if(Array.isArray(Pe))for(let Re=0;Re<Pe.length;Re++){const Ye=Pe[Re];Et(Ye,se,$),oe.add(Ye)}else Et(Pe,se,$),oe.add(Pe)}),N.pop(),y=null,oe},this.compileAsync=function(P,Y,se=null){const oe=this.compile(P,Y,se);return new Promise($=>{function Pe(){if(oe.forEach(function(Re){Qe.get(Re).currentProgram.isReady()&&oe.delete(Re)}),oe.size===0){$(P);return}setTimeout(Pe,10)}vt.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let On=null;function bn(P){On&&On(P)}function xs(){Oi.stop()}function lr(){Oi.start()}const Oi=new Zg;Oi.setAnimationLoop(bn),typeof self<"u"&&Oi.setContext(self),this.setAnimationLoop=function(P){On=P,he.setAnimationLoop(P),P===null?Oi.stop():Oi.start()},he.addEventListener("sessionstart",xs),he.addEventListener("sessionend",lr),this.render=function(P,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(he.cameraAutoUpdate===!0&&he.updateCamera(Y),Y=he.getCamera()),P.isScene===!0&&P.onBeforeRender(w,P,Y,F),y=nt.get(P,N.length),y.init(Y),N.push(y),ue.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),ee.setFromProjectionMatrix(ue),j=this.localClippingEnabled,pe=Ae.init(this.clippingPlanes,j),M=Le.get(P,R.length),M.init(),R.push(M),he.enabled===!0&&he.isPresenting===!0){const Pe=w.xr.getDepthSensingMesh();Pe!==null&&ki(Pe,Y,-1/0,w.sortObjects)}ki(P,Y,0,w.sortObjects),M.finish(),w.sortObjects===!0&&M.sort(de,ce),ze=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,ze&&tt.addToRenderList(M,P),this.info.render.frame++,pe===!0&&Ae.beginShadows();const se=y.state.shadowsArray;Be.render(se,P,Y),pe===!0&&Ae.endShadows(),this.info.autoReset===!0&&this.info.reset();const oe=M.opaque,$=M.transmissive;if(y.setupLights(),Y.isArrayCamera){const Pe=Y.cameras;if($.length>0)for(let Re=0,Ye=Pe.length;Re<Ye;Re++){const Xe=Pe[Re];Wr(oe,$,P,Xe)}ze&&tt.render(P);for(let Re=0,Ye=Pe.length;Re<Ye;Re++){const Xe=Pe[Re];Vr(M,P,Xe,Xe.viewport)}}else $.length>0&&Wr(oe,$,P,Y),ze&&tt.render(P),Vr(M,P,Y);F!==null&&(U.updateMultisampleRenderTarget(F),U.updateRenderTargetMipmap(F)),P.isScene===!0&&P.onAfterRender(w,P,Y),Nt.resetDefaultState(),b=-1,A=null,N.pop(),N.length>0?(y=N[N.length-1],pe===!0&&Ae.setGlobalState(w.clippingPlanes,y.state.camera)):y=null,R.pop(),R.length>0?M=R[R.length-1]:M=null};function ki(P,Y,se,oe){if(P.visible===!1)return;if(P.layers.test(Y.layers)){if(P.isGroup)se=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(Y);else if(P.isLight)y.pushLight(P),P.castShadow&&y.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||ee.intersectsSprite(P)){oe&&Ne.setFromMatrixPosition(P.matrixWorld).applyMatrix4(ue);const Re=ve.update(P),Ye=P.material;Ye.visible&&M.push(P,Re,Ye,se,Ne.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||ee.intersectsObject(P))){const Re=ve.update(P),Ye=P.material;if(oe&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Ne.copy(P.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),Ne.copy(Re.boundingSphere.center)),Ne.applyMatrix4(P.matrixWorld).applyMatrix4(ue)),Array.isArray(Ye)){const Xe=Re.groups;for(let ct=0,ht=Xe.length;ct<ht;ct++){const $e=Xe[ct],wt=Ye[$e.materialIndex];wt&&wt.visible&&M.push(P,Re,wt,se,Ne.z,$e)}}else Ye.visible&&M.push(P,Re,Ye,se,Ne.z,null)}}const Pe=P.children;for(let Re=0,Ye=Pe.length;Re<Ye;Re++)ki(Pe[Re],Y,se,oe)}function Vr(P,Y,se,oe){const $=P.opaque,Pe=P.transmissive,Re=P.transparent;y.setupLightsView(se),pe===!0&&Ae.setGlobalState(w.clippingPlanes,se),oe&&et.viewport(z.copy(oe)),$.length>0&&cr($,Y,se),Pe.length>0&&cr(Pe,Y,se),Re.length>0&&cr(Re,Y,se),et.buffers.depth.setTest(!0),et.buffers.depth.setMask(!0),et.buffers.color.setMask(!0),et.setPolygonOffset(!1)}function Wr(P,Y,se,oe){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[oe.id]===void 0&&(y.state.transmissionRenderTarget[oe.id]=new ys(1,1,{generateMipmaps:!0,type:vt.has("EXT_color_buffer_half_float")||vt.has("EXT_color_buffer_float")?ga:ar,minFilter:vs,samples:4,stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:At.workingColorSpace}));const Pe=y.state.transmissionRenderTarget[oe.id],Re=oe.viewport||z;Pe.setSize(Re.z,Re.w);const Ye=w.getRenderTarget();w.setRenderTarget(Pe),w.getClearColor(le),me=w.getClearAlpha(),me<1&&w.setClearColor(16777215,.5),w.clear(),ze&&tt.render(se);const Xe=w.toneMapping;w.toneMapping=Br;const ct=oe.viewport;if(oe.viewport!==void 0&&(oe.viewport=void 0),y.setupLightsView(oe),pe===!0&&Ae.setGlobalState(w.clippingPlanes,oe),cr(P,se,oe),U.updateMultisampleRenderTarget(Pe),U.updateRenderTargetMipmap(Pe),vt.has("WEBGL_multisampled_render_to_texture")===!1){let ht=!1;for(let $e=0,wt=Y.length;$e<wt;$e++){const Pt=Y[$e],St=Pt.object,xn=Pt.geometry,gt=Pt.material,Je=Pt.group;if(gt.side===Xn&&St.layers.test(oe.layers)){const hi=gt.side;gt.side=qn,gt.needsUpdate=!0,ya(St,se,oe,xn,gt,Je),gt.side=hi,gt.needsUpdate=!0,ht=!0}}ht===!0&&(U.updateMultisampleRenderTarget(Pe),U.updateRenderTargetMipmap(Pe))}w.setRenderTarget(Ye),w.setClearColor(le,me),ct!==void 0&&(oe.viewport=ct),w.toneMapping=Xe}function cr(P,Y,se){const oe=Y.isScene===!0?Y.overrideMaterial:null;for(let $=0,Pe=P.length;$<Pe;$++){const Re=P[$],Ye=Re.object,Xe=Re.geometry,ct=oe===null?Re.material:oe,ht=Re.group;Ye.layers.test(se.layers)&&ya(Ye,Y,se,Xe,ct,ht)}}function ya(P,Y,se,oe,$,Pe){P.onBeforeRender(w,Y,se,oe,$,Pe),P.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),$.onBeforeRender(w,Y,se,oe,P,Pe),$.transparent===!0&&$.side===Xn&&$.forceSinglePass===!1?($.side=qn,$.needsUpdate=!0,w.renderBufferDirect(se,Y,oe,$,P,Pe),$.side=Gr,$.needsUpdate=!0,w.renderBufferDirect(se,Y,oe,$,P,Pe),$.side=Xn):w.renderBufferDirect(se,Y,oe,$,P,Pe),P.onAfterRender(w,Y,se,oe,$,Pe)}function Ms(P,Y,se){Y.isScene!==!0&&(Y=ot);const oe=Qe.get(P),$=y.state.lights,Pe=y.state.shadowsArray,Re=$.state.version,Ye=je.getParameters(P,$.state,Pe,Y,se),Xe=je.getProgramCacheKey(Ye);let ct=oe.programs;oe.environment=P.isMeshStandardMaterial?Y.environment:null,oe.fog=Y.fog,oe.envMap=(P.isMeshStandardMaterial?te:C).get(P.envMap||oe.environment),oe.envMapRotation=oe.environment!==null&&P.envMap===null?Y.environmentRotation:P.envMapRotation,ct===void 0&&(P.addEventListener("dispose",pt),ct=new Map,oe.programs=ct);let ht=ct.get(Xe);if(ht!==void 0){if(oe.currentProgram===ht&&oe.lightsStateVersion===Re)return Ci(P,Ye),ht}else Ye.uniforms=je.getUniforms(P),P.onBeforeCompile(Ye,w),ht=je.acquireProgram(Ye,Xe),ct.set(Xe,ht),oe.uniforms=Ye.uniforms;const $e=oe.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&($e.clippingPlanes=Ae.uniform),Ci(P,Ye),oe.needsLights=hc(P),oe.lightsStateVersion=Re,oe.needsLights&&($e.ambientLightColor.value=$.state.ambient,$e.lightProbe.value=$.state.probe,$e.directionalLights.value=$.state.directional,$e.directionalLightShadows.value=$.state.directionalShadow,$e.spotLights.value=$.state.spot,$e.spotLightShadows.value=$.state.spotShadow,$e.rectAreaLights.value=$.state.rectArea,$e.ltc_1.value=$.state.rectAreaLTC1,$e.ltc_2.value=$.state.rectAreaLTC2,$e.pointLights.value=$.state.point,$e.pointLightShadows.value=$.state.pointShadow,$e.hemisphereLights.value=$.state.hemi,$e.directionalShadowMap.value=$.state.directionalShadowMap,$e.directionalShadowMatrix.value=$.state.directionalShadowMatrix,$e.spotShadowMap.value=$.state.spotShadowMap,$e.spotLightMatrix.value=$.state.spotLightMatrix,$e.spotLightMap.value=$.state.spotLightMap,$e.pointShadowMap.value=$.state.pointShadowMap,$e.pointShadowMatrix.value=$.state.pointShadowMatrix),oe.currentProgram=ht,oe.uniformsList=null,ht}function xa(P){if(P.uniformsList===null){const Y=P.currentProgram.getUniforms();P.uniformsList=ec.seqWithValue(Y.seq,P.uniforms)}return P.uniformsList}function Ci(P,Y){const se=Qe.get(P);se.outputColorSpace=Y.outputColorSpace,se.batching=Y.batching,se.batchingColor=Y.batchingColor,se.instancing=Y.instancing,se.instancingColor=Y.instancingColor,se.instancingMorph=Y.instancingMorph,se.skinning=Y.skinning,se.morphTargets=Y.morphTargets,se.morphNormals=Y.morphNormals,se.morphColors=Y.morphColors,se.morphTargetsCount=Y.morphTargetsCount,se.numClippingPlanes=Y.numClippingPlanes,se.numIntersection=Y.numClipIntersection,se.vertexAlphas=Y.vertexAlphas,se.vertexTangents=Y.vertexTangents,se.toneMapping=Y.toneMapping}function Ma(P,Y,se,oe,$){Y.isScene!==!0&&(Y=ot),U.resetTextureUnits();const Pe=Y.fog,Re=oe.isMeshStandardMaterial?Y.environment:null,Ye=F===null?w.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:vo,Xe=(oe.isMeshStandardMaterial?te:C).get(oe.envMap||Re),ct=oe.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,ht=!!se.attributes.tangent&&(!!oe.normalMap||oe.anisotropy>0),$e=!!se.morphAttributes.position,wt=!!se.morphAttributes.normal,Pt=!!se.morphAttributes.color;let St=Br;oe.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(St=w.toneMapping);const xn=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,gt=xn!==void 0?xn.length:0,Je=Qe.get(oe),hi=y.state.lights;if(pe===!0&&(j===!0||P!==A)){const Pn=P===A&&oe.id===b;Ae.setState(oe,P,Pn)}let Rt=!1;oe.version===Je.__version?(Je.needsLights&&Je.lightsStateVersion!==hi.state.version||Je.outputColorSpace!==Ye||$.isBatchedMesh&&Je.batching===!1||!$.isBatchedMesh&&Je.batching===!0||$.isBatchedMesh&&Je.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&Je.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&Je.instancing===!1||!$.isInstancedMesh&&Je.instancing===!0||$.isSkinnedMesh&&Je.skinning===!1||!$.isSkinnedMesh&&Je.skinning===!0||$.isInstancedMesh&&Je.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Je.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Je.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Je.instancingMorph===!1&&$.morphTexture!==null||Je.envMap!==Xe||oe.fog===!0&&Je.fog!==Pe||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==Ae.numPlanes||Je.numIntersection!==Ae.numIntersection)||Je.vertexAlphas!==ct||Je.vertexTangents!==ht||Je.morphTargets!==$e||Je.morphNormals!==wt||Je.morphColors!==Pt||Je.toneMapping!==St||Je.morphTargetsCount!==gt)&&(Rt=!0):(Rt=!0,Je.__version=oe.version);let Mn=Je.currentProgram;Rt===!0&&(Mn=Ms(oe,Y,$));let di=!1,nn=!1,Ri=!1;const Bt=Mn.getUniforms(),ti=Je.uniforms;if(et.useProgram(Mn.program)&&(di=!0,nn=!0,Ri=!0),oe.id!==b&&(b=oe.id,nn=!0),di||A!==P){et.buffers.depth.getReversed()?(Z.copy(P.projectionMatrix),py(Z),my(Z),Bt.setValue(W,"projectionMatrix",Z)):Bt.setValue(W,"projectionMatrix",P.projectionMatrix),Bt.setValue(W,"viewMatrix",P.matrixWorldInverse);const ni=Bt.map.cameraPosition;ni!==void 0&&ni.setValue(W,xe.setFromMatrixPosition(P.matrixWorld)),mt.logarithmicDepthBuffer&&Bt.setValue(W,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(oe.isMeshPhongMaterial||oe.isMeshToonMaterial||oe.isMeshLambertMaterial||oe.isMeshBasicMaterial||oe.isMeshStandardMaterial||oe.isShaderMaterial)&&Bt.setValue(W,"isOrthographic",P.isOrthographicCamera===!0),A!==P&&(A=P,nn=!0,Ri=!0)}if($.isSkinnedMesh){Bt.setOptional(W,$,"bindMatrix"),Bt.setOptional(W,$,"bindMatrixInverse");const Pn=$.skeleton;Pn&&(Pn.boneTexture===null&&Pn.computeBoneTexture(),Bt.setValue(W,"boneTexture",Pn.boneTexture,U))}$.isBatchedMesh&&(Bt.setOptional(W,$,"batchingTexture"),Bt.setValue(W,"batchingTexture",$._matricesTexture,U),Bt.setOptional(W,$,"batchingIdTexture"),Bt.setValue(W,"batchingIdTexture",$._indirectTexture,U),Bt.setOptional(W,$,"batchingColorTexture"),$._colorsTexture!==null&&Bt.setValue(W,"batchingColorTexture",$._colorsTexture,U));const zi=se.morphAttributes;if((zi.position!==void 0||zi.normal!==void 0||zi.color!==void 0)&&lt.update($,se,Mn),(nn||Je.receiveShadow!==$.receiveShadow)&&(Je.receiveShadow=$.receiveShadow,Bt.setValue(W,"receiveShadow",$.receiveShadow)),oe.isMeshGouraudMaterial&&oe.envMap!==null&&(ti.envMap.value=Xe,ti.flipEnvMap.value=Xe.isCubeTexture&&Xe.isRenderTargetTexture===!1?-1:1),oe.isMeshStandardMaterial&&oe.envMap===null&&Y.environment!==null&&(ti.envMapIntensity.value=Y.environmentIntensity),nn&&(Bt.setValue(W,"toneMappingExposure",w.toneMappingExposure),Je.needsLights&&Sa(ti,Ri),Pe&&oe.fog===!0&&Ee.refreshFogUniforms(ti,Pe),Ee.refreshMaterialUniforms(ti,oe,H,fe,y.state.transmissionRenderTarget[P.id]),ec.upload(W,xa(Je),ti,U)),oe.isShaderMaterial&&oe.uniformsNeedUpdate===!0&&(ec.upload(W,xa(Je),ti,U),oe.uniformsNeedUpdate=!1),oe.isSpriteMaterial&&Bt.setValue(W,"center",$.center),Bt.setValue(W,"modelViewMatrix",$.modelViewMatrix),Bt.setValue(W,"normalMatrix",$.normalMatrix),Bt.setValue(W,"modelMatrix",$.matrixWorld),oe.isShaderMaterial||oe.isRawShaderMaterial){const Pn=oe.uniformsGroups;for(let ni=0,kn=Pn.length;ni<kn;ni++){const wa=Pn[ni];q.update(wa,Mn),q.bind(wa,Mn)}}return Mn}function Sa(P,Y){P.ambientLightColor.needsUpdate=Y,P.lightProbe.needsUpdate=Y,P.directionalLights.needsUpdate=Y,P.directionalLightShadows.needsUpdate=Y,P.pointLights.needsUpdate=Y,P.pointLightShadows.needsUpdate=Y,P.spotLights.needsUpdate=Y,P.spotLightShadows.needsUpdate=Y,P.rectAreaLights.needsUpdate=Y,P.hemisphereLights.needsUpdate=Y}function hc(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(P,Y,se){Qe.get(P.texture).__webglTexture=Y,Qe.get(P.depthTexture).__webglTexture=se;const oe=Qe.get(P);oe.__hasExternalTextures=!0,oe.__autoAllocateDepthBuffer=se===void 0,oe.__autoAllocateDepthBuffer||vt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),oe.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,Y){const se=Qe.get(P);se.__webglFramebuffer=Y,se.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(P,Y=0,se=0){F=P,D=Y,I=se;let oe=!0,$=null,Pe=!1,Re=!1;if(P){const Xe=Qe.get(P);if(Xe.__useDefaultFramebuffer!==void 0)et.bindFramebuffer(W.FRAMEBUFFER,null),oe=!1;else if(Xe.__webglFramebuffer===void 0)U.setupRenderTarget(P);else if(Xe.__hasExternalTextures)U.rebindTextures(P,Qe.get(P.texture).__webglTexture,Qe.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const $e=P.depthTexture;if(Xe.__boundDepthTexture!==$e){if($e!==null&&Qe.has($e)&&(P.width!==$e.image.width||P.height!==$e.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");U.setupDepthRenderbuffer(P)}}const ct=P.texture;(ct.isData3DTexture||ct.isDataArrayTexture||ct.isCompressedArrayTexture)&&(Re=!0);const ht=Qe.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(ht[Y])?$=ht[Y][se]:$=ht[Y],Pe=!0):P.samples>0&&U.useMultisampledRTT(P)===!1?$=Qe.get(P).__webglMultisampledFramebuffer:Array.isArray(ht)?$=ht[se]:$=ht,z.copy(P.viewport),J.copy(P.scissor),K=P.scissorTest}else z.copy(k).multiplyScalar(H).floor(),J.copy(ie).multiplyScalar(H).floor(),K=De;if(et.bindFramebuffer(W.FRAMEBUFFER,$)&&oe&&et.drawBuffers(P,$),et.viewport(z),et.scissor(J),et.setScissorTest(K),Pe){const Xe=Qe.get(P.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Xe.__webglTexture,se)}else if(Re){const Xe=Qe.get(P.texture),ct=Y||0;W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,Xe.__webglTexture,se||0,ct)}b=-1},this.readRenderTargetPixels=function(P,Y,se,oe,$,Pe,Re){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ye=Qe.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Re!==void 0&&(Ye=Ye[Re]),Ye){et.bindFramebuffer(W.FRAMEBUFFER,Ye);try{const Xe=P.texture,ct=Xe.format,ht=Xe.type;if(!mt.textureFormatReadable(ct)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!mt.textureTypeReadable(ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=P.width-oe&&se>=0&&se<=P.height-$&&W.readPixels(Y,se,oe,$,ft.convert(ct),ft.convert(ht),Pe)}finally{const Xe=F!==null?Qe.get(F).__webglFramebuffer:null;et.bindFramebuffer(W.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(P,Y,se,oe,$,Pe,Re){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ye=Qe.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Re!==void 0&&(Ye=Ye[Re]),Ye){const Xe=P.texture,ct=Xe.format,ht=Xe.type;if(!mt.textureFormatReadable(ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!mt.textureTypeReadable(ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Y>=0&&Y<=P.width-oe&&se>=0&&se<=P.height-$){et.bindFramebuffer(W.FRAMEBUFFER,Ye);const $e=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,$e),W.bufferData(W.PIXEL_PACK_BUFFER,Pe.byteLength,W.STREAM_READ),W.readPixels(Y,se,oe,$,ft.convert(ct),ft.convert(ht),0);const wt=F!==null?Qe.get(F).__webglFramebuffer:null;et.bindFramebuffer(W.FRAMEBUFFER,wt);const Pt=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await fy(W,Pt,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,$e),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Pe),W.deleteBuffer($e),W.deleteSync(Pt),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,Y=null,se=0){P.isTexture!==!0&&(aa("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Y=arguments[0]||null,P=arguments[1]);const oe=Math.pow(2,-se),$=Math.floor(P.image.width*oe),Pe=Math.floor(P.image.height*oe),Re=Y!==null?Y.x:0,Ye=Y!==null?Y.y:0;U.setTexture2D(P,0),W.copyTexSubImage2D(W.TEXTURE_2D,se,0,0,Re,Ye,$,Pe),et.unbindTexture()},this.copyTextureToTexture=function(P,Y,se=null,oe=null,$=0){P.isTexture!==!0&&(aa("WebGLRenderer: copyTextureToTexture function signature has changed."),oe=arguments[0]||null,P=arguments[1],Y=arguments[2],$=arguments[3]||0,se=null);let Pe,Re,Ye,Xe,ct,ht,$e,wt,Pt;const St=P.isCompressedTexture?P.mipmaps[$]:P.image;se!==null?(Pe=se.max.x-se.min.x,Re=se.max.y-se.min.y,Ye=se.isBox3?se.max.z-se.min.z:1,Xe=se.min.x,ct=se.min.y,ht=se.isBox3?se.min.z:0):(Pe=St.width,Re=St.height,Ye=St.depth||1,Xe=0,ct=0,ht=0),oe!==null?($e=oe.x,wt=oe.y,Pt=oe.z):($e=0,wt=0,Pt=0);const xn=ft.convert(Y.format),gt=ft.convert(Y.type);let Je;Y.isData3DTexture?(U.setTexture3D(Y,0),Je=W.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(U.setTexture2DArray(Y,0),Je=W.TEXTURE_2D_ARRAY):(U.setTexture2D(Y,0),Je=W.TEXTURE_2D),W.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,Y.flipY),W.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),W.pixelStorei(W.UNPACK_ALIGNMENT,Y.unpackAlignment);const hi=W.getParameter(W.UNPACK_ROW_LENGTH),Rt=W.getParameter(W.UNPACK_IMAGE_HEIGHT),Mn=W.getParameter(W.UNPACK_SKIP_PIXELS),di=W.getParameter(W.UNPACK_SKIP_ROWS),nn=W.getParameter(W.UNPACK_SKIP_IMAGES);W.pixelStorei(W.UNPACK_ROW_LENGTH,St.width),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,St.height),W.pixelStorei(W.UNPACK_SKIP_PIXELS,Xe),W.pixelStorei(W.UNPACK_SKIP_ROWS,ct),W.pixelStorei(W.UNPACK_SKIP_IMAGES,ht);const Ri=P.isDataArrayTexture||P.isData3DTexture,Bt=Y.isDataArrayTexture||Y.isData3DTexture;if(P.isRenderTargetTexture||P.isDepthTexture){const ti=Qe.get(P),zi=Qe.get(Y),Pn=Qe.get(ti.__renderTarget),ni=Qe.get(zi.__renderTarget);et.bindFramebuffer(W.READ_FRAMEBUFFER,Pn.__webglFramebuffer),et.bindFramebuffer(W.DRAW_FRAMEBUFFER,ni.__webglFramebuffer);for(let kn=0;kn<Ye;kn++)Ri&&W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Qe.get(P).__webglTexture,$,ht+kn),P.isDepthTexture?(Bt&&W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Qe.get(Y).__webglTexture,$,Pt+kn),W.blitFramebuffer(Xe,ct,Pe,Re,$e,wt,Pe,Re,W.DEPTH_BUFFER_BIT,W.NEAREST)):Bt?W.copyTexSubImage3D(Je,$,$e,wt,Pt+kn,Xe,ct,Pe,Re):W.copyTexSubImage2D(Je,$,$e,wt,Pt+kn,Xe,ct,Pe,Re);et.bindFramebuffer(W.READ_FRAMEBUFFER,null),et.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Bt?P.isDataTexture||P.isData3DTexture?W.texSubImage3D(Je,$,$e,wt,Pt,Pe,Re,Ye,xn,gt,St.data):Y.isCompressedArrayTexture?W.compressedTexSubImage3D(Je,$,$e,wt,Pt,Pe,Re,Ye,xn,St.data):W.texSubImage3D(Je,$,$e,wt,Pt,Pe,Re,Ye,xn,gt,St):P.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,$,$e,wt,Pe,Re,xn,gt,St.data):P.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,$,$e,wt,St.width,St.height,xn,St.data):W.texSubImage2D(W.TEXTURE_2D,$,$e,wt,Pe,Re,xn,gt,St);W.pixelStorei(W.UNPACK_ROW_LENGTH,hi),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Rt),W.pixelStorei(W.UNPACK_SKIP_PIXELS,Mn),W.pixelStorei(W.UNPACK_SKIP_ROWS,di),W.pixelStorei(W.UNPACK_SKIP_IMAGES,nn),$===0&&Y.generateMipmaps&&W.generateMipmap(Je),et.unbindTexture()},this.copyTextureToTexture3D=function(P,Y,se=null,oe=null,$=0){return P.isTexture!==!0&&(aa("WebGLRenderer: copyTextureToTexture3D function signature has changed."),se=arguments[0]||null,oe=arguments[1]||null,P=arguments[2],Y=arguments[3],$=arguments[4]||0),aa('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,Y,se,oe,$)},this.initRenderTarget=function(P){Qe.get(P).__webglFramebuffer===void 0&&U.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?U.setTextureCube(P,0):P.isData3DTexture?U.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?U.setTexture2DArray(P,0):U.setTexture2D(P,0),et.unbindTexture()},this.resetState=function(){D=0,I=0,F=null,et.reset(),Nt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return rr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=At._getDrawingBufferColorSpace(e),t.unpackColorSpace=At._getUnpackColorSpace()}}class Ad{constructor(e,t=1,r=1e3){this.isFog=!0,this.name="",this.color=new at(e),this.near=t,this.far=r}clone(){return new Ad(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Tw extends mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ui,this.environmentIntensity=1,this.environmentRotation=new Ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class s0 extends xo{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new at(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const ug=new Xt,pd=new Wg,Xl=new lc,ql=new G;class Aw extends mn{constructor(e=new Rn,t=new s0){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const r=this.geometry,o=this.matrixWorld,l=e.params.Points.threshold,u=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),Xl.copy(r.boundingSphere),Xl.applyMatrix4(o),Xl.radius+=l,e.ray.intersectsSphere(Xl)===!1)return;ug.copy(o).invert(),pd.copy(e.ray).applyMatrix4(ug);const h=l/((this.scale.x+this.scale.y+this.scale.z)/3),f=h*h,p=r.index,_=r.attributes.position;if(p!==null){const x=Math.max(0,u.start),g=Math.min(p.count,u.start+u.count);for(let S=x,E=g;S<E;S++){const M=p.getX(S);ql.fromBufferAttribute(_,M),hg(ql,M,f,o,e,t,this)}}else{const x=Math.max(0,u.start),g=Math.min(_.count,u.start+u.count);for(let S=x,E=g;S<E;S++)ql.fromBufferAttribute(_,S),hg(ql,S,f,o,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=o.length;l<u;l++){const h=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=l}}}}}function hg(s,e,t,r,o,l,u){const h=pd.distanceSqToPoint(s);if(h<t){const f=new G;pd.closestPointToPoint(s,f),f.applyMatrix4(r);const p=o.ray.origin.distanceTo(f);if(p<o.near||p>o.far)return;l.push({distance:p,distanceToRay:Math.sqrt(h),point:f,index:e,face:null,faceIndex:null,barycoord:null,object:u})}}class Cw extends Fn{constructor(e,t,r,o,l,u,h,f,p){super(e,t,r,o,l,u,h,f,p),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Fi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const r=this.getUtoTmapping(e);return this.getPoint(r,t)}getPoints(e=5){const t=[];for(let r=0;r<=e;r++)t.push(this.getPoint(r/e));return t}getSpacedPoints(e=5){const t=[];for(let r=0;r<=e;r++)t.push(this.getPointAt(r/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let r,o=this.getPoint(0),l=0;t.push(0);for(let u=1;u<=e;u++)r=this.getPoint(u/e),l+=r.distanceTo(o),t.push(l),o=r;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const r=this.getLengths();let o=0;const l=r.length;let u;t?u=t:u=e*r[l-1];let h=0,f=l-1,p;for(;h<=f;)if(o=Math.floor(h+(f-h)/2),p=r[o]-u,p<0)h=o+1;else if(p>0)f=o-1;else{f=o;break}if(o=f,r[o]===u)return o/(l-1);const m=r[o],x=r[o+1]-m,g=(u-m)/x;return(o+g)/(l-1)}getTangent(e,t){let o=e-1e-4,l=e+1e-4;o<0&&(o=0),l>1&&(l=1);const u=this.getPoint(o),h=this.getPoint(l),f=t||(u.isVector2?new Ve:new G);return f.copy(h).sub(u).normalize(),f}getTangentAt(e,t){const r=this.getUtoTmapping(e);return this.getTangent(r,t)}computeFrenetFrames(e,t){const r=new G,o=[],l=[],u=[],h=new G,f=new Xt;for(let g=0;g<=e;g++){const S=g/e;o[g]=this.getTangentAt(S,new G)}l[0]=new G,u[0]=new G;let p=Number.MAX_VALUE;const m=Math.abs(o[0].x),_=Math.abs(o[0].y),x=Math.abs(o[0].z);m<=p&&(p=m,r.set(1,0,0)),_<=p&&(p=_,r.set(0,1,0)),x<=p&&r.set(0,0,1),h.crossVectors(o[0],r).normalize(),l[0].crossVectors(o[0],h),u[0].crossVectors(o[0],l[0]);for(let g=1;g<=e;g++){if(l[g]=l[g-1].clone(),u[g]=u[g-1].clone(),h.crossVectors(o[g-1],o[g]),h.length()>Number.EPSILON){h.normalize();const S=Math.acos(pn(o[g-1].dot(o[g]),-1,1));l[g].applyMatrix4(f.makeRotationAxis(h,S))}u[g].crossVectors(o[g],l[g])}if(t===!0){let g=Math.acos(pn(l[0].dot(l[e]),-1,1));g/=e,o[0].dot(h.crossVectors(l[0],l[e]))>0&&(g=-g);for(let S=1;S<=e;S++)l[S].applyMatrix4(f.makeRotationAxis(o[S],g*S)),u[S].crossVectors(o[S],l[S])}return{tangents:o,normals:l,binormals:u}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Cd extends Fi{constructor(e=0,t=0,r=1,o=1,l=0,u=Math.PI*2,h=!1,f=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=r,this.yRadius=o,this.aStartAngle=l,this.aEndAngle=u,this.aClockwise=h,this.aRotation=f}getPoint(e,t=new Ve){const r=t,o=Math.PI*2;let l=this.aEndAngle-this.aStartAngle;const u=Math.abs(l)<Number.EPSILON;for(;l<0;)l+=o;for(;l>o;)l-=o;l<Number.EPSILON&&(u?l=0:l=o),this.aClockwise===!0&&!u&&(l===o?l=-o:l=l-o);const h=this.aStartAngle+e*l;let f=this.aX+this.xRadius*Math.cos(h),p=this.aY+this.yRadius*Math.sin(h);if(this.aRotation!==0){const m=Math.cos(this.aRotation),_=Math.sin(this.aRotation),x=f-this.aX,g=p-this.aY;f=x*m-g*_+this.aX,p=x*_+g*m+this.aY}return r.set(f,p)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Rw extends Cd{constructor(e,t,r,o,l,u){super(e,t,r,r,o,l,u),this.isArcCurve=!0,this.type="ArcCurve"}}function Rd(){let s=0,e=0,t=0,r=0;function o(l,u,h,f){s=l,e=h,t=-3*l+3*u-2*h-f,r=2*l-2*u+h+f}return{initCatmullRom:function(l,u,h,f,p){o(u,h,p*(h-l),p*(f-u))},initNonuniformCatmullRom:function(l,u,h,f,p,m,_){let x=(u-l)/p-(h-l)/(p+m)+(h-u)/m,g=(h-u)/m-(f-u)/(m+_)+(f-h)/_;x*=m,g*=m,o(u,h,x,g)},calc:function(l){const u=l*l,h=u*l;return s+e*l+t*u+r*h}}}const Yl=new G,Sh=new Rd,wh=new Rd,Eh=new Rd;class bw extends Fi{constructor(e=[],t=!1,r="centripetal",o=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=r,this.tension=o}getPoint(e,t=new G){const r=t,o=this.points,l=o.length,u=(l-(this.closed?0:1))*e;let h=Math.floor(u),f=u-h;this.closed?h+=h>0?0:(Math.floor(Math.abs(h)/l)+1)*l:f===0&&h===l-1&&(h=l-2,f=1);let p,m;this.closed||h>0?p=o[(h-1)%l]:(Yl.subVectors(o[0],o[1]).add(o[0]),p=Yl);const _=o[h%l],x=o[(h+1)%l];if(this.closed||h+2<l?m=o[(h+2)%l]:(Yl.subVectors(o[l-1],o[l-2]).add(o[l-1]),m=Yl),this.curveType==="centripetal"||this.curveType==="chordal"){const g=this.curveType==="chordal"?.5:.25;let S=Math.pow(p.distanceToSquared(_),g),E=Math.pow(_.distanceToSquared(x),g),M=Math.pow(x.distanceToSquared(m),g);E<1e-4&&(E=1),S<1e-4&&(S=E),M<1e-4&&(M=E),Sh.initNonuniformCatmullRom(p.x,_.x,x.x,m.x,S,E,M),wh.initNonuniformCatmullRom(p.y,_.y,x.y,m.y,S,E,M),Eh.initNonuniformCatmullRom(p.z,_.z,x.z,m.z,S,E,M)}else this.curveType==="catmullrom"&&(Sh.initCatmullRom(p.x,_.x,x.x,m.x,this.tension),wh.initCatmullRom(p.y,_.y,x.y,m.y,this.tension),Eh.initCatmullRom(p.z,_.z,x.z,m.z,this.tension));return r.set(Sh.calc(f),wh.calc(f),Eh.calc(f)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const o=e.points[t];this.points.push(o.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){const o=this.points[t];e.points.push(o.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const o=e.points[t];this.points.push(new G().fromArray(o))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function dg(s,e,t,r,o){const l=(r-e)*.5,u=(o-t)*.5,h=s*s,f=s*h;return(2*t-2*r+l+u)*f+(-3*t+3*r-2*l-u)*h+l*s+t}function Pw(s,e){const t=1-s;return t*t*e}function Lw(s,e){return 2*(1-s)*s*e}function Nw(s,e){return s*s*e}function da(s,e,t,r){return Pw(s,e)+Lw(s,t)+Nw(s,r)}function Dw(s,e){const t=1-s;return t*t*t*e}function Iw(s,e){const t=1-s;return 3*t*t*s*e}function Uw(s,e){return 3*(1-s)*s*s*e}function Fw(s,e){return s*s*s*e}function fa(s,e,t,r,o){return Dw(s,e)+Iw(s,t)+Uw(s,r)+Fw(s,o)}class o0 extends Fi{constructor(e=new Ve,t=new Ve,r=new Ve,o=new Ve){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=r,this.v3=o}getPoint(e,t=new Ve){const r=t,o=this.v0,l=this.v1,u=this.v2,h=this.v3;return r.set(fa(e,o.x,l.x,u.x,h.x),fa(e,o.y,l.y,u.y,h.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Ow extends Fi{constructor(e=new G,t=new G,r=new G,o=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=r,this.v3=o}getPoint(e,t=new G){const r=t,o=this.v0,l=this.v1,u=this.v2,h=this.v3;return r.set(fa(e,o.x,l.x,u.x,h.x),fa(e,o.y,l.y,u.y,h.y),fa(e,o.z,l.z,u.z,h.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class a0 extends Fi{constructor(e=new Ve,t=new Ve){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ve){const r=t;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ve){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class kw extends Fi{constructor(e=new G,t=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new G){const r=t;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class l0 extends Fi{constructor(e=new Ve,t=new Ve,r=new Ve){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=r}getPoint(e,t=new Ve){const r=t,o=this.v0,l=this.v1,u=this.v2;return r.set(da(e,o.x,l.x,u.x),da(e,o.y,l.y,u.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class zw extends Fi{constructor(e=new G,t=new G,r=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=r}getPoint(e,t=new G){const r=t,o=this.v0,l=this.v1,u=this.v2;return r.set(da(e,o.x,l.x,u.x),da(e,o.y,l.y,u.y),da(e,o.z,l.z,u.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class c0 extends Fi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ve){const r=t,o=this.points,l=(o.length-1)*e,u=Math.floor(l),h=l-u,f=o[u===0?u:u-1],p=o[u],m=o[u>o.length-2?o.length-1:u+1],_=o[u>o.length-3?o.length-1:u+2];return r.set(dg(h,f.x,p.x,m.x,_.x),dg(h,f.y,p.y,m.y,_.y)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const o=e.points[t];this.points.push(o.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){const o=this.points[t];e.points.push(o.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const o=e.points[t];this.points.push(new Ve().fromArray(o))}return this}}var fg=Object.freeze({__proto__:null,ArcCurve:Rw,CatmullRomCurve3:bw,CubicBezierCurve:o0,CubicBezierCurve3:Ow,EllipseCurve:Cd,LineCurve:a0,LineCurve3:kw,QuadraticBezierCurve:l0,QuadraticBezierCurve3:zw,SplineCurve:c0});class Bw extends Fi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const r=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new fg[r](t,e))}return this}getPoint(e,t){const r=e*this.getLength(),o=this.getCurveLengths();let l=0;for(;l<o.length;){if(o[l]>=r){const u=o[l]-r,h=this.curves[l],f=h.getLength(),p=f===0?0:1-u/f;return h.getPointAt(p,t)}l++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let r=0,o=this.curves.length;r<o;r++)t+=this.curves[r].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let r=0;r<=e;r++)t.push(this.getPoint(r/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let r;for(let o=0,l=this.curves;o<l.length;o++){const u=l[o],h=u.isEllipseCurve?e*2:u.isLineCurve||u.isLineCurve3?1:u.isSplineCurve?e*u.points.length:e,f=u.getPoints(h);for(let p=0;p<f.length;p++){const m=f[p];r&&r.equals(m)||(t.push(m),r=m)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,r=e.curves.length;t<r;t++){const o=e.curves[t];this.curves.push(o.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,r=this.curves.length;t<r;t++){const o=this.curves[t];e.curves.push(o.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,r=e.curves.length;t<r;t++){const o=e.curves[t];this.curves.push(new fg[o.type]().fromJSON(o))}return this}}class Gw extends Bw{constructor(e){super(),this.type="Path",this.currentPoint=new Ve,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,r=e.length;t<r;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const r=new a0(this.currentPoint.clone(),new Ve(e,t));return this.curves.push(r),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,r,o){const l=new l0(this.currentPoint.clone(),new Ve(e,t),new Ve(r,o));return this.curves.push(l),this.currentPoint.set(r,o),this}bezierCurveTo(e,t,r,o,l,u){const h=new o0(this.currentPoint.clone(),new Ve(e,t),new Ve(r,o),new Ve(l,u));return this.curves.push(h),this.currentPoint.set(l,u),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),r=new c0(t);return this.curves.push(r),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,r,o,l,u){const h=this.currentPoint.x,f=this.currentPoint.y;return this.absarc(e+h,t+f,r,o,l,u),this}absarc(e,t,r,o,l,u){return this.absellipse(e,t,r,r,o,l,u),this}ellipse(e,t,r,o,l,u,h,f){const p=this.currentPoint.x,m=this.currentPoint.y;return this.absellipse(e+p,t+m,r,o,l,u,h,f),this}absellipse(e,t,r,o,l,u,h,f){const p=new Cd(e,t,r,o,l,u,h,f);if(this.curves.length>0){const _=p.getPoint(0);_.equals(this.currentPoint)||this.lineTo(_.x,_.y)}this.curves.push(p);const m=p.getPoint(1);return this.currentPoint.copy(m),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class bd extends Rn{constructor(e=[new Ve(0,-.5),new Ve(.5,0),new Ve(0,.5)],t=12,r=0,o=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:r,phiLength:o},t=Math.floor(t),o=pn(o,0,Math.PI*2);const l=[],u=[],h=[],f=[],p=[],m=1/t,_=new G,x=new Ve,g=new G,S=new G,E=new G;let M=0,y=0;for(let R=0;R<=e.length-1;R++)switch(R){case 0:M=e[R+1].x-e[R].x,y=e[R+1].y-e[R].y,g.x=y*1,g.y=-M,g.z=y*0,E.copy(g),g.normalize(),f.push(g.x,g.y,g.z);break;case e.length-1:f.push(E.x,E.y,E.z);break;default:M=e[R+1].x-e[R].x,y=e[R+1].y-e[R].y,g.x=y*1,g.y=-M,g.z=y*0,S.copy(g),g.x+=E.x,g.y+=E.y,g.z+=E.z,g.normalize(),f.push(g.x,g.y,g.z),E.copy(S)}for(let R=0;R<=t;R++){const N=r+R*m*o,w=Math.sin(N),B=Math.cos(N);for(let D=0;D<=e.length-1;D++){_.x=e[D].x*w,_.y=e[D].y,_.z=e[D].x*B,u.push(_.x,_.y,_.z),x.x=R/t,x.y=D/(e.length-1),h.push(x.x,x.y);const I=f[3*D+0]*w,F=f[3*D+1],b=f[3*D+0]*B;p.push(I,F,b)}}for(let R=0;R<t;R++)for(let N=0;N<e.length-1;N++){const w=N+R*e.length,B=w,D=w+e.length,I=w+e.length+1,F=w+1;l.push(B,D,F),l.push(I,F,D)}this.setIndex(l),this.setAttribute("position",new zt(u,3)),this.setAttribute("uv",new zt(h,2)),this.setAttribute("normal",new zt(p,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bd(e.points,e.segments,e.phiStart,e.phiLength)}}class yn extends bd{constructor(e=1,t=1,r=4,o=8){const l=new Gw;l.absarc(0,-t/2,e,Math.PI*1.5,0),l.absarc(0,t/2,e,0,Math.PI*.5),super(l.getPoints(r),o),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:r,radialSegments:o}}static fromJSON(e){return new yn(e.radius,e.length,e.capSegments,e.radialSegments)}}class rc extends Rn{constructor(e=1,t=32,r=0,o=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:r,thetaLength:o},t=Math.max(3,t);const l=[],u=[],h=[],f=[],p=new G,m=new Ve;u.push(0,0,0),h.push(0,0,1),f.push(.5,.5);for(let _=0,x=3;_<=t;_++,x+=3){const g=r+_/t*o;p.x=e*Math.cos(g),p.y=e*Math.sin(g),u.push(p.x,p.y,p.z),h.push(0,0,1),m.x=(u[x]/e+1)/2,m.y=(u[x+1]/e+1)/2,f.push(m.x,m.y)}for(let _=1;_<=t;_++)l.push(_,_+1,0);this.setIndex(l),this.setAttribute("position",new zt(u,3)),this.setAttribute("normal",new zt(h,3)),this.setAttribute("uv",new zt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rc(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class fn extends Rn{constructor(e=1,t=1,r=1,o=32,l=1,u=!1,h=0,f=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:r,radialSegments:o,heightSegments:l,openEnded:u,thetaStart:h,thetaLength:f};const p=this;o=Math.floor(o),l=Math.floor(l);const m=[],_=[],x=[],g=[];let S=0;const E=[],M=r/2;let y=0;R(),u===!1&&(e>0&&N(!0),t>0&&N(!1)),this.setIndex(m),this.setAttribute("position",new zt(_,3)),this.setAttribute("normal",new zt(x,3)),this.setAttribute("uv",new zt(g,2));function R(){const w=new G,B=new G;let D=0;const I=(t-e)/r;for(let F=0;F<=l;F++){const b=[],A=F/l,z=A*(t-e)+e;for(let J=0;J<=o;J++){const K=J/o,le=K*f+h,me=Math.sin(le),ae=Math.cos(le);B.x=z*me,B.y=-A*r+M,B.z=z*ae,_.push(B.x,B.y,B.z),w.set(me,I,ae).normalize(),x.push(w.x,w.y,w.z),g.push(K,1-A),b.push(S++)}E.push(b)}for(let F=0;F<o;F++)for(let b=0;b<l;b++){const A=E[b][F],z=E[b+1][F],J=E[b+1][F+1],K=E[b][F+1];(e>0||b!==0)&&(m.push(A,z,K),D+=3),(t>0||b!==l-1)&&(m.push(z,J,K),D+=3)}p.addGroup(y,D,0),y+=D}function N(w){const B=S,D=new Ve,I=new G;let F=0;const b=w===!0?e:t,A=w===!0?1:-1;for(let J=1;J<=o;J++)_.push(0,M*A,0),x.push(0,A,0),g.push(.5,.5),S++;const z=S;for(let J=0;J<=o;J++){const le=J/o*f+h,me=Math.cos(le),ae=Math.sin(le);I.x=b*ae,I.y=M*A,I.z=b*me,_.push(I.x,I.y,I.z),x.push(0,A,0),D.x=me*.5+.5,D.y=ae*.5*A+.5,g.push(D.x,D.y),S++}for(let J=0;J<o;J++){const K=B+J,le=z+J;w===!0?m.push(le,le+1,K):m.push(le+1,le,K),F+=3}p.addGroup(y,F,w===!0?1:2),y+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class er extends fn{constructor(e=1,t=1,r=32,o=1,l=!1,u=0,h=Math.PI*2){super(0,e,t,r,o,l,u,h),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:r,heightSegments:o,openEnded:l,thetaStart:u,thetaLength:h}}static fromJSON(e){return new er(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class uc extends Rn{constructor(e=[],t=[],r=1,o=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:r,detail:o};const l=[],u=[];h(o),p(r),m(),this.setAttribute("position",new zt(l,3)),this.setAttribute("normal",new zt(l.slice(),3)),this.setAttribute("uv",new zt(u,2)),o===0?this.computeVertexNormals():this.normalizeNormals();function h(R){const N=new G,w=new G,B=new G;for(let D=0;D<t.length;D+=3)g(t[D+0],N),g(t[D+1],w),g(t[D+2],B),f(N,w,B,R)}function f(R,N,w,B){const D=B+1,I=[];for(let F=0;F<=D;F++){I[F]=[];const b=R.clone().lerp(w,F/D),A=N.clone().lerp(w,F/D),z=D-F;for(let J=0;J<=z;J++)J===0&&F===D?I[F][J]=b:I[F][J]=b.clone().lerp(A,J/z)}for(let F=0;F<D;F++)for(let b=0;b<2*(D-F)-1;b++){const A=Math.floor(b/2);b%2===0?(x(I[F][A+1]),x(I[F+1][A]),x(I[F][A])):(x(I[F][A+1]),x(I[F+1][A+1]),x(I[F+1][A]))}}function p(R){const N=new G;for(let w=0;w<l.length;w+=3)N.x=l[w+0],N.y=l[w+1],N.z=l[w+2],N.normalize().multiplyScalar(R),l[w+0]=N.x,l[w+1]=N.y,l[w+2]=N.z}function m(){const R=new G;for(let N=0;N<l.length;N+=3){R.x=l[N+0],R.y=l[N+1],R.z=l[N+2];const w=M(R)/2/Math.PI+.5,B=y(R)/Math.PI+.5;u.push(w,1-B)}S(),_()}function _(){for(let R=0;R<u.length;R+=6){const N=u[R+0],w=u[R+2],B=u[R+4],D=Math.max(N,w,B),I=Math.min(N,w,B);D>.9&&I<.1&&(N<.2&&(u[R+0]+=1),w<.2&&(u[R+2]+=1),B<.2&&(u[R+4]+=1))}}function x(R){l.push(R.x,R.y,R.z)}function g(R,N){const w=R*3;N.x=e[w+0],N.y=e[w+1],N.z=e[w+2]}function S(){const R=new G,N=new G,w=new G,B=new G,D=new Ve,I=new Ve,F=new Ve;for(let b=0,A=0;b<l.length;b+=9,A+=6){R.set(l[b+0],l[b+1],l[b+2]),N.set(l[b+3],l[b+4],l[b+5]),w.set(l[b+6],l[b+7],l[b+8]),D.set(u[A+0],u[A+1]),I.set(u[A+2],u[A+3]),F.set(u[A+4],u[A+5]),B.copy(R).add(N).add(w).divideScalar(3);const z=M(B);E(D,A+0,R,z),E(I,A+2,N,z),E(F,A+4,w,z)}}function E(R,N,w,B){B<0&&R.x===1&&(u[N]=R.x-1),w.x===0&&w.z===0&&(u[N]=B/2/Math.PI+.5)}function M(R){return Math.atan2(R.z,-R.x)}function y(R){return Math.atan2(-R.y,Math.sqrt(R.x*R.x+R.z*R.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new uc(e.vertices,e.indices,e.radius,e.details)}}class Or extends uc{constructor(e=1,t=0){const r=(1+Math.sqrt(5))/2,o=1/r,l=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-o,-r,0,-o,r,0,o,-r,0,o,r,-o,-r,0,-o,r,0,o,-r,0,o,r,0,-r,0,-o,r,0,-o,-r,0,o,r,0,o],u=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(l,u,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Or(e.radius,e.detail)}}class Si extends uc{constructor(e=1,t=0){const r=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],o=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(r,o,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Si(e.radius,e.detail)}}class sc extends Rn{constructor(e=.5,t=1,r=32,o=1,l=0,u=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:r,phiSegments:o,thetaStart:l,thetaLength:u},r=Math.max(3,r),o=Math.max(1,o);const h=[],f=[],p=[],m=[];let _=e;const x=(t-e)/o,g=new G,S=new Ve;for(let E=0;E<=o;E++){for(let M=0;M<=r;M++){const y=l+M/r*u;g.x=_*Math.cos(y),g.y=_*Math.sin(y),f.push(g.x,g.y,g.z),p.push(0,0,1),S.x=(g.x/t+1)/2,S.y=(g.y/t+1)/2,m.push(S.x,S.y)}_+=x}for(let E=0;E<o;E++){const M=E*(r+1);for(let y=0;y<r;y++){const R=y+M,N=R,w=R+r+1,B=R+r+2,D=R+1;h.push(N,w,D),h.push(w,B,D)}}this.setIndex(h),this.setAttribute("position",new zt(f,3)),this.setAttribute("normal",new zt(p,3)),this.setAttribute("uv",new zt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sc(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class en extends Rn{constructor(e=1,t=32,r=16,o=0,l=Math.PI*2,u=0,h=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:r,phiStart:o,phiLength:l,thetaStart:u,thetaLength:h},t=Math.max(3,Math.floor(t)),r=Math.max(2,Math.floor(r));const f=Math.min(u+h,Math.PI);let p=0;const m=[],_=new G,x=new G,g=[],S=[],E=[],M=[];for(let y=0;y<=r;y++){const R=[],N=y/r;let w=0;y===0&&u===0?w=.5/t:y===r&&f===Math.PI&&(w=-.5/t);for(let B=0;B<=t;B++){const D=B/t;_.x=-e*Math.cos(o+D*l)*Math.sin(u+N*h),_.y=e*Math.cos(u+N*h),_.z=e*Math.sin(o+D*l)*Math.sin(u+N*h),S.push(_.x,_.y,_.z),x.copy(_).normalize(),E.push(x.x,x.y,x.z),M.push(D+w,1-N),R.push(p++)}m.push(R)}for(let y=0;y<r;y++)for(let R=0;R<t;R++){const N=m[y][R+1],w=m[y][R],B=m[y+1][R],D=m[y+1][R+1];(y!==0||u>0)&&g.push(N,w,D),(y!==r-1||f<Math.PI)&&g.push(w,B,D)}this.setIndex(g),this.setAttribute("position",new zt(S,3)),this.setAttribute("normal",new zt(E,3)),this.setAttribute("uv",new zt(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new en(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class tr extends Rn{constructor(e=1,t=.4,r=12,o=48,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:r,tubularSegments:o,arc:l},r=Math.floor(r),o=Math.floor(o);const u=[],h=[],f=[],p=[],m=new G,_=new G,x=new G;for(let g=0;g<=r;g++)for(let S=0;S<=o;S++){const E=S/o*l,M=g/r*Math.PI*2;_.x=(e+t*Math.cos(M))*Math.cos(E),_.y=(e+t*Math.cos(M))*Math.sin(E),_.z=t*Math.sin(M),h.push(_.x,_.y,_.z),m.x=e*Math.cos(E),m.y=e*Math.sin(E),x.subVectors(_,m).normalize(),f.push(x.x,x.y,x.z),p.push(S/o),p.push(g/r)}for(let g=1;g<=r;g++)for(let S=1;S<=o;S++){const E=(o+1)*g+S-1,M=(o+1)*(g-1)+S-1,y=(o+1)*(g-1)+S,R=(o+1)*g+S;u.push(E,M,R),u.push(M,y,R)}this.setIndex(u),this.setAttribute("position",new zt(h,3)),this.setAttribute("normal",new zt(f,3)),this.setAttribute("uv",new zt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tr(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class st extends xo{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new at(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new at(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zg,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Pd extends mn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new at(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Hw extends Pd{constructor(e,t,r){super(e,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new at(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Th=new Xt,pg=new G,mg=new G;class u0{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ve(512,512),this.map=null,this.mapPass=null,this.matrix=new Xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ed,this._frameExtents=new Ve(1,1),this._viewportCount=1,this._viewports=[new kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,r=this.matrix;pg.setFromMatrixPosition(e.matrixWorld),t.position.copy(pg),mg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(mg),t.updateMatrixWorld(),Th.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Th),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(Th)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const gg=new Xt,ra=new G,Ah=new G;class Vw extends u0{constructor(){super(new ei(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ve(4,2),this._viewportCount=6,this._viewports=[new kt(2,1,1,1),new kt(0,1,1,1),new kt(3,1,1,1),new kt(1,1,1,1),new kt(3,0,1,1),new kt(1,0,1,1)],this._cubeDirections=[new G(1,0,0),new G(-1,0,0),new G(0,0,1),new G(0,0,-1),new G(0,1,0),new G(0,-1,0)],this._cubeUps=[new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,0,1),new G(0,0,-1)]}updateMatrices(e,t=0){const r=this.camera,o=this.matrix,l=e.distance||r.far;l!==r.far&&(r.far=l,r.updateProjectionMatrix()),ra.setFromMatrixPosition(e.matrixWorld),r.position.copy(ra),Ah.copy(r.position),Ah.add(this._cubeDirections[t]),r.up.copy(this._cubeUps[t]),r.lookAt(Ah),r.updateMatrixWorld(),o.makeTranslation(-ra.x,-ra.y,-ra.z),gg.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gg)}}class Ww extends Pd{constructor(e,t,r=0,o=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=r,this.decay=o,this.shadow=new Vw}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class jw extends u0{constructor(){super(new Qg(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Xw extends Pd{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.target=new mn,this.shadow=new jw}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class qw{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=vg(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=vg();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function vg(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:gd}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=gd);const h0=[{id:"all",badge:"60 ข้อ ✦",title:"ครบคอร์ส 60 ข้อ",subtitle:"การดำเนินการ → คำตอบของสมการ",rangeLabel:"ข้อ 1–60"},{id:"ch1",chapterNumber:1,badge:"+ − × ÷",title:"บวก ลบ คูณ หาร",subtitle:"ข้อ 1–30 • คำนวณ",rangeLabel:"ข้อ 1–30"},{id:"ch2",chapterNumber:2,badge:"ax + b = 0",title:"สมการเชิงเส้นตัวแปรเดียว",subtitle:"ข้อ 31–38 • สมบัติเท่ากัน",rangeLabel:"ข้อ 31–38"},{id:"ch3",chapterNumber:3,badge:"√n • ∛n",title:"กรณฑ์ที่สอง/กรณฑ์ที่สาม",subtitle:"ข้อ 39–46 • กรณฑ์",rangeLabel:"ข้อ 39–46"},{id:"ch4",chapterNumber:4,badge:"ℝ",title:"จำนวนจริง",subtitle:"ข้อ 47–53 • พื้นฐาน",rangeLabel:"ข้อ 47–53"},{id:"ch5",chapterNumber:5,badge:"(x, y)",title:"สมการเชิงเส้นสองตัวแปร",subtitle:"ข้อ 54–60 • คำตอบของระบบสมการ",rangeLabel:"ข้อ 54–60"}],ca=[{id:"easy",title:"โหมดง่าย",subtitle:"♥ 10 ดวง • ชิลล์",maxHearts:10,baseSpeed:18,questionDurationSec:15},{id:"medium",title:"พื้นฐานปานกลาง",subtitle:"♥ 7 ดวง • กำลังดี",maxHearts:7,baseSpeed:22,questionDurationSec:12},{id:"hard",title:"ท้าทาย",subtitle:"♥ 4 ดวง • สปีดไว",maxHearts:4,baseSpeed:27,questionDurationSec:9.5}],Yw=[{chapter:1,badge:"บทที่ 1 • + − × ÷",title:"บวก ลบ คูณ หาร & จำนวนเต็ม",range:"ข้อ 1–30",formulas:["ลำดับการคำนวณ: ทำในวงเล็บ ( ) ก่อน → คูณ / หาร → บวก / ลบ จากซ้ายไปขวา","การคูณ/หารเครื่องหมายเหมือนกันได้บวก: (−) × (−) = (+) , ต่างกันได้ลบ: (−) × (+) = (−)","การลบด้วยจำนวนลบ คือการบวก: a − (−b) = a + b"],tip:"ทริคเก็บแต้ม: ตอบถูกภายใน 3 วินาที หรือกด Space / Enter พุ่งตอบไว รับโบนัสสูงสุด +300 แต้ม!"},{chapter:2,badge:"บทที่ 2 • ax + b = 0",title:"สมการเชิงเส้นตัวแปรเดียว",range:"ข้อ 31–38",formulas:["รูปมาตรฐาน: ax + b = 0 (เมื่อ a ≠ 0) แก้โดยจัดให้ x อยู่ข้างเดียว: x = −b / a","สมบัติการเท่ากัน: ย้ายข้างจากบวกเป็นลบ จากคูณเป็นหาร โดยทำกับทั้งสองข้างเท่ากัน","ถ้ามีวงเล็บ เช่น k(x − c) = d ให้นำ k ไปหารก่อน หรือกระจาย kx − kc = d"],tip:"ลองเอาคำตอบบนประตูไปแทนค่า x ในใจสั้นๆ จะเช็กความแม่นได้ในพริบตา!"},{chapter:3,badge:"บทที่ 3 • √n • ∛n",title:"กรณฑ์ที่สอง และ กรณฑ์ที่สาม",range:"ข้อ 39–46",formulas:["รากที่สองที่เป็นบวก: √(a²) = |a| ≥ 0 เสมอ เช่น √((-4)²) = √16 = 4","รากที่สามติดลบได้: ∛(a³) = a เช่น ∛27 = 3 และ ∛(−8) = −2, ∛(−64) = −4","สมบัติการคูณกรณฑ์: √a × √b = √(a × b) (เมื่อ a, b ≥ 0) เช่น √3 × √12 = √36 = 6"],tip:"จำเลขกำลังสองยอดฮิต: 11²=121, 12²=144, 13²=169, 15²=225 และกำลังสาม: 3³=27, 4³=64, 5³=125"},{chapter:4,badge:"บทที่ 4 • ℝ",title:"ระบบจำนวนจริงเบื้องต้น",range:"ข้อ 47–53",formulas:["จำนวนตรรกยะ (ℚ): เขียนเป็นเศษส่วน a/b ได้ (จำนวนเต็ม, ทศนิยมซ้ำ, รากที่ถอดลงตัว เช่น √25)","จำนวนอตรรกยะ: ทศนิยมไม่ซ้ำไม่รู้จบ เช่น π, √2, √3, √7","อินเวอร์สการบวกของ a คือ −a | อินเวอร์สการคูณของ a (a ≠ 0) คือ 1/a | ค่าสัมบูรณ์ |−a| = a"],tip:'ระวังหลอก! √25 = 5 ถอดรากลงตัว จึงเป็น "จำนวนตรรกยะ" ไม่ใช่อตรรกยะนะ'},{chapter:5,badge:"บทที่ 5 • (x, y)",title:"ระบบสมการเชิงเส้นสองตัวแปร",range:"ข้อ 54–60",formulas:['คำตอบคือคู่อันดับ (x, y) ที่แทนค่าแล้วเป็นจริง "ทั้งสองสมการ"',"สูตรลัดผลบวก-ผลต่าง: ถ้า x + y = S และ x − y = D จะได้ x = (S + D)/2 และ y = (S − D)/2","วิธีกำจัดตัวแปร: จับสองสมการบวกหรือลบกันให้ตัวแปรหนึ่งหายไป แล้วแก้หาอีกตัว"],tip:"วิธีคิดไวที่สุดเวลาวิ่ง: นำ (x, y) บนประตูไปแทนในสมการที่ง่ายกว่าเพื่อตัดตัวเลือกทันที!"}],Dt="บวก ลบ คูณ หาร",Ur="สมการเชิงเส้นตัวแปรเดียว",Fr="กรณฑ์ที่สอง/กรณฑ์ที่สาม",cs="จำนวนจริง",us="สมการเชิงเส้นสองตัวแปร",_g=[{id:1,chapter:1,chapterTitle:Dt,prompt:"4 + 3 = ?",correctAnswer:"7",distractors:["6","8"]},{id:2,chapter:1,chapterTitle:Dt,prompt:"7 + 5 = ?",correctAnswer:"12",distractors:["11","13"]},{id:3,chapter:1,chapterTitle:Dt,prompt:"8 + 6 = ?",correctAnswer:"14",distractors:["12","15"]},{id:4,chapter:1,chapterTitle:Dt,prompt:"15 − 6 = ?",correctAnswer:"9",distractors:["8","11"]},{id:5,chapter:1,chapterTitle:Dt,prompt:"19 − 7 = ?",correctAnswer:"12",distractors:["13","11"]},{id:6,chapter:1,chapterTitle:Dt,prompt:"13 + 14 = ?",correctAnswer:"27",distractors:["25","28"]},{id:7,chapter:1,chapterTitle:Dt,prompt:"24 − 9 = ?",correctAnswer:"15",distractors:["14","16"]},{id:8,chapter:1,chapterTitle:Dt,prompt:"5 × 6 = ?",correctAnswer:"30",distractors:["25","35"]},{id:9,chapter:1,chapterTitle:Dt,prompt:"7 × 8 = ?",correctAnswer:"56",distractors:["54","48"]},{id:10,chapter:1,chapterTitle:Dt,prompt:"9 × 6 = ?",correctAnswer:"54",distractors:["56","45"]},{id:11,chapter:1,chapterTitle:Dt,prompt:"36 ÷ 4 = ?",correctAnswer:"9",distractors:["8","7"]},{id:12,chapter:1,chapterTitle:Dt,prompt:"63 ÷ 7 = ?",correctAnswer:"9",distractors:["8","6"]},{id:13,chapter:1,chapterTitle:Dt,prompt:"72 ÷ 8 = ?",correctAnswer:"9",distractors:["7","8"]},{id:14,chapter:1,chapterTitle:Dt,prompt:"12 × 5 = ?",correctAnswer:"60",distractors:["50","65"]},{id:15,chapter:1,chapterTitle:Dt,prompt:"45 + 28 = ?",correctAnswer:"73",distractors:["63","75"]},{id:16,chapter:1,chapterTitle:Dt,prompt:"60 − 24 = ?",correctAnswer:"36",distractors:["34","46"]},{id:17,chapter:1,chapterTitle:Dt,prompt:"6 + 4 × 3 = ?",correctAnswer:"18",distractors:["30","16"]},{id:18,chapter:1,chapterTitle:Dt,prompt:"20 − 3 × 5 = ?",correctAnswer:"5",distractors:["85","10"]},{id:19,chapter:1,chapterTitle:Dt,prompt:"(14 + 6) ÷ 4 = ?",correctAnswer:"5",distractors:["4","6"]},{id:20,chapter:1,chapterTitle:Dt,prompt:"8 × 3 − 9 = ?",correctAnswer:"15",distractors:["17","13"]},{id:21,chapter:1,chapterTitle:Dt,prompt:"−5 + 12 = ?",correctAnswer:"7",distractors:["−7","17"]},{id:22,chapter:1,chapterTitle:Dt,prompt:"8 − 15 = ?",correctAnswer:"−7",distractors:["7","−8"]},{id:23,chapter:1,chapterTitle:Dt,prompt:"−6 + (−9) = ?",correctAnswer:"−15",distractors:["15","−3"]},{id:24,chapter:1,chapterTitle:Dt,prompt:"10 − (−6) = ?",correctAnswer:"16",distractors:["4","−16"]},{id:25,chapter:1,chapterTitle:Dt,prompt:"(−4) × 7 = ?",correctAnswer:"−28",distractors:["28","−24"]},{id:26,chapter:1,chapterTitle:Dt,prompt:"(−6) × (−5) = ?",correctAnswer:"30",distractors:["−30","−11"]},{id:27,chapter:1,chapterTitle:Dt,prompt:"(−48) ÷ 6 = ?",correctAnswer:"−8",distractors:["8","−6"]},{id:28,chapter:1,chapterTitle:Dt,prompt:"(−36) ÷ (−9) = ?",correctAnswer:"4",distractors:["−4","6"]},{id:29,chapter:1,chapterTitle:Dt,prompt:"25 − 3 × (4 + 2) = ?",correctAnswer:"7",distractors:["11","132"]},{id:30,chapter:1,chapterTitle:Dt,prompt:"(−5)² − 11 = ?",correctAnswer:"14",distractors:["−36","16"]},{id:31,chapter:2,chapterTitle:Ur,prompt:"x + 9 = 17  →  x = ?",correctAnswer:"8",distractors:["6","26"]},{id:32,chapter:2,chapterTitle:Ur,prompt:"2x − 10 = 0  →  x = ?",correctAnswer:"5",distractors:["−5","10"]},{id:33,chapter:2,chapterTitle:Ur,prompt:"3x + 12 = 0  →  x = ?",correctAnswer:"−4",distractors:["4","−3"]},{id:34,chapter:2,chapterTitle:Ur,prompt:"5x − 7 = 18  →  x = ?",correctAnswer:"5",distractors:["3","4"]},{id:35,chapter:2,chapterTitle:Ur,prompt:"x / 4 + 3 = 8  →  x = ?",correctAnswer:"20",distractors:["12","44"]},{id:36,chapter:2,chapterTitle:Ur,prompt:"4x + 5 = 2x + 17  →  x = ?",correctAnswer:"6",distractors:["11","4"]},{id:37,chapter:2,chapterTitle:Ur,prompt:"3(x − 2) = 15  →  x = ?",correctAnswer:"7",distractors:["3","5"]},{id:38,chapter:2,chapterTitle:Ur,prompt:"2(2x + 3) − x = 18  →  x = ?",correctAnswer:"4",distractors:["5","6"]},{id:39,chapter:3,chapterTitle:Fr,prompt:"√49 = ?",correctAnswer:"7",distractors:["6","8"]},{id:40,chapter:3,chapterTitle:Fr,prompt:"√144 = ?",correctAnswer:"12",distractors:["14","11"]},{id:41,chapter:3,chapterTitle:Fr,prompt:"∛27 = ?",correctAnswer:"3",distractors:["9","6"]},{id:42,chapter:3,chapterTitle:Fr,prompt:"∛(−8) = ?",correctAnswer:"−2",distractors:["2","−4"]},{id:43,chapter:3,chapterTitle:Fr,prompt:"√81 + √16 = ?",correctAnswer:"13",distractors:["11","15"]},{id:44,chapter:3,chapterTitle:Fr,prompt:"√100 − ∛64 = ?",correctAnswer:"6",distractors:["2","4"]},{id:45,chapter:3,chapterTitle:Fr,prompt:"√3 × √12 = ?",correctAnswer:"6",distractors:["9","12"]},{id:46,chapter:3,chapterTitle:Fr,prompt:"∛125 + √((−4)²) = ?",correctAnswer:"9",distractors:["1","21"]},{id:47,chapter:4,chapterTitle:cs,prompt:"อินเวอร์สการบวกของ 9 คือเท่าใด?",correctAnswer:"−9",distractors:["1/9","9"]},{id:48,chapter:4,chapterTitle:cs,prompt:"อินเวอร์สการบวกของ −14 คือเท่าใด?",correctAnswer:"14",distractors:["−1/14","−14"]},{id:49,chapter:4,chapterTitle:cs,prompt:"อินเวอร์สการคูณของ 5 คือข้อใด?",correctAnswer:"1/5",distractors:["−5","5"]},{id:50,chapter:4,chapterTitle:cs,prompt:"|−18| − |7| = ?",correctAnswer:"11",distractors:["−25","25"]},{id:51,chapter:4,chapterTitle:cs,prompt:'ข้อใดเป็น "จำนวนอตรรกยะ"?',correctAnswer:"√2",distractors:["0.75","3/4"]},{id:52,chapter:4,chapterTitle:cs,prompt:'ข้อใดเป็น "จำนวนตรรกยะ"?',correctAnswer:"√25",distractors:["π","√7"]},{id:53,chapter:4,chapterTitle:cs,prompt:"ถ้า |x| = 6 และ x < 0 แล้ว x + 10 = ?",correctAnswer:"4",distractors:["16","−4"]},{id:54,chapter:5,chapterTitle:us,prompt:"x + y = 7 และ x = 4  →  (x, y) = ?",correctAnswer:"(4, 3)",distractors:["(3, 4)","(4, 2)"]},{id:55,chapter:5,chapterTitle:us,prompt:"x + y = 10 และ x − y = 2  →  (x, y) = ?",correctAnswer:"(6, 4)",distractors:["(7, 3)","(5, 5)"]},{id:56,chapter:5,chapterTitle:us,prompt:"x + y = 8 และ x − y = 4  →  (x, y) = ?",correctAnswer:"(6, 2)",distractors:["(5, 3)","(2, 6)"]},{id:57,chapter:5,chapterTitle:us,prompt:"2x + y = 9 และ y = 3  →  (x, y) = ?",correctAnswer:"(3, 3)",distractors:["(6, 3)","(2, 3)"]},{id:58,chapter:5,chapterTitle:us,prompt:"x + 2y = 11 และ x − 2y = 3  →  (x, y) = ?",correctAnswer:"(7, 2)",distractors:["(5, 3)","(7, 4)"]},{id:59,chapter:5,chapterTitle:us,prompt:"2x + y = 12 และ x + y = 7  →  (x, y) = ?",correctAnswer:"(5, 2)",distractors:["(4, 3)","(6, 1)"]},{id:60,chapter:5,chapterTitle:us,prompt:"3x − y = 10 และ x + y = 6  →  (x, y) = ?",correctAnswer:"(4, 2)",distractors:["(3, 3)","(5, 1)"]}];function $w(s){if(s==="all")return _g;const t={ch1:1,ch2:2,ch3:3,ch4:4,ch5:5}[s];return _g.filter(r=>r.chapter===t)}function d0(s){return s<=3?{label:"ไวสายฟ้า ⚡ +300",bonus:300}:s<=6.5?{label:"ดีมาก 🌟 +150",bonus:150}:{label:"ทันเวลา 🧡 +100",bonus:100}}const oo={headwear:"cat",outfit:"orange_hoodie",hairColor:"choco",effect:"none"},f0=["cat","bunny","cap","orange_hoodie","choco","none"],p0=[{id:"cat",category:"headwear",title:"หูแมวเหมียวแสด",subtitle:"หูแมวสีส้มสดใสน่ารัก",price:0,rarity:"common",previewColor:"#FF5C1A",secondaryColor:"#FFA6B8"},{id:"bunny",category:"headwear",title:"หูกระต่ายดุ๊กดิ๊ก",subtitle:"หูกระต่ายขาวนุ่มฟูขยับตามจังหวะวิ่ง",price:0,rarity:"common",previewColor:"#FFF5EE",secondaryColor:"#FFA6B8"},{id:"cap",category:"headwear",title:"หมวกแก๊ปสีแสด",subtitle:"หมวกแก๊ปสปอร์ตสุดเท่",price:0,rarity:"common",previewColor:"#FF5C1A",secondaryColor:"#FFFFFF"},{id:"headphones",category:"headwear",title:"หูฟังนีออนไซเบอร์",subtitle:"หูฟังเรืองแสงสีฟ้าไซอันสุดล้ำ",price:180,rarity:"rare",effectTag:"✨ ออร่าคลื่นนีออนฟ้า",auraHex:2282478,previewColor:"#0EA5E9",secondaryColor:"#22D3EE"},{id:"crown",category:"headwear",title:"มงกุฎราชันคณิต",subtitle:"มงกุฎทองคำประดับอัญมณีแห่งผู้พิชิต",price:240,rarity:"epic",effectTag:"👑 ออร่าวงแหวนทองราชัน",auraHex:16498468,previewColor:"#F59E0B",secondaryColor:"#EF4444"},{id:"halo",category:"headwear",title:"วงแหวนนางฟ้าเรืองแสง",subtitle:"วงแหวนแสงสีทองลอยหมุนเหนือศีรษะ",price:280,rarity:"epic",effectTag:"✨ ออร่าแสงศักดิ์สิทธิ์",auraHex:16638023,previewColor:"#FBBF24",secondaryColor:"#FEF08A"},{id:"wizard",category:"headwear",title:"หมวกจอมเวทอวกาศ",subtitle:"หมวกเวทมนตร์สีม่วงดาราคาดแถบทอง",price:340,rarity:"legendary",effectTag:"🔮 ออร่าวงเวทดาราม่วง",auraHex:11032055,previewColor:"#7C3AED",secondaryColor:"#FBBF24"},{id:"orange_hoodie",category:"outfit",title:"ฮู้ดดี้ส้มต้นฉบับ",subtitle:"เสื้อฮู้ดสีส้มซิกเนเจอร์พร้อมกระเป๋าหน้า",price:0,rarity:"common",previewColor:"#FF6426",secondaryColor:"#1F2028"},{id:"sky_uniform",category:"outfit",title:"ชุดนักเรียนฟ้าพาสเทล",subtitle:"เสื้อเบลเซอร์สีฟ้าสดใสคาดไทส้ม",price:140,rarity:"rare",effectTag:"💠 ออร่าสายลมฟ้าคราม",auraHex:3718648,previewColor:"#38BDF8",secondaryColor:"#1E3A8A"},{id:"sakura_dress",category:"outfit",title:"ชุดซากุระชมพูหวาน",subtitle:"ชุดชมพูพาสเทลพร้อมออร่ากลีบดอกไม้",price:220,rarity:"epic",effectTag:"🌸 ออร่ากลีบซากุระชมพู",auraHex:16020150,previewColor:"#F472B6",secondaryColor:"#FBCFE8"},{id:"ninja_shadow",category:"outfit",title:"ชุดนินจาเงาอัสนี",subtitle:"ชุดนินจาดำขลิบเขียวมรกตและผ้าพันคอพลิ้ว",price:300,rarity:"epic",effectTag:"⚡ ออร่าสายฟ้าเขียวมรกต",auraHex:1096065,previewColor:"#18181B",secondaryColor:"#10B981"},{id:"galaxy_suit",category:"outfit",title:"ชุดนักบินกาแล็กซี",subtitle:"ชุดอวกาศม่วงนีออนส่องประกายดวงดาว",price:380,rarity:"legendary",effectTag:"🌌 ออร่าเนบิวลาดาราจักร",auraHex:8490232,previewColor:"#4F46E5",secondaryColor:"#38BDF8"},{id:"golden_champion",category:"outfit",title:"ชุดแชมเปี้ยนทองคำ",subtitle:"เกราะทองคำพร้อมผ้าคลุมแดงและออร่าทอง",price:480,rarity:"legendary",effectTag:"🏆 ผ้าคลุมราชัน + ออร่าทองคำ",auraHex:16096779,previewColor:"#F59E0B",secondaryColor:"#DC2626"},{id:"choco",category:"hairColor",title:"น้ำตาลช็อกโกแลต",subtitle:"สีผมน้ำตาลเข้มอบอุ่นเป็นธรรมชาติ",price:0,rarity:"common",previewColor:"#3B2820"},{id:"blonde",category:"hairColor",title:"บลอนด์ทองซันไชน์",subtitle:"สีผมบลอนด์ทองสว่างสดใส",price:90,rarity:"common",effectTag:"☀️ ออร่าประกายซันไชน์",auraHex:16436245,previewColor:"#F5B82E"},{id:"sakura_pink",category:"hairColor",title:"ชมพูซากุระพาสเทล",subtitle:"สีผมชมพูหวานละมุนสุดคิวท์",price:110,rarity:"rare",effectTag:"🌸 ออร่าชมพูโรสโกลด์",auraHex:16744118,previewColor:"#FF7EB6"},{id:"cyber_blue",category:"hairColor",title:"ฟ้าไอซ์บลู",subtitle:"สีผมฟ้าคริสตัลเย็นตา",price:120,rarity:"rare",effectTag:"❄️ ออร่าฟ้าคริสตัล",auraHex:3718648,previewColor:"#38BDF8"},{id:"crimson",category:"hairColor",title:"แดงเพลิงเบอร์กันดี",subtitle:"สีผมแดงสดทรงพลังโดดเด่นทุกเลน",price:130,rarity:"rare",effectTag:"🔥 ออร่าทับทิมเพลิง",auraHex:16007006,previewColor:"#E11D48"},{id:"silver_white",category:"hairColor",title:"ขาวซิลเวอร์มูน",subtitle:"สีผมเงินประกายมุกสุดเท่",price:160,rarity:"epic",effectTag:"🌙 ออร่าแสงจันทร์สีเงิน",auraHex:14870768,previewColor:"#E2E8F0"},{id:"violet_magic",category:"hairColor",title:"ม่วงอเมทิสต์เรืองแสง",subtitle:"สีผมม่วงเวทมนตร์เปล่งแสงอ่อนๆ",price:200,rarity:"epic",effectTag:"✨ เส้นผมเรืองแสง + ออร่าม่วง",auraHex:11032055,previewColor:"#A855F7"},{id:"none",category:"effect",title:"ออร่ามาตรฐานตามชุด",subtitle:"แสดงวงแหวนออร่าจากชุด/หมวก/สีผมที่ซื้อ",price:0,rarity:"common",previewColor:"#E4E4E7"},{id:"rainbow_stars",category:"effect",title:"ออร่าวงแหวนสายรุ้ง",subtitle:"วงแหวนแสงพาสเทลหมุนใต้เท้าพร้อมดาวระยิบ",price:200,rarity:"rare",effectTag:"🌈 ออร่าพื้นสายรุ้ง (ไม่บังจอ)",auraHex:15485081,previewColor:"#EC4899",secondaryColor:"#38BDF8"},{id:"ice_crystal",category:"effect",title:"ออร่าเกล็ดหิมะคริสตัล",subtitle:"วงเวทน้ำแข็งโปร่งแสงหมุนระดับพื้นใต้เท้า",price:300,rarity:"epic",effectTag:"❄️ วงเวทน้ำแข็งใต้เท้า (ไม่บังจอ)",auraHex:3718648,previewColor:"#38BDF8",secondaryColor:"#E0F2FE"},{id:"fire_wings",category:"effect",title:"ออร่าปีกแสงฟีนิกซ์",subtitle:"ปีกแสงโปร่งใสระดับเอวและวงแหวนเพลิงทอง",price:380,rarity:"legendary",effectTag:"🔥 ปีกแสงโปร่งใส + ออร่าทอง",auraHex:16739115,previewColor:"#FF5C1A",secondaryColor:"#FACC15"},{id:"orbit_orbs",category:"effect",title:"ออร่าดาวพิทักษ์โคจร",subtitle:"ดวงแก้วแสงเล็กๆ โคจรระดับต่ำไม่บังสายตา",price:440,rarity:"legendary",effectTag:"🪐 ดาวโคจรระดับต่ำ (ไม่บังจอ)",auraHex:9133302,previewColor:"#8B5CF6",secondaryColor:"#F59E0B"}],yg={choco:{color:3876896,emissive:0},blonde:{color:16103470,emissive:2233600},sakura_pink:{color:16744118,emissive:2361620},cyber_blue:{color:3718648,emissive:401456},crimson:{color:14753096,emissive:2098186},silver_white:{color:15857145,emissive:1580066},violet_magic:{color:11032055,emissive:3868516}},xg={orange_hoodie:{torsoColor:16737318,trimColor:16777215,pantsColor:2039848},sky_uniform:{torsoColor:3718648,trimColor:16737318,pantsColor:1981066},sakura_dress:{torsoColor:16020150,trimColor:16773621,pantsColor:12458077},ninja_shadow:{torsoColor:1579035,trimColor:1096065,pantsColor:592139,hasScarf:!0,scarfColor:1096065},galaxy_suit:{torsoColor:4405450,torsoEmissive:1973067,trimColor:3718648,pantsColor:1973067},golden_champion:{torsoColor:16096779,torsoEmissive:4528643,trimColor:16708551,pantsColor:7877903,hasCape:!0,capeColor:14427686}};function sr(s){return p0.find(e=>e.id===s)}function Mg(s){const e=[],t=sr(s.effect),r=sr(s.outfit),o=sr(s.headwear),l=sr(s.hairColor);return t!=null&&t.auraHex&&e.push(t.auraHex),r!=null&&r.auraHex&&e.push(r.auraHex),o!=null&&o.auraHex&&e.push(o.auraHex),l!=null&&l.auraHex&&e.push(l.auraHex),e}function Kw(s){switch(s){case"legendary":return"LEGENDARY ✦";case"epic":return"EPIC ★";case"rare":return"RARE";default:return"BASIC"}}class Jw{constructor(){Me(this,"ctx",null);Me(this,"enabled",!0)}ensureContext(){if(!this.enabled)return null;if(!this.ctx&&typeof window<"u"){const e=window.AudioContext||window.webkitAudioContext;e&&(this.ctx=new e)}return this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx}playTone(e,t,r="sine",o=.12,l=0,u){const h=this.ensureContext();if(!h)return;const f=h.currentTime+l,p=h.createOscillator(),m=h.createGain();p.type=r,p.frequency.setValueAtTime(e,f),u!==void 0&&p.frequency.exponentialRampToValueAtTime(Math.max(20,u),f+t),m.gain.setValueAtTime(.001,f),m.gain.linearRampToValueAtTime(o,f+.015),m.gain.exponentialRampToValueAtTime(8e-4,f+t),p.connect(m),m.connect(h.destination),p.start(f),p.stop(f+t+.02)}playClick(){this.playTone(580,.06,"triangle",.08,0,740)}playLaneMove(){this.playTone(420,.07,"sine",.07,0,560)}playJump(){this.playTone(320,.16,"sine",.1,0,680)}playSlide(){this.playTone(460,.14,"triangle",.08,0,220)}playStar(){this.playTone(880,.09,"sine",.09,0,1180),this.playTone(1320,.12,"sine",.07,.04,1560)}playDash(){this.playTone(360,.18,"sawtooth",.06,0,920)}playCorrect(){this.playTone(523.25,.11,"triangle",.12,0),this.playTone(659.25,.11,"triangle",.12,.07),this.playTone(783.99,.16,"triangle",.13,.14),this.playTone(1046.5,.22,"sine",.11,.21)}playWrong(){this.playTone(300,.15,"sawtooth",.09,0,220),this.playTone(210,.22,"sawtooth",.09,.12,150)}playCountdown(e=!1){e?this.playTone(784,.22,"triangle",.13,0,1046):this.playTone(523,.12,"sine",.1,0)}playSlowMo(e){e?this.playTone(620,.2,"sine",.09,0,310):this.playTone(310,.16,"sine",.08,0,620)}playPurchase(){this.playTone(587.33,.09,"triangle",.12,0),this.playTone(783.99,.09,"triangle",.12,.07),this.playTone(987.77,.11,"triangle",.12,.14),this.playTone(1174.66,.22,"sine",.13,.21)}playVictory(){[523.25,659.25,783.99,1046.5,1318.5].forEach((t,r)=>{this.playTone(t,.2,"triangle",.11,r*.09)})}}const dt=new Jw,sa=[-2.6,0,2.6],Sg=[15485081,16096779,2278750,3718648,11032055],oa=60;class Zw{constructor(e,t){Me(this,"container");Me(this,"callbacks");Me(this,"scene");Me(this,"camera");Me(this,"renderer");Me(this,"animFrameId",0);Me(this,"clock",new qw);Me(this,"hemiLight");Me(this,"dirLight");Me(this,"playerNightLight");Me(this,"skyBgColor",new at(16773606));Me(this,"fogRef");Me(this,"moonGroup");Me(this,"moonDiscMat");Me(this,"moonGlowMat");Me(this,"skyStarsMat");Me(this,"groundMat");Me(this,"walkMat");Me(this,"cloudMat");Me(this,"windowMat");Me(this,"shopGlassMat");Me(this,"lampBulbMat");Me(this,"lampHaloMat");Me(this,"timeMode","cycle");Me(this,"cycleElapsed",0);Me(this,"nightBlend",0);Me(this,"worldChunks",[]);Me(this,"stripeMarkers",[]);Me(this,"curbBlocks",[]);Me(this,"clouds",[]);Me(this,"playerGroup");Me(this,"playerBodyGroup");Me(this,"torsoMat");Me(this,"trimMat");Me(this,"pantsMat");Me(this,"hairMat");Me(this,"leftArm");Me(this,"rightArm");Me(this,"leftLeg");Me(this,"rightLeg");Me(this,"capeMesh");Me(this,"scarfGroup");Me(this,"haloMesh");Me(this,"headwearGroups");Me(this,"groundAuraGroup");Me(this,"outerAuraRingMat");Me(this,"innerAuraRingMat");Me(this,"groundGlowMat");Me(this,"outerAuraRing");Me(this,"innerAuraRing");Me(this,"ankleSparksGroup");Me(this,"ankleSparkMats",[]);Me(this,"leftWingGroup");Me(this,"rightWingGroup");Me(this,"wingsRoot");Me(this,"iceRingGroup");Me(this,"orbitOrbsGroup");Me(this,"dogGroup");Me(this,"dogLegs",[]);Me(this,"dogTail");Me(this,"obstacles",[]);Me(this,"stars",[]);Me(this,"particles",[]);Me(this,"activeGate",null);Me(this,"starGeo",new Si(.42,0));Me(this,"starMat",new st({color:16758784,emissive:16747520,emissiveIntensity:.45,roughness:.25,metalness:.35}));Me(this,"particleGeo",new Si(.11,0));Me(this,"phase","menu");Me(this,"loadout",{...oo});Me(this,"difficultyId","medium");Me(this,"chapterFilter","all");Me(this,"currentLane",1);Me(this,"playerX",0);Me(this,"playerY",0);Me(this,"playerVy",0);Me(this,"isJumping",!1);Me(this,"slideTimer",0);Me(this,"distanceUntilNextWave",26);Me(this,"trailSpawnAccum",0);Me(this,"wardrobeSpinImpulse",0);Me(this,"wardrobeSpinAngle",0);Me(this,"runTime",0);Me(this,"score",0);Me(this,"hearts",7);Me(this,"maxHearts",7);Me(this,"combo",0);Me(this,"maxCombo",0);Me(this,"multiplier",1);Me(this,"starsInRun",0);Me(this,"coinsEarnedInRun",0);Me(this,"correctInRun",0);Me(this,"attemptedInRun",0);Me(this,"chaserDistance",100);Me(this,"slowMoEnergy",100);Me(this,"slowMoActive",!1);Me(this,"isDashing",!1);Me(this,"turboTimer",0);Me(this,"turboGraceTimer",0);Me(this,"currentSpeedMultiplier",1);Me(this,"runQuestions",[]);Me(this,"questionCursor",0);Me(this,"activeQuestion",null);Me(this,"hudSyncAccum",0);Me(this,"animate",()=>{this.animFrameId=requestAnimationFrame(this.animate);const e=Math.min(.05,this.clock.getDelta());if(this.updateDayNightAtmosphere(e),this.phase==="paused"){this.renderer.render(this.scene,this.camera);return}const t=this.phase==="playing"&&this.slowMoActive&&!this.isDashing?.4:1,r=e*t;if(this.runTime+=r,this.groundAuraGroup.visible){this.outerAuraRing.rotation.z+=e*1.8,this.innerAuraRing.rotation.z-=e*2.4,this.ankleSparksGroup.rotation.y+=e*2.6;const g=1+Math.sin(this.runTime*4)*.06;if(this.groundAuraGroup.scale.set(g,1,g),this.loadout.effect==="rainbow_stars"){const S=this.runTime*.25%1;this.outerAuraRingMat.color.setHSL(S,.85,.6),this.innerAuraRingMat.color.setHSL((S+.35)%1,.85,.6),this.groundGlowMat.color.setHSL(S,.85,.55)}}if(this.haloMesh&&(this.haloMesh.position.y=.76+Math.sin(this.runTime*3.5)*.05,this.haloMesh.rotation.z=this.runTime*1.4),this.wingsRoot.visible){const g=Math.sin(this.runTime*(this.turboTimer>0?14:7.5))*.32;this.leftWingGroup.rotation.y=g,this.rightWingGroup.rotation.y=-g}this.iceRingGroup.visible&&(this.iceRingGroup.rotation.y+=e*2.1),this.orbitOrbsGroup.visible&&(this.orbitOrbsGroup.rotation.y+=e*2.5,this.orbitOrbsGroup.children.forEach((g,S)=>{g.rotation.y+=e*3,g.position.y=Math.sin(this.runTime*3.2+S*2.1)*.12})),this.capeMesh.visible&&(this.capeMesh.rotation.x=.32+Math.sin(this.runTime*9)*.14),this.emitLowAuraMotes(e),this.phase==="playing"&&(this.slowMoActive?(this.slowMoEnergy=Math.max(0,this.slowMoEnergy-e*24),this.slowMoEnergy<=0&&(this.slowMoActive=!1,dt.playSlowMo(!1))):this.slowMoEnergy=Math.min(100,this.slowMoEnergy+e*7.5)),this.phase==="playing"&&(this.turboTimer>0&&(this.turboTimer=Math.max(0,this.turboTimer-e),Math.random()<.45&&this.spawnSparkles(new G(this.playerX+(Math.random()-.5)*.4,this.playerY+.18,.55),16752412,1,.35,.45)),this.turboGraceTimer>0&&(this.turboGraceTimer=Math.max(0,this.turboGraceTimer-e)));const o=this.turboTimer>0?2.05:1;this.currentSpeedMultiplier=jn.lerp(this.currentSpeedMultiplier,o,Math.min(1,e*7));const l=this.phase==="wardrobe"?46:this.turboTimer>0?60:52;Math.abs(this.camera.fov-l)>.05&&(this.camera.fov=jn.lerp(this.camera.fov,l,Math.min(1,e*6)),this.camera.updateProjectionMatrix());let u=6.5;this.phase==="wardrobe"?u=1.6:this.phase==="countdown"?u=4:this.phase==="playing"?(u=this.getBaseTrackSpeed()*this.currentSpeedMultiplier,this.score+=u*r*.45):(this.phase==="gameover"||this.phase==="victory")&&(u=1.5);const h=u*r;this.stripeMarkers.forEach(g=>{g.position.z+=h,g.position.z>16&&(g.position.z-=38*4.2)}),this.curbBlocks.forEach(g=>{g.position.z+=h,g.position.z>16&&(g.position.z-=76*2.1)}),this.worldChunks.forEach(g=>{g.position.z+=h,g.position.z>18&&(g.position.z-=16*9.5)}),this.clouds.forEach(g=>{g.position.z+=h*.18,g.position.z>20&&(g.position.z-=140)});const f=this.container.clientWidth||window.innerWidth,p=this.container.clientHeight||window.innerHeight,m=f/Math.max(1,p),_=m<.9?(.9-m)*6.5:0,x=m<.9?(.9-m)*2.2:0;if(this.phase==="wardrobe"){const g=f<820,S=g?0:-1.05,E=g?2.1:2.3;this.playerGroup.position.lerp(new G(S,.04,E),Math.min(1,e*10)),this.wardrobeSpinImpulse>.05&&(this.wardrobeSpinAngle+=this.wardrobeSpinImpulse*e,this.wardrobeSpinImpulse=jn.lerp(this.wardrobeSpinImpulse,0,Math.min(1,e*4.2))),this.playerGroup.rotation.y=Math.PI+Math.sin(this.runTime*1.35)*.28+this.wardrobeSpinAngle,this.playerBodyGroup.rotation.set(0,0,0),this.playerBodyGroup.scale.set(1,1,1),this.playerBodyGroup.position.y=Math.abs(Math.sin(this.runTime*3.2))*.06;const M=Math.sin(this.runTime*3.2)*.25;this.leftArm.rotation.x=M,this.rightArm.rotation.x=-M,this.leftLeg.rotation.x=-M*.5,this.rightLeg.rotation.x=M*.5;const y=g?new G(0,1.85,7.6+_*.35):new G(.25,1.55,7.6),R=g?new G(0,.65,2.1):new G(.25,1.22,2.3);this.camera.position.lerp(y,Math.min(1,e*7)),this.camera.lookAt(R)}else{this.playerGroup.rotation.y=jn.lerp(this.playerGroup.rotation.y,0,Math.min(1,e*10));const g=sa[this.currentLane],S=this.playerX;this.playerX=jn.lerp(this.playerX,g,Math.min(1,e*14)),this.isJumping&&(this.playerY+=this.playerVy*r,this.playerVy-=32*r,this.playerY<=0&&(this.playerY=0,this.playerVy=0,this.isJumping=!1)),this.slideTimer>0&&(this.slideTimer=Math.max(0,this.slideTimer-r)),this.playerGroup.position.set(this.playerX,this.playerY,0);const E=this.runTime*(u*.95),M=jn.clamp((S-this.playerX)*1.4,-.28,.28);this.playerBodyGroup.rotation.z=M,this.slideTimer>0?(this.playerBodyGroup.scale.set(1.12,.54,1.12),this.playerBodyGroup.rotation.x=-.35):(this.playerBodyGroup.scale.lerp(new G(1,1,1),Math.min(1,e*16)),this.playerBodyGroup.rotation.x=this.isDashing||this.turboTimer>0?.26:.08);const y=this.isJumping||this.slideTimer>0?0:Math.abs(Math.sin(E))*.11;this.playerBodyGroup.position.y=y;const R=this.isJumping?.55:Math.sin(E)*.72;this.leftArm.rotation.x=R,this.rightArm.rotation.x=-R,this.leftLeg.rotation.x=-R,this.rightLeg.rotation.x=R;const N=1.25+this.chaserDistance/100*2.65;if(this.dogGroup.position.z=jn.lerp(this.dogGroup.position.z,N,Math.min(1,e*6)),this.dogGroup.position.x=jn.lerp(this.dogGroup.position.x,this.playerX,Math.min(1,e*5.5)),this.dogGroup.position.y=Math.abs(Math.sin(E*1.25))*.14,this.dogTail.rotation.z=Math.sin(this.runTime*16)*.45,this.dogLegs.forEach((w,B)=>{w.rotation.x=Math.sin(E*1.3+(B<2?0:Math.PI))*.65}),this.phase==="menu"){const w=Math.sin(this.runTime*.45)*1.15;this.camera.position.lerp(new G(w,4.4+x,8.2+_),Math.min(1,e*3)),this.camera.lookAt(0,1.45,-8)}else{const w=(this.turboTimer>0?8.8:9.6)+_,B=this.playerX*.36,D=4.85+x+this.playerY*.2;this.camera.position.lerp(new G(B,D,w),Math.min(1,e*8)),this.camera.lookAt(this.playerX*.18,1.35,-10)}}if(this.phase==="playing"){if(this.distanceUntilNextWave-=h,this.distanceUntilNextWave<=0&&(this.distanceUntilNextWave=25+Math.random()*8,this.spawnHorizonWave(-140)),this.obstacles.forEach(g=>{g.mesh.position.z+=h,!g.hit&&!this.isDashing&&this.turboGraceTimer<=0&&Math.abs(g.mesh.position.z)<.78&&g.lane===this.currentLane&&this.playerY<=.78&&(g.hit=!0,this.applyMistake("สะดุดรั้ว! กด W เพื่อกระโดดข้ามนะ"))}),this.stars.forEach(g=>{g.mesh.position.z+=h,g.mesh.rotation.y+=e*3.2,g.mesh.position.y=g.baseY+Math.sin(this.runTime*4+g.phase)*.1,!g.collected&&Math.abs(g.mesh.position.z)<.92&&g.lane===this.currentLane&&Math.abs(this.playerY+.95-g.mesh.position.y)<1.25&&(g.collected=!0,g.mesh.visible=!1,this.starsInRun+=1,this.coinsEarnedInRun+=5,this.callbacks.onCoinsEarned(5),this.score+=25*this.multiplier,dt.playStar(),this.spawnSparkles(g.mesh.position.clone(),16758784,7,.35,.55))}),this.activeGate&&this.activeQuestion){this.activeGate.group.position.z+=h;const g=Math.max(0,Math.min(1,1-Math.abs(this.activeGate.group.position.z)/Math.abs(this.activeGate.spawnZ)));this.activeQuestion.elapsedSec=g*this.activeQuestion.durationSec,this.activeGate.portals.forEach((S,E)=>{var M;if(!((M=this.activeGate)!=null&&M.resolved)){const y=S.material;y.opacity=E===this.currentLane?.36:.16,y.color.setHex(E===this.currentLane?16739115:16756872)}}),this.activeGate.group.position.z>=-.35&&this.resolveGateCrossing()}this.hudSyncAccum+=e,this.hudSyncAccum>=.07&&(this.hudSyncAccum=0,this.emitHud())}this.particles=this.particles.filter(g=>{if(g.life+=e,g.life>=g.maxLife)return this.scene.remove(g.mesh),g.mat.dispose(),!1;g.mesh.position.addScaledVector(g.vel,e),g.vel.y-=3.2*e;const S=1-g.life/g.maxLife;return g.mat.opacity=S*.55,g.mesh.scale.setScalar(Math.max(.01,g.baseScale*S)),!0}),this.renderer.render(this.scene,this.camera)});Me(this,"handleResize",()=>{if(!this.container)return;const e=this.container.clientWidth||window.innerWidth,t=this.container.clientHeight||window.innerHeight;this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t)});this.container=e,this.callbacks=t,this.scene=new Tw,this.scene.background=this.skyBgColor,this.fogRef=new Ad(16773606,48,134),this.scene.fog=this.fogRef;const r=e.clientWidth||window.innerWidth,o=e.clientHeight||window.innerHeight;this.camera=new ei(52,r/o,.1,185),this.camera.position.set(0,4.9,9.6),this.camera.lookAt(0,1.3,-10),this.renderer=new Ew({antialias:!0,powerPreference:"high-performance"}),this.renderer.setSize(r,o),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Tg,this.renderer.toneMapping=Cg,this.renderer.toneMappingExposure=1.06,e.innerHTML="",e.appendChild(this.renderer.domElement),this.setupLightsAndNightSky(),this.setupStaticRoad(),this.setupSculptedScenery(),this.playerGroup=new Lt,this.playerBodyGroup=new Lt,this.playerGroup.add(this.playerBodyGroup),this.buildCutePlayer(),this.applyLoadoutToMeshes(),this.scene.add(this.playerGroup),this.dogGroup=new Lt,this.buildInspectorDog(),this.dogGroup.position.set(0,0,3.8),this.scene.add(this.dogGroup),window.addEventListener("resize",this.handleResize),this.clock.start(),this.animate()}setupLightsAndNightSky(){this.hemiLight=new Hw(16775925,16766906,1.18),this.hemiLight.position.set(0,25,0),this.scene.add(this.hemiLight),this.dirLight=new Xw(16774893,1.35),this.dirLight.position.set(14,26,16),this.dirLight.castShadow=!0,this.dirLight.shadow.mapSize.width=1024,this.dirLight.shadow.mapSize.height=1024,this.dirLight.shadow.camera.near=2,this.dirLight.shadow.camera.far=85;const e=24;this.dirLight.shadow.camera.left=-e,this.dirLight.shadow.camera.right=e,this.dirLight.shadow.camera.top=e,this.dirLight.shadow.camera.bottom=-e,this.dirLight.shadow.bias=-8e-4,this.scene.add(this.dirLight),this.playerNightLight=new Ww(16769202,0,16),this.playerNightLight.position.set(0,3.6,2.2),this.scene.add(this.playerNightLight),this.moonGroup=new Lt,this.moonGroup.position.set(19,25,-110),this.moonDiscMat=new dn({color:16776171,transparent:!0,opacity:0,fog:!1});const t=new ge(new en(3.4,20,18),this.moonDiscMat);this.moonGlowMat=new dn({color:16639626,transparent:!0,opacity:0,blending:In,depthWrite:!1,fog:!1});const r=new ge(new rc(7.2,28),this.moonGlowMat);this.moonGroup.add(t,r),this.scene.add(this.moonGroup);const o=200,l=new Float32Array(o*3);for(let f=0;f<o;f++)l[f*3]=(Math.random()-.5)*180,l[f*3+1]=14+Math.random()*44,l[f*3+2]=-15-Math.random()*140;const u=new Rn;u.setAttribute("position",new Ai(l,3)),this.skyStarsMat=new s0({color:16775388,size:.65,transparent:!0,opacity:0,fog:!1,blending:In,depthWrite:!1});const h=new Aw(u,this.skyStarsMat);this.scene.add(h)}setupStaticRoad(){const e=new nr(180,230);this.groundMat=new st({color:16770772,roughness:.95});const t=new ge(e,this.groundMat);t.rotation.x=-Math.PI/2,t.position.set(0,-.04,-80),t.receiveShadow=!0,this.scene.add(t);const r=new Ht(5.8,.16,210);this.walkMat=new st({color:16774637,roughness:.85});const o=new ge(r,this.walkMat);o.position.set(-7.25,.05,-80),o.receiveShadow=!0;const l=o.clone();l.position.x=7.25,this.scene.add(o,l);const u=new nr(8.6,210),h=new st({color:2632246,roughness:.82}),f=new ge(u,h);f.rotation.x=-Math.PI/2,f.position.set(0,.01,-80),f.receiveShadow=!0,this.scene.add(f);const p=new nr(.14,1.9),m=new dn({color:16775152});for(let S=0;S<38;S++){const E=14-S*4.2;for(const M of[-1.3,1.3]){const y=new ge(p,m);y.rotation.x=-Math.PI/2,y.position.set(M,.025,E),this.scene.add(y),this.stripeMarkers.push(y)}}const _=new Ht(.36,.2,2.1),x=new st({color:16739115,roughness:.6}),g=new st({color:16777215,roughness:.6});for(let S=0;S<76;S++){const E=15-S*2.1,M=S%2===0?x:g,y=new ge(_,M);y.position.set(-4.35,.1,E),y.receiveShadow=!0;const R=new ge(_,M);R.position.set(4.35,.1,E),R.receiveShadow=!0,this.scene.add(y,R),this.curbBlocks.push(y,R)}}setupSculptedScenery(){const e=[16777215,16775152,16772829,16317180],t=[16739115,16347926,15357964,16486972],r=[[16739888,16747586,16756070],[16347926,16486972,16628340],[16735275,16744272,16752762]],o=new st({color:15196120,roughness:.85}),l=new st({color:16777215,roughness:.5}),u=new st({color:2565930,roughness:.4,metalness:.5}),h=new st({color:8146226,roughness:.82}),f=new st({color:14073769,roughness:.85}),p=new st({color:4906624,roughness:.75}),m=new st({color:16774084,emissive:16498468,emissiveIntensity:.3,roughness:.4});this.windowMat=new st({color:16771276,emissive:16757596,emissiveIntensity:.18,roughness:.3}),this.shopGlassMat=new st({color:16773334,emissive:16752196,emissiveIntensity:.25,roughness:.25}),this.lampBulbMat=new st({color:16776171,emissive:16763491,emissiveIntensity:.15,roughness:.2}),this.lampHaloMat=new dn({color:16764784,transparent:!0,opacity:0,blending:In,depthWrite:!1});const _=new Ht(.24,1,.24),x=new Ht(.14,.92,.82),g=new Ht(.17,.74,.64),S=new Ht(.26,.1,.92),E=new Ht(.95,.22,.64),M=new fn(.72,.66,.32,10),y=new fn(.62,.62,.35,10),R=new Or(.92,1),N=new Or(.7,1),w=new Or(.52,1),B=new Si(.1,0);for(let D=0;D<16;D++){const I=new Lt;I.position.z=12-D*9.5;for(const F of[-1,1]){const b=(D+(F>0?1:0))%3,A=4+D%3*.55,z=5.4+(D+(F>0?2:0))%4*1.55,J=5.2,K=F*(9.35+A*.3),le=K-F*(A/2),me=new st({color:e[(D+(F>0?2:0))%e.length],roughness:.72}),ae=new st({color:t[(D+(F>0?1:0))%t.length],roughness:.5}),fe=new ge(new Ht(A+.28,.48,J+.28),o);fe.position.set(K,.24,0),fe.receiveShadow=!0,I.add(fe);const H=new ge(new Ht(A,z,J),me);H.position.set(K,z/2+.24,0),H.castShadow=!0,H.receiveShadow=!0,I.add(H);for(const Ee of[-J/2+.08,J/2-.08]){const Le=new ge(_,l);Le.scale.y=z,Le.position.set(le,z/2+.24,Ee),I.add(Le)}const de=new ge(new Ht(A+.22,.18,J+.22),l);de.position.set(K,2.55,0),I.add(de);const ce=new ge(new Ht(.16,1.45,J*.56),this.shopGlassMat);ce.position.set(le-F*.02,1.18,0),I.add(ce);const k=5;for(let Ee=0;Ee<k;Ee++){const Le=-1.28+Ee*.64,nt=new ge(E,Ee%2===0?ae:l);nt.position.set(le-F*.38,2.08,Le),nt.rotation.z=F*.26,nt.castShadow=!0,I.add(nt)}const ie=Math.min(3,Math.floor((z-2.4)/1.55));for(let Ee=0;Ee<ie;Ee++){const Le=3.35+Ee*1.5;for(const nt of[-1.25,1.25]){const Ae=new ge(x,l);Ae.position.set(le-F*.02,Le,nt);const Be=new ge(g,this.windowMat);Be.position.set(le-F*.03,Le,nt);const tt=new ge(S,ae);tt.position.set(le-F*.07,Le-.46,nt),I.add(Ae,Be,tt)}}const De=z+.24,ee=new ge(new Ht(A+.38,.34,J+.38),ae);if(ee.position.set(K,De+.17,0),I.add(ee),b===0){const Ee=new ge(new Ht(A*.65,1.25,J*.62),me);Ee.position.set(K,De+.92,0),Ee.castShadow=!0;const Le=new ge(new Ht(A*.72,.22,J*.68),ae);Le.position.set(K,De+1.62,0),I.add(Ee,Le)}else if(b===1){const Ee=new ge(new er(A*.66,1.75,4),ae);Ee.rotation.y=Math.PI/4,Ee.position.set(K,De+1.18,0),Ee.castShadow=!0,I.add(Ee)}else{const Ee=new ge(new Ht(A+.14,.48,J+.14),l);Ee.position.set(K,De+.52,0);const Le=new ge(new fn(.55,.55,.95,12),o);Le.position.set(K,De+1.1,-.8);const nt=new ge(new er(.65,.5,12),ae);nt.position.set(K,De+1.8,-.8),I.add(Ee,Le,nt)}const pe=new Lt;pe.position.set(F*5.95,.12,2.8);const j=new ge(M,f);j.position.y=.16,j.receiveShadow=!0;const Z=new ge(y,p);Z.position.y=.18,pe.add(j,Z);const ue=new ge(new fn(.15,.26,1.45,10),h);ue.position.y=.85,ue.castShadow=!0;const xe=new ge(new fn(.08,.12,.72,8),h);xe.position.set(-.24*F,1.42,.1),xe.rotation.z=F*.55;const Ne=new ge(new fn(.07,.11,.65,8),h);Ne.position.set(.22*F,1.5,-.14),Ne.rotation.z=-F*.48,pe.add(ue,xe,Ne);const ot=r[(D+(F>0?1:0))%r.length],ze=new st({color:ot[0],roughness:.62,flatShading:!0}),Ze=new st({color:ot[1],roughness:.6,flatShading:!0}),W=new st({color:ot[2],roughness:.58,flatShading:!0}),It=new ge(R,ze);It.position.set(0,2.05,0),It.castShadow=!0;const vt=new ge(N,W);vt.position.set(.12*F,2.72,.08),vt.castShadow=!0;const mt=new ge(N,Ze);mt.position.set(-.52*F,1.88,.22),mt.castShadow=!0;const et=new ge(w,Ze);et.position.set(.5*F,1.92,-.25);const Ct=new ge(w,W);Ct.position.set(-.18*F,1.72,-.52),pe.add(It,vt,mt,et,Ct),[[-.65*F,2.05,.45],[.35*F,2.55,.42],[-.25*F,1.78,-.78]].forEach(([Ee,Le,nt])=>{const Ae=new ge(B,m);Ae.position.set(Ee,Le,nt),pe.add(Ae)}),I.add(pe);const U=new Lt;U.position.set(F*5.25,.12,-1.9);const C=new ge(new fn(.14,.22,.45,10),u);C.position.y=.22;const te=new ge(new fn(.055,.085,3.05,10),u);te.position.y=1.75,te.castShadow=!0;const ye=new ge(new Ht(.68,.07,.07),u);ye.position.set(-F*.28,3.24,0);const Se=new ge(new er(.22,.16,10),u);Se.position.set(-F*.56,3.26,0);const ve=new ge(new en(.18,12,10),this.lampBulbMat);ve.position.set(-F*.56,3.06,0);const je=new ge(new en(.46,12,10),this.lampHaloMat);je.position.set(-F*.56,3.06,0),U.add(C,te,ye,Se,ve,je),I.add(U)}this.scene.add(I),this.worldChunks.push(I)}this.cloudMat=new st({color:16777215,roughness:.9});for(let D=0;D<10;D++){const I=new Lt,F=new ge(new Or(1.5,1),this.cloudMat),b=new ge(new Or(1.15,1),this.cloudMat);b.position.set(1.25,-.15,.2);const A=new ge(new Or(1.1,1),this.cloudMat);A.position.set(-1.2,-.2,-.1),I.add(F,b,A),I.position.set((D%2===0?-1:1)*(8+D%4*5),12+D%3*2.2,-D*14),this.scene.add(I),this.clouds.push(I)}}buildCutePlayer(){const e=new st({color:16769481,roughness:.6});this.torsoMat=new st({color:16737318,roughness:.45,metalness:.1}),this.trimMat=new st({color:16777215,roughness:.45}),this.pantsMat=new st({color:2039848,roughness:.6}),this.hairMat=new st({color:3876896,roughness:.55});const t=new st({color:1579035,roughness:.25}),r=new st({color:16777215,roughness:.4}),o=new st({color:16748451,roughness:.6}),l=new ge(new yn(.38,.42,8,16),this.torsoMat);l.position.y=1.02,l.castShadow=!0,this.playerBodyGroup.add(l);const u=new ge(new en(.25,12,10),this.trimMat);u.scale.set(1.12,.78,.52),u.position.set(0,.98,-.26),this.playerBodyGroup.add(u);const h=new ge(new tr(.28,.06,8,18),this.trimMat);h.rotation.x=Math.PI/2,h.position.set(0,1.32,0),this.playerBodyGroup.add(h);const f=new Ht(.76,1.05,.06),p=new st({color:14427686,roughness:.5,side:Xn});this.capeMesh=new ge(f,p),this.capeMesh.position.set(0,.85,.38),this.capeMesh.rotation.x=.28,this.capeMesh.visible=!1,this.playerBodyGroup.add(this.capeMesh),this.scarfGroup=new Lt;const m=new st({color:1096065,emissive:413243,emissiveIntensity:.35,roughness:.4}),_=new ge(new tr(.31,.075,8,16),m);_.rotation.x=Math.PI/2,_.position.set(0,1.34,0);const x=new ge(new yn(.07,.48,6,8),m);x.position.set(-.14,1.15,.44),x.rotation.x=.85;const g=new ge(new yn(.07,.42,6,8),m);g.position.set(.14,1.18,.42),g.rotation.x=.78,this.scarfGroup.add(_,x,g),this.scarfGroup.visible=!1,this.playerBodyGroup.add(this.scarfGroup);const S=new Lt;S.position.y=1.76;const E=new ge(new en(.46,20,18),e);E.castShadow=!0,S.add(E);const M=new ge(new en(.485,20,16,0,Math.PI*2,0,Math.PI*.65),this.hairMat);M.rotation.x=-.24,S.add(M);const y=new ge(new yn(.1,.18,6,10),this.hairMat);y.position.set(0,.24,-.41),y.rotation.z=.12;const R=new ge(new yn(.09,.16,6,10),this.hairMat);R.position.set(-.2,.22,-.38),R.rotation.z=-.32;const N=new ge(new yn(.09,.16,6,10),this.hairMat);N.position.set(.2,.22,-.38),N.rotation.z=.32,S.add(y,R,N);for(const ze of[-1,1]){const Ze=new ge(new yn(.095,.26,6,10),this.hairMat);Ze.position.set(ze*.42,-.02,-.14),S.add(Ze)}const w=new ge(new en(.2,12,10),this.hairMat);w.position.set(0,.04,.48),S.add(w);for(const ze of[-1,1]){const Ze=new ge(new en(.072,10,10),t);Ze.position.set(ze*.17,.01,-.42);const W=new ge(new en(.025,8,8),r);W.position.set(ze*.19,.035,-.475);const It=new ge(new en(.08,10,10),o);It.scale.set(1.25,.72,.5),It.position.set(ze*.28,-.1,-.38),S.add(Ze,W,It)}const B=new st({color:16735258,roughness:.45}),D=new st({color:16754360,roughness:.5}),I=new Lt;for(const ze of[-1,1]){const Ze=new ge(new er(.21,.42,12),B);Ze.position.set(ze*.28,.48,0),Ze.rotation.z=-ze*.34,Ze.castShadow=!0;const W=new ge(new er(.11,.25,10),D);W.position.set(ze*.28,.46,-.05),W.rotation.z=-ze*.34,I.add(Ze,W)}const F=new Lt,b=new st({color:16775926,roughness:.45});for(const ze of[-1,1]){const Ze=new ge(new yn(.11,.52,8,12),b);Ze.position.set(ze*.21,.68,0),Ze.rotation.z=-ze*.14,Ze.castShadow=!0;const W=new ge(new yn(.06,.36,6,10),D);W.position.set(ze*.21,.68,-.06),W.rotation.z=-ze*.14,F.add(Ze,W)}const A=new Lt,z=new ge(new en(.495,18,14,0,Math.PI*2,0,Math.PI*.52),B);z.position.y=.06,z.castShadow=!0;const J=new ge(new Ht(.62,.07,.45),B);J.position.set(0,.12,-.44),J.rotation.x=.12;const K=new ge(new en(.07,10,10),r);K.position.set(0,.55,0),A.add(z,J,K);const le=new Lt,me=new st({color:1976635,roughness:.35}),ae=new st({color:2282478,emissive:440020,emissiveIntensity:.75,roughness:.2}),fe=new ge(new tr(.51,.055,10,24,Math.PI),me);fe.position.set(0,.04,0),le.add(fe);for(const ze of[-1,1]){const Ze=new ge(new fn(.18,.18,.14,16),me);Ze.rotation.z=Math.PI/2,Ze.position.set(ze*.51,.02,0);const W=new ge(new tr(.14,.03,8,16),ae);W.rotation.y=Math.PI/2,W.position.set(ze*.58,.02,0),le.add(Ze,W)}const H=new Lt,de=new st({color:16498468,emissive:11817737,emissiveIntensity:.35,roughness:.25,metalness:.65}),ce=new st({color:15680580,emissive:14427686,emissiveIntensity:.5,roughness:.2}),k=new ge(new fn(.36,.33,.22,18),de);k.position.y=.5,H.add(k);for(let ze=0;ze<6;ze++){const Ze=ze/6*Math.PI*2,W=new ge(new er(.09,.24,8),de);W.position.set(Math.cos(Ze)*.31,.69,Math.sin(Ze)*.31);const It=new ge(new Si(.055,0),ce);It.position.set(Math.cos(Ze)*.35,.5,Math.sin(Ze)*.35),H.add(W,It)}const ie=new Lt,De=new st({color:16707722,emissive:16096779,emissiveIntensity:.9,roughness:.15});this.haloMesh=new ge(new tr(.38,.055,12,28),De),this.haloMesh.rotation.x=Math.PI/2-.15,this.haloMesh.position.y=.76,ie.add(this.haloMesh);const ee=new Lt,pe=new st({color:7153881,emissive:3868516,emissiveIntensity:.3,roughness:.5}),j=new ge(new fn(.68,.68,.06,22),pe);j.position.y=.38;const Z=new ge(new fn(.39,.41,.11,18),de);Z.position.y=.45;const ue=new ge(new er(.39,.85,18),pe);ue.position.set(0,.88,.05),ue.rotation.x=-.18;const xe=new ge(new Si(.11,0),De);xe.position.set(0,1.3,.14),ee.add(j,Z,ue,xe),S.add(I,F,A,le,H,ie,ee),this.headwearGroups={cat:I,bunny:F,cap:A,headphones:le,crown:H,halo:ie,wizard:ee},this.playerBodyGroup.add(S);const Ne=new yn(.11,.34,6,10);this.leftArm=new ge(Ne,this.torsoMat),this.leftArm.position.set(-.48,1.06,0),this.leftArm.castShadow=!0,this.rightArm=new ge(Ne,this.torsoMat),this.rightArm.position.set(.48,1.06,0),this.rightArm.castShadow=!0,this.playerBodyGroup.add(this.leftArm,this.rightArm);const ot=new yn(.13,.34,6,10);this.leftLeg=new ge(ot,this.pantsMat),this.leftLeg.position.set(-.19,.36,0),this.leftLeg.castShadow=!0,this.rightLeg=new ge(ot,this.pantsMat),this.rightLeg.position.set(.19,.36,0),this.rightLeg.castShadow=!0,this.playerBodyGroup.add(this.leftLeg,this.rightLeg),this.buildNonObstructiveAuras()}buildNonObstructiveAuras(){this.groundAuraGroup=new Lt,this.groundAuraGroup.position.y=.04,this.groundGlowMat=new dn({color:16752451,transparent:!0,opacity:.18,blending:In,depthWrite:!1,side:Xn});const e=new ge(new rc(.95,28),this.groundGlowMat);e.rotation.x=-Math.PI/2,this.groundAuraGroup.add(e),this.outerAuraRingMat=new dn({color:16739115,transparent:!0,opacity:.58,blending:In,depthWrite:!1,side:Xn}),this.outerAuraRing=new ge(new sc(.82,.96,8),this.outerAuraRingMat),this.outerAuraRing.rotation.x=-Math.PI/2,this.groundAuraGroup.add(this.outerAuraRing),this.innerAuraRingMat=new dn({color:16498468,transparent:!0,opacity:.52,blending:In,depthWrite:!1,side:Xn}),this.innerAuraRing=new ge(new sc(.5,.62,6),this.innerAuraRingMat),this.innerAuraRing.rotation.x=-Math.PI/2,this.groundAuraGroup.add(this.innerAuraRing),this.ankleSparksGroup=new Lt,this.ankleSparkMats=[];for(let h=0;h<4;h++){const f=h/4*Math.PI*2,p=new dn({color:16777215,transparent:!0,opacity:.65,blending:In,depthWrite:!1});this.ankleSparkMats.push(p);const m=new ge(new Si(.075,0),p);m.position.set(Math.cos(f)*.88,.12,Math.sin(f)*.88),this.ankleSparksGroup.add(m)}this.groundAuraGroup.add(this.ankleSparksGroup),this.groundAuraGroup.visible=!1,this.playerGroup.add(this.groundAuraGroup),this.wingsRoot=new Lt,this.wingsRoot.position.set(0,1.04,.3),this.leftWingGroup=new Lt,this.rightWingGroup=new Lt;const t=new dn({color:16739115,transparent:!0,opacity:.66,blending:In,depthWrite:!1}),r=new dn({color:16638023,transparent:!0,opacity:.72,blending:In,depthWrite:!1});for(const h of[-1,1]){const f=h<0?this.leftWingGroup:this.rightWingGroup;for(let p=0;p<4;p++){const m=.56-p*.09,_=new ge(new yn(.06,m,6,10),p%2===0?t:r);_.position.set(h*(.3+p*.11),.16-p*.11,.04),_.rotation.z=-h*(.76+p*.17),f.add(_)}}this.wingsRoot.add(this.leftWingGroup,this.rightWingGroup),this.wingsRoot.visible=!1,this.playerBodyGroup.add(this.wingsRoot),this.iceRingGroup=new Lt,this.iceRingGroup.position.y=.06;const o=new dn({color:8246268,transparent:!0,opacity:.62,blending:In,depthWrite:!1}),l=new ge(new tr(1.06,.025,8,32),o);l.rotation.x=Math.PI/2,this.iceRingGroup.add(l);for(let h=0;h<6;h++){const f=h/6*Math.PI*2,p=new ge(new Si(.09,0),o);p.position.set(Math.cos(f)*1.06,.1,Math.sin(f)*1.06),this.iceRingGroup.add(p)}this.iceRingGroup.visible=!1,this.playerGroup.add(this.iceRingGroup),this.orbitOrbsGroup=new Lt,this.orbitOrbsGroup.position.y=.62,[11032055,16498468,3718648].forEach((h,f)=>{const p=f/3*Math.PI*2,m=new dn({color:h,transparent:!0,opacity:.72,blending:In,depthWrite:!1}),_=new Lt;_.position.set(Math.cos(p)*.92,0,Math.sin(p)*.92);const x=new ge(new Si(.11,0),m),g=new ge(new tr(.17,.015,8,16),m);g.rotation.x=.8,_.add(x,g),this.orbitOrbsGroup.add(_)}),this.orbitOrbsGroup.visible=!1,this.playerGroup.add(this.orbitOrbsGroup)}buildInspectorDog(){const e=new st({color:16171659,roughness:.65}),t=new st({color:16774632,roughness:.65}),r=new st({color:12153660,roughness:.7}),o=new st({color:2306381,roughness:.45}),l=new st({color:16758784,roughness:.3,metalness:.4}),u=new st({color:1842210,roughness:.4}),h=new ge(new en(.55,18,16),e);h.scale.set(1.05,.92,1.22),h.position.set(0,.68,0),h.castShadow=!0,this.dogGroup.add(h);const f=new ge(new en(.42,14,12),t);f.position.set(0,.64,-.26),this.dogGroup.add(f);const p=new ge(new en(.44,18,16),e);p.position.set(0,1.18,-.44),p.castShadow=!0,this.dogGroup.add(p);const m=new ge(new en(.2,12,10),t);m.position.set(0,1.1,-.82);const _=new ge(new en(.08,10,10),u);_.position.set(0,1.16,-.98),this.dogGroup.add(m,_);for(const y of[-1,1]){const R=new ge(new yn(.11,.26,6,10),r);R.position.set(y*.42,1.16,-.4),R.rotation.z=y*.35,this.dogGroup.add(R)}const x=new ge(new fn(.32,.27,.18,16),o);x.position.set(0,1.62,-.44);const g=new ge(new Ht(.42,.05,.24),u);g.position.set(0,1.54,-.68);const S=new ge(new Si(.08,0),l);S.position.set(0,1.64,-.73),this.dogGroup.add(x,g,S);const E=new yn(.11,.22,6,8),M=[[-.28,-.35],[.28,-.35],[-.28,.35],[.28,.35]];this.dogLegs=M.map(([y,R])=>{const N=new ge(E,e);return N.position.set(y,.24,R),N.castShadow=!0,this.dogGroup.add(N),N}),this.dogTail=new ge(new yn(.08,.25,6,8),t),this.dogTail.position.set(0,.92,.64),this.dogTail.rotation.x=.6,this.dogGroup.add(this.dogTail)}applyLoadoutToMeshes(){Object.keys(this.headwearGroups).forEach(o=>{this.headwearGroups[o].visible=o===this.loadout.headwear});const e=yg[this.loadout.hairColor]??yg.choco;this.hairMat.color.setHex(e.color),this.hairMat.emissive.setHex(e.emissive),this.hairMat.emissiveIntensity=e.emissive?.55:0;const t=xg[this.loadout.outfit]??xg.orange_hoodie;this.torsoMat.color.setHex(t.torsoColor),this.torsoMat.emissive.setHex(t.torsoEmissive??0),this.torsoMat.emissiveIntensity=t.torsoEmissive?.45:0,this.trimMat.color.setHex(t.trimColor),this.pantsMat.color.setHex(t.pantsColor),this.capeMesh.visible=!!t.hasCape,t.capeColor&&this.capeMesh.material.color.setHex(t.capeColor),this.scarfGroup.visible=!!t.hasScarf;const r=Mg(this.loadout);if(r.length>0){this.groundAuraGroup.visible=!0;const o=r[0],l=r[1]??r[0];this.outerAuraRingMat.color.setHex(o),this.innerAuraRingMat.color.setHex(l),this.groundGlowMat.color.setHex(o),this.ankleSparkMats.forEach((u,h)=>{u.color.setHex(h%2===0?o:l)})}else this.groundAuraGroup.visible=!1;this.wingsRoot.visible=this.loadout.effect==="fire_wings",this.iceRingGroup.visible=this.loadout.effect==="ice_crystal",this.orbitOrbsGroup.visible=this.loadout.effect==="orbit_orbs"}setTimeMode(e){this.timeMode=e,e==="cycle"&&(this.cycleElapsed=this.nightBlend>.5?oa:0),this.emitHud()}isTargetNight(){return this.timeMode==="night"?!0:this.timeMode==="day"?!1:this.cycleElapsed%(oa*2)>=oa}getCycleSecondsLeft(){if(this.timeMode!=="cycle")return 0;const e=this.cycleElapsed%oa;return Math.max(1,Math.ceil(oa-e))}updateDayNightAtmosphere(e){this.timeMode==="cycle"&&this.phase!=="paused"&&(this.cycleElapsed+=e);const t=this.isTargetNight()?1:0;this.nightBlend=jn.lerp(this.nightBlend,t,Math.min(1,e*1.6));const r=this.nightBlend,o=new at(16773606),l=new at(791592);this.skyBgColor.lerpColors(o,l,r),this.fogRef.color.copy(this.skyBgColor),this.groundMat.color.lerpColors(new at(16770772),new at(1450040),r),this.walkMat.color.lerpColors(new at(16774637),new at(2634573),r),this.cloudMat.color.lerpColors(new at(16777215),new at(2306386),r),this.hemiLight.color.lerpColors(new at(16775925),new at(5997270),r),this.hemiLight.groundColor.lerpColors(new at(16766906),new at(1581110),r),this.hemiLight.intensity=jn.lerp(1.18,.72,r),this.dirLight.color.lerpColors(new at(16774893),new at(10404095),r),this.dirLight.intensity=jn.lerp(1.35,.78,r),this.playerNightLight.intensity=r*1.5,this.playerNightLight.position.set(this.playerGroup.position.x,this.playerGroup.position.y+3.4,this.playerGroup.position.z+2.2),this.moonDiscMat.opacity=r,this.moonGlowMat.opacity=r*.34,this.skyStarsMat.opacity=r*(.72+.25*Math.sin(this.runTime*2.6)),this.windowMat.emissiveIntensity=jn.lerp(.15,1.25,r),this.shopGlassMat.emissiveIntensity=jn.lerp(.22,1.35,r),this.lampBulbMat.emissiveIntensity=jn.lerp(.12,1.75,r),this.lampHaloMat.opacity=r*.32}setLoadout(e){this.loadout={...e},this.applyLoadoutToMeshes()}enterWardrobe(e){this.setLoadout(e),this.clearDynamicEntities(),this.phase="wardrobe",this.wardrobeSpinAngle=0,this.dogGroup.visible=!1,this.callbacks.onPhaseChange("wardrobe")}exitWardrobe(e){this.setLoadout(e),this.playerGroup.rotation.y=0,this.dogGroup.visible=!0,this.phase="menu",this.callbacks.onPhaseChange("menu")}spinWardrobePreview(e=!1){this.wardrobeSpinImpulse=e?9.5:6.2,e&&this.spawnSparkles(new G(this.playerGroup.position.x,1.1,this.playerGroup.position.z),16498468,16,.55,.75)}setDifficulty(e){this.difficultyId=e}setChapterFilter(e){this.chapterFilter=e}startNewRun(e,t,r){this.chapterFilter=e,this.difficultyId=t,this.setLoadout(r);const o=ca.find(l=>l.id===t)??ca[1];this.clearDynamicEntities(),this.playerGroup.rotation.y=0,this.dogGroup.visible=!0,this.currentLane=1,this.playerX=0,this.playerY=0,this.playerVy=0,this.isJumping=!1,this.slideTimer=0,this.score=0,this.maxHearts=o.maxHearts,this.hearts=o.maxHearts,this.combo=0,this.maxCombo=0,this.multiplier=1,this.starsInRun=0,this.coinsEarnedInRun=0,this.correctInRun=0,this.attemptedInRun=0,this.chaserDistance=100,this.slowMoEnergy=100,this.slowMoActive=!1,this.isDashing=!1,this.turboTimer=0,this.turboGraceTimer=0,this.currentSpeedMultiplier=1,this.spawnHorizonWave(-62),this.spawnHorizonWave(-102),this.distanceUntilNextWave=28,this.runQuestions=[...$w(e)],this.questionCursor=0,this.activeQuestion=null,this.phase="countdown",this.callbacks.onPhaseChange("countdown"),this.emitHud()}beginPlayingAfterCountdown(){this.phase==="countdown"&&(this.phase="playing",this.callbacks.onPhaseChange("playing"),this.spawnNextQuestionGateOnly(),this.emitHud())}pauseGame(){this.phase==="playing"&&(this.phase="paused",this.callbacks.onPhaseChange("paused"))}resumeGame(){this.phase==="paused"&&(this.clock.getDelta(),this.phase="playing",this.callbacks.onPhaseChange("playing"))}returnToMenu(){this.clearDynamicEntities(),this.activeQuestion=null,this.playerGroup.rotation.y=0,this.dogGroup.visible=!0,this.currentLane=1,this.playerY=0,this.playerVy=0,this.isJumping=!1,this.slideTimer=0,this.slowMoActive=!1,this.isDashing=!1,this.turboTimer=0,this.turboGraceTimer=0,this.currentSpeedMultiplier=1,this.chaserDistance=100,this.phase="menu",this.callbacks.onPhaseChange("menu"),this.emitHud()}moveLane(e){if(this.phase!=="playing")return;const t=Math.max(0,Math.min(2,this.currentLane+e));t!==this.currentLane&&(this.currentLane=t,dt.playLaneMove(),this.emitHud())}selectLane(e){this.phase==="playing"&&(this.currentLane=e,dt.playLaneMove(),this.emitHud())}answerChoiceByClick(e){this.phase!=="playing"||!this.activeGate||!this.activeQuestion||(this.currentLane=e,this.resolveGateCrossing())}jump(){this.phase==="playing"&&(this.isJumping||(this.isJumping=!0,this.slideTimer=0,this.playerVy=12.2,dt.playJump()))}slide(){this.phase==="playing"&&(this.slideTimer=.65,this.isJumping&&(this.playerVy=-18),dt.playSlide())}triggerFastDash(){this.phase!=="playing"||!this.activeGate||!this.activeQuestion||this.resolveGateCrossing()}toggleSlowMo(){if(this.phase==="playing"){if(!this.slowMoActive&&this.slowMoEnergy<12){this.callbacks.onToast("พลังชะลอเวลายังไม่พอ รอรีชาร์จแป๊บนึงนะ!","info");return}this.slowMoActive=!this.slowMoActive,dt.playSlowMo(this.slowMoActive),this.emitHud()}}clearDynamicEntities(){this.obstacles.forEach(e=>this.scene.remove(e.mesh)),this.obstacles=[],this.stars.forEach(e=>this.scene.remove(e.mesh)),this.stars=[],this.particles.forEach(e=>{this.scene.remove(e.mesh),e.mat.dispose()}),this.particles=[],this.disposeGate()}disposeGate(){this.activeGate&&(this.scene.remove(this.activeGate.group),this.activeGate.textures.forEach(e=>e.dispose()),this.activeGate=null)}getDifficultyConfig(){return ca.find(e=>e.id===this.difficultyId)??ca[1]}getBaseTrackSpeed(){const e=this.getDifficultyConfig(),t=Math.min(3.5,this.questionCursor*.055);return e.id==="easy"?10.5+t*.7:e.id==="hard"?15.8+t:13+t*.85}spawnNextQuestionGateOnly(){if(this.disposeGate(),this.isDashing=!1,this.questionCursor>=this.runQuestions.length){this.finishRun(!0);return}const e=this.runQuestions[this.questionCursor],r=this.getDifficultyConfig().questionDurationSec,o=-136,l=[e.correctAnswer,e.distractors[0],e.distractors[1]];for(let h=l.length-1;h>0;h--){const f=Math.floor(Math.random()*(h+1));[l[h],l[f]]=[l[f],l[h]]}const u=l.indexOf(e.correctAnswer);this.activeQuestion={question:e,indexInRun:this.questionCursor,totalInRun:this.runQuestions.length,laneChoices:[l[0],l[1],l[2]],correctLane:u,elapsedSec:0,durationSec:r},this.activeGate=this.createGateTriplet([l[0],l[1],l[2]],o),this.scene.add(this.activeGate.group),this.emitHud()}spawnHorizonWave(e){this.obstacles=this.obstacles.filter(l=>l.mesh.position.z>8?(this.scene.remove(l.mesh),!1):!0),this.stars=this.stars.filter(l=>l.mesh.position.z>8||l.collected?(this.scene.remove(l.mesh),!1):!0);const t=this.activeGate&&Math.abs(this.activeGate.group.position.z-e)<16,r=[0,1,2],o=r[Math.floor(Math.random()*3)];r.forEach(l=>{if(l===o||t){if(l===o)for(let u=0;u<3;u++)this.spawnStar(l,e-u*2.5,.85)}else Math.random()<.65&&(this.spawnObstacle(l,e),this.spawnStar(l,e,2.25))})}createGateLabelTexture(e,t){const r=document.createElement("canvas");r.width=512,r.height=320;const o=r.getContext("2d");o.clearRect(0,0,r.width,r.height);const l=(p,m,_,x,g)=>{o.beginPath(),o.moveTo(p+g,m),o.arcTo(p+_,m,p+_,m+x,g),o.arcTo(p+_,m+x,p,m+x,g),o.arcTo(p,m+x,p,m,g),o.arcTo(p,m,p+_,m,g),o.closePath()};l(16,16,480,288,44),o.fillStyle="rgba(255, 255, 255, 0.96)",o.fill(),o.lineWidth=14,o.strokeStyle="#FF6B2B",o.stroke();const u=["ซ้าย • คลิก / 1","กลาง • คลิก / 2","ขวา • คลิก / 3"];l(128,36,256,56,28),o.fillStyle="#FFE8DC",o.fill(),o.fillStyle="#EA580C",o.font="700 25px Kanit, Nunito, sans-serif",o.textAlign="center",o.textBaseline="middle",o.fillText(u[t],256,65),o.fillStyle="#18181B";const h=e.length>6?72:e.length>4?86:104;o.font=`900 ${h}px Nunito, Kanit, sans-serif`,o.fillText(e,256,198);const f=new Cw(r);return f.anisotropy=4,f.needsUpdate=!0,f}createGateTriplet(e,t){const r=new Lt;r.position.z=t;const o=new st({color:16777215,roughness:.4}),l=new st({color:16739115,emissive:16733440,emissiveIntensity:.3,roughness:.35});[-3.9,-1.3,1.3,3.9].forEach(m=>{const _=new ge(new fn(.16,.2,4.1,12),o);_.position.set(m,2.05,0),_.castShadow=!0;const x=new ge(new en(.24,12,10),l);x.position.set(m,4.15,0),r.add(_,x)});const h=new ge(new Ht(8.2,.32,.36),l);h.position.set(0,4.05,0),r.add(h);const f=[],p=[];for(let m=0;m<3;m++){const _=sa[m],x=new dn({color:16747084,transparent:!0,opacity:.22,side:Xn}),g=new ge(new nr(2.3,3.7),x);g.position.set(_,1.9,0),r.add(g),f.push(g);const S=this.createGateLabelTexture(e[m],m);p.push(S);const E=new dn({map:S,transparent:!0}),M=new ge(new nr(2.32,1.45),E);M.position.set(_,2.65,.12),r.add(M)}return{group:r,portals:f,textures:p,spawnZ:t,resolved:!1}}spawnObstacle(e,t){const r=new Lt;r.position.set(sa[e],0,t);const o=new st({color:16735258,emissive:8138002,emissiveIntensity:.2,roughness:.45}),l=new st({color:16777215,roughness:.45}),u=new st({color:4144966,roughness:.6});for(const h of[-.88,.88]){const f=new ge(new fn(.08,.1,.92,10),u);f.position.set(h,.46,0),f.castShadow=!0,r.add(f)}for(let h=0;h<5;h++){const f=new ge(new Ht(.38,.32,.22),h%2===0?o:l);f.position.set(-.76+h*.38,.72,0),f.castShadow=!0,r.add(f)}this.scene.add(r),this.obstacles.push({mesh:r,lane:e,kind:"hurdle",hit:!1})}spawnStar(e,t,r){const o=new ge(this.starGeo,this.starMat);o.position.set(sa[e],r,t),o.castShadow=!0,this.scene.add(o),this.stars.push({mesh:o,lane:e,baseY:r,collected:!1,phase:Math.random()*Math.PI*2})}spawnSparkles(e,t,r=10,o=.42,l=.7){for(let u=0;u<r;u++){const h=new dn({color:t,transparent:!0,opacity:.75,blending:In,depthWrite:!1}),f=new ge(this.particleGeo,h);f.position.copy(e),f.scale.setScalar(l);const p=u/r*Math.PI*2+Math.random()*.4,m=1.6+Math.random()*2.6,_=new G(Math.cos(p)*m,1+Math.random()*2,(Math.random()-.5)*2);this.scene.add(f),this.particles.push({mesh:f,mat:h,vel:_,life:0,maxLife:o,baseScale:l})}}emitLowAuraMotes(e){if(this.trailSpawnAccum+=e,this.trailSpawnAccum<.09)return;this.trailSpawnAccum=0;let t=Mg(this.loadout);if(this.loadout.effect==="rainbow_stars"&&(t=[Sg[Math.floor(Math.random()*Sg.length)]]),t.length===0)return;const r=t[Math.floor(Math.random()*t.length)],o=Math.random()*Math.PI*2,l=.65+Math.random()*.35,u=this.playerGroup.position.x+Math.cos(o)*l,h=this.playerGroup.position.y+.08+Math.random()*.25,f=this.playerGroup.position.z+Math.sin(o)*l,p=new dn({color:r,transparent:!0,opacity:.48,blending:In,depthWrite:!1}),m=new ge(this.particleGeo,p);m.position.set(u,h,f),m.scale.setScalar(.45);const _=new G((Math.random()-.5)*.35,.45+Math.random()*.45,this.phase==="wardrobe"?0:1.4);this.scene.add(m),this.particles.push({mesh:m,mat:p,vel:_,life:0,maxLife:.45,baseScale:.45})}applyMistake(e){this.hearts=Math.max(0,this.hearts-1),this.combo=0,this.multiplier=1,this.turboTimer=0;const t=this.maxHearts>0?this.hearts/this.maxHearts:0;this.chaserDistance=Math.max(0,Math.min(this.chaserDistance-24,Math.round(t*100))),dt.playWrong(),this.spawnSparkles(new G(this.playerX,this.playerY+.9,0),15680580,10),this.callbacks.onToast(e,"warning"),this.hearts<=0&&(this.chaserDistance=0,this.finishRun(!1))}resolveGateCrossing(){if(!this.activeGate||!this.activeQuestion||this.activeGate.resolved)return;this.activeGate.resolved=!0;const e=this.activeQuestion,t=this.currentLane===e.correctLane,r=e.elapsedSec;if(this.attemptedInRun+=1,this.callbacks.onQuestionAnswered(e.question.chapter,t),t){this.correctInRun+=1,this.combo+=1,this.maxCombo=Math.max(this.maxCombo,this.combo),this.multiplier=Math.min(5,1+Math.floor(this.combo/3));const{bonus:o}=d0(r),l=o*this.multiplier;this.score+=l;const u=o>=300?25:15;this.coinsEarnedInRun+=u,this.callbacks.onCoinsEarned(u),this.chaserDistance=Math.min(100,this.chaserDistance+10),this.slowMoEnergy=Math.min(100,this.slowMoEnergy+18),this.turboTimer=2.8,this.turboGraceTimer=1,dt.playCorrect(),dt.playDash(),this.spawnSparkles(new G(sa[this.currentLane],.8,0),2278750,14),this.callbacks.onToast(`ถูกต้อง! สปีดวิ่งไว ⚡ +${l} แต้ม (+${u} 🪙)`,"success")}else this.applyMistake(`เกือบถูกแล้ว สู้ๆ นะ! (เฉลย: ${e.question.correctAnswer})`);this.isDashing=!1,this.phase==="playing"&&(this.questionCursor+=1,this.spawnNextQuestionGateOnly()),this.emitHud()}finishRun(e){this.phase=e?"victory":"gameover",this.slowMoActive=!1,this.isDashing=!1,this.turboTimer=0,e&&(this.coinsEarnedInRun+=100,this.callbacks.onCoinsEarned(100),dt.playVictory()),this.callbacks.onPhaseChange(this.phase),this.callbacks.onRunFinished({victory:e,score:Math.round(this.score),stars:this.starsInRun,coinsEarned:this.coinsEarnedInRun,correct:this.correctInRun,attempted:this.attemptedInRun,maxCombo:this.maxCombo}),this.emitHud()}emitHud(){this.callbacks.onHudUpdate({score:Math.round(this.score),hearts:this.hearts,maxHearts:this.maxHearts,multiplier:this.multiplier,maxCombo:this.maxCombo,starsInRun:this.starsInRun,coinsEarnedInRun:this.coinsEarnedInRun,correctInRun:this.correctInRun,attemptedInRun:this.attemptedInRun,currentLane:this.currentLane,chaserDistance:Math.round(this.chaserDistance),slowMoEnergy:Math.round(this.slowMoEnergy),slowMoActive:this.slowMoActive,isDashing:this.isDashing,isTurbo:this.turboTimer>0,isNightNow:this.isTargetNight(),cycleSecondsLeft:this.getCycleSecondsLeft(),activeQuestion:this.activeQuestion?{...this.activeQuestion}:null})}destroy(){cancelAnimationFrame(this.animFrameId),window.removeEventListener("resize",this.handleResize),this.clearDynamicEntities(),this.renderer.dispose()}}const m0="prime_runner_cute_math_stats_v1",g0=400;function tc(){return{highScore:0,totalCorrect:0,totalAttempted:0,totalStars:0,coins:g0,ownedItems:[...f0],equipped:{...oo},timeMode:"cycle",chapters:{1:{correct:0,attempted:0},2:{correct:0,attempted:0},3:{correct:0,attempted:0},4:{correct:0,attempted:0},5:{correct:0,attempted:0}}}}function Ch(){var s,e,t,r,o,l,u,h,f;try{const p=localStorage.getItem(m0);if(!p)return tc();const m=JSON.parse(p),_=tc(),x=typeof m.totalCorrect=="number"?m.totalCorrect:0,g=typeof m.totalStars=="number"?m.totalStars:0,S=typeof m.coins=="number"?m.coins:g0+x*15+g*5,E=new Set([...f0,...Array.isArray(m.ownedItems)?m.ownedItems:[]]);return{highScore:typeof m.highScore=="number"?m.highScore:0,totalCorrect:x,totalAttempted:typeof m.totalAttempted=="number"?m.totalAttempted:0,totalStars:g,coins:S,ownedItems:Array.from(E),equipped:{headwear:((s=m.equipped)==null?void 0:s.headwear)??oo.headwear,outfit:((e=m.equipped)==null?void 0:e.outfit)??oo.outfit,hairColor:((t=m.equipped)==null?void 0:t.hairColor)??oo.hairColor,effect:((r=m.equipped)==null?void 0:r.effect)??oo.effect},timeMode:m.timeMode==="day"||m.timeMode==="night"||m.timeMode==="cycle"?m.timeMode:"cycle",chapters:{1:((o=m.chapters)==null?void 0:o[1])??_.chapters[1],2:((l=m.chapters)==null?void 0:l[2])??_.chapters[2],3:((u=m.chapters)==null?void 0:u[3])??_.chapters[3],4:((h=m.chapters)==null?void 0:h[4])??_.chapters[4],5:((f=m.chapters)==null?void 0:f[5])??_.chapters[5]}}}catch{return tc()}}function fs(s){try{localStorage.setItem(m0,JSON.stringify(s))}catch{}}function Qw(s){const t={...tc(),coins:s.coins,ownedItems:s.ownedItems,equipped:s.equipped,timeMode:s.timeMode};return fs(t),t}/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eE=s=>s.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),v0=(...s)=>s.filter((e,t,r)=>!!e&&e.trim()!==""&&r.indexOf(e)===t).join(" ").trim();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var tE={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nE=Ft.forwardRef(({color:s="currentColor",size:e=24,strokeWidth:t=2,absoluteStrokeWidth:r,className:o="",children:l,iconNode:u,...h},f)=>Ft.createElement("svg",{ref:f,...tE,width:e,height:e,stroke:s,strokeWidth:r?Number(t)*24/Number(e):t,className:v0("lucide",o),...h},[...u.map(([p,m])=>Ft.createElement(p,m)),...Array.isArray(l)?l:[l]]));/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gn=(s,e)=>{const t=Ft.forwardRef(({className:r,...o},l)=>Ft.createElement(nE,{ref:l,iconNode:e,className:v0(`lucide-${eE(s)}`,r),...o}));return t.displayName=`${s}`,t};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iE=gn("ArrowDown",[["path",{d:"M12 5v14",key:"s699le"}],["path",{d:"m19 12-7 7-7-7",key:"1idqje"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rE=gn("ArrowLeft",[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _0=gn("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sE=gn("ArrowUp",[["path",{d:"m5 12 7-7 7 7",key:"hav0vg"}],["path",{d:"M12 19V5",key:"x0mq9r"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oE=gn("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aE=gn("Lock",[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ld=gn("Moon",[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",key:"a7tn18"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lE=gn("Pause",[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1",key:"zuxfzm"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1",key:"1okwgv"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cE=gn("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uE=gn("RotateCw",[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8",key:"1p45f6"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hE=gn("ShoppingBag",[["path",{d:"M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z",key:"hou9p0"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M16 10a4 4 0 0 1-8 0",key:"1ltviw"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const y0=gn("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nd=gn("Sun",[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dE=gn("Sunset",[["path",{d:"M12 10V2",key:"16sf7g"}],["path",{d:"m4.93 10.93 1.41 1.41",key:"2a7f42"}],["path",{d:"M2 18h2",key:"j10viu"}],["path",{d:"M20 18h2",key:"wocana"}],["path",{d:"m19.07 10.93-1.41 1.41",key:"15zs5n"}],["path",{d:"M22 22H2",key:"19qnx5"}],["path",{d:"m16 6-4 4-4-4",key:"6wukr"}],["path",{d:"M16 18a4 4 0 0 0-8 0",key:"1lzouq"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fE=gn("Volume2",[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pE=gn("VolumeX",[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15",key:"1ewh16"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15",key:"5ykzw1"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dd=gn("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mE=gn("Zap",[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]]),gE=[{id:"day",title:"กลางวันตลอด",sub:"ไม่มีกลางคืน",icon:"day"},{id:"cycle",title:"สลับทุก 1 นาที",sub:"กลางวัน ↔ กลางคืน",icon:"cycle"},{id:"night",title:"โหมดกลางคืน",sub:"ไฟเมือง & ดวงดาว",icon:"night"}],vE=({selectedChapter:s,selectedDifficulty:e,showTouchControls:t,isNightNow:r,stats:o,onSelectChapter:l,onSelectDifficulty:u,onSelectTimeMode:h,onToggleTouchControls:f,onStartGame:p,onOpenWardrobe:m,onOpenCheatSheet:_,onOpenProgress:x})=>{var R,N,w,B;const g=o.totalAttempted>0?Math.round(o.totalCorrect/o.totalAttempted*100):0,S=((R=sr(o.equipped.outfit))==null?void 0:R.title)??"ฮู้ดดี้ส้มต้นฉบับ",E=((N=sr(o.equipped.hairColor))==null?void 0:N.title)??"น้ำตาลช็อกโกแลต",M=((w=sr(o.equipped.headwear))==null?void 0:w.title)??"หูแมวเหมียวแสด",y=o.equipped.effect!=="none"?(B=sr(o.equipped.effect))==null?void 0:B.title:void 0;return L.jsx("div",{className:`overlay-backdrop ${r?"night-backdrop":""}`,id:"menu-overlay",children:L.jsxs("div",{className:"menu-card",children:[L.jsxs("div",{className:"menu-header",children:[L.jsxs("div",{className:"menu-brand",children:[L.jsx("span",{className:"pill-badge",children:"✦ 3D CUTE MATH RUNNER"}),L.jsxs("h1",{className:"menu-title",children:["Titan ",L.jsx("span",{className:"text-orange",children:"Came"})]}),L.jsxs("p",{className:"menu-subtitle",children:["วิ่งเล่นเก็บดาว หนีน้องหมาสารวัตรตัวกลม และพุ่งเข้าประตูคำตอบ",L.jsx("br",{}),"คณิตศาสตร์ครบ 60 ข้อ เรียงจากง่ายที่สุดไปยาก!"]})]}),L.jsxs("div",{className:"menu-kpis",children:[L.jsxs("div",{className:"kpi-mini-card kpi-coin-card",onClick:m,title:"เปิดร้านค้าแต่งตัว",children:[L.jsxs("div",{className:"kpi-mini-value text-gold",children:["🪙 ",o.coins.toLocaleString()]}),L.jsx("div",{className:"kpi-mini-label",children:"เหรียญสะสม"})]}),L.jsxs("div",{className:"kpi-mini-card",children:[L.jsx("div",{className:"kpi-mini-value",children:o.highScore.toLocaleString()}),L.jsx("div",{className:"kpi-mini-label",children:"สถิติสูงสุด"})]}),L.jsxs("div",{className:"kpi-mini-card",children:[L.jsxs("div",{className:"kpi-mini-value text-orange",children:[g,"%"]}),L.jsx("div",{className:"kpi-mini-label",children:"ความแม่นยำ"})]})]})]}),L.jsxs("div",{className:"menu-section",children:[L.jsxs("div",{className:"section-header-row",children:[L.jsx("span",{className:"section-label",children:"เลือกบทเรียนคณิตศาสตร์ (เรียงจากง่าย → ยาก)"}),L.jsx("span",{className:"section-pill",children:"ครบ 60 ข้อ • 5 บทเรียน"})]}),L.jsx("div",{className:"lessons-grid",children:h0.map(D=>{const I=s===D.id;return L.jsxs("button",{type:"button",className:`lesson-card ${I?"active":""}`,onClick:()=>{dt.playClick(),l(D.id)},children:[L.jsx("div",{className:"lesson-badge",children:D.badge}),L.jsx("div",{className:"lesson-title",children:D.title}),L.jsx("div",{className:"lesson-subtitle",children:D.subtitle})]},D.id)})})]}),L.jsxs("div",{className:"menu-split-row",children:[L.jsxs("div",{className:"menu-half",children:[L.jsxs("div",{className:"section-header-row",children:[L.jsx("span",{className:"section-label",children:"ระดับความยาก & หัวใจ"}),L.jsx("span",{className:"section-pill",children:"10 / 7 / 4 ดวง"})]}),L.jsx("div",{className:"option-pill-grid",children:ca.map(D=>{const I=e===D.id;return L.jsxs("button",{type:"button",className:`option-card diff-option ${I?"active-dark":""}`,onClick:()=>{dt.playClick(),u(D.id)},children:[L.jsx("div",{className:"option-title",children:D.title}),L.jsx("div",{className:"option-sub",children:D.subtitle})]},D.id)})})]}),L.jsxs("div",{className:"menu-half",children:[L.jsxs("div",{className:"section-header-row",children:[L.jsx("span",{className:"section-label",children:"บรรยากาศ & โหมดกลางคืน"}),L.jsx("span",{className:"section-pill",children:r?"🌙 ตอนนี้กลางคืน":"☀️ ตอนนี้กลางวัน"})]}),L.jsx("div",{className:"option-pill-grid",children:gE.map(D=>{const I=o.timeMode===D.id;return L.jsxs("button",{type:"button",className:`option-card time-option ${I?D.id==="night"?"active-night":"active-orange":""}`,onClick:()=>{dt.playClick(),h(D.id)},children:[L.jsxs("div",{className:"option-title time-option-title",children:[D.icon==="day"&&L.jsx(Nd,{size:13}),D.icon==="cycle"&&L.jsx(dE,{size:13}),D.icon==="night"&&L.jsx(Ld,{size:13}),L.jsx("span",{children:D.title})]}),L.jsx("div",{className:"option-sub",children:D.sub})]},D.id)})})]})]}),L.jsx("div",{className:"menu-wardrobe-strip",children:L.jsxs("button",{type:"button",className:"wardrobe-launcher-card",onClick:()=>{dt.playClick(),m()},children:[L.jsxs("div",{className:"wardrobe-launcher-info",children:[L.jsxs("div",{className:"wardrobe-launcher-title",children:[L.jsx(y0,{size:15,className:"text-orange"}),L.jsx("span",{children:"ห้องแต่งตัว & ร้านค้าแฟชั่น 3D (ทุกไอเทมที่ซื้อมีวงแหวนออร่าไม่บังจอ!)"})]}),L.jsxs("div",{className:"wardrobe-launcher-tags",children:["สวมใส่อยู่: ",M," • ",S," • ผม",E,y?` • ${y}`:""]})]}),L.jsx("span",{className:"wardrobe-launcher-cta",children:"👗 แต่งตัว & ร้านค้า ✦"})]})}),L.jsxs("div",{className:"menu-cta-row",children:[L.jsxs("button",{type:"button",className:"btn-start-primary",onClick:()=>{dt.playClick(),p()},children:[L.jsx("span",{children:"เริ่มวิ่งกันเลย!"}),L.jsx(_0,{size:19,strokeWidth:2.5})]}),L.jsxs("div",{className:"menu-secondary-actions",children:[L.jsx("button",{type:"button",className:"btn-wardrobe-pill",onClick:()=>{dt.playClick(),m()},children:"👗 แต่งตัว"}),L.jsx("button",{type:"button",className:"btn-secondary-pill",onClick:()=>{dt.playClick(),_()},children:"สรุปสูตร"}),L.jsx("button",{type:"button",className:"btn-secondary-pill",onClick:()=>{dt.playClick(),x()},children:"สถิติเรียน"})]})]}),L.jsxs("div",{className:"menu-footer",children:[L.jsxs("div",{className:"controls-legend desktop-legend",children:[L.jsx("kbd",{children:"A"}),L.jsx("kbd",{children:"D"}),L.jsx("span",{className:"legend-text",children:"ขยับทีละช่อง"}),L.jsx("span",{className:"legend-dot",children:"•"}),L.jsx("span",{className:"legend-text",children:"คลิกคำตอบด้านบน /"}),L.jsx("kbd",{children:"1"}),L.jsx("kbd",{children:"2"}),L.jsx("kbd",{children:"3"}),L.jsx("span",{className:"legend-text",children:"ตอบทันที (ถูก=วิ่งไว! ⚡)"}),L.jsx("span",{className:"legend-dot",children:"•"}),L.jsx("kbd",{children:"W"}),L.jsx("span",{className:"legend-text",children:"กระโดด"}),L.jsx("span",{className:"legend-dot",children:"•"}),L.jsx("kbd",{children:"S"}),L.jsx("span",{className:"legend-text",children:"สไลด์"}),L.jsx("span",{className:"legend-dot",children:"•"}),L.jsx("kbd",{children:"F"}),L.jsx("span",{className:"legend-text",children:"ชะลอเวลา"})]}),L.jsx("div",{className:"mobile-legend-tip",children:"📱 แตะคำตอบด้านบนเพื่อตอบทันที (ตอบถูกวิ่งไว ⚡) • ปัดจอหรือกดปุ่มด้านล่างเพื่อหลบรั้ว"}),L.jsxs("label",{className:"touch-toggle-label",children:[L.jsx("input",{type:"checkbox",checked:t,onChange:D=>{dt.playClick(),f(D.target.checked)}}),L.jsx("span",{children:"ปุ่มกดบนหน้าจอ"})]})]})]})})},_E=[{id:"headwear",label:"หมวก & หู",emoji:"👑"},{id:"outfit",label:"เสื้อผ้า",emoji:"👕"},{id:"hairColor",label:"สีผม",emoji:"🎨"},{id:"effect",label:"ปีก & เอฟเฟกต์",emoji:"✨"}],yE=({coins:s,ownedItems:e,equipped:t,previewLoadout:r,isNightNow:o,timeMode:l,onCycleTimeMode:u,onPreviewChange:h,onEquipOwned:f,onBuyItem:p,onSpinCharacter:m,onClose:_})=>{const[x,g]=Ft.useState("outfit"),[S,E]=Ft.useState(!1),M=p0.filter(w=>!(w.category!==x||S&&!e.includes(w.id))),y=Object.keys(r).map(w=>{const B=w==="headwear"?r.headwear:w==="outfit"?r.outfit:w==="hairColor"?r.hairColor:r.effect;if(!e.includes(B))return sr(B)}).filter(w=>!!w),R=(w,B)=>{const D={...r};w==="headwear"&&(D.headwear=B),w==="outfit"&&(D.outfit=B),w==="hairColor"&&(D.hairColor=B),w==="effect"&&(D.effect=B),h(D)},N=w=>{dt.playClick();const B=e.includes(w.id);R(w.category,w.id),B&&f(w.category,w.id)};return L.jsxs("div",{className:"wardrobe-studio-layer",children:[L.jsx("div",{className:"wardrobe-stage-controls",children:L.jsxs("div",{className:"stage-floating-bar",children:[L.jsxs("div",{className:"stage-btn-row",children:[L.jsxs("button",{type:"button",className:"stage-spin-btn",onClick:()=>{dt.playClick(),m()},children:[L.jsx(uE,{size:16}),L.jsx("span",{children:"หมุนดูตัวละคร 360°"})]}),L.jsxs("button",{type:"button",className:"stage-spin-btn",onClick:()=>{dt.playClick(),u()},children:[o?L.jsx(Ld,{size:15}):L.jsx(Nd,{size:15}),L.jsx("span",{children:l==="night"?"ไฟกลางคืน":l==="day"?"ไฟกลางวัน":"สลับ 1 นาที"})]})]}),y.length>0&&L.jsxs("div",{className:"stage-tryon-banner",children:[L.jsxs("span",{children:["กำลังลองใส่: ",L.jsx("strong",{children:y[0].title})]}),L.jsxs("button",{type:"button",className:"stage-quick-buy-btn",onClick:()=>p(y[0]),children:["ซื้อเลย 🪙 ",y[0].price]})]})]})}),L.jsxs("div",{className:"wardrobe-panel-card",children:[L.jsxs("div",{className:"wardrobe-header",children:[L.jsxs("div",{children:[L.jsx("span",{className:"pill-badge",children:"✦ 3D WARDROBE & FASHION SHOP"}),L.jsx("h2",{className:"wardrobe-title",children:"แต่งตัวละคร & ร้านค้า"})]}),L.jsxs("div",{className:"wardrobe-header-right",children:[L.jsxs("div",{className:"coin-wallet-pill",children:[L.jsx("span",{children:"🪙"}),L.jsx("strong",{children:s.toLocaleString()})]}),L.jsx("button",{type:"button",className:"icon-close-btn","aria-label":"Close Wardrobe",onClick:()=>{dt.playClick(),_()},children:L.jsx(Dd,{size:20})})]})]}),L.jsx("div",{className:"wardrobe-tabs",children:_E.map(w=>{const B=x===w.id;return L.jsxs("button",{type:"button",className:`wardrobe-tab-btn ${B?"active":""}`,onClick:()=>{dt.playClick(),g(w.id)},children:[L.jsx("span",{children:w.emoji}),L.jsx("span",{children:w.label})]},w.id)})}),L.jsxs("div",{className:"wardrobe-filter-row",children:[L.jsx("span",{className:"wardrobe-hint-text",children:"คลิกที่ไอเทมเพื่อลองสวมใส่บนตัวละคร 3D ได้เลย!"}),L.jsxs("div",{className:"wardrobe-filter-pills",children:[L.jsx("button",{type:"button",className:`mini-filter-pill ${S?"":"active"}`,onClick:()=>E(!1),children:"ร้านค้าทั้งหมด"}),L.jsx("button",{type:"button",className:`mini-filter-pill ${S?"active":""}`,onClick:()=>E(!0),children:"ที่มีแล้ว"})]})]}),L.jsx("div",{className:"cosmetics-grid",children:M.map(w=>{const B=e.includes(w.id),D=t[w.category]===w.id&&B,I=r[w.category]===w.id,F=s>=w.price;return L.jsxs("div",{className:`cosmetic-card rarity-${w.rarity} ${I?"previewing":""} ${D?"equipped":""}`,onClick:()=>N(w),children:[L.jsxs("div",{className:"cosmetic-card-top",children:[L.jsx("div",{className:"cosmetic-swatch",style:{background:w.secondaryColor?`linear-gradient(135deg, ${w.previewColor} 50%, ${w.secondaryColor} 50%)`:w.previewColor}}),L.jsx("span",{className:`rarity-pill rarity-${w.rarity}`,children:Kw(w.rarity)})]}),L.jsx("div",{className:"cosmetic-title",children:w.title}),L.jsx("div",{className:"cosmetic-sub",children:w.subtitle}),w.effectTag&&L.jsxs("div",{className:"cosmetic-effect-badge",children:[L.jsx(y0,{size:12}),L.jsx("span",{children:w.effectTag})]}),L.jsx("div",{className:"cosmetic-card-footer",children:D?L.jsxs("span",{className:"status-equipped-btn",children:[L.jsx(oE,{size:14})," สวมใส่อยู่"]}):B?L.jsx("button",{type:"button",className:"btn-equip-item",onClick:b=>{b.stopPropagation(),dt.playClick(),R(w.category,w.id),f(w.category,w.id)},children:"สวมใส่เลย"}):L.jsxs("button",{type:"button",className:`btn-buy-item ${F?"":"insufficient"}`,onClick:b=>{b.stopPropagation(),R(w.category,w.id),p(w)},children:[F?L.jsx(hE,{size:14}):L.jsx(aE,{size:13}),L.jsxs("span",{children:["ซื้อ 🪙 ",w.price]})]})})]},w.id)})}),L.jsxs("div",{className:"wardrobe-footer",children:[L.jsx("div",{className:"wardrobe-earn-tip",children:"💡 วิ่งเก็บดาว (+5 🪙) และตอบโจทย์ถูก (+15~25 🪙) เพื่อสะสมเหรียญซื้อชุดแรร์!"}),L.jsx("button",{type:"button",className:"btn-start-primary",style:{padding:"0 24px",flex:"unset"},onClick:()=>{dt.playClick(),_()},children:"พร้อมลุย!"})]})]})]})},xE=({onClose:s})=>L.jsx("div",{className:"modal-backdrop",onClick:s,children:L.jsxs("div",{className:"modal-card modal-wide",onClick:e=>e.stopPropagation(),children:[L.jsxs("div",{className:"modal-header",children:[L.jsxs("div",{children:[L.jsx("span",{className:"pill-badge",children:"+ MATH CHEAT SHEET (5 CHAPTERS)"}),L.jsx("h2",{className:"modal-title",children:"สรุปสูตรน่ารักๆ ก่อนลงสนาม"})]}),L.jsx("button",{type:"button",className:"icon-close-btn","aria-label":"Close",onClick:()=>{dt.playClick(),s()},children:L.jsx(Dd,{size:20})})]}),L.jsx("div",{className:"cheat-sheet-list",children:Yw.map(e=>L.jsxs("div",{className:"cheat-chapter-card",children:[L.jsxs("div",{className:"cheat-chapter-top",children:[L.jsx("div",{className:"cheat-number-circle",children:e.chapter}),L.jsxs("div",{className:"cheat-chapter-headings",children:[L.jsx("div",{className:"cheat-chapter-title",children:e.title}),L.jsxs("div",{className:"cheat-chapter-sub",children:[e.badge," • ",e.range]})]})]}),L.jsx("ul",{className:"cheat-formula-list",children:e.formulas.map((t,r)=>L.jsx("li",{children:t},r))}),L.jsxs("div",{className:"cheat-tip-box",children:["✦ ",e.tip]})]},e.chapter))}),L.jsx("div",{className:"modal-footer",children:L.jsx("button",{type:"button",className:"btn-start-primary full-width",onClick:()=>{dt.playClick(),s()},children:"จำสูตรครบแล้ว พร้อมวิ่งเลย!"})})]})}),ME=({stats:s,onResetStats:e,onClose:t})=>{const r=h0.filter(o=>o.chapterNumber!==void 0);return L.jsx("div",{className:"modal-backdrop",onClick:t,children:L.jsxs("div",{className:"modal-card",onClick:o=>o.stopPropagation(),children:[L.jsxs("div",{className:"modal-header",children:[L.jsxs("div",{children:[L.jsx("span",{className:"pill-badge",children:"✦ LEARNING PROGRESS"}),L.jsx("h2",{className:"modal-title",children:"สถิติความเก่งสะสม"})]}),L.jsx("button",{type:"button",className:"icon-close-btn","aria-label":"Close",onClick:()=>{dt.playClick(),t()},children:L.jsx(Dd,{size:20})})]}),L.jsxs("div",{className:"progress-kpi-grid",children:[L.jsxs("div",{className:"progress-kpi-box",children:[L.jsx("div",{className:"progress-kpi-val",children:s.highScore.toLocaleString()}),L.jsx("div",{className:"progress-kpi-lbl",children:"สถิติสูงสุด"})]}),L.jsxs("div",{className:"progress-kpi-box",children:[L.jsx("div",{className:"progress-kpi-val text-orange",children:s.totalCorrect}),L.jsx("div",{className:"progress-kpi-lbl",children:"ตอบถูกสะสม"})]}),L.jsxs("div",{className:"progress-kpi-box",children:[L.jsxs("div",{className:"progress-kpi-val text-gold",children:["★ ",s.totalStars]}),L.jsx("div",{className:"progress-kpi-lbl",children:"ดาวที่เก็บได้"})]})]}),L.jsx("div",{className:"chapter-progress-list",children:r.map(o=>{const l=s.chapters[o.chapterNumber],u=l.attempted>0?Math.round(l.correct/l.attempted*100):0;return L.jsxs("div",{className:"chapter-progress-row",children:[L.jsxs("div",{className:"chapter-progress-top",children:[L.jsxs("div",{children:[L.jsx("span",{className:"chapter-progress-badge",children:o.badge}),L.jsx("span",{className:"chapter-progress-name",children:o.title})]}),L.jsxs("span",{className:"chapter-progress-numbers",children:[l.correct,"/",l.attempted," (",u,"%)"]})]}),L.jsx("div",{className:"progress-track",children:L.jsx("div",{className:"progress-fill",style:{width:`${u}%`}})})]},o.id)})}),L.jsxs("div",{className:"modal-footer split-actions",children:[L.jsxs("button",{type:"button",className:"btn-danger-outline",onClick:()=>{dt.playClick(),e()},children:[L.jsx(cE,{size:16}),L.jsx("span",{children:"ล้างสถิติทั้งหมด"})]}),L.jsx("button",{type:"button",className:"btn-secondary-pill",onClick:()=>{dt.playClick(),t()},children:"ปิดหน้าต่าง"})]})]})})},SE=({hud:s,timeMode:e,soundEnabled:t,showTouchControls:r,onCycleTimeMode:o,onToggleSound:l,onPause:u,onAnswerChoice:h,onMoveLane:f,onJump:p,onSlide:m,onFastDash:_,onToggleSlowMo:x})=>{const g=s.activeQuestion,S=g?d0(g.elapsedSec):{label:"ทันเวลา 🧡 +100"},E=g?Math.max(0,g.durationSec-g.elapsedSec):0,M=g?Math.max(0,Math.min(100,E/g.durationSec*100)):100,y=s.chaserDistance>=68?"ห่างไกล":s.chaserDistance>=36?"กำลังตามมา":"ประชิดตัวแล้ว!",R=Math.max(8,100-s.chaserDistance),N=["ซ้าย • 1","กลาง • 2","ขวา • 3"];return L.jsxs("div",{className:"hud-layer",children:[L.jsxs("div",{className:"hud-top-bar",children:[L.jsxs("div",{className:"hud-card hud-score-card",children:[L.jsxs("div",{className:"hud-score-top",children:[L.jsx("span",{className:"hud-eyebrow",children:"TITAN SCORE"}),L.jsxs("span",{className:"hud-hearts",children:["♥ ",s.hearts,"/",s.maxHearts]})]}),L.jsx("div",{className:"hud-hearts-icons","aria-hidden":"true",children:Array.from({length:s.maxHearts}).map((w,B)=>L.jsx("span",{className:`heart-dot ${B<s.hearts?"alive":"lost"}`,children:"♥"},B))}),L.jsxs("div",{className:"hud-score-main",children:[L.jsx("span",{className:"hud-score-number",children:s.score.toLocaleString()}),L.jsxs("span",{className:"hud-multiplier-pill",children:["×",s.multiplier]})]}),L.jsxs("div",{className:"hud-stars-row",children:[L.jsxs("span",{children:["★ ",s.starsInRun]}),L.jsxs("span",{className:"hud-coins-pill",children:["🪙 +",s.coinsEarnedInRun]}),s.isTurbo&&L.jsx("span",{className:"turbo-pill",children:"⚡ วิ่งไว!"})]})]}),g&&L.jsxs("div",{className:"hud-card hud-question-card",children:[L.jsxs("div",{className:"hud-q-meta",children:[L.jsxs("span",{className:"hud-q-count",children:["ข้อ ",g.indexInRun+1," / ",g.totalInRun]}),L.jsxs("span",{className:"hud-q-chapter",children:["● ",g.question.chapterTitle]}),L.jsx("span",{className:"hud-q-bonus",children:S.label})]}),L.jsx("div",{className:"hud-q-prompt",children:g.question.prompt}),L.jsx("div",{className:"hud-lanes-row",children:[0,1,2].map(w=>{const B=s.currentLane===w;return L.jsxs("button",{type:"button",className:`hud-lane-btn ${B?"selected":""}`,title:"คลิกเพื่อตอบข้อนี้ทันที! (ตอบถูกวิ่งไว)",onClick:()=>h(w),children:[L.jsx("span",{className:"hud-lane-hint",children:N[w]}),L.jsx("span",{className:"hud-lane-choice",children:g.laneChoices[w]})]},w)})}),L.jsxs("div",{className:"hud-q-bottom",children:[L.jsx("div",{className:"hud-timer-track",children:L.jsx("div",{className:"hud-timer-fill",style:{width:`${M}%`}})}),L.jsxs("span",{className:"hud-timer-sec",children:[E.toFixed(1),"s"]}),L.jsxs("button",{type:"button",className:`hud-dash-btn ${s.isTurbo?"dashing":""}`,onClick:_,children:[L.jsx(mE,{size:14}),L.jsx("span",{children:"พุ่งตอบเลย! ⚡"})]})]})]}),L.jsxs("div",{className:"hud-right-stack",children:[L.jsxs("div",{className:"hud-icon-actions",children:[L.jsxs("button",{type:"button",className:`hud-time-pill ${s.isNightNow?"night":"day"}`,title:"คลิกเพื่อสลับโหมดเวลา (กลางวัน / สลับทุก 1 นาที / กลางคืน)",onClick:o,children:[s.isNightNow?L.jsx(Ld,{size:14}):L.jsx(Nd,{size:14}),L.jsx("span",{className:"hud-time-label",children:e==="cycle"?`${s.isNightNow?"กลางคืน":"กลางวัน"} (${s.cycleSecondsLeft}s)`:e==="night"?"กลางคืน":"กลางวัน"})]}),L.jsx("button",{type:"button",className:"hud-icon-btn","aria-label":"Toggle Sound",title:"เปิด/ปิดเสียง",onClick:l,children:t?L.jsx(fE,{size:18}):L.jsx(pE,{size:18})}),L.jsx("button",{type:"button",className:"hud-icon-btn","aria-label":"Pause Game",title:"พักเกม (P)",onClick:u,children:L.jsx(lE,{size:18})})]}),L.jsxs("div",{className:"hud-card hud-status-mini",children:[L.jsxs("div",{className:"hud-mini-row",children:[L.jsx("span",{children:"🐶 น้องหมาสารวัตร"}),L.jsx("strong",{className:s.chaserDistance<36?"text-danger":"text-orange",children:y})]}),L.jsx("div",{className:"hud-mini-bar",children:L.jsx("div",{className:"hud-mini-fill chaser-fill",style:{width:`${R}%`}})}),L.jsx("div",{className:"hud-mini-row mt-2",children:L.jsxs("span",{children:["พลังชะลอเวลา ",s.slowMoEnergy,"%"]})}),L.jsx("div",{className:"hud-mini-bar",children:L.jsx("div",{className:"hud-mini-fill slowmo-fill",style:{width:`${s.slowMoEnergy}%`}})}),L.jsxs("button",{type:"button",className:`hud-slowmo-btn ${s.slowMoActive?"active":""}`,onClick:x,children:["Focus Slow-Mo ",L.jsx("kbd",{children:"F"})]})]})]})]}),r&&L.jsxs("div",{className:"touch-controls-bar",children:[L.jsxs("div",{className:"touch-cluster",children:[L.jsxs("button",{type:"button",className:"touch-btn","aria-label":"Move Left 1 Lane",onClick:()=>f(-1),children:[L.jsx(rE,{size:22}),L.jsx("span",{children:"ซ้าย"})]}),L.jsxs("button",{type:"button",className:"touch-btn","aria-label":"Move Right 1 Lane",onClick:()=>f(1),children:[L.jsx(_0,{size:22}),L.jsx("span",{children:"ขวา"})]})]}),L.jsxs("div",{className:"touch-cluster",children:[L.jsxs("button",{type:"button",className:"touch-btn","aria-label":"Slide",onClick:m,children:[L.jsx(iE,{size:22}),L.jsx("span",{children:"สไลด์"})]}),L.jsxs("button",{type:"button",className:"touch-btn","aria-label":"Jump",onClick:p,children:[L.jsx(sE,{size:22}),L.jsx("span",{children:"กระโดด"})]})]})]})]})},wE=({value:s})=>L.jsx("div",{className:"countdown-overlay",children:L.jsx("div",{className:"countdown-bubble",children:s>0?s:"วิ่งเลย!"})}),EE=({onResume:s,onRestart:e,onHome:t})=>L.jsx("div",{className:"overlay-backdrop",children:L.jsxs("div",{className:"dialog-card",children:[L.jsx("span",{className:"pill-badge",children:"✦ PAUSED"}),L.jsx("h2",{className:"dialog-title",children:"พักเหนื่อยแป๊บนึงนะ"}),L.jsx("p",{className:"dialog-sub",children:"พร้อมเมื่อไหร่กดกลับมาวิ่งคำนวณต่อได้เลย!"}),L.jsxs("div",{className:"dialog-actions",children:[L.jsx("button",{type:"button",className:"btn-start-primary full-width",onClick:()=>{dt.playClick(),s()},children:"วิ่งต่อเลย (P)"}),L.jsx("button",{type:"button",className:"btn-secondary-pill full-width",onClick:()=>{dt.playClick(),e()},children:"เริ่มรอบใหม่"}),L.jsx("button",{type:"button",className:"btn-secondary-pill full-width",onClick:()=>{dt.playClick(),t()},children:"กลับหน้าหลัก"})]})]})}),TE=({summary:s,onRestart:e,onOpenWardrobe:t,onHome:r})=>{const o=s.attempted>0?Math.round(s.correct/s.attempted*100):0;return L.jsx("div",{className:"overlay-backdrop",children:L.jsxs("div",{className:"dialog-card summary-card",children:[L.jsx("span",{className:"pill-badge",children:s.victory?"✦ COURSE COMPLETE!":"🐶 น้องหมาสารวัตรวิ่งทันแล้ว!"}),L.jsx("h2",{className:"dialog-title",children:s.victory?"เก่งสุดๆ พิชิตคอร์สสำเร็จ!":"จบรอบการวิ่งแล้ว สู้ใหม่นะ!"}),s.isNewHighScore&&L.jsx("div",{className:"new-record-pill",children:"🏆 ทำลายสถิติสูงสุดใหม่!"}),L.jsxs("div",{className:"summary-stats-grid",children:[L.jsxs("div",{className:"summary-stat-box",children:[L.jsx("div",{className:"summary-stat-val text-orange",children:s.score.toLocaleString()}),L.jsx("div",{className:"summary-stat-lbl",children:"คะแนนรวม"})]}),L.jsxs("div",{className:"summary-stat-box",children:[L.jsxs("div",{className:"summary-stat-val",children:[s.correct,"/",s.attempted," (",o,"%)"]}),L.jsx("div",{className:"summary-stat-lbl",children:"ตอบถูก & ความแม่นยำ"})]}),L.jsxs("div",{className:"summary-stat-box",children:[L.jsxs("div",{className:"summary-stat-val text-gold",children:["🪙 +",s.coinsEarned," (★ ",s.stars,")"]}),L.jsx("div",{className:"summary-stat-lbl",children:"เหรียญ & ดาวที่ได้รับ"})]}),L.jsxs("div",{className:"summary-stat-box",children:[L.jsxs("div",{className:"summary-stat-val",children:["×",Math.max(1,s.maxCombo)]}),L.jsx("div",{className:"summary-stat-lbl",children:"คอมโบต่อเนื่องสูงสุด"})]})]}),L.jsxs("div",{className:"dialog-actions",children:[L.jsx("button",{type:"button",className:"btn-start-primary full-width",onClick:()=>{dt.playClick(),e()},children:"วิ่งรอบใหม่เลย!"}),L.jsx("button",{type:"button",className:"btn-wardrobe-pill full-width",onClick:()=>{dt.playClick(),t()},children:"👗 ไปร้านค้าแต่งตัวละคร"}),L.jsx("button",{type:"button",className:"btn-secondary-pill full-width",onClick:()=>{dt.playClick(),r()},children:"กลับหน้าหลัก"})]})]})})},AE=({toast:s})=>s?L.jsx("div",{className:`feedback-toast tone-${s.tone}`,children:s.text},s.id):null,CE={score:0,hearts:7,maxHearts:7,multiplier:1,maxCombo:1,starsInRun:0,coinsEarnedInRun:0,correctInRun:0,attemptedInRun:0,currentLane:1,chaserDistance:100,slowMoEnergy:100,slowMoActive:!1,isDashing:!1,isTurbo:!1,isNightNow:!1,cycleSecondsLeft:60,activeQuestion:null},RE=()=>{const s=Ft.useRef(null),e=Ft.useRef(null),t=Ft.useRef(null),[r,o]=Ft.useState("all"),[l,u]=Ft.useState("medium"),[h,f]=Ft.useState(()=>typeof window>"u"?!1:window.innerWidth<=820||"ontouchstart"in window||navigator.maxTouchPoints>0),[p,m]=Ft.useState(!0),[_,x]=Ft.useState("menu"),[g,S]=Ft.useState(3),[E,M]=Ft.useState(CE),[y,R]=Ft.useState(()=>Ch()),[N,w]=Ft.useState(()=>Ch().equipped),[B,D]=Ft.useState(!1),[I,F]=Ft.useState(!1),[b,A]=Ft.useState(null),[z,J]=Ft.useState(null),K=Ft.useCallback((j,Z="info")=>{t.current&&window.clearTimeout(t.current),J({id:Date.now()+Math.random(),text:j,tone:Z}),t.current=window.setTimeout(()=>{J(null)},2500)},[]);Ft.useEffect(()=>{if(!s.current)return;const j=Ch(),Z=new Zw(s.current,{onHudUpdate:ue=>M(ue),onPhaseChange:ue=>x(ue),onToast:(ue,xe)=>K(ue,xe),onCoinsEarned:ue=>{R(xe=>{const Ne={...xe,coins:xe.coins+ue};return fs(Ne),Ne})},onQuestionAnswered:(ue,xe)=>{R(Ne=>{const ot=Ne.chapters[ue]??{correct:0,attempted:0},ze={...Ne,totalCorrect:Ne.totalCorrect+(xe?1:0),totalAttempted:Ne.totalAttempted+1,chapters:{...Ne.chapters,[ue]:{correct:ot.correct+(xe?1:0),attempted:ot.attempted+1}}};return fs(ze),ze})},onRunFinished:ue=>{R(xe=>{const Ne=ue.score>xe.highScore,ot={...xe,highScore:Math.max(xe.highScore,ue.score),totalStars:xe.totalStars+ue.stars};return fs(ot),A({...ue,isNewHighScore:Ne&&ue.score>0}),ot})}});return Z.setLoadout(j.equipped),Z.setTimeMode(j.timeMode),e.current=Z,()=>{Z.destroy(),e.current=null}},[K]),Ft.useEffect(()=>{if(_!=="countdown")return;S(3),dt.playCountdown(!1);const j=window.setTimeout(()=>{S(2),dt.playCountdown(!1)},750),Z=window.setTimeout(()=>{S(1),dt.playCountdown(!1)},1500),ue=window.setTimeout(()=>{var xe;dt.playCountdown(!0),(xe=e.current)==null||xe.beginPlayingAfterCountdown()},2250);return()=>{window.clearTimeout(j),window.clearTimeout(Z),window.clearTimeout(ue)}},[_]),Ft.useEffect(()=>{const j=Z=>{if(B||I){Z.key==="Escape"&&(D(!1),F(!1));return}const ue=e.current;if(ue){if(_==="wardrobe"){Z.key==="Escape"&&(Z.preventDefault(),w(y.equipped),ue.exitWardrobe(y.equipped));return}if(_==="playing")switch(Z.code){case"KeyA":case"ArrowLeft":Z.preventDefault(),ue.moveLane(-1);break;case"KeyD":case"ArrowRight":Z.preventDefault(),ue.moveLane(1);break;case"KeyW":case"ArrowUp":Z.preventDefault(),ue.jump();break;case"KeyS":case"ArrowDown":case"ShiftLeft":case"ShiftRight":Z.preventDefault(),ue.slide();break;case"Digit1":case"Numpad1":Z.preventDefault(),ue.answerChoiceByClick(0);break;case"Digit2":case"Numpad2":Z.preventDefault(),ue.answerChoiceByClick(1);break;case"Digit3":case"Numpad3":Z.preventDefault(),ue.answerChoiceByClick(2);break;case"Space":case"Enter":Z.preventDefault(),ue.triggerFastDash();break;case"KeyF":Z.preventDefault(),ue.toggleSlowMo();break;case"KeyP":case"Escape":Z.preventDefault(),ue.pauseGame();break}else _==="paused"&&(Z.code==="KeyP"||Z.code==="Escape")&&(Z.preventDefault(),ue.resumeGame())}};return window.addEventListener("keydown",j),()=>window.removeEventListener("keydown",j)},[_,B,I,y.equipped]),Ft.useEffect(()=>{let j=0,Z=0;const ue=Ne=>{_!=="playing"||Ne.touches.length===0||(j=Ne.touches[0].clientX,Z=Ne.touches[0].clientY)},xe=Ne=>{var Ze,W,It;if(_!=="playing"||Ne.changedTouches.length===0)return;const ot=Ne.changedTouches[0].clientX-j,ze=Ne.changedTouches[0].clientY-Z;Math.max(Math.abs(ot),Math.abs(ze))<32||(Math.abs(ot)>Math.abs(ze)?(Ze=e.current)==null||Ze.moveLane(ot>0?1:-1):ze<0?(W=e.current)==null||W.jump():(It=e.current)==null||It.slide())};return window.addEventListener("touchstart",ue,{passive:!0}),window.addEventListener("touchend",xe,{passive:!0}),()=>{window.removeEventListener("touchstart",ue),window.removeEventListener("touchend",xe)}},[_]);const le=j=>{var Z;u(j),(Z=e.current)==null||Z.setDifficulty(j)},me=j=>{var Z;o(j),(Z=e.current)==null||Z.setChapterFilter(j)},ae=j=>{var Z;R(ue=>{const xe={...ue,timeMode:j};return fs(xe),xe}),(Z=e.current)==null||Z.setTimeMode(j)},fe=()=>{const j=["day","cycle","night"],Z=j[(j.indexOf(y.timeMode)+1)%j.length];ae(Z),K({day:"☀️ โหมดกลางวันตลอด (ไม่มีกลางคืน)",cycle:"🌗 โหมดสลับกลางวัน-กลางคืนทุก 1 นาที",night:"🌙 โหมดกลางคืนตลอด"}[Z],"info")},H=()=>{var j;A(null),(j=e.current)==null||j.startNewRun(r,l,y.equipped)},de=()=>{var j;A(null),w(y.equipped),(j=e.current)==null||j.enterWardrobe(y.equipped)},ce=()=>{var j;w(y.equipped),(j=e.current)==null||j.exitWardrobe(y.equipped)},k=j=>{var Z;w(j),(Z=e.current)==null||Z.setLoadout(j)},ie=(j,Z)=>{R(ue=>{var ot;if(!ue.ownedItems.includes(Z))return ue;const xe={...ue.equipped};j==="headwear"&&(xe.headwear=Z),j==="outfit"&&(xe.outfit=Z),j==="hairColor"&&(xe.hairColor=Z),j==="effect"&&(xe.effect=Z);const Ne={...ue,equipped:xe};return fs(Ne),(ot=e.current)==null||ot.setLoadout(xe),Ne})},De=j=>{var Z;if(y.ownedItems.includes(j.id)){ie(j.category,j.id);return}if(y.coins<j.price){dt.playWrong(),K(`เหรียญยังไม่พอ! ขาดอีก ${j.price-y.coins} 🪙 ไปวิ่งเก็บเหรียญกัน!`,"warning");return}R(ue=>{var ot;const xe={...ue.equipped};j.category==="headwear"&&(xe.headwear=j.id),j.category==="outfit"&&(xe.outfit=j.id),j.category==="hairColor"&&(xe.hairColor=j.id),j.category==="effect"&&(xe.effect=j.id);const Ne={...ue,coins:ue.coins-j.price,ownedItems:Array.from(new Set([...ue.ownedItems,j.id])),equipped:xe};return fs(Ne),w(xe),(ot=e.current)==null||ot.setLoadout(xe),Ne}),dt.playPurchase(),(Z=e.current)==null||Z.spinWardrobePreview(!0),K(`ซื้อและสวมใส่ "${j.title}" เรียบร้อยแล้ว! ✨`,"success")},ee=()=>{R(j=>Qw(j)),K("ล้างสถิติการเรียนเรียบร้อยแล้ว (เหรียญและชุดแต่งตัวยังอยู่ครบ!)","info")},pe=()=>{const j=!p;dt.enabled=j,m(j),j&&dt.playClick()};return L.jsxs("div",{className:"app-shell",children:[L.jsx("div",{id:"canvas-container",ref:s}),_==="playing"&&E.slowMoActive&&L.jsx("div",{className:"slowmo-vignette"}),_==="menu"&&L.jsx(vE,{selectedChapter:r,selectedDifficulty:l,showTouchControls:h,isNightNow:E.isNightNow,stats:y,onSelectChapter:me,onSelectDifficulty:le,onSelectTimeMode:ae,onToggleTouchControls:f,onStartGame:H,onOpenWardrobe:de,onOpenCheatSheet:()=>D(!0),onOpenProgress:()=>F(!0)}),_==="wardrobe"&&L.jsx(yE,{coins:y.coins,ownedItems:y.ownedItems,equipped:y.equipped,previewLoadout:N,isNightNow:E.isNightNow,timeMode:y.timeMode,onCycleTimeMode:fe,onPreviewChange:k,onEquipOwned:ie,onBuyItem:De,onSpinCharacter:()=>{var j;return(j=e.current)==null?void 0:j.spinWardrobePreview(!1)},onClose:ce}),_==="countdown"&&L.jsx(wE,{value:g}),(_==="playing"||_==="paused")&&L.jsx(SE,{hud:E,timeMode:y.timeMode,soundEnabled:p,showTouchControls:h,onCycleTimeMode:fe,onToggleSound:pe,onPause:()=>{var j;return(j=e.current)==null?void 0:j.pauseGame()},onAnswerChoice:j=>{var Z;return(Z=e.current)==null?void 0:Z.answerChoiceByClick(j)},onMoveLane:j=>{var Z;return(Z=e.current)==null?void 0:Z.moveLane(j)},onJump:()=>{var j;return(j=e.current)==null?void 0:j.jump()},onSlide:()=>{var j;return(j=e.current)==null?void 0:j.slide()},onFastDash:()=>{var j;return(j=e.current)==null?void 0:j.triggerFastDash()},onToggleSlowMo:()=>{var j;return(j=e.current)==null?void 0:j.toggleSlowMo()}}),_==="paused"&&L.jsx(EE,{onResume:()=>{var j;return(j=e.current)==null?void 0:j.resumeGame()},onRestart:H,onHome:()=>{var j;return(j=e.current)==null?void 0:j.returnToMenu()}}),(_==="gameover"||_==="victory")&&b&&L.jsx(TE,{summary:b,onRestart:H,onOpenWardrobe:de,onHome:()=>{var j;return(j=e.current)==null?void 0:j.returnToMenu()}}),B&&L.jsx(xE,{onClose:()=>D(!1)}),I&&L.jsx(ME,{stats:y,onResetStats:ee,onClose:()=>F(!1)}),L.jsx(AE,{toast:z})]})};u_.createRoot(document.getElementById("root")).render(L.jsx(i_.StrictMode,{children:L.jsx(RE,{})}));
